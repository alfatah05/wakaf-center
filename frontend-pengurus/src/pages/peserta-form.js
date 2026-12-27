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

export function pesertaForm(){return head('Edit donatur','keanggotaan')+form(f('Nama lengkap','text',wakif[state.dn][0])+f('Alamat','text',wakif[state.dn][1]),'Simpan perubahan','Donatur diperbarui','d'+state.dn).replace('<form','<form data-k="don2"')}
