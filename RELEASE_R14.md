# KOF2002UM PS3 — r14 (Open Beta 1)

Tag: `ps3-release-2026-12-06-r14`

Asset: `kof02um-ps3-1080-r14.pkg` (27 MB)

SHA256:

```text
f334ac419aa9f181a33e31c5c0227c2cc2a5843fb0dbcfc6c060d13f66f57269
```

- Incluye las correcciones de r13: `0x006d2f80` era **atan**, no `sin`;
  `sqrt`, `atof` y `strtod` en el ABI float80; call-site `0x6a4fbf` de la
  etiqueta 29696 (botones/ataques).
- Incluye el arreglo de **4514**: la llamada a `0x460a30` recibe
  `ESP_FRAME - 8` y el argumento de `0x45b790` se lee de la pila guest, no
  de `m68k_stack`.
- 4514/4515/4517 pasan el verificador con 24 semillas cada uno.
- Se mantienen de r12: menú de práctica navegable, KEY SETTING restaurado,
  splash de 20 s, persistencia de BATTLE SETTING y BOTONES con A/B/C/D.
- Base v11 (`42ff796`) + `OPT=2` + loop real.
- Icono, `PIC0`, wallpaper e `imagen.kofimg`.
- TITLE_ID `KOF0J2108`; solo 1080p.

Pendiente: 29233 (bucle/índice), `atan2` (`0x006d231a`) y KO/winner completo
de Arcade.
