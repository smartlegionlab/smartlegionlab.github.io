const V = 13;
const H = 24;
const STEPS = 16;
const ROWS = 13;
const TRUNC = 16;
const GEN_LEN = 32;
const STEPS_PER_EPOCH = 24;
const CLIP = 5.0;
const MU = 0.9;
const ACC_STOP = 0.96;
const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

function sigmoid(x) { return 1 / (1 + Math.exp(-x)); }
function noteFreq(i) { return 261.63 * Math.pow(2, i / 12); }
function zeros(n) { return new Array(n).fill(0); }
function z(r, c) { return Array.from({ length: r }, () => new Array(c).fill(0)); }
function randMat(r, c, s) { return Array.from({ length: r }, () => Array.from({ length: c }, () => (Math.random() * 2 - 1) * s)); }
function softmax(logits) {
  let m = -Infinity;
  for (const v of logits) if (v > m) m = v;
  const ex = logits.map(v => Math.exp(v - m));
  const s = ex.reduce((a, b) => a + b, 0);
  return ex.map(v => v / s);
}
function argmax(arr) {
  let b = 0;
  for (let i = 1; i < arr.length; i++) if (arr[i] > arr[b]) b = i;
  return b;
}
function oneHot(t) {
  const x = new Array(V).fill(0);
  x[t] = 1;
  return x;
}
function nameToken(t) { return t < 12 ? NOTE_NAMES[t] : '_'; }

let logBox = null;
let logBody = null;
let logLines = [];
function setToggleBtn(txt) {
  const tb = document.getElementById('logToggleBtn');
  if (tb) tb.textContent = txt;
}
function toggleLog() {
  if (!logBody) return;
  if (logBody.style.display === 'none') {
    logBody.style.display = 'block';
    if (logBox) logBox.style.maxHeight = '320px';
    setToggleBtn('\u2212');
  } else {
    logBody.style.display = 'none';
    if (logBox) logBox.style.maxHeight = '34px';
    setToggleBtn('+');
  }
}
function copyLogs() {
  const txt = logLines.join('\n');
  const cb = document.getElementById('logCopyBtn');
  function done() { if (cb) { cb.textContent = '\u2713'; setTimeout(() => { cb.textContent = 'Copy'; }, 900); } }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(done, done);
  } else {
    window.prompt('Copy logs:', txt);
    done();
  }
  showToast('Logs copied to clipboard', true);
}
function log(msg) {
  try {
    if (!logBox) {
      logBox = document.createElement('div');
      logBox.id = 'logBox';
      logBox.style.cssText = 'position:fixed;left:10px;bottom:10px;width:430px;max-height:320px;overflow:hidden;background:rgba(13,17,23,0.96);border:1px solid rgba(13,110,253,0.4);border-radius:8px;font-family:monospace;font-size:11px;color:#7ab3ff;z-index:80;display:flex;flex-direction:column;';
      const head = document.createElement('div');
      head.style.cssText = 'display:flex;justify-content:flex-end;gap:4px;padding:4px 8px;border-bottom:1px solid rgba(13,110,253,0.3);background:rgba(13,17,23,0.8);';
      const right = document.createElement('div');
      right.style.cssText = 'display:flex;gap:4px;';
      const tb = document.createElement('button');
      tb.id = 'logToggleBtn'; tb.textContent = '\u2212'; tb.title = 'Collapse / expand';
      tb.style.cssText = 'background:rgba(13,110,253,0.2);color:#7ab3ff;border:1px solid #0d6efd;border-radius:5px;padding:2px 10px;font-size:12px;cursor:pointer;';
      tb.addEventListener('click', toggleLog);
      const cb = document.createElement('button');
      cb.id = 'logCopyBtn'; cb.textContent = 'Copy'; cb.title = 'Copy logs';
      cb.style.cssText = 'background:rgba(13,110,253,0.2);color:#7ab3ff;border:1px solid #0d6efd;border-radius:5px;padding:2px 10px;font-size:11px;cursor:pointer;';
      cb.addEventListener('click', copyLogs);
      right.appendChild(tb); right.appendChild(cb);
      head.appendChild(right);
      logBox.appendChild(head);
      logBody = document.createElement('div');
      logBody.style.cssText = 'overflow:auto;max-height:285px;padding:6px;';
      logBox.appendChild(logBody);
      document.body.appendChild(logBox);
    }
    const line = document.createElement('div');
    line.textContent = new Date().toISOString().substr(11, 8) + ' ' + msg;
    logBody.appendChild(line);
    logLines.push(line.textContent);
    if (logLines.length > 500) logLines = logLines.slice(-500);
    while (logBody.childNodes.length > 100) logBody.removeChild(logBody.firstChild);
    if (logBody.style.display !== 'none') logBody.scrollTop = logBody.scrollHeight;
  } catch (e) { }
}

let Wz, Uz, bz;
let Wr, Ur, br;
let Wh, Uh, bh;
let Why, by;
let vWz, vUz, vbz, vWr, vUr, vbr, vWh, vUh, vbh, vWhy, vby;
let lr = 0.03;
let vis = { x: oneHot(12), h: zeros(H), probs: softmax(zeros(V)) };
function initParams() {
  const sc = 1 / Math.sqrt(H);
  const sv = 1 / Math.sqrt(V);
  Wz = randMat(H, V, sv); Uz = randMat(H, H, sc); bz = zeros(H);
  Wr = randMat(H, V, sv); Ur = randMat(H, H, sc); br = zeros(H);
  Wh = randMat(H, V, sv); Uh = randMat(H, H, sc); bh = zeros(H);
  Why = randMat(V, H, sc); by = zeros(V);
  vWz = z(H, V); vUz = z(H, H); vbz = zeros(H);
  vWr = z(H, V); vUr = z(H, H); vbr = zeros(H);
  vWh = z(H, V); vUh = z(H, H); vbh = zeros(H);
  vWhy = z(V, H); vby = zeros(V);
}
initParams();

