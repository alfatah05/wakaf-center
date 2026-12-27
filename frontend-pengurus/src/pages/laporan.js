import { I, btn, head, kop, logo } from '../components/header.js';
import { list, satu, urut, bulanan } from '../components/list.js';
import { bar, key, art, catatan } from '../components/card.js';
import { chart } from '../components/chart.js';
import { f, form, auto, link, hapus } from '../components/form.js';
import { rp, m2, tgl, iso, BLN, esc } from '../utils/format.js';
import {
  state, wakif, donatur, programs, prog, luas, sisa, wakafBln, donasi, keluar,
  masjid, set, kumpul, persen, sum, perBulan, trxList, baris, barisDonasi, luasTotal,
} from '../data/dummy.js';

const sel = (a, kanan) => a.map((x, i) => `<td${kanan(i) ? ' class="kanan"' : ''}>${esc(x)}</td>`).join('');
const kepala = (a, kanan) => a.map((x, i) => `<th${kanan(i) ? ' class="kanan"' : ''}>${esc(x)}</th>`).join('');

export function laporan() {
  const [h, ...r] = baris();
  const [hd, ...rd] = barisDonasi();
  const kananW = i => i >= 4;
  const kananD = i => i === 3;
  const isiD = rd.length ? rd.map(b => `<tr>${sel(b, kananD)}</tr>`).join('') : '<tr><td colspan="5">Belum ada donasi</td></tr>';
  return head('Laporan', 'program-detail') + `<div class="tbl wakif"><table><thead><tr>${kepala(h, kananW)}</tr></thead><tbody>${r.map(b => `<tr>${sel(b, kananW)}</tr>`).join('')}</tbody><tfoot><tr><td colspan="6">Total dana terkumpul dari wakif</td><td class="kanan">${rp(state.wakafMasuk)}</td><td></td></tr></tfoot></table></div><div class="tbl wakif"><table><thead><tr>${kepala(hd, kananD)}</tr></thead><tbody>${isiD}</tbody></table></div><div class="tbl"><table><thead><tr><th>Sumber</th><th class="kanan">Nominal</th></tr></thead><tbody><tr><td>Total dana wakaf</td><td class="kanan">${rp(state.wakafMasuk)}</td></tr><tr><td>Total dana donasi</td><td class="kanan">${rp(sum(donasi))}</td></tr><tr class="tebal"><td>Jumlah</td><td class="kanan">${rp(kumpul())}</td></tr></tbody></table></div><div class="two"><button class="btn" id="csv" type="button">${I('file-spreadsheet')}Excel (CSV)</button><button class="btn" id="pdf" type="button">${I('file-text')}PDF</button></div>`;
}

const latin = s => String(s ?? '').replace(/\u00b2/g, '2').replace(/[\u202f\u00a0]/g, ' ');

export async function cetakLaporan() {
  const { jsPDF } = await import('jspdf');
  const { applyPlugin } = await import('jspdf-autotable');
  applyPlugin(jsPDF);
  const [h, ...r] = baris();
  const [hd, ...rd] = barisDonasi();
  const tgl = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const margin = 12;
  let y = 16;
  const tengah = (teks, size, style = 'normal') => {
    doc.setFont('helvetica', style);
    doc.setFontSize(size);
    doc.setTextColor(31, 35, 40);
    doc.text(latin(teks), W / 2, y, { align: 'center' });
  };
  tengah(String(set.app || '').toUpperCase(), 12, 'bold');
  y += 5;
  tengah(masjid.nama, 11, 'bold');
  y += 4.5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  const alamat = doc.splitTextToSize(latin(masjid.alamat), W - margin * 2);
  doc.text(alamat, W / 2, y, { align: 'center' });
  y += alamat.length * 3.4 + 2;
  doc.setDrawColor(31, 35, 40);
  doc.setLineWidth(0.5);
  doc.line(margin, y, W - margin, y);
  doc.setLineWidth(0.15);
  doc.line(margin, y + 1.1, W - margin, y + 1.1);
  y += 7;
  tengah('LAPORAN WAKAF', 11, 'bold');
  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(latin(prog.nama), W / 2, y, { align: 'center' });
  y += 4;
  doc.text('Tanggal data diekspor: ' + latin(tgl), W / 2, y, { align: 'center' });
  y += 6;
  const garis = { font: 'helvetica', fontSize: 8, cellPadding: 1, textColor: [31, 35, 40], lineColor: [31, 35, 40], lineWidth: 0.15, valign: 'middle', overflow: 'linebreak' };
  const kepala = { fillColor: [244, 245, 247], textColor: [31, 35, 40], fontStyle: 'bold', fontSize: 8 };
  doc.autoTable({
    startY: y,
    margin: { left: margin, right: margin },
    head: [h.map(latin)],
    body: r.map(row => row.map(latin)),
    foot: [[{ content: 'Total dana terkumpul dari wakif', colSpan: 6 }, latin(rp(state.wakafMasuk)), '']],
    theme: 'grid',
    styles: garis,
    headStyles: kepala,
    footStyles: kepala,
    columnStyles: {
      0: { cellWidth: 9, halign: 'center' },
      1: { cellWidth: 34 },
      2: { cellWidth: 42 },
      3: { cellWidth: 16 },
      4: { cellWidth: 24, halign: 'right' },
      5: { cellWidth: 14, halign: 'center' },
      6: { cellWidth: 25, halign: 'right' },
      7: { cellWidth: 22, halign: 'right' },
    },
  });
  doc.autoTable({
    startY: doc.lastAutoTable.finalY + 5,
    margin: { left: margin, right: margin },
    head: [hd.map(latin)],
    body: rd.length ? rd.map(row => row.map(latin)) : [[{ content: 'Belum ada donasi', colSpan: 5 }]],
    theme: 'grid',
    styles: garis,
    headStyles: kepala,
    columnStyles: {
      0: { cellWidth: 12, halign: 'center' },
      1: { cellWidth: 46 },
      2: { cellWidth: 36 },
      3: { cellWidth: 32, halign: 'right' },
      4: { cellWidth: 60 },
    },
    didParseCell: data => {
      if (data.section === 'head' && data.column.index === 3) data.cell.styles.halign = 'right';
    },
  });
  doc.autoTable({
    startY: doc.lastAutoTable.finalY + 5,
    margin: { left: margin, right: margin },
    tableWidth: 110,
    head: [['Sumber', 'Nominal']],
    body: [
      ['Total dana wakaf', latin(rp(state.wakafMasuk))],
      ['Total dana donasi', latin(rp(sum(donasi)))],
      ['Jumlah', latin(rp(kumpul()))],
    ],
    theme: 'grid',
    styles: garis,
    headStyles: kepala,
    columnStyles: { 0: { cellWidth: 70 }, 1: { cellWidth: 40, halign: 'right' } },
    didParseCell: data => {
      if (data.section === 'head' && data.column.index === 1) data.cell.styles.halign = 'right';
      if (data.section === 'body' && data.row.index === 2) {
        data.cell.styles.fontStyle = 'bold';
        data.cell.styles.fillColor = [244, 245, 247];
      }
    },
  });
  y = doc.lastAutoTable.finalY + 18;
  if (y > H - 36) { doc.addPage(); y = 20; }
  const kiri = margin + 32;
  const kanan = W - margin - 32;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(31, 35, 40);
  doc.text('Bendahara', kiri, y, { align: 'center' });
  doc.text('Ketua', kanan, y, { align: 'center' });
  doc.text('(................)', kiri, y + 22, { align: 'center' });
  doc.text('(................)', kanan, y + 22, { align: 'center' });
  doc.save('laporan-wakaf.pdf');
}
