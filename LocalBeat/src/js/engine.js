// LocalBeat engine: the sounds (layers), playing them together, mixing to a WAV,
// saving and opening projects. No screen code here (that is ui.js).
//
// A layer is one sound placed on the timeline:
//   start   – where it begins in the mix (seconds)
//   trimIn  – where it begins inside the sound file (seconds)
//   trimOut – where it ends inside the sound file
//   repeat  – how many times it plays in a row (for beats and loops)
//   fadeIn / fadeOut – soft start and end of the whole layer (seconds)
//   volume  – 0 … 3 (1 = as recorded)

"use strict";

const LB = {
  layers: [],
  nextId: 1,
  ctx: null,
  playing: false,
  playStartCtx: 0,     // ctx.currentTime when play started
  playFrom: 0,         // timeline position when play started
  position: 0,         // timeline position when stopped/paused
  nodes: [],
  dirty: false,
  projectName: "",
  MAX_LAYERS: 12,
};

function audioCtx() {
  if (!LB.ctx) LB.ctx = new (window.AudioContext || window.webkitAudioContext)();
  return LB.ctx;
}

// ── layers ──────────────────────────────────────────────

function segLength(l) { return Math.max(0, l.trimOut - l.trimIn); }
function layerLength(l) { return segLength(l) * Math.max(1, l.repeat | 0); }
function layerEnd(l) { return l.start + layerLength(l); }
function projectDuration() {
  return LB.layers.reduce((m, l) => (l.buffer && !l.muted ? Math.max(m, layerEnd(l)) : m), 0);
}
function anySound() { return LB.layers.some(l => l.buffer); }

function newLayer(props = {}) {
  const l = Object.assign({
    id: LB.nextId++, name: "", buffer: null, bytes: null, fileName: "", fileType: "",
    start: 0, trimIn: 0, trimOut: 0, repeat: 1, fadeIn: 0, fadeOut: 0, volume: 1, muted: false,
  }, props);
  LB.layers.push(l);
  LB.dirty = true;
  return l;
}

function setSound(l, buffer, bytes, fileName, fileType) {
  l.buffer = buffer;
  l.bytes = bytes;
  l.fileName = fileName || "";
  l.fileType = fileType || "";
  l.trimIn = 0;
  l.trimOut = buffer.duration;
  if (!l.name) l.name = (fileName || "").replace(/\.[^.]+$/, "") || l.name;
  LB.dirty = true;
}

function emptyLayer() { return LB.layers.find(l => !l.buffer) || null; }

function layerForNewSound() {
  // an empty layer if there is one, otherwise a new one placed after everything else
  const empty = emptyLayer();
  if (empty) return empty;
  if (LB.layers.length >= LB.MAX_LAYERS) return null;
  return newLayer({ start: 0 });
}

function removeLayer(id) {
  LB.layers = LB.layers.filter(l => l.id !== id);
  LB.dirty = true;
}

function duplicateLayer(id) {
  const src = LB.layers.find(l => l.id === id);
  if (!src || !src.buffer || LB.layers.length >= LB.MAX_LAYERS) return null;
  const copy = newLayer(Object.assign({}, src, { id: LB.nextId++, start: layerEnd(src) }));
  LB.layers.pop();                                   // newLayer pushed it at the end;
  LB.layers.splice(LB.layers.indexOf(src) + 1, 0, copy);   // put it right after the original
  return copy;
}

// Cut a layer in two at a point on the timeline. Returns the new (second) layer or an error key.
function splitLayer(id, at) {
  const l = LB.layers.find(x => x.id === id);
  if (!l || !l.buffer) return "noSound";
  if ((l.repeat | 0) > 1) return "splitRepeat";
  const inside = at - l.start;
  if (inside <= 0.05 || inside >= segLength(l) - 0.05) return "splitOutside";
  if (LB.layers.length >= LB.MAX_LAYERS) return "tooManyLayers";
  const cut = l.trimIn + inside;
  const second = Object.assign({}, l, { id: LB.nextId++, start: at, trimIn: cut, fadeIn: 0,
                                         name: l.name + " (2)" });
  l.trimOut = cut;
  l.fadeOut = 0;
  LB.layers.splice(LB.layers.indexOf(l) + 1, 0, second);
  LB.dirty = true;
  return second;
}

// Volume that makes the loudest point of the trimmed sound reach -1 dB.
function normalizeLayer(id) {
  const l = LB.layers.find(x => x.id === id);
  if (!l || !l.buffer) return;
  const sr = l.buffer.sampleRate;
  const a = Math.floor(l.trimIn * sr), b = Math.ceil(l.trimOut * sr);
  let peak = 0;
  for (let c = 0; c < l.buffer.numberOfChannels; c++) {
    const d = l.buffer.getChannelData(c);
    for (let i = a; i < b && i < d.length; i++) { const v = Math.abs(d[i]); if (v > peak) peak = v; }
  }
  if (peak > 0) l.volume = Math.min(3, 0.891 / peak);
  LB.dirty = true;
}

