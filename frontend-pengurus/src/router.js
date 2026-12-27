import { toast } from './components/toast.js';
import { key } from './components/card.js';
import { rp, esc } from './utils/format.js';
import { api } from './api.js';
import { state, wakif, donatur, donasi, keluar, laporanCsv, programs, muat } from './data/dummy.js';
import { simpanForm, hapusCatatan } from './data/simpan.js';
import { sheet, gagal, swap, go, replaceHash, setRenderer } from './native.js';
import { menu } from './pages/menu.js';
import { programMenu } from './pages/program-menu.js';
import { login } from './pages/login.js';
import { dashboard, kosong } from './pages/beranda.js';
import { programDetail } from './pages/program.js';
import { programForm, programEdit } from './pages/program-form.js';
import { peserta } from './pages/peserta.js';
import { daftar } from './pages/daftar.js';
import { keanggotaan } from './pages/keanggotaan.js';
import { pesertaForm } from './pages/peserta-form.js';
import { perpanjang } from './pages/perpanjang.js';
import { input } from './pages/input.js';
import { transaksi } from './pages/transaksi.js';
import { transaksiDetail } from './pages/transaksi-detail.js';
import { infaq, infaqForm } from './pages/donasi.js';
import { pengeluaran, pengeluaranForm } from './pages/pengeluaran.js';
import { laporan, cetakLaporan } from './pages/laporan.js';
import { audit } from './pages/audit.js';
import { pengaturan } from './pages/pengaturan.js';

const P = {
  menu, 'program-menu': programMenu, login, dashboard, kosong,
  'program-detail': programDetail, 'program-form': programForm, 'program-edit': programEdit,
  peserta, 'peserta-form': pesertaForm, daftar, keanggotaan, perpanjang, input, transaksi,
  'transaksi-detail': transaksiDetail, infaq, 'infaq-form': infaqForm,
  pengeluaran, 'pengeluaran-form': pengeluaranForm, laporan, audit, pengaturan,
};

export async function start() {
  const app = document.getElementById('app');
  let sesi = false;
function bacaSampul(el){
 const url=URL.createObjectURL(el.files[0]),im=new Image();
 im.onload=()=>{const s=Math.min(1,1200/Math.max(im.width,im.height)),c=document.createElement('canvas');
  c.width=im.width*s;c.height=im.height*s;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
  state.sampulBaru=c.toDataURL('image/jpeg',.8);URL.revokeObjectURL(url);tampilSampul(el.closest('label'),state.sampulBaru)};
 im.onerror=()=>{URL.revokeObjectURL(url);toast('Foto tidak bisa dibaca')};
 im.src=url;
}
function tampilSampul(label,src){
 let p=label.parentNode.querySelector('.pratinjau');
 if(!p){p=document.createElement('img');p.className='pratinjau';p.alt='Pratinjau sampul';p.style.cssText='width:100%;height:180px;object-fit:cover;border-radius:var(--r)';label.after(p)}
 p.src=src;
}
addEventListener('change',e=>{const el=e.target;
 if(el.type=='file'&&el.files[0]&&el.closest('label')?.textContent.includes('Foto sampul'))return bacaSampul(el);
 if(el.type=='file'&&el.files[0]){const r=new FileReader();r.onload=()=>state.unggah=r.result;r.readAsDataURL(el.files[0])}
 if(el.id=='bulan'){state.bulanPilih=el.value;render()}});
addEventListener('input',e=>{if(e.target.id=='luasBaru'){const harga=state.harga||3000000;app.querySelector('[data-rp]').value=e.target.value?(+e.target.value*harga).toLocaleString('id-ID'):''}});
addEventListener('click',e=>{const h=e.target.closest('[data-hapus]');
 if(h){const d=h.dataset.hapus=='d';sheet('Hapus catatan?','Catatan yang dihapus tidak bisa dikembalikan.',async()=>{
  try{await hapusCatatan(d);toast('Catatan dihapus');replaceHash(d?'infaq':'pengeluaran')}catch(err){toast(err.pesan||'Gagal menyimpan')}});return}
 if(e.target.closest('#csv')){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+laporanCsv()],{type:'text/csv'}));a.download='laporan-wakaf.csv';a.click();return}
 if(e.target.closest('#pdf')){cetakLaporan().catch(()=>toast('Gagal membuat PDF'));return}});
