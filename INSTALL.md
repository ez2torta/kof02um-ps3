# Instalación en PS3

El **PKG ya incluye `USRDIR/kofj/imagen.kofimg`**. Lo único que tenés que
aportar es la carpeta `Data/` de tu copia legal del juego. Sirve la versión
moderna de Steam (con rollback e idiomas).

## 1. PKG

| Archivo | Título | TITLE_ID |
|---|---|---|
| `kof_prueba_720_jugable.pkg` | KOF2002UM PS3 release (r5) | `KOF0J0720` |
| `kof_prueba_1080_jugable.pkg` | KOF2002UM PS3 release (r5) | `KOF0J2108` |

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

Tiene que quedar `kofj/imagen.kofimg` y `kofj/Data/` en la **misma** carpeta.
No copies `imagen.kofimg` si ya está: el PKG la trae.

### Audio: copia vieja y copia moderna

El port r5 soporta las dos:

- Copia 2015: `Data/game/se_wavebank.xwb`, `bgm_wavebank.xwb`,
  `se_soundbank.xsb`, `bgm_soundbank.xsb`.
- Copia moderna (rollback/idiomas): `Data/game/voice.dat` (2687 WAV) y
  `Data/BGM/UM48000Hz/*.ogg` + `Data/BGM/48000Hz/*.ogg`.

Si existen los `.xwb/.xsb`, usa XACT; si no, detecta `voice.dat` + OGG. No hay
que borrar nada. En r5 el OGG se decodifica en un hilo de baja prioridad y
`BGMxx` + `BGMxxLOOP` se reproducen como intro + bucle.

## 3. Windows + FTP (lo más común)

1. Descargá `kof02um-ps3-data-helper.zip` y descomprimilo.
2. Doble clic en `windows\preparar_datos.bat`.
3. Pegá o arrastrá la ruta de tu `Data\` de Steam, por ejemplo:

   ```text
   C:\Program Files (x86)\Steam\steamapps\common\The King of Fighters 2002 Unlimited Match\Data
   ```

4. El builder crea `kofj\` con `imagen.kofimg`, `Data\` y `copiado.ok`.
5. Subí el contenido de `kofj\` por FTP a:

   - 720p: `/dev_hdd0/game/KOF0J0720/USRDIR/kofj/`
   - 1080p: `/dev_hdd0/game/KOF0J2108/USRDIR/kofj/`

### FileZilla

- **Servidor:** IP de la PS3.
- **Puerto:** 21.
- **Protocolo:** FTP.
- **Cifrado:** sin cifrado.
- **Usuario/contraseña:** los de tu servidor FTP (webMAN/multiMAN suele usar
  `anonymous` con contraseña vacía; si lo cambiaste, usá el tuyo).
- **Transferencia:** binaria (`Transferencia > Tipo de transferencia >
  Binario`).
- **Modo:** pasivo.

Guía completa: `windows\LEEME-WINDOWS.md`.

Builder de datos y página web: [`BUILDER.md`](BUILDER.md).

## 4. USB (opcional)

El port también busca `kofj/` en `/dev_usb000`, `/dev_usb001` y
`/dev_usb002`. Para USB hace falta la imagen:

```text
USB/kofj/
  imagen.kofimg
  Data/...
```

Podés armar ese `kofj/` con el helper de Windows o, en Linux/macOS:

```bash
bash preparar_datos.sh --data "/ruta/Data" /media/usb/kofj
# o sin películas (PS3 usa KOF_SDL_NO_MOVIES=1):
bash preparar_datos.sh --data "/ruta/Data" --sin-peliculas /media/usb/kofj
```

## 5. Si se cierra al toque

Revisá por FTP:

```text
/dev_hdd0/game/KOF0J0720/USRDIR/kofj/salida/log.txt
/dev_hdd0/tmp/kof_resultado.txt
```

- `no se encontro kofj/imagen.kofimg` → falta `imagen.kofimg` en la carpeta
  que tiene `Data/`. Subila junto a `Data/`.
- `sonido: no se pudieron abrir los bancos` → no encontró ni los `.xwb/.xsb`
  viejos ni `Data/game/voice.dat` + `Data/BGM/*.ogg`.
- `copia incompleta y no hay USB con la carpeta kofj` → estás con un PKG
  r1/r2 y falta `copiado.ok`. Creá un archivo vacío `copiado.ok` dentro de
  `kofj/`, o instalá el PKG r5.
- Si hay un USB conectado con un `kofj/` viejo, el port lo usa antes que el
  disco interno. Desconectá el USB o actualizá esa carpeta.

## 6. Compatibilidad de `imagen.kofimg`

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

## 7. Notas

- El port PS3 es una versión de prueba: no tiene toda la paridad de PC.
- El modo NeoGeo con el KOF2002 vanilla sigue bloqueado en el PSEL.
- El PKG es homebrew (psl1ght); requiere CFW/HEN.
- No se distribuyen datos del juego: usá tu copia legal.
