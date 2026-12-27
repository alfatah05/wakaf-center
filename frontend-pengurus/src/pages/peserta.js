import { I, btn, head, kop, logo } from '../components/header.js';
import { list, satu, urut, bulanan } from '../components/list.js';
import { bar, key, art, catatan } from '../components/card.js';
import { chart } from '../components/chart.js';
import { f, form, auto, link, hapus } from '../components/form.js';
import { rp, m2, esc } from '../utils/format.js';
import {
  state, wakif, donatur, programs, prog, luas, sisa, wakafBln, donasi, keluar,
  masjid, set, kumpul, persen, sum, perBulan, trxList, baris, luasTotal,
} from '../data/dummy.js';

export function peserta(){return head('Daftar Donatur','program-detail',btn('daftar','plus','Tambah donatur'))+`<div class="cari">${I('search')}<input type="search" id="q" placeholder="Cari nama atau alamat" aria-label="Cari donatur"></div><small>Nama hijau = sudah lunas</small><div class="tbl wakif"><table><thead><tr><th>No</th><th>Nama</th><th>Alamat</th><th>Luas</th></tr></thead><tbody>${wakif.map((w,i)=>`<tr data-go="d${i}"><td>${i+1}</td><td><a class="${w[4]>=w[3]?'lunas':''}" href="#d${i}">${esc(w[0])}</a></td><td>${esc(w[1])}</td><td>${w[2]}</td></tr>`).join('')}</tbody></table></div><div class="island"><b>Total</b><b id="total">${m2(luasTotal())} m²</b></div>`}
