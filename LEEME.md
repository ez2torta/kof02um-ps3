# Datos para KOF02UM en PS3

Este helper trae:

- `imagen.kofimg`: la imagen de tablas de la build Steam **2015 x86** que usa
  el port. No la generes desde el exe nuevo: no es compatible.
- `preparar_datos.sh`: arma la carpeta `kofj/` con la imagen + tu `Data/`.

## Uso

```bash
bash preparar_datos.sh --data "/ruta/Data" /media/usb/kofj
# sin películas (PS3 usa KOF_SDL_NO_MOVIES=1):
bash preparar_datos.sh --data "/ruta/Data" --sin-peliculas /media/usb/kofj
```

Queda:

```text
kofj/
  imagen.kofimg
  Data/...
```

Copiá `kofj/` a la raíz de un USB FAT32, o a:

- 720p: `/dev_hdd0/game/KOF0J0720/USRDIR/kofj/`
- 1080p: `/dev_hdd0/game/KOF0J2108/USRDIR/kofj/`

Para HDD, el PKG ya incluye `USRDIR/kofj/imagen.kofimg`; alcanza con copiar
`Data/` dentro de `kofj/`. Este helper es para USB o para armar `kofj/` aparte.

No se distribuyen datos del juego: usá tu copia legal.
