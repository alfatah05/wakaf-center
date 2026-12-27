import { I } from './header.js';
import { rp, tgl, BLN, esc } from '../utils/format.js';

export const list = a=>`<div class="list">${a.map(([t,s,v='',h,x='',ic])=>`<${h?`a href="#${h}"`:'div'}>${ic?`<span class="mi">${I(ic)}</span>`:''}<div class="grow"><b>${esc(t)}</b><small>${esc(s)}</small>${x}</div><div class="num">${esc(v)}</div>${h?I('chevron-right'):''}</${h?'a':'div'}>`).join('')}</div>`;
export const menuList = a=>`<div class="list menu-list">${a.map(([t,s,h,ic])=>`<a href="#${h}"><span class="mi">${I(ic)}</span><b>${esc(t)}</b><small>${esc(s)}</small>${I('chevron-right')}</a>`).join('')}</div>`;
export const satu = x=>`<section class="box menuk">${x}</section>`;
export const urut = (a,h)=>a.length?satu(list(a.map((x,i)=>[x.nama||x.ket,x.nama?tgl(x.tgl)+(x.ket?' · '+x.ket:''):tgl(x.tgl),rp(x.n),h+i,x.tgl]).sort((p,q)=>q[4].localeCompare(p[4])).map(x=>x.slice(0,4)))):'';
export const bulanan = (dur,ke,h)=>{const kini=new Date();return `<div class="tbl wakif"><table><thead><tr><th scope="col">No</th><th scope="col">Bulan</th><th scope="col" class="kanan">Nominal</th></tr></thead><tbody>${Array.from({length:Math.min(ke,dur)},(_,i)=>{const d=new Date(kini.getFullYear(),kini.getMonth()-(ke-1)+i,1),b=BLN[d.getMonth()]+' '+d.getFullYear(),n=h.reduce((t,[tg,,v])=>tg.endsWith(b)?t+v:t,0);return `<tr><td>${i+1}</td><td>${b}</td><td class="kanan">${n?rp(n):'-'}</td></tr>`}).join('')}</tbody></table></div>`};
