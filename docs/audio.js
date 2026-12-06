/* Conversor de audio moderno -> XACT PCM, en el navegador.
 * No sube nada: usa Web Audio para decodificar los OGG y File System Access
 * para escribir los cuatro bancos dentro de kofj/Data/game.
 */
(() => {
  "use strict";

  const RATE = 24000;
  const PCM16 = 0x80000000;
  const MIN_LOOP_SECONDS = 20;

  function alinear(n, a = 2048) {
    return Math.ceil(n / a) * a;
  }

  async function escribirArchivo(dir, nombre, bytes) {
    const fh = await dir.getFileHandle(nombre, { create: true });
    const w = await fh.createWritable();
    await w.write(bytes);
    await w.close();
  }

  class XwbWriter {
    constructor(dir, nombre, cantidad) {
      this.dir = dir;
      this.nombre = nombre;
      this.cantidad = cantidad;
      this.meta = new Uint8Array(cantidad * 24);
      this.metaView = new DataView(this.meta.buffer);
      this.seg0 = 52;
      this.seg1 = this.seg0 + 96;
      this.largoMeta = cantidad * 24;
      this.inicioDatos = alinear(this.seg1 + this.largoMeta);
      this.offset = 0;
      this.i = 0;
    }

    async abrir() {
      const cabecera = new Uint8Array(this.inicioDatos);
      const dv = new DataView(cabecera.buffer);
      cabecera.set([0x57, 0x42, 0x4e, 0x44], 0); // WBND
      dv.setUint32(12, this.seg0, true);
      dv.setUint32(20, this.seg1, true);
      dv.setUint32(24, this.largoMeta, true);
      dv.setUint32(44, this.inicioDatos, true);
      dv.setUint32(this.seg0 + 4, this.cantidad, true);
      dv.setUint32(this.seg0 + 72, 24, true);
      const fh = await this.dir.getFileHandle(this.nombre, { create: true });
      this.w = await fh.createWritable();
      await this.w.write(cabecera);
    }

    async onda(pcm, frecuencia, canales, loopIni, loopLargo) {
      if (this.i >= this.cantidad) throw new Error("demasiadas ondas en " + this.nombre);
      const e = this.i * 24;
      const forma = (PCM16 | ((frecuencia & 0x3ffff) << 5) | ((canales & 7) << 2)) >>> 0;
      this.metaView.setUint32(e + 4, forma, true);
      this.metaView.setUint32(e + 8, this.offset, true);
      this.metaView.setUint32(e + 12, pcm.length, true);
      this.metaView.setUint32(e + 16, loopIni >>> 0, true);
      this.metaView.setUint32(e + 20, loopLargo >>> 0, true);
      await this.w.write(pcm);
      this.offset += pcm.length;
      this.i++;
    }

    async cerrar() {
      if (this.i !== this.cantidad)
        throw new Error(this.nombre + ": faltan ondas (" + this.i + "/" + this.cantidad + ")");
      await this.w.seek(this.seg1);
      await this.w.write(this.meta);
      await this.w.close();
    }
  }

  function construirXsb(nombres) {
    const n = nombres.length;
    const segSimples = 80;
    const segIndice = segSimples + 5 * n;
    const segSonidos = segIndice + 6 * n;
    const segCadenas = segSonidos + 11 * n;
    const encoder = new TextEncoder();
    const cadenas = [];
    let largoCadenas = 0;
    for (const nombre of nombres) {
      const b = encoder.encode(nombre);
      cadenas.push(b);
      largoCadenas += b.length + 1;
    }
    const b = new Uint8Array(segCadenas + largoCadenas);
    const dv = new DataView(b.buffer);
    b.set([0x53, 0x44, 0x42, 0x4b], 0); // SDBK
    dv.setUint16(19, n, true);
    dv.setUint16(25, n, true);
    dv.setUint32(34, segSimples, true);
    dv.setUint32(38, 0, true);
    dv.setUint32(66, segIndice, true);
    let p = segCadenas;
    for (let i = 0; i < n; i++) {
      const sonido = segSonidos + 11 * i;
      const simple = segSimples + 5 * i;
      b[simple] = 0;
      dv.setUint32(simple + 1, sonido, true);
      const indice = segIndice + 6 * i;
      dv.setUint32(indice, p, true);
      dv.setUint16(indice + 4, 0, true);
      b[sonido] = 0;
      b[sonido + 3] = 180; // ~0 dB
      dv.setUint16(sonido + 4, 0, true);
      dv.setUint16(sonido + 9, i, true);
      b.set(cadenas[i], p);
      p += cadenas[i].length;
      b[p++] = 0;
    }
    return b;
  }

  function floatAPcm16(f32) {
    const out = new Uint8Array(f32.length * 2);
    const dv = new DataView(out.buffer);
    for (let i = 0; i < f32.length; i++) {
      let x = f32[i];
      if (x > 1) x = 1;
      else if (x < -1) x = -1;
      dv.setInt16(i * 2, Math.round(x < 0 ? x * 0x8000 : x * 0x7fff), true);
    }
    return out;
  }

  async function decodificarOgg(file) {
    const datos = await file.arrayBuffer();
    const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!Offline) throw new Error("el navegador no tiene OfflineAudioContext");
    let decodificado;
    try {
      const ctx = new Offline(1, 1, RATE);
      decodificado = await ctx.decodeAudioData(datos);
    } catch (e) {
      throw new Error("no se pudo decodificar " + file.name + " (¿OGG Vorbis?)");
    }
    const cuadros = Math.max(1, Math.ceil(decodificado.duration * RATE));
    const ctx = new Offline(1, cuadros, RATE);
    const fuente = ctx.createBufferSource();
    fuente.buffer = decodificado;
    fuente.connect(ctx.destination);
    fuente.start();
    const render = await ctx.startRendering();
    return render.getChannelData(0);
  }

  function entradasVoiceDat(buffer, cantidad) {
    const dv = new DataView(buffer);
    const bytes = new Uint8Array(buffer);
    const salida = [];
    let off = 0;
    while (off + 4 <= buffer.byteLength) {
      const largo = dv.getUint32(off, true);
      off += 4;
      if (largo < 16 || off + largo > buffer.byteLength)
        throw new Error("voice.dat truncado");
      const fin = off + largo;
      if (String.fromCharCode(bytes[off], bytes[off + 1], bytes[off + 2], bytes[off + 3]) !== "RIFF" ||
          String.fromCharCode(bytes[off + 8], bytes[off + 9], bytes[off + 10], bytes[off + 11]) !== "WAVE")
        throw new Error("voice.dat: entrada sin RIFF/WAVE");
      let p = off + 12;
      let fmt = null, datos = null;
      while (p + 8 <= fin) {
        const id = String.fromCharCode(bytes[p], bytes[p + 1], bytes[p + 2], bytes[p + 3]);
        const tam = dv.getUint32(p + 4, true);
        p += 8;
        if (id === "fmt " && tam >= 16) {
          fmt = {
            formato: dv.getUint16(p, true),
            canales: dv.getUint16(p + 2, true),
            frecuencia: dv.getUint32(p + 4, true),
            bits: dv.getUint16(p + 14, true)
          };
        } else if (id === "data") {
          datos = { inicio: p, largo: tam };
          break;
        }
        p += tam + (tam & 1);
      }
      if (!fmt || !datos) throw new Error("voice.dat: entrada sin fmt/data");
      if (fmt.formato !== 1 || fmt.canales !== 1 || fmt.bits !== 16)
        throw new Error("voice.dat: formato no PCM16 mono");
      salida.push({
        pcm: new Uint8Array(buffer, datos.inicio, datos.largo),
        frecuencia: fmt.frecuencia
      });
      off = fin;
      if (salida.length > cantidad) break;
    }
    if (salida.length !== cantidad)
      throw new Error("voice.dat: se esperaban " + cantidad + " entradas, hay " + salida.length);
    return salida;
  }

  function pausa() {
    return new Promise((r) => setTimeout(r, 0));
  }

  async function generar(kofj, archivos, progreso) {
    const aviso = progreso || (() => {});
    aviso("Leyendo cues...", 0);
    const cues = await (await fetch("cues.json", { cache: "no-store" })).json();
    const dataDir = await kofj.getDirectoryHandle("Data", { create: true });
    const game = await dataDir.getDirectoryHandle("game", { create: true });

    const voice = archivos.get("game/voice.dat");
    if (!voice) throw new Error("falta Data/game/voice.dat para generar el audio XACT");
    aviso("Leyendo voice.dat...", 0);
    const buffer = await voice.arrayBuffer();
    const entradas = entradasVoiceDat(buffer, cues.se.length);
    aviso("Generando se_wavebank.xwb...", 0);
    const se = new XwbWriter(game, "se_wavebank.xwb", entradas.length);
    await se.abrir();
    for (let i = 0; i < entradas.length; i++) {
      await se.onda(entradas[i].pcm, entradas[i].frecuencia, 1, 0, 0);
      if (i % 200 === 0) {
        aviso("SE " + i + "/" + entradas.length, (i / entradas.length) * 20);
        await pausa();
      }
    }
    await se.cerrar();
    aviso("Generando se_soundbank.xsb...", 20);
    await escribirArchivo(game, "se_soundbank.xsb", construirXsb(cues.se));
    aviso("Efectos listos. Generando BGM...", 21);

    const bgm = new XwbWriter(game, "bgm_wavebank.xwb", cues.bgm.length);
    await bgm.abrir();
    for (let i = 0; i < cues.bgm.length; i++) {
      const nombre = cues.bgm[i];
      const file = archivos.get("BGM/UM48000Hz/" + nombre + ".ogg") ||
                   archivos.get("BGM/48000Hz/" + nombre + ".ogg");
      if (!file) throw new Error("falta BGM para " + nombre);
      const f32 = await decodificarOgg(file);
      const total = f32.length;
      let loopIni = 0, loopLargo = 0;
      const info = cues.loops[nombre];
      const marcado = cues.loop && cues.loop[nombre] === 1;
      const largoOk = nombre.endsWith("LOOP") || total >= MIN_LOOP_SECONDS * RATE;
      if (marcado && largoOk && info) {
        const [viejoTotal, viejoIni, viejoFreq] = info;
        const esperado = viejoTotal * RATE / viejoFreq;
        if (viejoIni > 0 && Math.abs(esperado - total) <= Math.max(1000, Math.floor(total / 100))) {
          const ini = Math.round(viejoIni * RATE / viejoFreq);
          if (ini > 0 && ini < total) {
            loopIni = ini;
            loopLargo = total - ini;
          }
        } else {
          loopIni = 0;
          loopLargo = total;
        }
      }
      const pcm = floatAPcm16(f32);
      await bgm.onda(pcm, RATE, 1, loopIni, loopLargo);
      aviso("BGM " + (i + 1) + "/" + cues.bgm.length + " " + nombre,
            21 + ((i + 1) / cues.bgm.length) * 78);
      await pausa();
    }
    await bgm.cerrar();
    aviso("Generando bgm_soundbank.xsb...", 99);
    await escribirArchivo(game, "bgm_soundbank.xsb", construirXsb(cues.bgm));
    aviso("Audio XACT listo.", 100);
  }

  window.KofAudio = { generar, _test: { construirXsb, XwbWriter, floatAPcm16, entradasVoiceDat } };
})();
