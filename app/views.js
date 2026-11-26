// HTML tiap halaman, dibangun dari data. Setiap nilai di-escape sebelum masuk ke halaman.
// Halaman: beranda, penduduk, ekonomi, kesehatan, pendidikan, daerah (+ detail provinsi), data, tentang.
// Rute hash: #/ #/penduduk #/ekonomi #/kesehatan #/pendidikan #/daerah #/daerah/<slug> #/data #/tentang

import { AGE_GROUPS, CONNECTIVITY, COUNTRY, EDUCATION, FACTS_2024, GDP_GROWTH, HEALTH, INFLATION, POPULATION, POVERTY, SECTORS, SOURCES, TRADE, UNEMPLOYMENT } from './data.js';
import { NATIONAL_POPULATION_2024, PROVINCES, density, shareOfNational } from './provinces.js';
import { barChart, fmtDec, fmtInt, fmtPct, groupedBarChart, hbarChart, lineChart } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const yearOf = (p) => String(p.year);

function kpiCard(f) {
  return `<article class="kpi"><p class="kpi-label">${esc(f.label)}</p><p class="kpi-value">${esc(f.value)}</p><p class="kpi-note">${esc(f.note)}</p><p class="kpi-detail">${esc(f.detail)}</p></article>`;
}

function chartCard(title, sub, chartHtml, controlsHtml = '') {
  return `<section class="card chart-card"><header><h2>${esc(title)}</h2><p>${esc(sub)}</p></header>${controlsHtml}<div class="chart">${chartHtml}</div></section>`;
}

function sourceLine(text) {
  return `<p class="source">Sumber: ${esc(text)}</p>`;
}

function yearOptions(selected) {
  return POPULATION.map((p) => `<option value="${p.year}"${p.year === selected ? ' selected' : ''}>${p.year}</option>`).join('');
}

function popPoints() {
  return POPULATION.map((p) => ({ label: yearOf(p), value: p.value }));
}

function navCards() {
  const items = [
    ['#/penduduk', 'Penduduk', '281,6 juta jiwa (2024)'],
    ['#/ekonomi', 'Ekonomi', 'PDB tumbuh 5,03% (2024)'],
    ['#/kesehatan', 'Kesehatan', 'Harapan hidup 73,8 tahun'],
    ['#/pendidikan', 'Pendidikan', 'Melek huruf ±96,5%'],
    ['#/daerah', 'Daerah', '12 provinsi terbesar'],
    ['#/data', 'Tabel data', 'Seri 2015–2024'],
  ];
  return `<section class="card"><h2>Jelajahi statistik</h2><ul class="nav-cards">${items.map(([href, t, d]) => `<li><a href="${href}"><strong>${esc(t)}</strong><span>${esc(d)}</span></a></li>`).join('')}</ul></section>`;
}

