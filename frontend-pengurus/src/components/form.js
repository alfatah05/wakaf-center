import { I } from './header.js';
import { esc } from '../utils/format.js';

export const f = (l,t='text',v='')=>`<label>${l}${Array.isArray(t)?`<select>${t.map(o=>`<option${o==v?' selected':''}>${esc(o)}</option>`).join('')}</select>`:t=='area'?`<textarea>${esc(v)}</textarea>`:l.includes('(Rp)')?`<input type="text" inputmode="numeric" data-rp value="${v?Number(v).toLocaleString('id-ID'):''}" required>`:`<input type="${t}" value="${esc(v)}">`}</label>`;
export const auto = l=>`<div class="ac"><label for="donatur">${l}</label><div class="ac-box"><div class="ghost" aria-hidden="true"></div><input id="donatur" autocomplete="off" placeholder="Ketik nama donatur" required></div><div class="saran" hidden></div></div>`;
export const form = (fields,btn,msg,go)=>`<form data-msg="${esc(msg)}" data-go="${go}">${fields}<button class="btn fill">${I('check')}${btn}</button></form>`;
export const link = (h,i,t,c='')=>`<a class="btn ${c}" href="#${h}">${I(i)}${esc(t)}</a>`;
export const hapus = t=>`<button type="button" class="btn red" data-hapus="${t}">${I('trash-2')}Hapus catatan</button>`;
