import './style.css';
import { esc, api } from './api.js';
import { masukHTML, sayaHTML, bindPortal, wakifTersimpan, ambilWakif } from './dashboard.js';
import {
  HARGA, TARGET_M2, TARGET_DANA, masjid, program, wakif, pengeluaran,
  m2Terdaftar, danaWakaf, danaDonasi, terkumpul, BELUM_BAYAR, kekurangan,
  BULAN, pasang, masuk12, donasi12, mulai,
} from './data.js';

const rp = n => 'Rp' + Math.round(n).toLocaleString('id-ID');
const I = n => `<i data-lucide="${n}"></i>`;
const persen = (a, b) => Math.round(a / b * 100);
const logo = `<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="14" fill="#1a73e8"/><path d="M24 9v4M24 13c-7 4-11 8-11 13h22c0-5-4-9-11-13ZM13 26v11h22V26M20 37v-4a4 4 0 0 1 8 0v4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const stat = (href, ic, judul, nilai) => `<a class="stat" href="${href}"><span class="grow"><small>${I(ic)}${judul}</small><b>${nilai}</b></span>${I('chevron-right')}</a>`;

const app = document.querySelector('#app');
const WA_PENGURUS = '';

function halaman() {
  const totalKeluar = pengeluaran.reduce((t, x) => t + x.n, 0);
  const [y0, m0] = String(mulai || '2026-12-01').split('-').map(Number);
  const seri = n => Array.from({ length: n }, (_, i) => {
    const m = (m0 - 1 + i) % 12;
    const y = y0 + Math.floor((m0 - 1 + i) / 12);
    return { nama: BULAN[m] + ' ' + y, pendek: BULAN[m].slice(0, 3) + ' ' + String(y).slice(2) };
  });
  const bulan12 = seri(12);
  const kini = new Date();
  const batas = kini.getFullYear() * 12 + kini.getMonth();
  const bulanJalan = bulan12.map((b, i) => {
    const m = (m0 - 1 + i) % 12;
    const y = y0 + Math.floor((m0 - 1 + i) / 12);
    return { ...b, i, ym: y * 12 + m };
  }).filter(b => b.ym <= batas);
  const bulanPemasukan = bulanJalan.length ? bulanJalan : [bulan12[0] ? { ...bulan12[0], i: 0 } : { nama: '', pendek: '', i: 0 }];
  const waTeks = encodeURIComponent('Assalamualaikum, saya ingin bertanya tentang wakaf lahan ' + (masjid.nama || ''));
  const waHref = WA_PENGURUS ? `https://wa.me/${WA_PENGURUS}?text=${waTeks}` : `https://wa.me/?text=${waTeks}`;
  return `
<header class="site-header">
  <div class="wrap top">
    <a class="brand" href="#isi">${logo}<span><b>Wakaf Center</b><small>${esc(masjid.nama)}</small></span></a>
    <nav class="nav" id="nav">
      <a href="#program">Program</a>
      <a href="#cara">Cara wakaf</a>
      <a href="#simulasi">Simulasi</a>
      <a href="#donasi">Donasi</a>
      <a href="#transparansi">Transparansi</a>
      <a href="#tanya">Tanya jawab</a>
    </nav>
    <a class="btn fill dash-btn" href="${wakifTersimpan() < 0 ? '#masuk' : '#saya'}">${I('user')}<span class="dash-label">Dashboard</span></a>
    <button class="nav-toggle" id="nav-toggle" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu">${I('menu')}</button>
  </div>
</header>
<section class="hero-bg">
  <div class="wrap hero-isi">
    <p class="kicker">${esc(masjid.alamat)}</p>
    <h1>Wakaf lahan untuk perluasan masjid</h1>
    <p class="lead">${esc(program.desk)} Target ${TARGET_M2} m², harga yang dipakai pengurus ${rp(HARGA)} per meter.</p>
    <div class="aksi">
      <a class="btn fill" href="#simulasi">${I('hand-coins')}Wakaf sekarang</a>
      <a class="btn ghost" href="#wakif">${I('search')}Cek wakaf saya</a>
    </div>
    <div class="hero-dana">
      <article><small>Dana terkumpul</small><b>${rp(terkumpul)}</b><span>${persen(terkumpul, TARGET_DANA)}% dari target</span></article>
      <article><small>Target dana</small><b>${rp(TARGET_DANA)}</b><span>${TARGET_M2} m² · ${rp(HARGA)}/m²</span></article>
    </div>
    <div class="bar" role="img" aria-label="Progres dana ${persen(terkumpul, TARGET_DANA)} persen">
      <i class="wakaf" style="width:${(danaWakaf / TARGET_DANA) * 100}%"></i>
      <i class="don" style="width:${(danaDonasi / TARGET_DANA) * 100}%"></i>
      <i class="nunggak" style="width:${(BELUM_BAYAR / TARGET_DANA) * 100}%"></i>
    </div>
    <div class="keys">
      <div class="key" style="--c:#8ab4f8"><span>Dana wakaf diterima</span><b>${rp(danaWakaf)}</b></div>
      <div class="key" style="--c:#f29900"><span>Donasi</span><b>${rp(danaDonasi)}</b></div>
      <div class="key" style="--c:#c58af9"><span>Dana wakaf belum dibayar</span><b>${rp(BELUM_BAYAR)}</b></div>
      <div class="key" style="--c:#dadce0"><span>Total kekurangan dana</span><b>${rp(kekurangan)}</b></div>
    </div>
    <p class="note foto-note">Gambar kampanye, bukan foto resmi lahan masjid.</p>
  </div>
</section>
<div class="wash">
<div class="wrap" id="isi">
  <section class="stat-row" aria-label="Ringkasan">
    ${stat('#wakif', 'users', 'Daftar donatur', String(wakif.length))}
    ${stat('#donasi', 'hand-coins', 'Donasi', rp(danaDonasi))}
    ${stat('#pengeluaran', 'wallet', 'Pengeluaran', rp(totalKeluar))}
    ${stat('#pemasukan', 'banknote', 'Pemasukan', rp(terkumpul))}
    ${stat('#program', 'land-plot', 'Luas yang sudah diwakafkan', m2Terdaftar + ' m²')}
  </section>

  <section class="blok" id="program">
    <div class="kepala">
      <h2>${esc(program.nama)}</h2>
    </div>
    <div class="kartu program-lay">
      <img src="/hero.jpg" width="1792" height="1008" alt="" loading="lazy">
      <div class="tanah">
        <small class="judul-dana">${I('map')}Tanah wakaf</small>
        <div class="land" role="img" aria-label="${m2Terdaftar} dari ${TARGET_M2} meter persegi sudah diwakafkan">${Array.from({ length: TARGET_M2 }, (_, i) => `<i style="--p:${Math.max(0, Math.min(1, m2Terdaftar - i)) * 100}%"></i>`).join('')}</div>
        <div class="key" style="--c:var(--g)"><span>Sudah diwakafkan</span><b>${m2Terdaftar} m²</b></div>
        <div class="key"><span>Belum ada wakif</span><b>${TARGET_M2 - m2Terdaftar} m²</b></div>
        <small class="note">1 kotak = 1 m², ${rp(HARGA)} per meter</small>
      </div>
    </div>
  </section>

  <section class="blok" id="cara">
    <div class="kepala"><h2>Cara berwakaf</h2></div>
    <div class="langkah-grid">
      <article class="langkah"><span class="no">${I('ruler')}</span><div><b>Pilih luas</b><p class="mute">Tentukan berapa meter yang ingin diwakafkan. Harga per meter ${rp(HARGA)}.</p></div></article>
      <article class="langkah"><span class="no">${I('messages-square')}</span><div><b>Hubungi bendahara</b><p class="mute">Nomor bendahara belum dipasang. Pengurus akan menaruh kontak resmi di bagian donasi.</p></div></article>
      <article class="langkah"><span class="no">${I('calendar')}</span><div><b>Angsur</b><p class="mute">Nominal dibagi sesuai durasi yang disepakati. Simulasi di bawah hanya hitungan, belum mencatat wakaf.</p></div></article>
      <article class="langkah"><span class="no">${I('eye')}</span><div><b>Pantau</b><p class="mute">Nama wakif tampil di daftar transparansi. Portal pribadi masih menyusul.</p></div></article>
    </div>
  </section>

  <section class="blok" id="simulasi">
    <div class="kepala"><h2>Simulasi wakaf</h2></div>
    <div class="kartu simulasi">
      <form id="hitung">
        <div class="pilih" role="group" aria-label="Luas cepat">
          <button type="button" data-luas="1">1 m²</button>
          <button type="button" data-luas="2">2 m²</button>
          <button type="button" data-luas="3">3 m²</button>
        </div>
        <p></p>
        <label>Luas (m²)<input id="luas" type="number" min="0.25" step="0.25" value="1" inputmode="decimal" required></label>
        <p></p>
        <label>Durasi (bulan)<input id="dur" type="number" min="1" max="60" value="12" inputmode="numeric" required></label>
      </form>
      <div class="hasil" id="hasil" aria-live="polite"></div>
    </div>
    <a class="btn wa" href="${waHref}" target="_blank" rel="noopener">${I('message-circle')}Hubungi pengurus</a>
    <div class="tbl" id="tabel-sim">
      <table>
        <thead><tr><th>Luas</th><th>Harga (per meter)</th><th>Jumlah</th><th>Masa (bulan)</th><th>Biaya per bulan</th></tr></thead>
        <tbody></tbody>
      </table>
    </div>
  </section>

  <section class="blok" id="donasi">
    <div class="kepala"><h2>Donasi lewat QRIS</h2></div>
    <article class="kotak qris">
      <b>${I('qr-code')} QRIS</b>
      <div class="placeholder">${program.qris ? `<img src="${esc(program.qris)}" alt="QRIS resmi" width="280" height="280">` : `<span>Gambar QRIS belum dipasang.<br>Jangan memindai kode dari sumber lain.</span>`}</div>
    </article>
  </section>

  <section class="blok" id="transparansi">
    <div class="kepala"><h2>Transparansi</h2></div>
    <div id="pengeluaran">
      <h3>Pengeluaran</h3>
      <div class="tbl biasa"><table>
        <thead><tr><th>Judul</th><th>Tanggal</th><th>Nominal</th></tr></thead>
        <tbody>${pengeluaran.length ? pengeluaran.map(x => `<tr><td>${esc(x.ket)}</td><td>${esc(x.tgl)}</td><td>${rp(x.n)}</td></tr>`).join('') : '<tr><td colspan="3">Belum ada pengeluaran yang dicatat.</td></tr>'}</tbody>
      </table></div>
    </div>
    <div id="pemasukan">
      <h3>Pemasukan per bulan</h3>
      <div class="tbl biasa"><table>
        <thead><tr><th>Bulan</th><th>Pemasukan wakif</th><th>Donasi</th><th>Total</th></tr></thead>
        <tbody>${bulanPemasukan.map(b => {
          const masuk = masuk12 ? (masuk12[b.i] || 0) : (b.i === 0 ? danaWakaf : 0);
          const don = donasi12 ? (donasi12[b.i] || 0) : (b.i === 0 ? danaDonasi : 0);
          const tot = masuk + don;
          return `<tr><td>${b.nama}</td><td>${masuk ? rp(masuk) : '-'}</td><td>${don ? rp(don) : '-'}</td><td>${tot ? rp(tot) : '-'}</td></tr>`;
        }).join('')}</tbody>
      </table></div>
    </div>
    <div id="wakif">
      <h3>Daftar wakif</h3>
      <div class="tbl biasa wakif-lap"><table>
        <thead><tr><th>No</th><th>Nama</th><th>Alamat</th><th>Luas</th><th>Nominal</th><th>Tahap</th><th>Wakaf masuk</th><th>Sisa</th></tr></thead>
        <tbody>${wakif.map((w, i) => `<tr><td>${i + 1}</td><td>${esc(w[0])}</td><td>${esc(w[1])}</td><td>${w[2]} m²</td><td>${rp(w[3])}</td><td>${w[5] || 1}/${w[6] || 12}</td><td>${rp(w[4])}</td><td>${rp(Math.max(0, w[3] - w[4]))}</td></tr>`).join('')}</tbody>
      </table></div>
      <p class="jumlah-dana"><span>Total dana terkumpul dari wakif</span><b>${rp(danaWakaf)}</b></p>
      <h3>Akumulasi dana</h3>
      <div class="tbl biasa"><table>
        <thead><tr><th>Sumber</th><th>Nominal</th></tr></thead>
        <tbody>
          <tr><td>Dana dari donatur</td><td>${rp(danaWakaf)}</td></tr>
          <tr><td>Dana dari donasi</td><td>${rp(danaDonasi)}</td></tr>
          <tr><td>Jumlah</td><td>${rp(terkumpul)}</td></tr>
        </tbody>
      </table></div>
    </div>
  </section>

  <section class="blok tanya" id="tanya">
    <div class="kepala"><h2>Tanya jawab</h2></div>
    <details open><summary>Apa yang diserahkan saat berwakaf di program ini?</summary><p>Lahan untuk perluasan masjid. Satu meter dihitung ${rp(HARGA)}. Target program ${TARGET_M2} m². Nama wakif, luas, dan sisa kewajiban dicatat. Ini berbeda dari donasi yang tidak mengikat meter.</p></details>
    <details><summary>Apakah tanah yang sudah diwakafkan bisa diminta kembali?</summary><p>Tidak. Wakaf menyerahkan manfaat harta untuk masjid dan tidak kembali menjadi milik pribadi. Yang masih berjalan hanyalah angsuran yang belum lunas, sesuai nominal dan jangka waktu yang dicatat pengurus.</p></details>
    <details><summary>Bagaimana angsuran dihitung?</summary><p>Nominal sama dengan luas dikali ${rp(HARGA)}, lalu dibagi jumlah bulan yang disepakati. Setoran yang sudah masuk tampil di dashboard wakif, per bulan dan di riwayat.</p></details>
    <details><summary>Apa beda wakaf dan donasi?</summary><p>Wakaf tercatat atas nama, dengan luas dan sisa tagihan. Donasi lewat QRIS menambah kas program tanpa menambah meter atas nama seseorang.</p></details>
    <details><summary>Siapa yang mengelola dana, dan bagaimana saya melihat setoran sendiri?</summary><p>Pengurus masjid yang mencatat pemasukan dan pengeluaran. Rinciannya ada di bagian transparansi. Untuk setoran sendiri, buka Dashboard dan pilih nama yang tercatat. Belum ada kata sandi. Gambar QRIS resmi juga belum dipasang. Jangan mengirim dana ke nomor yang tidak tertulis di halaman ini.</p></details>
  </section>

  <section class="blok" id="lokasi">
    <div class="kepala"><h2>Lokasi</h2></div>
    <article class="kartu lokasi">
      <b>${esc(masjid.nama)}</b>
      <p class="mute">${esc(masjid.alamat)}<br>Wanajaya, Cibitung, Bekasi</p>
      <iframe class="peta" title="Peta kawasan Pesona Gading Cibitung 2" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.openstreetmap.org/export/embed.html?bbox=107.102%2C-6.250%2C107.128%2C-6.229&layer=mapnik&marker=-6.2397%2C107.1148"></iframe>
      <p class="note"><a href="https://www.openstreetmap.org/?mlat=-6.2397&mlon=107.1148#map=16/-6.2397/107.1148">Buka di OpenStreetMap</a></p>
    </article>
  </section>
</div>
</div>`;
}