export function homeView(state) {
  const year = state.year;
  const pop = POPULATION.find((p) => p.year === year);
  const gdp = GDP_GROWTH.find((p) => p.year === year);
  const chart = state.chartKind === 'garis'
    ? lineChart(popPoints(), { title: 'Penduduk Indonesia 2015–2024', highlightYear: yearOf(pop), format: (v) => `${fmtDec(v)} jt` })
    : barChart(popPoints(), { title: 'Penduduk Indonesia 2015–2024', highlightYear: yearOf(pop), format: (v) => `${fmtDec(v)} jt` });
  const top5 = [...PROVINCES].slice(0, 5);
  return `<section class="hero"><p class="eyebrow">Statistik nasional · Indonesia</p>
<h1>Indonesia dalam angka</h1>
<p class="lede">Penduduk, ekonomi, kesehatan, dan pendidikan Indonesia — angka resmi dengan sumber dan tahunnya, diperbarui dari publikasi BPS dan kementerian.</p>
<p class="hero-meta">Luas ${fmtInt(COUNTRY.areaKm2)} km² · ${COUNTRY.provinces} provinsi · Mata uang ${esc(COUNTRY.currency)}</p></section>
<section class="kpi-grid">${FACTS_2024.map(kpiCard).join('')}</section>
${chartCard('Penduduk 2015–2024', 'Juta jiwa, pertengahan tahun (BPS). Pilih tahun untuk menyorot batangnya; angka kartu di bawah ikut berubah.',
  chart,
  `<div class="controls"><label>Tahun <select id="year-select" aria-label="Pilih tahun">${yearOptions(year)}</select></label><span class="seg" role="group" aria-label="Jenis grafik"><button type="button" data-chart="batang" class="${state.chartKind === 'batang' ? 'on' : ''}">Batang</button><button type="button" data-chart="garis" class="${state.chartKind === 'garis' ? 'on' : ''}">Garis</button></span><span class="year-readout">Tahun ${year}: penduduk ${fmtDec(pop.value)} juta jiwa · PDB tumbuh ${fmtDec(gdp.value)}%</span></div>`)}
${sourceLine('BPS, Statistik Indonesia 2024 dan publikasi Sensus Penduduk 2020.')}
${chartCard('Pertumbuhan ekonomi 2015–2024', 'Pertumbuhan PDB riil, % per tahun (BPS). Kontraksi 2020 adalah dampak pandemi COVID-19.',
  barChart(GDP_GROWTH.map((p) => ({ label: yearOf(p), value: p.value })), { title: 'Pertumbuhan PDB 2015–2024', format: (v) => `${fmtDec(v)}%` }))}
${sourceLine('BPS, Berita Resmi Statistik, Februari 2025.')}
<section class="card"><h2>Provinsi berpenduduk terbanyak</h2><p>Lima provinsi teratas menampung lebih dari separuh penduduk Indonesia.</p>
<table class="tbl"><thead><tr><th>Provinsi</th><th>Penduduk</th><th>Pangsa nasional</th><th></th></tr></thead><tbody>
${top5.map((p) => `<tr><td>${esc(p.name)}</td><td>${fmtDec(p.population)} jt</td><td>${fmtDec(shareOfNational(p))}%</td><td><a href="#/daerah/${esc(p.slug)}">Lihat →</a></td></tr>`).join('')}
</tbody></table><p><a href="#/daerah">Lihat semua 12 provinsi terbesar →</a></p></section>
${navCards()}`;
}

export function populationView(state) {
  const year = state.year;
  const pop = POPULATION.find((p) => p.year === year);
  const prev = POPULATION.find((p) => p.year === year - 1);
  const growth = prev ? ((pop.value - prev.value) / prev.value) * 100 : 0;
  const chart = state.chartKind === 'garis'
    ? lineChart(popPoints(), { title: 'Penduduk Indonesia 2015–2024', highlightYear: yearOf(pop), format: (v) => `${fmtDec(v)} jt` })
    : barChart(popPoints(), { title: 'Penduduk Indonesia 2015–2024', highlightYear: yearOf(pop), format: (v) => `${fmtDec(v)} jt` });
  return `<p class="crumb"><a href="#/">Beranda</a> / Penduduk</p>
<h1>Penduduk</h1><p class="lede">Indonesia adalah negara berpenduduk terbesar keempat di dunia. Penduduk tumbuh sekitar 1% per tahun dan terkonsentrasi di Pulau Jawa.</p>
<section class="kpi-grid">
<article class="kpi"><p class="kpi-label">Penduduk ${year}</p><p class="kpi-value">${fmtDec(pop.value)} jt</p><p class="kpi-note">BPS, pertengahan ${year}</p><p class="kpi-detail">${prev ? `Naik ${fmtDec(pop.value - prev.value)} juta jiwa dari ${year - 1} (+${fmtDec(growth)}%).` : ''}</p></article>
<article class="kpi"><p class="kpi-label">Kepadatan ${year}</p><p class="kpi-value">${fmtInt((pop.value * 1000000) / COUNTRY.areaKm2)} / km²</p><p class="kpi-note">BPS, 2024</p><p class="kpi-detail">Jawa jauh lebih padat: DKI Jakarta ±16.000 jiwa/km².</p></article>
<article class="kpi"><p class="kpi-label">Rasio ketergantungan</p><p class="kpi-value">±45,0</p><p class="kpi-note">BPS, 2024</p><p class="kpi-detail">Setiap 100 penduduk usia kerja menanggung ±45 penduduk nonproduktif.</p></article>
<article class="kpi"><p class="kpi-label">Penduduk usia kerja</p><p class="kpi-value">69,0%</p><p class="kpi-note">BPS, 2024</p><p class="kpi-detail">Usia 15–64 tahun; Indonesia menikmati bonus demografi.</p></article>
</section>
${chartCard('Penduduk 2015–2024', 'Juta jiwa, pertengahan tahun (BPS).',
  chart,
  `<div class="controls"><label>Tahun <select id="year-select" aria-label="Pilih tahun">${yearOptions(year)}</select></label><span class="seg" role="group" aria-label="Jenis grafik"><button type="button" data-chart="batang" class="${state.chartKind === 'batang' ? 'on' : ''}">Batang</button><button type="button" data-chart="garis" class="${state.chartKind === 'garis' ? 'on' : ''}">Garis</button></span></div>`)}
${chartCard('Struktur umur 2024', 'Pangsa penduduk menurut kelompok umur (BPS, perkiraan).',
  hbarChart(AGE_GROUPS.map((g) => ({ label: g.group, value: g.share })), { title: 'Struktur umur 2024', format: (v) => fmtPct(v, 1) }))}
${sourceLine('BPS, Sensus Penduduk 2020 dan Proyeksi Penduduk 2020–2050.')}
<p><a href="#/daerah">Lihat penduduk per provinsi →</a></p>`;
}

