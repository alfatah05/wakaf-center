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

function formK(x){return head(x?'Edit pengeluaran':'Catat pengeluaran','pengeluaran')+form(f('Judul pengeluaran','text',x?.ket||'')+f('Nominal (Rp)','text',x?.n)+f('Tanggal','date',x?.tgl||'2026-12-26')+f('Keterangan','area',x?.info||'')+f('Foto bukti','file')+(x?.foto?`<img src="${x.foto}" alt="Foto bukti" style="width:100%;border-radius:var(--r)">`:'<small>Belum ada foto bukti</small>'),'Simpan pengeluaran','Pengeluaran disimpan','pengeluaran').replace('<form','<form data-k="kel"')+(x?hapus('k'):'')}

export function pengeluaran(){return head('Pengeluaran','program-detail')+catatan('pengeluaran',keluar)+urut(keluar,'e-k')+`<a class="btn fill fab" href="#pengeluaran-form">${I('plus')}Catat pengeluaran</a>`}

export function pengeluaranForm(){return formK(keluar[state.editId])}
