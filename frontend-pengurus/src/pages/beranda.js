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

function angkaKartu(i){return state.kartu[i] || { persen: persen(), luas: luas.target, donatur: wakif.length, terkumpul: kumpul(), target: prog.target, status: 'Aktif' }}
function dash(){return `<div class="hw"><svg class="siluet" viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 120V96h60V50l8-16 8 16v46h50V78c0-28 30-42 68-56V8h12v14c38 14 68 28 68 56v18h50V50l8-16 8 16v46h60v24Z"/></svg>${kop()}</div><header>${btn('pengaturan','settings','Pengaturan')}<h1>Program Wakaf</h1>${btn('menu','menu','Menu')}</header>${programs.map((n,i)=>{const k=angkaKartu(i);return `<a class="prog" href="#p${i}">${art(i)}<div class="isi"><div class="atas"><h2>${esc(n)}</h2><span class="status">${esc(k.status)}</span></div><dl class="angka">${[['Terkumpul',k.persen+'%'],['Target tanah',m2(k.luas)+' m²'],['Donatur',k.donatur]].map(([j,v])=>`<div><dt>${j}</dt><dd>${v}</dd></div>`).join('')}</dl><div class="dana"><b>${rp(k.terkumpul)}</b><span>dari ${rp(k.target)}</span></div>${bar(k.persen)}</div></a>`}).join('')}<a class="btn fill fab" href="#program-form">${I('plus')}Program</a>`}
function pasang(h){h=h.replace('<h1>Wakaf Center</h1>',`<h1>${esc(set.app)}</h1>`);return /^\/api\/berkas\/[a-f0-9]{32}\.(jpg|png|webp)$/.test(set.logo||'')?h.replace(logo,`<img class="logo" alt="Logo" src="${set.logo}" style="object-fit:cover;border-radius:16px">`):h}

export function dashboard(){return pasang(dash())}
export function kosong(){const kotak=`<section class="box kosong">${I('folder-open')}<b>Belum ada program</b><small>Buat program wakaf pertama untuk mulai mencatat donatur dan pemasukan.</small>${link('program-form','plus','Buat program','fill')}</section>`;const h=pasang(dash());return /<a class="prog"/.test(h)?h.replace(/<a class="prog"[\s\S]*<\/a>(?=<a class="btn fill fab")/,kotak):h.replace('<a class="btn fill fab"',kotak+'<a class="btn fill fab"')}