export function economyView() {
  return `<p class="crumb"><a href="#/">Beranda</a> / Ekonomi</p>
<h1>Ekonomi</h1><p class="lede">PDB Indonesia 2024 mencapai Rp22.139 triliun — ekonomi terbesar di Asia Tenggara — dengan pertumbuhan stabil di atas 5% sejak 2022.</p>
<section class="kpi-grid">
<article class="kpi"><p class="kpi-label">PDB 2024</p><p class="kpi-value">Rp22.139 T</p><p class="kpi-note">BPS, 2024</p><p class="kpi-detail">Sekitar US$1,40 triliun.</p></article>
<article class="kpi"><p class="kpi-label">Pertumbuhan 2024</p><p class="kpi-value">5,03%</p><p class="kpi-note">BPS, 2024</p><p class="kpi-detail">Konsumsi rumah tangga tumbuh 4,94%.</p></article>
<article class="kpi"><p class="kpi-label">Ekspor 2024</p><p class="kpi-value">US$264,7 M</p><p class="kpi-note">BPS, 2024</p><p class="kpi-detail">Surplus dagang US$31,0 miliar.</p></article>
<article class="kpi"><p class="kpi-label">Inflasi 2024</p><p class="kpi-value">1,57%</p><p class="kpi-note">BPS, 2024</p><p class="kpi-detail">Terendah dalam satu dekade; sasaran Bank Indonesia 2,5% ±1%.</p></article>
</section>
${chartCard('Pertumbuhan PDB 2015–2024', 'PDB riil, % per tahun (BPS).',
  barChart(GDP_GROWTH.map((p) => ({ label: yearOf(p), value: p.value })), { title: 'Pertumbuhan PDB', format: (v) => `${fmtDec(v)}%` }))}
${chartCard('PDB menurut lapangan usaha, 2024', 'Pangsa terhadap PDB, % (BPS, dibulatkan).',
  hbarChart(SECTORS.map((s) => ({ label: s.name, value: s.share })), { title: 'Pangsa PDB menurut sektor', format: (v) => fmtPct(v, 1) }))}
${chartCard('Ekspor dan impor 2015–2024', 'Miliar dolar AS (BPS). Indonesia surplus dagang setiap tahun sejak 2020.',
  groupedBarChart(TRADE.map((t) => ({ label: yearOf(t), a: t.exports, b: t.imports })), { title: 'Ekspor dan impor', labelA: 'Ekspor', labelB: 'Impor', format: (v) => fmtInt(v) }))}
${chartCard('Inflasi 2015–2024', 'Inflasi tahun kalender, % (BPS). Lonjakan 2022 mengikuti kenaikan harga BBM bersubsidi.',
  lineChart(INFLATION.map((p) => ({ label: yearOf(p), value: p.value })), { title: 'Inflasi', format: (v) => `${fmtDec(v)}%` }))}
${sourceLine('BPS, Berita Resmi Statistik (PDB, perdagangan, inflasi), 2015–2025.')}
<p><a href="#/data">Lihat tabel data ekonomi 2015–2024 →</a></p>`;
}

