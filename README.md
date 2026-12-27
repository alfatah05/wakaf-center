# Wakaf

backend/ (CodeIgniter 4), frontend-pengurus/ dan landing/ (Vite), database/, docs/, deploy/

## Jalankan di komputer
1. Impor `database/schema.sql`. Berkas itu membuat database `wakaf` lalu seluruh tabelnya:
   `mysql -u root -p < database/schema.sql`
2. backend: `composer install`, salin `env.contoh` menjadi `.env`, `php spark admin:buat`, `php spark db:seed WakafSeeder`, `php spark serve`
3. frontend-pengurus: `npm install && npm run dev` (http://localhost:5173/)
4. landing: `npm install && npm run dev` (http://localhost:5174)

Tanpa seeder, program "Pengadaan lahan" ada dan semua angka nol. `WakafSeeder` mengisi 14 donatur (total 22 m², setoran 20 Des 2026) dan satu donasi Rp1.500.000, lalu mengunci awal program ke 1 Des 2026 supaya tabel bulan di landing sejajar.

Yang perlu cocok setelah seed: luas 22 m², wakaf diterima Rp5.500.000, donasi Rp1.500.000, terkumpul Rp7.000.000, belum dibayar Rp60.500.000. Setoran di atas sisa ditolak. Membatalkan transaksi mengembalikan angka karena saldo dihitung ulang, bukan disimpan.

## Naik ke server
Dua subdomain, tiga folder sejajar. Tidak ada yang di luar folder utama.

```
landing-page/     wakaf-center.nbil.my.id
app-admin/        app-wakaf.nbil.my.id
backend/          tidak dibuka dari browser
```

Database ada di MySQL, bukan folder.

1. Di GitHub: Actions → Paket server → Run workflow. Workflow ini tidak jalan sendiri.
2. Unduh artefak `wakaf-tiga-folder`. Di dalamnya sudah ada `landing-page/`, `app-admin/` (termasuk `api/index.php`), dan `backend/` (termasuk `vendor/`).
3. Salin ketiga folder itu ke `/var/www/wakaf-center/`, timpa yang lama. Jangan menimpa `backend/.env` yang sudah diisi.
4. Kalau `.env` belum ada, salin `backend/env.contoh` menjadi `backend/.env`. Isi database, `CI_ENVIRONMENT = production`, dan `cookie.secure = true`.
5. `sudo chown -R www-data:www-data /var/www/wakaf-center/backend/writable`
6. Di kedua `server { }` nginx, tempel isi `deploy/nginx.conf`, lalu `sudo nginx -t && sudo systemctl reload nginx`. `root` app-wakaf harus folder `app-admin`, `root` wakaf-center harus folder `landing-page`.
7. Impor `database/schema.sql` kalau belum. Samakan nama database di `.env`.

Cek setelah unggah: buka `https://app-wakaf.nbil.my.id/assets/index-....css` (nama file ada di dalam `index.html`). Kalau 404, folder `assets` belum ikut terunggah atau masih berada di `/admin/assets/`.

Naikkan `post_max_size` dan `upload_max_filesize` minimal 8M. Gambar hanya JPG, PNG, atau WebP, maksimal 2 MB. Butuh ekstensi GD.

Cadangkan database sebelum pembaruan. Simpan berkas sql di luar kedua subdomain:
```
mysqldump -u pengguna -p wakaf > wakaf-$(date +%F).sql
```
Pulihkan dengan `mysql -u pengguna -p wakaf < berkas.sql`.

Di HP, buka situs lewat HTTPS lalu pasang dari menu browser. Service worker admin tidak menyimpan jawaban `/api/`.

## Keamanan
- Halaman pengurus menolak permintaan tanpa sesi. Login membuat id sesi baru. Cookie httpOnly, SameSite Lax, dan Secure hanya di HTTPS.
- Permintaan tulis wajib membawa header `X-Requested-With`. Tidak ada endpoint publik yang mengubah data.
- Pencarian wakif dibatasi 30 permintaan per menit, beranda 60. Login dibatasi 5 per menit.
- Nama yang tampil di HTML di-escape. Unggahan dicek tipenya, ukurannya, lalu disimpan dengan nama acak. Path di luar folder uploads ditolak.

## Status
Kode tahap 6–10 tersambung: program, pengaturan, donatur, pemasukan, pembatalan, donasi, pengeluaran, laporan, riwayat, landing, dan portal wakif. PDF laporan memakai cetak browser. CSV diunduh dari tombol Excel. Berjalan di domain asli dan terpasang di HP baru bisa dicek setelah langkah hosting di atas.
