import './style.css';
import { esc } from './api.js';
import {
  HARGA, TARGET_M2, TARGET_DANA, masjid, program, wakif, donasi, pengeluaran,
  m2Terdaftar, danaWakaf, danaDonasi, terkumpul,
} from './data.js';

const rp = n => 'Rp' + Math.round(n).toLocaleString('id-ID');
const I = n => `<i data-lucide="${n}"></i>`;
const persen = (a, b) => Math.round(a / b * 100);
const logo = `<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="14" fill="#1a73e8"/><path d="M24 9v4M24 13c-7 4-11 8-11 13h22c0-5-4-9-11-13ZM13 26v11h22V26M20 37v-4a4 4 0 0 1 8 0v4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const app = document.querySelector('#app');
const danaPct = (terkumpul / TARGET_DANA) * 100;
const tanahPct = (m2Terdaftar / TARGET_M2) * 100;

app.innerHTML = `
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
    <a class="btn fill cta-head" href="#simulasi">Wakaf sekarang</a>
    <button class="nav-toggle" id="nav-toggle" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu">${I('menu')}</button>
  </div>
</header>
<div class="wrap" id="isi">
  <section class="hero">
    <div>
      <p class="kicker">${esc(masjid.alamat)}</p>
      <h1>Wakaf lahan untuk perluasan masjid</h1>
      <p class="lead">${esc(program.desk)} Target ${TARGET_M2} m², harga yang dipakai pengurus ${rp(HARGA)} per meter.</p>
      <div class="aksi">
        <a class="btn fill" href="#simulasi">${I('hand-coins')}Wakaf sekarang</a>
        <a class="btn" href="#wakif">${I('search')}Cek wakaf saya</a>
      </div>
      <p><b>${rp(terkumpul)}</b> terkumpul · ${persen(terkumpul, TARGET_DANA)}% dari ${rp(TARGET_DANA)}</p>
      <div class="bar" role="img" aria-label="Progres dana ${persen(terkumpul, TARGET_DANA)} persen">
        <i class="wakaf" style="width:${(danaWakaf / TARGET_DANA) * 100}%"></i>
        <i class="donasi" style="width:${(danaDonasi / TARGET_DANA) * 100}%"></i>
      </div>
      <p class="legenda"><span><i class="dot b"></i>Setoran wakif</span><span><i class="dot o"></i>Donasi</span><span><i class="dot k"></i>Belum masuk</span></p>
    </div>
    <figure class="hero-foto">
      <img src="/hero.jpg" width="1792" height="1008" alt="Gambar kampanye: masjid sederhana dan lahan kosong di sampingnya" fetchpriority="high">
      <figcaption>Gambar kampanye, bukan foto resmi lahan masjid.</figcaption>
    </figure>
  </section>

  <section class="angka" aria-label="Angka utama">
    <article><b>${rp(terkumpul)}</b><span>Dana terkumpul</span></article>
    <article><b>${rp(TARGET_DANA)}</b><span>Target dana</span></article>
    <article><b>${wakif.length}</b><span>Wakif terdaftar</span></article>
    <article><b>${m2Terdaftar} m²</b><span>Luas yang sudah diwakafkan</span></article>
  </section>

  <section class="blok" id="program">
    <div class="kepala">
      <h2>${esc(program.nama)}</h2>
      <p class="mute">Tanah yang sudah terdaftar ${m2Terdaftar} m² dari ${TARGET_M2} m². Uang yang sudah masuk masih lebih kecil karena sebagian wakif mengangsur.</p>
    </div>
    <div class="kartu">
      <div class="program">
        <img src="/hero.jpg" width="1792" height="1008" alt="" loading="lazy">
        <div>
          <p><b>${m2Terdaftar} / ${TARGET_M2} m²</b> · ${persen(m2Terdaftar, TARGET_M2)}% luas terdaftar</p>
          <div class="bar tanah" role="img" aria-label="Progres luas ${persen(m2Terdaftar, TARGET_M2)} persen"><i style="width:${tanahPct}%"></i></div>
          <p class="mute">${esc(program.nama)} · harga ${rp(HARGA)} per m² · target dana ${rp(TARGET_DANA)}</p>
        </div>
      </div>
      <p class="note">Peta tanah. Satu kotak sama dengan 1 m². Kotak biru sudah diwakafkan.</p>
      <div class="petak" role="img" aria-label="Peta ${TARGET_M2} meter persegi, ${m2Terdaftar} meter sudah diwakafkan">${Array.from({ length: TARGET_M2 }, (_, i) => `<i class="${i < m2Terdaftar ? 'isi' : ''}"></i>`).join('')}</div>
    </div>
  </section>

  <section class="blok" id="cara">
    <div class="kepala"><h2>Cara berwakaf</h2><p class="mute">Empat langkah. Belum ada pendaftaran otomatis di situs ini.</p></div>
    <div class="langkah-grid">
      <article class="langkah"><span class="no">${I('ruler')}</span><div><b>Pilih luas</b><p class="mute">Tentukan berapa meter yang ingin diwakafkan. Harga per meter ${rp(HARGA)}.</p></div></article>
      <article class="langkah"><span class="no">${I('messages-square')}</span><div><b>Hubungi bendahara</b><p class="mute">Nomor bendahara belum dipasang. Pengurus akan menaruh kontak resmi di bagian donasi.</p></div></article>
      <article class="langkah"><span class="no">${I('calendar')}</span><div><b>Angsur</b><p class="mute">Nominal dibagi sesuai durasi yang disepakati. Simulasi di bawah hanya hitungan, belum mencatat wakaf.</p></div></article>
      <article class="langkah"><span class="no">${I('eye')}</span><div><b>Pantau</b><p class="mute">Nama wakif tampil di daftar transparansi. Portal pribadi masih menyusul.</p></div></article>
    </div>
  </section>

  <section class="blok" id="simulasi">
    <div class="kepala"><h2>Simulasi wakaf</h2><p class="mute">Ubah luas dan durasi. Angka mengikuti harga program, bukan penawaran terpisah.</p></div>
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
  </section>

  <section class="blok" id="donasi">
    <div class="kepala"><h2>Donasi lewat QRIS dan kotak amal</h2><p class="mute">Donasi tanpa nama dicatat sebagai total, terpisah dari angsuran wakif. Tidak ada nomor rekening yang bisa ditampilkan dulu.</p></div>
    <div class="dua">
      <article class="kotak">
        <b>${I('qr-code')} QRIS</b>
        <div class="placeholder"><span>Gambar QRIS belum dipasang.<br>Jangan memindai kode dari sumber lain.</span></div>
      </article>
      <article class="kotak">
        <b>${I('box')} Kotak amal</b>
        <p>Uang di kotak amal masjid dihitung pengurus, lalu masuk ke total donasi mingguan bersama QRIS.</p>
        <p class="placeholder">Nomor rekening belum dipasang.</p>
      </article>
    </div>
  </section>

  <section class="blok" id="transparansi">
    <div class="kepala"><h2>Transparansi</h2><p class="mute">Angka di bawah sama dengan data contoh pengurus. Bukan testimoni.</p></div>
    <div class="tiga">
      <div>
        <h3>Pengeluaran</h3>
        ${pengeluaran.length ? '' : '<p class="kartu mute">Belum ada pengeluaran yang dicatat.</p>'}
      </div>
      <div>
        <h3>Donasi tercatat</h3>
        ${donasi.map(d => `<div class="minggu"><span>${esc(d.tgl)}</span><b>${rp(d.n)}</b></div>`).join('')}
        <p class="note">Total donasi ${rp(danaDonasi)}. Nama pemberi tidak ditampilkan.</p>
      </div>
      <div id="wakif">
        <h3>Daftar wakif</h3>
        <ul class="daftar">${wakif.map(w => {
          const lunas = w[4] >= w[3];
          return `<li><span><b>${esc(w[0])}</b><small class="mute" style="display:block">${esc(w[1])} · ${w[2]} m²</small></span><span class="${lunas ? 'lunas' : 'jalan'}">${lunas ? 'Lunas' : rp(w[4])}</span></li>`;
        }).join('')}</ul>
      </div>
    </div>
  </section>

  <section class="blok tanya" id="tanya">
    <div class="kepala"><h2>Tanya jawab</h2></div>
    <details open><summary>Apakah halaman ini sudah menerima pendaftaran?</summary><p>Belum. Simulasi hanya menghitung. Pencatatan wakif masih dilakukan pengurus.</p></details>
    <details><summary>Mengapa dana terkumpul kecil dibanding luas yang terdaftar?</summary><p>${m2Terdaftar} m² sudah terdaftar, tetapi pembayarannya diangsur. Yang masuk ke kas baru ${rp(danaWakaf)}, ditambah donasi ${rp(danaDonasi)}.</p></details>
    <details><summary>Apakah nama saya terlihat publik?</summary><p>Ya. Daftar wakif menampilkan nama asli, RT, dan luas. Portal untuk melihat rincian setoran sendiri masih menyusul.</p></details>
    <details><summary>Ke mana saya mengirim dana?</summary><p>Nomor bendahara, rekening, dan gambar QRIS belum dipasang. Jangan transfer ke nomor yang tidak tercantum di halaman ini.</p></details>
  </section>

  <footer class="footer">
    <div>
      <b>${esc(masjid.nama)}</b>
      <p class="mute">${esc(masjid.alamat)}<br>Wanajaya, Cibitung, Bekasi</p>
      <p><a href="/admin/">Halaman pengurus</a></p>
    </div>
    <iframe class="peta" title="Peta kawasan Pesona Gading Cibitung 2" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.openstreetmap.org/export/embed.html?bbox=107.102%2C-6.250%2C107.128%2C-6.229&layer=mapnik&marker=-6.2397%2C107.1148"></iframe>
    <p class="note">Titik peta adalah kawasan Wanajaya, bukan pin persis bangunan masjid. <a href="https://www.openstreetmap.org/?mlat=-6.2397&mlon=107.1148#map=16/-6.2397/107.1148">Buka di OpenStreetMap</a></p>
  </footer>
</div>`;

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
window.lucide && lucide.createIcons();