function factList(items) {
  return `<ul class="facts">${items.map((f) => `<li><article class="kpi"><p class="kpi-label">${esc(f.label)}</p><p class="kpi-value">${esc(f.value)}</p><p class="kpi-note">${esc(f.source)}</p><p class="kpi-detail">${esc(f.note)}</p></article></li>`).join('')}</ul>`;
}

export function healthView() {
  return `<p class="crumb"><a href="#/">Beranda</a> / Kesehatan</p>
<h1>Kesehatan</h1><p class="lede">Harapan hidup naik, stunting turun, dan hampir seluruh penduduk kini terdaftar dalam jaminan kesehatan nasional.</p>
${factList(HEALTH)}
${chartCard('Kemiskinan 2015–2024', 'Penduduk miskin, % (BPS, Maret). Kemiskinan turun hampir setiap tahun, kecuali saat pandemi.',
  lineChart(POVERTY.map((p) => ({ label: yearOf(p), value: p.value })), { title: 'Kemiskinan', format: (v) => `${fmtDec(v)}%` }))}
${sourceLine('BPS; Kementerian Kesehatan (SSGI); BPJS Kesehatan.')}
<p><a href="#/pendidikan">Lanjut ke pendidikan →</a></p>`;
}

export function educationView() {
  return `<p class="crumb"><a href="#/">Beranda</a> / Pendidikan</p>
<h1>Pendidikan</h1><p class="lede">Hampir semua anak usia sekolah dasar bersekolah; tantangan berikutnya adalah mutu dan akses pendidikan tinggi di luar Jawa.</p>
${factList(EDUCATION)}
${chartCard('Pengangguran terbuka 2015–2024', 'Tingkat pengangguran terbuka, % (BPS, Februari). Pendidikan vokasi dan lapangan kerja formal menjadi penentunya.',
  lineChart(UNEMPLOYMENT.map((p) => ({ label: yearOf(p), value: p.value })), { title: 'Pengangguran terbuka', format: (v) => `${fmtDec(v)}%` }))}
${sourceLine('BPS; Kemendikbudristek.')}
<section class="card"><h2>Konektivitas dan energi</h2><p>Infrastruktur yang menopang belajar dan bekerja dari mana saja.</p>${factList(CONNECTIVITY)}</section>
<p><a href="#/data">Lihat tabel data lengkap →</a></p>`;
}

