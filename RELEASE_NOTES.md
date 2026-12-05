# KOF 2002 UM — PS3 release (2026-12-05, r4)

Tag: `ps3-release-2026-12-05-r4`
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
2e453e61f78b0cc9a1bee5940ddaff0a67f18732463937e0eb29053cc82d4bf5  kof02um-ps3-release.zip
fd58b9504bc74740b227f30be2d2894da70656cbd3f2c54ebc2ef1339638a3b7  kof02um-ps3-data-helper.zip
```

## Novedades de esta revisión

- **Audio compatible con las dos copias de Steam.**
  - Copia 2015: usa los `.xwb/.xsb` XACT de siempre.
  - Copia moderna: si no hay XACT, usa `Data/game/voice.dat` (2687 WAV, uno
    por cue) y `Data/BGM/UM48000Hz/*.ogg` + `Data/BGM/48000Hz/*.ogg`.
  - No se borra ni se reemplaza el soporte viejo: se elige solo uno.
- **Arregla el cierre instantáneo al subir `kofj/` por FTP.** Las jugables
  r1/r2 se compilaron con `KOF_HDD=1` y exigían `copiado.ok`, un marcador que
  solo se creaba al copiar desde USB. Al subir por FTP el juego salía con
  `copia incompleta`. En r4 una carpeta del disco con `Data/` se usa directo.
- `buscar_raiz()` exige `imagen.kofimg` **y** `Data/` en la misma carpeta.
- Si no encuentra datos, deja en `/dev_hdd0/tmp/kof_resultado.txt` qué rutas
  tienen imagen y cuáles tienen `Data`.
- Busca los datos también en el otro TITLE_ID (720p/1080p).
- Builder de Windows incluido en el helper.

## Audio moderno (detalle)

`Data/game/voice.dat` es un contenedor de 2687 WAV PCM16 mono ~24 kHz, en el
mismo orden que los 2687 cues de efectos/voces. Los 91 OGG de BGM tienen los
mismos nombres que la tabla de música (`BGM00`, `BGM00LOOP`, `21`, `21LOOP`,
`dummy`, ...). El port detecta esta copia automáticamente.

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

1. Crear el release desde el tag `ps3-release-2026-12-05-r4`.
2. Subir `build/ps3_release/kof02um-ps3-release.zip` y
   `build/ps3_release/kof02um-ps3-data-helper.zip`.
3. No subir `build/ps3_data/kofj/` ni ningún dato del juego.
