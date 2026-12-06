# KOF2002UM PS3 — r6

Tag: `ps3-release-2026-12-06-r6`

Asset: `kof02um-ps3-1080-r6.pkg` (27 MB)

SHA256:

```text
34125985dcc77e60b12f6d0df7d34a6f33c87ad71cb151e80d9079eaa21a1c61
```

- Base: v11 (`42ff796`), la build que funciona bien gráficamente.
- Compilado con `OPT=2`.
- Audio XACT nativo (sin `voice.dat`/OGG en el PKG) y loop real del `.xwb`.
- Solo 1080p: la consola baja a 720/480 si no hay 1080.
- Incluye `USRDIR/kofj/imagen.kofimg`, `ICON0.PNG`, `PIC0.PNG` y `PIC1.PNG`.
- TITLE_ID: `KOF0J2108`.
- No incluye `Data/` ni audio del juego.

Para usar los datos generados por el builder web:

```text
/dev_hdd0/game/KOF0J2108/USRDIR/kofj/Data/...
```

El PKG ya trae `imagen.kofimg`; el builder genera los cuatro bancos XACT con
loops dentro de `Data/game/`.