function gruStep(x, hPrev) {
  const z = new Array(H), r = new Array(H), g = new Array(H);
  for (let i = 0; i < H; i++) {
    let sz = bz[i], sr = br[i];
    for (let j = 0; j < V; j++) { sz += Wz[i][j] * x[j]; sr += Wr[i][j] * x[j]; }
    for (let j = 0; j < H; j++) { sz += Uz[i][j] * hPrev[j]; sr += Ur[i][j] * hPrev[j]; }
    z[i] = sigmoid(sz);
    r[i] = sigmoid(sr);
  }
  for (let i = 0; i < H; i++) {
    let sg = bh[i];
    for (let j = 0; j < V; j++) sg += Wh[i][j] * x[j];
    for (let j = 0; j < H; j++) sg += Uh[i][j] * (r[j] * hPrev[j]);
    g[i] = Math.tanh(sg);
  }
  const h = new Array(H);
  for (let i = 0; i < H; i++) h[i] = (1 - z[i]) * hPrev[i] + z[i] * g[i];
  const logits = new Array(V);
  for (let k = 0; k < V; k++) {
    let s = by[k];
    for (let j = 0; j < H; j++) s += Why[k][j] * h[j];
    logits[k] = s;
  }
  return { h: h, logits: logits, probs: softmax(logits) };
}
function updMat(p, v, g) {
  const r = p.length;
  for (let i = 0; i < r; i++) {
    const pi = p[i], vi = v[i], gi = g[i];
    const c = pi.length;
    for (let j = 0; j < c; j++) {
      let gr = gi[j];
      if (gr > CLIP) gr = CLIP; else if (gr < -CLIP) gr = -CLIP;
      vi[j] = MU * vi[j] + lr * gr;
      pi[j] -= vi[j];
    }
  }
}
function updVec(p, v, g) {
  const n = p.length;
  for (let i = 0; i < n; i++) {
    let gr = g[i];
    if (gr > CLIP) gr = CLIP; else if (gr < -CLIP) gr = -CLIP;
    v[i] = MU * v[i] + lr * gr;
    p[i] -= v[i];
  }
}
function gruTrain(xs, tg) {
  const T = xs.length;
  const h0 = zeros(H);
  const xsOne = xs.map(oneHot);
  const zs = [], rs = [], gs = [], hs = [], prs = [];
  let hp = h0;
  for (let t = 0; t < T; t++) {
    const x = xsOne[t];
    const z = new Array(H), r = new Array(H), g = new Array(H);
    for (let i = 0; i < H; i++) {
      let sz = bz[i], sr = br[i];
      for (let j = 0; j < V; j++) { sz += Wz[i][j] * x[j]; sr += Wr[i][j] * x[j]; }
      for (let j = 0; j < H; j++) { sz += Uz[i][j] * hp[j]; sr += Ur[i][j] * hp[j]; }
      z[i] = sigmoid(sz);
      r[i] = sigmoid(sr);
    }
    zs.push(z); rs.push(r);
    for (let i = 0; i < H; i++) {
      let sg = bh[i];
      for (let j = 0; j < V; j++) sg += Wh[i][j] * x[j];
      for (let j = 0; j < H; j++) sg += Uh[i][j] * (r[j] * hp[j]);
      g[i] = Math.tanh(sg);
    }
    gs.push(g);
    const h = new Array(H);
    for (let i = 0; i < H; i++) h[i] = (1 - z[i]) * hp[i] + z[i] * g[i];
    hs.push(h);
    const logits = new Array(V);
    for (let k = 0; k < V; k++) {
      let s = by[k];
      for (let j = 0; j < H; j++) s += Why[k][j] * h[j];
      logits[k] = s;
    }
    prs.push(softmax(logits));
    hp = h;
  }
  const dWz = z(H, V), dUz = z(H, H), dbz = zeros(H);
  const dWr = z(H, V), dUr = z(H, H), dbr = zeros(H);
  const dWh = z(H, V), dUh = z(H, H), dbh = zeros(H);
  const dWhy = z(V, H), dby = zeros(V);
  let loss = 0;
  let dhNext = zeros(H);
  for (let t = T - 1; t >= 0; t--) {
    const dy = prs[t].slice();
    dy[tg[t]] -= 1;
    loss -= Math.log(Math.max(prs[t][tg[t]], 1e-9));
    for (let k = 0; k < V; k++) {
      dby[k] += dy[k];
      for (let j = 0; j < H; j++) dWhy[k][j] += dy[k] * hs[t][j];
    }
    const dh = new Array(H);
    for (let j = 0; j < H; j++) {
      let s = 0;
      for (let k = 0; k < V; k++) s += Why[k][j] * dy[k];
      dh[j] = s + dhNext[j];
    }
    const z = zs[t], r = rs[t], g = gs[t];
    const hprev = t > 0 ? hs[t - 1] : h0;
    const x = xsOne[t];
    const dz = new Array(H), dgpre = new Array(H);
    for (let i = 0; i < H; i++) {
      dz[i] = dh[i] * (g[i] - hprev[i]);
      dgpre[i] = dh[i] * z[i] * (1 - g[i] * g[i]);
    }
    const dr = new Array(H).fill(0);
    for (let j = 0; j < H; j++) {
      let dm = 0;
      for (let i = 0; i < H; i++) dm += Uh[i][j] * dgpre[i];
      dr[j] = dm * hprev[j];
    }
    const dzpre = new Array(H), drpre = new Array(H);
    for (let i = 0; i < H; i++) {
      dzpre[i] = dz[i] * z[i] * (1 - z[i]);
      drpre[i] = dr[i] * r[i] * (1 - r[i]);
    }
    for (let i = 0; i < H; i++) {
      dbz[i] += dzpre[i];
      dbr[i] += drpre[i];
      dbh[i] += dgpre[i];
      for (let j = 0; j < V; j++) {
        dWz[i][j] += dzpre[i] * x[j];
        dWr[i][j] += drpre[i] * x[j];
        dWh[i][j] += dgpre[i] * x[j];
      }
      for (let j = 0; j < H; j++) {
        dUz[i][j] += dzpre[i] * hprev[j];
        dUr[i][j] += drpre[i] * hprev[j];
        dUh[i][j] += dgpre[i] * (r[j] * hprev[j]);
      }
    }
    const dhp = new Array(H);
    for (let i = 0; i < H; i++) {
      let cand = 0, zz = 0, rr = 0;
      for (let j = 0; j < H; j++) {
        cand += Uh[j][i] * dgpre[j];
        zz += Uz[j][i] * dzpre[j];
        rr += Ur[j][i] * drpre[j];
      }
      dhp[i] = (1 - z[i]) * dh[i] + r[i] * cand + zz + rr;
    }
    dhNext = dhp;
  }
  updMat(Wz, vWz, dWz); updMat(Uz, vUz, dUz); updVec(bz, vbz, dbz);
  updMat(Wr, vWr, dWr); updMat(Ur, vUr, dUr); updVec(br, vbr, dbr);
  updMat(Wh, vWh, dWh); updMat(Uh, vUh, dUh); updVec(bh, vbh, dbh);
  updMat(Why, vWhy, dWhy); updVec(by, vby, dby);
  return { loss: loss / T, h: hs[T - 1], probs: prs[T - 1], x: oneHot(xs[T - 1]) };
}

