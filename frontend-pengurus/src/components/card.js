import { state, pics, sum } from '../data/dummy.js';
import { rp } from '../utils/format.js';

const amanBerkas = src => typeof src === 'string' && /^\/api\/berkas\/[a-f0-9]{32}\.(jpg|png|webp)$/.test(src);
export const bar = p=>`<div class="bar"><i style="width:${p}%"></i></div>`;
export const key = (l,v,c)=>`<div class="key" style="--c:${c||'var(--line)'}">${l}<b>${v}</b></div>`;
export const art = (i,k=pics[i])=>amanBerkas(state.sampul[i])?`<img class="bg" alt="" src="${state.sampul[i]}">`:`<img class="bg" alt="" src="https://loremflickr.com/600/400/${k}?lock=${i+7}" onerror="this.remove()">`;
export const catatan = (judul,a,k,warna)=>`<section class="box"><small>Total ${judul}</small><div class="big">${rp(sum(a))}</div></section>`;
