# KOF2002UM PS3 — r12 (Open Beta 1)

Tag: `ps3-release-2026-12-06-r12`

Asset: `kof02um-ps3-1080-r12.pkg` (27 MB)

SHA256:

```text
03b30c09d23deb5252244237bbff3b6000bcde79bddff7f91821027ebde15eb6
```

- Menú de práctica validado en el visor web: se recorre completo, sin filas
  tapadas ni saltos.
- **KEY SETTING** vuelve a abrir el BUTTON CONFIG del juego y muestra la
  asignación actual del port (LP/LK/SP/SK, combinaciones y vibración).
- La tabla de botones se escribe antes de abrir KEY SETTING; al salir se
  sincroniza con el port y se guarda. Dentro de KEY SETTING, izquierda/derecha
  cambia la asignación. Si una combinación deja A, B, C o D sin botón, el port
  vuelve a la tabla anterior al salir (para no quedar sin ataque).
- **VISUALIZACIÓN** sigue en la fila COMMAND (11); arriba/abajo siguen
  funcionando para no quedar atrapado en esa fila.
- La capa del port ya no se dibuja encima de KEY SETTING.
- Splash trilingüe al inicio, 20 s o Start.
- BOTONES de pausa: RESTAURAR/VOLVER aceptan A/B/C/D.
- Persistencia de BATTLE SETTING (`salida/ajustes.bin`).
- Base v11 (`42ff796`) + `OPT=2` + loop real.
- Icono, `PIC0`, wallpaper e `imagen.kofimg`.
- TITLE_ID `KOF0J2108`; solo 1080p.
