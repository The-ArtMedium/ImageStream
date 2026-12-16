// LocalBeat screen: layers with their waveforms and trim handles, the timeline, the
// transport, and the windows (import, samples, beat maker, tone, record, export, help).
"use strict";

const LAYER_COLORS = ["#f5a623", "#2ec4b6", "#e76f51", "#8ab4f8", "#c792ea", "#9ccc65",
                      "#ff8a80", "#4dd0e1", "#ffd54f", "#a1887f", "#90a4ae", "#f48fb1"];
const KOFI = "https://ko-fi.com/satdiva";
const VERSION = "1.0";

function $(id) { return document.getElementById(id); }
function esc(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function fmt(t, tenths = true) {
  t = Math.max(0, t || 0);
  const m = Math.floor(t / 60), s = t - m * 60;
  return String(m).padStart(2, "0") + ":" + (tenths ? s.toFixed(1).padStart(4, "0") : String(Math.floor(s)).padStart(2, "0"));
}
function colorOf(l) { return LAYER_COLORS[(LB.layers.indexOf(l)) % LAYER_COLORS.length]; }
function isFull() { return document.documentElement.getAttribute("data-mode") === "full"; }

// ── messages ────────────────────────────────────────────

let toastTimer = null;
function toast(text, kind = "ok") {
  const el = $("toast");
  el.textContent = text;
  el.className = "toast toast--" + kind;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.className = "toast hidden"; }, 4200);
}

function openModal(html) {
  $("modalContent").style.maxWidth = "";
  $("modalContent").innerHTML = html;
  $("modalOverlay").classList.remove("hidden");
  const first = $("modalContent").querySelector("button, input, select");
  if (first) first.focus();
}
function closeModal() {
  if (typeof stopPreview === "function") stopPreview();
  if (typeof Recorder !== "undefined") Recorder.close();
  $("modalOverlay").classList.add("hidden");
}

// ── drawing the layers ──────────────────────────────────

function renderLayers() {
  const box = $("layersContainer");
  box.innerHTML = "";
  LB.layers.forEach((l, i) => box.appendChild(layerCard(l, i)));
  $("btnAddLayer").disabled = LB.layers.length >= LB.MAX_LAYERS;
  requestAnimationFrame(() => { LB.layers.forEach(drawWave); drawTimeline(); updateTime(); });
}

function numField(id, key, value, step, min, max, label) {
  return `<label class="field"><span>${t(label)}</span>
    <input type="number" class="num" data-id="${id}" data-key="${key}" value="${(+value).toFixed(2)}"
      step="${step}" min="${min}" ${max != null ? `max="${max}"` : ""}/></label>`;
}

function layerCard(l, index) {
  const el = document.createElement("section");
  el.className = "layer" + (l.muted ? " layer--muted" : "");
  el.id = "layer-" + l.id;
  el.style.setProperty("--lc", colorOf(l));
  el.setAttribute("aria-label", (l.name || t("layer") + " " + (index + 1)));
  if (!l.buffer) {
    el.innerHTML = `
      <div class="layer__head">
        <span class="layer__dot"></span>
        <span class="layer__title">${t("layer")} ${index + 1}</span>
        <button class="btn btn--icon" data-act="remove" data-id="${l.id}" title="${t("remove")}" aria-label="${t("remove")}">🗑</button>
      </div>
      <div class="layer__empty">
        <span>${t("emptyLayer")}</span>
        <button class="btn" data-act="import" data-id="${l.id}">📂 ${t("import")}</button>
        <button class="btn" data-act="samples" data-id="${l.id}">🥁 ${t("samples")}</button>
        <button class="btn" data-act="beat" data-id="${l.id}">🎚 ${t("beatMaker")}</button>
        <button class="btn" data-act="record" data-id="${l.id}">🎙 ${t("record")}</button>
      </div>`;
    return el;
  }
  const vol = Math.round(l.volume * 100);
  el.innerHTML = `
    <div class="layer__head">
      <span class="layer__dot"></span>
      <input class="layer__name" data-id="${l.id}" value="${esc(l.name)}" aria-label="${t("layerName")}"/>
      <span class="layer__len">${fmt(layerLength(l))}</span>
      <label class="vol" title="${t("volume")}"><span aria-hidden="true">🔊</span>
        <input type="range" class="vol__slider" data-id="${l.id}" min="0" max="300" step="1" value="${vol}" aria-label="${t("volume")}"/>
        <span class="vol__num" id="volnum-${l.id}">${vol}%</span></label>
      <button class="btn btn--icon ${l.muted ? "is-on" : ""}" data-act="mute" data-id="${l.id}" title="${t("mute")}" aria-pressed="${l.muted}" aria-label="${t("mute")}">${l.muted ? "🔇" : "🔈"}</button>
      <button class="btn btn--icon" data-act="remove" data-id="${l.id}" title="${t("remove")}" aria-label="${t("remove")}">🗑</button>
    </div>
    <div class="layer__wave">
      <canvas class="wave" id="wave-${l.id}" data-id="${l.id}" aria-label="${t("waveHelp")}"></canvas>
    </div>
    <div class="layer__tools">
      <span class="hint">${t("trimHint")}</span>
      <label class="check"><input type="checkbox" data-act="fadein" data-id="${l.id}" ${l.fadeIn > 0 ? "checked" : ""}/> ${t("fadeIn")}</label>
      <label class="check"><input type="checkbox" data-act="fadeout" data-id="${l.id}" ${l.fadeOut > 0 ? "checked" : ""}/> ${t("fadeOut")}</label>
      <button class="btn btn--small" data-act="split" data-id="${l.id}" title="${t("splitTip")}">✂ ${t("split")}</button>
      <button class="btn btn--small" data-act="dup" data-id="${l.id}" title="${t("duplicateTip")}">⧉ ${t("duplicate")}</button>
      <button class="btn btn--small" data-act="normalize" data-id="${l.id}" title="${t("normalizeTip")}">⇕ ${t("normalize")}</button>
    </div>
    <div class="layer__more full-only">
      ${numField(l.id, "start", l.start, 0.1, 0, null, "startsAt")}
      <button class="btn btn--small" data-act="starthere" data-id="${l.id}" title="${t("startHereTip")}">⤓ ${t("atPlayhead")}</button>
      ${numField(l.id, "trimIn", l.trimIn, 0.01, 0, l.buffer.duration, "trimStart")}
      ${numField(l.id, "trimOut", l.trimOut, 0.01, 0, l.buffer.duration, "trimEnd")}
      ${numField(l.id, "fadeIn", l.fadeIn, 0.1, 0, null, "fadeInSec")}
      ${numField(l.id, "fadeOut", l.fadeOut, 0.1, 0, null, "fadeOutSec")}
      <label class="field"><span>${t("repeat")}</span>
        <input type="number" class="num" data-id="${l.id}" data-key="repeat" value="${l.repeat}" step="1" min="1" max="64"/></label>
    </div>`;
  return el;
}

