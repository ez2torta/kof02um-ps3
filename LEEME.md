# Datos para KOF02UM en PS3

Este helper trae:

- `imagen.kofimg`: la imagen de tablas de la build Steam **2015 x86** que usa
  el port. No la generes desde el exe nuevo: no es compatible.
- `preparar_datos.sh`: builder para Linux/macOS.
- `windows/preparar_datos.bat` y `windows/preparar_datos.ps1`: builder para
  Windows.
- `windows/LEEME-WINDOWS.md`: guía paso a paso para Windows + FTP.

## Windows (recomendado)

1. Descomprimí el helper.
2. Doble clic en `windows\preparar_datos.bat`.
3. Pegá (o arrastrá) la ruta de tu `Data\` de Steam.
4. Subí la carpeta `kofj\` que se crea por FTP a:

   - 720p: `/dev_hdd0/game/KOF0J0720/USRDIR/kofj/`
   - 1080p: `/dev_hdd0/game/KOF0J2108/USRDIR/kofj/`

   El PKG r4 ya trae `imagen.kofimg` en esa carpeta, pero el builder te deja
   un `kofj` completo para USB o para reemplazar todo.

Detalle completo: `windows\LEEME-WINDOWS.md`.

## Linux/macOS

```bash
bash preparar_datos.sh --data "/ruta/Data" /media/usb/kofj
# sin películas (PS3 usa KOF_SDL_NO_MOVIES=1):
bash preparar_datos.sh --data "/ruta/Data" --sin-peliculas /media/usb/kofj
```

Queda:

```text
kofj/
  imagen.kofimg
  copiado.ok
  Data/...
```

`copiado.ok` es un archivo vacío de compatibilidad con los PKG r1/r2; en r4 no
molesta.

Copiá `kofj/` a la raíz de un USB FAT32, o a:

- 720p: `/dev_hdd0/game/KOF0J0720/USRDIR/kofj/`
- 1080p: `/dev_hdd0/game/KOF0J2108/USRDIR/kofj/`

Para HDD, el PKG r4 ya incluye `USRDIR/kofj/imagen.kofimg`; alcanza con copiar
`Data/` dentro de `kofj/`. Este helper es para USB o para armar `kofj/` aparte.

No se distribuyen datos del juego: usá tu copia legal.
