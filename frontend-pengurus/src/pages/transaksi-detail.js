import { I, btn, head, kop, logo } from '../components/header.js';
import { list, satu, urut, bulanan } from '../components/list.js';
import { bar, key, art, catatan } from '../components/card.js';
import { chart } from '../components/chart.js';
import { f, form, auto, link, hapus } from '../components/form.js';
import { rp, m2, tgl, iso, BLN, esc } from '../utils/format.js';
import {
  state, wakif, donatur, programs, prog, luas, sisa, wakafBln, donasi, keluar,
  masjid, set, kumpul, persen, sum, perBulan, trxList, baris, luasTotal,
} from '../data/dummy.js';
import { transaksi } from './transaksi.js';

export function transaksiDetail(){const [i,j]=state.tx,w=wakif[i],h=w[7][j];if(!h)return transaksi();return head('Detail transaksi','transaksi')+`<section class="box struk"><span class="cek">${I('check')}</span><small>Pemasukan berhasil dicatat</small><div class="big">${rp(h[2])}</div><small>${esc(h[0])}</small><hr><dl class="info">${[['No. referensi','WKF-'+iso(h[0]).replace(/-/g,'')+'-'+(state.tid[i]?.[j] ?? (String(i)+j))],['Donatur',w[0]],['Alamat',w[1]],['Program',prog.nama],['Metode',h[1]],['Dicatat oleh','Admin']].map(([a,b])=>`<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl><hr><dl class="info"><div><dt>Nominal wakaf</dt><dd>${rp(w[3])}</dd></div><div><dt>Sisa tagihan</dt><dd>${rp(Math.max(0,w[3]-w[4]))}</dd></div></dl></section><button class="btn fill" onclick="print()">${I('printer')}Cetak kuitansi</button><details><summary class="btn red">${I('ban')}Batalkan transaksi</summary><form data-k="batal" data-msg="Transaksi dibatalkan" data-go="transaksi">${f('Alasan pembatalan','area').replace('<textarea','<textarea required')}<button class="btn red">Ya, batalkan</button></form></details>`}
