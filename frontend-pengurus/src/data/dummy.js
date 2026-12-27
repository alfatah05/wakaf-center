import { BLN, rp, m2, tgl, iso, angka } from '../utils/format.js';
import { api } from '../api.js';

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
  programId: 0,
  termuat: 0,
  siap: false,
  tahun: 2026,
  harga: 3000000,
  ids: [],
  wid: [],
  did: [],
  tid: [],
  jejak: [],
  masukBulan: 7000000,
  kartu: [{ persen: 1, luas: 192, donatur: 14, terkumpul: 7000000, target: 600000000, status: 'Aktif' }],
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
export let sisa = luas.target - luas.isi;
export const prog = { nama: programs[0], desk: 'Pembebasan lahan untuk perluasan masjid.', target: 600000000 };
export const wakafBln = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5.5];
export const donasi = [{ tgl: '2026-12-20', n: 1500000, ket: 'Donasi' }];
export const keluar = [];
export const sum = a => a.reduce((t, x) => t + x.n, 0);
export const kumpul = () => state.wakafMasuk + sum(donasi);
export const persen = () => Math.round(kumpul() / prog.target * 100);
export const perBulan = a => BLN.map((_, i) => a.reduce((t, x) => String(x.tgl).startsWith(state.tahun + '-' + String(i + 1).padStart(2, '0')) ? t + x.n / 1e6 : t, 0));
export const trxList = ()=>wakif.flatMap((w,i)=>w[7].map((h,j)=>({d:iso(h[0]),r:[w[0],h[0]+', '+h[1],rp(h[2]),`t${i}_${j}`]}))).sort((a,b)=>b.d.localeCompare(a.d)).map(x=>x.r);
export const luasTotal = ()=>wakif.reduce((t,w)=>t+parseFloat(w[2].replace(',','.')),0);
export const bln24 = Array.from({length:24},(_,i)=>({k:BLN[i%12]+' '+(2026+(i/12|0)),l:BLN[i%12].slice(0,3)+' '+(26+(i/12|0))}));
export const baris = ()=>[['No','Nama','Alamat','Luas','Nominal','Tahap','Wakaf masuk','Sisa'],...wakif.map((w,i)=>[i+1,w[0],w[1],w[2],rp(w[3]),`${w[6]||1}/${w[5]||12}`,rp(w[4]),rp(Math.max(0,w[3]-w[4]))])];
export function laporanCsv(){
  const tglEkspor = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const rows = [
    ['Laporan Wakaf'],
    [set.app],
    [masjid.nama],
    [masjid.alamat],
    ['Program', prog.nama],
    ['Tanggal data diekspor', tglEkspor],
    [],
    ...baris(),
    [],
    ['Total dana terkumpul dari wakif', rp(state.wakafMasuk)],
    [],
    ['Sumber', 'Nominal'],
    ['Dana dari donatur', rp(state.wakafMasuk)],
    ['Dana dari donasi', rp(sum(donasi))],
    ['Jumlah', rp(kumpul())],
    [],
    ['Bendahara', '', 'Ketua'],
    [],
    ['(................)', '', '(................)'],
  ];
  return rows.map(r => r.map(x => `"${String(x ?? '').replace(/"/g, '""')}"`).join(';')).join('\n');
}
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

