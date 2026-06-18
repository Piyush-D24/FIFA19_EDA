/* ── Tab switching ───────────────────────────────────────────── */
function show(id, btn) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('on'));
  document.querySelectorAll('.tab').forEach(b => b.classList.remove('on'));
  document.getElementById(id).classList.add('on');
  btn.classList.add('on');
  if (id === 't4') setTimeout(initDemo, 50);
}

/* ── Shared data ─────────────────────────────────────────────── */
const wages   = [0,0,1000,1000,1000,1000,1000,2000,2000,2000,2000,3000,3000,3000,3000,4000,4000,5000,5000,6000,7000,8000,9000,10000,12000,15000,20000,25000,30000,40000,60000,80000,120000,200000,350000,565000];
const overalls = [46,50,55,58,60,62,63,64,65,65,66,66,67,67,68,68,69,70,70,71,72,73,74,75,77,79,81,83,84,85,87,88,90,91,93,94];
const rawWages = [565000,405000,365000,300000,250000,200000,150000,120000,100000,80000,70000,60000,50000,40000,30000,25000,20000,15000,12000,10000,9000,8000,7000,6000,5000,4000,3000,3000,3000,3000,2000,2000,2000,1000,1000,1000,1000,1000,1000,1000,1000,800,600,500,400,300,200,100,0,0];

/* ── Histogram builder ───────────────────────────────────────── */
function mkHist(data, buckets, logScale) {
  const hi  = logScale ? 6 : 600000;
  const step = hi / buckets;
  const bins = Array(buckets).fill(0);
  const labels = [];
  for (let i = 0; i < buckets; i++) {
    labels.push(logScale
      ? (i * step).toFixed(1)
      : '€' + Math.round(i * step / 1000) + 'K');
  }
  data.forEach(v => {
    const val = logScale ? (v > 0 ? Math.log10(v) : 0) : v;
    const idx = Math.min(Math.floor(val / step), buckets - 1);
    if (idx >= 0) bins[idx]++;
  });
  return { labels, bins };
}

/* ── Chart registry (destroy before recreate) ────────────────── */
window.charts = {};
function mkChart(id, cfg) {
  if (charts[id]) charts[id].destroy();
  charts[id] = new Chart(document.getElementById(id), cfg);
}

/* ── Panel 1 charts ──────────────────────────────────────────── */
function initT1() {
  const rh = mkHist(rawWages, 20, false);
  mkChart('c1raw', {
    type: 'bar',
    data: { labels: rh.labels, datasets: [{ data: rh.bins, backgroundColor: '#E24B4A', borderWidth: 0, label: 'Players' }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { maxRotation: 45, autoSkip: true } }, y: { title: { display: true, text: 'Players' } } } }
  });
  const lh = mkHist(rawWages, 20, true);
  mkChart('c1log', {
    type: 'bar',
    data: { labels: lh.labels, datasets: [{ data: lh.bins, backgroundColor: '#1D9E75', borderWidth: 0, label: 'Players' }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { maxRotation: 45, autoSkip: true } }, y: { title: { display: true, text: 'Players' } } } }
  });
}

/* ── Panel 2 charts ──────────────────────────────────────────── */
function initT2() {
  const players = [{ w: 3000, c: '#378ADD' }, { w: 37000, c: '#D85A30' }, { w: 187000, c: '#1D9E75' }, { w: 565000, c: '#7F77DD' }];
  const pcts    = players.map(p => p.w / 565000 * 100);
  const logPcts = players.map(p => Math.log10(p.w) / Math.log10(565000) * 100);

  mkChart('c2raw', {
    type: 'bar',
    data: { labels: [''], datasets: players.map((p, i) => ({ label: '€' + p.w.toLocaleString(), data: [pcts[i]], backgroundColor: p.c, borderWidth: 0, stack: 's' })) },
    options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { max: 100, title: { display: true, text: '% of max wage axis (€565K)' } }, y: { display: false } } }
  });

  mkChart('c2log', {
    type: 'bar',
    data: { labels: [''], datasets: players.map((p, i) => ({ label: '€' + p.w.toLocaleString(), data: [logPcts[i]], backgroundColor: p.c, borderWidth: 0, stack: 's' })) },
    options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { max: 100, title: { display: true, text: '% of log axis (log₁₀ 565K = 5.75)' } }, y: { display: false } } }
  });

  mkChart('c2dots', {
    type: 'scatter',
    data: { datasets: players.map(p => ({ label: '€' + p.w.toLocaleString(), data: [{ x: p.w / 1000, y: 1 }, { x: Math.log10(p.w) / 5.75 * 565, y: 0 }], backgroundColor: p.c, pointRadius: 9, pointStyle: 'circle' })) },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => { const p = players[ctx.datasetIndex]; return ctx.parsed.y === 1 ? 'Raw: €' + p.w.toLocaleString() : 'Log₁₀: ' + Math.log10(p.w).toFixed(2); } } } },
      scales: { x: { title: { display: true, text: '← raw scale (€K)                                log scale →' }, min: 0, max: 580 }, y: { min: -0.5, max: 1.5, ticks: { callback: v => v === 1 ? 'Raw scale' : v === 0 ? 'Log scale' : '' }, stepSize: 1 } }
    }
  });
}

