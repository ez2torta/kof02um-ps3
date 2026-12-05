# KOF 2002 UM — PS3 release (2026-12-05, r5)

Tag: `ps3-release-2026-12-05-r5`
Nombre en el XMB: **KOF2002UM PS3 release (r5)**
Repo de distribución: `ez2torta/kof02um-ps3`

## Assets

- `kof02um-ps3-release.zip` — ~54 MB
  - `kof_prueba_720_jugable.pkg` (TITLE_ID `KOF0J0720`)
  - `kof_prueba_1080_jugable.pkg` (TITLE_ID `KOF0J2108`)
  - `README.md` (instalación)
  - `SHA256SUMS`
- `kof02um-ps3-data-helper.zip` — ~909 KB
  - `imagen.kofimg` (build 2015 x86)
  - `preparar_datos.sh` (Linux/macOS)
  - `windows/preparar_datos.bat` y `windows/preparar_datos.ps1`
  - `windows/LEEME-WINDOWS.md`
  - `LEEME.md`
  - `SHA256SUMS`

SHA256:

```text
daf382bd463a86ea015a952d3875fe6cc9ea3ea2490e29ea28cc76d8b5e02045  kof02um-ps3-release.zip
11dcb6bd1aadd2e2f824643278ee3186d84b06f2110acd903174a3f8fb77e79d  kof02um-ps3-data-helper.zip
```

## Novedades de esta revisión

- **Menús, selección y winquotes sin tirones de audio.** La decodificación de
  BGM OGG pasó a un hilo propio con prioridad 1100 (el juego usa 1000). La
  carga de efectos quedó en 1050. La mezcla sigue en 400. El hilo del juego ya
  no espera a que se decodifique una pista.
- **BGM con loop correcto.** `BGMxx` + `BGMxxLOOP` se reproducen como intro +
  bucle; si el juego pide `BGMxxLOOP` directamente, se loopea ese archivo.
- **Nombre nuevo en el XMB:** `KOF2002UM PS3 release (r5)`.
- Audio compatible con las dos copias de Steam:
  - Copia 2015: `.xwb/.xsb` XACT, como siempre.
  - Copia moderna: `Data/game/voice.dat` + `Data/BGM/UM48000Hz/*.ogg` y
    `Data/BGM/48000Hz/*.ogg`.
  - No se borra el soporte viejo: se elige automáticamente.
- Se mantienen los arreglos de r3/r4:
  - Datos por FTP sin `copiado.ok`.
  - `buscar_raiz()` exige `imagen.kofimg` + `Data/`.
  - Diagnóstico en `/dev_hdd0/tmp/kof_resultado.txt`.
  - Busca también en el otro TITLE_ID.
  - Builder de Windows en el helper.

## Audio moderno (detalle)

`Data/game/voice.dat` es un contenedor de 2687 WAV PCM16 mono ~24 kHz, en el
mismo orden que los 2687 cues de efectos/voces. Los 91 OGG de BGM tienen los
mismos nombres que la tabla de música (`BGM00`, `BGM00LOOP`, `21`, `21LOOP`,
`dummy`, ...).

En PS3 el OGG se decodifica con `libvorbisfile` del SDK. En PC se puede probar
compilando con `-DKOF_VORBIS`.

## Compatibilidad de `imagen.kofimg`

| Build | Imagen | Estado |
|---|---|---|
| Steam 2015 x86 (viejo) | `image_size=0x297f000`, `entry=0x2d3356` | **Soportada** |
| Steam nuevo x86 | `image_size=0x4016000`, `entry=0x55092a` | **No**: mapea y muere al entrar |
| Steam nuevo x64 | PE32+ | **No**: el runtime es x86 |

La imagen incluida es la vieja. **No la generes desde el exe nuevo.** El
`Data/` del build nuevo arranca con la imagen vieja, pero la paridad completa
no está garantizada.

## Datos

El release **no incluye `Data/`**. La carpeta `Data/` va en el disco interno
(`USRDIR/kofj/Data/`) o, para USB, en `kofj/Data/` junto a la imagen. Ver
`INSTALL.md`.

## Por qué no hay un PKG único con datos

El `pkg` de psl1ght v0.6 hace *segfault* al empaquetar 1.2–1.5 GB de datos.
Se probó con el `Data` completo y sin `movie/`; en ambos casos terminó con
`Segmentation fault`. El reparto soportado es PKG + `Data/` externo.

## Límites conocidos

- Requiere CFW/HEN (PKG homebrew de psl1ght).
- El port PS3 es una versión de prueba; no tiene toda la paridad de PC.
- El modo NeoGeo con el KOF2002 vanilla sigue bloqueado en el PSEL.
- Los datos del juego no se distribuyen; cada usuario aporta los suyos.

## Publicar en GitHub

1. Crear el release desde el tag `ps3-release-2026-12-05-r5`.
2. Subir `build/ps3_release/kof02um-ps3-release.zip` y
   `build/ps3_release/kof02um-ps3-data-helper.zip`.
3. No subir `build/ps3_data/kofj/` ni ningún dato del juego.
