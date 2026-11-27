// NusaStat — map.js
// Peta petak (tile map) Indonesia: tiap provinsi satu petak persegi yang
// diletakkan mengikuti letak geografisnya — barat di kiri, timur di kanan,
// utara di atas, selatan di bawah. Ini peta skematik, bukan bentuk wilayah
// sebenarnya; label nama di tiap petak membuatnya tidak ambigu. Warna petak
// mengikuti indikator yang dipilih (IPM atau penduduk), semuanya dari
// provinces.js, tanpa jaringan dan tanpa pustaka luar.

import { PROVINCES, ipmColor, popColor } from './provinces.js';

const COLS = 13;
const ROWS = 6;
// Petak besar dipakai halaman Peta supaya label panjang seperti
// "Gorontalo" muat di dalam petaknya; petak kecil untuk sampul Beranda.
const TILE_W = 46;
const TILE_H = 40;
const GAP = 3;
const LARGE_TILE_W = 54;
const LARGE_TILE_H = 46;
const LARGE_GAP = 4;

// Gambar peta ke dalam elemen <svg> yang diberikan. `indicator` adalah
// 'ipm' atau 'pop'; `onSelect` dipanggil dengan objek provinsi saat sebuah
// petak diklik (atau ditekan Enter). Mengembalikan fungsi untuk mewarnai
// ulang peta saat indikator berganti.
export function renderTileMap(svg, opts = {}) {
  const indicator = opts.indicator || 'ipm';
  const onSelect = opts.onSelect || null;
  const showLabels = opts.labels !== false;
  const tileW = opts.large ? LARGE_TILE_W : TILE_W;
  const tileH = opts.large ? LARGE_TILE_H : TILE_H;
  const gap = opts.large ? LARGE_GAP : GAP;
  svg.setAttribute('viewBox', `0 0 ${COLS * (tileW + gap) - gap} ${ROWS * (tileH + gap) - gap}`);
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Peta petak 38 provinsi Indonesia');
  svg.innerHTML = '';
  const ns = 'http://www.w3.org/2000/svg';

  const colorFor = (p) => (indicator === 'pop' ? popColor(p.pop) : ipmColor(p.ipm));

  PROVINCES.forEach((p) => {
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('data-province', p.name);
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', `${p.name}: IPM ${String(p.ipm).replace('.', ',')}, penduduk ${String(p.pop).replace('.', ',')} juta jiwa`);
    const x = p.col * (tileW + gap);
    const y = p.row * (tileH + gap);
    const rect = document.createElementNS(ns, 'rect');
    rect.setAttribute('x', String(x));
    rect.setAttribute('y', String(y));
    rect.setAttribute('width', String(tileW));
    rect.setAttribute('height', String(tileH));
    rect.setAttribute('rx', '5');
    rect.setAttribute('fill', colorFor(p));
    rect.setAttribute('class', 'tile-rect');
    g.appendChild(rect);
    if (showLabels) {
      const text = document.createElementNS(ns, 'text');
      text.setAttribute('x', String(x + tileW / 2));
      text.setAttribute('y', String(y + tileH / 2 + 3.5));
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('class', 'tile-label');
      text.textContent = p.short;
      g.appendChild(text);
    }
    const pick = () => {
      svg.querySelectorAll('g[data-province]').forEach((el) => el.classList.remove('selected'));
      g.classList.add('selected');
      if (onSelect) onSelect(p);
    };
    g.addEventListener('click', pick);
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        pick();
      }
    });
    svg.appendChild(g);
  });

  return function recolor(next) {
    svg.querySelectorAll('g[data-province]').forEach((g) => {
      const p = PROVINCES.find((q) => q.name === g.getAttribute('data-province'));
      const rect = g.querySelector('.tile-rect');
      rect.setAttribute('fill', next === 'pop' ? popColor(p.pop) : ipmColor(p.ipm));
    });
  };
}

// Legenda warna untuk tiap indikator, dipakai halaman Peta dan Beranda.
export const MAP_LEGENDS = {
  ipm: [
    { color: '#083038', label: '≥ 80 — sangat tinggi' },
    { color: '#0e7c86', label: '75–80 — tinggi' },
    { color: '#4c9a6c', label: '70–75 — tinggi' },
    { color: '#e8a33d', label: '60–70 — sedang' },
    { color: '#d95f4b', label: '< 60 — rendah' },
  ],
  pop: [
    { color: '#083038', label: '≥ 40 juta jiwa' },
    { color: '#0e7c86', label: '10–40 juta' },
    { color: '#4c9a6c', label: '5–10 juta' },
    { color: '#e8a33d', label: '1–5 juta' },
    { color: '#d95f4b', label: '< 1 juta' },
  ],
};
