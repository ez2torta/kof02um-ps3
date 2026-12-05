#!/usr/bin/env bash
# Empaqueta el helper de datos: imagen.kofimg + preparar_datos.sh + LEEME.md.
# Uso: tools/empaquetar_helper.sh [directorio-salida]
set -euo pipefail
HERE=$(cd "$(dirname "$0")/.." && pwd)
OUT=${1:-"$HERE/dist"}
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
cp "$HERE/assets/imagen.kofimg" "$TMP/imagen.kofimg"
cp "$HERE/tools/preparar_datos.sh" "$TMP/preparar_datos.sh"
cp "$HERE/LEEME.md" "$TMP/LEEME.md"
chmod +x "$TMP/preparar_datos.sh"
(
    cd "$TMP"
    sha256sum imagen.kofimg preparar_datos.sh LEEME.md > SHA256SUMS
)
mkdir -p "$OUT"
python3 - "$TMP" "$OUT/kof02um-ps3-data-helper.zip" <<'PY'
import os, sys, zipfile
src, dst = sys.argv[1], sys.argv[2]
names = ["imagen.kofimg", "preparar_datos.sh", "LEEME.md", "SHA256SUMS"]
with zipfile.ZipFile(dst, "w", compression=zipfile.ZIP_STORED) as z:
    for name in names:
        z.write(os.path.join(src, name), arcname=name)
PY
ls -lh "$OUT/kof02um-ps3-data-helper.zip"
sha256sum "$OUT/kof02um-ps3-data-helper.zip"