const pattern = Array.from({ length: ROWS }, () => new Array(STEPS).fill(false));
const prCells = Array.from({ length: ROWS }, () => new Array(STEPS).fill(null));
let patternDirty = true;
let trainSeq = [], seqLen = 0;
let genSeq = [];
let genSteps = [];
let currentTag = '';
let playRow = -1, playCol = -1;

function patternToSequence() {
  const s = [];
  for (let c = 0; c < STEPS; c++) {
    if (pattern[12][c]) { s.push(12); continue; }
    const notes = [];
    for (let r = 0; r < 12; r++) if (pattern[r][c]) notes.push(r);
    if (notes.length) s.push(...notes); else s.push(12);
  }
  return s;
}
function buildTrainSeq() {
  const p = patternToSequence();
  const pat = p.length ? p : [12];
  const need = Math.max(96, TRUNC + 2);
  const reps = Math.ceil(need / pat.length);
  const out = [];
  for (let i = 0; i < reps; i++) out.push(...pat);
  trainSeq = out;
  seqLen = out.length;
}
function sampleWindow() {
  const maxStart = seqLen - TRUNC - 1;
  const start = Math.floor(Math.random() * (maxStart + 1));
  return { xs: trainSeq.slice(start, start + TRUNC), tg: trainSeq.slice(start + 1, start + TRUNC + 1) };
}

const PRESETS = {
  punk: [[9], [9], [], [9], [7], [7], [], [7], [5], [5], [], [5], [4], [4], [4], []],
  arp: [[9], [0], [4], [9], [0], [4], [9], [0], [4], [9], [4], [0], [4], [9], [4], [0]],
  penta: [[0], [2], [4], [7], [9], [7], [4], [2], [0], [2], [4], [2], [9], [7], [4], [2]]
};
const PRESET_NAMES = { punk: 'Cyberpunk Bass', arp: 'Classical Arpeggio', penta: 'Pentatonic' };
function paintPreset(name) {
  const ids = { punk: 'presetPunk', arp: 'presetArp', penta: 'presetPenta' };
  for (const key in ids) {
    const b = document.getElementById(ids[key]);
    if (!b) continue;
    const on = key === name;
    b.style.background = on ? '#0d6efd' : 'transparent';
    b.style.color = on ? '#fff' : '#7ab3ff';
    b.style.borderColor = '#0d6efd';
    b.style.boxShadow = on ? '0 0 10px rgba(13,110,253,0.6)' : 'none';
  }
}
function clearGenerated() {
  if (isPlaying) stopPlay();
  genSeq = [];
  genSteps = [];
  previewSteps = [];
  playMode = 'gen';
  playRow = -1; playCol = -1;
  document.getElementById('genStats').textContent = 'Sequence: -';
  document.getElementById('nowPlaying').textContent = '-';
  renderGrid();
}
function markDrawn() {
  if (currentTag) {
    currentTag = '';
    paintPreset('');
  }
  document.getElementById('presetStatus').textContent = 'Pattern: custom (drawn)';
}
function setPreset(name, quiet) {
  const list = PRESETS[name];
  if (!list) return;
  clearGenerated();
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < STEPS; c++) pattern[r][c] = false;
  for (let c = 0; c < STEPS; c++) for (const n of list[c]) if (n >= 0 && n < 12) pattern[n][c] = true;
  patternDirty = true;
  currentTag = name;
  paintPreset(name);
  document.getElementById('presetStatus').textContent = 'Preset: ' + PRESET_NAMES[name];
  renderGrid();
  if (!quiet) {
    log('preset loaded: ' + name);
    showToast('Preset: ' + name, true);
  }
}
function clearPattern() {
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < STEPS; c++) pattern[r][c] = false;
  patternDirty = true;
  currentTag = '';
  paintPreset('');
  document.getElementById('presetStatus').textContent = 'Pattern: empty';
  clearGenerated();
  log('pattern cleared');
  showToast('Pattern cleared - draw your own', true);
}
function renderGrid() {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < STEPS; c++) {
      const el = prCells[r][c];
      let cls = 'pr-cell' + (r === 12 ? ' rest' : '');
      if (pattern[r][c]) cls += ' on';
      el.className = cls;
    }
  }
  for (let i = 0; i < genSeq.length; i++) {
    const tok = genSeq[i];
    if (tok >= 0 && tok < ROWS) prCells[tok][i % STEPS].classList.add('dot');
  }
  if (playRow >= 0 && playCol >= 0) prCells[playRow][playCol].classList.add('play');
}

