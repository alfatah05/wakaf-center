export const HARGA = 3000000;
export const TARGET_M2 = 192;
export const TARGET_DANA = 600000000;

export const masjid = {
  nama: 'Masjid Al-Muqhim',
  alamat: 'Perum. Pesona Gading Cibitung 2',
};

export const program = {
  nama: 'Pengadaan lahan',
  desk: 'Pembebasan lahan untuk perluasan masjid.',
};

export const wakif = [
  ['BPK. NANANG', 'RT 005/020', 2, 6000000, 500000],
  ['BPK. HERI W', 'RT 002/020', 2, 6000000, 500000],
  ['BPK. UMAM', 'RT 005/020', 2, 6000000, 500000],
  ['BPK. YUSUP', 'RT 005/020', 1, 3000000, 250000],
  ['USTAZD IDRIS', 'RT 001/020', 3, 9000000, 750000],
  ['USTAZD EEF S', 'RT 005/020', 1, 3000000, 250000],
  ['BPK. SUTADI', 'RT 002/020', 1, 3000000, 250000],
  ['USTAZD A. YANI', 'RT 002/020', 1, 3000000, 250000],
  ['USTAZD DALIMUN', 'RT 004/020', 1, 3000000, 250000],
  ['BPK. SUROSO', 'RT 003/020', 1, 3000000, 250000],
  ['BPK. SUGENG', 'RT 001/020', 2, 6000000, 500000],
  ['BPK. PARLAN UP', 'RT 004/020', 3, 9000000, 750000],
  ['BPK. MUSTOFA', 'RT 006/020', 1, 3000000, 250000],
  ['IBU. DIAN', 'RT 006/020', 1, 3000000, 250000],
];

export const donasi = [{ tgl: '2026-12-20', label: 'Desember 2026', n: 1500000 }];
export const pengeluaran = [];
export const BELUM_BAYAR = 60500000;

export const m2Terdaftar = wakif.reduce((t, w) => t + w[2], 0);
export const danaWakaf = wakif.reduce((t, w) => t + w[4], 0);
export const danaDonasi = donasi.reduce((t, d) => t + d.n, 0);
export const terkumpul = danaWakaf + danaDonasi;
export const kekurangan = TARGET_DANA - terkumpul - BELUM_BAYAR;

export const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
export const pemasukanBulan = BULAN.map((_, i) => (i === 11 ? danaWakaf : 0));
export const donasiBulan = BULAN.map((_, i) => (i === 11 ? danaDonasi : 0));