function ikon() {
  window.lucide && lucide.createIcons();
}

function bindHome() {
  function hitung() {
    const luas = Number(document.getElementById('luas').value);
    const dur = Number(document.getElementById('dur').value);
    const el = document.getElementById('hasil');
    if (!(luas >= 0.25) || !(dur >= 1)) {
      el.innerHTML = '<p class="mute">Isi luas minimal 0,25 m² dan durasi minimal 1 bulan.</p>';
      return;
    }
    const nominal = luas * HARGA;
    const angsur = nominal / dur;
    el.innerHTML = `<p class="mute">Nominal wakaf</p><b>${rp(nominal)}</b><p class="mute">Angsuran per bulan, ${dur} kali</p><b class="oranye">${rp(angsur)}</b><p class="note">Hitungan ini tidak mengirim data dan tidak mendaftarkan wakaf.</p>`;
    document.querySelector('#tabel-sim tbody').innerHTML = [0.5, 1, 1.5, 2].map(n => `<tr><td>${String(n).replace('.', ',')} m²</td><td>${rp(HARGA)}</td><td>${rp(n * HARGA)}</td><td>${dur}</td><td>${rp(n * HARGA / dur)}</td></tr>`).join('');
  }
  document.getElementById('hitung').addEventListener('input', hitung);
  document.getElementById('hitung').addEventListener('click', e => {
    const b = e.target.closest('[data-luas]');
    if (!b) return;
    document.getElementById('luas').value = b.dataset.luas;
    hitung();
  });
  document.getElementById('nav-toggle').addEventListener('click', () => {
    const nav = document.getElementById('nav');
    const open = nav.classList.toggle('open');
    document.getElementById('nav-toggle').setAttribute('aria-expanded', String(open));
  });
  document.getElementById('nav').addEventListener('click', e => {
    if (e.target.closest('a')) {
      document.getElementById('nav').classList.remove('open');
      document.getElementById('nav-toggle').setAttribute('aria-expanded', 'false');
    }
  });
  hitung();
}

function bindDash() {
  bindPortal(() => {
    if (location.hash === '#saya') tampil();
    else location.hash = '#saya';
  });
}

let layar = '';
let publikSiap = false;
async function tampil() {
  const hash = location.hash;
  const dash = hash === '#masuk' || hash === '#saya';
  const next = dash ? hash : 'home';
  if (next === 'home' && layar === 'home') return;
  layar = next;
  if (!publikSiap) {
    try { pasang(await api('publik/beranda')); } catch { /* tetap tampil dengan angka terakhir */ }
    publikSiap = true;
  }
  if (next === 'home') {
    app.innerHTML = halaman();
    bindHome();
  } else if (hash === '#saya') {
    const data = await ambilWakif();
    app.innerHTML = data ? sayaHTML(data) : masukHTML();
    bindDash();
    scrollTo(0, 0);
  } else {
    app.innerHTML = masukHTML();
    bindDash();
    scrollTo(0, 0);
  }
  ikon();
}

window.addEventListener('hashchange', tampil);
tampil();
