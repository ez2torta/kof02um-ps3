# Instalación en PS3 (r13)

El release r13 es **un solo PKG 1080p**. La consola baja a 720/480 si no hay
1080. Incluye `USRDIR/kofj/imagen.kofimg`, icono, `PIC0` y wallpaper.

## 1. Instalar el PKG

| Archivo | TITLE_ID |
|---|---|
| `kof02um-ps3-1080-r13.pkg` | `KOF0J2108` |

Instalalo desde el XMB (`Install Package Files`).

## 2. Armar `kofj/`

### Builder web (recomendado para Data moderna)

**https://ez2torta.github.io/kof02um-ps3/**

En Chrome/Edge:

1. Elegí `Data` y validá.
2. Marcá **Generar audio XACT PCM**.
3. Elegí la raíz del USB o una carpeta.
4. La página crea `kofj/` con `imagen.kofimg`, `copiado.ok`, `Data/` y los
   cuatro bancos XACT en `Data/game/`.

No sube nada. Tarda varios minutos y ocupa ~421 MB. Los loops reales salen
del XACT 2015; los jingles de win/menú no se loopean. Chrome salta
`~settings.bin` porque no permite `~`; el port no usa ese archivo.

### Windows

El helper `kof02um-ps3-data-helper.zip` trae `windows\preparar_datos.bat`.
Copia `imagen.kofimg` + `Data/` + `copiado.ok`, pero **no convierte audio**.
Sirve si tu `Data` ya trae los cuatro bancos XACT de 2015. Para Data moderna,
usá el builder web.

### Linux/macOS

```bash
tools/preparar_datos.sh /media/usb/kofj --data "/ruta/Data"
```

Para audio moderno, usá `tools/audio/reconstruir_xact.py` del repo principal
(requiere `ffmpeg`), o el builder web.

## 3. Dónde va

Disco interno:

```text
/dev_hdd0/game/KOF0J2108/USRDIR/kofj/
```

USB:

```text
USB/kofj/
```

Tiene que quedar `kofj/imagen.kofimg` y `kofj/Data/...` en la misma carpeta.

## 4. Audio

r13 usa **XACT**, no `voice.dat`/OGG. Si no hay cuatro bancos XACT en
`Data/game/`, no hay sonido. El builder web los genera con loops reales.

## 5. Notas

- Requiere CFW/HEN.
- El port es una versión de prueba; no tiene toda la paridad de PC.
- El modo NeoGeo con KOF2002 vanilla sigue bloqueado en el PSEL.
- No se distribuyen datos del juego.