function layerById(id) { return LB.layers.find(l => l.id === +id); }

// Waveform of the whole sound, the kept part bright, the cut parts dim, fades as slopes.
function drawWave(l) {
  const c = $("wave-" + l.id);
  if (!c || !l.buffer) return;
  const dpr = window.devicePixelRatio || 1;
  const W = c.clientWidth || 600, H = c.clientHeight || 70;
  c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
  const g = c.getContext("2d");
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, W, H);
  const d = l.buffer.getChannelData(0), dur = l.buffer.duration;
  const step = Math.max(1, Math.floor(d.length / W)), mid = H / 2;
  const xIn = l.trimIn / dur * W, xOut = l.trimOut / dur * W;
  const col = colorOf(l);
  for (let x = 0; x < W; x++) {
    let mn = 1, mx = -1;
    const a = Math.floor(x / W * d.length);
    for (let j = 0; j < step; j += Math.max(1, step >> 6)) { const v = d[a + j] || 0; if (v < mn) mn = v; if (v > mx) mx = v; }
    const inside = x >= xIn && x <= xOut;
    g.fillStyle = inside ? col : "rgba(160,160,160,0.25)";
    g.fillRect(x, mid + mn * mid * 0.92, 1, Math.max(1, (mx - mn) * mid * 0.92));
  }
  // cut parts
  g.fillStyle = "rgba(0,0,0,0.45)";
  g.fillRect(0, 0, xIn, H); g.fillRect(xOut, 0, W - xOut, H);
  // fades (first and last repeat as shown on the sound)
  const seg = segLength(l);
  g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 1.5;
  if (l.fadeIn > 0 && seg > 0) {
    const w = Math.min(l.fadeIn, seg) / dur * W;
    g.beginPath(); g.moveTo(xIn, H - 2); g.lineTo(xIn + w, 2); g.stroke();
  }
  if (l.fadeOut > 0 && seg > 0) {
    const w = Math.min(l.fadeOut, seg) / dur * W;
    g.beginPath(); g.moveTo(xOut - w, 2); g.lineTo(xOut, H - 2); g.stroke();
  }
  // handles
  for (const x of [xIn, xOut]) {
    g.fillStyle = "#ffffff";
    g.fillRect(x - 1.5, 0, 3, H);
    g.fillStyle = col;
    g.beginPath(); g.roundRect ? g.roundRect(x - 6, H / 2 - 14, 12, 28, 4) : g.rect(x - 6, H / 2 - 14, 12, 28); g.fill();
  }
  // playhead, if it is inside this layer
  const u = playheadNow() - l.start;
  if (u >= 0 && u < layerLength(l) && seg > 0) {
    const src = l.trimIn + (u % seg);
    const x = src / dur * W;
    g.fillStyle = "#ffffff"; g.fillRect(x - 1, 0, 2, H);
  }
  // times at the handles
  g.font = "11px system-ui, sans-serif"; g.fillStyle = "rgba(255,255,255,0.9)";
  g.textBaseline = "top";
  g.fillText(fmt(l.trimIn), Math.min(Math.max(2, xIn + 8), W - 60), 2);
  g.textAlign = "right"; g.fillText(fmt(l.trimOut), Math.max(Math.min(W - 2, xOut - 8), 60), H - 14); g.textAlign = "left";
}

// Overview: every layer as a bar at its place in time, and the playhead.
function drawTimeline() {
  const c = $("timeline");
  const dpr = window.devicePixelRatio || 1;
  const W = c.clientWidth || 600, H = c.clientHeight || 54;
  c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
  const g = c.getContext("2d");
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, W, H);
  const dur = Math.max(projectDuration(), 1);
  const rows = Math.max(1, LB.layers.length), rh = Math.min(10, (H - 6) / rows);
  LB.layers.forEach((l, i) => {
    if (!l.buffer) return;
    const x0 = l.start / dur * W, x1 = layerEnd(l) / dur * W;
    g.globalAlpha = l.muted ? 0.25 : 0.9;
    g.fillStyle = colorOf(l);
    g.fillRect(x0, 3 + i * rh, Math.max(2, x1 - x0), rh - 2);
    const seg = segLength(l);
    if ((l.repeat | 0) > 1 && seg > 0) {
      g.fillStyle = "rgba(0,0,0,0.5)";
      for (let r = 1; r < l.repeat; r++) g.fillRect((l.start + r * seg) / dur * W, 3 + i * rh, 1, rh - 2);
    }
  });
  g.globalAlpha = 1;
  const x = playheadNow() / dur * W;
  g.fillStyle = "#ffffff"; g.fillRect(x - 1, 0, 2, H);
}

