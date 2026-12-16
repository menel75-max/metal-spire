/* Metal Spire – tryb offline.
   - Strona i zasoby: najpierw sieć (zawsze najnowsza wersja), bez sieci – kopia z pamięci telefonu.
     Strona/skrypty/dane pobierane z cache:'no-cache', żeby nie czekać 10 min na wygaśnięcie pamięci przeglądarki.
   - W tle gra pobiera do pamięci wszystkie pliki z precache.json; po aktualizacji pobiera tylko zmienione (po skrócie).
   - Fonty Google: kopia w pamięci, odświeżana w tle. */
const CACHE = 'ms-offline-v1';
const FONTS = 'ms-fonts-v1';
const SCOPE = self.registration.scope;
const STATE_KEY = new URL('__precache_state', SCOPE).href;
const NET_TIMEOUT = 4000;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (![CACHE, FONTS].includes(k)) await caches.delete(k);
  await self.clients.claim();
})()));

/* ---------- pobieranie wszystkiego do pamięci ---------- */
let syncing = null;
self.addEventListener('message', e => { if (e.data === 'sync') e.waitUntil(sync()); });
function sync() { return syncing || (syncing = doSync().finally(() => { syncing = null; })); }
async function tell(msg) { for (const c of await self.clients.matchAll()) c.postMessage(msg); }
async function doSync() {
  const c = await caches.open(CACHE);
  let list;
  try { list = await (await fetch(new URL('precache.json', SCOPE), { cache: 'no-store' })).json(); } catch (e) { return; }
  let old = {};
  try { const r = await c.match(STATE_KEY); if (r) old = await r.json(); } catch (e) {}
  const files = list.files, total = Object.keys(files).length, now = {};
  for (const [p, h] of Object.entries(files)) if (old[p] === h && await c.match(new URL(p, SCOPE).href)) now[p] = h;
  const todo = Object.keys(files).filter(p => !(p in now));
  let done = total - todo.length, k = 0;
  await tell({ type: 'offline', done, total });
  for (const p of todo) {
    try {
      const r = await fetch(new URL(p, SCOPE), { cache: 'reload' });
      if (r.ok && r.status === 200) { await c.put(new URL(p, SCOPE).href, r); now[p] = files[p]; done++; }
    } catch (e) { /* brak sieci – dokończy przy następnym uruchomieniu */ }
    if (++k % 10 === 0) { await c.put(STATE_KEY, new Response(JSON.stringify(now))); await tell({ type: 'offline', done, total }); }
  }
  for (const p of Object.keys(old)) if (!(p in files)) await c.delete(new URL(p, SCOPE).href);
  await c.put(STATE_KEY, new Response(JSON.stringify(now)));
  await tell({ type: 'offline', done, total });
}

/* ---------- obsługa żądań ---------- */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') return e.respondWith(fontFirst(req));
  if (u.origin !== location.origin || !req.url.startsWith(SCOPE)) return;
  e.respondWith(netFirst(req, u));
});

function cacheKey(req, u) {
  if (req.mode === 'navigate' || u.href === SCOPE || u.pathname.endsWith('/')) return new URL('index.html', SCOPE).href;
  return u.origin + u.pathname;
}
function timeout(ms) { return new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms)); }

async function netFirst(req, u) {
  const c = await caches.open(CACHE), key = cacheKey(req, u), range = req.headers.get('range');
  try {
    // strona, skrypty i dane: zawsze sprawdź na serwerze (pomija 10-minutową pamięć przeglądarki z GitHub Pages);
    // niezmieniony plik serwer potwierdza krótką odpowiedzią 304
    const fresh = req.mode === 'navigate' || /\.(html|js|json|css)$/.test(u.pathname) || u.pathname.endsWith('/');
    const r = await Promise.race([fresh ? fetch(u.href, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(req), timeout(NET_TIMEOUT)]);
    if (r.ok && r.status === 200 && !range) c.put(key, r.clone()).catch(() => {});
    return r;
  } catch (e) {
    const hit = await c.match(key);
    if (!hit) return Response.error();
    return range ? slice(hit, range) : hit;
  }
}

/* odtwarzacze dźwięku (zwłaszcza na iPhonie) proszą o fragment pliku – wycinamy go z pełnej kopii */
async function slice(resp, range) {
  const buf = await resp.arrayBuffer(), size = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  let start = m[1] ? +m[1] : 0, end = m[2] ? +m[2] : size - 1;
  if (!m[1] && m[2]) { start = Math.max(0, size - +m[2]); end = size - 1; }
  end = Math.min(end, size - 1);
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: { 'Content-Type': resp.headers.get('Content-Type') || 'application/octet-stream',
      'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' }
  });
}

async function fontFirst(req) {
  const c = await caches.open(FONTS), hit = await c.match(req);
  const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => null);
  return hit || (await net) || Response.error();
}
