#!/usr/bin/env bash
# Publica el ZIP del release de PS3 como asset de GitHub.
#
# Uso:
#   tools/publicar_release.sh [repo-principal] [tag]
#
# Ejemplo:
#   tools/publicar_release.sh ../kof02um_decomp ps3-release-2026-12-05
#
# Requiere que el ZIP ya exista en <repo-principal>/build/ps3_release/.
# Si hay `gh` autenticado, crea el release y sube el asset. Si no, imprime
# los comandos para hacerlo a mano. Nunca sube datos del juego.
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
(
    cd "$DIST"
    sha256sum kof02um-ps3-release.zip README.md INSTALL.md RELEASE_NOTES.md \
        > SHA256SUMS
)
echo "Asset preparado: $DIST/kof02um-ps3-release.zip"
sha256sum "$DIST/kof02um-ps3-release.zip"
echo
echo "Recordatorio: NO subas kofj/, Data/ ni ROMs/ISOs."
echo

if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
    gh release create "$TAG" "$DIST/kof02um-ps3-release.zip" \
        --title "KOF02UM PS3 $TAG" \
        --notes-file "$HERE/RELEASE_NOTES.md"
    echo "Release $TAG publicado."
else
    echo "No hay gh autenticado. Creá el repo en GitHub y ejecutá:"
    echo "  git tag -a $TAG -m 'KOF02UM PS3 $TAG'"
    echo "  git push origin $TAG"
    echo "  gh release create $TAG dist/kof02um-ps3-release.zip \\"
    echo "      --title 'KOF02UM PS3 $TAG' --notes-file RELEASE_NOTES.md"
fi
