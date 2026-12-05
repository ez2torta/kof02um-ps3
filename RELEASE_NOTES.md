# Release — PS3 (2026-12-05)

Tag del repo canónico: `ps3-release-2026-12-05`
Commit de referencia: `c6c92b6` (rama `port/linux-round-closure`)

## Assets

- `kof02um-ps3-release.zip` — 51 MB
  - `kof_prueba_720_jugable.pkg` (TITLE_ID `KOF0J0720`)
  - `kof_prueba_1080_jugable.pkg` (TITLE_ID `KOF0J2108`)
  - `README.md`
  - `SHA256SUMS`

SHA256 del ZIP:

```text
42d90d0bf8d55600e41a51585bbf6508910361dcce0809c82cc280f918ca684b  kof02um-ps3-release.zip
```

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
