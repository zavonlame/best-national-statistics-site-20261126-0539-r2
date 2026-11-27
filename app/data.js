// NusaStat — data.js (Edisi Data 2025)
// Satu-satunya tempat angka situs ini tinggal. Setiap angka di bawah ini
// adalah angka resmi Badan Pusat Statistik (BPS) untuk tahun referensi
// 2025 (beserta deret 2015-2025), ditulis sekali di sini supaya semua
// halaman, grafik, peta, dan tabel membaca sumber yang sama. Satuan
// mengikuti publikasi BPS; koma desimal hanya dipakai saat angka
// ditampilkan. Asal tiap angka dirinci di halaman Sumber.

export const META = {
  country: 'Indonesia',
  year: 2025,
  source: 'Badan Pusat Statistik (BPS)',
  edition: 'Edisi Data 2025',
  updated: 'November 2026',
};

// Jumlah penduduk pertengahan tahun (juta jiwa), Sensus 2020 + proyeksi BPS.
// Total nasional: proyeksi BPS pertengahan 2025 (284,44 juta). Angka provinsi:
// Survei Penduduk Antar Sensus (SUPAS) 2025, BPS — total SUPAS 284,67 juta,
// selisih 0,08% dari proyeksi karena instrumen berbeda (lihat Sumber).
export const POPULATION = {
  total: 284.4,
  unit: 'juta jiwa',
  javaShare: 55.69,
  density: 149,
  growth: 1.01,
  series: [
    { year: 2015, value: 255.5 },
    { year: 2016, value: 258.7 },
    { year: 2017, value: 261.9 },
    { year: 2018, value: 265.0 },
    { year: 2019, value: 268.1 },
    { year: 2020, value: 270.2 },
    { year: 2021, value: 273.8 },
    { year: 2022, value: 276.3 },
    { year: 2023, value: 278.7 },
    { year: 2024, value: 281.6 },
    { year: 2025, value: 284.4 },
  ],
  // 10 provinsi terbesar, SUPAS 2025 (juta jiwa). Pangsa dihitung terhadap
  // total nasional 284,4 juta; kepadatan = penduduk dibagi luas wilayah.
  topProvinces: [
    { name: 'Jawa Barat', pop: 50.94, share: 17.91, density: 1375 },
    { name: 'Jawa Timur', pop: 42.11, share: 14.8, density: 876 },
    { name: 'Jawa Tengah', pop: 38.26, share: 13.45, density: 1115 },
    { name: 'Sumatera Utara', pop: 15.8, share: 5.56, density: 217 },
    { name: 'Banten', pop: 12.58, share: 4.42, density: 1345 },
    { name: 'DKI Jakarta', pop: 10.72, share: 3.77, density: 16233 },
    { name: 'Sulawesi Selatan', pop: 9.57, share: 3.36, density: 204 },
    { name: 'Lampung', pop: 9.53, share: 3.35, density: 275 },
    { name: 'Sumatera Selatan', pop: 8.94, share: 3.14, density: 97 },
    { name: 'Riau', pop: 6.82, share: 2.4, density: 78 },
  ],
  // Kepadatan enam provinsi di Jawa, 2025 (jiwa/km2).
  javaDensity: [
    { name: 'DKI Jakarta', density: 16233 },
    { name: 'Jawa Barat', density: 1375 },
    { name: 'Banten', density: 1345 },
    { name: 'DI Yogyakarta', density: 1194 },
    { name: 'Jawa Tengah', density: 1115 },
    { name: 'Jawa Timur', density: 876 },
  ],
};

