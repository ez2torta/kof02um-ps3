# Instalación en PS3

El **PKG ya incluye `USRDIR/kofj/imagen.kofimg`**. Lo único que tenés que
aportar es la carpeta `Data/` de tu copia legal del juego.

## 1. PKG

| Archivo | Título | TITLE_ID |
|---|---|---|
| `kof_prueba_720_jugable.pkg` | KOF02UM jugable 720p | `KOF0J0720` |
| `kof_prueba_1080_jugable.pkg` | KOF02UM jugable 1080p | `KOF0J2108` |

Instalá **uno** desde el XMB (`Install Package Files`). No hace falta instalar
los dos.

## 2. Solo `Data/` en el disco interno

Después de instalar el PKG ya existe:

```text
/dev_hdd0/game/KOF0J0720/USRDIR/kofj/imagen.kofimg   (720p)
/dev_hdd0/game/KOF0J2108/USRDIR/kofj/imagen.kofimg   (1080p)
```

Copiá tu `Data/` por FTP dentro de `kofj/`:

```text
/dev_hdd0/game/KOF0J0720/USRDIR/kofj/Data/...
```

o para 1080p:

```text
/dev_hdd0/game/KOF0J2108/USRDIR/kofj/Data/...
```

No copies `imagen.kofimg`: ya está en el PKG.

## 3. USB (opcional)

El port también busca `kofj/` en `/dev_usb000`, `/dev_usb001` y
`/dev_usb002`. Para USB sí hace falta la imagen:

```text
USB/kofj/
  imagen.kofimg
  Data/...
```

Descargá `kof02um-ps3-data-helper.zip`, descomprimilo y ejecutá:

```bash
bash preparar_datos.sh --data "/ruta/Data" /media/usb/kofj
# o sin películas (PS3 usa KOF_SDL_NO_MOVIES=1):
bash preparar_datos.sh --data "/ruta/Data" --sin-peliculas /media/usb/kofj
```

También podés armarlo a mano: copiá `imagen.kofimg` y tu `Data/` dentro de
`kofj/`.

## 4. Compatibilidad de `imagen.kofimg`

El código traducido es de la **build Steam 2015 x86**:

| Build | Imagen | Estado |
|---|---|---|
| Steam 2015 x86 (viejo) | `image_size=0x297f000`, `entry=0x2d3356` | **Soportada** |
| Steam nuevo x86 | `image_size=0x4016000`, `entry=0x55092a` | **No**: mapea y muere al entrar |
| Steam nuevo x64 | PE32+ | **No**: el runtime es x86 |

Por eso el PKG y el helper traen la imagen vieja. **No generes la imagen desde
el exe nuevo**: usá la incluida. El `Data/` del build nuevo arranca con la
imagen vieja (probado 600 frames con el `Data` del mod), aunque la paridad
completa no está garantizada.

Si tenés el exe viejo **desempaquetado**, podés regenerarla:

```bash
python3 tools/pe/volcar_imagen.py build/KingOfFighters2002UM_unpacked.exe imagen.kofimg
```

## 5. Notas

- El port PS3 es una versión de prueba: no tiene toda la paridad de PC.
- El modo NeoGeo con el KOF2002 vanilla sigue bloqueado en el PSEL.
- El PKG es homebrew (psl1ght); requiere CFW/HEN.
- No se distribuyen datos del juego: usá tu copia legal.
