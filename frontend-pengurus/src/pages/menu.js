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

export function menu(){return head('Menu','dashboard')+`<section class="box menuk">${list([['Beranda','Daftar program','','dashboard','','house'],['Pengaturan','Data lembaga dan akun','','pengaturan','','settings'],['Riwayat aktivitas','Jejak perubahan','','audit','','history'],['Keluar','Akhiri sesi admin','','login','','log-out']])}</section>`}
