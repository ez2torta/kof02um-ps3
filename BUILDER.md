# Builder de datos (`kofj/`)

Tres formas de armar `kofj/`. La carpeta final es:

```text
kofj/
  imagen.kofimg
  copiado.ok
  Data/
    game/
    ui/
    atlas/
    fonts/
    logos/
    ...
```

`imagen.kofimg` y `copiado.ok` los pone el builder; `Data/` sale de tu copia
legal.

## Windows

Descargá `kof02um-ps3-data-helper.zip`, descomprimilo y ejecutá:

```text
windows\preparar_datos.bat
```

Pide (o recibe arrastrada) la carpeta `Data` de Steam, copia `imagen.kofimg`,
`Data/` y crea `copiado.ok`. Después subí `kofj/` por FTP o copialo a un USB.

## Linux/macOS

```bash
tools/preparar_datos.sh /media/usb/kofj --data "/ruta/Data"
# sin películas:
tools/preparar_datos.sh /media/usb/kofj --data "/ruta/Data" --sin-peliculas
```

## Página web estática

Está en [`docs/`](docs/):

```text
https://github.com/ez2torta/kof02um-ps3/tree/main/docs
```

Si GitHub Pages está activo:

```text
https://ez2torta.github.io/kof02um-ps3/
```

La página no sube nada. Permite:

- Validar `Data/` (estructura y audio).
- En Chrome/Edge, copiar `kofj/` a un USB o carpeta local.
- Omitir `movie/`.
- Descargar `imagen.kofimg`.

En Firefox/Safari solo valida y descarga la imagen; para copiar usá Chrome/Edge
o el builder de Windows.

## Rutas en la PS3

```text
720p : /dev_hdd0/game/KOF0J0720/USRDIR/kofj/
1080p: /dev_hdd0/game/KOF0J2108/USRDIR/kofj/
```

o `USB/kofj/`.

## Audio moderno

La copia moderna usa `Data/game/voice.dat` + `Data/BGM/**/*.ogg`; el port lo
detecta solo. Si querés el camino XACT PCM, generá los cuatro bancos con el
conversor del repo principal:

```bash
python3 tools/audio/reconstruir_xact.py \
    --data "/ruta/Data" --imagen datos/imagen.kofimg --out /ruta/salida
```

Requiere `ffmpeg`. Copiá los cuatro a `Data/game/`. La página web también
puede hacer esta conversión en Chrome/Edge, sin subir nada.

No subas `Data/` ni audio al release: son datos del juego.
