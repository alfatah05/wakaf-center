import { wakif } from './data.js';
import { api, esc } from './api.js';

const rp = n => 'Rp' + Math.round(n).toLocaleString('id-ID');
const I = n => `<i data-lucide="${n}"></i>`;
const BLN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const KUNCI = 'wakifSaya';

export function wakifTersimpan() {
  const raw = sessionStorage.getItem(KUNCI);
  if (raw == null || raw === '') return -1;
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 ? n : -1;
}

export function keluarWakif() {
  sessionStorage.removeItem(KUNCI);
}

function head(judul) {
  return `<header class="dash-head"><a class="ic" href="#" aria-label="Kembali">${I('chevron-left')}</a><h1>${esc(judul)}</h1><span class="ic kosong"></span></header>`;
}

async function cari(q) {
  try {
    const m = await api('publik/wakif?q=' + encodeURIComponent(q));
    if (Array.isArray(m)) return m.map(x => ({ id: x.id, n: x.nama }));
  } catch { /* saran lokal bila API belum jalan */ }
  return wakif
    .map((w, i) => ({ id: -(i + 1), n: w[0], lokal: w }))
    .filter(x => x.n.toLowerCase().split(' ').some((_, k, a) => a.slice(k).join(' ').startsWith(q)) && x.n.toLowerCase() !== q);
}

export function masukHTML() {
  return `<div class="dash">${head('Masuk wakif')}<p class="dash-lead">Ketik nama, lalu pilih dari saran. Tanpa kata sandi. Isinya hanya bisa dilihat, tidak bisa diubah.</p><div class="ac"><label for="nama-wakif">Nama wakif</label><div class="ac-box"><div class="ghost" aria-hidden="true"></div><input id="nama-wakif" autocomplete="off" placeholder="Ketik nama wakif" enterkeyhint="search"></div><div class="saran" hidden></div></div></div>`;
}

export async function ambilWakif() {
  const id = wakifTersimpan();
  if (id < 0) return null;
  try {
    return await api('publik/wakif/' + id);
  } catch {
    return null;
  }
}

export function sayaHTML(w) {
  const n = w.nama;
  const dur = w.durasi || 12;
  const ke = w.bulan_ke || 1;
  const t = w.terbayar;
  const k = w.nominal;
  const h = (w.riwayat || []).map(r => {
    const [y, bl, hr] = String(r.tanggal).split('-');
    return [+hr + ' ' + BLN[(+bl || 1) - 1] + ' ' + y, r.metode === 'transfer' ? 'Transfer' : 'Tunai', +r.nominal];
  });
  const p = k ? Math.round(t / k * 100) : 0;
  const setor = Array.from({ length: Math.min(ke, dur) }, (_, idx) => {
    const kini = new Date();
    const d = new Date(kini.getFullYear(), kini.getMonth() - (ke - 1) + idx, 1);
    const b = BLN[d.getMonth()] + ' ' + d.getFullYear();
    const masuk = h.reduce((s, [tg, , v]) => tg.endsWith(b) ? s + v : s, 0);
    return `<tr><td>${idx + 1}</td><td>${b}</td><td class="kanan">${masuk ? rp(masuk) : '-'}</td></tr>`;
  }).join('');
  return `<div class="dash">${head(n)}<section class="box"><dl class="info">${[
    ['Nama', esc(n)],
    ['Alamat', esc(w.alamat || '')],
    ['Luas', w.luas + ' m²'],
    ['Nominal', rp(k)],
    ['Angsuran per bulan', rp(w.angsuran || Math.round(k / dur))],
    ['Terkumpul', rp(t)],
    ['Sisa', rp(w.sisa ?? Math.max(0, k - t))],
  ].map(([j, v]) => `<div><dt>${j}</dt><dd>${v}</dd></div>`).join('')}</dl></section><section class="box"><small class="judul-dana">${I('coins')}Progres</small><div class="big">${p}%</div><div class="bar" role="img" aria-label="Progres ${p} persen"><i style="width:${p}%"></i></div><div class="key" style="--c:var(--g)"><span>Terkumpul</span><b>${rp(t)}</b></div><div class="key" style="--c:#a8c7fa"><span>Sisa</span><b>${rp(w.sisa ?? Math.max(0, k - t))}</b></div></section><h2 class="sec">Setoran per bulan</h2><div class="tbl"><table><thead><tr><th>No</th><th>Bulan</th><th class="kanan">Nominal</th></tr></thead><tbody>${setor}</tbody></table></div><h2 class="sec">Riwayat</h2><div class="list">${h.map(([d, m, v]) => `<div><span class="grow"><b>${esc(d)}</b><small>${esc(m)}</small></span><span class="num">${rp(v)}</span></div>`).join('') || '<div><span class="grow"><b>Belum ada setoran</b></span></div>'}</div><button type="button" class="btn keluar" id="keluar">${I('log-out')}Keluar</button></div>`;
}

export function bindPortal(buka) {
  const input = document.getElementById('nama-wakif');
  const saran = document.querySelector('.dash .saran');
  const ghost = document.querySelector('.dash .ghost');
  let daftar = [];
  let timer = 0;
  const gambar = daftarBaru => {
    daftar = daftarBaru;
    const q = input.value.trim().toLowerCase();
    const lengkap = daftar.find(x => x.n.toLowerCase().startsWith(q));
    ghost.innerHTML = lengkap ? `${esc(input.value)}<span>${esc(lengkap.n.slice(q.length))}</span>` : '';
    saran.hidden = !daftar.length;
    saran.innerHTML = daftar.map(x => {
      const i = x.n.toLowerCase().indexOf(q);
      const potong = i < 0 ? esc(x.n) : `<span>${esc(x.n.slice(0, i))}</span>${esc(x.n.slice(i, i + q.length))}<span>${esc(x.n.slice(i + q.length))}</span>`;
      return `<button type="button" data-i="${x.id}">${potong}</button>`;
    }).join('');
  };
  const pilih = async id => {
    if (+id < 0) return;
    sessionStorage.setItem(KUNCI, String(id));
    buka();
  };
  if (input) {
    input.addEventListener('input', () => {
      clearTimeout(timer);
      const q = input.value.trim().toLowerCase();
      if (!q) { saran.hidden = true; ghost.innerHTML = ''; return; }
      timer = setTimeout(() => cari(q).then(gambar).catch(() => {}), 160);
    });
    input.addEventListener('keydown', e => {
      if (!['Tab', 'Enter', 'ArrowRight'].includes(e.key)) return;
      const tombol = saran.querySelector('button');
      if (tombol && !saran.hidden) {
        if (e.key !== 'Tab') e.preventDefault();
        pilih(tombol.dataset.i);
      }
    });
    saran.addEventListener('click', e => {
      const b = e.target.closest('[data-i]');
      if (b) pilih(b.dataset.i);
    });
    input.focus();
  }
  document.getElementById('keluar')?.addEventListener('click', () => {
    keluarWakif();
    location.hash = '#';
  });
}
