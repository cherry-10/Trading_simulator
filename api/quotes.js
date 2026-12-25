// Last price and day change for every stock in the watchlist.
import { SYMBOLS } from '../src/lib/symbols.js';

export default async function handler(req, res) {
  const all = SYMBOLS.map(s => s.s), groups = [];
  for (let i = 0; i < all.length; i += 20) groups.push(all.slice(i, i + 20));
  const out = {};
  await Promise.all(groups.map(async g => {
    try {
      const r = await fetch(
        `https://query1.finance.yahoo.com/v7/finance/spark?symbols=${g.map(encodeURIComponent).join(',')}&range=1d&interval=1d`,
        { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(8000) });
      for (const x of (await r.json()).spark?.result || []) {
        const m = x.response?.[0]?.meta;
        if (m?.regularMarketPrice) out[x.symbol] = [m.regularMarketPrice, m.regularMarketChangePercent ?? 0];
      }
    } catch { /* a missing group just shows no price */ }
  }));
  res.statusCode = Object.keys(out).length ? 200 : 502;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', res.statusCode === 200 ? 's-maxage=30' : 'no-store');
  res.end(JSON.stringify(out));
}
