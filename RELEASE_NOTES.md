# Release — PS3 (2026-12-05, r2)

Tag: `ps3-release-2026-12-05-r2`
Repo canónico: `ez2torta/kof02um_decomp` (commit de referencia `dc2438c`)

## Assets

- `kof02um-ps3-release.zip` — 53 MB
  - `kof_prueba_720_jugable.pkg` (TITLE_ID `KOF0J0720`)
  - `kof_prueba_1080_jugable.pkg` (TITLE_ID `KOF0J2108`)
  - `README.md`
  - `SHA256SUMS`
- `kof02um-ps3-data-helper.zip` — 897 KB
  - `imagen.kofimg` (build 2015 x86)
  - `preparar_datos.sh`
  - `LEEME.md`
  - `SHA256SUMS`

SHA256:

```text
44a5aaabc1ddbaea95b51586696f9af91c9026905f5b32d121ccc6275f505b8b  kof02um-ps3-release.zip
ff1c861b6bedc276ecabe92b0f070cd8bc7651a7990de83010205dfd5588a44f  kof02um-ps3-data-helper.zip
```

## Novedades de esta revisión

- Los dos PKG incluyen `USRDIR/kofj/imagen.kofimg`; para HDD solo copiás
  `Data/` en `USRDIR/kofj/Data/`.
- Icono del XMB (`ICON0.PNG`), fondo (`PIC0.PNG`) y wallpaper (`PIC1.PNG`)
  dentro de los PKG.
- Helper de datos para USB (`imagen.kofimg` + `preparar_datos.sh`).
- Arte propio, sin assets del juego.

## Compatibilidad de `imagen.kofimg`

| Build | Imagen | Estado |
|---|---|---|
| Steam 2015 x86 (viejo) | `image_size=0x297f000`, `entry=0x2d3356` | **Soportada** |
| Steam nuevo x86 | `image_size=0x4016000`, `entry=0x55092a` | **No**: mapea y muere al entrar |
| Steam nuevo x64 | PE32+ | **No**: el runtime es x86 |

La imagen incluida es la vieja. **No la generes desde el exe nuevo.** El
`Data/` del build nuevo arranca con la imagen vieja (probado 600 frames con el
`Data` del mod), pero la paridad completa no está garantizada.

## Datos

El release **no incluye `Data/`**. La carpeta `Data/` va en el disco interno
(`USRDIR/kofj/Data/`) o, para USB, en `kofj/Data/` junto a la imagen del
helper. Ver `INSTALL.md`.

## Por qué no hay un PKG único con datos

El `pkg` de psl1ght v0.6 hace *segfault* al empaquetar 1.2–1.5 GB de datos.
Se probó con el `Data` completo y sin `movie/`; en ambos casos terminó con
`Segmentation fault`. El reparto soportado es PKG + `Data/` externo.

## Límites conocidos

- Requiere CFW/HEN (PKG homebrew de psl1ght).
- El port PS3 es una versión de prueba; no tiene toda la paridad de PC.
- El modo NeoGeo con el KOF2002 vanilla sigue bloqueado en el PSEL.
- Los datos del juego no se distribuyen; cada usuario aporta los suyos.
