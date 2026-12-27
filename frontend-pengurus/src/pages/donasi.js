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

function formD(x){return head(x?'Edit donasi':'Catat donasi','infaq')+form(f('Nama','text',x?.nama||'')+f('Nominal (Rp)','text',x?.n)+f('Tanggal','date',x?.tgl||'2026-12-26')+f('Catatan','text',x?.ket||''),'Simpan donasi','Donasi disimpan','infaq').replace('<form','<form data-k="don"')+(x?hapus('d'):'')}

export function infaq(){return head('Donasi','program-detail')+catatan('donasi',donasi)+chart('Donasi per bulan',perBulan(donasi))+urut(donasi,'e-d')+`<a class="btn fill fab" href="#infaq-form">${I('plus')}Catat donasi</a>`}

export function infaqForm(){return formD(donasi[state.editId])}
