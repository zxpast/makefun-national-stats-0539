// Router hash dan pengendali halaman. State (tahun sorotan, jenis grafik, pencarian, urutan)
// hidup di memori selama sesi; setiap perubahan me-render ulang halaman yang sedang dibuka.
//
//   #/                beranda
//   #/penduduk        penduduk
//   #/ekonomi         ekonomi
//   #/kesehatan       kesehatan
//   #/pendidikan      pendidikan
//   #/daerah          daftar provinsi
//   #/daerah/<slug>   detail satu provinsi
//   #/data            tabel data 2015-2024
//   #/tentang         tentang dan sumber
//
// window.__shotReady bernilai false selama halaman di-render dan true sesudahnya, supaya skrip
// screenshot tahu kapan menangkap layar.

import { aboutView, dataView, economyView, educationView, healthView, homeView, missingView, populationView, regionDetailView, regionsView } from './views.js';

const app = document.getElementById('app');

const state = {
  year: 2024,
  chartKind: 'batang',
  query: '',
  sortKey: 'population',
  sortDir: 'desc',
};

function currentRoute() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\//, '').split('/').filter(Boolean);
  return parts;
}

function render() {
  window.__shotReady = false;
  const [page, arg] = currentRoute();
  let html;
  let title = 'NusaStats — Statistik Indonesia';
  if (!page) {
    html = homeView(state);
    title = 'NusaStats — Statistik Indonesia';
  } else if (page === 'penduduk') {
    html = populationView(state);
    title = 'Penduduk | NusaStats';
  } else if (page === 'ekonomi') {
    html = economyView();
    title = 'Ekonomi | NusaStats';
  } else if (page === 'kesehatan') {
    html = healthView();
    title = 'Kesehatan | NusaStats';
  } else if (page === 'pendidikan') {
    html = educationView();
    title = 'Pendidikan | NusaStats';
  } else if (page === 'daerah' && arg) {
    html = regionDetailView(decodeURIComponent(arg));
    title = 'Daerah | NusaStats';
  } else if (page === 'daerah') {
    html = regionsView(state);
    title = 'Daerah | NusaStats';
  } else if (page === 'data') {
    html = dataView(state);
    title = 'Tabel data | NusaStats';
  } else if (page === 'tentang') {
    html = aboutView();
    title = 'Tentang | NusaStats';
  } else {
    html = missingView();
    title = 'Tidak ditemukan | NusaStats';
  }
  document.title = title;
  app.innerHTML = html;
  wireControls();
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#/${page || ''}`);
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wireControls() {
  const yearSelect = document.getElementById('year-select');
  if (yearSelect) {
    yearSelect.addEventListener('change', () => {
      state.year = Number(yearSelect.value);
      render();
    });
  }
  document.querySelectorAll('[data-chart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.chartKind = btn.getAttribute('data-chart');
      render();
    });
  });
  document.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-sort');
      if (state.sortKey === key) {
        state.sortDir = state.sortDir === 'desc' ? 'asc' : 'desc';
      } else {
        state.sortKey = key;
        state.sortDir = 'desc';
      }
      render();
    });
  });
  const search = document.getElementById('province-search');
  if (search) {
    search.addEventListener('input', () => {
      state.query = search.value;
      const pos = search.selectionStart;
      render();
      const again = document.getElementById('province-search');
      if (again) {
        again.focus();
        again.setSelectionRange(pos, pos);
      }
    });
  }
}

window.addEventListener('hashchange', render);
render();
