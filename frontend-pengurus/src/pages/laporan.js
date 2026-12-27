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

export function laporan(){const [h,...r]=baris();return head('Laporan','program-detail')+`<small>Geser tabel ke samping untuk melihat bulan lainnya.</small><div class="tbl wakif"><table><thead><tr>${h.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${r.map(b=>`<tr>${b.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="two"><button class="btn" id="csv">${I('file-spreadsheet')}Excel (CSV)</button><button class="btn" onclick="print()">${I('file-text')}PDF</button></div>`}
