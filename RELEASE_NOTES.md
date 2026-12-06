# KOF 2002 UM — PS3 release (2026-12-06, r13)

Tag: `ps3-release-2026-12-06-r13`
Nombre en el XMB: **KOF2002UM PS3 release (r13)**
Repo de distribución: `ez2torta/kof02um-ps3`

## Assets

- `kof02um-ps3-1080-r13.pkg` — 27 MB
  - TITLE_ID `KOF0J2108`, solo 1080p.
  - Incluye `USRDIR/kofj/imagen.kofimg`, `USRDIR/aviso.png`, icono, `PIC0`
    y wallpaper.
  - No incluye `Data/`: cada usuario aporta la suya.

SHA256:

```text
0c7f965a2b8be18677dc254a3482e2c86c9adf2219048df00fcd27448f774c86  kof02um-ps3-1080-r13.pkg
```

## Novedades de esta revisión

- **Matemáticas CRT y ataques.** `0x006d2f80` era `atan`, no `sin`; se
  agregaron `sqrt`, `atof` y `strtod`. El call-site `0x6a4fbf` ahora llama a
  la etiqueta traducida 29696 y la ruta de botones/ataques queda habilitada.
- **Menú de práctica validado en el visor web.** Se recorre completo, sin
  filas tapadas ni saltos. **KEY SETTING** abre el BUTTON CONFIG del juego y
  muestra la asignación actual del port; al salir se sincroniza y se guarda.
  **VISUALIZACIÓN** sigue en la fila COMMAND (11), con arriba/abajo libres.
- **Splash trilingüe al inicio**, 20 segundos o Start, antes de cargar los
  datos; se acabó el tramo negro previo.
- **Persistencia de BATTLE SETTING** en `salida/ajustes.bin`.
- En la pantalla BOTONES de la pausa, RESTAURAR y VOLVER también aceptan
  A/B/C/D (cuadrado, equis, triángulo, círculo).
- Base v11 (`42ff796`) compilada con `OPT=2` y loop real del XACT.
- El port sigue sin audio moderno `voice.dat`/OGG: usa XACT. El builder web
  genera los cuatro bancos PCM con loops reales.

## Audio

El release usa **XACT**. Si tu `Data/` es de 2015 y ya trae los cuatro
`.xwb/.xsb`, el builder solo los copia. Si es moderna, usá el builder web
para convertir `voice.dat` + OGG a los bancos PCM. Sin esos bancos no hay
sonido.

## Datos

El release **no incluye `Data/`**. La carpeta va en
`/dev_hdd0/game/KOF0J2108/USRDIR/kofj/Data/` o en `USB/kofj/Data/` junto a
`imagen.kofimg`. Ver `INSTALL.md` y el builder:
**https://ez2torta.github.io/kof02um-ps3/**

## Límites conocidos

- Requiere CFW/HEN (PKG homebrew de psl1ght).
- El port PS3 es una versión de prueba; no tiene toda la paridad de PC.
- El modo NeoGeo con el KOF2002 vanilla sigue bloqueado en el PSEL.
- No se distribuyen datos del juego.
- El `pkg` de psl1ght no puede empaquetar el `Data/` completo (1.2–1.5 GB);
  por eso el reparto es PKG + `Data/` externo.

## Historial

Las notas de cada revisión están en `RELEASE_R6.md`, `RELEASE_R7.md`,
`RELEASE_R8.md`, `RELEASE_R9.md`, `RELEASE_R10.md` y `RELEASE_R13.md`.
