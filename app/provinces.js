// Dua belas provinsi berpenduduk terbanyak, 2024 (BPS, perkiraan pertengahan tahun; luas dalam km²).
// Kepadatan dihitung dari angka-angka itu. Halaman daerah menampilkan provinsi-provinsi ini beserta
// halamannya masing-masing; provinsi lain dirujuk di halaman Tentang lewat publikasi BPS.

export const PROVINCES = [
  { slug: 'jawa-barat', name: 'Jawa Barat', population: 50.4, area: 37040, capital: 'Bandung' },
  { slug: 'jawa-timur', name: 'Jawa Timur', population: 41.8, area: 47803, capital: 'Surabaya' },
  { slug: 'jawa-tengah', name: 'Jawa Tengah', population: 37.9, area: 32801, capital: 'Semarang' },
  { slug: 'sumatera-utara', name: 'Sumatera Utara', population: 15.6, area: 72981, capital: 'Medan' },
  { slug: 'banten', name: 'Banten', population: 12.4, area: 9663, capital: 'Serang' },
  { slug: 'dki-jakarta', name: 'DKI Jakarta', population: 10.7, area: 664, capital: 'Jakarta' },
  { slug: 'sulawesi-selatan', name: 'Sulawesi Selatan', population: 9.5, area: 46717, capital: 'Makassar' },
  { slug: 'lampung', name: 'Lampung', population: 9.3, area: 35376, capital: 'Bandar Lampung' },
  { slug: 'sumatera-selatan', name: 'Sumatera Selatan', population: 8.9, area: 91592, capital: 'Palembang' },
  { slug: 'riau', name: 'Riau', population: 6.6, area: 87024, capital: 'Pekanbaru' },
  { slug: 'sumatera-barat', name: 'Sumatera Barat', population: 6.0, area: 42013, capital: 'Padang' },
  { slug: 'kalimantan-barat', name: 'Kalimantan Barat', population: 5.8, area: 147307, capital: 'Pontianak' },
];

export const NATIONAL_POPULATION_2024 = 281.6;

export function density(p) {
  return Math.round((p.population * 1000000) / p.area);
}

export function shareOfNational(p) {
  return (p.population / NATIONAL_POPULATION_2024) * 100;
}