// ── sound shape over time (fades) ───────────────────────

function envelopeAt(l, u) {        // u = seconds since the layer began
  const L = layerLength(l);
  let g = l.volume;
  if (l.fadeIn > 0 && u < l.fadeIn) g *= Math.max(0, u / l.fadeIn);
  if (l.fadeOut > 0 && u > L - l.fadeOut) g *= Math.max(0, (L - u) / l.fadeOut);
  return g;
}

// Schedule one layer into an audio graph. when0 = context time of timeline position `from`.
function scheduleLayer(ctx, dest, l, when0, from) {
  if (!l.buffer || l.muted) return [];
  const seg = segLength(l), L = layerLength(l);
  if (seg <= 0 || layerEnd(l) <= from) return [];
  const gain = ctx.createGain();
  gain.connect(dest);
  const toCtx = u => when0 + (l.start + u - from);
  const u0 = Math.max(0, from - l.start);
  const now = toCtx(u0);
  gain.gain.setValueAtTime(envelopeAt(l, u0), now);
  if (l.fadeIn > 0 && u0 < l.fadeIn) gain.gain.linearRampToValueAtTime(envelopeAt(l, l.fadeIn), toCtx(l.fadeIn));
  if (l.fadeOut > 0) {
    const fs = Math.max(u0, L - l.fadeOut);
    gain.gain.setValueAtTime(envelopeAt(l, fs), toCtx(fs));
    gain.gain.linearRampToValueAtTime(0, toCtx(L));
  }
  const nodes = [gain];
  for (let r = 0; r < Math.max(1, l.repeat | 0); r++) {
    const segStart = r * seg;                     // inside the layer
    if (segStart + seg <= u0) continue;
    const skip = Math.max(0, u0 - segStart);
    const src = ctx.createBufferSource();
    src.buffer = l.buffer;
    src.connect(gain);
    src.start(Math.max(when0, toCtx(segStart + skip)), l.trimIn + skip, seg - skip);
    nodes.push(src);
  }
  return nodes;
}

// ── playing ─────────────────────────────────────────────

function playheadNow() {
  if (!LB.playing) return LB.position;
  return LB.playFrom + (audioCtx().currentTime - LB.playStartCtx);
}

function play() {
  if (LB.playing || !anySound()) return;
  const ctx = audioCtx();
  if (ctx.state === "suspended") ctx.resume();
  if (LB.position >= projectDuration() - 0.01) LB.position = 0;
  const when0 = ctx.currentTime + 0.05;
  LB.nodes = [];
  LB.layers.forEach(l => { LB.nodes.push(...scheduleLayer(ctx, ctx.destination, l, when0, LB.position)); });
  LB.playStartCtx = when0;
  LB.playFrom = LB.position;
  LB.playing = true;
}

function stopNodes() {
  LB.nodes.forEach(n => { try { n.stop && n.stop(); } catch (e) {} try { n.disconnect(); } catch (e) {} });
  LB.nodes = [];
}

function pause() {
  if (!LB.playing) return;
  LB.position = Math.min(projectDuration(), playheadNow());
  stopNodes();
  LB.playing = false;
}

function stop() {
  stopNodes();
  LB.playing = false;
  LB.position = 0;
}

function seek(t) {
  const was = LB.playing;
  if (was) { stopNodes(); LB.playing = false; }
  LB.position = Math.max(0, Math.min(projectDuration(), t));
  if (was) play();
}

// Re-schedule while playing (after an edit), keeping the place.
function refreshPlayback() {
  if (!LB.playing) return;
  const t = playheadNow();
  stopNodes(); LB.playing = false; LB.position = t; play();
}

// ── mixing to a file ────────────────────────────────────

async function renderMix(normalize = true, sampleRate = 44100) {
  const dur = projectDuration();
  if (dur <= 0) return null;
  const off = new OfflineAudioContext(2, Math.ceil(dur * sampleRate), sampleRate);
  LB.layers.forEach(l => scheduleLayer(off, off.destination, l, 0, 0));
  const out = await off.startRendering();
  let peak = 0;
  for (let c = 0; c < out.numberOfChannels; c++) {
    const d = out.getChannelData(c);
    for (let i = 0; i < d.length; i++) { const v = Math.abs(d[i]); if (v > peak) peak = v; }
  }
  const target = 0.891;                               // -1 dB
  const k = normalize ? (peak > 0 ? target / peak : 1) : (peak > 1 ? target / peak : 1);
  if (k !== 1) for (let c = 0; c < out.numberOfChannels; c++) {
    const d = out.getChannelData(c);
    for (let i = 0; i < d.length; i++) d[i] *= k;
  }
  return out;
}

