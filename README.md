# Wakaf

backend/ (CodeIgniter 4), frontend-pengurus/ dan landing/ (Vite), database/, docs/, deploy/

## Jalankan di komputer
1. Impor `database/schema.sql`. Berkas itu membuat database `wakaf` lalu seluruh tabelnya:
   `mysql -u root -p < database/schema.sql`
2. backend: `composer install`, salin `env.contoh` menjadi `.env`, `php spark admin:buat`, `php spark db:seed WakafSeeder`, `php spark serve`
3. frontend-pengurus: `npm install && npm run dev` (http://localhost:5173/admin/)
4. landing: `npm install && npm run dev` (http://localhost:5174)

Tanpa seeder, program "Pengadaan lahan" ada dan semua angka nol. `WakafSeeder` mengisi 14 donatur (total 22 m², setoran 20 Des 2026) dan satu donasi Rp1.500.000, lalu mengunci awal program ke 1 Des 2026 supaya tabel bulan di landing sejajar.

Yang perlu cocok setelah seed: luas 22 m², wakaf diterima Rp5.500.000, donasi Rp1.500.000, terkumpul Rp7.000.000, belum dibayar Rp60.500.000. Setoran di atas sisa ditolak. Membatalkan transaksi mengembalikan angka karena saldo dihitung ulang, bukan disimpan.

## Naik ke server
Tiga bagian ini satu tingkat di dalam `public_html`. Tidak ada folder aplikasi di luarnya.

```
public_html/
  landing/     isi hasil build landing
  admin/       isi hasil build aplikasi pengurus
  backend/     salinan folder backend (kode, vendor, .env, writable)
  api/         pintu API, dua berkas saja
  .htaccess    dari deploy/public.htaccess
```

Database **bukan** folder. Itu ada di MySQL. Jangan menyalin backend ke dalam database.

1. Build di komputer:
   - `frontend-pengurus`: `npm install && npm run build`
   - `landing`: `npm install && npm run build`
   - `backend`: `composer install` (boleh juga di server)
2. Salin `landing/dist/` menjadi `public_html/landing/`.
3. Salin `frontend-pengurus/dist/` menjadi `public_html/admin/`.
4. Salin seluruh `backend/` menjadi `public_html/backend/`. Di dalamnya sudah ada `vendor/` dan `.env` (`CI_ENVIRONMENT = production`, `app.baseURL = 'https://domainmu/api/'`, `cookie.secure = true`).
5. Buat `public_html/api/`: `deploy/api-index.php` jadi `index.php`, `deploy/api.htaccess` jadi `.htaccess`.
6. Salin `deploy/public.htaccess` menjadi `public_html/.htaccess`.
7. Impor `database/schema.sql` lewat phpMyAdmin atau `mysql`. Di cPanel nama database sering berawalan akun; samakan kata `wakaf` di dua baris awal `schema.sql` dan di `.env`.
8. `public_html/backend/writable/` harus bisa ditulis PHP (755 atau 775, pemilik akun hosting).

Alamatnya tetap `/` untuk landing, `/admin/` untuk pengurus, `/api/` untuk backend. Landing di-build dengan alamat `/`, jadi berkasnya tinggal di folder `landing/` dan `.htaccess` yang meneruskan permintaan. Folder `backend/` ditolak kalau dibuka dari browser.

Naikkan `post_max_size` dan `upload_max_filesize` minimal 8M. Gambar hanya JPG, PNG, atau WebP, maksimal 2 MB. Butuh ekstensi GD.

Cadangkan database sebelum pembaruan. Simpan berkas sql di folder home akun, jangan di dalam `public_html`:
```
mysqldump -u pengguna -p wakaf > wakaf-$(date +%F).sql
```
Pulihkan dengan `mysql -u pengguna -p wakaf < berkas.sql`.

Di HP, buka situs lewat HTTPS lalu pasang dari menu browser (tambah ke layar utama). Service worker admin tidak menyimpan jawaban `/api/`.

## Keamanan
- Halaman pengurus menolak permintaan tanpa sesi. Login membuat id sesi baru. Cookie httpOnly, SameSite Lax, dan Secure hanya di HTTPS.
- Permintaan tulis wajib membawa header `X-Requested-With`. Tidak ada endpoint publik yang mengubah data.
- Pencarian wakif dibatasi 30 permintaan per menit, beranda 60. Login dibatasi 5 per menit.
- Nama yang tampil di HTML di-escape. Unggahan dicek tipenya, ukurannya, lalu disimpan dengan nama acak. Path di luar folder uploads ditolak.

## Status
Kode tahap 6–10 tersambung: program, pengaturan, donatur, pemasukan, pembatalan, donasi, pengeluaran, laporan, riwayat, landing, dan portal wakif. PDF laporan memakai cetak browser. CSV diunduh dari tombol Excel. Berjalan di domain asli dan terpasang di HP baru bisa dicek setelah langkah hosting di atas.
