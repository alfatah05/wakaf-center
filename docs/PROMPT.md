# Prompt bertahap untuk AI

Kirim 3 file: zip kerangka, BREAKDOWN-wakaf.md, dan file ini. Kirim satu blok per pesan. Lanjut hanya kalau tahap sebelumnya sudah dicek.
Fase A (tahap 1-4) hanya UI dengan data dummy. Fase B (tahap 5-10) backend.

## Prompt awal
```
Kita membangun Sistem Pengelolaan Wakaf. Baca BREAKDOWN-wakaf.md, kerangka di zip, dan frontend-pengurus/mockup/admin-wakaf.html (seluruh CSS dan JS-nya).
Aturan untuk semua tahap:
1. Kerjakan hanya tahap yang diminta. UI dulu, jangan menyentuh backend sebelum tahap 5.
2. Mockup adalah sumber kebenaran tampilan. Jangan mendesain ulang, jangan "merapikan", jangan ganti warna, ukuran, jarak, teks, atau ikon.
3. Vite + HTML/CSS/JavaScript biasa, tanpa framework dan tanpa Bootstrap/Tailwind.
4. Berikan file secara utuh, jangan dipotong dengan "sisanya sama".
5. Kalau ragu atau ada yang bertentangan, tanya dulu.
6. Di akhir tahap: daftar file, cara menjalankan, dan hal yang belum dikerjakan.
Jangan menulis kode dulu. Ringkas pemahamanmu, buat daftar semua halaman dan komponen di mockup, lalu tanyakan yang belum jelas.
```

## Tahap 1: Pindahkan mockup admin ke Vite (identik)
```
Tahap 1. Konversi mockup ke frontend-pengurus/ TANPA PERUBAHAN TAMPILAN SEDIKIT PUN.
- Salin CSS apa adanya, urutan aturan dipertahankan (aturan di bawah menimpa yang atas). Boleh dipecah per file asalkan urutan import sama.
- Salin HTML tiap halaman dengan class dan struktur yang sama.
- Pecah JS: router.js, pages/ (satu file per halaman), components/ (header, list, card, chart, form, toast), data/dummy.js, utils/format.js.
- Semua halaman wajib ada: beranda, beranda kosong, dashboard program, menu, menu program, login, tambah/edit program, daftar donatur, daftarkan donatur, detail donatur, edit donatur, perpanjang periode, catat pemasukan, pemasukan, detail transaksi, donasi + form, pengeluaran + form, laporan, riwayat aktivitas, pengaturan.
- Semua interaksi mockup tetap jalan: autocomplete donatur, nominal otomatis dari luas, format Rupiah saat mengetik, foto sampul, hapus dengan ketuk dua kali, batalkan transaksi, ekspor CSV, cetak.
- Data dummy sama persis dengan mockup. Lucide dan font Plus Jakarta Sans dipasang lewat npm dengan hasil visual yang sama.
Selesai jika: dibandingkan berdampingan di lebar 360px dan 480px, tiap halaman tidak bisa dibedakan dari mockup. Sertakan tabel cek per halaman.
```

## Tahap 2: Terasa seperti aplikasi native (admin)
```
Tahap 2. Buat web pengurus terasa seperti aplikasi Android bergaya Google. Warna, layout, dan komponen TIDAK berubah, hanya perilaku.
- PWA: manifest, ikon, service worker, mode standalone, theme-color, splash, safe area.
- Transisi halaman geser (maju dari kanan, kembali ke kiri), 200-250ms, hormati prefers-reduced-motion.
- Tombol kembali HP bekerja wajar, posisi scroll diingat.
- Umpan balik sentuh (ripple/tekan), tanpa highlight biru dan tanpa seleksi teks pada tombol.
- Skeleton saat memuat, state kosong, state gagal, toast, konfirmasi dalam bentuk bottom sheet.
- Keyboard yang tepat (numeric untuk uang), tombol simpan tidak tertutup keyboard, cegah kirim ganda.
- overscroll-behavior, target sentuh minimal 44px.
Selesai jika: bisa di-install di HP dan berjalan tanpa bilah browser.
```

