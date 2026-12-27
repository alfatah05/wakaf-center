import { wakif } from './data.js';

const rp = n => 'Rp' + Math.round(n).toLocaleString('id-ID');
const I = n => `<i data-lucide="${n}"></i>`;
const BLN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const KUNCI = 'wakifSaya';

export function wakifTersimpan() {
  const raw = sessionStorage.getItem(KUNCI);
  if (raw == null || raw === '') return -1;
  const n = Number(raw);
  return Number.isInteger(n) && wakif[n] ? n : -1;
}

export function simpanWakif(i) {
  sessionStorage.setItem(KUNCI, String(i));
}

function head(judul) {
  return `<header class="dash-head"><a class="ic" href="#" aria-label="Kembali">${I('chevron-left')}</a><h1>${judul}</h1><span class="ic kosong"></span></header>`;
}

export function masukHTML() {
  return `<div class="dash">${head('Dashboard wakif')}<p class="dash-lead">Pilih nama yang sudah tercatat. Belum ada kata sandi, jadi jangan anggap halaman ini terkunci.</p><div class="list">${wakif.map((w, i) => `<button type="button" data-wakif="${i}"><span class="grow"><b>${w[0]}</b><small>${w[1]} · ${w[2]} m²</small></span>${I('chevron-right')}</button>`).join('')}</div></div>`;
}

export function sayaHTML(i) {
  const [n, a, luas, k, t] = wakif[i];
  const dur = 12;
  const ke = 1;
  const h = [['20 Desember 2026', 'Tunai', t]];
  const p = Math.round(t / k * 100);
  const setor = Array.from({ length: Math.min(ke, dur) }, (_, idx) => {
    const d = new Date(2026, 11 - (ke - 1) + idx, 1);
    const b = BLN[d.getMonth()] + ' ' + d.getFullYear();
    const n = h.reduce((s, [tg, , v]) => tg.endsWith(b) ? s + v : s, 0);
    return `<tr><td>${idx + 1}</td><td>${b}</td><td class="kanan">${n ? rp(n) : '-'}</td></tr>`;
  }).join('');
  return `<div class="dash">${head(n)}<section class="box"><dl class="info">${[
    ['Nama', n],
    ['Alamat', a],
    ['Total wakaf (m²)', String(luas)],
    ['Nominal (Rp)', k.toLocaleString('id-ID')],
    ['Masa angsur', dur + ' bulan'],
    ['Estimasi angsuran', Math.round(k / dur).toLocaleString('id-ID') + '/bln'],
  ].map(([j, v]) => `<div><dt>${j}</dt><dd>${v}</dd></div>`).join('')}</dl></section><section class="box"><small class="judul-dana">${I('coins')}Jumlah terkumpul</small><div class="big">${rp(t)}</div><div class="bar"><i style="width:${p}%"></i></div><div class="key" style="--c:var(--g)"><span>Jumlah Terkumpul</span><b>${rp(t)}</b></div><div class="key" style="--c:#a8c7fa"><span>Sisa</span><b>${rp(k - t)}</b></div></section><h2 class="sec">Setoran per bulan</h2><div class="tbl"><table><thead><tr><th>No</th><th>Bulan</th><th class="kanan">Nominal</th></tr></thead><tbody>${setor}</tbody></table></div><h2 class="sec">Riwayat setoran</h2><div class="list">${h.map(([d, m, v]) => `<div><span class="grow"><b>${d}</b><small>${m}</small></span><span class="num">${rp(v)}</span></div>`).join('')}</div></div>`;
}
