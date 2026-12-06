# KOF 2002 UM — PS3 (port)

Port homebrew de *The King of Fighters 2002 Unlimited Match* para PS3.
Este repo es **solo de distribución**: README, instrucciones y releases. El
código y el build están en el repo canónico
[`ez2torta/kof02um_decomp`](https://github.com/ez2torta/kof02um_decomp).

![Icono](assets/ICON0.PNG)

![Wallpaper](assets/PIC1.PNG)

## Requisitos

- PS3 con CFW/HEN y un instalador de PKG (Package Manager / multiMAN).
- Una copia legal del juego en PC (la carpeta `Data/`).
- **No se incluyen datos del juego**: los aporta cada usuario.

## Instalación rápida (r13)

1. Descargá `kof02um-ps3-1080-r13.pkg` del release.
2. Instalalo desde el XMB (`Install Package Files`).
3. Armá `kofj/` con el builder (abajo).
4. Copiá `kofj/` al disco interno o a un USB.
5. Iniciá el juego.

El PKG r13 es **solo 1080p**, pero la consola baja a 720/480 si no hay 1080.
Incluye `USRDIR/kofj/imagen.kofimg`, icono, `PIC0` y wallpaper.

## Cómo armar los datos correctamente

La carpeta final tiene que quedar así:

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

### Opción recomendada: builder web

Abrí:

**https://ez2torta.github.io/kof02um-ps3/**

En Chrome/Edge de escritorio:

1. Elegí tu carpeta `Data` de Steam y validala.
2. Marcá **“Generar audio XACT PCM”**.
3. Elegí la raíz de un USB o una carpeta local.
4. La página crea `kofj/` con `imagen.kofimg`, `copiado.ok`, `Data/` y los
   cuatro bancos XACT en `Data/game/`.

El builder web decodifica `voice.dat` y los OGG con Web Audio y escribe los
bancos PCM con los loops reales del XACT 2015. Los jingles cortos de
win/menú no se loopean; los stages y los `...LOOP` sí.

No sube nada a internet. Necesita Chrome/Edge y tarda varios minutos; el
resultado pesa ~421 MB. Chrome no permite nombres con `~`, así que salta
`~settings.bin`; el port no usa ese archivo.

### Opción Windows

El helper `kof02um-ps3-data-helper.zip` trae:

```text
windows\preparar_datos.bat
```

Ese builder copia `imagen.kofimg` + `Data/` + `copiado.ok`, pero **no
convierte audio**. Sirve si tu `Data` ya tiene los cuatro bancos XACT de
2015. Si tu copia es la moderna (`voice.dat` + OGG), usá el builder web para
generar el audio; si no, r13 no va a tener sonido.

Detalle: [`windows/LEEME-WINDOWS.md`](windows/LEEME-WINDOWS.md).

### Opción Linux/macOS

```bash
tools/preparar_datos.sh /media/usb/kofj --data "/ruta/Data"
```

Eso copia los datos. Para convertir audio moderno a XACT PCM con loops, usá
el conversor del repo principal:

```bash
python3 tools/audio/reconstruir_xact.py \
    --data "/ruta/Data" \
    --imagen datos/imagen.kofimg \
    --loops /ruta/loops.tsv \
    --out /ruta/salida
```

Requiere `ffmpeg`.

### Dónde va

Disco interno (r13, TITLE_ID `KOF0J2108`):

```text
/dev_hdd0/game/KOF0J2108/USRDIR/kofj/
```

o USB:

```text
USB/kofj/
```

No pongas `Data/` dentro de otra carpeta: tiene que ser `kofj/Data/...`.

## Audio y loops

r13 usa **XACT** y respeta `bucle_inicio`/`bucle_largo` del `.xwb`. No tiene
el camino moderno `voice.dat`/OGG de r5.

- Si tu `Data` es de 2015 y ya trae los cuatro `.xwb/.xsb`, el builder solo
  los copia.
- Si tu `Data` es moderna, el builder web genera los cuatro bancos PCM; sin
  esos archivos r13 no tiene sonido.
- Los loops reales salen del XACT 2015. Los cues de win/menú cortos quedan
  sin loop.

## Release actual

- Tag del repo principal: `ps3-release-2026-12-06-r13`.
- Nombre en el XMB: `KOF2002UM PS3 release (r13)`.
- Asset: `kof02um-ps3-1080-r13.pkg` (27 MB).
- SHA256:
  ```text
  0c7f965a2b8be18677dc254a3482e2c86c9adf2219048df00fcd27448f774c86  kof02um-ps3-1080-r13.pkg
  ```
- Notas: [`RELEASE_R6.md`](RELEASE_R6.md).

### Cambios de r13

- Rebuild de PS3 con las correcciones de matemáticas CRT del port:
  `0x006d2f80` era **atan**, no `sin`; se agregaron `sqrt`, `atof` y
  `strtod` al ABI float80.
- Corregido el call-site `0x6a4fbf`: ahora llama a la etiqueta traducida
  29696 en vez de un binding nativo sin destino. La ruta de botones/ataques
  de la pelea queda habilitada.
- Se mantienen de r12: menú de práctica navegable, KEY SETTING restaurado,
  splash de 20 s, persistencia de BATTLE SETTING y BOTONES con A/B/C/D.
- Base v11 (`42ff796`), compilada con `OPT=2` para recuperar rendimiento.
- Solo 1080p; la consola baja a 720/480 si hace falta.
- Audio XACT y loop real del `.xwb`.
- Icono, wallpaper e `imagen.kofimg` incluidos.

Pendiente de fidelidad: argumentos de pila del verificador en 4514/4515/4517,
diferencia de 29233 y `atan2` (`0x006d231a`).

## Por qué no hay un PKG único con datos

El `pkg` de psl1ght v0.6 hace *segfault* al empaquetar 1.2–1.5 GB. Por eso el
reparto es **PKG del ejecutable + `Data/` externo**. El PKG r13 ya incluye
`USRDIR/kofj/imagen.kofimg`; solo falta tu `Data/` y el audio.

## Compatibilidad de `imagen.kofimg`

El código traducido es de la **build Steam 2015 x86**:

| Build | Imagen | Estado |
|---|---|---|
| Steam 2015 x86 (viejo) | `image_size=0x297f000`, `entry=0x2d3356` | **Soportada** |
| Steam nuevo x86 | `image_size=0x4016000`, `entry=0x55092a` | **No**: mapea y muere al entrar |
| Steam nuevo x64 | PE32+ | **No**: el runtime es x86 |

Usá la imagen incluida en el PKG/helper. **No la generes desde el exe nuevo.**
El `Data/` del build nuevo arranca con la imagen vieja, aunque la paridad
completa no está garantizada.

## Legal

- No afiliado a SNK. *The King of Fighters* y *KOF 2002 UM* son marcas de SNK.
- Este repo no contiene ROMs, ISOs, `Data/` ni gráficos/audio/vídeo del juego.
- `assets/imagen.kofimg` es un volcado de tablas del exe (909 KB) que el port
  necesita; se puede regenerar desde tu propio exe de la build 2015.
- El PKG es homebrew (psl1ght) y requiere CFW/HEN.
- Usalo solo con una copia legal del juego.
