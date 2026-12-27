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

export function pengaturan(){return head('Pengaturan','dashboard')+form(f('Nama lembaga','text',set.app)+f('Nama masjid','text',masjid.nama)+f('Alamat','area',masjid.alamat)+f('Logo','file'),'Simpan pengaturan','Pengaturan disimpan','dashboard').replace('<form','<form data-k="set"')+link('login','log-out','Keluar','red')}
