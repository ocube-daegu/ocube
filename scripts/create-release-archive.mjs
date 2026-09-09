import { spawnSync } from "node:child_process";
import { existsSync, renameSync, rmSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const archiveName = "ocube-homepage.tar.gz";
const temporaryArchiveName = `${archiveName}.tmp`;
const archivePath = resolve(projectRoot, archiveName);
const temporaryArchivePath = resolve(projectRoot, temporaryArchiveName);
const cleanOnly = process.argv.includes("--clean");

function removeArchive(path) {
  rmSync(path, { force: true });
}

removeArchive(temporaryArchivePath);

if (cleanOnly) {
  removeArchive(archivePath);
  console.log(`[release] 이전 배포 압축파일을 정리했습니다: ${archiveName}`);
  process.exit(0);
}

const requiredPaths = [
  ".next/BUILD_ID",
  "public",
  "package.json",
  "package-lock.json",
  "next.config.ts",
];

for (const requiredPath of requiredPaths) {
  if (!existsSync(resolve(projectRoot, requiredPath))) {
    throw new Error(`필수 빌드 파일이 없습니다: ${requiredPath}`);
  }
}

const tarCommand = process.platform === "win32" ? "tar.exe" : "tar";
const tarResult = spawnSync(
  tarCommand,
  [
    "--exclude=.next/cache",
    "--exclude=.next/dev",
    "-czf",
    temporaryArchiveName,
    ".next",
    "public",
    "package.json",
    "package-lock.json",
    "next.config.ts",
  ],
  {
    cwd: projectRoot,
    stdio: "inherit",
  },
);

if (tarResult.error) {
  removeArchive(temporaryArchivePath);
  throw new Error(`tar 실행에 실패했습니다: ${tarResult.error.message}`);
}

if (tarResult.status !== 0) {
  removeArchive(temporaryArchivePath);
  throw new Error(`tar가 종료 코드 ${tarResult.status}로 실패했습니다.`);
}

const archiveSize = statSync(temporaryArchivePath).size;
if (archiveSize === 0) {
  removeArchive(temporaryArchivePath);
  throw new Error("생성된 배포 압축파일의 크기가 0입니다.");
}

removeArchive(archivePath);
renameSync(temporaryArchivePath, archivePath);

console.log(`[release] 배포 압축파일 생성 완료: ${archivePath}`);
console.log(`[release] 파일 크기: ${(archiveSize / 1024 / 1024).toFixed(2)} MiB`);
console.log("[release] Cafe24 업로드 경로: /tmp/ocube-homepage.tar.gz");
