// NusaStat — provinces.js (Edisi Data 2025)
// Semua 38 provinsi dalam satu berkas data: penduduk SUPAS 2025 (BPS,
// juta jiwa, dua desimal) dan IPM 2025 (BPS, rilis 5 November 2025).
// `col`/`row` adalah posisi petak tiap provinsi di peta petak skematik —
// petak disusun mengikuti letak geografisnya, bukan bentuk asli wilayah,
// supaya peta tetap jujur (lihat halaman Peta). `short` adalah label
// singkat yang muat di dalam satu petak peta.

export const NATIONAL_POP = 284.4; // juta jiwa, proyeksi BPS pertengahan 2025
export const SUPAS_TOTAL = 284.67; // juta jiwa, total SUPAS 2025 (38 provinsi)

export const PROVINCES = [
  { name: 'Aceh', short: 'Aceh', pop: 5.63, ipm: 76.23, col: 1, row: 0 },
  { name: 'Sumatera Utara', short: 'Sumut', pop: 15.8, ipm: 76.47, col: 2, row: 1 },
  { name: 'Sumatera Barat', short: 'Sumbar', pop: 5.92, ipm: 77.27, col: 2, row: 2 },
  { name: 'Riau', short: 'Riau', pop: 6.82, ipm: 76.31, col: 3, row: 1 },
  { name: 'Jambi', short: 'Jambi', pop: 3.77, ipm: 75.13, col: 3, row: 2 },
  { name: 'Sumatera Selatan', short: 'Sumsel', pop: 8.94, ipm: 74.76, col: 3, row: 3 },
  { name: 'Bengkulu', short: 'Bengkulu', pop: 2.14, ipm: 75.68, col: 2, row: 3 },
  { name: 'Lampung', short: 'Lampung', pop: 9.53, ipm: 73.98, col: 3, row: 4 },
  { name: 'Kepulauan Bangka Belitung', short: 'Babel', pop: 1.55, ipm: 75.26, col: 4, row: 2 },
  { name: 'Kepulauan Riau', short: 'Kepri', pop: 2.22, ipm: 80.53, col: 4, row: 0 },
  { name: 'DKI Jakarta', short: 'DKI', pop: 10.72, ipm: 85.05, col: 5, row: 4 },
  { name: 'Jawa Barat', short: 'Jabar', pop: 50.94, ipm: 75.9, col: 6, row: 4 },
  { name: 'Jawa Tengah', short: 'Jateng', pop: 38.26, ipm: 74.77, col: 7, row: 4 },
  { name: 'DI Yogyakarta', short: 'DIY', pop: 3.78, ipm: 82.48, col: 7, row: 5 },
  { name: 'Jawa Timur', short: 'Jatim', pop: 42.11, ipm: 76.13, col: 8, row: 4 },
  { name: 'Banten', short: 'Banten', pop: 12.58, ipm: 77.25, col: 4, row: 4 },
  { name: 'Bali', short: 'Bali', pop: 4.46, ipm: 79.37, col: 10, row: 4 },
  { name: 'Nusa Tenggara Barat', short: 'NTB', pop: 5.74, ipm: 73.97, col: 9, row: 5 },
  { name: 'Nusa Tenggara Timur', short: 'NTT', pop: 5.75, ipm: 69.89, col: 10, row: 5 },
  { name: 'Kalimantan Barat', short: 'Kalbar', pop: 5.77, ipm: 72.09, col: 6, row: 1 },
  { name: 'Kalimantan Tengah', short: 'Kalteng', pop: 2.85, ipm: 74.86, col: 7, row: 1 },
  { name: 'Kalimantan Selatan', short: 'Kalsel', pop: 4.33, ipm: 76.1, col: 7, row: 2 },
  { name: 'Kalimantan Timur', short: 'Kaltim', pop: 4.05, ipm: 79.39, col: 8, row: 1 },
  { name: 'Kalimantan Utara', short: 'Kaltara', pop: 0.75, ipm: 74.04, col: 9, row: 0 },
  { name: 'Sulawesi Utara', short: 'Sulut', pop: 2.72, ipm: 76.32, col: 10, row: 1 },
  { name: 'Gorontalo', short: 'Gorontalo', pop: 1.24, ipm: 72.62, col: 9, row: 2 },
  { name: 'Sulawesi Tengah', short: 'Sulteng', pop: 3.16, ipm: 72.82, col: 9, row: 3 },
  { name: 'Sulawesi Barat', short: 'Sulbar', pop: 1.53, ipm: 71.16, col: 8, row: 3 },
  { name: 'Sulawesi Selatan', short: 'Sulsel', pop: 9.57, ipm: 75.92, col: 9, row: 4 },
  { name: 'Sulawesi Tenggara', short: 'Sultra', pop: 2.84, ipm: 74.25, col: 10, row: 3 },
  { name: 'Maluku Utara', short: 'Malut', pop: 1.38, ipm: 72.52, col: 11, row: 1 },
  { name: 'Maluku', short: 'Maluku', pop: 1.97, ipm: 74.09, col: 11, row: 2 },
  { name: 'Papua Barat Daya', short: 'PBD', pop: 0.64, ipm: 70.55, col: 11, row: 3 },
  { name: 'Papua Barat', short: 'Pabar', pop: 0.59, ipm: 68.48, col: 12, row: 2 },
  { name: 'Papua', short: 'Papua', pop: 1.07, ipm: 74.69, col: 12, row: 3 },
  { name: 'Papua Tengah', short: 'Papteng', pop: 1.49, ipm: 60.64, col: 11, row: 4 },
  { name: 'Papua Pegunungan', short: 'Papeg', pop: 1.49, ipm: 54.91, col: 12, row: 4 },
  { name: 'Papua Selatan', short: 'Papsel', pop: 0.55, ipm: 69.54, col: 12, row: 5 },
];

// Kategori IPM BPS: sangat tinggi >= 80, tinggi 70-80, sedang 60-70, rendah < 60.
export function ipmCategory(ipm) {
  if (ipm >= 80) return 'Sangat tinggi';
  if (ipm >= 70) return 'Tinggi';
  if (ipm >= 60) return 'Sedang';
  return 'Rendah';
}

// Warna petak peta menurut IPM: makin gelap makin tinggi.
export function ipmColor(ipm) {
  if (ipm >= 80) return '#083038';
  if (ipm >= 75) return '#0e7c86';
  if (ipm >= 70) return '#4c9a6c';
  if (ipm >= 60) return '#e8a33d';
  return '#d95f4b';
}

// Warna petak peta menurut penduduk (juta jiwa), lima jenjang.
export function popColor(pop) {
  if (pop >= 40) return '#083038';
  if (pop >= 10) return '#0e7c86';
  if (pop >= 5) return '#4c9a6c';
  if (pop >= 1) return '#e8a33d';
  return '#d95f4b';
}

export function shareOf(pop) {
  return (pop / NATIONAL_POP) * 100;
}
