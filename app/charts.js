// Grafik SVG buatan tangan (tanpa pustaka): batang, garis, batang mendatar, dan batang berkelompok.
// Semua grafik memakai viewBox sehingga mengecil rapi di layar telepon. Nilai ditulis dengan format Indonesia.

export function fmtInt(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function fmtDec(n, digits = 1) {
  return n.toFixed(digits).replace('.', ',');
}

export function fmtPct(n, digits = 2) {
  return `${fmtDec(n, digits)}%`;
}

const C = {
  teal: '#0e6b5c',
  amber: '#d97706',
  slate: '#5b6b66',
  light: '#cfe3dc',
  grid: '#e3e0d5',
  ink: '#14261f',
};

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

// Grafik batang vertikal. points: [{label, value}]. highlightYear menandai satu batang.
export function barChart(points, opts = {}) {
  const w = opts.width || 720;
  const h = opts.height || 300;
  const padL = 56;
  const padB = 34;
  const padT = 18;
  const values = points.map((p) => p.value);
  const max = Math.max(...values);
  const min = Math.min(0, ...values);
  const span = max - min || 1;
  const innerW = w - padL - 12;
  const innerH = h - padT - padB;
  const slot = innerW / points.length;
  const barW = Math.min(42, slot * 0.62);
  const y = (v) => padT + ((max - v) / span) * innerH;
  const zeroY = y(0);
  const ticks = 4;
  let grid = '';
  for (let i = 0; i <= ticks; i++) {
    const v = min + (span * i) / ticks;
    const yy = y(v);
    grid += `<line x1="${padL}" y1="${yy}" x2="${w - 12}" y2="${yy}" stroke="${C.grid}" stroke-width="1"/><text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="${C.slate}">${esc(opts.format ? opts.format(v) : fmtDec(v))}</text>`;
  }
  const bars = points
    .map((p, i) => {
      const x = padL + i * slot + (slot - barW) / 2;
      const top = y(Math.max(p.value, 0));
      const bottom = p.value < 0 ? zeroY : y(p.value);
      const height = Math.abs(zeroY - y(p.value));
      const hot = opts.highlightYear === p.label;
      const fill = p.value < 0 ? C.amber : hot ? C.amber : C.teal;
      const label = `<text x="${x + barW / 2}" y="${h - 10}" text-anchor="middle" font-size="11" fill="${C.slate}">${esc(p.label)}</text>`;
      // Nilai negatif ditulis di dalam batang (teks putih), supaya tidak terpotong di bawah grafik.
      const val = p.value < 0
        ? `<text x="${x + barW / 2}" y="${(zeroY + 15).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${esc(opts.format ? opts.format(p.value) : fmtDec(p.value))}</text>`
        : `<text x="${x + barW / 2}" y="${(top - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${C.ink}">${esc(opts.format ? opts.format(p.value) : fmtDec(p.value))}</text>`;
      return `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${barW}" height="${Math.max(height, 1).toFixed(1)}" rx="3" fill="${fill}"/>${label}${val}`;
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.title || 'Grafik batang')}">${grid}${bars}</svg>`;
}

// Grafik garis. points: [{label, value}].
export function lineChart(points, opts = {}) {
  const w = opts.width || 720;
  const h = opts.height || 300;
  const padL = 56;
  const padB = 34;
  const padT = 18;
  const values = points.map((p) => p.value);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;
  const pad = span * 0.12;
  const top = max + pad;
  const bottom = min - pad;
  const innerW = w - padL - 12;
  const innerH = h - padT - padB;
  const x = (i) => padL + (i / (points.length - 1)) * innerW;
  const y = (v) => padT + ((top - v) / (top - bottom)) * innerH;
  const ticks = 4;
  let grid = '';
  for (let i = 0; i <= ticks; i++) {
    const v = bottom + ((top - bottom) * i) / ticks;
    const yy = y(v);
    grid += `<line x1="${padL}" y1="${yy}" x2="${w - 12}" y2="${yy}" stroke="${C.grid}" stroke-width="1"/><text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="${C.slate}">${esc(opts.format ? opts.format(v) : fmtDec(v))}</text>`;
  }
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const area = `${line} L${x(points.length - 1).toFixed(1)},${(padT + innerH).toFixed(1)} L${x(0).toFixed(1)},${(padT + innerH).toFixed(1)} Z`;
  const dots = points
    .map((p, i) => {
      const hot = opts.highlightYear === p.label;
      return `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="${hot ? 5 : 3.5}" fill="${hot ? C.amber : C.teal}" stroke="#fff" stroke-width="1.5"/><text x="${x(i).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="${C.slate}">${esc(p.label)}</text>`;
    })
    .join('');
  const labels = points
    .map((p, i) => `<text x="${x(i).toFixed(1)}" y="${(y(p.value) - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${C.ink}">${esc(opts.format ? opts.format(p.value) : fmtDec(p.value))}</text>`)
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.title || 'Grafik garis')}">${grid}<path d="${area}" fill="${C.light}" opacity="0.45"/><path d="${line}" fill="none" stroke="${C.teal}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${labels}${dots}</svg>`;
}

// Batang mendatar dengan label di kiri. rows: [{label, value}].
export function hbarChart(rows, opts = {}) {
  const w = opts.width || 720;
  const rowH = 34;
  const h = rowH * rows.length + 16;
  const padL = 150;
  const max = Math.max(...rows.map((r) => r.value));
  const bars = rows
    .map((r, i) => {
      const y = 8 + i * rowH;
      const bw = ((r.value / max) * (w - padL - 70)).toFixed(1);
      return `<text x="${padL - 10}" y="${y + 16}" text-anchor="end" font-size="12" fill="${C.ink}">${esc(r.label)}</text><rect x="${padL}" y="${y}" width="${bw}" height="20" rx="3" fill="${r.color || C.teal}"/><text x="${padL + Number(bw) + 8}" y="${y + 15}" font-size="12" font-weight="600" fill="${C.ink}">${esc(opts.format ? opts.format(r.value) : fmtDec(r.value))}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.title || 'Grafik batang mendatar')}">${bars}</svg>`;
}

