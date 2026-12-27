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

## Hosting satu server
    /home/akun/wakaf-backend/       isi backend/ (termasuk vendor/)
    /home/akun/public_html/         isi landing/dist
    /home/akun/public_html/admin/   isi frontend-pengurus/dist
    /home/akun/public_html/api/     deploy/api-index.php (jadi index.php), deploy/api.htaccess (jadi .htaccess)
.env server: CI_ENVIRONMENT = production, app.baseURL = 'https://domainmu/api/', cookie.secure = true. Di cPanel database biasanya dibuat dari panel dan namanya berawalan akun; ubah `wakaf` di dua baris awal `schema.sql` supaya sama dengan nama itu, lalu impor. Folder writable/ dan writable/uploads harus bisa ditulis (755, pemilik akun hosting).
Kalau folder backend dipindah, cukup ubah path di api/index.php. Domain sama, jadi tidak perlu CORS.
Naikkan `post_max_size` dan `upload_max_filesize` minimal 8M. Gambar diterima hanya JPG, PNG, atau WebP, maksimal 2 MB. Butuh ekstensi GD.

Cadangkan database sebelum pembaruan:
```
mysqldump -u pengguna -p wakaf > wakaf-$(date +%F).sql
```
Simpan berkas itu di luar public_html. Pulihkan dengan `mysql -u pengguna -p wakaf < berkas.sql`.

Di HP, buka situs lewat HTTPS lalu pasang dari menu browser (tambah ke layar utama). Service worker admin tidak menyimpan jawaban `/api/`.

## Keamanan
- Halaman pengurus menolak permintaan tanpa sesi. Login membuat id sesi baru. Cookie httpOnly, SameSite Lax, dan Secure hanya di HTTPS.
- Permintaan tulis wajib membawa header `X-Requested-With`. Tidak ada endpoint publik yang mengubah data.
- Pencarian wakif dibatasi 30 permintaan per menit, beranda 60. Login dibatasi 5 per menit.
- Nama yang tampil di HTML di-escape. Unggahan dicek tipenya, ukurannya, lalu disimpan dengan nama acak. Path di luar folder uploads ditolak.

## Status
Kode tahap 6–10 tersambung: program, pengaturan, donatur, pemasukan, pembatalan, donasi, pengeluaran, laporan, riwayat, landing, dan portal wakif. PDF laporan memakai cetak browser. CSV diunduh dari tombol Excel. Berjalan di domain asli dan terpasang di HP baru bisa dicek setelah langkah hosting di atas.
