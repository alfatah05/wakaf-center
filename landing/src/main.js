import './style.css';
import { api, esc } from './api.js';

const app = document.querySelector('#app');
app.innerHTML = '<h1>Wakaf Center</h1><h2>Portal wakif</h2><input placeholder="Ketik nama (min 3 huruf)"><ul></ul>';

app.querySelector('input').oninput = async e => {
  const data = await api('publik/wakif?q=' + encodeURIComponent(e.target.value));
  app.querySelector('ul').innerHTML = data.map(d => `<li>${esc(d.nama)}, ${esc(d.alamat)}</li>`).join('');
};
