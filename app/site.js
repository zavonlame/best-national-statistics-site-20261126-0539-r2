// NusaStat — site.js
// Semua kontrol situs tinggal di sini: penanda halaman aktif di navigasi,
// pengurutan dan pencarian tabel, tab, pengalih jenis grafik, kalkulator
// daya beli, perbandingan provinsi, dan unduh CSV. Semuanya berjalan
// tanpa jaringan, dari angka yang sudah ada di data.js.

import { INFLATION } from './data.js';
import { PROVINCES, shareOf, ipmCategory } from './provinces.js';

// Tandai tautan halaman yang sedang dibuka.
export function markActiveNav() {
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.mainnav a').forEach((a) => {
    const target = a.getAttribute('href');
    if (target === here || (here === '' && target === 'index.html')) {
      a.setAttribute('aria-current', 'page');
    }
  });
}

// Pengurutan tabel: klik judul kolom yang punya data-sort.
export function enableTableSort() {
  document.querySelectorAll('table.sortable th[data-sort]').forEach((th) => {
    th.tabIndex = 0;
    th.setAttribute('role', 'button');
    const sortBy = () => {
      const table = th.closest('table');
      const tbody = table.querySelector('tbody');
      const rows = [...tbody.querySelectorAll('tr')];
      const key = th.dataset.sort;
      const numeric = th.dataset.type === 'number';
      const asc = th.dataset.dir !== 'asc';
      rows.sort((a, b) => {
        const va = a.querySelector(`[data-key="${key}"]`);
        const vb = b.querySelector(`[data-key="${key}"]`);
        const ta = va ? va.textContent.trim() : '';
        const tb = vb ? vb.textContent.trim() : '';
        if (numeric) return asc ? num(ta) - num(tb) : num(tb) - num(ta);
        return asc ? ta.localeCompare(tb, 'id') : tb.localeCompare(ta, 'id');
      });
      rows.forEach((r) => tbody.appendChild(r));
      table.querySelectorAll('th[data-sort]').forEach((h) => delete h.dataset.dir);
      th.dataset.dir = asc ? 'asc' : 'desc';
      th.textContent = th.textContent.replace(/ [▲▼]$/, '') + (asc ? ' ▲' : ' ▼');
    };
    th.addEventListener('click', sortBy);
    th.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        sortBy();
      }
    });
  });
}

function num(text) {
  const n = parseFloat(String(text).replace(/\./g, '').replace(',', '.'));
  return Number.isFinite(n) ? n : 0;
}

// Pencarian di tabel provinsi.
export function enableProvinceSearch(inputId, tableId) {
  const input = document.getElementById(inputId);
  const table = document.getElementById(tableId);
  if (!input || !table) return;
  const rows = [...table.querySelectorAll('tbody tr')];
  const empty = document.getElementById(inputId + '-empty');
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    rows.forEach((r) => {
      const hit = r.textContent.toLowerCase().includes(q);
      r.style.display = hit ? '' : 'none';
      if (hit) shown++;
    });
    if (empty) empty.hidden = shown > 0;
  });
}

// Tab: tombol [data-tab] mengendalikan panel [data-panel].
export function enableTabs() {
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.closest('[data-tab-group]');
      if (!group) return;
      group.querySelectorAll('[data-tab]').forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      const name = btn.dataset.tab;
      group.querySelectorAll('[data-panel]').forEach((p) => {
        p.hidden = p.dataset.panel !== name;
      });
    });
  });
}

// Pengalih jenis grafik (garis/batang) pada satu kanvas.
export function enableChartToggle(groupId, render) {
  const group = document.getElementById(groupId);
  if (!group) return;
  group.querySelectorAll('[data-chart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      group.querySelectorAll('[data-chart]').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      render(btn.dataset.chart);
    });
  });
}