// PDB atas dasar harga berlaku (Rp triliun) dan pertumbuhan (% yoy), BPS.
// Rilis: Berita Resmi Statistik, Pertumbuhan Ekonomi Indonesia 2025 (5 Februari 2026).
export const GDP = {
  nominal: 23821.1,
  growth: 5.11,
  perCapitaRp: 83.7,
  perCapitaUsd: 5083.4,
  nominalSeries: [
    { year: 2015, value: 11526.3 },
    { year: 2016, value: 12401.7 },
    { year: 2017, value: 13588.8 },
    { year: 2018, value: 14838.8 },
    { year: 2019, value: 15832.7 },
    { year: 2020, value: 15443.4 },
    { year: 2021, value: 16976.7 },
    { year: 2022, value: 19588.4 },
    { year: 2023, value: 20892.4 },
    { year: 2024, value: 22139.0 },
    { year: 2025, value: 23821.1 },
  ],
  growthSeries: [
    { year: 2015, value: 4.88 },
    { year: 2016, value: 5.03 },
    { year: 2017, value: 5.07 },
    { year: 2018, value: 5.17 },
    { year: 2019, value: 5.02 },
    { year: 2020, value: -2.07 },
    { year: 2021, value: 3.7 },
    { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
    { year: 2025, value: 5.11 },
  ],
};

// Perdagangan luar negeri (miliar US$), BPS.
// Rilis: Berita Resmi Statistik, Perkembangan Ekspor dan Impor (2 Februari 2026).
export const TRADE = {
  exports: 282.91,
  imports: 241.86,
  surplus: 41.05,
  series: [
    { year: 2020, exports: 163.19, imports: 141.57 },
    { year: 2021, exports: 231.61, imports: 196.19 },
    { year: 2022, exports: 291.9, imports: 237.52 },
    { year: 2023, exports: 258.82, imports: 221.89 },
    { year: 2024, exports: 264.7, imports: 233.66 },
    { year: 2025, exports: 282.91, imports: 241.86 },
  ],
};

// Inflasi Desember yoy (%), BPS.
// Rilis: Berita Resmi Statistik, Perkembangan Indeks Harga Konsumen (5 Januari 2026).
export const INFLATION = {
  decYoy: 2.92,
  series: [
    { year: 2020, value: 1.68 },
    { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 },
    { year: 2024, value: 1.57 },
    { year: 2025, value: 2.92 },
  ],
};

// Ketenagakerjaan, Sakernas Agustus 2025, BPS.
// Rilis: Berita Resmi Statistik No. 103/11/Th. XXVIII, 5 November 2025.
export const LABOR = {
  tpt: 4.85,
  laborForce: 154.0,
  employed: 146.54,
  unemployed: 7.46,
  tpak: 70.59,
  tptSeries: [
    { year: 2020, value: 7.07 },
    { year: 2021, value: 6.49 },
    { year: 2022, value: 5.86 },
    { year: 2023, value: 5.32 },
    { year: 2024, value: 4.91 },
    { year: 2025, value: 4.85 },
  ],
};

// Kemiskinan September (%), BPS. Jumlah penduduk miskin Sep 2025: 23,36 juta.
// Garis kemiskinan nasional Sep 2025: Rp641.443 per kapita per bulan.
// Rilis: Berita Resmi Statistik, Profil Kemiskinan September 2025 (5 Februari 2026).
export const POVERTY = {
  rate: 8.25,
  count: 23.36,
  series: [
    { year: 2020, value: 10.19 },
    { year: 2021, value: 9.71 },
    { year: 2022, value: 9.57 },
    { year: 2023, value: 9.36 },
    { year: 2024, value: 8.57 },
    { year: 2025, value: 8.25 },
  ],
};

// Indeks Pembangunan Manusia, BPS. Komponen 2025: UHH 74,47 tahun,
// HLS 13,30 tahun, RLS 9,07 tahun, pengeluaran per kapita Rp12.802 ribu.
// Rilis: Berita Resmi Statistik, IPM Indonesia 2025 (5 November 2025).
export const HDI = {
  value: 75.9,
  category: 'Tinggi',
  uhh: 74.47,
  hls: 13.3,
  rls: 9.07,
  expenditure: 12.802,
  series: [
    { year: 2020, value: 72.81 },
    { year: 2021, value: 73.16 },
    { year: 2022, value: 73.77 },
    { year: 2023, value: 74.39 },
    { year: 2024, value: 75.02 },
    { year: 2025, value: 75.9 },
  ],
};

// Rasio Gini September 2025, BPS (rilis 5 Februari 2026).
export const GINI = { value: 0.363, year: 2025, period: 'September' };

// Rilis BPS yang dipakai situs ini (bulan rilis, bukan tanggal, supaya aman).
export const RELEASES = [
  { title: 'Pertumbuhan Ekonomi Indonesia 2025', detail: 'PDB tumbuh 5,11% (c-to-c)', when: 'Februari 2026' },
  { title: 'Indeks Pembangunan Manusia 2025', detail: 'IPM 75,90, kategori tinggi', when: 'November 2025' },
  { title: 'Tingkat Pengangguran Terbuka, Agustus 2025', detail: 'TPT 4,85%', when: 'November 2025' },
  { title: 'Profil Kemiskinan, September 2025', detail: '8,25% penduduk miskin', when: 'Februari 2026' },
  { title: 'Perkembangan Inflasi, Desember 2025', detail: 'Inflasi yoy 2,92%', when: 'Januari 2026' },
  { title: 'Perkembangan Ekspor dan Impor, Desember 2025', detail: 'Surplus US$41,05 miliar setahun', when: 'Februari 2026' },
];
