/* PC Value Model - static MVP
   Edit the component DB below as benchmark data improves. All scores are relative; the selected baseline controls normalization. */

const CPU_DB = {
  "i3-14100F": {
    label: "Intel Core i3-14100F", aliases: ["14100f", "i3 14100f", "i3-14100f"],
    st: 3777, mt: 15429, cores: 4, threads: 8, l3: 12, cacheMult: 1.00, igpu: null
  },
  "5500X3D": {
    label: "AMD Ryzen 5 5500X3D", aliases: ["5500x3d", "ryzen 5 5500x3d"],
    st: 2938, mt: 20348, cores: 6, threads: 12, l3: 96, cacheMult: 1.15, igpu: null
  },
  "5950X": {
    label: "AMD Ryzen 9 5950X", aliases: ["5950x", "ryzen 9 5950x"],
    st: 3476, mt: 45280, cores: 16, threads: 32, l3: 64, cacheMult: 1.05, igpu: null
  },
  "5600G": {
    label: "AMD Ryzen 5 5600G", aliases: ["5600g", "ryzen 5 5600g"],
    st: 3200, mt: 19800, cores: 6, threads: 12, l3: 16, cacheMult: 1.00, igpu: "Vega 7"
  },
  "8600G": {
    label: "AMD Ryzen 5 8600G", aliases: ["8600g", "ryzen 5 8600g"],
    st: 3900, mt: 25500, cores: 6, threads: 12, l3: 16, cacheMult: 1.00, igpu: "Radeon 760M"
  },
  "i7-1360P": {
    label: "Intel Core i7-1360P", aliases: ["1360p", "i7 1360p", "i7-1360p"],
    st: 3700, mt: 19800, cores: 12, threads: 16, l3: 18, cacheMult: 1.00, igpu: "Iris Xe 96EU"
  },
  "Custom CPU": {
    label: "Custom CPU placeholder", aliases: [],
    st: 3000, mt: 15000, cores: 6, threads: 12, l3: 32, cacheMult: 1.00, igpu: null
  }
};

const GPU_DB = {
  "none": { label: "No discrete GPU", aliases: ["none", "no gpu", "igpu"], raster: null, rt: null, compute: null, vram: 0, type: "none" },
  "Arc B580": { label: "Intel Arc B580 12GB", aliases: ["arc b580", "b580"], raster: 1.000, rt: 0.90, compute: 0.75, vram: 12, type: "dgpu" },
  "RX 9060 XT 16GB": { label: "AMD Radeon RX 9060 XT 16GB", aliases: ["rx 9060 xt", "9060 xt", "9060xt"], raster: 1.382, rt: 1.10, compute: 1.20, vram: 16, type: "dgpu" },
  "RX 9600 XT 16GB": { label: "AMD Radeon RX 9600 XT / 9060-class 16GB", aliases: ["rx 9600 xt", "9600 xt", "9600xt"], raster: 1.382, rt: 1.10, compute: 1.20, vram: 16, type: "dgpu" },
  "RTX 4060 Ti 8GB": { label: "NVIDIA GeForce RTX 4060 Ti 8GB", aliases: ["rtx 4060 ti", "4060 ti", "4060ti"], raster: 1.10, rt: 1.40, compute: 1.55, vram: 8, type: "dgpu" },
  "RTX 5060 Ti 16GB": { label: "NVIDIA GeForce RTX 5060 Ti 16GB", aliases: ["rtx 5060 ti", "5060 ti", "5060ti"], raster: 1.45, rt: 1.80, compute: 1.95, vram: 16, type: "dgpu" },
  "Custom GPU": { label: "Custom discrete GPU placeholder", aliases: [], raster: 1.0, rt: 1.0, compute: 1.0, vram: 8, type: "dgpu" }
};

const IGPU_DB = {
  "Vega 7": { label: "Radeon Vega 7 iGPU", raster: 0.20, rt: 0.01, compute: 0.12, vram: 0, type: "igpu" },
  "Radeon 760M": { label: "Radeon 760M iGPU", raster: 0.35, rt: 0.04, compute: 0.24, vram: 0, type: "igpu" },
  "Radeon 780M": { label: "Radeon 780M iGPU", raster: 0.45, rt: 0.06, compute: 0.32, vram: 0, type: "igpu" },
  "Iris Xe 96EU": { label: "Intel Iris Xe 96EU iGPU", raster: 0.25, rt: 0.01, compute: 0.18, vram: 0, type: "igpu" },
  "UHD 770": { label: "Intel UHD 770 iGPU", raster: 0.12, rt: 0.01, compute: 0.08, vram: 0, type: "igpu" }
};

