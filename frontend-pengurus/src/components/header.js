import { masjid } from '../data/dummy.js';
import { esc } from '../utils/format.js';

export const I = n => `<i data-lucide="${n}"></i>`;
export const btn = (h,i,l)=>`<a class="ic" href="#${h}" aria-label="${esc(l)}">${I(i)}</a>`;
export const head = (t,back,act='')=>`<header>${back?`<a class="ic" href="#${back}" data-back aria-label="Kembali">${I('chevron-left')}</a>`:''}<h1>${esc(t)}</h1>${act}${t=='Masuk admin'||t=='Menu'||t=='Daftar Donatur'?'':btn('menu','menu','Menu')}</header>`;
export const logo = `<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="14" fill="#1a73e8"/><path d="M24 9v4M24 13c-7 4-11 8-11 13h22c0-5-4-9-11-13ZM13 26v11h22V26M20 37v-4a4 4 0 0 1 8 0v4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const kop = ()=>`<div class="kop">${logo}<h1>Wakaf Center</h1><b>${esc(masjid.nama)}</b><small>${I('map-pin')}${esc(masjid.alamat)}</small></div>`;