const berkas = nama => /^[a-f0-9]{32}\.(jpg|png|webp)$/.test(String(nama || '').replace(/^.*\//, '')) ? '/api/berkas/' + String(nama).replace(/^.*\//, '') : '';
const urlBerkas = u => /^\/api\/berkas\/[a-f0-9]{32}\.(jpg|png|webp)$/.test(u || '') ? u : '';
const isi = (arr, rows) => { arr.length = 0; rows.forEach(x => arr.push(x)); };
const labelStatus = s => ({ draft: 'Draft', aktif: 'Aktif', selesai: 'Selesai', ditutup: 'Ditutup' }[s] || 'Aktif');

export async function muat(id) {
  const data = await api('susunan' + (id ? '?id=' + id : ''));
  const aktif = data.aktif;
  state.tahun = data.tahun || new Date().getFullYear();
  state.siap = true;
  set.app = data.settings?.nama_lembaga || 'Wakaf Center';
  masjid.nama = data.settings?.nama_masjid || '';
  masjid.alamat = data.settings?.alamat || '';
  set.logo = urlBerkas(data.settings?.logo || '');
  const daftar = data.programs || [];
  state.ids = daftar.map(p => +p.id);
  isi(programs, daftar.map(p => p.nama || ''));
  Object.keys(state.sampul).forEach(k => delete state.sampul[k]);
  daftar.forEach((p, i) => { const u = berkas(p.sampul); if (u) state.sampul[i] = u; });
  state.kartu = daftar.map(p => ({
    persen: +p.persen || 0,
    luas: +p.target_luas || 0,
    donatur: +p.jumlah_donatur || 0,
    terkumpul: +p.terkumpul || 0,
    target: +p.target_dana || 0,
    status: labelStatus(p.status),
  }));
  if (!aktif) {
    state.programId = 0;
    state.termuat = 0;
    state.cur = 0;
    state.masukBulan = 0;
    isi(wakif, []);
    isi(donatur, []);
    isi(donasi, []);
    isi(keluar, []);
    state.jejak = [];
    return;
  }
  state.programId = +aktif.id;
  state.termuat = +aktif.id;
  state.cur = Math.max(0, state.ids.indexOf(state.programId));
  state.harga = +aktif.harga_per_m2 || 3000000;
  state.masukBulan = +aktif.masuk_bulan_ini || 0;
  prog.nama = aktif.nama || '';
  prog.desk = aktif.deskripsi || '';
  prog.target = +aktif.target_dana || 0;
  luas.target = +aktif.target_luas || 0;
  luas.isi = +aktif.luas_diwakafkan || 0;
  sisa = Math.max(0, luas.target - luas.isi);
  state.wakafMasuk = +aktif.wakaf_diterima || 0;
  state.belumBayar = +aktif.belum_dibayar || 0;
  const gw = aktif.grafik?.wakaf || [];
  for (let i = 0; i < 12; i++) wakafBln[i] = +gw[i] || 0;
  state.wid = [];
  state.did = [];
  state.tid = [];
  isi(wakif, (aktif.wakif || []).map(w => {
    state.wid.push(+w.id);
    state.did.push(+w.donatur_id);
    const riw = (w.riwayat || []).filter(t => !t.batal_at);
    state.tid.push(riw.map(t => +t.id));
    const metode = m => m === 'transfer' ? 'Transfer' : 'Tunai';
    return [w.nama || '', w.alamat || '', m2(+w.luas_m2) + ' m²', +w.nominal, +w.terbayar, +w.durasi_total, +w.bulan_ke, riw.map(t => [tgl(t.tanggal), metode(t.metode), +t.nominal])];
  }));
  isi(donatur, wakif.map(w => w[0]));
  isi(donasi, (aktif.donasi || []).map(d => ({ id: +d.id, n: +d.nominal, tgl: d.tanggal, ket: d.catatan || 'Donasi' })));
  isi(keluar, (aktif.pengeluaran || []).map(x => ({ id: +x.id, ket: x.judul || '', n: +x.nominal, tgl: x.tanggal, info: x.keterangan || '', foto: berkas(x.foto) })));
  const bln = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  state.jejak = (aktif.audit || []).map(a => {
    const d = new Date(String(a.created_at).replace(' ', 'T'));
    const jam = Number.isNaN(d.getTime()) ? '' : `${d.getDate()} ${bln[d.getMonth()]} ${String(d.getHours()).padStart(2, '0')}.${String(d.getMinutes()).padStart(2, '0')}`;
    return [a.aksi || '', (a.nama || '') + (jam ? ', ' + jam : '')];
  });
}