const prGrid = document.getElementById('prGrid');
prGrid.style.gridTemplateColumns = '34px repeat(16, 1fr)';
const spacer = document.createElement('div');
spacer.className = 'pr-step';
prGrid.appendChild(spacer);
for (let c = 0; c < STEPS; c++) {
  const d = document.createElement('div');
  d.className = 'pr-step';
  d.textContent = c;
  prGrid.appendChild(d);
}
for (let r = 0; r < ROWS; r++) {
  const lbl = document.createElement('div');
  lbl.className = 'pr-lbl' + (r === 12 ? ' rest' : '');
  lbl.textContent = r < 12 ? NOTE_NAMES[r] : 'rest';
  prGrid.appendChild(lbl);
  for (let c = 0; c < STEPS; c++) {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'pr-cell' + (r === 12 ? ' rest' : '');
    el.addEventListener('click', (e) => {
      e.preventDefault();
      if (!pattern[r][c]) {
        pattern[r][c] = true;
        patternDirty = true;
        markDrawn();
        if (r < 12) playBlip(noteFreq(r));
      }
      renderGrid();
    });
    el.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      if (pattern[r][c]) {
        pattern[r][c] = false;
        patternDirty = true;
        markDrawn();
        renderGrid();
      }
    });
    prCells[r][c] = el;
    prGrid.appendChild(el);
  }
}

let isTraining = false;
let fastRemaining = 0;
let targetEpochs = 1500;
let epoch = 0;
let bestLoss = Infinity;
let smoothedLoss = null;
let accCache = 0;
let epochTick = 0;
let accTick = 0;
let lossHistory = [];
let accHistory = [];
let anim = 0;
let last = null;

function fmtSmoothed() { return smoothedLoss === null ? '-' : smoothedLoss.toFixed(4); }
function updateTrainBtn() {
  document.getElementById('trainBtn').textContent = isTraining ? 'Pause Training' : 'Train Network';
}
function trainOneEpoch() {
  let total = 0;
  for (let k = 0; k < STEPS_PER_EPOCH; k++) {
    const w = sampleWindow();
    const r = gruTrain(w.xs, w.tg);
    total += r.loss;
    last = r;
  }
  epoch++;
  const avg = total / STEPS_PER_EPOCH;
  smoothedLoss = smoothedLoss === null ? avg : smoothedLoss + (avg - smoothedLoss) * 0.3;
  if (avg < bestLoss) bestLoss = avg;
  epochTick++;
  if (epochTick % 2 === 0) {
    lossHistory.push(smoothedLoss);
    accHistory.push(accCache);
    if (lossHistory.length > 160) { lossHistory.shift(); accHistory.shift(); }
  }
  if (last) vis = { x: last.x, h: last.h, probs: last.probs };
}
function computeAcc() {
  if (seqLen < 2) return 0;
  let ok = 0, n = 0;
  let h = zeros(H);
  const runs = Math.min(seqLen - 1, 128);
  for (let t = 0; t < runs; t++) {
    const st = gruStep(oneHot(trainSeq[t]), h);
    h = st.h;
    if (argmax(st.probs) === trainSeq[t + 1]) ok++;
    n++;
    if (t % 24 === 23) h = zeros(H);
  }
  return n ? ok / n : 0;
}
function toggleTrain() {
  if (isTraining) {
    isTraining = false;
    fastRemaining = 0;
    updateTrainBtn();
    log('training paused at epoch ' + epoch);
    return;
  }
  if (patternDirty || epoch === 0 || epoch >= targetEpochs) {
    epoch = 0;
    bestLoss = Infinity;
    smoothedLoss = null;
    lossHistory = [];
    accHistory = [];
    accCache = 0;
    epochTick = 0;
    buildTrainSeq();
    patternDirty = false;
  }
  targetEpochs = Math.max(10, parseInt(document.getElementById('epochsInput').value, 10) || 1500);
  isTraining = true;
  fastRemaining = 0;
  updateTrainBtn();
  log('train start epochs=' + targetEpochs + ' lr=' + lr + ' h=' + H + ' trunc=' + TRUNC + ' seq=' + seqLen);
  showToast('Training started', true);
}
function trainEpochs(n) {
  isTraining = false;
  fastRemaining = n;
  updateTrainBtn();
  if (patternDirty) {
    epoch = 0;
    bestLoss = Infinity;
    smoothedLoss = null;
    lossHistory = [];
    accHistory = [];
    accCache = 0;
    epochTick = 0;
    buildTrainSeq();
    patternDirty = false;
  }
  log('fastLearn start epochs=' + n + ' lr=' + lr);
  showToast('Fast Learn - ' + n + ' epochs', true);
}
function resetNetwork() {
  isTraining = false;
  fastRemaining = 0;
  initParams();
  epoch = 0;
  bestLoss = Infinity;
  smoothedLoss = null;
  lossHistory = [];
  accHistory = [];
  accCache = 0;
  epochTick = 0;
  buildTrainSeq();
  updateTrainBtn();
  updateStats();
  log('network reset - weights randomized');
  showToast('Network reset - draw a pattern and train', true);
}
function updateStats() {
  const el = document.getElementById('trainStats');
  el.textContent = 'Epoch: ' + epoch + ' | Loss: ' + fmtSmoothed() + ' | Note Acc: ' + Math.round(accCache * 100) + '%';
  const bar = document.getElementById('trainBar');
  const pct = targetEpochs ? Math.min(100, Math.round(epoch / targetEpochs * 100)) : 0;
  bar.style.width = pct + '%';
  document.getElementById('lossStats').textContent =
    'Current: ' + fmtSmoothed() + ' | Best: ' + (bestLoss === Infinity ? '-' : bestLoss.toFixed(4));
}