export function regionsView(state) {
  const q = (state.query || '').toLowerCase();
  let rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  const key = state.sortKey;
  const dir = state.sortDir === 'desc' ? -1 : 1;
  rows = [...rows].sort((a, b) => {
    const va = key === 'density' ? density(a) : key === 'area' ? a.area : key === 'share' ? shareOfNational(a) : a.population;
    const vb = key === 'density' ? density(b) : key === 'area' ? b.area : key === 'share' ? shareOfNational(b) : b.population;
    return (va - vb) * dir;
  });
  const sortBtn = (k, label) => `<button type="button" data-sort="${k}" class="${key === k ? 'on' : ''}">${label}${key === k ? (dir === 1 ? ' ↑' : ' ↓') : ''}</button>`;
  return `<p class="crumb"><a href="#/">Beranda</a> / Daerah</p>
<h1>Daerah</h1><p class="lede">Dua belas provinsi berpenduduk terbanyak — 12 dari 38 provinsi — menampung ${fmtDec(PROVINCES.reduce((s, p) => s + p.population, 0))} juta jiwa, sekitar ${fmtDec((PROVINCES.reduce((s, p) => s + p.population, 0) / NATIONAL_POPULATION_2024) * 100)}% penduduk Indonesia.</p>
<div class="controls"><label>Cari provinsi <input id="province-search" type="search" value="${esc(state.query || '')}" placeholder="mis. Jawa, Sumatera…" aria-label="Cari provinsi"></label>
<span class="seg" role="group" aria-label="Urutkan">${sortBtn('population', 'Penduduk')}${sortBtn('density', 'Kepadatan')}${sortBtn('area', 'Luas')}${sortBtn('share', 'Pangsa')}</span></div>
<table class="tbl"><thead><tr><th>Provinsi</th><th>Ibu kota</th><th>Penduduk (jt)</th><th>Luas (km²)</th><th>Kepadatan (/km²)</th><th>Pangsa</th><th></th></tr></thead><tbody>
${rows.length ? rows.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.capital)}</td><td>${fmtDec(p.population)}</td><td>${fmtInt(p.area)}</td><td>${fmtInt(density(p))}</td><td>${fmtDec(shareOfNational(p))}%</td><td><a href="#/daerah/${esc(p.slug)}">Detail →</a></td></tr>`).join('') : `<tr><td colspan="7">Tidak ada provinsi yang cocok dengan “${esc(state.query || '')}”. <a href="#/daerah">Tampilkan semua</a>.</td></tr>`}
</tbody></table>
${sourceLine('BPS, proyeksi penduduk pertengahan 2024; luas wilayah menurut publikasi BPS provinsi.')}
<p>Angka 26 provinsi lainnya ada di publikasi resmi BPS — lihat <a href="#/tentang">Tentang &amp; sumber</a>.</p>`;
}

export function regionDetailView(slug) {
  const p = PROVINCES.find((x) => x.slug === slug);
  if (!p) return missingView(`provinsi “${slug}”`);
  const others = [...PROVINCES].filter((x) => x.slug !== slug).slice(0, 5);
  return `<p class="crumb"><a href="#/">Beranda</a> / <a href="#/daerah">Daerah</a> / ${esc(p.name)}</p>
<h1>${esc(p.name)}</h1><p class="lede">Ibu kota: ${esc(p.capital)}. Salah satu dari 12 provinsi berpenduduk terbanyak di Indonesia.</p>
<section class="kpi-grid">
<article class="kpi"><p class="kpi-label">Penduduk 2024</p><p class="kpi-value">${fmtDec(p.population)} jt</p><p class="kpi-note">BPS, 2024</p><p class="kpi-detail">${fmtDec(shareOfNational(p))}% dari penduduk Indonesia.</p></article>
<article class="kpi"><p class="kpi-label">Luas wilayah</p><p class="kpi-value">${fmtInt(p.area)} km²</p><p class="kpi-note">BPS, 2024</p><p class="kpi-detail">${fmtDec((p.area / COUNTRY.areaKm2) * 100)}% dari luas Indonesia.</p></article>
<article class="kpi"><p class="kpi-label">Kepadatan</p><p class="kpi-value">${fmtInt(density(p))} / km²</p><p class="kpi-note">Dihitung dari angka di atas</p><p class="kpi-detail">Rata-rata nasional: ${fmtInt((NATIONAL_POPULATION_2024 * 1000000) / COUNTRY.areaKm2)} jiwa/km².</p></article>
</section>
${chartCard(`Penduduk ${p.name} dibanding provinsi lain`, 'Juta jiwa, 2024 (BPS).',
  hbarChart([{ label: p.name, value: p.population, color: '#d97706' }, ...others.map((o) => ({ label: o.name, value: o.population }))], { title: 'Penduduk provinsi', format: (v) => `${fmtDec(v)} jt` }))}
