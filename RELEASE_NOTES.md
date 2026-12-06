# KOF 2002 UM — PS3 release (2026-12-06, r11)

Tag: `ps3-release-2026-12-06-r11`
Nombre en el XMB: **KOF2002UM PS3 release (r11)**
Repo de distribución: `ez2torta/kof02um-ps3`

## Assets

- `kof02um-ps3-1080-r11.pkg` — 27 MB
  - TITLE_ID `KOF0J2108`, solo 1080p.
  - Incluye `USRDIR/kofj/imagen.kofimg`, `USRDIR/aviso.png`, icono, `PIC0`
    y wallpaper.
  - No incluye `Data/`: cada usuario aporta la suya.

SHA256:

```text
7c0e58d7e95872df00b5ef4ab8284eded3b0b4dd637e54c1eeff5d63ab6d717d  kof02um-ps3-1080-r11.pkg
```

## Novedades de esta revisión

- **Vuelve el KEY SETTING del menú de práctica.** La fila original
  HELP & OPTIONS / KEY SETTING ya abre el BUTTON CONFIG del juego. La
  entrada **VISUALIZACIÓN** se movió a la fila COMMAND, que antes estaba
  vacía, y se quitó el bloqueo que dejaba la fila sin efecto.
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
`RELEASE_R8.md`, `RELEASE_R9.md`, `RELEASE_R10.md` y `RELEASE_R11.md`.
