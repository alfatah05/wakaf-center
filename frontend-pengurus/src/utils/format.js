export const BLN = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
export const rp = n => 'Rp' + n.toLocaleString('id-ID');
export const m2 = n => n.toLocaleString('id-ID');
export const tgl = s => { const [y,m,d] = s.split('-'); return +d + ' ' + BLN[m-1] + ' ' + y };
export const iso = t => { const [d,b,y] = t.split(' '); return `${y}-${String(BLN.indexOf(b)+1).padStart(2,'0')}-${d.padStart(2,'0')}` };
export const angka = v => +String(v).replace(/\D/g,'');
export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