${sourceLine('BPS, proyeksi penduduk pertengahan 2024.')}
<p><a href="#/daerah">← Kembali ke daftar provinsi</a></p>`;
}

export function dataView(state) {
  const year = state.year;
  const row = (label, series, fmt) => {
    const cells = series.map((p) => `<td${p.year === year ? ' class="hl"' : ''}>${fmt(p.value)}</td>`).join('');
    return `<tr><th scope="row">${esc(label)}</th>${cells}</tr>`;
  };
  const years = POPULATION.map((p) => `<th scope="col"${p.year === year ? ' class="hl"' : ''}>${p.year}</th>`).join('');
  const tradeRow = (label, key) => {
    const cells = TRADE.map((t) => `<td${t.year === year ? ' class="hl"' : ''}>${fmtDec(t[key], 1)}</td>`).join('');
    return `<tr><th scope="row">${esc(label)}</th>${cells}</tr>`;
  };
  return `<p class="crumb"><a href="#/">Beranda</a> / Data</p>
<h1>Tabel data</h1><p class="lede">Seri tahunan 2015–2024 dalam satu tabel. Pilih tahun untuk menyorot kolomnya.</p>
<div class="controls"><label>Tahun sorotan <select id="year-select" aria-label="Pilih tahun">${yearOptions(year)}</select></label></div>
<div class="table-scroll"><table class="tbl wide"><thead><tr><th scope="col">Indikator</th>${years}</tr></thead><tbody>
${row('Penduduk (juta jiwa)', POPULATION, (v) => fmtDec(v))}
${row('Pertumbuhan PDB (%/thn)', GDP_GROWTH, (v) => fmtDec(v))}
${row('Inflasi (%/thn)', INFLATION, (v) => fmtDec(v))}
${row('Kemiskinan (% penduduk)', POVERTY, (v) => fmtDec(v))}
${row('Pengangguran terbuka (%)', UNEMPLOYMENT, (v) => fmtDec(v))}
${tradeRow('Ekspor (miliar US$)', 'exports')}
${tradeRow('Impor (miliar US$)', 'imports')}
</tbody></table></div>
${sourceLine('BPS: penduduk (proyeksi & sensus), PDB, IHK, kemiskinan Maret, TPT Februari, perdagangan. Angka dibulatkan; lihat publikasi resmi untuk angka pasti.')}
<p><a href="#/tentang">Tentang sumber dan metode →</a></p>`;
}

export function aboutView() {
  return `<p class="crumb"><a href="#/">Beranda</a> / Tentang</p>
<h1>Tentang NusaStats</h1><p class="lede">NusaStats adalah situs statistik nasional independen tentang Indonesia — bukan situs resmi pemerintah. Angka-angka di sini dikutip dari publikasi resmi dan dicantumkan sumber beserta tahunnya di setiap halaman.</p>
<section class="card"><h2>Metode</h2><ul class="bullets">
<li>Angka penduduk memakai estimasi pertengahan tahun BPS; 2020 adalah tahun sensus.</li>
<li>Angka yang dibulatkan ditandai dengan ≈ atau “±”; tabel data memakai satu desimal.</li>
<li>Kepadatan dan pangsa dihitung dari angka yang ditampilkan di halaman yang sama.</li>
<li>Situs ini statis dan bekerja tanpa jaringan: semua angka tersimpan di berkasnya sendiri.</li>
</ul></section>
<section class="card"><h2>Sumber</h2><table class="tbl"><thead><tr><th>Sumber</th><th>Untuk angka</th><th>Situs</th></tr></thead><tbody>
${SOURCES.map((s) => `<tr><td>${esc(s.name)}</td><td>${esc(s.what)}</td><td>${esc(s.url)}</td></tr>`).join('')}
</tbody></table></section>
<section class="card"><h2>Catatan</h2><p>Angka dapat berbeda sedikit dengan publikasi terbaru karena revisi BPS. Untuk keputusan resmi, periksa publikasi sumbernya. NusaStats tidak berafiliasi dengan BPS atau instansi pemerintah mana pun.</p></section>`;
}

export function missingView(what = 'halaman ini') {
  return `<h1>Tidak ditemukan</h1><p>Tidak ada ${esc(what)} di situs ini.</p><p><a href="#/">Kembali ke beranda</a></p>`;
}
