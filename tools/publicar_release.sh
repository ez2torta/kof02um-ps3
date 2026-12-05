#!/usr/bin/env bash
# Publica el ZIP del release de PS3 como asset de GitHub.
#
# Uso:
#   tools/publicar_release.sh [repo-principal] [tag]
#
# Ejemplo:
#   tools/publicar_release.sh ../kof02um_decomp ps3-release-2026-12-05-r2
#
# Requiere que el ZIP principal ya exista en
# <repo-principal>/build/ps3_release/. El helper (imagen.kofimg + script) se
# arma desde este repo. Si hay `gh` autenticado, crea el release y sube ambos
# assets. Si no, imprime los comandos. Nunca sube datos del juego.
set -euo pipefail
HERE=$(cd "$(dirname "$0")/.." && pwd)
MAIN=${1:-${KOF02UM_REPO:-"$HERE/../kof02um_decomp"}}
TAG=${2:-"ps3-release-$(date +%F)"}
ZIP="$MAIN/build/ps3_release/kof02um-ps3-release.zip"
DIST="$HERE/dist"

[ -f "$ZIP" ] || {
    echo "No encuentro $ZIP" >&2
    echo "Generá el release primero en el repo principal:" >&2
    echo "  cd \"$MAIN\" && tools/ps3/preparar_datos.sh   # datos aparte" >&2
    echo "  # armá build/ps3_release/kof02um-ps3-release.zip con los PKG + README" >&2
    exit 1
}
mkdir -p "$DIST"
cp -f "$ZIP" "$DIST/"
cp -f "$HERE/README.md" "$HERE/INSTALL.md" "$HERE/RELEASE_NOTES.md" "$DIST/" 2>/dev/null || true
"$HERE/tools/empaquetar_helper.sh" "$DIST" >/dev/null
ASSETS=("$DIST/kof02um-ps3-release.zip" "$DIST/kof02um-ps3-data-helper.zip")
(
    cd "$DIST"
    sha256sum kof02um-ps3-release.zip kof02um-ps3-data-helper.zip \
        README.md INSTALL.md RELEASE_NOTES.md > SHA256SUMS
)
echo "Assets preparados:"
sha256sum "$DIST/kof02um-ps3-release.zip" "$DIST/kof02um-ps3-data-helper.zip"
echo
echo "Recordatorio: NO subas kofj/, Data/ ni ROMs/ISOs."
echo

if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
    gh release create "$TAG" "${ASSETS[@]}" \
        --title "KOF02UM PS3 $TAG" \
        --notes-file "$HERE/RELEASE_NOTES.md"
    echo "Release $TAG publicado."
else
    echo "No hay gh autenticado. Creá el repo en GitHub y ejecutá:"
    echo "  git tag -a $TAG -m 'KOF02UM PS3 $TAG'"
    echo "  git push origin $TAG"
    echo "  gh release create $TAG dist/kof02um-ps3-release.zip \\"
    echo "      dist/kof02um-ps3-data-helper.zip \\"
    echo "      --title 'KOF02UM PS3 $TAG' --notes-file RELEASE_NOTES.md"
fi
