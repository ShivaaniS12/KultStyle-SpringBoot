// Small wrapper around fetch for the Spring Boot API
export async function api(path, method = 'GET', body) {
  const res = await fetch('/api' + path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw Object.assign(new Error('Request failed'), { status: res.status });
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

// Java printed doubles as 999.0, so keep the same look
export const money = (n) => (Number.isInteger(n) ? n.toFixed(1) : String(n));