function updateTime() {
  $("currentTime").textContent = fmt(playheadNow());
  $("totalTime").textContent = fmt(projectDuration());
  $("btnPlay").innerHTML = LB.playing ? `<span class="icon">⏸</span><span>${t("pause")}</span>`
                                      : `<span class="icon">▶</span><span>${t("play")}</span>`;
  $("btnPlay").setAttribute("aria-label", LB.playing ? t("pause") : t("play"));
}

function tick() {
  if (LB.playing) {
    if (playheadNow() >= projectDuration()) { pause(); LB.position = projectDuration(); }
    LB.layers.forEach(drawWave);
    drawTimeline();
    updateTime();
  }
  requestAnimationFrame(tick);
}

// ── editing by hand: dragging the trim handles ──────────

let drag = null;
function waveDown(e) {
  const c = e.target.closest("canvas.wave");
  if (!c) return;
  const l = layerById(c.dataset.id);
  if (!l || !l.buffer) return;
  const r = c.getBoundingClientRect(), W = r.width, dur = l.buffer.duration;
  const x = e.clientX - r.left;
  const xIn = l.trimIn / dur * W, xOut = l.trimOut / dur * W;
  const which = Math.abs(x - xIn) <= Math.abs(x - xOut) ? "in" : "out";
  if (Math.min(Math.abs(x - xIn), Math.abs(x - xOut)) > 24) {
    // a click away from the handles: move the playhead there (inside this layer)
    const src = x / W * dur;
    if (src >= l.trimIn && src <= l.trimOut) { seek(l.start + (src - l.trimIn)); renderAfterEdit(false); }
    return;
  }
  drag = { l, which, r, dur };
  c.setPointerCapture(e.pointerId);
  e.preventDefault();
}
function waveMove(e) {
  if (!drag) return;
  const { l, which, r, dur } = drag;
  const s = Math.max(0, Math.min(dur, (e.clientX - r.left) / r.width * dur));
  if (which === "in") l.trimIn = Math.min(s, l.trimOut - 0.05);
  else l.trimOut = Math.max(s, l.trimIn + 0.05);
  LB.dirty = true;
  drawWave(l); drawTimeline(); updateTime();
  const len = document.querySelector(`#layer-${l.id} .layer__len`);
  if (len) len.textContent = fmt(layerLength(l));
}
function waveUp() {
  if (!drag) return;
  const l = drag.l;
  drag = null;
  syncNumbers(l);
  refreshPlayback();
}
function syncNumbers(l) {
  document.querySelectorAll(`#layer-${l.id} input.num`).forEach(inp => {
    const k = inp.dataset.key;
    inp.value = k === "repeat" ? l.repeat : (+l[k]).toFixed(2);
  });
}

function renderAfterEdit(full = true) {
  if (full) renderLayers();
  else { LB.layers.forEach(drawWave); drawTimeline(); updateTime(); }
  refreshPlayback();
}

// clicks on the buttons inside the layers
async function layerAction(act, id, el) {
  const l = layerById(id);
  switch (act) {
    case "remove":
      if (l && l.buffer && !confirm(t("confirmRemove"))) return;
      removeLayer(+id); renderAfterEdit(); break;
    case "mute": l.muted = !l.muted; LB.dirty = true; renderAfterEdit(); break;
    case "fadein": l.fadeIn = el.checked ? Math.min(1, segLength(l) / 3) : 0; LB.dirty = true; syncNumbers(l); renderAfterEdit(false); break;
    case "fadeout": l.fadeOut = el.checked ? Math.min(1.5, segLength(l) / 3) : 0; LB.dirty = true; syncNumbers(l); renderAfterEdit(false); break;
    case "split": {
      const r = splitLayer(+id, playheadNow());
      if (typeof r === "string") toast(t(r), "warn"); else { toast(t("splitDone")); renderAfterEdit(); }
      break;
    }
    case "dup": if (!duplicateLayer(+id)) toast(t("tooManyLayers"), "warn"); else renderAfterEdit(); break;
    case "normalize": normalizeLayer(+id); toast(t("normalizeDone")); renderAfterEdit(); break;
    case "starthere": l.start = Math.max(0, playheadNow()); LB.dirty = true; syncNumbers(l); renderAfterEdit(false); break;
    case "import": targetLayer = l; importFiles(); break;
    case "samples": targetLayer = l; openSamples(); break;
    case "beat": targetLayer = l; openBeatMaker(); break;
    case "record": targetLayer = l; openRecorder(); break;
  }
}

// ── putting sounds in ───────────────────────────────────

let targetLayer = null;

function placeSound(snd, name) {
  let l = targetLayer && LB.layers.includes(targetLayer) && !targetLayer.buffer ? targetLayer : layerForNewSound();
  targetLayer = null;
  if (!l) { toast(t("tooManyLayers"), "warn"); return null; }
  l.name = "";
  setSound(l, snd.buffer, snd.bytes, name || snd.name, snd.type);
  return l;
}

function importFiles() {
  const input = document.createElement("input");
  input.type = "file"; input.accept = "audio/*,.mp3,.wav,.m4a,.aac,.ogg,.flac,.aif,.aiff,.webm"; input.multiple = true;
  input.onchange = () => addFiles([...input.files]);
  input.click();
}

