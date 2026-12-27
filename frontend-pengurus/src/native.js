const pos = new Map();
let view = '';
let dir = 1;
let onYes = null;

export function beforeLeave() {
  const next = location.hash || '#dashboard';
  if (view && view !== next) pos.set(view, scrollY);
}

export function afterEnter(app) {
  const next = location.hash || '#dashboard';
  const same = next === view;
  const back = !same && dir < 0 && view;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!same && view && !reduce && app.animate) {
    app.animate(
      [{ transform: `translate3d(${back ? '-24%' : '24%'},0,0)` }, { transform: 'translate3d(0,0,0)' }],
      { duration: 220, easing: 'cubic-bezier(.2,.9,.2,1)' },
    );
  }
  if (!same) scrollTo(0, back ? (pos.get(next) || 0) : 0);
  view = next;
  dir = 1;
}

export function sheet(judul, teks, yes) {
  onYes = yes;
  document.getElementById('sheet-judul').textContent = judul;
  document.getElementById('sheet-teks').textContent = teks;
  const root = document.getElementById('sheet');
  root.hidden = false;
  document.getElementById('sheet-ya').focus();
}

function tutup() {
  const root = document.getElementById('sheet');
  if (root) root.hidden = true;
  onYes = null;
}

function keyboard() {
  const vv = window.visualViewport;
  if (!vv) return;
  const kb = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
  document.documentElement.style.setProperty('--kb', kb + 'px');
}

export function boot() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  addEventListener('popstate', () => { dir = -1; });
  addEventListener('click', e => {
    if (e.target.closest('a[href^="#"], [data-go]')) dir = 1;
    if (e.target.closest('[data-sheet-tutup]')) tutup();
    if (e.target.closest('#sheet-ya') && onYes) {
      const fn = onYes;
      tutup();
      fn();
    }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') tutup(); });
  addEventListener('focusin', e => {
    const el = e.target;
    if (!(el instanceof HTMLElement) || !el.matches('input, textarea, select')) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => el.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }), 60);
  });
  if (window.visualViewport) {
    visualViewport.addEventListener('resize', keyboard);
    visualViewport.addEventListener('scroll', keyboard);
  }
  addEventListener('offline', () => {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = 'Tidak ada jaringan';
    t.hidden = false;
  });
  if ('serviceWorker' in navigator) {
    addEventListener('load', () => {
      navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, { scope: import.meta.env.BASE_URL }).catch(() => {});
    });
  }
}

export function gagal() {
  return `<section class="box kosong"><b>Gagal memuat</b><small>Halaman tidak bisa ditampilkan.</small><button class="btn fill" type="button" id="coba">Coba lagi</button></section>`;
}
