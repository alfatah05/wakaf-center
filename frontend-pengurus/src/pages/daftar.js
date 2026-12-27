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

export function daftar(){return head('Pendaftaran donatur','peserta')+form(f('Nama lengkap')+f('Alamat')+`<label>Total wakaf (m²)<input id="luasBaru" type="number" step="0.25" min="0.25" inputmode="decimal" required></label>`+f('Nominal (Rp)')+f('Durasi (bulan)','number','12')+f('Tanggal mulai','date','2026-12-26'),'Daftarkan','Donatur didaftarkan','peserta').replace('<form','<form data-k="baru"')}
