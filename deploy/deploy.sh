#!/usr/bin/env bash

set -Eeuo pipefail

readonly APP_ROOT="${APP_ROOT:-/opt/OcubeHomepage}"
readonly DEPLOY_USER="${DEPLOY_USER:-appuser}"
readonly RELEASES_DIR="$APP_ROOT/releases"
readonly CURRENT_LINK="$APP_ROOT/current"
readonly PM2_HOME_DIR="$APP_ROOT/.pm2"
readonly PM2_CONFIG="$APP_ROOT/ecosystem.config.js"
readonly INCOMING_ARCHIVE="${INCOMING_ARCHIVE:-/tmp/ocube-homepage.tar.gz}"
readonly HEALTHCHECK_URL="${HEALTHCHECK_URL:-http://127.0.0.1:3000/ko/index}"

if [[ "${1:-}" == "restart" ]]; then
  [[ "$#" -eq 1 ]] || {
    printf 'Usage: deploy.sh restart\n' >&2
    exit 2
  }
  release_id="$(TZ=Asia/Seoul date +%Y%m%d-%H%M%S)"
  archive_path="$INCOMING_ARCHIVE"
else
  [[ "$#" -le 2 ]] || {
    printf 'Usage: deploy.sh [release-id [archive-path]]\n' >&2
    exit 2
  }
  release_id="${1:-$(TZ=Asia/Seoul date +%Y%m%d-%H%M%S)}"
  archive_path="${2:-$INCOMING_ARCHIVE}"
fi

readonly RELEASE_ID="$release_id"
readonly ARCHIVE_PATH="$archive_path"
readonly RELEASE_DIR="$RELEASES_DIR/$RELEASE_ID"

switched=0
previous_release=""
archive_listing=""

log() {
  printf '[deploy] %s\n' "$*"
}

fail() {
  printf '[deploy] ERROR: %s\n' "$*" >&2
  exit 1
}

require_command() {
  command -v "$1" >/dev/null 2>&1 || fail "Required command not found: $1"
}

run_as_deploy_user() {
  local current_user script_path

  current_user="$(id -un)"
  if [[ "$current_user" == "$DEPLOY_USER" ]]; then
    return
  fi

  [[ "$current_user" == "root" ]] || \
    fail "Run this script as root or $DEPLOY_USER (current user: $current_user)"

  require_command runuser
  require_command readlink
  script_path="$(readlink -f -- "${BASH_SOURCE[0]}")" || \
    fail "Unable to resolve deployment script path"

  log "Re-executing deployment as $DEPLOY_USER"
  exec runuser -u "$DEPLOY_USER" -- bash -c \
    'cd "$1" && exec bash "$2" "${@:3}"' \
    bash "$APP_ROOT" "$script_path" "$@"
}

pm2_start_or_restart() {
  env PM2_HOME="$PM2_HOME_DIR" \
    pm2 startOrRestart "$PM2_CONFIG" --only OcubeHomepage --update-env
}

rollback() {
  local exit_code=$?
  trap - ERR

  if [[ "$switched" -eq 1 && -n "$previous_release" && -d "$previous_release" ]]; then
    log "Deployment failed; rolling current back to $previous_release"
    ln -sfnT "$previous_release" "$CURRENT_LINK"
    pm2_start_or_restart || true
  fi

  log "Deployment failed for release $RELEASE_ID"
  exit "$exit_code"
}

health_check() {
  local attempt

  for attempt in {1..12}; do
    if curl --fail --silent --show-error --max-time 10 "$HEALTHCHECK_URL" >/dev/null; then
      log "Health check succeeded: $HEALTHCHECK_URL"
      return 0
    fi

    log "Health check attempt $attempt/12 failed; retrying in 5 seconds"
    sleep 5
  done

  return 1
}

run_as_deploy_user "$@"
[[ "$RELEASE_ID" =~ ^[0-9]{8}-[0-9]+$ ]] || \
  fail "Release ID must match YYYYMMDD-N (received: $RELEASE_ID)"
[[ -f "$ARCHIVE_PATH" ]] || \
  fail "Deployment archive not found: $ARCHIVE_PATH"
[[ -r "$ARCHIVE_PATH" ]] || \
  fail "Deployment archive is not readable by $DEPLOY_USER: $ARCHIVE_PATH"
[[ ! -e "$RELEASE_DIR" ]] || fail "Release already exists: $RELEASE_DIR"
[[ -d "$RELEASES_DIR" ]] || fail "Releases directory not found: $RELEASES_DIR"
[[ -w "$RELEASES_DIR" ]] || fail "Releases directory is not writable: $RELEASES_DIR"
[[ -w "$APP_ROOT" ]] || fail "Application root is not writable: $APP_ROOT"
[[ -f "$PM2_CONFIG" ]] || fail "PM2 config not found: $PM2_CONFIG"

for command_name in tar mkdir npm pm2 curl ln readlink grep; do
  require_command "$command_name"
done

archive_listing="$(tar -tzf "$ARCHIVE_PATH")"
if grep -Eq '(^|/)\.\.(/|$)|^/' <<<"$archive_listing"; then
  fail "Archive contains an unsafe path"
fi

trap rollback ERR

log "Creating release directory: $RELEASE_DIR"
mkdir "$RELEASE_DIR"
tar -xzf "$ARCHIVE_PATH" -C "$RELEASE_DIR"

[[ -f "$RELEASE_DIR/.next/BUILD_ID" ]] || fail "Missing .next/BUILD_ID"
[[ -f "$RELEASE_DIR/package-lock.json" ]] || fail "Missing package-lock.json"

if [[ -f "$APP_ROOT/.env" ]]; then
  log "Linking shared .env into release directory"
  ln -sf "$APP_ROOT/.env" "$RELEASE_DIR/.env"
fi

log "Installing release dependencies"
cd "$RELEASE_DIR"
HUSKY=0 npm ci

[[ -x "$RELEASE_DIR/node_modules/next/dist/bin/next" ]] || \
  fail "Next.js executable was not installed"

if [[ -L "$CURRENT_LINK" || -e "$CURRENT_LINK" ]]; then
  previous_release="$(readlink -f "$CURRENT_LINK")"
fi

log "Switching current from ${previous_release:-<none>} to $RELEASE_DIR"
ln -sfnT "$RELEASE_DIR" "$CURRENT_LINK"
switched=1

log "Starting or restarting PM2 process"
pm2_start_or_restart
health_check

trap - ERR
log "Deployment succeeded: $RELEASE_ID"
log "Deployment archive retained: $ARCHIVE_PATH"
