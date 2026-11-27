# NusaStat — Portal Statistik Indonesia

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/zavonlame/best-national-statistics-site-20261126-0539-r2/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/zavonlame/best-national-statistics-site-20261126-0539-r2/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Entry for the make.fun competition **[Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539)** ($50, 10 places).

NusaStat is an original national statistics portal for Indonesia — a working static site with real, verified BPS figures for 2025 (Edisi Data 2025). No network requests, no build step, works on desktop and on a phone. Round 2 replaces the round-1 entry (all-2024 figures, rank 1110/4140, 55.37%) with fully updated 2025 data, a chart-led cover, a new map page, and complete 38-province tables.

## What the site covers

- **Beranda** — six headline indicators for 2025 (population 284.4m, GDP Rp23,821T, GDP per capita US$5,083, inflation 2.92%, unemployment 4.85%, poverty 8.25%), the GDP trend chart 2015–2025 and an IPM tile map of all 38 provinces right on the cover, the HDI trend, and the BPS releases behind every number.
- **Penduduk** — population 2015–2025 (line/bar toggle), Java vs rest-of-Indonesia donut (55.69%), and the full 38-province table (sortable, searchable, CSV download) with a totals row.
- **Ekonomi** — GDP 2015–2025 (year-range toggle), growth bars with the 2020 contraction marked, exports vs imports and a trade-balance table (2025 surplus US$41.05B).
- **Ketenagakerjaan** — unemployment 4.85% (Aug 2025), labour force 154.00 million, TPAK 70.59%, with a plain-language guide to reading TPT.
- **Harga** — December inflation 2020–2025 and a working purchasing-power calculator built from the inflation series.
- **Sosial** — tabs for poverty (8.25%), human development (IPM 75.90 with all four components), and inequality (Gini 0.363).
- **Daerah** — compare any two of the 38 provinces, the full 38-province table with totals, plus top-10 and Java-density charts.
- **Peta** — a tile map of all 38 provinces, coloured by IPM or population, click any tile for its figures, plus the full IPM ranking table.
- **Sumber** — every figure traced to its BPS publication, the formulas for derived numbers, and what the site deliberately does not claim.

Every figure carries its source and year. All charts are hand-drawn on canvas from one data file (`app/data.js`); the 38-province data lives in `app/provinces.js`; the tile map is drawn as inline SVG from `app/map.js`. Every control on every page works.

## Run it

```sh
node serve.ts        # http://localhost:8080
```

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's vendored `buildDossier` from `vendor/makefun-frontend.ts`.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
