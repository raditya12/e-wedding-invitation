// Mengunci /buattamu dengan password (env TAMU_PASSWORD di Vercel). Halaman undangan tidak lewat sini.
// /buattamu/data meneruskan daftar tamu ke Supabase dengan env TAMU_DB_KUNCI, jadi kuncinya tidak pernah sampai ke browser.
export const config = { matcher: ['/buattamu', '/buattamu/:path*'] };

const COOKIE = 'tamu';
const HEAD = { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' };

async function sha(text) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

function page(error, status) {
  return new Response(`<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Masuk</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&family=Jost:wght@400;500&display=swap"><style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Cg fill='none' stroke='%23D9B567' stroke-opacity='.14'%3E%3Cellipse cx='24' cy='12' rx='6' ry='12'/%3E%3Cellipse cx='24' cy='36' rx='6' ry='12'/%3E%3Cellipse cx='12' cy='24' rx='12' ry='6'/%3E%3Cellipse cx='36' cy='24' rx='12' ry='6'/%3E%3C/g%3E%3C/svg%3E"),linear-gradient(#0F4A43,#0A2F2B) fixed;color:#F2EBDC;font:18px/1.5 Jost,system-ui,sans-serif}
form{width:100%;max-width:340px;animation:n .8s cubic-bezier(.2,.7,.2,1) both}form svg{display:block;width:84px;height:118px;margin:0 auto 14px;color:#D9B567;transform-origin:50% 100%;animation:a 6s ease-in-out infinite alternate}
h1{font:600 42px/1.1 'Cormorant Garamond',Georgia,serif;margin:0 0 20px;text-align:center}label{display:block;margin-bottom:6px}
input,button{width:100%;min-height:50px;padding:12px;border:1px solid #D9B567;border-radius:10px;font:inherit}input{background:#FBF8F1;color:#0A2F2B}
button{margin-top:14px;border-radius:25px;background:#D9B567;color:#0A2F2B;font-weight:500;cursor:pointer}p{color:#F6C9BB;margin:10px 0 0}:focus-visible{outline:2px solid #F2EBDC;outline-offset:3px}
@keyframes n{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}@keyframes a{from{transform:rotate(-2.2deg)}to{transform:rotate(2.2deg)}}@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style></head><body><svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><g id="gn-h"><g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M60 110C80 113 97 107 97 96C97 88 87 88 87 95C87 100 93 100 93 96"/><path d="M60 95C75 95 86 88 85 78C84 71 74 72 75 79C76 83 81 82 80 79"/><path d="M60 79C71 79 78 72 76 64C74 58 66 60 68 66C69 69 73 68 72 65"/><path d="M60 64C67 63 71 57 68 51C66 47 61 50 63 54"/><path d="M60 118L88 134H60M66 134V150M80 134V150M60 142H66M88 134C93 132 95 128 93 124"/></g><symbol id="gunungan" viewBox="0 0 120 168"><path d="M60 3C63 28 80 44 94 66C111 92 114 116 98 137L92 150H28L22 137C6 116 9 92 26 66C40 44 57 28 60 3Z" fill="#0A2F2B" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M60 3C63 28 80 44 94 66C111 92 114 116 98 137L92 150H28L22 137C6 116 9 92 26 66C40 44 57 28 60 3Z" transform="translate(60 84) scale(.925) translate(-60 -82)" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="0 3.6"/><path d="M60 118V22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><use href="#gn-h"/><use href="#gn-h" transform="matrix(-1 0 0 1 120 0)"/><path d="M24 150H96V156H24ZM57 156H63L61.5 167H58.5Z" fill="currentColor"/></symbol></defs></svg><form method="post" action="/buattamu"><svg viewBox="0 0 120 168" aria-hidden="true"><use href="#gunungan"/></svg><h1>Buat undangan</h1><label for="p">Password</label><input id="p" name="p" type="password" autocomplete="current-password" autocapitalize="none" required autofocus>${error ? `<p role="alert">${error}</p>` : ''}<button>Masuk</button></form></body></html>`, { status, headers: HEAD });
}

const RPC = 'https://PROYEK.supabase.co/rest/v1/rpc/admin_tamu';
const APIKEY = 'PUBLISHABLE_KEY';
const json = (body, status) => new Response(typeof body === 'string' ? body : JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

async function data(request) {
  if (request.method !== 'POST' || !(request.headers.get('content-type') || '').startsWith('application/json')) return json({ galat: 'permintaan' }, 405);
  let b;
  try { b = await request.json(); } catch { return json({ galat: 'permintaan' }, 400); }
  if (!b || !['baca', 'simpan', 'hapus'].includes(b.aksi) || !Array.isArray(b.data || [])) return json({ galat: 'permintaan' }, 400);
  try {
    const r = await fetch(RPC, { method: 'POST', headers: { apikey: APIKEY, 'content-type': 'application/json' }, body: JSON.stringify({ kunci: process.env.TAMU_DB_KUNCI || '', aksi: b.aksi, data: b.data || [] }) });
    if (r.ok) return json(await r.text(), 200);
    return json({ galat: r.status === 404 ? 'belum-dipasang' : 'database' }, 502);
  } catch { return json({ galat: 'database' }, 502); }
}

export default async function middleware(request) {
  const pass = process.env.TAMU_PASSWORD;
  if (!pass) return page('Password belum dipasang di server.', 503);
  const key = await sha('buattamu:' + pass);
  const cookies = (request.headers.get('cookie') || '').split(/;\s*/);
  const ok = cookies.includes(`${COOKIE}=${key}`);
  if (new URL(request.url).pathname === '/buattamu/data') return ok ? data(request) : json({ galat: 'masuk' }, 401);
  if (request.method === 'POST') {
    let typed = '';
    try { typed = String((await request.formData()).get('p') || '').trim().toLowerCase(); } catch {}
    if ((await sha('buattamu:' + typed)) !== key) return page('Password salah, coba lagi.', 401);
    return new Response(null, { status: 303, headers: { location: '/buattamu', 'cache-control': 'no-store', 'set-cookie': `${COOKIE}=${key}; Path=/buattamu; Max-Age=7776000; HttpOnly; Secure; SameSite=Lax` } });
  }
  if (!ok) return page('', 401);
}
