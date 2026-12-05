# Release — PS3 (2026-12-05, r1)

Tag: `ps3-release-2026-12-05-r1`
Repo canónico: `ez2torta/kof02um_decomp` (commit de referencia `058f6bd`)

## Assets

- `kof02um-ps3-release.zip` — 51 MB
  - `kof_prueba_720_jugable.pkg` (TITLE_ID `KOF0J0720`)
  - `kof_prueba_1080_jugable.pkg` (TITLE_ID `KOF0J2108`)
  - `README.md`
  - `SHA256SUMS`

SHA256 del ZIP:

```text
a4d5a1e26e3477a392d9a4de7ad934a7e6102b8ebcf9a283565c0c4315499256  kof02um-ps3-release.zip
```

## Novedades de esta revisión

- Icono del XMB nuevo (`ICON0.PNG`).
- Fondo/wallpaper del juego (`PIC0.PNG` y `PIC1.PNG`).
- Los dos PKG (720p y 1080p) llevan el arte dentro.
- El arte es propio (texto y formas), sin assets del juego.

## Datos

El release **no incluye datos del juego**. El PKG solo lleva el ejecutable; la
carpeta `kofj/` (`imagen.kofimg` + `Data/`, ~1.5 GB) va en un USB o en
`/dev_hdd0/game/<TITLE_ID>/USRDIR/kofj/`. Ver `INSTALL.md`.

## Por qué no hay un PKG único con datos

El `pkg` de psl1ght v0.6 hace *segfault* al empaquetar 1.2–1.5 GB de datos.
Se probó con el `Data` completo y sin `movie/`; en ambos casos terminó con
`Segmentation fault`. El reparto soportado es PKG + `kofj` externo.

## Límites conocidos

- Requiere CFW/HEN (PKG homebrew de psl1ght).
- El port PS3 es una versión de prueba; no tiene toda la paridad de PC.
- El modo NeoGeo con el KOF2002 vanilla sigue bloqueado en el PSEL.
- Los datos del juego no se distribuyen; cada usuario aporta los suyos.
