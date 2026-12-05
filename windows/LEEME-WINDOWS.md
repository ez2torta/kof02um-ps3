# KOF02UM en PS3 — guía para Windows

Esta guía es para el caso típico: Windows + Steam + FTP a la PS3.

## 1. Instalar el PKG

Descargá `kof02um-ps3-release.zip` y descomprimilo. Instalá **uno** de estos
desde el XMB (`Install Package Files`):

| Archivo | Título | TITLE_ID |
|---|---|---|
| `kof_prueba_720_jugable.pkg` | KOF02UM jugable 720p | `KOF0J0720` |
| `kof_prueba_1080_jugable.pkg` | KOF02UM jugable 1080p | `KOF0J2108` |

No hace falta instalar los dos. El PKG ya trae `USRDIR/kofj/imagen.kofimg`.

## 2. Armar `kofj/` en Windows

Descargá `kof02um-ps3-data-helper.zip` y descomprimilo. Adentro están
`imagen.kofimg`, `preparar_datos.ps1`, `preparar_datos.bat` y este LEEME.

1. Entrá a la carpeta donde descomprimiste el helper.
2. Doble clic en **`preparar_datos.bat`**.
3. Pegá la ruta de tu `Data/` de Steam, por ejemplo:

   ```text
   C:\Program Files (x86)\Steam\steamapps\common\The King of Fighters 2002 Unlimited Match\Data
   ```

   También podés arrastrar la carpeta `Data` arriba del `.bat`.
4. El builder crea una carpeta `kofj/` con:

   ```text
   kofj/
     imagen.kofimg
     copiado.ok
     Data/
       game/
       ui/
       atlas/
       fonts/
       ...
   ```

   `copiado.ok` es un archivo vacío de compatibilidad con los PKG viejos
   (r1/r2). En r5 no molesta.

Si no querés copiar las películas (la PS3 arranca con `KOF_SDL_NO_MOVIES=1`),
usá `-SinPeliculas`:

```powershell
.\preparar_datos.ps1 -Data "C:\...\Data" -SinPeliculas
```

## 3. Subir por FTP

1. Activá el servidor FTP de la PS3 (webMAN MOD o multiMAN).
2. Anotá la IP de la PS3 (aparece en pantalla).
3. En FileZilla:
   - **Servidor:** IP de la PS3.
   - **Puerto:** 21.
   - **Protocolo:** FTP.
   - **Cifrado:** sin cifrado.
   - **Usuario/contraseña:** los de tu servidor FTP. En webMAN/multiMAN
     suele ser usuario `anonymous` y contraseña vacía; si lo cambiaste, usá
     el tuyo.
   - **Modo de transferencia:** binario. En FileZilla:
     `Transferencia > Tipo de transferencia > Binario`.
4. Subí el contenido de `kofj/` a la carpeta del PKG que instalaste:

   ```text
   720p : /dev_hdd0/game/KOF0J0720/USRDIR/kofj/
   1080p: /dev_hdd0/game/KOF0J2108/USRDIR/kofj/
   ```

   Tiene que quedar:

   ```text
   /dev_hdd0/game/KOF0J0720/USRDIR/kofj/imagen.kofimg
   /dev_hdd0/game/KOF0J0720/USRDIR/kofj/Data/game/...
   ```

   No pongas `Data/` dentro de otra carpeta: `kofj/Data/`, no
   `kofj/algo/Data/`.

5. Si ya tenías `Data/` subido y solo te faltaba la imagen, subí
   `imagen.kofimg` y `copiado.ok` al mismo `kofj/` (junto a `Data/`).

## 4. Iniciar

Desde el XMB, iniciá el juego instalado. La primera vez puede tardar unos
segundos en leer los datos.

## 5. Si se cierra al toque

Revisá por FTP:

```text
/dev_hdd0/game/KOF0J0720/USRDIR/kofj/salida/log.txt
/dev_hdd0/tmp/kof_resultado.txt
```

- `no se encontro kofj/imagen.kofimg` → falta `imagen.kofimg` en el `kofj/`
  que tiene `Data/`.
- `copia incompleta y no hay USB con la carpeta kofj` → estás con un PKG
  r1/r2 y falta `copiado.ok`. Creá un archivo vacío con ese nombre dentro de
  `kofj/`, o instalá el PKG r5.
- Si tenés un USB conectado con una carpeta `kofj/` vieja, el port la usa
  **antes** que el disco interno. Desconectá el USB o actualizá esa carpeta.

## 6. USB (alternativa)

El port también busca `kofj/` en `/dev_usb000`, `/dev_usb001` y
`/dev_usb002`. Para USB:

1. Formateá el USB en FAT32.
2. Copiá `kofj/` completa (con `imagen.kofimg` y `Data/`) a la raíz.
3. Conectalo a la PS3 e iniciá el juego.

La primera ejecución puede copiar `kofj/` al disco interno; tarda un rato.

## 7. Datos de la versión nueva de Steam

La versión moderna de Steam (con rollback e idiomas) sirve: su `Data/` arranca
con la `imagen.kofimg` incluida. Lo que **no** sirve es generar la imagen desde
el `.exe` nuevo: el código traducido es de la build 2015 x86. Usá siempre la
`imagen.kofimg` del helper/PKG.

Si tenés el `.exe` viejo **desempaquetado**, podés regenerarla con
`tools/pe/volcar_imagen.py` del repo principal, pero no es necesario.

## 8. Límites conocidos

- El modo NeoGeo con el KOF2002 vanilla sigue bloqueado en el PSEL.
- El port PS3 es una versión de prueba: no tiene toda la paridad de PC.
- No se distribuyen datos del juego. Usá tu copia legal.
