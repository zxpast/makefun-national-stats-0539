// Angka-angka Indonesia. Setiap angka memakai sumber dan tahunnya sendiri; angka yang dibulatkan
// ditandai dengan ≈ di tampilan. Sumber utama: BPS (Badan Pusat Statistik), Bank Dunia, APJII,
// Kemenkes, Kemendikbudristek, ESDM, KLHK, BPJS Kesehatan. Lihat halaman Tentang untuk daftar lengkap.

export const COUNTRY = {
  name: 'Indonesia',
  areaKm2: 1904569,
  areaSource: 'BPS, 2024',
  provinces: 38,
  capital: 'Jakarta (ibu kota Nusantara: IKN)',
  currency: 'Rupiah (IDR)',
  language: 'Bahasa Indonesia',
};

// Penduduk pertengahan tahun, juta jiwa (BPS, hasil sensus & proyeksi).
export const POPULATION = [
  { year: 2015, value: 255.5 },
  { year: 2016, value: 258.7 },
  { year: 2017, value: 261.9 },
  { year: 2018, value: 265.0 },
  { year: 2019, value: 267.7 },
  { year: 2020, value: 270.2 },
  { year: 2021, value: 272.7 },
  { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
];

// Pertumbuhan PDB riil, % per tahun (BPS).
export const GDP_GROWTH = [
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
];

// Inflasi (IHK), % per tahun (BPS).
export const INFLATION = [
  { year: 2015, value: 3.35 },
  { year: 2016, value: 3.02 },
  { year: 2017, value: 3.61 },
  { year: 2018, value: 3.13 },
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Penduduk miskin, % (BPS, Maret tiap tahun).
export const POVERTY = [
  { year: 2015, value: 11.22 },
  { year: 2016, value: 10.86 },
  { year: 2017, value: 10.64 },
  { year: 2018, value: 9.82 },
  { year: 2019, value: 9.41 },
  { year: 2020, value: 9.78 },
  { year: 2021, value: 10.14 },
  { year: 2022, value: 9.54 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 9.03 },
];

// Pengangguran terbuka (TPT), % (BPS, Februari tiap tahun).
export const UNEMPLOYMENT = [
  { year: 2015, value: 5.81 },
  { year: 2016, value: 5.5 },
  { year: 2017, value: 5.33 },
  { year: 2018, value: 5.13 },
  { year: 2019, value: 5.01 },
  { year: 2020, value: 4.99 },
  { year: 2021, value: 6.26 },
  { year: 2022, value: 5.83 },
  { year: 2023, value: 5.45 },
  { year: 2024, value: 4.82 },
];

// Perdagangan luar negeri, miliar dolar AS (BPS).
export const TRADE = [
  { year: 2015, exports: 150.4, imports: 142.7 },
  { year: 2016, exports: 145.2, imports: 135.7 },
  { year: 2017, exports: 168.8, imports: 156.9 },
  { year: 2018, exports: 180.0, imports: 188.7 },
  { year: 2019, exports: 167.7, imports: 171.3 },
  { year: 2020, exports: 163.2, imports: 141.6 },
  { year: 2021, exports: 231.6, imports: 196.2 },
  { year: 2022, exports: 291.9, imports: 237.4 },
  { year: 2023, exports: 258.8, imports: 221.9 },
  { year: 2024, exports: 264.7, imports: 233.7 },
];

// Pangsa PDB menurut lapangan usaha, % (BPS, 2024, dibulatkan).
export const SECTORS = [
  { name: 'Industri pengolahan', share: 18.7 },
  { name: 'Perdagangan', share: 13.0 },
  { name: 'Pertanian, kehutanan, perikanan', share: 12.5 },
  { name: 'Konstruksi', share: 9.9 },
  { name: 'Informasi dan komunikasi', share: 7.6 },
  { name: 'Pertambangan dan penggalian', share: 7.3 },
  { name: 'Lapangan usaha lainnya', share: 31.0 },
];

// Struktur umur penduduk 2024, % (BPS, perkiraan).
export const AGE_GROUPS = [
  { group: '0–14 tahun', share: 24.2 },
  { group: '15–64 tahun', share: 69.0 },
  { group: '65 tahun ke atas', share: 6.8 },
];

export const FACTS_2024 = [
  { label: 'Penduduk', value: '281,6 jt', note: 'pertengahan 2024 · BPS', detail: 'Naik dari 270,2 juta pada sensus 2020.' },
  { label: 'Luas wilayah', value: '1.904.569 km²', note: 'BPS, 2024', detail: 'Negara kepulauan: ±17.500 pulau, 38 provinsi.' },
  { label: 'PDB', value: 'Rp22.139 T', note: 'BPS, 2024', detail: 'Sekitar US$1,40 triliun; tumbuh 5,03% pada 2024.' },
  { label: 'PDB per kapita', value: 'Rp78,6 jt', note: 'BPS, 2024', detail: 'Sekitar US$4.960 per orang per tahun.' },
  { label: 'Pengangguran', value: '4,82%', note: 'BPS, Feb 2024', detail: 'Tingkat pengangguran terbuka; terendah sejak 2019.' },
  { label: 'Kemiskinan', value: '9,03%', note: 'BPS, Mar 2024', detail: 'Sekitar 25,22 juta penduduk miskin.' },
  { label: 'Inflasi', value: '1,57%', note: 'BPS, 2024', detail: 'Inflasi tahun kalender, terendah dalam satu dekade.' },
  { label: 'Harapan hidup', value: '73,8 thn', note: 'BPS, 2024', detail: 'Perempuan ±75,9 tahun; laki-laki ±72,0 tahun.' },
];

export const HEALTH = [
  { label: 'Angka harapan hidup', value: '73,8 tahun', source: 'BPS, 2024', note: 'Naik dari 71,0 tahun pada 2015.' },
  { label: 'Balita stunting', value: '21,5%', source: 'SSGI Kemenkes, 2023', note: 'Turun dari 24,4% pada 2021 dan 21,6% pada 2022.' },
  { label: 'Kematian bayi', value: '±16,9 / 1.000', source: 'BPS, 2023', note: 'Per 1.000 kelahiran hidup, perkiraan.' },
  { label: 'Peserta JKN', value: '98,2%', source: 'BPJS Kesehatan, 2024', note: 'Penduduk terdaftar jaminan kesehatan nasional.' },
  { label: 'Puskesmas', value: '±10.400', source: 'Kemenkes, 2023', note: 'Unit layanan kesehatan primer di seluruh kabupaten/kota.' },
  { label: 'Rasio gini', value: '0,379', source: 'BPS, Mar 2024', note: 'Ketimpangan pengeluaran; turun dari 0,381 pada 2023.' },
];

export const EDUCATION = [
  { label: 'Melek huruf (15+)', value: '±96,5%', source: 'BPS, 2023', note: 'Angka melek huruf penduduk usia 15 tahun ke atas.' },
  { label: 'Rata-rata lama sekolah', value: '9,0 tahun', source: 'BPS, 2024', note: 'Penduduk usia 25 tahun ke atas.' },
  { label: 'Harapan lama sekolah', value: '13,2 tahun', source: 'BPS, 2024', note: 'Anak usia 7 tahun diperkirakan bersekolah selama itu.' },
  { label: 'Partisipasi sekolah 7–12 thn', value: '±99,3%', source: 'BPS, 2024', note: 'Anak usia sekolah dasar yang bersekolah.' },
  { label: 'APK perguruan tinggi', value: '±31,5%', source: 'Kemendikbudristek, 2023', note: 'Angka partisipasi kasar pendidikan tinggi.' },
  { label: 'Perguruan tinggi', value: '±4.500', source: 'Kemendikbudristek, 2024', note: 'Perguruan tinggi negeri dan swasta di seluruh Indonesia.' },
];

export const CONNECTIVITY = [
  { label: 'Pengguna internet', value: '221,6 jt', source: 'APJII, 2024', note: '79,5% penduduk terhubung ke internet.' },
  { label: 'Rasio elektrifikasi', value: '99,8%', source: 'ESDM, 2023', note: 'Rumah tangga dengan akses listrik.' },
  { label: 'Energi baru terbarukan', value: '±19%', source: 'ESDM, 2024', note: 'Pangsa EBT dalam bauran energi primer.' },
  { label: 'Kawasan hutan', value: '120,6 jt ha', source: 'KLHK, 2023', note: 'Luas kawasan hutan yang ditetapkan pemerintah.' },
];

export const SOURCES = [
  { name: 'Badan Pusat Statistik (BPS)', what: 'Penduduk, PDB, inflasi, kemiskinan, pengangguran, perdagangan, harapan hidup, pendidikan', url: 'bps.go.id' },
  { name: 'Bank Dunia', what: 'Perbandingan antarnegara dan seri historis PDB per kapita', url: 'worldbank.org' },
  { name: 'APJII', what: 'Survei penetrasi internet Indonesia 2024', url: 'apjii.or.id' },
  { name: 'Kementerian Kesehatan', what: 'Stunting (SSGI), puskesmas', url: 'kemkes.go.id' },
  { name: 'Kemendikbudristek', what: 'Partisipasi pendidikan tinggi, jumlah perguruan tinggi', url: 'kemdikbud.go.id' },
  { name: 'Kementerian ESDM', what: 'Rasio elektrifikasi, bauran energi baru terbarukan', url: 'esdm.go.id' },
  { name: 'KLHK', what: 'Luas kawasan hutan', url: 'menlhk.go.id' },
  { name: 'BPJS Kesehatan', what: 'Cakupan peserta JKN', url: 'bpjs-kesehatan.go.id' },
];
