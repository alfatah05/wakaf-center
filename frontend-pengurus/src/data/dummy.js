import { BLN, rp, m2, tgl, iso, angka } from '../utils/format.js';

export const state = {
  dn: 0,
  cur: 0,
  sampul: {},
  sampulBaru: '',
  editId: -1,
  unggah: '',
  bulanPilih: '2026-12',
  wakafMasuk: 5500000,
  belumBayar: 60500000,
  tx: [0, 0],
};
try { state.sampul = JSON.parse(localStorage.getItem('wakafSampul')) || {}; } catch (e) {}

export const wakif=[
['BPK. NANANG','RT 005/020','2 m²',6000000,500000,12,1,[['20 Desember 2026','Tunai',500000]]],
['BPK. HERI W','RT 002/020','2 m²',6000000,500000,12,1,[['20 Desember 2026','Tunai',500000]]],
['BPK. UMAM','RT 005/020','2 m²',6000000,500000,12,1,[['20 Desember 2026','Tunai',500000]]],
['BPK. YUSUP','RT 005/020','1 m²',3000000,250000,12,1,[['20 Desember 2026','Tunai',250000]]],
['USTAZD IDRIS','RT 001/020','3 m²',9000000,750000,12,1,[['20 Desember 2026','Tunai',750000]]],
['USTAZD EEF S','RT 005/020','1 m²',3000000,250000,12,1,[['20 Desember 2026','Tunai',250000]]],
['BPK. SUTADI','RT 002/020','1 m²',3000000,250000,12,1,[['20 Desember 2026','Tunai',250000]]],
['USTAZD A. YANI','RT 002/020','1 m²',3000000,250000,12,1,[['20 Desember 2026','Tunai',250000]]],
['USTAZD DALIMUN','RT 004/020','1 m²',3000000,250000,12,1,[['20 Desember 2026','Tunai',250000]]],
['BPK. SUROSO','RT 003/020','1 m²',3000000,250000,12,1,[['20 Desember 2026','Tunai',250000]]],
['BPK. SUGENG','RT 001/020','2 m²',6000000,500000,12,1,[['20 Desember 2026','Tunai',500000]]],
['BPK. PARLAN UP','RT 004/020','3 m²',9000000,750000,12,1,[['20 Desember 2026','Tunai',750000]]],
['BPK. MUSTOFA','RT 006/020','1 m²',3000000,250000,12,1,[['20 Desember 2026','Tunai',250000]]],
['IBU. DIAN','RT 006/020','1 m²',3000000,250000,12,1,[['20 Desember 2026','Tunai',250000]]]];
export const donatur = wakif.map(w => w[0]);
export const masjid = { nama: 'MASJID AL-MUQHIM', alamat: 'Perum. Pesona Gading Cibitung 2' };
export const set = { app: 'Wakaf Center', logo: '' };
try { const d = JSON.parse(localStorage.getItem('wakafSet')); if (d) { Object.assign(set, d.set); Object.assign(masjid, d.masjid); } } catch (e) {}
export const programs = ['Pengadaan lahan'];
export const pics = ['landscape,field','mosque','water,well','charity'];
export const luas = { target: 192, isi: 22 };
export const sisa = luas.target - luas.isi;
export const prog = { nama: programs[0], desk: 'Pembebasan lahan untuk perluasan masjid.', target: 600000000 };
export const wakafBln = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5.5];
export const donasi = [{ tgl: '2026-12-20', n: 1500000, ket: 'Donasi' }];
export const keluar = [];
export const sum = a => a.reduce((t, x) => t + x.n, 0);
export const kumpul = () => state.wakafMasuk + sum(donasi);
export const persen = () => Math.round(kumpul() / prog.target * 100);
export const perBulan = a => BLN.map((_, i) => a.reduce((t, x) => x.tgl.startsWith('2026-' + String(i + 1).padStart(2, '0')) ? t + x.n / 1e6 : t, 0));
export const trxList = ()=>wakif.flatMap((w,i)=>w[7].map((h,j)=>({d:iso(h[0]),r:[w[0],h[0]+', '+h[1],rp(h[2]),`t${i}_${j}`]}))).sort((a,b)=>b.d.localeCompare(a.d)).map(x=>x.r);
export const luasTotal = ()=>wakif.reduce((t,w)=>t+parseFloat(w[2].replace(',','.')),0);
export const bln24 = Array.from({length:24},(_,i)=>({k:BLN[i%12]+' '+(2026+(i/12|0)),l:BLN[i%12].slice(0,3)+' '+(26+(i/12|0))}));
export const baris = ()=>[['No','Nama','Alamat','Luas wakaf','Nominal',...bln24.map(b=>b.l),'Total','Sisa'],...wakif.map((w,i)=>[i+1,w[0],w[1],w[2],rp(w[3]),...bln24.map(b=>{const n=w[7].reduce((t,h)=>h[0].endsWith(b.k)?t+h[2]:t,0);return n?rp(n):'-'}),rp(w[4]),rp(Math.max(0,w[3]-w[4]))])];
export const SIMPAN={
 prog:v=>{if(state.sampulBaru){state.sampul[state.cur]=state.sampulBaru;try{localStorage.setItem('wakafSampul',JSON.stringify(state.sampul))}catch(e){}}prog.nama=programs[0]=v[0];prog.desk=v[1];prog.target=angka(v[2]);luas.target=+v[3]||luas.target},
 don:v=>{const x={n:angka(v[0]),tgl:v[1],ket:v[2]||'Donasi'};state.editId<0?donasi.push(x):donasi[state.editId]=x},
 kel:v=>{const x={ket:v[0]||'Pengeluaran',n:angka(v[1]),tgl:v[2],info:v[3],foto:state.unggah||keluar[state.editId]?.foto};state.editId<0?keluar.push(x):keluar[state.editId]=x},
 don2:v=>{wakif[state.dn][0]=donatur[state.dn]=v[0];wakif[state.dn][1]=v[1]},
 baru:v=>{const k=angka(v[3]);wakif.push([v[0],v[1],m2(+v[2])+' m²',k,0,+v[4]||12,1,[]]);donatur.push(v[0]);state.belumBayar+=k;luas.isi+=+v[2]},
 masuk:v=>{const w=wakif.find(w=>w[0].toLowerCase()==v[0].toLowerCase()),n=angka(v[1]);w[4]+=n;w[7].unshift([tgl(v[2]),v[3],n]);state.wakafMasuk+=n;state.belumBayar=Math.max(0,state.belumBayar-n)},
 batal:()=>{const [i,j]=state.tx,[h]=wakif[i][7].splice(j,1);wakif[i][4]-=h[2];state.wakafMasuk-=h[2];state.belumBayar+=h[2]},
 set:v=>{set.app=v[0];masjid.nama=v[1];masjid.alamat=v[2];if(state.unggah)set.logo=state.unggah;try{localStorage.setItem('wakafSet',JSON.stringify({set,masjid}))}catch(e){}}
};
