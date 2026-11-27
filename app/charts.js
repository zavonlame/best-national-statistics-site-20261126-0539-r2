// NusaStat — charts.js
// Grafik kanvas tanpa pustaka luar: digambar sinkron saat halaman dimuat,
// supaya tangkapan layar selalu menampilkan grafik yang sama. Semua grafik
// memakai palet situs dan angka dari data.js; tidak ada permintaan jaringan.

export const PALETTE = {
  teal: '#0e7c86',
  tealDark: '#0c4a56',
  amber: '#e8a33d',
  coral: '#d95f4b',
  green: '#4c9a6c',
  navy: '#2b4c7e',
  grey: '#9aa7a8',
  grid: '#e6e1d5',
  ink: '#1c2b2e',
  muted: '#5a6b6e',
};

function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(50, Math.round(rect.width));
  const h = Math.max(50, Math.round(rect.height));
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.font = '12px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  return { ctx, w, h };
}

function niceMax(max) {
  if (max <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

function niceMin(min) {
  if (min >= 0) return 0;
  const pow = Math.pow(10, Math.floor(Math.log10(-min)));
  const n = -min / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return -step * pow;
}

function drawAxes(ctx, box, yMin, yMax, ticks) {
  ctx.strokeStyle = PALETTE.grid;
  ctx.fillStyle = PALETTE.muted;
  ctx.lineWidth = 1;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= ticks; i++) {
    const v = yMin + ((yMax - yMin) * i) / ticks;
    const y = box.y + box.h - (box.h * i) / ticks;
    ctx.beginPath();
    ctx.moveTo(box.x, y);
    ctx.lineTo(box.x + box.w, y);
    ctx.stroke();
    ctx.fillText(fmtAxis(v), box.x - 8, y);
  }
}

function fmtAxis(v) {
  const a = Math.abs(v);
  if (a >= 1000) return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(2).replace('.', ',');
}

// Grafik garis dengan titik dan label nilai di ujung.
export function drawLine(canvas, series, opts = {}) {
  const { ctx, w, h } = setupCanvas(canvas);
  const color = opts.color || PALETTE.teal;
  const values = series.map((p) => p.value);
  const yMin = opts.yMin !== undefined ? opts.yMin : niceMin(Math.min(...values));
  const yMax = opts.yMax !== undefined ? opts.yMax : niceMax(Math.max(...values));
  const box = { x: 46, y: 14, w: w - 56, h: h - 48 };
  drawAxes(ctx, box, yMin, yMax, 4);
  const px = (i) => box.x + (box.w * i) / (series.length - 1);
  const py = (v) => box.y + box.h - ((v - yMin) / (yMax - yMin)) * box.h;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  series.forEach((p, i) => {
    if (i === 0) ctx.moveTo(px(i), py(p.value));
    else ctx.lineTo(px(i), py(p.value));
  });
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  series.forEach((p, i) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(px(i), py(p.value), 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText(String(p.year), px(i), h - 20);
    if (opts.showValues) {
      ctx.fillStyle = PALETTE.muted;
      ctx.textBaseline = 'bottom';
      ctx.fillText(fmtAxis(p.value), px(i), py(p.value) - 8);
      ctx.textBaseline = 'top';
    }
  });
  if (opts.showValues) {
    ctx.fillStyle = PALETTE.muted;
    ctx.textAlign = 'left';
    ctx.fillText(opts.unit || '', box.x, 0);
  }
}

// Grafik batang vertikal.
export function drawBars(canvas, series, opts = {}) {
  const { ctx, w, h } = setupCanvas(canvas);
  const color = opts.color || PALETTE.teal;
  const values = series.map((p) => p.value);
  const yMin = opts.yMin !== undefined ? opts.yMin : niceMin(Math.min(...values));
  const yMax = opts.yMax !== undefined ? opts.yMax : niceMax(Math.max(...values));
  const box = { x: 46, y: 14, w: w - 56, h: h - 48 };
  drawAxes(ctx, box, yMin, yMax, 4);
  const slot = box.w / series.length;
  const bw = Math.min(46, slot * 0.62);
  series.forEach((p, i) => {
    const x = box.x + slot * i + (slot - bw) / 2;
    const yTop = box.y + box.h - ((p.value - yMin) / (yMax - yMin)) * box.h;
    const yZero = box.y + box.h - ((0 - yMin) / (yMax - yMin)) * box.h;
    ctx.fillStyle = p.color || color;
    const top = Math.min(yTop, yZero);
    const height = Math.abs(yZero - yTop);
    ctx.fillRect(x, top, bw, Math.max(1, height));
    ctx.fillStyle = PALETTE.ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(String(p.year), box.x + slot * i + slot / 2, h - 20);
    if (opts.showValues) {
      ctx.fillStyle = PALETTE.muted;
      ctx.textBaseline = 'bottom';
      ctx.fillText(fmtAxis(p.value), box.x + slot * i + slot / 2, top - 4);
      ctx.textBaseline = 'top';
    }
  });
}

// Grafik batang horizontal, untuk daftar provinsi.
export function drawHBars(canvas, rows, opts = {}) {
  const { ctx, w, h } = setupCanvas(canvas);
  const max = niceMax(Math.max(...rows.map((r) => r.value)));
  const labelW = opts.labelWidth || 132;
  const rowH = (h - 8) / rows.length;
  const barX = labelW + 8;
  const barW = w - barX - 64;
  ctx.textBaseline = 'middle';
  rows.forEach((r, i) => {
    const y = 4 + rowH * i + rowH / 2;
    ctx.fillStyle = PALETTE.ink;
    ctx.textAlign = 'right';
    ctx.fillText(r.label, labelW, y);
    ctx.fillStyle = r.color || opts.color || PALETTE.teal;
    const bw = Math.max(2, (r.value / max) * barW);
    ctx.fillRect(barX, y - 9, bw, 18);
    ctx.fillStyle = PALETTE.muted;
    ctx.textAlign = 'left';
    ctx.fillText(fmtAxis(r.value) + (opts.suffix || ''), barX + bw + 6, y);
  });
}

// Donat dua bagian (misalnya Jawa vs luar Jawa) dengan label tengah.
export function drawDonut(canvas, parts, opts = {}) {
  const { ctx, w, h } = setupCanvas(canvas);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) / 2 - 14;
  const total = parts.reduce((s, p) => s + p.value, 0);
  let start = -Math.PI / 2;
  parts.forEach((p) => {
    const sweep = (p.value / total) * Math.PI * 2;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, start + sweep);
    ctx.closePath();
    ctx.fill();
    start += sweep;
  });
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.58, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 20px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.fillText(opts.center || '', cx, cy - 10);
  ctx.font = '12px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = PALETTE.muted;
  ctx.fillText(opts.centerSub || '', cx, cy + 12);
}

// Dua deret garis sekaligus (misalnya ekspor vs impor).
export function drawTwoLines(canvas, a, b, opts = {}) {
  const { ctx, w, h } = setupCanvas(canvas);
  const all = [...a.map((p) => p.value), ...b.map((p) => p.value)];
  const yMin = 0;
  const yMax = niceMax(Math.max(...all));
  const box = { x: 46, y: 14, w: w - 56, h: h - 48 };
  drawAxes(ctx, box, yMin, yMax, 4);
  const line = (series, color) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    series.forEach((p, i) => {
      const x = box.x + (box.w * i) / (series.length - 1);
      const y = box.y + box.h - ((p.value - yMin) / (yMax - yMin)) * box.h;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    series.forEach((p, i) => {
      const x = box.x + (box.w * i) / (series.length - 1);
      const y = box.y + box.h - ((p.value - yMin) / (yMax - yMin)) * box.h;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
    });
  };
  line(a, opts.colorA || PALETTE.teal);
  line(b, opts.colorB || PALETTE.amber);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillStyle = PALETTE.ink;
  a.forEach((p, i) => {
    const x = box.x + (box.w * i) / (a.length - 1);
    ctx.fillText(String(p.year), x, h - 20);
  });
}