async function addFiles(files) {
  let ok = 0;
  const bad = [];
  for (const f of files) {
    if (/\.localbeat$/i.test(f.name)) { await openProjectFile(f); return; }
    try {
      const bytes = new Uint8Array(await f.arrayBuffer());
      const snd = await soundFromBytes(bytes, f.name, f.type);
      if (placeSound(snd, f.name)) ok++;
    } catch (e) { bad.push(f.name); }
  }
  if (bad.length) toast(t("couldNotOpen") + " " + bad.join(", "), "warn");
  else if (ok) toast(ok === 1 ? t("added1") : t("addedN").replace("{n}", ok));
  closeModal();
  renderAfterEdit();
}

// ── built-in sounds ─────────────────────────────────────

const SAMPLES = {
  beats: [["kick", "beats/kick.wav"], ["snare", "beats/snare.wav"], ["hihat", "beats/hihat.wav"],
          ["openHihat", "beats/open-hihat.wav"], ["clap", "beats/clap.wav"], ["rim", "beats/rim.wav"]],
  world: [["handDrum", "world/hand-drum.wav"], ["djembeSlap", "world/djembe-slap.wav"],
          ["shakerLoop", "world/shaker-loop.wav"], ["kalimba", "world/kalimba.wav"]],
  tones: [["lowDrone", "tones/low-drone.wav"], ["warmPad", "tones/warm-pad.wav"], ["bell", "tones/bell.wav"]],
  ambient: [["rain", "ambient/rain.wav"], ["wind", "ambient/wind.wav"], ["ocean", "ambient/ocean.wav"]],
  fx: [["swoosh", "fx/swoosh.wav"], ["riser", "fx/riser.wav"], ["click", "fx/click.wav"]],
};
const sampleCache = {};
async function loadSample(path) {
  if (!sampleCache[path]) {
    const bytes = new Uint8Array(await (await fetch("samples/" + path)).arrayBuffer());
    sampleCache[path] = await soundFromBytes(bytes, path.split("/").pop(), "audio/wav");
  }
  return sampleCache[path];
}

let previewNode = null;
function stopPreview() { if (previewNode) { try { previewNode.stop(); } catch (e) {} previewNode = null; } }
function previewBuffer(buf) {
  stopPreview();
  const ctx = audioCtx();
  if (ctx.state === "suspended") ctx.resume();
  previewNode = ctx.createBufferSource();
  previewNode.buffer = buf; previewNode.connect(ctx.destination); previewNode.start();
}

function openSamples(cat = "beats") {
  const tabs = Object.keys(SAMPLES).map(c =>
    `<button class="btn tab ${c === cat ? "is-on" : ""}" onclick="openSamples('${c}')">${t("cat_" + c)}</button>`).join("");
  const rows = SAMPLES[cat].map(([key, path]) => `
    <div class="row">
      <span class="row__name">${t("s_" + key)}</span>
      <button class="btn btn--small" onclick="previewSample('${path}')">▶ ${t("listen")}</button>
      <button class="btn btn--small btn--accent" onclick="addSample('${path}','${key}')">＋ ${t("add")}</button>
    </div>`).join("");
  openModal(`<h2>🥁 ${t("samples")}</h2>
    <p class="muted">${t("samplesNote")}</p>
    <div class="tabs">${tabs}</div>
    <div class="rows">${rows}</div>
    <h3>${t("moreSounds")}</h3>
    <p class="muted">${t("moreSoundsNote")}</p>
    <div class="tabs">
      <button class="btn btn--small" onclick="openLink('https://freesound.org')">🌐 Freesound</button>
      <button class="btn btn--small" onclick="openLink('https://sound-effects.bbcrewind.co.uk')">🌐 BBC Sound Effects</button>
    </div>
    <button class="btn btn--wide" onclick="closeModal()">✓ ${t("done")}</button>`);
}
async function previewSample(path) { try { previewBuffer((await loadSample(path)).buffer); } catch (e) { toast(t("couldNotOpen"), "warn"); } }
async function addSample(path, key) {
  try {
    const s = await loadSample(path);
    if (placeSound(s, t("s_" + key))) { toast(t("added1")); renderAfterEdit(); }
  } catch (e) { toast(t("couldNotOpen"), "warn"); }
}

// ── beat maker ──────────────────────────────────────────

const BEAT_ROWS = [["kick", "beats/kick.wav"], ["snare", "beats/snare.wav"], ["rim", "beats/rim.wav"],
                   ["hihat", "beats/hihat.wav"], ["openHihat", "beats/open-hihat.wav"], ["clap", "beats/clap.wav"]];
const BEAT_PRESETS = {
  oneDrop:  { bpm: 76, grid: ["0000000010000000", "0000000010000000", "0000000000000000", "1010101010101010", "0000000000000000", "0000000000000000"] },
  steppers: { bpm: 80, grid: ["1000100010001000", "0000000010000000", "0000100000001000", "0010001000100010", "0000000000000000", "0000000000000000"] },
  fourFloor:{ bpm: 120, grid: ["1000100010001000", "0000000000000000", "0000000000000000", "0010001000100010", "0000000000000000", "0000100000001000"] },
  hipHop:   { bpm: 90, grid: ["1000000010100000", "0000100000001000", "0000000000000000", "1010101010101010", "0000000000000000", "0000000000000000"] },
  empty:    { bpm: 90, grid: ["0000000000000000", "0000000000000000", "0000000000000000", "0000000000000000", "0000000000000000", "0000000000000000"] },
};
let beat = { bpm: 76, bars: 4, swing: 0, grid: BEAT_PRESETS.oneDrop.grid.map(r => r.split("").map(Number)) };