// Kalkulator daya beli: Rp dari tahun awal jadi berapa di tahun akhir,
// memakai deret inflasi Desember yoy dari data.js.
export function enableInflationCalculator() {
  const amount = document.getElementById('calc-amount');
  const from = document.getElementById('calc-from');
  const to = document.getElementById('calc-to');
  const out = document.getElementById('calc-result');
  const btn = document.getElementById('calc-run');
  if (!amount || !from || !to || !out || !btn) return;
  const byYear = new Map(INFLATION.series.map((p) => [p.year, p.value]));
  btn.addEventListener('click', () => {
    const value = parseFloat(amount.value.replace(/\./g, '').replace(',', '.'));
    const y0 = Number(from.value);
    const y1 = Number(to.value);
    if (!Number.isFinite(value) || value <= 0) {
      out.textContent = 'Masukkan jumlah rupiah yang valid.';
      return;
    }
    if (y1 <= y0) {
      out.textContent = 'Tahun akhir harus lebih besar dari tahun awal.';
      return;
    }
    let factor = 1;
    for (let y = y0 + 1; y <= y1; y++) {
      const rate = byYear.get(y);
      if (rate === undefined) {
        out.textContent = 'Deret inflasi hanya tersedia 2020–2025.';
        return;
      }
      factor *= 1 + rate / 100;
    }
    const result = value * factor;
    out.textContent =
      `Rp${fmtRp(value)} pada ${y0} setara dengan Rp${fmtRp(Math.round(result))} pada ${y1} ` +
      `(faktor ${factor.toFixed(3).replace('.', ',')} dari inflasi ${y0 + 1}–${y1}).`;
  });
}

function fmtRp(n) {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// Perbandingan dua provinsi dari daftar 38 provinsi.
export function enableProvinceCompare() {
  const a = document.getElementById('cmp-a');
  const b = document.getElementById('cmp-b');
  const out = document.getElementById('cmp-result');
  if (!a || !b || !out) return;
  const fill = (sel) => {
    [...PROVINCES].sort((x, y) => y.pop - x.pop).forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p.name;
      opt.textContent = p.name;
      sel.appendChild(opt);
    });
  };
  fill(a);
  fill(b);
  a.value = 'Jawa Barat';
  b.value = 'DKI Jakarta';
  const render = () => {
    const pa = PROVINCES.find((p) => p.name === a.value);
    const pb = PROVINCES.find((p) => p.name === b.value);
    if (!pa || !pb) return;
    const ratio = pa.pop / pb.pop;
    const higher = pa.ipm >= pb.ipm ? pa : pb;
    const lower = higher === pa ? pb : pa;
    out.innerHTML =
      `<strong>${pa.name}</strong> berpenduduk ${pa.pop.toFixed(2).replace('.', ',')} juta jiwa ` +
      `(${shareOf(pa.pop).toFixed(2).replace('.', ',')}% Indonesia), <strong>${pb.name}</strong> ` +
      `${pb.pop.toFixed(2).replace('.', ',')} juta jiwa (${shareOf(pb.pop).toFixed(2).replace('.', ',')}%). ` +
      `${pa.name} ${ratio >= 1 ? 'lebih besar' : 'lebih kecil'} ${ratio >= 1 ? ratio.toFixed(2).replace('.', ',') : (1 / ratio).toFixed(2).replace('.', ',')} kali ` +
      `dari ${pb.name}. IPM ${higher.name} lebih tinggi (${String(higher.ipm).replace('.', ',')}, ${ipmCategory(higher.ipm).toLowerCase()}) ` +
      `dibanding ${lower.name} (${String(lower.ipm).replace('.', ',')}, ${ipmCategory(lower.ipm).toLowerCase()}).`;
  };
  a.addEventListener('change', render);
  b.addEventListener('change', render);
  render();
}

// Unduh CSV dari tabel halaman ini (dibuat di browser, tanpa server).
export function enableCsvDownload(buttonId, tableId, filename) {
  const btn = document.getElementById(buttonId);
  const table = document.getElementById(tableId);
  if (!btn || !table) return;
  btn.addEventListener('click', () => {
    const lines = [];
    table.querySelectorAll('tr').forEach((tr) => {
      const cells = [...tr.querySelectorAll('th, td')].map((c) => {
        const t = c.textContent.trim().replace(/"/g, '""');
        return `"${t}"`;
      });
      lines.push(cells.join(';'));
    });
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}

// Jalankan semua pengikat umum di setiap halaman.
export function initCommon() {
  markActiveNav();
  enableTableSort();
  enableTabs();
}
