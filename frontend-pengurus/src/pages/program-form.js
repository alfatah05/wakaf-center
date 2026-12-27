import { I, btn, head, kop, logo } from '../components/header.js';
import { list, satu, urut, bulanan } from '../components/list.js';
import { bar, key, art, catatan } from '../components/card.js';
import { chart } from '../components/chart.js';
import { f, form, auto, link, hapus } from '../components/form.js';
import { rp, m2, tgl, iso, BLN } from '../utils/format.js';
import {
  state, wakif, donatur, programs, prog, luas, sisa, wakafBln, donasi, keluar,
  masjid, set, kumpul, persen, sum, perBulan, trxList, baris, luasTotal,
} from '../data/dummy.js';

export function programForm(){return head('Data program','dashboard')+form(f('Nama program')+f('Deskripsi','area')+f('Target dana (Rp)','number')+f('Target objek (opsional)','number')+f('Satuan',['Tanpa satuan','m²','Unit'])+f('Foto sampul','file')+f('Gambar QRIS program','file')+f('Status',['Draft','Aktif','Selesai','Ditutup'])+f('Tampil di website',['Ya','Tidak']),'Simpan program','Program disimpan','dashboard')}

export function programEdit(){return head('Edit program','program-detail')+form(f('Nama program','text',prog.nama)+f('Deskripsi','area',prog.desk)+f('Target dana (Rp)','text',prog.target)+f('Target luas (m²)','number',luas.target)+f('Harga per meter (Rp)','text',state.harga)+f('Foto sampul','file')+f('Gambar QRIS program','file'),'Simpan perubahan','Program diperbarui','program-detail').replace('<form','<form data-k="prog"')}
