# Sistem Pengelolaan Wakaf: Konteks dan Breakdown

## Konteks aplikasi
Aplikasi untuk mengelola wakaf di Masjid Al-Muqhim, Perum. Pesona Gading Cibitung 2. Program saat ini: **Pengadaan lahan** (pembebasan lahan perluasan masjid). Target tanah 192 m², harga Rp3.000.000 per m², estimasi kebutuhan dana Rp600.000.000.

Cara kerja di lapangan:
- Donatur (wakif) mewakafkan sejumlah m², lalu mengangsur (mis. 12 bulan; 1 m² = Rp250.000/bln).
- Uang diterima bendahara (tunai/transfer), lalu dicatat manual. Tidak ada payment gateway.
- Donasi tanpa nama dari QRIS dan kotak amal dicatat sebagai total per minggu, terpisah dari angsuran wakif. Tiap program punya donasi sendiri.
- Pengeluaran dicatat manual dan tampil di landing page.

Pengguna:
| Pengguna | Akses |
|---|---|
| Admin (= bendahara, satu peran) | web pengurus, login username dan password |
| Wakif / warga | portal di landing page, cukup ketik nama, tanpa password dan nomor HP, hanya baca |
| Publik | landing page; nama wakif tampil asli |

Istilah: **wakif/donatur** = peserta wakaf. **nominal** = total nilai wakaf donatur. **setoran/pemasukan** = angsuran wakif. **donasi** = infaq tanpa daftar.

## Teknis
- backend/: CodeIgniter 4, REST JSON, session. MariaDB.
- frontend-pengurus/ dan landing/: Vite, HTML/CSS/JS biasa (tanpa framework).
- Bukan monorepo. Satu shared hosting cPanel, satu domain: `/` landing, `/admin/` pengurus, `/api/` backend (folder backend di luar public_html).

## Tampilan
Acuan utama: `frontend-pengurus/mockup/admin-wakaf.html`.
- Mobile first (maks 480px), rencana PWA, terasa seperti aplikasi native bergaya Google.
- Font Plus Jakarta Sans, ikon Lucide.
- Biru #1a73e8 (utama), oranye #f29900 (donasi), ungu #9334e6 (belum dibayar), merah #c5221f, teks #1f2328, latar #f4f5f7 dengan gradien pastel hijau-biru di atas.
- Card putih, radius 20px, jarak 16px, bayangan lebar tapi sangat tipis. Card program memakai foto sampul sebagai latar.
- Daftar/riwayat dalam satu card dengan garis pemisah. Ikon menu biru tanpa latar.
- Nominal ditulis lengkap (Rp1.500.000), bukan "1,5 jt". Label legend tidak bold nilainya.

## Rumus (semua dihitung dari transaksi, jangan disimpan sebagai kolom)
| Kode | Rumus |
|---|---|
| terbayar (per donatur) | SUM transaksi.nominal dengan batal_at IS NULL |
| sisa | max(0, wakaf.nominal − terbayar) |
| nominal | luas_m2 × harga_per_m2 (disimpan saat daftar, agar tidak berubah bila harga naik) |
| angsuran/bln | round(nominal ÷ durasi total) |
| durasi total | durasi_bulan + SUM perpanjangan.tambah_bulan |
| bulan ke | selisih bulan (hari ini − tanggal_mulai) + 1, maksimal durasi total |
| lunas | terbayar ≥ nominal |
| wakaf diterima | SUM terbayar semua wakaf di program |
| donasi | SUM donasi.nominal (deleted_at IS NULL) |
| dana terkumpul | wakaf diterima + donasi |
| belum dibayar | SUM sisa per donatur |
| kekurangan | max(0, target_dana − terkumpul − belum dibayar) |
| persen | round(terkumpul ÷ target_dana × 100) |
| pengeluaran | SUM pengeluaran.nominal (deleted_at IS NULL) |
| saldo kas | terkumpul − pengeluaran |
| luas diwakafkan | SUM wakaf.luas_m2 |
| belum ada wakif | max(0, target_luas − luas diwakafkan) |
| masuk bulan ini | transaksi + donasi pada bulan berjalan |

Catatan: estimasi kebutuhan (target_dana Rp600 jt) berbeda dari 192 × Rp3 jt = Rp576 jt. Selisih Rp24 jt perlu diberi keterangan.