// Batang berkelompok dua seri (mis. ekspor vs impor). points: [{label, a, b}].
export function groupedBarChart(points, opts = {}) {
  const w = opts.width || 720;
  const h = opts.height || 300;
  const padL = 56;
  const padB = 34;
  const padT = 18;
  const max = Math.max(...points.flatMap((p) => [p.a, p.b]));
  const innerW = w - padL - 12;
  const innerH = h - padT - padB;
  const slot = innerW / points.length;
  const barW = Math.min(26, slot * 0.3);
  const y = (v) => padT + ((max - v) / max) * innerH;
  const ticks = 4;
  let grid = '';
  for (let i = 0; i <= ticks; i++) {
    const v = (max * i) / ticks;
    const yy = y(v);
    grid += `<line x1="${padL}" y1="${yy}" x2="${w - 12}" y2="${yy}" stroke="${C.grid}" stroke-width="1"/><text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="11" fill="${C.slate}">${esc(opts.format ? opts.format(v) : fmtInt(v))}</text>`;
  }
  const bars = points
    .map((p, i) => {
      const cx = padL + i * slot + slot / 2;
      const a = `<rect x="${(cx - barW - 3).toFixed(1)}" y="${y(p.a).toFixed(1)}" width="${barW}" height="${(padT + innerH - y(p.a)).toFixed(1)}" rx="3" fill="${C.teal}"/>`;
      const b = `<rect x="${(cx + 3).toFixed(1)}" y="${y(p.b).toFixed(1)}" width="${barW}" height="${(padT + innerH - y(p.b)).toFixed(1)}" rx="3" fill="${C.amber}"/>`;
      return `${a}${b}<text x="${cx}" y="${h - 10}" text-anchor="middle" font-size="11" fill="${C.slate}">${esc(p.label)}</text>`;
    })
    .join('');
  const legend = `<g font-size="12" fill="${C.ink}"><rect x="${padL}" y="0" width="12" height="12" rx="2" fill="${C.teal}"/><text x="${padL + 17}" y="11">${esc(opts.labelA || 'A')}</text><rect x="${padL + 110}" y="0" width="12" height="12" rx="2" fill="${C.amber}"/><text x="${padL + 127}" y="11">${esc(opts.labelB || 'B')}</text></g>`;
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.title || 'Grafik batang berkelompok')}">${grid}${legend}${bars}</svg>`;
}
