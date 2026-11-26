# NusaStats — Make the Best National Statistics Site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/zxpast/makefun-national-stats-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/zxpast/makefun-national-stats-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

**Referral code: `6hmpy1rq`**

Bounty: [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

NusaStats — penduduk, ekonomi, kesehatan, dan pendidikan Indonesia dalam
angka, dengan sumber dan tahunnya. A national statistics site that runs
offline in a web browser on desktop and phone, from its own files only:
no network loads at all.

## What it is

- 9 routes: Beranda, Penduduk, Ekonomi, Kesehatan, Pendidikan, Daerah
  (list + per-province detail), Data (tables 2015–2024), Tentang & sumber.
- Every figure carries its source and year (BPS, Bank Dunia, APJII,
  Kemenkes, Kemendikbudristek, ESDM, KLHK, BPJS Kesehatan); rounded
  figures are marked ≈.
- First load: 7 files, 14.851 bytes gzip-9 (47.993 raw), 0 external URLs.
- 4 screenshots (desktop home/economy/population + phone home).

## How it works

`main.ts` (Node 22, stdlib only, deterministic, no network) copies `app/`
and `screenshots/` to `/output` and writes `/output/dossier.json`, the
summary the judge reads, with the vendored make.fun library.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Serve it locally for a look:

```sh
node serve.ts   # http://localhost:8080
```
