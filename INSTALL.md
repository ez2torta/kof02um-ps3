# Instalación en PS3

## Requisitos

- PS3 con CFW/HEN.
- Instalador de PKG (Package Manager, multiMAN, etc.).
- Copia legal del juego en PC: `Data/` completo y `datos/imagen.kofimg`.

## 1. PKG

El ZIP del release trae:

| Archivo | Título | TITLE_ID |
|---|---|---|
| `kof_prueba_720_jugable.pkg` | KOF02UM jugable 720p | `KOF0J0720` |
| `kof_prueba_1080_jugable.pkg` | KOF02UM jugable 1080p | `KOF0J2108` |

Instalá **uno** desde el XMB (`Install Package Files`). No hace falta instalar
los dos.

## 2. Datos (`kofj/`)

La carpeta debe quedar así:

```text
kofj/
  imagen.kofimg
  Data/
    game/
    ui/
    atlas/
    fonts/
    ...
```

### USB

1. Formateá un USB en FAT32.
2. Copiá `kofj/` en la **raíz**:
   `USB/kofj/imagen.kofimg`, `USB/kofj/Data/...`.
3. Conectá el USB a la PS3 e iniciá el juego.

El port busca, en orden:

```text
/dev_usb000/kofj
/dev_usb001/kofj
/dev_usb002/kofj
/dev_hdd0/game/KOF0J0720/USRDIR/kofj
/dev_hdd0/game/KOF0J2108/USRDIR/kofj
```

### Disco interno

Copiá `kofj/` por FTP a:

- 720p: `/dev_hdd0/game/KOF0J0720/USRDIR/kofj/`
- 1080p: `/dev_hdd0/game/KOF0J2108/USRDIR/kofj/`

`USRDIR` ya existe después de instalar el PKG; creá `kofj` dentro. El
`imagen.kofimg` y `Data/` tienen que quedar directamente dentro de `kofj/`.

## 3. Preparar `kofj` desde el repo canónico

En el repo [`kof02um_decomp`](https://github.com/ez2torta/kof02um_decomp):

```bash
tools/ps3/preparar_datos.sh /media/usb/kofj
# o sin películas (PS3 usa KOF_SDL_NO_MOVIES=1):
tools/ps3/preparar_datos.sh /media/usb/kofj --sin-peliculas
```

El script copia `datos/imagen.kofimg` y el `Data/` completo. También podés
copiarlo a mano.

## 4. Notas

- El port PS3 es una versión de prueba: no tiene toda la paridad de PC.
- El modo NeoGeo con el KOF2002 vanilla sigue bloqueado en el PSEL.
- El PKG es homebrew; requiere CFW/HEN.
- Si actualizás el PKG, desinstalá el anterior o usá el mismo TITLE_ID.
- No se distribuyen datos del juego: usá tu propia copia legal.
