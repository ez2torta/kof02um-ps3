#!/usr/bin/env bash
# Arma la carpeta kofj (imagen.kofimg + Data) para la version PS3.
#
# Uso:
#   bash preparar_datos.sh --data "/ruta/Data" [/media/usb/kofj]
#   bash preparar_datos.sh --data "/ruta/Data" --sin-peliculas /media/usb/kofj
#
# La imagen.kofimg viene incluida en el helper. Si tenés otra, pasala con
# --imagen RUTA. La carpeta Data es la de tu copia legal del juego.
set -euo pipefail
HERE=$(cd "$(dirname "$0")/.." && pwd)
DEST="kofj"
DATA=${KOF_DATA:-}
IMG=${KOF_IMG:-}
SIN_PELICULAS=0
while [ $# -gt 0 ]; do
    case "$1" in
        --data) DATA=${2:?falta la ruta}; shift 2;;
        --imagen) IMG=${2:?falta la ruta}; shift 2;;
        --sin-peliculas) SIN_PELICULAS=1; shift;;
        -h|--help) sed -n '2,13p' "$0"; exit 0;;
        *) DEST=$1; shift;;
    esac
done

if [ -z "$IMG" ]; then
    for candidato in \
        "$HERE/imagen.kofimg" \
        "$HERE/assets/imagen.kofimg" \
        "$PWD/imagen.kofimg" \
        "$PWD/assets/imagen.kofimg"; do
        if [ -f "$candidato" ] && [ "$(head -c 8 "$candidato")" = "KOFIMG01" ]; then
            IMG=$candidato
            break
        fi
    done
fi
if [ -z "$IMG" ] || [ ! -f "$IMG" ]; then
    echo "Falta imagen.kofimg." >&2
    echo "Descargala del release (asset kof02um-ps3-data-helper.zip) o pasá --imagen RUTA." >&2
    exit 1
fi

# El código traducido es de la build Steam 2015 x86. El exe nuevo x86/x64 no
# produce una imagen compatible.
if ! python3 - "$IMG" <<'PY'
import struct, sys
b = open(sys.argv[1], 'rb').read(20)
if len(b) < 20 or b[:8] != b'KOFIMG01':
    sys.exit(1)
base, size, entry = struct.unpack_from('<III', b, 8)
sys.exit(0 if (base, size, entry) == (0x400000, 0x297f000, 0x2d3356) else 1)
PY
then
    echo "ERROR: $IMG no es la build Steam 2015 x86 soportada." >&2
    echo "       Usá la imagen incluida en el helper; el exe nuevo no es compatible." >&2
    exit 1
fi

if [ -z "$DATA" ]; then
    for candidato in \
        "$PWD/Data" \
        "$HERE/Data" \
        "$PWD/The King of Fighters 2002 Unlimited Match/Data" \
        "$HERE/../kof02um_decomp/The King of Fighters 2002 Unlimited Match/Data"; do
        if [ -d "$candidato" ]; then DATA=$candidato; break; fi
    done
fi
if [ -z "$DATA" ] || [ ! -d "$DATA" ]; then
    echo "Falta la carpeta Data del juego. Pasá --data RUTA o definí KOF_DATA." >&2
    exit 1
fi

mkdir -p "$DEST"
cp -f "$IMG" "$DEST/imagen.kofimg"
# Compatibilidad con PKG r1/r2: su modo HDD exigia este marcador.
touch "$DEST/copiado.ok"
rm -rf "$DEST/Data"
if ! cp -al "$DATA" "$DEST/Data" 2>/dev/null; then
    cp -a "$DATA" "$DEST/Data"
fi
if [ "$SIN_PELICULAS" = 1 ]; then
    rm -rf "$DEST/Data/movie"
fi
du -sh "$DEST"
echo "Datos listos en $DEST"
echo "USB: copiá esa carpeta como kofj/ en la raíz del USB."
echo "HDD: copiala en /dev_hdd0/game/KOF0J0720/USRDIR/kofj/ (720p)"
echo "     o en /dev_hdd0/game/KOF0J2108/USRDIR/kofj/ (1080p)."
