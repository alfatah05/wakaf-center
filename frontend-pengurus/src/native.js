const pos = new Map();
const trail = [];
let view = '';
let dir = 0;
let index = 0;
let onYes = null;
let queued = false;
let onShow = () => {};
let job = 0;

function here() { return location.hash || '#dashboard'; }
function norm(h) {
  if (h == null || h === '' || h === '#') return here();
  return h.startsWith('#') ? h : '#' + h;
}
function show() {
  if (queued) return;
  queued = true;
  queueMicrotask(() => { queued = false; onShow(); });
}
export function setRenderer(fn) { onShow = fn; }

export function go(hash) {
  const next = norm(hash);
  if (next === '#dashboard' && (location.hash === '' || location.hash === '#dashboard')) return;
  if (next === location.hash) return;
  dir = 1;
  index += 1;
  trail[index] = next;
  trail.length = index + 1;
  history.pushState({ i: index }, '', next);
  show();
}

export function replaceHash(hash) {
  const next = norm(hash);
  if (index > 0 && trail[index - 1] === next) {
    history.back();
    return;
  }
  dir = -1;
  trail[index] = next;
  history.replaceState({ i: index }, '', next);
  show();
}

export function backTo(fallback) {
  if ((history.state?.i ?? 0) > 0) history.back();
  else replaceHash(fallback);
}

export function swap(app, html) {
  const next = here();
  const same = view !== '' && next === view;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const back = dir < 0;
  if (view && next !== view) pos.set(view, scrollY);
  const token = ++job;
  const live = app.querySelector(':scope > .page-layer.in');
  if (live) {
    app.classList.remove('is-nav');
    app.innerHTML = live.innerHTML;
  }
  const remember = () => { view = next; dir = 0; };
  if (same || view === '' || reduce || typeof app.animate !== 'function') {
    app.classList.remove('is-nav');
    app.innerHTML = html;
    if (!same) scrollTo(0, back ? (pos.get(next) || 0) : 0);
    remember();
    return;
  }
  const old = document.createElement('div');
  old.className = 'page-layer out';
  while (app.firstChild) old.appendChild(app.firstChild);
  const neu = document.createElement('div');
  neu.className = 'page-layer in';
  neu.innerHTML = html;
  old.style.zIndex = back ? '2' : '1';
  neu.style.zIndex = back ? '1' : '2';
  app.classList.add('is-nav');
  app.append(old, neu);
  scrollTo(0, back ? (pos.get(next) || 0) : 0);
  const ease = 'cubic-bezier(.22,.61,.36,1)';
  old.animate(
    [{ transform: 'translate3d(0,0,0)' }, { transform: `translate3d(${back ? '100%' : '-100%'},0,0)` }],
    { duration: 220, easing: ease, fill: 'forwards' },
  );
  neu.animate(
    [{ transform: `translate3d(${back ? '-100%' : '100%'},0,0)` }, { transform: 'translate3d(0,0,0)' }],
    { duration: 220, easing: ease, fill: 'forwards' },
  ).onfinish = () => {
    if (token !== job) return;
    app.classList.remove('is-nav');
    app.innerHTML = neu.innerHTML;
    remember();
  };
  remember();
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
  if (!history.state || typeof history.state.i !== 'number') history.replaceState({ i: 0 }, '');
  index = history.state.i;
  trail[index] = here();
  addEventListener('popstate', () => {
    const i = history.state && typeof history.state.i === 'number' ? history.state.i : 0;
    dir = i < index ? -1 : 1;
    index = i;
    if (!trail[index]) trail[index] = here();
    show();
  });
  addEventListener('hashchange', show);
  addEventListener('click', e => {
    const t = e.target instanceof Element ? e.target : e.target?.parentElement;
    if (!t || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const back = t.closest('a[data-back]');
    if (back) {
      e.preventDefault();
      e.stopPropagation();
      backTo(back.getAttribute('href'));
      return;
    }
    const a = t.closest('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    e.stopPropagation();
    go(a.getAttribute('href'));
  }, true);
  addEventListener('click', e => {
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
