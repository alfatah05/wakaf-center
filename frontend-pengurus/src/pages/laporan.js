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

const sel = a => a.map((x, i) => `<td${i >= 4 ? ' class="kanan"' : ''}>${esc(x)}</td>`).join('');

export function laporan() {
  const [h, ...r] = baris();
  return head('Laporan', 'program-detail') + `<div class="tbl wakif"><table><thead><tr>${h.map((x, i) => `<th${i >= 4 ? ' class="kanan"' : ''}>${esc(x)}</th>`).join('')}</tr></thead><tbody>${r.map(b => `<tr>${sel(b)}</tr>`).join('')}</tbody><tfoot><tr><td colspan="6">Total dana terkumpul dari wakif</td><td class="kanan">${rp(state.wakafMasuk)}</td><td></td></tr></tfoot></table></div><div class="tbl"><table><thead><tr><th>Sumber</th><th class="kanan">Nominal</th></tr></thead><tbody><tr><td>Dana dari donatur</td><td class="kanan">${rp(state.wakafMasuk)}</td></tr><tr><td>Dana dari donasi</td><td class="kanan">${rp(sum(donasi))}</td></tr><tr class="tebal"><td>Jumlah</td><td class="kanan">${rp(kumpul())}</td></tr></tbody></table></div><div class="two"><button class="btn" id="csv" type="button">${I('file-spreadsheet')}Excel (CSV)</button><button class="btn" id="pdf" type="button">${I('file-text')}PDF</button></div>`;
}

export function cetakLaporan() {
  const [h, ...r] = baris();
  const tgl = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const angka = i => i >= 4;
  const kepala = h.map((x, i) => `<th${angka(i) ? ' class="angka"' : ''}>${esc(x)}</th>`).join('');
  const isi = r.map(b => `<tr>${b.map((x, i) => `<td${angka(i) ? ' class="angka"' : ''}>${esc(x)}</td>`).join('')}</tr>`).join('');
  const html = `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Laporan Wakaf</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700&display=swap">
<style>
@page{size:A4 portrait;margin:16mm 14mm 18mm}
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:#fff;color:#1f2328}
body{font-family:"Plus Jakarta Sans",sans-serif;font-size:11pt}
.kop{text-align:center}
.kop b{display:block;font-size:14pt;letter-spacing:.06em}
.kop .nama{font-size:13pt;font-weight:700;margin-top:2px}
.kop small{display:block;margin-top:2px}
.garis{border:0;border-top:3px solid #1f2328;border-bottom:1px solid #1f2328;height:5px;margin:10px 0 14px}
h1{margin:0;text-align:center;font-size:13pt;letter-spacing:.08em}
.meta{text-align:center;margin:4px 0 16px;font-size:10pt}
table{width:100%;border-collapse:collapse;margin:0 0 16px;table-layout:fixed}
th,td{border:1px solid #1f2328;padding:6px 7px;font-size:9.5pt;vertical-align:middle}
th{background:#f4f5f7;font-weight:700;text-align:left}
.angka{text-align:right;white-space:nowrap}
tfoot td{font-weight:700;background:#f4f5f7}
.tebal td{font-weight:700}
.tempat{text-align:right;margin:28px 0 0}
.ttd{display:grid;grid-template-columns:1fr 1fr;text-align:center;margin-top:8px;page-break-inside:avoid}
.ttd .ruang{height:78px}
</style></head><body>
<div class="kop"><b>${esc(set.app).toUpperCase()}</b><div class="nama">${esc(masjid.nama)}</div><small>${esc(masjid.alamat)}</small></div>
<hr class="garis">
<h1>LAPORAN WAKAF</h1>
<p class="meta">${esc(prog.nama)}<br>Tanggal data diekspor: ${esc(tgl)}</p>
<table><colgroup><col style="width:6%"><col style="width:18%"><col style="width:18%"><col style="width:10%"><col style="width:14%"><col style="width:8%"><col style="width:14%"><col style="width:12%"></colgroup><thead><tr>${kepala}</tr></thead><tbody>${isi}</tbody><tfoot><tr><td colspan="6">Total dana terkumpul dari wakif</td><td class="angka">${rp(state.wakafMasuk)}</td><td></td></tr></tfoot></table>
<table><colgroup><col style="width:70%"><col style="width:30%"></colgroup><thead><tr><th>Sumber</th><th class="angka">Nominal</th></tr></thead><tbody><tr><td>Dana dari donatur</td><td class="angka">${rp(state.wakafMasuk)}</td></tr><tr><td>Dana dari donasi</td><td class="angka">${rp(sum(donasi))}</td></tr><tr class="tebal"><td>Jumlah</td><td class="angka">${rp(kumpul())}</td></tr></tbody></table>
<p class="tempat">${esc(tgl)}</p>
<div class="ttd"><div><div>Bendahara</div><div class="ruang"></div><div>(................)</div></div><div><div>Ketua</div><div class="ruang"></div><div>(................)</div></div></div>
<script>addEventListener('load',()=>setTimeout(()=>{focus();print()},300))<\/script>
</body></html>`;
  const win = window.open('', 'laporan-wakaf');
  if (!win) return;
  win.document.open();
  win.document.write(html);
  win.document.close();
}
