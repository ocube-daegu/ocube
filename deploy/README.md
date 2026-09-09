# 홈페이지 운영 서버 수동 배포 안내

운영 서버는 하나의 `deploy.sh`와 root 계정의 셸 alias 두 개를 사용합니다.
로컬에서 생성한 고정 이름의 압축파일을 업로드하면 `current` 심볼릭 링크를
새 릴리스로 전환합니다. 릴리스 번호는 롤백을 위해 자동 생성됩니다.

## 1. 로컬에서 배포 압축파일 생성

저장소를 최초로 clone했거나 `package-lock.json`이 변경된 경우에는 먼저
다음 명령으로 의존성을 설치합니다.

```bash
npm ci
```

평소 배포 시에는 프로젝트 루트에서 다음 명령 하나만 실행합니다.

```bash
npm run release
```

이 명령은 다음 작업을 순서대로 실행합니다.

1. 이전 `ocube-homepage.tar.gz` 정리
2. lint 및 typecheck
3. Next.js 프로덕션 빌드
4. 빌드 결과 검증 및 압축

모든 과정이 성공하면 프로젝트 루트에 다음 파일이 생성됩니다.

```text
ocube-homepage.tar.gz
```

빌드나 검사에 실패하면 새로운 압축파일을 생성하지 않습니다.

## 2. 운영 서버에 압축파일 업로드

생성된 `ocube-homepage.tar.gz`를 SFTP로 다음 경로에 덮어씁니다.

```text
/tmp/ocube-homepage.tar.gz
```

파일 업로드가 완전히 끝난 후 배포 명령을 실행해야 합니다.

## 3. 배포 및 로그 확인

운영 서버에 root로 SSH 접속한 뒤 실행합니다.

```bash
run-app restart
tlog
```

`run-app restart`는 다음 작업을 수행합니다.

1. `deploy.sh`가 root 실행을 감지하고 `appuser` 권한으로 자신을 다시 실행합니다.
2. 자동으로 릴리스 번호를 생성합니다.
3. 압축파일을 새 릴리스 디렉터리에 풉니다.
4. 운영 서버에서 `npm ci`를 실행합니다.
5. `current` 심볼릭 링크를 새 릴리스로 전환합니다.
6. PM2의 `OcubeHomepage` 프로세스를 재시작합니다.
7. `http://127.0.0.1:3000/ko/index` 응답을 확인합니다.
8. 실패하면 `current`를 이전 릴리스로 되돌리고 PM2를 재시작합니다.

배포에 사용한 `/tmp/ocube-homepage.tar.gz`는 삭제하지 않습니다. 다음 배포
전에 새로운 압축파일로 덮어씁니다.

`tlog`는 표준 출력과 오류 로그를 실시간으로 보여줍니다. 로그 확인을
종료하려면 `Ctrl+C`를 입력합니다.

## 4. 환경 변수 설정 (최초 1회 또는 SMTP 계정 정보 변경 시)

SMTP 비밀번호 등 보안 환경 변수는 코드에 포함되지 않으므로 운영 서버의 `/opt/OcubeHomepage/.env` 파일에 보관합니다.
배포 스크립트(`deploy.sh`)가 새 릴리스를 생성할 때 해당 `.env`를 새 버전으로 자동 연결(심볼릭 링크)합니다.

운영 서버에서 아래와 같이 설정합니다:

```bash
# appuser 권한 또는 root에서 작성
cat << 'EOF' > /opt/OcubeHomepage/.env
SMTP_HOST=outbound.daouoffice.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=manager@ocube.co.kr
SMTP_PASS=실제비밀번호
SMTP_FROM="OCUBE Contact <manager@ocube.co.kr>"
EOF

chown appuser:appuser /opt/OcubeHomepage/.env
chmod 600 /opt/OcubeHomepage/.env
```