const netCanvas = document.getElementById('netCanvas');
const nCtx = netCanvas.getContext('2d');
const lossCanvas = document.getElementById('lossCanvas');
const lCtx = lossCanvas.getContext('2d');
const CW = netCanvas.width, CH = netCanvas.height;

function rgba(r, g, b, a) { return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')'; }
function drawSynapse(a, b, w, pos, neg, maxW, wMax) {
  nCtx.beginPath();
  nCtx.moveTo(a.x, a.y);
  nCtx.lineTo(b.x, b.y);
  nCtx.strokeStyle = w >= 0 ? pos : neg;
  nCtx.lineWidth = Math.max(0.4, Math.min(maxW, Math.abs(w) * (maxW / wMax)));
  nCtx.stroke();
}
function drawOrb(x, y, v, baseR, phase, col, label, darkText) {
  const a = Math.max(0, Math.min(1, v));
  const pulse = 1 + 0.08 * Math.sin(anim * 4 + phase);
  const rad = Math.max(2, baseR * (0.6 + 0.8 * a) * pulse);
  const halo = rad * 2.6;
  let gr = nCtx.createRadialGradient(x, y, rad * 0.2, x, y, halo);
  gr.addColorStop(0, rgba(col[0], col[1], col[2], 0.38 * a));
  gr.addColorStop(0.6, rgba(col[0], col[1], col[2], 0.1 * a));
  gr.addColorStop(1, rgba(col[0], col[1], col[2], 0));
  nCtx.fillStyle = gr;
  nCtx.beginPath();
  nCtx.arc(x, y, halo, 0, Math.PI * 2);
  nCtx.fill();
  gr = nCtx.createRadialGradient(x - rad * 0.35, y - rad * 0.4, rad * 0.1, x, y, rad);
  gr.addColorStop(0, 'rgba(255,255,255,0.95)');
  gr.addColorStop(0.4, rgba(Math.min(255, col[0] + 80), Math.min(255, col[1] + 80), Math.min(255, col[2] + 80), 0.95));
  gr.addColorStop(1, rgba(col[0], col[1], col[2], 0.65));
  nCtx.fillStyle = gr;
  nCtx.beginPath();
  nCtx.arc(x, y, rad, 0, Math.PI * 2);
  nCtx.fill();
  nCtx.beginPath();
  nCtx.arc(x, y, rad * 1.15, 0, Math.PI * 2);
  nCtx.strokeStyle = rgba(col[0], col[1], col[2], 0.3 + 0.5 * a);
  nCtx.lineWidth = 1 + 1.2 * a;
  nCtx.stroke();
  if (label) {
    nCtx.fillStyle = darkText ? '#0a0a0a' : '#fff';
    nCtx.font = 'bold 11px monospace';
    nCtx.textAlign = 'center';
    nCtx.textBaseline = 'middle';
    nCtx.fillText(label, x, y + 1);
  }
}
function drawNetwork() {
  nCtx.clearRect(0, 0, CW, CH);
  const padT = 26, padB = 30;
  const inX = 62, hidX = 250, outX = 430;
  const spanY = CH - padT - padB;
  const inY = (i) => padT + i * (spanY / (V - 1));
  const hidY = (i) => padT + i * (spanY / (H - 1));
  const outY = (i) => padT + i * (spanY / (V - 1));
  let wMax = 0.001;
  for (const row of Wh) for (const val of row) { const aw = Math.abs(val); if (aw > wMax) wMax = aw; }
  for (const row of Uh) for (const val of row) { const aw = Math.abs(val); if (aw > wMax) wMax = aw; }
  for (const row of Why) for (const val of row) { const aw = Math.abs(val); if (aw > wMax) wMax = aw; }
  for (let i = 0; i < H; i++) for (let c = 0; c < V; c++)
    drawSynapse({ x: inX, y: inY(c) }, { x: hidX, y: hidY(i) }, Wh[i][c], 'rgba(0,210,255,0.14)', 'rgba(255,82,82,0.14)', 1.8, wMax);
  for (let k = 0; k < V; k++) for (let i = 0; i < H; i++)
    drawSynapse({ x: hidX, y: hidY(i) }, { x: outX, y: outY(k) }, Why[k][i], 'rgba(0,230,118,0.3)', 'rgba(255,82,82,0.28)', 2, wMax);
  for (let i = 0; i < H; i++) {
    const wv = Uh[i][i];
    nCtx.beginPath();
    nCtx.arc(hidX, hidY(i), 9, Math.PI * 1.15, Math.PI * 1.85);
    nCtx.strokeStyle = wv >= 0 ? 'rgba(0,210,255,0.5)' : 'rgba(255,82,82,0.5)';
    nCtx.lineWidth = Math.max(0.5, Math.min(2.2, Math.abs(wv) * (2.2 / wMax)));
    nCtx.stroke();
  }
  for (let c = 0; c < V; c++) {
    const on = vis.x[c] > 0.5;
    const col = on ? [0, 210, 255] : (c === 12 ? [90, 60, 40] : [32, 42, 60]);
    drawOrb(inX, inY(c), on ? 1 : 0.12, 7, c * 0.5, col, null, false);
  }
  for (let i = 0; i < H; i++) drawOrb(hidX, hidY(i), (vis.h[i] + 1) / 2, 4, i * 0.5, [0, 160, 255], null, false);
  const win = argmax(vis.probs);
  for (let k = 0; k < V; k++) {
    const v = vis.probs[k];
    const isWin = k === win;
    const col = isWin ? [0, 230, 118] : (v > 0.1 ? [0, 210, 255] : [60, 80, 100]);
    drawOrb(outX, outY(k), v, 15, k, col, nameToken(k), col[0] < 140 ? true : false);
    if (isWin) {
      const wr = 18 + 2 * Math.sin(anim * 5);
      nCtx.beginPath();
      nCtx.arc(outX, outY(k), wr, 0, Math.PI * 2);
      nCtx.strokeStyle = rgba(0, 230, 118, 0.6 + 0.3 * Math.sin(anim * 5));
      nCtx.lineWidth = 2;
      nCtx.stroke();
    }
  }
  nCtx.fillStyle = '#6e7681';
  nCtx.font = '10px monospace';
  nCtx.textAlign = 'center';
  nCtx.fillText('input note', inX, CH - 12);
  nCtx.fillText('GRU gates', hidX, CH - 12);
  nCtx.fillText('next note', outX, CH - 12);
}
function drawLossGraph() {
  const W = lossCanvas.width, Hgt = lossCanvas.height;
  const data = lossHistory, ac = accHistory;
  lCtx.clearRect(0, 0, W, Hgt);
  lCtx.strokeStyle = '#242424';
  lCtx.lineWidth = 1;
  for (let i = 1; i < 4; i++) {
    const y = Math.round(Hgt * i / 4);
    lCtx.beginPath();
    lCtx.moveTo(0, y);
    lCtx.lineTo(W, y);
    lCtx.stroke();
  }
  if (data.length === 0) {
    lCtx.fillStyle = '#8a8a8a';
    lCtx.font = '12px sans-serif';
    lCtx.textAlign = 'center';
    lCtx.textBaseline = 'middle';
    lCtx.fillText('Train to draw the curves', W / 2, Hgt / 2);
    return;
  }
  let lo = Math.min(...data), hi = Math.max(...data), range = hi - lo;
  if (range < 1e-6) { lo = Math.max(0, lo - 0.05); hi += 0.05; range = hi - lo; }
  range = Math.max(range, 1e-6);
  const padL = 8, padR = 8, padT = 22, padB = 24;
  const innerW = W - padL - padR, innerH = Hgt - padT - padB;
  const xFor = i => padL + (data.length === 1 ? innerW : innerW * i / (data.length - 1));
  const yFor = l => padT + (1 - (l - lo) / range) * innerH;
  lCtx.fillStyle = '#9a9a9a';
  lCtx.font = '10px sans-serif';
  lCtx.textAlign = 'left';
  lCtx.textBaseline = 'top';
  lCtx.fillText(hi.toFixed(3), padL, 4);
  lCtx.textBaseline = 'bottom';
  lCtx.fillText(lo.toFixed(3), padL, Hgt - 4);
  lCtx.beginPath();
  lCtx.strokeStyle = '#00e676';
  lCtx.lineWidth = 2;
  data.forEach((loss, idx) => {
    const x = xFor(idx), y = yFor(loss);
    idx === 0 ? lCtx.moveTo(x, y) : lCtx.lineTo(x, y);
  });
  lCtx.stroke();
  if (ac.length > 1) {
    lCtx.setLineDash([5, 4]);
    lCtx.beginPath();
    lCtx.strokeStyle = 'rgba(0,210,255,0.9)';
    lCtx.lineWidth = 1.6;
    ac.forEach((a, idx) => {
      const x = xFor(idx), y = padT + innerH * (1 - a);
      idx === 0 ? lCtx.moveTo(x, y) : lCtx.lineTo(x, y);
    });
    lCtx.stroke();
    lCtx.setLineDash([]);
  }
  lCtx.textAlign = 'left';
  lCtx.textBaseline = 'bottom';
  lCtx.font = '10px sans-serif';
  lCtx.fillStyle = '#00e676';
  lCtx.fillText('loss', padL, Hgt - 6);
  lCtx.fillStyle = 'rgba(0,210,255,0.9)';
  lCtx.fillText('acc', padL + 36, Hgt - 6);
  const lastAcc = ac.length ? ac[ac.length - 1] : accCache;
  lCtx.fillStyle = 'rgba(0,210,255,0.9)';
  lCtx.textAlign = 'right';
  lCtx.fillText(Math.round(lastAcc * 100) + '%', W - 4, Hgt - 6);
  lCtx.fillStyle = '#9a9a9a';
  lCtx.fillText('epoch ' + epoch, W - 4, Hgt - 18);
}