function wavBytes(buffer, bits = 16) {
  const ch = buffer.numberOfChannels, sr = buffer.sampleRate, n = buffer.length;
  const bps = bits / 8, block = ch * bps, size = n * block;
  const ab = new ArrayBuffer(44 + size), v = new DataView(ab);
  const ws = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  ws(0, "RIFF"); v.setUint32(4, 36 + size, true); ws(8, "WAVE"); ws(12, "fmt ");
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, ch, true);
  v.setUint32(24, sr, true); v.setUint32(28, sr * block, true); v.setUint16(32, block, true);
  v.setUint16(34, bits, true); ws(36, "data"); v.setUint32(40, size, true);
  const data = [];
  for (let c = 0; c < ch; c++) data.push(buffer.getChannelData(c));
  let o = 44;
  for (let i = 0; i < n; i++) for (let c = 0; c < ch; c++) {
    const s = Math.max(-1, Math.min(1, data[c][i]));
    if (bits === 16) { v.setInt16(o, s < 0 ? s * 0x8000 : s * 0x7FFF, true); o += 2; }
    else { const x = Math.round(s < 0 ? s * 0x800000 : s * 0x7FFFFF); v.setUint8(o, x & 255); v.setUint8(o + 1, (x >> 8) & 255); v.setUint8(o + 2, (x >> 16) & 255); o += 3; }
  }
  return new Uint8Array(ab);
}

// ── projects (.localbeat): settings + the sounds themselves, in one file ──

function toBase64(bytes) {
  let s = "", CH = 0x8000;
  for (let i = 0; i < bytes.length; i += CH) s += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
  return btoa(s);
}
function fromBase64(b64) {
  const s = atob(b64), out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out;
}

function projectBytes() {
  const p = {
    app: "LocalBeat", format: 1, saved: new Date().toISOString(), name: LB.projectName || "",
    layers: LB.layers.map(l => ({
      name: l.name, start: l.start, trimIn: l.trimIn, trimOut: l.trimOut, repeat: l.repeat,
      fadeIn: l.fadeIn, fadeOut: l.fadeOut, volume: l.volume, muted: l.muted,
      file: l.bytes ? { name: l.fileName, type: l.fileType, data: toBase64(l.bytes) } : null,
    })),
  };
  return new TextEncoder().encode(JSON.stringify(p));
}

async function loadProject(bytes) {
  const p = JSON.parse(new TextDecoder().decode(bytes));
  if (p.app !== "LocalBeat") throw new Error("notProject");
  stop();
  LB.layers = [];
  const ctx = audioCtx();
  for (const s of p.layers || []) {
    const l = newLayer({ name: s.name || "", start: +s.start || 0, repeat: s.repeat || 1, fadeIn: +s.fadeIn || 0,
                         fadeOut: +s.fadeOut || 0, volume: s.volume ?? 1, muted: !!s.muted });
    if (s.file && s.file.data) {
      const raw = fromBase64(s.file.data);
      const buf = await ctx.decodeAudioData(raw.slice().buffer);
      l.buffer = buf; l.bytes = raw; l.fileName = s.file.name || ""; l.fileType = s.file.type || "";
      l.trimIn = Math.max(0, Math.min(buf.duration, +s.trimIn || 0));
      l.trimOut = Math.max(l.trimIn, Math.min(buf.duration, s.trimOut ?? buf.duration));
    }
  }
  LB.projectName = p.name || "";
  LB.dirty = false;
}

// Decode a file the person chose (File or {name, bytes}) into a layer.
async function soundFromBytes(bytes, name, type) {
  const buf = await audioCtx().decodeAudioData(bytes.slice().buffer);
  return { buffer: buf, bytes, name, type };
}

// ── saving files: through the app on the computer, or a download in a browser ──

const TAURI = window.__TAURI__ || null;

async function saveFileAs(bytes, defaultName, filterName, ext) {
  if (TAURI && TAURI.dialog && TAURI.core) {
    const path = await TAURI.dialog.save({ defaultPath: defaultName, filters: [{ name: filterName, extensions: [ext] }] });
    if (!path) return null;
    await TAURI.core.invoke("save_bytes", bytes, { headers: { path: encodeURIComponent(path) } });
    return path;
  }
  const url = URL.createObjectURL(new Blob([bytes]));
  const a = document.createElement("a");
  a.href = url; a.download = defaultName; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return defaultName;
}

// Save into Documents/LocalSuite/LocalBeat, where LocalEdit looks for songs.
async function saveToSuite(bytes, name) {
  if (TAURI && TAURI.core) {
    const folder = await TAURI.core.invoke("suite_folder");
    const sep = folder.includes("\\") ? "\\" : "/";
    const path = folder + sep + name;
    await TAURI.core.invoke("save_bytes", bytes, { headers: { path: encodeURIComponent(path) } });
    return path;
  }
  return saveFileAs(bytes, name, "WAV", "wav");
}

function showInFolder(path) {
  if (TAURI && TAURI.opener && path) TAURI.opener.revealItemInDir(path).catch(() => {});
}

function openLink(url) {
  if (TAURI && TAURI.opener) TAURI.opener.openUrl(url).catch(() => {});
  else window.open(url, "_blank");
}
