import { api } from '../api.js';
import { angka } from '../utils/format.js';
import { state, muat, donasi, keluar, wakif } from './dummy.js';

function bidang(F) {
  const o = {};
  F.querySelectorAll('label').forEach(l => {
    const nama = [...l.childNodes].map(n => n.nodeType === 3 ? n.textContent : '').join('').trim();
    const el = l.querySelector('input,select,textarea');
    if (nama && el && el.type !== 'file') o[nama] = el.value;
  });
  const d = F.querySelector('#donatur');
  if (d) o.Donatur = d.value;
  return o;
}

const status = s => ({ Draft: 'draft', Aktif: 'aktif', Selesai: 'selesai', Ditutup: 'ditutup' }[s] || 'aktif');

async function segar(id) {
  await muat(id || state.programId);
}

export async function simpanForm(F) {
  const k = F.dataset.k;
  const h = location.hash;
  const b = bidang(F);
  const idp = state.programId;
  if (h === '#program-form' || h === '#program-edit' || k === 'prog') {
    const body = {
      nama: b['Nama program'],
      deskripsi: b.Deskripsi || '',
      target_dana: angka(b['Target dana (Rp)'] || 0),
      target_luas: +(b['Target luas (m²)'] || b['Target objek (opsional)'] || 0),
      harga_per_m2: angka(b['Harga per meter (Rp)'] || state.harga || 0),
    };
    if (b.Status) body.status = status(b.Status);
    if (b['Tampil di website']) body.tampil_publik = b['Tampil di website'] === 'Tidak' ? 0 : 1;
    if (state.sampulBaru) body.sampul = state.sampulBaru;
    if (state.unggah) body.qris = state.unggah;
    if (h === '#program-form') {
      const res = await api('programs', body, 'POST');
      await muat(res.id);
    } else {
      await api('programs/' + idp, body, 'PUT');
      await segar();
    }
    return;
  }
  if (k === 'baru' || h === '#daftar') {
    await api('programs/' + idp + '/wakaf', {
      nama: b['Nama lengkap'], alamat: b.Alamat || '',
      luas: +document.getElementById('luasBaru')?.value || 0,
      durasi: +b['Durasi (bulan)'] || 12,
      tanggal_mulai: b['Tanggal mulai'],
    }, 'POST');
    await segar();
    return;
  }
  if (k === 'don2') {
    await api('donatur/' + state.did[state.dn], { nama: b['Nama lengkap'], alamat: b.Alamat || '' }, 'PUT');
    await segar();
    return;
  }
  if (h === '#perpanjang') {
    await api('wakaf/' + state.wid[state.dn] + '/perpanjang', { tambah_bulan: +b['Tambahan bulan'] || 0, alasan: b.Alasan || '' }, 'POST');
    await segar();
    return;
  }
  if (k === 'masuk') {
    const nama = (b.Donatur || '').toLowerCase();
    const i = wakif.findIndex(w => w[0].toLowerCase() === nama);
    if (i < 0) throw Object.assign(new Error('Pilih nama donatur dari saran'), { pesan: 'Pilih nama donatur dari saran' });
    await api('transaksi', {
      wakaf_id: state.wid[i], nominal: angka(b['Nominal (Rp)']), tanggal: b['Tanggal terima'],
      metode: (b.Metode || 'Tunai').toLowerCase() === 'transfer' ? 'transfer' : 'tunai',
      catatan: b['Catatan (opsional)'] || '',
    }, 'POST');
    await segar();
    return;
  }
  if (k === 'batal') {
    const [i, j] = state.tx;
    await api('transaksi/' + state.tid[i][j] + '/batal', { alasan: b['Alasan pembatalan'] || '' }, 'POST');
    await segar();
    return;
  }
  if (k === 'don') {
    const nama = (b.Nama || '').trim();
    if (!nama) throw Object.assign(new Error('Nama wajib diisi'), { pesan: 'Nama wajib diisi' });
    const body = { nama, nominal: angka(b['Nominal (Rp)']), tanggal: b.Tanggal, catatan: b.Catatan || '', sumber: 'lain' };
    if (state.editId >= 0 && donasi[state.editId]) await api('donasi/' + donasi[state.editId].id, body, 'PUT');
    else await api('programs/' + idp + '/donasi', body, 'POST');
    await segar();
    return;
  }
  if (k === 'kel') {
    const body = {
      judul: b['Judul pengeluaran'] || 'Pengeluaran', nominal: angka(b['Nominal (Rp)']), tanggal: b.Tanggal,
      keterangan: b.Keterangan || '', foto: state.unggah || undefined,
    };
    if (state.editId >= 0 && keluar[state.editId]) await api('pengeluaran/' + keluar[state.editId].id, body, 'PUT');
    else await api('programs/' + idp + '/pengeluaran', body, 'POST');
    await segar();
    return;
  }
  if (k === 'set') {
    await api('settings', {
      nama_lembaga: b['Nama lembaga'], nama_masjid: b['Nama masjid'], alamat: b.Alamat || '',
      logo: state.unggah || undefined,
    }, 'PUT');
    await segar();
  }
}

export async function hapusCatatan(donasiYa) {
  const row = (donasiYa ? donasi : keluar)[state.editId];
  if (!row?.id) return;
  await api((donasiYa ? 'donasi/' : 'pengeluaran/') + row.id, null, 'DELETE');
  await segar();
}
