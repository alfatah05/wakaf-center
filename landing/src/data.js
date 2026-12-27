export let HARGA = 3000000;
export let TARGET_M2 = 192;
export let TARGET_DANA = 600000000;

export const masjid = {
  nama: 'Masjid Al-Muqhim',
  alamat: 'Perum. Pesona Gading Cibitung 2',
};

export const program = {
  nama: 'Pengadaan lahan',
  desk: 'Pembebasan lahan untuk perluasan masjid.',
};

export let wakif = [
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

export let donasi = [{ tgl: '2026-12-20', label: 'Desember 2026', n: 1500000 }];
export let pengeluaran = [];
export let BELUM_BAYAR = 60500000;

export let m2Terdaftar = wakif.reduce((t, w) => t + w[2], 0);
export let danaWakaf = wakif.reduce((t, w) => t + w[4], 0);
export let danaDonasi = donasi.reduce((t, d) => t + d.n, 0);
export let terkumpul = danaWakaf + danaDonasi;
export let kekurangan = TARGET_DANA - terkumpul - BELUM_BAYAR;

export const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
export let pemasukanBulan = BULAN.map((_, i) => (i === 11 ? danaWakaf : 0));
export let donasiBulan = BULAN.map((_, i) => (i === 11 ? danaDonasi : 0));
export let masuk12 = null;
export let donasi12 = null;
export let bayar24 = null;
export let mulai = '2026-12-01';

export function pasang(d) {
  if (!d) return;
  if (d.settings?.nama) masjid.nama = d.settings.nama;
  if (d.settings?.alamat) masjid.alamat = d.settings.alamat;
  if (d.mulai) mulai = String(d.mulai).slice(0, 10);
  if (!d.program) {
    wakif = [];
    pengeluaran = [];
    donasi = [];
    bayar24 = [];
    masuk12 = [];
    donasi12 = [];
    m2Terdaftar = 0;
    danaWakaf = 0;
    danaDonasi = 0;
    terkumpul = 0;
    BELUM_BAYAR = 0;
    kekurangan = 0;
    program.qris = '';
    return;
  }
  const p = d.program;
  HARGA = +p.harga || HARGA;
  TARGET_M2 = +p.target_m2 || TARGET_M2;
  TARGET_DANA = +p.target_dana || TARGET_DANA;
  program.nama = p.nama || program.nama;
  program.desk = p.desk || program.desk;
  program.qris = /^\/api\/berkas\/[a-f0-9]{32}\.(jpg|png|webp)$/.test(p.qris || '') ? p.qris : '';
  wakif = (d.wakif || []).map(w => [w.nama, w.alamat, +w.luas, +w.nominal, +w.terbayar, +w.bulan_ke || 1, +w.durasi || 12]);
  bayar24 = (d.wakif || []).map(w => w.bulan || []);
  pengeluaran = (d.pengeluaran || []).map(x => ({ ket: x.judul, tgl: x.tanggal, n: +x.nominal }));
  donasi = [{ tgl: '', n: +p.donasi || 0 }];
  m2Terdaftar = +p.luas || 0;
  danaWakaf = +p.wakaf_diterima || 0;
  danaDonasi = +p.donasi || 0;
  terkumpul = +p.terkumpul || 0;
  BELUM_BAYAR = +p.belum_dibayar || 0;
  kekurangan = +p.kekurangan || 0;
  masuk12 = d.masuk12 || [];
  donasi12 = d.donasi12 || [];
}