function openBeatMaker() {
  const presets = Object.keys(BEAT_PRESETS).map(k => `<button class="btn btn--small" onclick="beatPreset('${k}')">${t("p_" + k)}</button>`).join("");
  const grid = BEAT_ROWS.map(([key], r) => `
    <div class="beat-row"><span class="beat-row__name">${t("s_" + key)}</span>
      ${beat.grid[r].map((on, s) => `<button class="beat-step ${on ? "is-on" : ""} ${s % 4 === 0 ? "beat-step--beat" : ""}"
        aria-pressed="${!!on}" aria-label="${t("s_" + key)} ${s + 1}" onclick="beatToggle(${r},${s},this)"></button>`).join("")}
    </div>`).join("");
  openModal(`<h2>🎚 ${t("beatMaker")}</h2>
    <p class="muted">${t("beatNote")}</p>
    <div class="tabs">${presets}</div>
    <div class="beat-grid">${grid}</div>
    <div class="fields">
      <label class="field"><span>${t("tempo")} (BPM)</span><input type="number" id="beatBpm" class="num" min="50" max="200" value="${beat.bpm}"/></label>
      <label class="field"><span>${t("bars")}</span><input type="number" id="beatBars" class="num" min="1" max="32" value="${beat.bars}"/></label>
      <label class="field"><span>${t("swing")}</span><input type="range" id="beatSwing" min="0" max="60" value="${beat.swing}"/></label>
    </div>
    <div class="tabs">
      <button class="btn" onclick="beatListen()">▶ ${t("listen")}</button>
      <button class="btn btn--accent" onclick="beatAdd()">＋ ${t("addAsLayer")}</button>
      <button class="btn" onclick="closeModal()">✕ ${t("close")}</button>
    </div>`);
}
function beatPreset(k) { beat.grid = BEAT_PRESETS[k].grid.map(r => r.split("").map(Number)); beat.bpm = BEAT_PRESETS[k].bpm; openBeatMaker(); }
function beatToggle(r, s, el) { beat.grid[r][s] ^= 1; el.classList.toggle("is-on"); el.setAttribute("aria-pressed", !!beat.grid[r][s]); }
function beatRead() {
  beat.bpm = Math.max(50, Math.min(200, +$("beatBpm").value || 90));
  beat.bars = Math.max(1, Math.min(32, +$("beatBars").value || 4));
  beat.swing = +$("beatSwing").value || 0;
}
async function beatRender(bars) {
  const step = 60 / beat.bpm / 4, len = 16 * step * bars, sr = 44100;
  const off = new OfflineAudioContext(2, Math.ceil(len * sr), sr);
  const bufs = await Promise.all(BEAT_ROWS.map(([, p]) => loadSample(p)));
  for (let b = 0; b < bars; b++) for (let s = 0; s < 16; s++) {
    const swing = (s % 2 === 1) ? step * beat.swing / 100 * 0.5 : 0;
    const at = (b * 16 + s) * step + swing;
    BEAT_ROWS.forEach((_, r) => {
      if (!beat.grid[r][s]) return;
      const src = off.createBufferSource(); src.buffer = bufs[r].buffer;
      const g = off.createGain(); g.gain.value = r === 3 ? 0.55 : 0.9;
      src.connect(g); g.connect(off.destination); src.start(at);
    });
  }
  return off.startRendering();
}
async function beatListen() { beatRead(); previewBuffer(await beatRender(1)); }
async function beatAdd() {
  beatRead();
  const buf = await beatRender(beat.bars);
  const bytes = wavBytes(buf);
  const snd = { buffer: buf, bytes, name: "beat.wav", type: "audio/wav" };
  if (placeSound(snd, t("beatName").replace("{bpm}", beat.bpm))) { closeModal(); toast(t("added1")); renderAfterEdit(); }
}

// ── tone ────────────────────────────────────────────────

const NOTES = [["C", 261.63], ["D", 293.66], ["E", 329.63], ["F", 349.23], ["G", 392.0], ["A", 440.0], ["B", 493.88]];
function openTone() {
  openModal(`<h2>🎹 ${t("tone")}</h2>
    <p class="muted">${t("toneNote")}</p>
    <div class="tabs">${NOTES.map(([n, f]) => `<button class="btn btn--small" onclick="$('toneFreq').value=${f};$('toneFreqVal').textContent='${f} Hz'">${n}</button>`).join("")}</div>
    <label class="field field--wide"><span>${t("pitch")}</span>
      <input type="range" id="toneFreq" min="40" max="1500" value="440" oninput="$('toneFreqVal').textContent=this.value+' Hz'"/>
      <b id="toneFreqVal">440 Hz</b></label>
    <label class="field field--wide"><span>${t("length")}</span>
      <input type="range" id="toneDur" min="1" max="30" value="3" oninput="$('toneDurVal').textContent=this.value+' s'"/>
      <b id="toneDurVal">3 s</b></label>
    <label class="field field--wide"><span>${t("waveShape")}</span>
      <select id="toneWave">
        <option value="sine">${t("w_sine")}</option><option value="triangle">${t("w_triangle")}</option>
        <option value="square">${t("w_square")}</option><option value="sawtooth">${t("w_saw")}</option>
      </select></label>
    <div class="tabs">
      <button class="btn" onclick="toneListen()">▶ ${t("listen")}</button>
      <button class="btn btn--accent" onclick="toneAdd()">＋ ${t("addAsLayer")}</button>
      <button class="btn" onclick="closeModal()">✕ ${t("close")}</button>
    </div>`);
}
function toneBuffer() {
  const f = +$("toneFreq").value, dur = +$("toneDur").value, wave = $("toneWave").value;
  const sr = 44100, n = Math.round(sr * dur), buf = audioCtx().createBuffer(1, n, sr), d = buf.getChannelData(0);
  const fade = Math.round(sr * 0.02);
  for (let i = 0; i < n; i++) {
    const ph = (f * i / sr) % 1;
    let v = wave === "sine" ? Math.sin(2 * Math.PI * ph) : wave === "square" ? (ph < 0.5 ? 1 : -1)
          : wave === "triangle" ? 1 - 4 * Math.abs(ph - 0.5) : 2 * ph - 1;
    if (i < fade) v *= i / fade;
    if (i > n - fade) v *= (n - i) / fade;
    d[i] = v * 0.7;
  }
  return buf;
}
function toneListen() { previewBuffer(toneBuffer()); }
function toneAdd() {
  const buf = toneBuffer();
  const snd = { buffer: buf, bytes: wavBytes(buf), name: "tone.wav", type: "audio/wav" };
  if (placeSound(snd, t("toneName").replace("{hz}", Math.round(+$("toneFreq").value)))) { closeModal(); toast(t("added1")); renderAfterEdit(); }
}

