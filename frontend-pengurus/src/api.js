export async function api(path, data, method = data ? 'POST' : 'GET') {
  const res = await fetch('/api/' + path, {
    method,
    headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
    body: data && JSON.stringify(data),
  });
  if (!res.ok) throw Object.assign(new Error('Gagal'), { status: res.status });
  return res.json();
}
export const rp = n => 'Rp' + Number(n).toLocaleString('id-ID');
export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