const WORKLOADS = {
  gaming: {
    label: "Gaming", defaultWeight: 0.50,
    c: 0.25, g: 0.65, r: 0.03, v: 0.05, d: 0.02, s: 0.05,
    p: 0.40, k: 0.50, h: 0.00,
    gpuRaster: 0.85, gpuRT: 0.15, gpuCompute: 0.00,
    ramReq: 24, ramGamma: 1.7, ramBwExp: 0.06, ramLatExp: 0.04,
    vramReq: 12, vramGamma: 1.8,
    ioReqGB: 1000, ioGamma: 0.6, ioSpeedExp: 0.05
  },
  compile: {
    label: "Compile/productivity", defaultWeight: 1 / 6,
    c: 0.82, g: 0.00, r: 0.10, v: 0.00, d: 0.08, s: 0.05,
    p: 0.80, k: 0.05, h: 0.05,
    gpuRaster: 0, gpuRT: 0, gpuCompute: 0,
    ramReq: 32, ramGamma: 1.6, ramBwExp: 0.05, ramLatExp: 0.04,
    vramReq: 0, vramGamma: 1,
    ioReqGB: 1000, ioGamma: 0.8, ioSpeedExp: 0.08
  },
  render: {
    label: "Render/encode", defaultWeight: 1 / 6,
    c: 0.75, g: 0.10, r: 0.05, v: 0.05, d: 0.05, s: 0.08,
    p: 0.95, k: 0.00, h: 0.00,
    gpuRaster: 0.10, gpuRT: 0.10, gpuCompute: 0.80,
    ramReq: 32, ramGamma: 1.4, ramBwExp: 0.04, ramLatExp: 0.02,
    vramReq: 8, vramGamma: 1.2,
    ioReqGB: 1000, ioGamma: 0.6, ioSpeedExp: 0.05
  },
  vm: {
    label: "VM/multitask", defaultWeight: 1 / 6,
    c: 0.45, g: 0.05, r: 0.35, v: 0.00, d: 0.15, s: 0.05,
    p: 0.70, k: 0.05, h: 0.35,
    gpuRaster: 0.25, gpuRT: 0.00, gpuCompute: 0.75,
    ramReq: 64, ramGamma: 1.8, ramBwExp: 0.04, ramLatExp: 0.02,
    vramReq: 0, vramGamma: 1,
    ioReqGB: 2000, ioGamma: 0.9, ioSpeedExp: 0.08
  }
};

const PROFILES = {
  neutral: { gaming: 0.50, compile: 1 / 6, render: 1 / 6, vm: 1 / 6 },
  gaming: { gaming: 0.80, compile: 0.07, render: 0.07, vm: 0.06 },
  workstation: { gaming: 0.20, compile: 0.27, render: 0.27, vm: 0.26 },
  "balanced-all": { gaming: 0.25, compile: 0.25, render: 0.25, vm: 0.25 }
};

