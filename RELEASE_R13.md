# KOF2002UM PS3 — r13 (Open Beta 1)

Tag: `ps3-release-2026-12-06-r13`

Asset: `kof02um-ps3-1080-r13.pkg` (27 MB)

SHA256:

```text
0c7f965a2b8be18677dc254a3482e2c86c9adf2219048df00fcd27448f774c86
```

- Rebuild de PS3 con las correcciones de matemáticas CRT del port:
  `0x006d2f80` era **atan**, no `sin`; se agregaron `sqrt`, `atof` y
  `strtod` al ABI float80.
- Corregido el call-site `0x6a4fbf`: llamaba a `0x6aa200` como binding
  nativo sin destino; ahora usa la etiqueta traducida 29696. La ruta de
  botones/ataques de la pelea queda habilitada.
- Se mantienen de r12: menú de práctica navegable, KEY SETTING restaurado,
  splash de 20 s, persistencia de BATTLE SETTING y BOTONES con A/B/C/D.
- Base v11 (`42ff796`) + `OPT=2` + loop real.
- Icono, `PIC0`, wallpaper e `imagen.kofimg`.
- TITLE_ID `KOF0J2108`; solo 1080p.

Pendiente de fidelidad (no incluido todavía): los argumentos de pila del
verificador en 4514/4515/4517, la diferencia de 29233 y `atan2`
(`0x006d231a`, ABI de dos entradas x87).