function render(){
 if (!sesi) {
  if (location.hash !== '#login') { replaceHash('login'); return; }
  gambar();
  return;
 }
 const hashMentah = location.hash.slice(1);
 const pm = hashMentah.match(/^p(\d+)$/);
 const idx = pm ? +pm[1] : state.cur;
 const ingin = state.ids[idx];
 if (!state.siap || (ingin && ingin !== state.termuat)) {
  muat(ingin).then(() => gambar()).catch(() => { app.innerHTML = gagal(); window.lucide && lucide.createIcons(); });
  return;
 }
 gambar();
}
function gambar(){
 let h=location.hash.slice(1);const m=h.match(/^p(\d+)$/);if(m){state.cur=+m[1];h='program-detail'}
 const d=h.match(/^d(\d+)$/);if(d){state.dn=+d[1];h='keanggotaan'}
 state.unggah='';state.sampulBaru='';state.editId=-1;
 const e=h.match(/^e-([dk])(\d+)$/);if(e){state.editId=+e[2];h=e[1]=='d'?'infaq-form':'pengeluaran-form'}
 const t=h.match(/^t(\d+)_(\d+)$/);if(t){state.tx=[+t[1],+t[2]];h='transaksi-detail'}
 const k=P[h]?h:'dashboard';
 let html;try{html=(k==='dashboard'&&programs.length===0)?kosong():P[k]()}catch(err){html=gagal()}
 swap(app, html);
 if(k=='program-edit'&&state.sampul[state.cur]){const l=[...app.querySelectorAll('label')].find(l=>l.textContent.includes('Foto sampul'));l&&tampilSampul(l,state.sampul[state.cur])}
 document.querySelector('meta[name=theme-color]').content='#f4f5f7';
 window.lucide&&lucide.createIcons();
}
addEventListener('submit',async e=>{e.preventDefault();const F=e.target;const btn=F.querySelector('button');if(btn?.disabled)return;if(btn)btn.disabled=true;
 if(!sesi||location.hash==='#login'){const [username,password]=[...F.querySelectorAll('input')].map(x=>x.value);try{await api('auth/login',{username,password});sesi=true;state.siap=false;toast(F.dataset.msg);replaceHash(F.dataset.go||'dashboard')}catch(err){if(btn)btn.disabled=false;toast(err.pesan||'Username atau password salah')}return}
 try{await simpanForm(F);toast(F.dataset.msg);replaceHash(F.dataset.go)}catch(err){if(btn)btn.disabled=false;toast(err.pesan||'Gagal menyimpan')}});
addEventListener('click',e=>{const t=e.target instanceof Element?e.target:e.target?.parentElement;const a=t?.closest?.('a[href="#login"]');if(!a||!sesi)return;sesi=false;state.siap=false;api('auth/logout',{}).catch(()=>{})},true);
addEventListener('click',e=>{const b=e.target.closest('[data-t]');b&&toast(b.dataset.t)});
addEventListener('click',e=>{const m=e.target.closest('.more');if(m){e.preventDefault();state.cur=+m.dataset.p;go('program-form')}});
addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.classList.contains('more')){e.preventDefault();e.target.click()}});
addEventListener('input',e=>{if(e.target.id=='q')app.querySelectorAll('tbody tr').forEach(r=>r.style.display=r.textContent.toLowerCase().includes(e.target.value.toLowerCase())?'':'none')});
// autocomplete donatur
function sarankan(el){
 const q=el.value.toLowerCase(),box=el.closest('.ac'),m=q?donatur.filter(n=>n.toLowerCase().split(' ').some((_,i,a)=>a.slice(i).join(' ').startsWith(q))&&n.toLowerCase()!==q):[];
 const g=m.find(n=>n.toLowerCase().startsWith(q));
 box.querySelector('.ghost').innerHTML=g?esc(el.value)+`<span>${esc(g.slice(q.length))}</span>`:'';
 const l=box.querySelector('.saran');l.hidden=!m.length;
 l.innerHTML=m.map(n=>{const i=n.toLowerCase().indexOf(q);return `<button type="button" data-n="${esc(n)}"><span>${esc(n.slice(0,i))}</span>${esc(n.slice(i,i+q.length))}<span>${esc(n.slice(i+q.length))}</span></button>`}).join('');
 const w=wakif.find(w=>w[0].toLowerCase()===q),tg=document.getElementById('tagihan');
 if(tg){tg.hidden=!w;tg.innerHTML=w?key('Sisa tagihan',rp(Math.max(0,w[3]-w[4])),'var(--g)')+key('Sudah dibayar',rp(w[4])+' dari '+rp(w[3])):''}
 el.setCustomValidity(donatur.some(n=>n.toLowerCase()===q)?'':'Pilih nama donatur dari saran');
}
function pilih(n){const el=document.getElementById('donatur');el.value=n;sarankan(el)}
addEventListener('input',e=>{
 const el=e.target;
 if(el.id=='donatur')sarankan(el);
 if('rp' in el.dataset){const d=el.value.replace(/\D/g,'');el.value=d?Number(d).toLocaleString('id-ID'):''}
});
addEventListener('click',e=>{const b=e.target.closest('[data-n]');b&&pilih(b.dataset.n)});
addEventListener('keydown',e=>{
 if(e.target.id!='donatur'||!['Tab','Enter','ArrowRight'].includes(e.key))return;
 const b=document.querySelector('.saran:not([hidden]) button');
 if(b){if(e.key!='Tab')e.preventDefault();pilih(b.dataset.n)}
});
addEventListener('click',e=>{const r=e.target.closest('tr[data-go]');if(r)go(r.dataset.go)});
addEventListener('click',e=>{if(e.target.closest('#coba'))render()});
function sejajar(){const th=app.querySelector('.wakif th:last-child'),v=document.getElementById('total');if(th&&v&&v.style)v.style.width=th.offsetWidth+'px'}
addEventListener('resize',sejajar);addEventListener('input',sejajar);
setRenderer(()=>{render();sejajar()});
try{await api('auth/me');sesi=true}catch(e){sesi=false}
if(!sesi&&location.hash!=='#login')replaceHash('login');else{render();sejajar()}
document.fonts&&document.fonts.ready.then(sejajar);
}