function sampleTemp(logits, temp) {
  const t = Math.max(temp, 0.01);
  const m = logits.reduce((a, b) => Math.max(a, b), -Infinity);
  const ex = logits.map(v => Math.exp((v - m) / t));
  const s = ex.reduce((a, b) => a + b, 0);
  let r = Math.random(), acc = 0;
  for (let i = 0; i < V; i++) {
    acc += ex[i] / s;
    if (r <= acc) return i;
  }
  return V - 1;
}
function generateMelody() {
  if (isPlaying) stopPlay();
  ensureAudio();
  if (patternDirty || seqLen < 1) buildTrainSeq();
  const temp = parseFloat(document.getElementById('tempSlider').value);
  let cur = trainSeq[Math.floor(Math.random() * trainSeq.length)];
  let h = zeros(H);
  genSeq = [];
  for (let k = 0; k < GEN_LEN; k++) {
    const st = gruStep(oneHot(cur), h);
    h = st.h;
    cur = sampleTemp(st.logits, temp);
    genSeq.push(cur);
  }
  genSteps = genSeq.map((tok, i) => ({ col: i % STEPS, tok: tok }));
  const lastSt = gruStep(oneHot(cur), h);
  vis = { x: oneHot(cur), h: lastSt.h, probs: lastSt.probs };
  document.getElementById('genStats').textContent = 'Sequence: ' + genSeq.map(nameToken).join(' ');
  playIndex = 0;
  renderGrid();
  log('generate temp=' + temp + ' length=' + GEN_LEN);
  log('seq: ' + genSeq.map(nameToken).join(' '));
  showToast('Melody generated - ' + GEN_LEN + ' notes', true);
}

