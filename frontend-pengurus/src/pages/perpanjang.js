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

export function perpanjang(){return head('Perpanjang periode','keanggotaan')+`<small>Sisa target ${rp(wakif[state.dn][3]-wakif[state.dn][4])}. Target tidak berubah.</small>`+form(f('Tambahan bulan','number','6')+f('Alasan','area'),'Perpanjang periode','Periode diperpanjang','keanggotaan')}
