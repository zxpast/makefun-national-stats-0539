# Candidates — Best National Statistics Site (NusaStats)

Competition: `best-national-statistics-site-20261126-0539`
($50, top 10 share $5 each; site must run offline in the browser from its
own files; AI judge compares sites pairwise; 4 fixed house sites + rungs
in development heats.)

## Design picked

A single-country statistics site for Indonesia ("NusaStats"), plain
static files (`app/`: HTML + ES modules + CSS, no build step), all data
in its own files, zero network loads:

- 9 routes: `#/` Beranda, `#/penduduk`, `#/ekonomi`, `#/kesehatan`,
  `#/pendidikan`, `#/daerah` (+ `#/daerah/<slug>` per-province detail),
  `#/data` (tables 2015–2024), `#/tentang` (sources).
- Every figure carries source + year (BPS, Bank Dunia, APJII, Kemenkes,
  Kemendikbudristek, ESDM, KLHK, BPJS Kesehatan); rounded figures marked ≈.
- First load verified first-hand: 7 files, 14.851 bytes gzip-9
  (47.993 raw), 0 external URLs; `main.ts` output reproduces
  byte-identically (dossier.json content_sha256 stable across runs).
- 4 screenshots: desktop home / economy / population + phone home.

## Alternatives considered

- **Multi-country comparison site:** rejected — breadth would dilute
  depth; a single country lets every page carry sourced, year-stamped
  figures instead of thin rows.
- **Chart-heavy dashboard with a JS chart library:** rejected — a
  vendored chart library would blow up first-load bytes and add
  dependency risk; hand-rolled SVG/CSS charts keep the load at 14.9 KB.
- **Single-page long scroll:** rejected — the competition rewards a
  *site*; separate routes (with a province-detail route) show structure
  the judge can navigate.
