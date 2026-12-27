import { I, btn, head, kop, logo } from '../components/header.js';
import { list, satu, urut, bulanan } from '../components/list.js';
import { bar, key, art, catatan } from '../components/card.js';
import { chart } from '../components/chart.js';
import { f, form, auto, link, hapus } from '../components/form.js';
import { rp, m2, tgl, iso, BLN, esc } from '../utils/format.js';
import {
  state, wakif, donatur, programs, prog, luas, sisa, wakafBln, donasi, keluar,
  masjid, set, kumpul, persen, sum, perBulan, trxList, baris, luasTotal,
} from '../data/dummy.js';

export function laporan(){
  const [h, ...r] = baris();
  const tglEkspor = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const sel = a => a.map(x => `<td>${esc(x)}</td>`).join('');
  return head('Laporan','program-detail')+`<article class="laporan-dok"><div class="kop-laporan"><b>${esc(set.app)}</b><div>${esc(masjid.nama)}</div><small>${esc(masjid.alamat)}</small><h2>Laporan Wakaf</h2><small>${esc(prog.nama)} · Tanggal data diekspor ${esc(tglEkspor)}</small></div><div class="tbl wakif"><table><thead><tr>${h.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${r.map(b=>`<tr>${sel(b)}</tr>`).join('')}</tbody></table></div><p class="jumlah-dana"><span>Total dana terkumpul dari wakif</span><b>${rp(state.wakafMasuk)}</b></p><h2 class="sec">Akumulasi dana</h2><div class="tbl"><table><thead><tr><th>Sumber</th><th class="kanan">Nominal</th></tr></thead><tbody><tr><td>Dana dari donatur</td><td class="kanan">${rp(state.wakafMasuk)}</td></tr><tr><td>Dana dari donasi</td><td class="kanan">${rp(sum(donasi))}</td></tr><tr><td>Jumlah</td><td class="kanan">${rp(kumpul())}</td></tr></tbody></table></div><div class="ttd"><div><small>Bendahara</small><span class="garis"></span><b>(................)</b></div><div><small>Ketua</small><span class="garis"></span><b>(................)</b></div></div></article><div class="two"><button class="btn" id="csv">${I('file-spreadsheet')}Excel (CSV)</button><button class="btn" onclick="print()">${I('file-text')}PDF</button></div>`;
}
