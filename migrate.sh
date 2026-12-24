#!/usr/bin/env bash
# Разовый перенос: из старой папки Installer/ в src/ и release/. Installer/ не изменяется.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OLD="$ROOT/Installer"
SRC="$ROOT/src"
REL="$ROOT/release"
inst="$SRC/installer"
sys="$SRC/system"
sa="$sys/Solment All"

for cmd in 7z wimapply; do
    command -v "$cmd" >/dev/null || { echo "Command not found: $cmd (see the dependencies section in README)" >&2; exit 1; }
done
[[ ! -e "$SRC" && ! -e "$REL" ]] || { echo "The src or release folder already exists." >&2; exit 1; }
for need in sources/install.wim sources/node_modules; do
    [[ -e "$OLD/$need" ]] || { echo "Missing Installer/$need" >&2; exit 1; }
done
[[ -f "$OLD/sources/node_modules/electron/dist/electron.exe" ]] ||
    echo "WARNING: the installer node_modules has no Windows electron.exe (see README)." >&2
mkdir -p "$inst" "$sys" "$REL/files-app" "$REL/node-installer" "$REL/node-system"

# 1. Флешка без install.wim и sollogon (его скачивает build)
cp -a "$OLD/." "$inst/"
rm "$inst/sources/install.wim"
rm -f "$inst"/sources/sollogon*.exe

# 2. Распаковка образа
wimapply "$OLD/sources/install.wim" 1 "$sys"

# 3. Крупное и node_modules уходит в release/
mv "$inst/sources/node_modules" "$REL/node-installer/"
mv "$sa/node_modules" "$REL/node-system/"
mv "$sa/SystemAll3/FileExplorer" "$REL/files-app/"
rm -rf "$inst/sources/SystemAll3/FileExplorer"   # та же копия
find "$sa/SystemApps" -type f -name '*.msixbundle' -exec mv {} "$REL/files-app/" \;

# 4. .gitkeep в пустые папки
find "$SRC" -type d -empty -exec touch '{}/.gitkeep' \;

# 5. Архивы для релиза
for pair in files-app:files-app node-installer:node-modules-installer node-system:node-modules-system; do
    dir="$REL/${pair%%:*}"
    (cd "$dir" && 7z a -tzip -bd "$REL/${pair##*:}.zip" . >/dev/null)
    rm -rf "$dir"
done

echo "Files over 100 MB in src (should be empty):"
find "$SRC" -type f -size +100M