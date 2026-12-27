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

export function transaksi(){const a=trxList().filter(r=>iso(r[1].split(',')[0]).startsWith(state.bulanPilih));return head('Pemasukan','program-detail')+chart('Setoran donatur per bulan',wakafBln)+f('Bulan','month',state.bulanPilih).replace('<input','<input id="bulan"')+(a.length?satu(list(a)):'<section class="box"><small>Belum ada pemasukan di bulan ini.</small></section>')+`<a class="btn fill fab" href="#input">${I('plus')}Catat pemasukan</a>`}