let audioCtx = null, master = null;
let isPlaying = false, playTimer = null, playIndex = 0;
let playMode = 'gen';
let previewSteps = [];
let playH = zeros(H);
const playBtn = document.getElementById('playBtn');
const previewBtn = document.getElementById('previewBtn');
function ensureAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = new AC();
    master = audioCtx.createGain();
    master.gain.value = 0.3;
    master.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
}
function playNote(freq, dur) {
  if (!audioCtx) return;
  const t0 = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const sub = audioCtx.createOscillator();
  const lp = audioCtx.createBiquadFilter();
  const g = audioCtx.createGain();
  const sg = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.value = freq;
  sub.type = 'square';
  sub.frequency.value = freq / 2;
  sg.gain.value = 0.16;
  lp.type = 'lowpass';
  lp.frequency.value = 2000;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(0.9, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.28, t0 + 0.16);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  g.connect(master);
  lp.connect(g);
  osc.connect(lp);
  sub.connect(sg);
  sg.connect(lp);
  osc.start(t0);
  sub.start(t0);
  osc.stop(t0 + dur + 0.05);
  sub.stop(t0 + dur + 0.05);
}
function playBlip(freq) {
  ensureAudio();
  if (!audioCtx) return;
  const t0 = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const lp = audioCtx.createBiquadFilter();
  const g = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.value = freq;
  lp.type = 'lowpass';
  lp.frequency.value = 1800;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(0.5, t0 + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.12);
  osc.connect(lp);
  lp.connect(g);
  g.connect(master);
  osc.start(t0);
  osc.stop(t0 + 0.15);
}
function setPlayBtnText() {
  playBtn.textContent = playMode === 'gen' && isPlaying ? 'Stop' : 'Play';
  previewBtn.textContent = playMode === 'preview' && isPlaying ? 'Stop' : 'Preview';
}
function patternPlaySteps() {
  const steps = [];
  for (let c = 0; c < STEPS; c++) {
    if (pattern[12][c]) { steps.push({ col: c, tok: 12 }); continue; }
    const notes = [];
    for (let r = 0; r < 12; r++) if (pattern[r][c]) notes.push(r);
    if (notes.length) for (const n of notes) steps.push({ col: c, tok: n });
    else steps.push({ col: c, tok: 12 });
  }
  if (!steps.length) return [{ col: 0, tok: 12 }];
  const reps = Math.max(1, Math.ceil(64 / steps.length));
  const out = [];
  for (let i = 0; i < reps; i++) out.push(...steps);
  return out;
}
function startPlay() {
  stopPlay();
  ensureAudio();
  if (!genSteps.length) generateMelody();
  if (!genSteps.length) return;
  playMode = 'gen';
  isPlaying = true;
  playIndex = 0;
  playH = zeros(H);
  setPlayBtnText();
  log('play start bpm=' + document.getElementById('bpmSlider').value);
  playTick();
}
function togglePreview() {
  if (isPlaying && playMode === 'preview') { stopPlay(); return; }
  ensureAudio();
  playMode = 'preview';
  previewSteps = patternPlaySteps();
  isPlaying = true;
  playIndex = 0;
  playH = zeros(H);
  setPlayBtnText();
  log('preview pattern start bpm=' + document.getElementById('bpmSlider').value + ' seq=' + previewSteps.length);
  playTick();
}
function stopPlay() {
  isPlaying = false;
  if (playTimer) { clearTimeout(playTimer); playTimer = null; }
  playRow = -1; playCol = -1;
  renderGrid();
  document.getElementById('nowPlaying').textContent = '-';
  setPlayBtnText();
  log('play stop');
}
function togglePlay() {
  if (isPlaying) stopPlay(); else startPlay();
}
function playTick() {
  if (!isPlaying) return;
  const bpm = Math.max(30, parseFloat(document.getElementById('bpmSlider').value) || 120);
  const stepSec = 60 / bpm / 4;
  let tok, idx, seqLenNow;
  const steps = playMode === 'preview' ? previewSteps : genSteps;
  if (!steps.length) { stopPlay(); return; }
  seqLenNow = steps.length;
  idx = playIndex % seqLenNow;
  const stp = steps[idx];
  tok = stp.tok;
  playCol = stp.col;
  playRow = tok < ROWS ? tok : 12;
  renderGrid();
  document.getElementById('nowPlaying').textContent = (idx + 1) + '/' + seqLenNow + '  ' + nameToken(tok);
  if (tok < 12) playNote(noteFreq(tok), stepSec * 0.95);
  const st = gruStep(oneHot(tok), playH);
  playH = st.h;
  vis = { x: oneHot(tok), h: st.h, probs: st.probs };
  if (idx % 8 === 0) {
    log('play[' + idx + '] ' + nameToken(tok) + '  pred next: ' + nameToken(argmax(st.probs)));
  }
  playIndex++;
  playTimer = setTimeout(playTick, stepSec * 1000);
}

