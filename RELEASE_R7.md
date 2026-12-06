# KOF2002UM PS3 — r7 (prueba de persistencia)

Tag: `ps3-release-2026-12-06-r7`

Asset: `kof02um-ps3-1080-r7.pkg` (27 MB)

SHA256:

```text
48b3d620f850a1ae5db0574a47ef975f98b1e45941fc6179499d5fdfc370b92e
```

- Base r6: v11 (`42ff796`) + `OPT=2` + loop real.
- Agrega persistencia de BATTLE SETTING en `salida/ajustes.bin`.
- Icono, `PIC0`, wallpaper e `imagen.kofimg`.
- TITLE_ID `KOF0J2108`.
- No incluye datos del juego.

Esta build es para probar si los ajustes sobreviven al reinicio. Si no,
volvemos a r6 y lo encaramos desde el buffer de `~settings.bin`.
