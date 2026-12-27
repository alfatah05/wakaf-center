import { I } from './header.js';
import { BLN } from '../utils/format.js';

export const chart = (judul,a)=>{const max=Math.max(...a,1),now=new Date().getMonth();return `<section class="box"><small class="judul-dana">${I('chart-column')}${judul} (juta Rp)</small><div class="chart">${a.map((v,i)=>`<div class="${i==now?'now':''}">${v.toFixed(1).replace('.',',')}<i style="height:${v/max*128}px"></i>${BLN[i].slice(0,3)}</div>`).join('')}</div></section>`};