let toastTimer = 0;
function showToast(msg, ok) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.style.borderColor = ok === false ? '#ff5252' : '#00e676';
  t.style.background = ok === false ? '#321f1f' : '#1f3227';
  t.style.color = ok === false ? '#ff5252' : '#00e676';
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
}
function copyStatsText() {
  const lines = [];
  lines.push('[init] voc=' + V + ' hidden=' + H + ' trunc=' + TRUNC + ' gen=' + GEN_LEN + ' lr=' + lr);
  lines.push('[train] epoch=' + epoch + ' loss=' + fmtSmoothed() + ' best=' + (bestLoss === Infinity ? '-' : bestLoss.toFixed(4)) + ' acc=' + Math.round(accCache * 100) + '%');
  lines.push('[ctrl] temperature=' + tempSlider.value + ' bpm=' + bpmSlider.value);
  lines.push('[seq] ' + (genSeq.length ? genSeq.map(nameToken).join(' ') : '-'));
  lines.push('Epoch: ' + epoch + ' | Loss: ' + fmtSmoothed() + ' | Note Acc: ' + Math.round(accCache * 100) + '%');
  return lines.join('\n');
}
function copyStats() {
  const txt = copyStatsText();
  const btn = document.getElementById('copyStatsBtn');
  function done() { if (btn) { btn.textContent = '\u2713'; setTimeout(() => { btn.textContent = 'Copy Stats'; }, 900); } }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(done, done);
  } else {
    window.prompt('Copy stats:', txt);
    done();
  }
  log('stats copied to clipboard');
  showToast('Stats copied to clipboard', true);
}
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(el) {
  el.closest('.modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}
document.querySelectorAll('.modal-overlay').forEach(o =>
  o.addEventListener('click', e => {
    if (e.target === o) { o.classList.remove('open'); document.body.style.overflow = ''; }
  }));
window.addEventListener('keydown', e => {
  if (e.key === 'Escape')
    document.querySelectorAll('.modal-overlay.open').forEach(o => {
      o.classList.remove('open');
      document.body.style.overflow = '';
    });
});

const tempSlider = document.getElementById('tempSlider');
const tempVal = document.getElementById('tempVal');
const bpmSlider = document.getElementById('bpmSlider');
const bpmVal = document.getElementById('bpmVal');
const lrSlider = document.getElementById('lrSlider');
const lrVal = document.getElementById('lrVal');
tempSlider.addEventListener('input', () => { tempVal.textContent = parseFloat(tempSlider.value).toFixed(2); });
bpmSlider.addEventListener('input', () => { bpmVal.textContent = bpmSlider.value; });
lrSlider.addEventListener('input', () => { lr = parseFloat(lrSlider.value); lrVal.textContent = lr.toFixed(3); });

function loop() {
  anim = performance.now() / 1000;
  if (isTraining) {
    const rem = targetEpochs - epoch;
    if (rem > 0) trainOneEpoch();
    if (epoch >= targetEpochs) {
      isTraining = false;
      fastRemaining = 0;
      updateTrainBtn();
      accCache = computeAcc();
      log('train done epochs=' + epoch + ' loss=' + fmtSmoothed() + ' acc=' + Math.round(accCache * 100) + '%');
      showToast('Training complete', true);
    }
  }
  if (fastRemaining > 0) {
    const c = Math.min(6, fastRemaining);
    for (let e = 0; e < c; e++) trainOneEpoch();
    fastRemaining -= c;
    if (fastRemaining <= 0) {
      isTraining = false;
      updateTrainBtn();
      accCache = computeAcc();
      log('fastLearn done epochs=' + epoch + ' loss=' + fmtSmoothed() + ' acc=' + Math.round(accCache * 100) + '%');
      showToast('Fast Learn done - ' + Math.round(accCache * 100) + '% note acc', true);
    }
  }
  accTick++;
  if ((isTraining || fastRemaining > 0) && accTick % 12 === 0) {
    accCache = computeAcc();
    if (accTick % 36 === 0) log('e=' + epoch + ' loss=' + fmtSmoothed() + ' acc=' + Math.round(accCache * 100) + '%');
  }
  if ((isTraining || fastRemaining > 0) && accCache >= ACC_STOP) {
    isTraining = false;
    fastRemaining = 0;
    updateTrainBtn();
    log('auto-stop acc=' + Math.round(accCache * 100) + '% loss=' + fmtSmoothed());
    showToast('Pattern learned - training frozen', true);
  }
  drawNetwork();
  drawLossGraph();
  updateStats();
  requestAnimationFrame(loop);
}

setPreset('arp', true);
buildTrainSeq();
patternDirty = false;
renderGrid();
updateStats();
const initSt = gruStep(oneHot(12), zeros(H));
vis = { x: oneHot(12), h: initSt.h, probs: initSt.probs };
log('init voc=13 hidden=' + H + ' trunc=' + TRUNC + ' gen=' + GEN_LEN + ' lr=' + lr);
loop();