// ── record (microphone) ─────────────────────────────────

const Recorder = (() => {
  let stream = null, rec = null, chunks = [], started = 0, timer = null, result = null;
  async function start() {
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false } }); }
    catch (e) { toast(t("noMic"), "warn"); return; }
    chunks = []; result = null;
    rec = new MediaRecorder(stream);
    rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
    rec.onstop = async () => {
      const blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
      const bytes = new Uint8Array(await blob.arrayBuffer());
      try {
        result = await soundFromBytes(bytes, "recording", blob.type);
        $("recState").textContent = t("recDone").replace("{len}", fmt(result.buffer.duration));
        $("recActions").classList.remove("hidden");
      } catch (e) { $("recState").textContent = t("couldNotOpen"); }
      release();
    };
    rec.start(200);
    started = Date.now();
    $("recBtn").classList.add("hidden"); $("recStop").classList.remove("hidden");
    timer = setInterval(() => { $("recState").textContent = "● " + fmt((Date.now() - started) / 1000); }, 100);
  }
  function stopRec() { if (rec && rec.state !== "inactive") rec.stop(); clearInterval(timer); $("recStop").classList.add("hidden"); $("recBtn").classList.remove("hidden"); }
  function release() { if (stream) stream.getTracks().forEach(tr => tr.stop()); stream = null; }
  function listen() { if (result) previewBuffer(result.buffer); }
  function add() {
    if (!result) return;
    if (placeSound(result, t("recordingName") + " " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }))) {
      result = null; closeModal(); toast(t("added1")); renderAfterEdit();
    }
  }
  function close() { try { if (rec && rec.state !== "inactive") rec.stop(); } catch (e) {} clearInterval(timer); release(); }
  return { start, stop: stopRec, listen, add, close };
})();

function openRecorder() {
  openModal(`<h2>🎙 ${t("record")}</h2>
    <p class="muted">${t("recNote")}</p>
    <div class="rec-state" id="recState" aria-live="polite">${t("recReady")}</div>
    <div class="tabs">
      <button class="btn btn--rec" id="recBtn" onclick="Recorder.start()">● ${t("recStart")}</button>
      <button class="btn hidden" id="recStop" onclick="Recorder.stop()">■ ${t("recStop")}</button>
    </div>
    <div class="tabs hidden" id="recActions">
      <button class="btn" onclick="Recorder.listen()">▶ ${t("listen")}</button>
      <button class="btn btn--accent" onclick="Recorder.add()">＋ ${t("addAsLayer")}</button>
    </div>
    <button class="btn btn--wide" onclick="closeModal()">✕ ${t("close")}</button>`);
}

// ── saving, exporting ───────────────────────────────────