/* ── Panel 3 charts ──────────────────────────────────────────── */
function initT3() {
  const log_y = wages.map(w => w > 0 ? Math.log10(w) : 0);

  function linReg(xs, ys) {
    const n = xs.length;
    let sx = 0, sy = 0, sxy = 0, sx2 = 0;
    xs.forEach((x, i) => { sx += x; sy += ys[i]; sxy += x * ys[i]; sx2 += x * x; });
    const m = (n * sxy - sx * sy) / (n * sx2 - sx * sx);
    const b = (sy - m * sx) / n;
    return { m, b };
  }

  const rr = linReg(overalls, wages);
  const lr = linReg(overalls, log_y);

  mkChart('c3raw', {
    type: 'scatter',
    data: {
      datasets: [
        { label: 'Players',    data: overalls.map((x, i) => ({ x, y: wages[i] })),  backgroundColor: 'rgba(55,138,221,0.4)', pointRadius: 4 },
        { label: 'Regression', data: [{ x: 46, y: rr.m * 46 + rr.b }, { x: 94, y: rr.m * 94 + rr.b }], type: 'line', borderColor: '#E24B4A', borderWidth: 2, pointRadius: 0, tension: 0 }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { title: { display: true, text: 'Overall rating' } }, y: { title: { display: true, text: 'Wage (€/wk)' } } } }
  });

  mkChart('c3log', {
    type: 'scatter',
    data: {
      datasets: [
        { label: 'Players',    data: overalls.map((x, i) => ({ x, y: log_y[i] })), backgroundColor: 'rgba(29,158,117,0.4)', pointRadius: 4 },
        { label: 'Regression', data: [{ x: 46, y: lr.m * 46 + lr.b }, { x: 94, y: lr.m * 94 + lr.b }], type: 'line', borderColor: '#1D9E75', borderWidth: 2, pointRadius: 0, tension: 0 }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { title: { display: true, text: 'Overall rating' } }, y: { title: { display: true, text: 'Log₁₀(Wage)' }, min: 0, max: 6 } } }
  });
}

/* ── Panel 4: Live demo ──────────────────────────────────────── */
let demoChart = null;

function initDemo() {
  updateDemo(document.getElementById('sl').value);
}

function updateDemo(v) {
  v = parseInt(v);
  document.getElementById('slout').innerText = '€' + v.toLocaleString();

  const logV     = v > 0 ? Math.log10(v) : 0;
  const med      = 3000;
  const messi    = 565000;
  const logMessi = Math.log10(messi);
  const rawPct   = (v / messi * 100).toFixed(1);
  const logPct   = (logV / logMessi * 100).toFixed(1);

  document.getElementById('demoStats').innerHTML = `
    <div class="stat"><strong>€${v.toLocaleString()}</strong>Raw wage value</div>
    <div class="stat"><strong>${logV.toFixed(3)}</strong>Log₁₀(wage)</div>
    <div class="stat"><strong>${rawPct}%</strong>of Messi's wage (raw)</div>
    <div class="stat"><strong>${logPct}%</strong>of Messi's wage (log scale)</div>
    <div class="stat"><strong>${(v / med).toFixed(1)}×</strong>vs median player (€3K)</div>
  `;

  const captionRaw = v > 100000
    ? `At €${v.toLocaleString()}, you are squeezed into the far-right extreme of the raw axis. 99% of players are invisible near zero.`
    : `At €${v.toLocaleString()}, you sit near the origin on the raw scale — clustered with almost everyone else, but superstars dominate the axis.`;
  const captionLog = `On the log scale, your position is ${logPct}% of the way across — a fair, human-readable position.`;
  document.getElementById('demoCaption').innerText = captionRaw + ' ' + captionLog;

  const allWages  = [1000, 2000, 3000, 5000, 10000, 20000, 50000, 100000, 200000, 400000, 565000];
  const rawPcts   = allWages.map(w => w / messi * 100);
  const logPcts2  = allWages.map(w => Math.log10(w) / logMessi * 100);
  const selRaw    = v / messi * 100;
  const selLog    = logV / logMessi * 100;

  if (demoChart) demoChart.destroy();
  demoChart = new Chart(document.getElementById('c4'), {
    type: 'bar',
    data: {
      labels: ['Raw scale', 'Log scale'],
      datasets: [
        { label: 'Other players', data: [null, null], backgroundColor: 'rgba(55,138,221,0.25)', borderWidth: 0 },
        { label: 'Your player',   data: [selRaw, selLog], backgroundColor: ['#E24B4A', '#1D9E75'], borderWidth: 0 },
        ...allWages.map((w, i) => ({
          label: '',
          data: i % 2 === 0 ? [rawPcts[i], logPcts2[i]] : [null, null],
          backgroundColor: 'rgba(55,138,221,0.12)',
          borderWidth: 0,
          barThickness: 4
        }))
      ]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => `${ctx.parsed.x.toFixed(1)}% of axis` } } },
      scales: { x: { min: 0, max: 100, title: { display: true, text: 'Position on scale (% of axis max)' } } }
    }
  });
}

/* ── Boot ────────────────────────────────────────────────────── */
initT1();
initT2();
initT3();
