let tm;
export function toast(m) {
  const t = document.getElementById('toast');
  t.textContent = m;
  t.hidden = false;
  clearTimeout(tm);
  tm = setTimeout(() => { t.hidden = true; }, 2000);
}
