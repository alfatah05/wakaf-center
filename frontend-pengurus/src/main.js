import './style.css';
import { api, rp, esc } from './api.js';

const app = document.querySelector('#app');

const halaman = {
  async beranda() {
    const data = await api('programs');
    app.innerHTML = '<h1>Program Wakaf</h1>' + data.map(p =>
      `<section><h2>${esc(p.nama)}</h2><p>${rp(p.terkumpul)} dari ${rp(p.target_dana)} (${p.persen}%)</p></section>`).join('');
  },
  login() {
    app.innerHTML = '<h1>Masuk admin</h1><form><input name="username" placeholder="Username" required> <input name="password" type="password" placeholder="Password" required> <button>Masuk</button></form><p></p>';
    app.querySelector('form').onsubmit = async e => {
      e.preventDefault();
      try {
        await api('auth/login', Object.fromEntries(new FormData(e.target)));
        location.hash = 'beranda';
      } catch {
        app.querySelector('p').textContent = 'Username atau password salah';
      }
    };
  },
};

async function render() {
  try {
    await (halaman[location.hash.slice(1)] || halaman.beranda)();
  } catch (e) {
    if (e.status === 401) location.hash = 'login';
    else app.textContent = 'Gagal memuat data';
  }
}
addEventListener('hashchange', render);
render();
