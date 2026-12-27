import { I, btn, head, kop, logo } from '../components/header.js';
import { list, satu, urut, bulanan } from '../components/list.js';
import { bar, key, art, catatan } from '../components/card.js';
import { chart } from '../components/chart.js';
import { f, form, auto, link, hapus } from '../components/form.js';
import { rp, m2, tgl, iso, BLN } from '../utils/format.js';
import {
  state, wakif, donatur, programs, prog, luas, sisa, wakafBln, donasi, keluar,
  masjid, set, kumpul, persen, sum, perBulan, trxList, baris, luasTotal,
} from '../data/dummy.js';

export function programMenu(){return head('Menu program','program-detail')+`<section class="box menuk">${list([['Edit program','Target, foto, QRIS','','program-edit','','pencil'],['Daftarkan donatur','Ikutkan ke program','','daftar','','user-plus'],['Pengeluaran','Catatan dan bukti','','pengeluaran','','receipt'],['Laporan','Rekap dan ekspor','','laporan','','file-text'],['Riwayat aktivitas','Jejak perubahan','','audit','','history']])}</section>`}
