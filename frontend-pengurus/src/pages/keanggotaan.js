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

export function keanggotaan(){const [n,a,l,k,t,dur,ke,h]=wakif[state.dn],p=Math.round(t/k*100);return head(n,'peserta',`<a class="ic" href="#peserta-form" aria-label="Edit donatur">${I('pencil')}</a>`)+`<section class="box"><dl class="info">${[['Nama',esc(n)],['Alamat',esc(a)],['Total wakaf (m²)',l.replace(' m²','')],['Nominal (Rp)',k.toLocaleString('id-ID')],['Masa angsur',dur+' bulan'],['Estimasi angsuran',Math.round(k/dur).toLocaleString('id-ID')+'/bln']].map(([j,v])=>`<div><dt>${j}</dt><dd>${v}</dd></div>`).join('')}</dl></section><section class="box"><small class="judul-dana">${I('coins')}Jumlah terkumpul</small><div class="big">${rp(t)}</div>${bar(p,100-p)}${key('Jumlah Terkumpul',rp(t),'var(--g)')}${key('Sisa',rp(k-t),'#a8c7fa')}</section>${link('input','plus','Catat pemasukan','fill')}${t<k?link('perpanjang','calendar-plus','Perpanjang periode'):''}<h2 class="sec">Setoran per bulan</h2>${bulanan(dur,ke,h)}<h2 class="sec">Riwayat setoran</h2>${list(h.map(([d,m,v])=>[d,m,rp(v),'transaksi-detail']))}`}
