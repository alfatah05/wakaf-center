# Wakaf

backend/ (CodeIgniter 4), frontend-pengurus/ dan landing/ (Vite), database/, docs/, deploy/

## Jalankan di komputer
1. Buat database `wakaf`, impor `database/schema.sql`.
2. backend: `composer install`, salin `env.contoh` menjadi `.env`, `php spark admin:buat`, `php spark serve`
3. frontend-pengurus: `npm install && npm run dev` (http://localhost:5173/admin/)
4. landing: `npm install && npm run dev` (http://localhost:5174)

## Hosting satu server
    /home/akun/wakaf-backend/       isi backend/ (termasuk vendor/)
    /home/akun/public_html/         isi landing/dist
    /home/akun/public_html/admin/   isi frontend-pengurus/dist
    /home/akun/public_html/api/     deploy/api-index.php (jadi index.php), deploy/api.htaccess (jadi .htaccess)
.env server: CI_ENVIRONMENT = production, app.baseURL = 'https://domainmu/api/'. Folder writable/ harus bisa ditulis.
Kalau folder backend dipindah, cukup ubah path di api/index.php. Domain sama, jadi tidak perlu CORS.

## Status
Sudah ada: skema, `admin:buat`, login, logout, `auth/me`, filter sesi. Halaman pengurus terkunci sebelum login. Angka program masih data dummy sampai tahap berikutnya.
Belum: rute data selain auth, upload.
