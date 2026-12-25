/* offline copy of the Tohoku play page (port of the Tokaido v239 function). Online the network always wins (no old version can be served);
   each file fetched is kept (address without ?...), and is used only when there is no connection. Map tiles of GSI and the three.js files of the CDN never change: kept copy first. */
const FC = 'tohoku-files-1', GC = 'sim-gsi-1', BASE = new URL('./', self.location).href;
self.addEventListener('install', e => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

async function keep(req, e, gsi) {   /* kept copy first */
  const c = await caches.open(GC), h = await c.match(req.url, { ignoreVary: true }); if (h) return h;
  const r = await fetch(req.url, { mode: 'cors', credentials: 'omit' });
  if (r.ok || gsi && r.status === 404) { const k = r.ok ? r.clone() : new Response(null, { status: 404, headers: { 'Access-Control-Allow-Origin': '*' } }); const w = c.put(req.url, k).catch(() => { }); try { e.waitUntil(w); } catch (_) { } }
  return r;
}
async function part(r, range) {   /* a piece of a kept file (audio and video ask for pieces) */
  const m = /^bytes=(\d*)-(\d*)$/.exec(range); if (!m) return r;
  const b = await r.arrayBuffer(), n = b.byteLength, a = m[1] ? +m[1] : Math.max(0, n - +m[2]), z = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
  if (a >= n) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + n } });
  return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type') || 'application/octet-stream', 'Content-Range': `bytes ${a}-${z}/${n}`, 'Content-Length': String(z + 1 - a), 'Accept-Ranges': 'bytes' } });
}
async function own(req, e) {
  const key = req.url.split(/[?#]/)[0], k = key === BASE ? BASE + 'index.html' : key, c = await caches.open(FC), range = req.headers.get('range');
  const net = fetch(req).then(async r => {
    if (req.method === 'GET' && r.status === 200 && !range) {
      const h = await c.match(k, { ignoreVary: true }).catch(() => null), tag = x => x.headers.get('etag') || x.headers.get('last-modified');
      if (!(h && tag(r) && tag(h) === tag(r))) { const w = c.put(k, r.clone()).catch(() => { }); try { e.waitUntil(w); } catch (_) { } }
    }
    return r;
  });
  const kept = async () => {
    const r = await c.match(k, { ignoreVary: true }); if (!r) return null;
    if (req.method === 'HEAD') return new Response(null, { headers: r.headers });
    return range ? part(r, range) : r;
  };
  /* a line that is there but hardly moves: after 8 s take the kept copy, if there is one */
  let t; const late = new Promise(ok => { t = setTimeout(ok, 8000); }).then(async () => (await kept()) || net);
  try { return await Promise.race([net, late]); }
  catch (x) { const r = await kept(); if (r) return r; throw x; }
  finally { clearTimeout(t); }
}
self.addEventListener('fetch', e => {
  const q = e.request, u = q.url; if (q.method !== 'GET' && q.method !== 'HEAD') return;
  if (u.startsWith('https://cyberjapandata.gsi.go.jp/')) { if (q.method === 'GET') e.respondWith(keep(q, e, true)); return; }
  if (u.startsWith('https://cdn.jsdelivr.net/npm/')) { if (q.method === 'GET') e.respondWith(keep(q, e, false)); return; }
  if (!u.startsWith(BASE)) return;
  const p = u.slice(BASE.length).split(/[?#]/)[0];
  if (p === 'sw.js' || p === 'ver.txt' || p === 'files.json') return;
  e.respondWith(own(q, e));
});
