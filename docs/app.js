(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const selector = $("selector");
  const validar = $("validar");
  const copiar = $("copiar");
  const sinPeliculas = $("sinPeliculas");
  const generarXact = $("generarXact");
  const estado = $("estado");
  const checks = $("checks");
  const copiaEstado = $("copiaEstado");
  const progreso = $("progreso");
  const soporte = $("soporte");

  let archivos = [];
  let valido = false;
  let copiando = false;

  const tienePicker = typeof window.showDirectoryPicker === "function";
  soporte.textContent = tienePicker
    ? "Copia local disponible en este navegador."
    : "Este navegador solo valida; para copiar usá Chrome/Edge de escritorio.";
  if (!tienePicker) copiar.title = "File System Access API no disponible";

  function nombreValido(nombre) {
    if (!nombre || nombre === "." || nombre === "..") return false;
    if (/[<>:"/\\|?*\x00-\x1f]/.test(nombre)) return false;
    /* Chrome/File System Access rechaza nombres con ~ (ej. ~settings.bin). */
    if (nombre.includes("~")) return false;
    if (/[. ]$/.test(nombre)) return false;
    if (/^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(\..*)?$/i.test(nombre)) return false;
    return true;
  }

  function formatoBytes(n) {
    if (n < 1024) return n + " B";
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + " KB";
    if (n < 1024 * 1024 * 1024) return (n / 1048576).toFixed(1) + " MB";
    return (n / 1073741824).toFixed(2) + " GB";
  }

  function rutaRelativa(file) {
    const partes = (file.webkitRelativePath || file.name).split("/").filter(Boolean);
    const i = partes.indexOf("Data");
    if (i >= 0) return partes.slice(i + 1);
    // Si eligieron la carpeta Data directamente, el primer segmento es "Data".
    return partes.slice(1);
  }

  function recolectar() {
    archivos = Array.from(selector.files || []);
    const rutas = archivos.map(rutaRelativa);
    return rutas;
  }

  function existePrefijo(rutas, prefijo) {
    const p = prefijo.replace(/\/+$/, "") + "/";
    return rutas.some((r) => r.join("/").startsWith(p));
  }

  function existeExacto(rutas, ruta) {
    const objetivo = ruta.split("/").filter(Boolean).join("/");
    return rutas.some((r) => r.join("/") === objetivo);
  }

  function item(clase, texto) {
    const div = document.createElement("div");
    div.className = "item";
    const marca = document.createElement("span");
    marca.className = "marca " + clase;
    marca.textContent = clase === "ok" ? "✓" : clase === "mal" ? "✕" : "!";
    const span = document.createElement("span");
    span.textContent = texto;
    div.append(marca, span);
    checks.append(div);
  }

  function validarCarpeta() {
    checks.innerHTML = "";
    if (!archivos.length) {
      estado.textContent = "Elegí una carpeta Data primero.";
      valido = false;
      copiar.disabled = true;
      return;
    }
    const rutas = recolectar();
    const total = archivos.reduce((s, f) => s + f.size, 0);
    estado.textContent =
      archivos.length.toLocaleString("es") + " archivos, " +
      formatoBytes(total) + ".";

    const raiz = ["game", "ui", "atlas", "fonts", "logos"];
    let faltan = 0;
    for (const nombre of raiz) {
      const ok = existePrefijo(rutas, nombre);
      item(ok ? "ok" : "mal", "Data/" + nombre + "/");
      if (!ok) faltan++;
    }
    const strings = existeExacto(rutas, "strings.txt");
    item(strings ? "ok" : "mal", "Data/strings.txt");
    if (!strings) faltan++;

    const game = "game/";
    const viejo =
      existeExacto(rutas, "game/se_wavebank.xwb") &&
      existeExacto(rutas, "game/se_soundbank.xsb") &&
      existeExacto(rutas, "game/bgm_wavebank.xwb") &&
      existeExacto(rutas, "game/bgm_soundbank.xsb");
    const moderno =
      existeExacto(rutas, "game/voice.dat") &&
      (existePrefijo(rutas, "BGM/UM48000Hz") || existePrefijo(rutas, "BGM/48000Hz"));
    item(viejo || moderno ? "ok" : "mal",
      viejo ? "Audio XACT 2015 (4 bancos)" :
      moderno ? "Audio moderno (voice.dat + BGM OGG)" :
      "Audio: falta voice.dat o los 4 bancos XACT");
    if (!viejo && !moderno) faltan++;

    const tieneMovie = existePrefijo(rutas, "BGM/") || existePrefijo(rutas, "movie");
    item(tieneMovie ? "ok" : "aviso", tieneMovie ? "BGM/movie presentes" : "Sin movie/ (opcional)");

    valido = faltan === 0;
    copiar.disabled = !(valido && tienePicker && !copiando);
    if (!valido) {
      copiaEstado.textContent = "Faltan archivos obligatorios. Revisá la lista.";
    } else if (!tienePicker) {
      copiaEstado.textContent = "Validación OK. Este navegador no puede copiar; usá Chrome/Edge o el builder de Windows.";
    } else {
      copiaEstado.textContent = "Todo listo. Elegí la raíz del USB (o una carpeta) para crear kofj/.";
    }
  }

  async function escribirBlob(dir, nombre, blob) {
    const fh = await dir.getFileHandle(nombre, { create: true });
    const w = await fh.createWritable();
    await w.write(blob);
    await w.close();
  }

  async function asegurarDir(base, partes) {
    let dir = base;
    for (const parte of partes) {
      dir = await dir.getDirectoryHandle(parte, { create: true });
    }
    return dir;
  }

  async function copiarKofj() {
    if (!valido) return;
    if (!tienePicker) {
      copiaEstado.textContent = "Este navegador no soporta copiar carpetas.";
      return;
    }
    let destino;
    try {
      destino = await window.showDirectoryPicker({ mode: "readwrite", id: "kofj-destino" });
    } catch (e) {
      if (e && e.name !== "AbortError") copiaEstado.textContent = "No se pudo abrir la carpeta: " + e;
      return;
    }
    copiando = true;
    copiar.disabled = true;
    copiar.textContent = "Copiando...";
    progreso.style.width = "0%";
    try {
      const kofj = destino.name.toLowerCase() === "kofj"
        ? destino
        : await destino.getDirectoryHandle("kofj", { create: true });
      const dataDir = await kofj.getDirectoryHandle("Data", { create: true });

      copiaEstado.textContent = "Copiando imagen.kofimg...";
      const respuesta = await fetch("imagen.kofimg", { cache: "no-store" });
      if (!respuesta.ok) throw new Error("no se pudo leer imagen.kofimg");
      await escribirBlob(kofj, "imagen.kofimg", await respuesta.blob());
      await escribirBlob(kofj, "copiado.ok", new Blob([]));

      const lista = [];
      const invalidos = [];
      for (const file of archivos) {
        const rel = rutaRelativa(file);
        if (!rel.length) continue;
        if (rel[0] === "salida") continue;
        if (sinPeliculas.checked && rel[0] === "movie") continue;
        if (rel.some((parte) => !nombreValido(parte))) {
          invalidos.push(rel.join("/"));
          continue;
        }
        lista.push({ file, rel });
      }
      if (invalidos.length) {
        copiaEstado.textContent = "Saltando " + invalidos.length +
          " archivo(s) con nombre no permitido en este destino.";
      }
      const totalBytes = lista.reduce((s, x) => s + x.file.size, 0);
      let hechos = 0;
      let bytes = 0;
      const inicio = performance.now();

      for (let i = 0; i < lista.length; i++) {
        const { file, rel } = lista[i];
        try {
          const dir = await asegurarDir(dataDir, rel.slice(0, -1));
          await escribirBlob(dir, rel[rel.length - 1], file);
        } catch (e) {
          throw new Error("archivo " + rel.join("/") + ": " + (e && e.message ? e.message : e));
        }
        hechos++;
        bytes += file.size;
        const pct = totalBytes ? (bytes / totalBytes) * 100 : 100;
        progreso.style.width = pct.toFixed(1) + "%";
        if (i % 10 === 0 || i === lista.length - 1) {
          const seg = (performance.now() - inicio) / 1000;
          copiaEstado.textContent =
            hechos.toLocaleString("es") + "/" + lista.length.toLocaleString("es") +
            " archivos · " + formatoBytes(bytes) + " de " + formatoBytes(totalBytes) +
            " · " + seg.toFixed(1) + " s";
          await new Promise((r) => setTimeout(r, 0));
        }
      }
      copiaEstado.textContent =
        "Listo: kofj/ creado con " + hechos.toLocaleString("es") +
        " archivos (" + formatoBytes(bytes) + ")." +
        (invalidos.length ? " Se saltaron " + invalidos.length +
          " archivo(s) que Chrome no permite escribir (ej. ~settings.bin)." : "");
      progreso.style.width = "100%";

      if (generarXact.checked) {
        if (!window.KofAudio) throw new Error("no se cargó audio.js");
        const mapa = new Map();
        for (const file of archivos) {
          const rel = rutaRelativa(file);
          if (rel.length) mapa.set(rel.join("/"), file);
        }
        copiaEstado.textContent = "Generando audio XACT...";
        progreso.style.width = "0%";
        await window.KofAudio.generar(kofj, mapa, (texto, pct) => {
          copiaEstado.textContent = texto;
          if (typeof pct === "number") progreso.style.width = Math.max(0, Math.min(100, pct)).toFixed(1) + "%";
        });
        progreso.style.width = "100%";
        copiaEstado.textContent = "Listo: kofj/ con audio XACT PCM generado.";
      }
    } catch (e) {
      copiaEstado.textContent = "Error copiando: " + (e && e.message ? e.message : e);
    } finally {
      copiando = false;
      copiar.textContent = "Copiar a una carpeta...";
      copiar.disabled = !(valido && tienePicker);
    }
  }

  selector.addEventListener("change", () => {
    archivos = Array.from(selector.files || []);
    validarCarpeta();
  });
  validar.addEventListener("click", validarCarpeta);
  copiar.addEventListener("click", copiarKofj);
})();