function uid() {
  return (globalThis.crypto && crypto.randomUUID) ? crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

const SAMPLE_BUILDS = [
  {
    id: uid(), name: "A: i3-14100F + Arc B580", price: 974.82,
    cpu: "i3-14100F", gpu: "Arc B580", ramGB: 32, ramMT: 3200, ramCL: 16, channels: 2,
    ssdGB: 1000, ssdMBs: 5000, sustain: 1.00, platformLimit: 1.00, powerLimit: 1.00,
    notes: "Revised B760 DDR4 build. Baseline sample."
  },
  {
    id: uid(), name: "B: 5500X3D + RX 9060 XT", price: 1092.32,
    cpu: "5500X3D", gpu: "RX 9060 XT 16GB", ramGB: 32, ramMT: 3200, ramCL: 16, channels: 2,
    ssdGB: 1000, ssdMBs: 5000, sustain: 1.00, platformLimit: 1.00, powerLimit: 1.00,
    notes: "Gaming-value sample."
  },
  {
    id: uid(), name: "C: current 5950X workstation", price: 1546.31,
    cpu: "5950X", gpu: "RX 9060 XT 16GB", ramGB: 64, ramMT: 3600, ramCL: 18, channels: 2,
    ssdGB: 2000, ssdMBs: 7000, sustain: 1.00, platformLimit: 1.00, powerLimit: 1.00,
    notes: "Adjusted current-build comparison: one Klevv SSD, 64GB RAM, mobo added at £100."
  }
];

let state = {
  builds: structuredClone(SAMPLE_BUILDS),
  editingId: SAMPLE_BUILDS[0].id,
  baselineId: SAMPLE_BUILDS[0].id,
  weights: { ...PROFILES.neutral }
};

const el = (id) => document.getElementById(id);
const fmt = (n, d = 1) => Number.isFinite(n) ? n.toFixed(d) : "—";
const clamp = (n, lo, hi) => Math.min(Math.max(n, lo), hi);

function normalizeWeights(weights) {
  const total = Object.values(weights).reduce((a, b) => a + Number(b || 0), 0) || 1;
  return Object.fromEntries(Object.entries(weights).map(([k, v]) => [k, Number(v || 0) / total]));
}

function getCPU(build) { return CPU_DB[build.cpu] || CPU_DB["Custom CPU"]; }
function getGPU(build) {
  const cpu = getCPU(build);
  const selected = GPU_DB[build.gpu] || GPU_DB.none;
  if (selected.type === "dgpu") return { ...selected, source: "dGPU", sourceLabel: selected.label };
  if (cpu.igpu && IGPU_DB[cpu.igpu]) return { ...IGPU_DB[cpu.igpu], source: "iGPU", sourceLabel: IGPU_DB[cpu.igpu].label };
  return { label: "No usable graphics", raster: 0.01, rt: 0.01, compute: 0.01, vram: 0, type: "none", source: "none", sourceLabel: "No usable graphics" };
}
function ramLatencyNs(build) { return (Number(build.ramCL) * 2000) / Math.max(Number(build.ramMT), 1); }
function capFactor(amount, req, gamma) {
  if (!req || req <= 0) return 1;
  if (amount >= req) return 1;
  return Math.pow(Math.max(amount, 0) / req, gamma);
}
function safeRatio(a, b, floor = 0.0001) {
  return Math.max(a, floor) / Math.max(b, floor);
}

function cpuWorkloadRatio(build, base, w) {
  const c = getCPU(build), b = getCPU(base);
  const S = safeRatio(c.st, b.st);
  const M = safeRatio(c.mt, b.mt);
  const H = Math.sqrt(safeRatio(c.cores, b.cores) * safeRatio(c.threads, b.threads));
  const K = safeRatio(c.cacheMult, b.cacheMult);
  const amdahl = 1 / (((1 - w.p) / S) + (w.p / M));
  return amdahl * Math.pow(K, w.k) * Math.pow(H, w.h);
}

function gpuWorkloadRatio(build, base, w) {
  const g = getGPU(build), gb = getGPU(base);
  let raster = safeRatio(g.raster, gb.raster);
  let rt = safeRatio(g.rt, gb.rt);
  let compute = safeRatio(g.compute, gb.compute);

  // iGPUs depend heavily on system RAM bandwidth and channel configuration.
  if (g.type === "igpu") {
    const bw = safeRatio(build.ramMT * build.channels, base.ramMT * base.channels);
    raster *= Math.pow(bw, 0.35);
    compute *= Math.pow(bw, 0.25);
  }
  return Math.pow(raster, w.gpuRaster) * Math.pow(rt, w.gpuRT) * Math.pow(compute, w.gpuCompute);
}

function ramWorkloadRatio(build, base, w) {
  const capI = capFactor(build.ramGB, w.ramReq, w.ramGamma);
  const capB = capFactor(base.ramGB, w.ramReq, w.ramGamma);
  const bwRatio = safeRatio(build.ramMT * build.channels, base.ramMT * base.channels);
  const latRatio = safeRatio(ramLatencyNs(base), ramLatencyNs(build));
  return safeRatio(capI, capB) * Math.pow(bwRatio, w.ramBwExp) * Math.pow(latRatio, w.ramLatExp);
}

function vramWorkloadRatio(build, base, w) {
  const g = getGPU(build), gb = getGPU(base);
  const capI = capFactor(g.vram, w.vramReq, w.vramGamma);
  const capB = capFactor(gb.vram, w.vramReq, w.vramGamma);
  return safeRatio(capI, capB);
}

function ioWorkloadRatio(build, base, w) {
  const capI = capFactor(build.ssdGB, w.ioReqGB, w.ioGamma);
  const capB = capFactor(base.ssdGB, w.ioReqGB, w.ioGamma);
  const speedRatio = safeRatio(build.ssdMBs, base.ssdMBs);
  return safeRatio(capI, capB) * Math.pow(speedRatio, w.ioSpeedExp);
}

function sustainRatio(build, base) {
  return safeRatio(Number(build.sustain || 1), Number(base.sustain || 1));
}

function limitRatio(build, base) {
  const l = Number(build.platformLimit || 1) * Number(build.powerLimit || 1);
  const lb = Number(base.platformLimit || 1) * Number(base.powerLimit || 1);
  return safeRatio(l, lb);
}

function workloadScore(build, base, workloadKey) {
  const w = WORKLOADS[workloadKey];
  const cpu = cpuWorkloadRatio(build, base, w);
  const gpu = gpuWorkloadRatio(build, base, w);
  const ram = ramWorkloadRatio(build, base, w);
  const vram = vramWorkloadRatio(build, base, w);
  const io = ioWorkloadRatio(build, base, w);
  const sustain = sustainRatio(build, base);
  const limit = limitRatio(build, base);
  const score = Math.pow(cpu, w.c) * Math.pow(gpu, w.g) * Math.pow(ram, w.r) * Math.pow(vram, w.v) * Math.pow(io, w.d) * Math.pow(sustain, w.s) * limit;
  return { score, parts: { cpu, gpu, ram, vram, io, sustain, limit } };
}

function totalScore(build, base, weights) {
  const nw = normalizeWeights(weights);
  let total = 1;
  const workloads = {};
  for (const key of Object.keys(WORKLOADS)) {
    const res = workloadScore(build, base, key);
    workloads[key] = res;
    total *= Math.pow(res.score, nw[key] || 0);
  }
  return { total, workloads, weights: nw };
}

function warningsFor(build) {
  const out = [];
  const cpu = getCPU(build), gpu = getGPU(build);
  if (gpu.type === "none") out.push({ type: "bad", text: "No usable graphics" });
  if ((GPU_DB[build.gpu] || GPU_DB.none).type !== "dgpu" && gpu.type === "igpu") out.push({ type: "warn", text: "Using CPU iGPU fallback" });
  if (build.ramGB < 16) out.push({ type: "bad", text: "RAM below modern baseline" });
  if (build.ramGB < 32) out.push({ type: "warn", text: "Weak for workstation/multitask" });
  if (build.channels < 2) out.push({ type: "bad", text: "Single-channel RAM" });
  if (gpu.type === "igpu" && build.channels < 2) out.push({ type: "bad", text: "iGPU starved by memory" });
  if (build.ssdGB < 500) out.push({ type: "warn", text: "Small active SSD" });
  if (build.platformLimit < 1) out.push({ type: "warn", text: "Platform constraint" });
  if (build.powerLimit < 1) out.push({ type: "warn", text: "Power/thermal constraint" });
  if (!cpu.igpu && (GPU_DB[build.gpu] || GPU_DB.none).type !== "dgpu") out.push({ type: "bad", text: "CPU has no iGPU" });
  return out;
}

function populateSelects() {
  const cpuSel = el("cpu"), gpuSel = el("gpu");
  cpuSel.innerHTML = Object.entries(CPU_DB).map(([id, c]) => `<option value="${id}">${c.label}</option>`).join("");
  gpuSel.innerHTML = Object.entries(GPU_DB).map(([id, g]) => `<option value="${id}">${g.label}</option>`).join("");
}

function renderWeights() {
  const wrap = el("weightControls");
  wrap.innerHTML = "";
  const normalized = normalizeWeights(state.weights);
  for (const [key, w] of Object.entries(WORKLOADS)) {
    const row = document.createElement("div");
    row.className = "weight-row";
    row.innerHTML = `
      <label>${w.label}</label>
      <input type="range" min="0" max="100" step="1" value="${Math.round((state.weights[key] || 0) * 100)}" data-weight="${key}">
      <input type="number" min="0" max="100" step="1" value="${Math.round(normalized[key] * 100)}" data-weight-number="${key}">
    `;
    wrap.appendChild(row);
  }
  wrap.querySelectorAll("[data-weight]").forEach(inp => inp.addEventListener("input", (e) => {
    state.weights[e.target.dataset.weight] = Number(e.target.value) / 100;
    renderWeights(); renderAll();
  }));
  wrap.querySelectorAll("[data-weight-number]").forEach(inp => inp.addEventListener("change", (e) => {
    state.weights[e.target.dataset.weightNumber] = Number(e.target.value) / 100;
    renderWeights(); renderAll();
  }));
}

function loadBuildToForm(id) {
  const b = state.builds.find(x => x.id === id) || state.builds[0];
  if (!b) return;
  state.editingId = b.id;
  for (const key of ["name", "price", "cpu", "gpu", "ramGB", "ramMT", "ramCL", "channels", "ssdGB", "ssdMBs", "sustain", "platformLimit", "powerLimit", "notes"]) {
    el(key).value = b[key] ?? "";
  }
}

function formToBuild() {
  return {
    id: state.editingId || uid(),
    name: el("name").value.trim() || "Untitled build",
    price: Number(el("price").value),
    cpu: el("cpu").value,
    gpu: el("gpu").value,
    ramGB: Number(el("ramGB").value),
    ramMT: Number(el("ramMT").value),
    ramCL: Number(el("ramCL").value),
    channels: Number(el("channels").value),
    ssdGB: Number(el("ssdGB").value),
    ssdMBs: Number(el("ssdMBs").value),
    sustain: Number(el("sustain").value),
    platformLimit: Number(el("platformLimit").value),
    powerLimit: Number(el("powerLimit").value),
    notes: el("notes").value.trim()
  };
}

function renderBuildCards() {
  const wrap = el("buildCards");
  wrap.innerHTML = "";
  for (const b of state.builds) {
    const cpu = getCPU(b), gpu = getGPU(b);
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-head">
        <div>
          <strong>${escapeHtml(b.name)}</strong>
          <small>${cpu.label} · ${gpu.sourceLabel} · ${b.ramGB}GB DDR @ ${b.ramMT} CL${b.ramCL} · £${fmt(b.price, 2)}</small>
        </div>
      </div>
      <div class="card-actions">
        <button class="secondary" data-edit="${b.id}">Edit</button>
        <button class="secondary" data-clone="${b.id}">Clone</button>
        <button class="danger" data-delete="${b.id}">Delete</button>
      </div>
    `;
    wrap.appendChild(card);
  }
  wrap.querySelectorAll("[data-edit]").forEach(btn => btn.addEventListener("click", () => loadBuildToForm(btn.dataset.edit)));
  wrap.querySelectorAll("[data-clone]").forEach(btn => btn.addEventListener("click", () => {
    const source = state.builds.find(b => b.id === btn.dataset.clone);
    const copy = { ...structuredClone(source), id: uid(), name: `${source.name} copy` };
    state.builds.push(copy); state.editingId = copy.id; loadBuildToForm(copy.id); renderAll();
  }));
  wrap.querySelectorAll("[data-delete]").forEach(btn => btn.addEventListener("click", () => {
    if (state.builds.length <= 1) return alert("Keep at least one build.");
    state.builds = state.builds.filter(b => b.id !== btn.dataset.delete);
    if (state.baselineId === btn.dataset.delete) state.baselineId = state.builds[0].id;
    if (state.editingId === btn.dataset.delete) state.editingId = state.builds[0].id;
    loadBuildToForm(state.editingId); renderAll();
  }));
}

function renderBaselineSelect() {
  const sel = el("baseline");
  sel.innerHTML = state.builds.map(b => `<option value="${b.id}">${escapeHtml(b.name)}</option>`).join("");
  sel.value = state.baselineId;
}

function renderResults() {
  const base = state.builds.find(b => b.id === state.baselineId) || state.builds[0];
  const tbody = el("resultsTable").querySelector("tbody");
  const rows = [];
  let maxValue = 1;

  for (const b of state.builds) {
    const res = totalScore(b, base, state.weights);
    const priceIndex = safeRatio(b.price, base.price);
    const value = safeRatio(res.total, priceIndex);
    maxValue = Math.max(maxValue, value);
    rows.push({ b, res, priceIndex, value });
  }
  rows.sort((a, b) => b.value - a.value);

  tbody.innerHTML = rows.map(({ b, res, priceIndex, value }) => {
    const gpu = getGPU(b);
    const warns = warningsFor(b);
    return `<tr>
      <td><strong>${escapeHtml(b.name)}</strong><br><span class="muted small">${escapeHtml(b.notes || "")}</span></td>
      <td class="num">${fmt(res.workloads.gaming.score * 100)}</td>
      <td class="num">${fmt(res.workloads.compile.score * 100)}</td>
      <td class="num">${fmt(res.workloads.render.score * 100)}</td>
      <td class="num">${fmt(res.workloads.vm.score * 100)}</td>
      <td class="num"><strong>${fmt(res.total * 100)}</strong></td>
      <td class="num">${fmt(priceIndex * 100)}<br><span class="muted small">£${fmt(b.price, 2)}</span></td>
      <td class="num"><strong>${fmt(value * 100)}</strong></td>
      <td>${escapeHtml(gpu.sourceLabel)}<br><span class="muted small">${gpu.source}</span></td>
      <td>${warns.length ? warns.map(w => `<span class="badge ${w.type}">${escapeHtml(w.text)}</span>`).join("") : `<span class="badge good">No major warnings</span>`}</td>
    </tr>`;
  }).join("");

  const bars = el("bars");
  bars.innerHTML = rows.map(({ b, value }) => {
    const width = clamp((value / maxValue) * 100, 2, 100);
    return `<div class="bar-row"><strong>${escapeHtml(b.name)}</strong><div class="bar-track"><div class="bar-fill" style="width:${width}%"></div></div><span class="num">${fmt(value * 100)}</span></div>`;
  }).join("");
}

function renderDbTable() {
  const table = el("dbTable");
  const cpuRows = Object.entries(CPU_DB).map(([id, c]) => `<tr><td>CPU</td><td>${id}</td><td>${c.label}</td><td class="num">ST ${c.st}</td><td class="num">MT ${c.mt}</td><td>${c.cores}C/${c.threads}T · L3 ${c.l3}MB · K ${c.cacheMult}</td></tr>`).join("");
  const gpuRows = Object.entries(GPU_DB).map(([id, g]) => `<tr><td>GPU</td><td>${id}</td><td>${g.label}</td><td class="num">Raster ${g.raster ?? "—"}</td><td class="num">Compute ${g.compute ?? "—"}</td><td>VRAM ${g.vram}GB · ${g.type}</td></tr>`).join("");
  table.innerHTML = `<thead><tr><th>Type</th><th>ID</th><th>Name</th><th>Primary</th><th>Secondary</th><th>Notes</th></tr></thead><tbody>${cpuRows}${gpuRows}</tbody>`;
}

function renderAll() {
  renderBaselineSelect();
  renderBuildCards();
  renderResults();
  renderDbTable();
  persist();
}

function escapeHtml(s) {
  return String(s).replace(/[&<>'"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[c]));
}

function persist() {
  localStorage.setItem("pcValueModelState", JSON.stringify({ ...state, builds: state.builds }));
}
function restore() {
  try {
    const raw = localStorage.getItem("pcValueModelState");
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved?.builds?.length) state = saved;
  } catch { /* ignore */ }
}

function matchFromDb(text, db) {
  const lower = text.toLowerCase();
  for (const [id, item] of Object.entries(db)) {
    const tokens = [id, item.label, ...(item.aliases || [])].map(x => String(x).toLowerCase());
    if (tokens.some(t => t && lower.includes(t))) return id;
  }
  return null;
}
function lastPrice(text) {
  const matches = [...text.matchAll(/[£$€]\s?([0-9]+(?:,[0-9]{3})*(?:\.[0-9]{1,2})?)/g)];
  if (!matches.length) return null;
  return Number(matches[matches.length - 1][1].replace(/,/g, ""));
}
function parsePaste(text) {
  const draft = {
    id: uid(), name: "Imported build", price: 0, cpu: "Custom CPU", gpu: "none",
    ramGB: 32, ramMT: 3200, ramCL: 16, channels: 2, ssdGB: 1000, ssdMBs: 5000,
    sustain: 1, platformLimit: 1, powerLimit: 1, notes: "Imported from pasted text. Review fields manually."
  };
  const totalMatch = text.match(/total\s*:?\s*[£$€]\s?([0-9]+(?:,[0-9]{3})*(?:\.[0-9]{1,2})?)/i);
  if (totalMatch) draft.price = Number(totalMatch[1].replace(/,/g, ""));
  else {
    const prices = [...text.matchAll(/[£$€]\s?([0-9]+(?:,[0-9]{3})*(?:\.[0-9]{1,2})?)/g)].map(m => Number(m[1].replace(/,/g, "")));
    draft.price = prices.reduce((a, b) => a + b, 0);
  }
  const cpu = matchFromDb(text, CPU_DB); if (cpu) draft.cpu = cpu;
  const gpu = matchFromDb(text, GPU_DB); if (gpu) draft.gpu = gpu;

  const ramMatch = text.match(/(\d+)\s*GB[^\n]*(DDR\d)?[^\n]*(\d{4,5})?[^\n]*(?:CL\s?(\d{1,2}))?/i);
  if (ramMatch) {
    draft.ramGB = Number(ramMatch[1]) || draft.ramGB;
    draft.ramMT = Number(ramMatch[3]) || draft.ramMT;
    draft.ramCL = Number(ramMatch[4]) || draft.ramCL;
  }
  const ssdMatches = [...text.matchAll(/(\d+(?:\.\d+)?)\s*(TB|GB)[^\n]*(?:SSD|NVME|M\.2|KLEVV|LEXAR|SAMSUNG|WD|CRUCIAL)/ig)];
  if (ssdMatches.length) {
    const first = ssdMatches[0];
    draft.ssdGB = Math.round(Number(first[1]) * (first[2].toUpperCase() === "TB" ? 1000 : 1));
  }
  return draft;
}

function download(filename, text) {
  const blob = new Blob([text], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

function init() {
  restore();
  populateSelects();
  renderWeights();
  loadBuildToForm(state.editingId || state.builds[0]?.id);
  renderAll();

  document.querySelectorAll("[data-profile]").forEach(btn => btn.addEventListener("click", () => {
    state.weights = { ...PROFILES[btn.dataset.profile] };
    renderWeights(); renderAll();
  }));
  el("baseline").addEventListener("change", e => { state.baselineId = e.target.value; renderAll(); });
  el("saveBuild").addEventListener("click", (e) => {
    e.preventDefault();
    const build = formToBuild();
    const idx = state.builds.findIndex(b => b.id === build.id);
    if (idx >= 0) state.builds[idx] = build; else state.builds.push(build);
    state.editingId = build.id;
    if (!state.baselineId) state.baselineId = build.id;
    renderAll();
  });
  el("newBuild").addEventListener("click", (e) => {
    e.preventDefault();
    state.editingId = uid();
    el("name").value = "New build";
    el("price").value = 1000;
    el("cpu").value = "Custom CPU";
    el("gpu").value = "none";
    el("ramGB").value = 32;
    el("ramMT").value = 3200;
    el("ramCL").value = 16;
    el("channels").value = 2;
    el("ssdGB").value = 1000;
    el("ssdMBs").value = 5000;
    el("sustain").value = 1;
    el("platformLimit").value = 1;
    el("powerLimit").value = 1;
    el("notes").value = "";
  });
  el("resetSamples").addEventListener("click", (e) => {
    e.preventDefault();
    if (!confirm("Reset all builds to the bundled samples?")) return;
    localStorage.removeItem("pcValueModelState");
    state = { builds: structuredClone(SAMPLE_BUILDS), editingId: SAMPLE_BUILDS[0].id, baselineId: SAMPLE_BUILDS[0].id, weights: { ...PROFILES.neutral } };
    loadBuildToForm(state.editingId); renderWeights(); renderAll();
  });
  el("parsePaste").addEventListener("click", () => {
    const text = el("pasteBox").value.trim();
    if (!text) return;
    const draft = parsePaste(text);
    state.editingId = draft.id;
    state.builds.push(draft);
    loadBuildToForm(draft.id);
    renderAll();
    el("parseStatus").textContent = "Parsed into a new build. Please review price, CPU/GPU match, RAM, and SSD fields before relying on the score.";
  });
  el("clearPaste").addEventListener("click", () => { el("pasteBox").value = ""; el("parseStatus").textContent = ""; });
  el("exportJson").addEventListener("click", () => download("pc-value-model-builds.json", JSON.stringify(state, null, 2)));
}

init();