## Tahap 3: Landing page publik (web charity)
```
Tahap 3. Bangun landing/ seperti situs charity yang meyakinkan, data dummy. Identitas sama dengan admin (font, biru, oranye donasi, radius, ikon Lucide), tetapi layout lebar yang layak di desktop dan tetap mobile first.
Urutan bagian:
1. Header menempel: logo, nama masjid, menu, tombol "Wakaf sekarang".
2. Hero: foto besar, judul ajakan, progres program, dua tombol (Wakaf sekarang, Cek wakaf saya).
3. Angka utama: terkumpul, target, jumlah wakif, m² diwakafkan.
4. Program: card foto, progres, peta tanah 1 kotak = 1 m².
5. Cara berwakaf: pilih luas, hubungi bendahara, angsur, pantau.
6. Simulasi: pilih luas dan durasi, tampil nominal dan angsuran per bulan.
7. Donasi lewat QRIS dan kotak amal.
8. Transparansi: pengeluaran, donasi per minggu, daftar wakif.
9. Tanya jawab, lalu footer dengan alamat dan peta.
Jangan mengarang testimoni, nomor rekening, atau nomor telepon; beri placeholder yang jelas.
Selesai jika: rapi di 360px, 768px, dan 1280px, gambar lazy load, kontras teks terbaca, ada meta SEO dan Open Graph.
```

## Tahap 4: Portal wakif
```
Tahap 4. Di landing/, buat portal hanya baca. Masuk dengan mengetik nama lalu pilih dari saran (tanpa password). Dashboard: luas, nominal, terkumpul, sisa, angsuran per bulan, progres, setoran per bulan, riwayat, tombol keluar. Gaya mengikuti card admin, terasa seperti aplikasi di HP.
Selesai jika: semua wakif dummy bisa dibuka dan tidak ada tombol yang mengubah data.
```

## Tahap 5: Backend fondasi dan login
```
Tahap 5. UI sudah disetujui; mulai sekarang jangan mengubah tampilan. Database dari schema.sql, admin:buat, login, logout, auth/me, filter sesi. Buat lapisan api.js; dummy diganti bertahap per tahap.
Selesai jika: halaman admin terkunci sebelum login.
```

## Tahap 6: Program dan dashboard
```
Tahap 6. CRUD program, upload sampul dan QRIS, pengaturan, semua angka dashboard dan grafik dari database sesuai rumus di BREAKDOWN.
Selesai jika: angka cocok, termasuk saat data kosong.
```

## Tahap 7: Donatur dan pemasukan
```
Tahap 7. Donatur, pendaftaran, detail, perpanjangan, catat pemasukan, kuitansi, pembatalan. Seeder 14 donatur dari mockup.
Selesai jika: total luas 22 m², setoran melebihi sisa ditolak, pembatalan mengembalikan angka.
```

## Tahap 8: Donasi, pengeluaran, laporan
```
Tahap 8. CRUD donasi dan pengeluaran (foto bukti, hapus lunak), laporan dengan ekspor CSV/PDF, riwayat aktivitas.
Selesai jika: saldo kas benar dan semua perubahan masuk audit_log.
```

## Tahap 9: Sambungkan landing dan portal
```
Tahap 9. API publik untuk landing dan portal, hanya kolom yang perlu, rate limit, tanpa endpoint publik yang mengubah data. Ganti semua dummy.
Selesai jika: angka landing sama dengan admin.
```

## Tahap 10: Keamanan dan deploy
```
Tahap 10. Cek sesi, CSRF, XSS, upload, dan akses. Panduan deploy cPanel sesuai README, termasuk backup database.
Selesai jika: berjalan di domain asli dan bisa di-install di HP.
```
