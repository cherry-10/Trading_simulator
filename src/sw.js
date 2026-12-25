// Keeps the app and past prices on the phone, so lessons and replay open without internet.
// The build fills in FILES and VERSION.
const FILES = __FILES__, APP = 'app-__VERSION__', PRICES = 'prices-1', KEEP = 30;

self.addEventListener('install', e => e.waitUntil(caches.open(APP).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== APP && k !== PRICES) await caches.delete(k);
  await self.clients.claim();
})()));

async function page(req) {
  try { const r = await fetch(req); if (r.ok) return r; } catch { /* no internet */ }
  return (await caches.match('/')) || Response.error();
}
async function pastPrices(req) {
  const c = await caches.open(PRICES);
  try {
    const r = await fetch(req);
    if (r.ok) {
      await c.delete(req); await c.put(req, r.clone());
      const keys = await c.keys();
      await Promise.all(keys.slice(0, Math.max(0, keys.length - KEEP)).map(k => c.delete(k)));
    }
    return r;
  } catch {
    return (await c.match(req)) || Response.json({ error: 'You are offline. Open this stock once with internet, then you can replay it offline.' }, { status: 503 });
  }
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') return e.respondWith(page(e.request));
  // Only replay data is saved. Live prices must never come from an old copy.
  if (u.pathname === '/api/chart' && ['60d', '28d'].includes(u.searchParams.get('range'))) return e.respondWith(pastPrices(e.request));
  if (!u.pathname.startsWith('/api/')) e.respondWith(caches.match(e.request, { ignoreVary: true }).then(r => r || fetch(e.request)));
});