## Web pengurus
| Halaman / card | Data | Tabel | API |
|---|---|---|---|
| Login | username, password | users | POST auth/login |
| Beranda: header | logo, nama lembaga, masjid, alamat | settings | GET settings |
| Beranda: card program | sampul, nama, status, persen, target luas, jumlah donatur, terkumpul, target dana | programs + rumus | GET programs |
| Program: info | target luas, target dana, harga/m² | programs | GET programs/{id} |
| Program: dana terkumpul | terkumpul, persen, diterima, donasi, belum dibayar, kekurangan | wakaf, transaksi, donasi | sama |
| Program: saldo kas | terkumpul, pengeluaran, saldo | + pengeluaran | sama |
| Program: 4 card menu | jumlah donatur, donasi, pengeluaran, masuk bulan ini | sama | sama |
| Program: tanah | luas diwakafkan, sisa (1 kotak = 1 m²) | wakaf | sama |
| Program: grafik | transaksi + donasi per bulan, 12 bulan terakhir | transaksi, donasi | GET programs/{id}/grafik |
| Program: setoran terbaru | 3 transaksi terakhir: nama, tanggal, metode, nominal | transaksi, donatur | GET programs/{id}/transaksi?limit=3 |
| Tambah/edit program | nama, deskripsi, target dana/luas, harga, sampul, QRIS, status, tampil | programs | POST/PUT programs |
| Daftar donatur | no, nama, alamat, luas, tanda lunas, total luas, cari | donatur, wakaf | GET programs/{id}/wakaf |
| Daftarkan donatur | nama, alamat, luas, nominal (otomatis), durasi, tanggal mulai | donatur, wakaf | POST programs/{id}/wakaf |
| Detail donatur | info, masa angsur, angsuran, terbayar, sisa, setoran per bulan, riwayat | wakaf, transaksi, perpanjangan | GET wakaf/{id} |
| Edit donatur | nama, alamat | donatur | PUT donatur/{id} |
| Perpanjang | tambah bulan, alasan (hanya bila belum lunas) | perpanjangan | POST wakaf/{id}/perpanjang |
| Catat pemasukan | cari donatur, tagihan, nominal, tanggal, metode, catatan | transaksi | POST transaksi |
| Pemasukan | grafik setoran, filter bulan, daftar | transaksi | GET programs/{id}/transaksi?bulan=YYYY-MM |
| Kuitansi | no ref WKF-YYYYMMDD-{id}, donatur, program, metode, pencatat, nominal, sisa, batalkan | transaksi | GET transaksi/{id}, POST transaksi/{id}/batal |
| Donasi (+form) | total, grafik per bulan, riwayat; nominal, tanggal, sumber, catatan | donasi | programs/{id}/donasi, donasi/{id} |
| Pengeluaran (+form) | total, riwayat; judul, nominal, tanggal, keterangan, foto | pengeluaran | programs/{id}/pengeluaran, pengeluaran/{id} |
| Laporan | per donatur: luas, nominal, setoran per bulan, total, sisa; ekspor CSV/PDF | wakaf, transaksi | GET programs/{id}/laporan |
| Riwayat aktivitas | aksi, pelaku, waktu | audit_log | GET audit |
| Pengaturan | lembaga, masjid, alamat, logo | settings | PUT settings |
| Menu, menu program | navigasi saja | - | POST auth/logout |

## Landing page dan portal wakif
| Bagian | Data | API |
|---|---|---|
| Profil | settings | GET publik/beranda |
| Program | yang aktif dan tampil_publik: sampul, progres, target, tanah, QRIS | sama |
| Pengeluaran | judul, tanggal, nominal, foto | sama |
| Donasi | total per minggu, tanpa nama | sama |
| Portal: masuk | ketik nama (tanpa password) | GET publik/wakif?q= |
| Portal: dashboard | luas, nominal, terkumpul, sisa, angsuran, riwayat (hanya baca) | GET publik/wakif/{id} |

## Aturan simpan (usulan)
- Nominal setoran harus > 0 dan tidak melebihi sisa.
- Transaksi tidak dihapus, hanya dibatalkan dengan alasan.
- Setiap tambah, ubah, batal masuk audit_log.
- Upload hanya JPG/PNG/WebP, maks 2 MB.
