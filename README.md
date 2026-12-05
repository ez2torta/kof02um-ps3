# KOF 2002 UM — PS3 (port)

Port homebrew de *The King of Fighters 2002 Unlimited Match* para PS3.
Este repo es **solo de distribución**: README, instrucciones y releases. El
código y el build están en el repo canónico
[`ez2torta/kof02um_decomp`](https://github.com/ez2torta/kof02um_decomp).

![Icono](assets/ICON0.PNG)

![Wallpaper](assets/PIC1.PNG)

## Requisitos

- PS3 con CFW/HEN y un instalador de PKG (Package Manager / multiMAN).
- Una copia legal del juego en PC (`Data/` completo + `datos/imagen.kofimg`).
- **No se incluyen datos del juego**: los aporta cada usuario.

## Instalación rápida

1. Descargá el ZIP del release y descomprimilo.
2. Instalá en la PS3 uno de estos PKG:
   - `kof_prueba_720_jugable.pkg` (TITLE_ID `KOF0J0720`)
   - `kof_prueba_1080_jugable.pkg` (TITLE_ID `KOF0J2108`)
3. Prepará la carpeta `kofj/` con tu copia del juego:
   ```text
   kofj/
     imagen.kofimg
     Data/...
   ```
4. Copiá `kofj/` a la raíz de un USB FAT32, o a:
   - 720p: `/dev_hdd0/game/KOF0J0720/USRDIR/kofj/`
   - 1080p: `/dev_hdd0/game/KOF0J2108/USRDIR/kofj/`
5. Iniciá el juego desde el XMB.

Detalle completo: [`INSTALL.md`](INSTALL.md).

## Release actual

- Tag del repo principal: `ps3-release-2026-12-05-r1`.
- Asset: `kof02um-ps3-release.zip` (51 MB; los dos PKG + README + SHA256SUMS).
- Incluye icono y wallpaper nuevos (`ICON0.PNG`, `PIC0.PNG`, `PIC1.PNG`).
- SHA256:
  ```text
  a4d5a1e26e3477a392d9a4de7ad934a7e6102b8ebcf9a283565c0c4315499256
  ```
- Notas: [`RELEASE_NOTES.md`](RELEASE_NOTES.md).

## Por qué no hay un PKG único con datos

El `pkg` de psl1ght v0.6 hace *segfault* al empaquetar 1.2–1.5 GB. Por eso el
reparto es **PKG del ejecutable + `kofj/` externo**. Es el mismo esquema que usa
la versión de PC para leer `Data/`.

## Legal

- No afiliado a SNK. *The King of Fighters* y *KOF 2002 UM* son marcas de SNK.
- Este repo no contiene ROMs, ISOs, `Data/` ni ningún asset del juego.
- El PKG es homebrew (psl1ght) y requiere CFW/HEN.
- Usalo solo con una copia legal del juego.

## Para publicar un release

```bash
tools/publicar_release.sh ../kof02um_decomp ps3-release-YYYY-MM-DD
```

El script busca el ZIP en `build/ps3_release/`, verifica el SHA256 y, si hay
`gh` autenticado, crea el release y sube el asset. Si no hay `gh`, imprime los
comandos para hacerlo a mano. **Nunca** subas `kofj/` ni `Data/`.