function baseName() { return (LB.projectName || t("myMix")).replace(/[\\/:*?"<>|]+/g, "-").trim() || "LocalBeat"; }

async function exportWav(toLocalEdit) {
  if (!anySound()) { toast(t("nothingYet"), "warn"); return; }
  if (LB.playing) pause();
  $("busy").classList.remove("hidden");
  try {
    const buf = await renderMix($("exportNormalize") ? $("exportNormalize").checked : true);
    const bytes = wavBytes(buf, $("export24") && $("export24").checked ? 24 : 16);
    const name = baseName() + ".wav";
    const path = toLocalEdit ? await saveToSuite(bytes, name) : await saveFileAs(bytes, name, "WAV", "wav");
    if (path) {
      closeModal();
      toast(toLocalEdit ? t("sentToLocalEdit") : t("exported").replace("{name}", path.split(/[\\/]/).pop()));
      if (toLocalEdit) showInFolder(path);
    }
  } catch (e) { toast(t("exportFailed") + " " + (e && e.message ? e.message : ""), "warn"); }
  finally { $("busy").classList.add("hidden"); }
}

function openExport() {
  if (!anySound()) { toast(t("nothingYet"), "warn"); return; }
  openModal(`<h2>📤 ${t("export")}</h2>
    <p class="muted">${t("exportNote").replace("{len}", fmt(projectDuration()))}</p>
    <label class="check"><input type="checkbox" id="exportNormalize" checked/> ${t("normalizeMix")}</label>
    <label class="check"><input type="checkbox" id="export24"/> ${t("bits24")}</label>
    <div class="tabs">
      <button class="btn btn--accent" onclick="exportWav(false)">💾 ${t("saveWav")}</button>
      <button class="btn btn--accent" onclick="exportWav(true)">🎬 ${t("sendLocalEdit")}</button>
    </div>
    <p class="muted small">${t("sendLocalEditNote")}</p>
    <button class="btn btn--wide" onclick="closeModal()">✕ ${t("close")}</button>`);
}

async function saveProject() {
  if (!LB.layers.some(l => l.buffer)) { toast(t("nothingYet"), "warn"); return; }
  const path = await saveFileAs(projectBytes(), baseName() + ".localbeat", "LocalBeat", "localbeat");
  if (path) {
    LB.projectName = path.split(/[\\/]/).pop().replace(/\.localbeat$/i, "");
    LB.dirty = false; updateTitle(); toast(t("saved"));
  }
}

function openProject() {
  if (LB.dirty && anySound() && !confirm(t("loseChanges"))) return;
  const input = document.createElement("input");
  input.type = "file"; input.accept = ".localbeat";
  input.onchange = () => input.files[0] && openProjectFile(input.files[0]);
  input.click();
}
async function openProjectFile(f) {
  try {
    await loadProject(new Uint8Array(await f.arrayBuffer()));
    if (!LB.projectName) LB.projectName = f.name.replace(/\.localbeat$/i, "");
    LB.position = 0; updateTitle(); renderLayers(); toast(t("opened"));
  } catch (e) { toast(t("notProject"), "warn"); }
}

function newProject() {
  if (LB.dirty && anySound() && !confirm(t("loseChanges"))) return;
  stop(); LB.layers = []; LB.projectName = ""; newLayer(); newLayer(); LB.dirty = false;
  updateTitle(); renderLayers();
}

function updateTitle() {
  $("projectName").textContent = LB.projectName || t("myMix");
  document.title = "LocalBeat — " + (LB.projectName || t("myMix"));
}

// ── settings and help ───────────────────────────────────

function openSettings() {
  const lang = localStorage.getItem("localbeat_lang") || "auto";
  openModal(`<h2>⚙ ${t("settings")}</h2>
    <label class="field field--wide"><span>🌐 ${t("language")}</span>
      <select onchange="chooseLanguage(this.value)">
        <option value="auto" ${lang === "auto" ? "selected" : ""}>${t("automatic")}</option>
        ${Object.keys(LANGUAGES).map(c => `<option value="${c}" ${lang === c ? "selected" : ""}>${LANGUAGES[c]._name}</option>`).join("")}
      </select></label>
    <div class="field field--wide"><span>🔠 ${t("textSize")}</span>
      <div class="tabs">${["small", "medium", "large", "xl"].map(s => `<button class="btn btn--small" onclick="setScale('${s}')">${t("size_" + s)}</button>`).join("")}</div></div>
    <label class="check"><input type="checkbox" ${document.documentElement.getAttribute("data-contrast") === "high" ? "checked" : ""} onchange="setContrast(this.checked)"/> 🌑 ${t("highContrast")}</label>
    <label class="check"><input type="checkbox" ${isFull() ? "checked" : ""} onchange="setMode(this.checked ? 'full' : 'simple'); renderLayers()"/> 🎛 ${t("showNumbers")}</label>
    <p class="muted small">LocalBeat ${VERSION} · ${t("aboutLine")}</p>
    <button class="btn btn--wide" onclick="closeModal()">✓ ${t("done")}</button>`);
}

function openHelp() {
  const steps = [1, 2, 3, 4, 5, 6].map(n => `<li><b>${t("qs" + n + "t")}</b><br/>${t("qs" + n)}</li>`).join("");
  openModal(`<h2>❓ ${t("quickStart")}</h2>
    <p>${t("qsIntro")}</p>
    <ol class="qs">${steps}</ol>
    <p class="muted small">${t("qsKeys")}</p>
    <label class="check"><input type="checkbox" ${localStorage.getItem("localbeat_qs") !== "off" ? "checked" : ""}
      onchange="localStorage.setItem('localbeat_qs', this.checked ? 'on' : 'off')"/> ${t("qsShow")}</label>
    <button class="btn btn--wide btn--accent" onclick="closeModal()">✓ ${t("gotIt")}</button>`);
}

// 📖 the one-page picture guide (manuals/LocalBeat-how-to-use-XX.html), shown inside the app so it
// works without internet; Print, or open the same page online in the web browser.
const GUIDE_ONLINE = "https://the-artmedium.github.io/ImageStream/manuals/";
function openGuide() {
  const code = (LANGUAGES[currentLang] ? currentLang : "en").toUpperCase();
  const file = `LocalBeat-how-to-use-${code}.html`;
  openModal(`<div class="guide-bar">
      <button class="btn btn--accent" onclick="printGuide()">${t("howToPrint")}</button>
      <button class="btn" onclick="openLink(GUIDE_ONLINE + '${file}')">🌐 ${t("howToOnline")}</button>
      <button class="btn" onclick="closeModal()">${t("close")}</button></div>
    <iframe id="guideFrame" class="guide-frame" src="manuals/${file}" title="${t("howTo")}"></iframe>`);
  $("modalContent").style.maxWidth = "900px";
  const f = $("guideFrame");
  f.addEventListener("load", () => {
    try {
      const d = f.contentDocument;
      d.body.classList.add("shot");                       // hide the page's own print button
      d.body.style.zoom = Math.min(1, (f.clientWidth - 8) / 800);
    } catch (e) { /* shown as it is */ }
  });
}
function printGuide() {
  const f = $("guideFrame");
  try { f.contentDocument.body.style.zoom = 1; f.contentWindow.focus(); f.contentWindow.print(); }
  catch (e) { openLink(GUIDE_ONLINE + f.getAttribute("src").split("/").pop()); }
}

function setMode(mode) { document.documentElement.setAttribute("data-mode", mode); localStorage.setItem("localbeat_mode", mode); }
function setScale(scale) { document.documentElement.setAttribute("data-scale", scale); localStorage.setItem("localbeat_scale", scale); setTimeout(renderLayers, 50); }
function setContrast(on) { document.documentElement.setAttribute("data-contrast", on ? "high" : "normal"); localStorage.setItem("localbeat_contrast", on ? "high" : "normal"); renderLayers(); }

// ── start ───────────────────────────────────────────────

function wire() {
  $("btnPlay").onclick = () => { LB.playing ? pause() : play(); renderAfterEdit(false); };
  $("btnStop").onclick = () => { stop(); renderAfterEdit(false); };
  $("btnBack").onclick = () => { seek(playheadNow() - 5); renderAfterEdit(false); };
  $("btnFwd").onclick = () => { seek(playheadNow() + 5); renderAfterEdit(false); };
  $("btnAddLayer").onclick = () => { if (LB.layers.length < LB.MAX_LAYERS) { newLayer(); renderLayers(); } };
  const tl = $("timeline");
  const tlSeek = e => { const r = tl.getBoundingClientRect(); seek((e.clientX - r.left) / r.width * Math.max(projectDuration(), 1)); renderAfterEdit(false); };
  tl.addEventListener("pointerdown", e => { tlSeek(e); tl.setPointerCapture(e.pointerId); tl._down = true; });
  tl.addEventListener("pointermove", e => { if (tl._down) tlSeek(e); });
  tl.addEventListener("pointerup", () => { tl._down = false; });

  const box = $("layersContainer");
  box.addEventListener("pointerdown", waveDown);
  window.addEventListener("pointermove", waveMove);
  window.addEventListener("pointerup", waveUp);
  box.addEventListener("click", e => {
    const b = e.target.closest("[data-act]");
    if (b && b.type !== "checkbox") layerAction(b.dataset.act, b.dataset.id, b);
  });
  box.addEventListener("change", e => {
    const el = e.target;
    if (el.matches("input[type=checkbox][data-act]")) { layerAction(el.dataset.act, el.dataset.id, el); return; }
    const l = layerById(el.dataset.id);
    if (!l) return;
    if (el.classList.contains("layer__name")) { l.name = el.value; LB.dirty = true; return; }
    if (el.classList.contains("num")) {
      const k = el.dataset.key; let v = +el.value;
      if (!isFinite(v)) v = 0;
      if (k === "repeat") l.repeat = Math.max(1, Math.min(64, Math.round(v)));
      else if (k === "trimIn") l.trimIn = Math.max(0, Math.min(v, l.trimOut - 0.05));
      else if (k === "trimOut") l.trimOut = Math.min(l.buffer.duration, Math.max(v, l.trimIn + 0.05));
      else l[k] = Math.max(0, v);
      LB.dirty = true; syncNumbers(l); renderAfterEdit(false);
      const len = document.querySelector(`#layer-${l.id} .layer__len`); if (len) len.textContent = fmt(layerLength(l));
      const cb = document.querySelector(`#layer-${l.id} input[data-act=${k === "fadeIn" ? "fadein" : "fadeout"}]`);
      if ((k === "fadeIn" || k === "fadeOut") && cb) cb.checked = l[k] > 0;
    }
  });
  box.addEventListener("input", e => {
    const el = e.target;
    if (!el.classList.contains("vol__slider")) return;
    const l = layerById(el.dataset.id); if (!l) return;
    l.volume = +el.value / 100; LB.dirty = true;
    $("volnum-" + l.id).textContent = el.value + "%";
    drawWave(l);
    clearTimeout(el._t); el._t = setTimeout(refreshPlayback, 120);
  });

  // dropping files anywhere on the window
  document.addEventListener("dragover", e => { e.preventDefault(); document.body.classList.add("dropping"); });
  document.addEventListener("dragleave", e => { if (!e.relatedTarget) document.body.classList.remove("dropping"); });
  document.addEventListener("drop", e => { e.preventDefault(); document.body.classList.remove("dropping"); addFiles([...e.dataTransfer.files]); });

  document.addEventListener("keydown", e => {
    if (e.target.matches("input, select, textarea")) return;
    if (e.code === "Space") { e.preventDefault(); $("btnPlay").click(); }
    else if (e.key === "Home") { stop(); renderAfterEdit(false); }
    else if (e.key === "Escape") closeModal();
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") { e.preventDefault(); saveProject(); }
  });
  $("modalOverlay").addEventListener("click", e => { if (e.target === $("modalOverlay")) closeModal(); });
  window.addEventListener("resize", () => { LB.layers.forEach(drawWave); drawTimeline(); });
  window.addEventListener("beforeunload", e => { if (LB.dirty && anySound()) { e.preventDefault(); e.returnValue = ""; } });
}

function startApp() {
  setMode(localStorage.getItem("localbeat_mode") || "simple");
  document.documentElement.setAttribute("data-scale", localStorage.getItem("localbeat_scale") || "medium");
  document.documentElement.setAttribute("data-contrast", localStorage.getItem("localbeat_contrast") || "normal");
  initLanguage();
  wire();
  newLayer(); newLayer(); LB.dirty = false;
  updateTitle();
  renderLayers();
  requestAnimationFrame(tick);
  if (localStorage.getItem("localbeat_qs") !== "off") setTimeout(openHelp, 300);
}
document.addEventListener("DOMContentLoaded", startApp);
