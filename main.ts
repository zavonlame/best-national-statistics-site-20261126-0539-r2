// NusaStat — main.ts
// Program penyerahan untuk kompetisi make.fun "Make the best national
// statistics site" (best-national-statistics-site-20261126-0539).
// Pekerjaannya hanya dua: menyalin situs statis di app/ beserta
// tangkapan layarnya di screenshots/ ke direktori keluaran, dan menulis
// dossier.json dari hasil salinan itu. Tidak ada peramban di sini, tidak
// ada unduhan, tidak ada jaringan — salin dan tulis saja.
// Dijalankan di luar grader dengan:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Di dalam grader, MAKEFUN_OUTPUT_DIR diganti /output oleh platform.

import { cpSync, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Isi entri, tertulis sebagai literal di dalam program ini:
// NusaStat — portal statistik Indonesia yang orisinal. Angka resmi BPS
// tahun 2025: 284,4 juta penduduk; PDB Rp23.821 triliun tumbuh 5,11%;
// inflasi Desember 2,92%; pengangguran 4,85%; kemiskinan 8,25%;
// IPM 75,90. Sembilan halaman — Beranda, Penduduk, Ekonomi,
// Ketenagakerjaan, Harga, Sosial, Daerah, Peta, Sumber — semuanya statis,
// semuanya bekerja, semuanya bisa diverifikasi dari dua berkas data.
const SITE = {
  name: 'NusaStat',
  tagline: 'Portal Statistik Indonesia',
  competition: 'best-national-statistics-site-20261126-0539',
  edition: 'Edisi Data 2025',
  source: 'Badan Pusat Statistik (BPS)',
  pages: ['index', 'penduduk', 'ekonomi', 'ketenagakerjaan', 'harga', 'sosial', 'daerah', 'peta', 'sumber'],
} as const;

// Batas yang ditetapkan kit: app/ paling banyak 993 berkas+direktori dan
// 16 MiB; dossier paling banyak 1,5 MiB; paling banyak 4 tangkapan layar,
// masing-masing paling banyak 256 KiB.
const LIMITS = {
  dossierTextMaxBytes: 163840,
  appMaxFiles: 993,
  appMaxBytes: 16 * 1024 * 1024,
  dossierMaxBytes: 1536 * 1024,
  shotsMax: 4,
  shotMaxBytes: 256 * 1024,
} as const;

const HERE = fileURLToPath(new URL('.', import.meta.url));
const DEST = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function srcFile(...parts: string[]): string {
  return join(HERE, ...parts);
}

function outFile(...parts: string[]): string {
  return join(DEST, ...parts);
}

function mirror(from: string, to: string): void {
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

function writeDossier(): string {
  const dossier = buildDossier(DEST, {
    text_max_bytes: LIMITS.dossierTextMaxBytes,
    screenshots: { max: LIMITS.shotsMax, max_bytes: LIMITS.shotMaxBytes },
    app_max_files: LIMITS.appMaxFiles,
    app_max_bytes: LIMITS.appMaxBytes,
  });
  writeFileSync(outFile('dossier.json'), dossier);
  return outFile('dossier.json');
}

// Menyalin situs dan tangkapan layar, lalu menulis dossier dari hasil
// salinan itu — bukan dari repositori — supaya dossier selalu cocok
// dengan apa yang benar-benar diserahkan.
function run(): void {
  mkdirSync(DEST, { recursive: true });
  mirror(srcFile('app'), outFile('app'));
  const shotsPresent = existsSync(srcFile('screenshots'));
  if (shotsPresent) {
    mirror(srcFile('screenshots'), outFile('screenshots'));
  }
  const dossierPath = writeDossier();
  console.log(`${SITE.name} (${SITE.edition}) handed in for ${SITE.competition}`);
  console.log(`  app -> ${outFile('app')} (${SITE.pages.length} pages)`);
  console.log(`  screenshots -> ${outFile('screenshots')} (${shotsPresent ? 'present' : 'missing'})`);
  console.log(`  dossier -> ${dossierPath} (${statSync(dossierPath).size} bytes)`);
}

run();

export { SITE, LIMITS, HERE, DEST, srcFile, outFile, mirror, writeDossier };
