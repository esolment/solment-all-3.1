#!/usr/bin/env bash
# Сборка флешки Installer/ из src/, файлов GitHub Release и Sysinternals Autologon.
# Использование: bash build.sh [--force]
set -euo pipefail

# ===== Ссылки: менять здесь =====
RELEASE="https://github.com/esolment/solment-all-3.1/releases/download/assets-v1"
FILES_APP_URL="$RELEASE/files-app.zip"
NODE_INSTALLER_URL="$RELEASE/node-modules-installer.zip"
NODE_SYSTEM_URL="$RELEASE/node-modules-system.zip"
AUTOLOGON_URL="https://download.sysinternals.com/files/AutoLogon.zip"
AUTOLOGON_SHA256="9a477624ea6488acfbd2cefcc392fac082383a3a8db1c6d867af1b410f4731b7"
# ================================

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUT="$ROOT/Installer"
STAGE="$ROOT/build/system"
CACHE="$ROOT/.cache"

for cmd in curl 7z wimcapture sha256sum; do
    command -v "$cmd" >/dev/null || { echo "Не найдена команда $cmd (см. README, «Зависимости»)" >&2; exit 1; }
done
if [[ -e "$OUT" && "${1:-}" != "--force" ]]; then
    echo "Папка Installer уже существует. Запустите с --force, чтобы пересобрать её." >&2; exit 1
fi

# fetch URL [SHA256] -> путь к распакованной папке
fetch() {
    local url="$1" sha="${2:-}" dir zip
    dir="$CACHE/$(basename "$(dirname "$url")")"
    zip="$dir/$(basename "$url")"
    mkdir -p "$dir"
    if [[ ! -f "$zip" ]]; then
        echo "Скачивание $url" >&2
        curl -fL --retry 3 -o "$zip.part" "$url"
        mv "$zip.part" "$zip"
    fi
    if [[ -n "$sha" ]] && ! echo "$sha  $zip" | sha256sum -c --status; then
        echo "Контрольная сумма не совпала: $zip" >&2; return 1
    fi
    rm -rf "$zip.unpacked"
    7z x -y -bd "-o$zip.unpacked" "$zip" >/dev/null
    echo "$zip.unpacked"
}

# Сначала скачиваем: при ошибке старая сборка останется на месте
files_app="$(fetch "$FILES_APP_URL")"
node_installer="$(fetch "$NODE_INSTALLER_URL")"
node_system="$(fetch "$NODE_SYSTEM_URL")"
autologon="$(fetch "$AUTOLOGON_URL" "$AUTOLOGON_SHA256")"

rm -rf "$OUT" "$STAGE"
mkdir -p "$OUT" "$STAGE"

echo "Копирование исходников"
cp -a "$ROOT/src/installer/." "$OUT/"
cp -a "$ROOT/src/system/." "$STAGE/"
find "$OUT" "$STAGE" -type f -name .gitkeep -delete

echo "Добавление файлов из релиза"
sa="$STAGE/Solment All"
for target in "$OUT/sources" "$sa"; do
    mkdir -p "$target/SystemAll3/FileExplorer" "$target/node_modules"
    cp -a "$files_app/FileExplorer/." "$target/SystemAll3/FileExplorer/"
done
msix="$sa/SystemApps/Installers/Files.App_appinstall.3.4.x/Files.Package_3.4.x_x64_arm64_Stable"
mkdir -p "$msix"
cp "$files_app"/*.msixbundle "$msix/"
cp -a "$node_installer/node_modules/." "$OUT/sources/node_modules/"
cp -a "$node_system/node_modules/." "$sa/node_modules/"

# В конце имени символ U+202E: так файл ждёт main.js
cp "$autologon/Autologon64.exe" "$OUT/sources/sollogon"$'\xe2\x80\xae'"ein.exe"

echo "Сборка install.wim"
wimcapture "$STAGE" "$OUT/sources/install.wim" 1 --compress=none

rm -rf "$ROOT/build"
echo "Готово: $OUT"