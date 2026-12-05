#!/usr/bin/env bash
# Empaqueta el helper de datos: imagen.kofimg + preparar_datos.sh + LEEME.md
# + builder de Windows (windows/).
# Uso: tools/empaquetar_helper.sh [directorio-salida]
set -euo pipefail
HERE=$(cd "$(dirname "$0")/.." && pwd)
OUT=${1:-"$HERE/dist"}
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
cp "$HERE/assets/imagen.kofimg" "$TMP/imagen.kofimg"
cp "$HERE/tools/preparar_datos.sh" "$TMP/preparar_datos.sh"
cp "$HERE/LEEME.md" "$TMP/LEEME.md"
cp -a "$HERE/windows" "$TMP/windows"
chmod +x "$TMP/preparar_datos.sh"
(
    cd "$TMP"
    find . -type f ! -name SHA256SUMS -print0 \
        | sort -z \
        | xargs -0 sha256sum > SHA256SUMS
)
mkdir -p "$OUT"
python3 - "$TMP" "$OUT/kof02um-ps3-data-helper.zip" <<'PY'
import os, sys, zipfile
src, dst = sys.argv[1], sys.argv[2]
with zipfile.ZipFile(dst, "w", compression=zipfile.ZIP_STORED) as z:
    for root, dirs, files in os.walk(src):
        dirs.sort()
        for name in sorted(files):
            full = os.path.join(root, name)
            rel = os.path.relpath(full, src)
            z.write(full, arcname=rel)
PY
ls -lh "$OUT/kof02um-ps3-data-helper.zip"
sha256sum "$OUT/kof02um-ps3-data-helper.zip"
