# KOF 2002 UM — PS3 (port)

Port homebrew de *The King of Fighters 2002 Unlimited Match* para PS3.
Este repo es **solo de distribución**: README, instrucciones y releases. El
código y el build están en el repo canónico
[`ez2torta/kof02um_decomp`](https://github.com/ez2torta/kof02um_decomp).

![Icono](assets/ICON0.PNG)

![Wallpaper](assets/PIC1.PNG)

## Requisitos

- PS3 con CFW/HEN y un instalador de PKG (Package Manager / multiMAN).
- Una copia legal del juego en PC (basta la carpeta `Data/`).
- **No se incluyen datos del juego**: los aporta cada usuario.

## Instalación rápida

1. Descargá el ZIP del release y descomprimilo.
2. Instalá en la PS3 uno de estos PKG:
   - `kof_prueba_720_jugable.pkg` (TITLE_ID `KOF0J0720`)
   - `kof_prueba_1080_jugable.pkg` (TITLE_ID `KOF0J2108`)
3. Copiá tu carpeta `Data/` a:
   - 720p: `/dev_hdd0/game/KOF0J0720/USRDIR/kofj/Data/`
   - 1080p: `/dev_hdd0/game/KOF0J2108/USRDIR/kofj/Data/`

   El PKG ya trae `USRDIR/kofj/imagen.kofimg`; no copies esa imagen.
4. Iniciá el juego desde el XMB.

### Windows (recomendado)

Descargá `kof02um-ps3-data-helper.zip`, descomprimilo y ejecutá
`windows\preparar_datos.bat`. El builder arma `kofj\` con `imagen.kofimg` +
tu `Data\`; después subís esa carpeta por FTP a la ruta del PKG instalado.

Guía paso a paso: [`INSTALL.md`](INSTALL.md) y
[`windows/LEEME-WINDOWS.md`](windows/LEEME-WINDOWS.md).

Builder de datos (`kofj/`): [`BUILDER.md`](BUILDER.md) y página web
[`docs/`](docs/).

## Release actual

- Tag del repo principal: `ps3-release-2026-12-06-r6`.
- Nombre en el XMB: `KOF2002UM PS3 release (r6)`.
- Asset: `kof02um-ps3-1080-r6.pkg` (27 MB; 1080p con icono, wallpaper e
  `imagen.kofimg`; la consola baja a 720/480 si hace falta).
- Builder: [`BUILDER.md`](BUILDER.md) / [`docs/`](docs/) (web + Windows +
  Linux/macOS).
- SHA256:
  ```text
  34125985dcc77e60b12f6d0df7d34a6f33c87ad71cb151e80d9079eaa21a1c61  kof02um-ps3-1080-r6.pkg
  ```
- Notas: [`RELEASE_NOTES.md`](RELEASE_NOTES.md).

### Cambios de r6

- **Vuelve a la base v11** (`42ff796`), que anda bien gráficamente.
- **`OPT=2`**, como v11, para recuperar rendimiento.
- **Solo 1080p**: la consola elige 720/480 si no hay 1080.
- **Audio XACT** y loop real del `.xwb`; sin el hilo/OGG de r5.
- Icono, wallpaper e `imagen.kofimg` incluidos.
- **Arregla el cierre instantáneo al subir `kofj/` por FTP**: ya no hace falta
  `copiado.ok`.
- Si falta `imagen.kofimg`, el log dice exactamente qué carpeta tiene imagen y
  cuál tiene `Data/`.
- El launcher busca los datos también en el otro TITLE_ID (720p/1080p).
- Builder de Windows incluido en el helper.

## Por qué no hay un PKG único con datos

El `pkg` de psl1ght v0.6 hace *segfault* al empaquetar 1.2–1.5 GB. Por eso el
reparto es **PKG del ejecutable + `Data/` externo**. El PKG ya incluye
`USRDIR/kofj/imagen.kofimg`; solo falta tu `Data/`.

## Compatibilidad de `imagen.kofimg`

El código traducido es de la **build Steam 2015 x86**:

| Build | Imagen | Estado |
|---|---|---|
| Steam 2015 x86 (viejo) | `image_size=0x297f000`, `entry=0x2d3356` | **Soportada** |
| Steam nuevo x86 | `image_size=0x4016000`, `entry=0x55092a` | **No**: mapea y muere al entrar |
| Steam nuevo x64 | PE32+ | **No**: el runtime es x86 |

Usá la imagen incluida en el PKG/helper. **No la generes desde el exe nuevo.**
El `Data/` del build nuevo arranca con la imagen vieja (probado 600 frames con
el `Data` del mod), aunque la paridad completa no está garantizada. Si tenés el
exe viejo **desempaquetado**, podés regenerarla con
`tools/pe/volcar_imagen.py` en el repo principal.

## Legal

- No afiliado a SNK. *The King of Fighters* y *KOF 2002 UM* son marcas de SNK.
- Este repo no contiene ROMs, ISOs, `Data/` ni gráficos/audio/vídeo del juego.
- `assets/imagen.kofimg` es un volcado de tablas del exe (909 KB) que el port
  necesita; se puede regenerar desde tu propio exe de la build 2015.
- El PKG es homebrew (psl1ght) y requiere CFW/HEN.
- Usalo solo con una copia legal del juego.

## Para publicar un release

```bash
tools/publicar_release.sh ../kof02um_decomp ps3-release-YYYY-MM-DD
```

El script busca el ZIP principal en `build/ps3_release/`, arma el helper
(`imagen.kofimg` + builders + LEEME), calcula los SHA256 y, si hay `gh`
autenticado, crea el release y sube los dos assets. Si no hay `gh`, imprime los
comandos para hacerlo a mano. **Nunca** subas `kofj/` ni `Data/`.
