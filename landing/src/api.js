export async function api(path, data, method = data ? 'POST' : 'GET') {
  const res = await fetch('/api/' + path, {
    method,
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
    body: data ? JSON.stringify(data) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(json.pesan || 'Gagal'), { status: res.status, pesan: json.pesan });
  return json;
}
export const rp = n => 'Rp' + Number(n).toLocaleString('id-ID');
export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
