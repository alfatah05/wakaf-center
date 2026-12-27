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

export function input(){return head('Catat pemasukan','program-detail')+form(auto('Donatur')+'<div id="tagihan" hidden></div>'+f('Nominal (Rp)')+`<div class="two">${f('Tanggal terima','date','2026-12-26')}${f('Metode',['Tunai','Transfer'])}</div>`+f('Catatan (opsional)'),'Simpan pemasukan','Pemasukan disimpan','transaksi').replace('<form','<form data-k="masuk"')}
