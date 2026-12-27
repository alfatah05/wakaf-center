import { wakif } from './data.js';

const rp = n => 'Rp' + Math.round(n).toLocaleString('id-ID');
const I = n => `<i data-lucide="${n}"></i>`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&', '<': '<', '>': '>', '"': '"' }[c]));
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

export function keluarWakif() {
  sessionStorage.removeItem(KUNCI);
}

function head(judul) {
  return `<header class="dash-head"><a class="ic" href="#" aria-label="Kembali">${I('chevron-left')}</a><h1>${judul}</h1><span class="ic kosong"></span></header>`;
}

function cocok(q) {
  if (!q) return [];
  return wakif
    .map((w, i) => ({ i, n: w[0] }))
    .filter(x => x.n.toLowerCase().split(' ').some((_, k, a) => a.slice(k).join(' ').startsWith(q)) && x.n.toLowerCase() !== q);
}

export function masukHTML() {
  return `<div class="dash">${head('Masuk wakif')}<p class="dash-lead">Ketik nama, lalu pilih dari saran. Tanpa kata sandi. Isinya hanya bisa dilihat, tidak bisa diubah.</p><div class="ac"><label for="nama-wakif">Nama wakif</label><div class="ac-box"><div class="ghost" aria-hidden="true"></div><input id="nama-wakif" autocomplete="off" placeholder="Ketik nama wakif" enterkeyhint="search"></div><div class="saran" hidden></div></div></div>`;
}

export function sayaHTML(i) {
  const [n, a, luas, k, t] = wakif[i];
  const dur = 12;
  const ke = 1;
  const h = [['20 Desember 2026', 'Tunai', t]];
  const p = Math.round(t / k * 100);
  const angsur = Math.round(k / dur);
  const setor = Array.from({ length: Math.min(ke, dur) }, (_, idx) => {
    const d = new Date(2026, 11 - (ke - 1) + idx, 1);
    const b = BLN[d.getMonth()] + ' ' + d.getFullYear();
    const masuk = h.reduce((s, [tg, , v]) => tg.endsWith(b) ? s + v : s, 0);
    return `<tr><td>${idx + 1}</td><td>${b}</td><td class="kanan">${masuk ? rp(masuk) : '-'}</td></tr>`;
  }).join('');
  return `<div class="dash">${head(n)}<section class="box"><dl class="info">${[
    ['Nama', n],
    ['Alamat', a],
    ['Luas', luas + ' m²'],
    ['Nominal', rp(k)],
    ['Angsuran per bulan', rp(angsur)],
    ['Terkumpul', rp(t)],
    ['Sisa', rp(k - t)],
  ].map(([j, v]) => `<div><dt>${j}</dt><dd>${v}</dd></div>`).join('')}</dl></section><section class="box"><small class="judul-dana">${I('coins')}Progres</small><div class="big">${p}%</div><div class="bar" role="img" aria-label="Progres ${p} persen"><i style="width:${p}%"></i></div><div class="key" style="--c:var(--g)"><span>Terkumpul</span><b>${rp(t)}</b></div><div class="key" style="--c:#a8c7fa"><span>Sisa</span><b>${rp(k - t)}</b></div></section><h2 class="sec">Setoran per bulan</h2><div class="tbl"><table><thead><tr><th>No</th><th>Bulan</th><th class="kanan">Nominal</th></tr></thead><tbody>${setor}</tbody></table></div><h2 class="sec">Riwayat</h2><div class="list">${h.map(([d, m, v]) => `<div><span class="grow"><b>${esc(d)}</b><small>${esc(m)}</small></span><span class="num">${rp(v)}</span></div>`).join('')}</div><button type="button" class="btn keluar" id="keluar">${I('log-out')}Keluar</button></div>`;
}

export function bindPortal(buka) {
  const input = document.getElementById('nama-wakif');
  const saran = document.querySelector('.dash .saran');
  const ghost = document.querySelector('.dash .ghost');
  const gambar = () => {
    const q = input.value.trim().toLowerCase();
    const m = cocok(q);
    const lengkap = m.find(x => x.n.toLowerCase().startsWith(q));
    ghost.innerHTML = lengkap ? `${esc(input.value)}<span>${esc(lengkap.n.slice(q.length))}</span>` : '';
    saran.hidden = !m.length;
    saran.innerHTML = m.map(x => {
      const i = x.n.toLowerCase().indexOf(q);
      const potong = i < 0 ? esc(x.n) : `<span>${esc(x.n.slice(0, i))}</span>${esc(x.n.slice(i, i + q.length))}<span>${esc(x.n.slice(i + q.length))}</span>`;
      return `<button type="button" data-i="${x.i}">${potong}</button>`;
    }).join('');
  };
  const pilih = i => {
    simpanWakif(i);
    buka();
  };
  if (input) {
    input.addEventListener('input', gambar);
    input.addEventListener('keydown', e => {
      if (!['Tab', 'Enter', 'ArrowRight'].includes(e.key)) return;
      const tombol = saran.querySelector('button');
      if (tombol && !saran.hidden) {
        if (e.key !== 'Tab') e.preventDefault();
        pilih(tombol.dataset.i);
        return;
      }
      if (e.key === 'Enter') {
        const i = wakif.findIndex(w => w[0].toLowerCase() === input.value.trim().toLowerCase());
        if (i >= 0) {
          e.preventDefault();
          pilih(i);
        }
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
