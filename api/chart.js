// Proxies free Yahoo Finance candles so the browser avoids CORS limits.
import { groupBars } from '../src/lib/shapes.js';

const RANGES = {
  '1m': ['1d', '5d', '7d', '28d'], '5m': ['1d', '5d', '1mo', '60d'], '10m': ['5d', '1mo', '60d'],
  '15m': ['5d', '1mo', '60d'], '1d': ['1y', '2y'],
};
const DAY = 86400;

async function yahoo(symbol, query) {
  for (const host of ['query1', 'query2']) {
    try {
      const r = await fetch(`https://${host}.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?${query}`,
        { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(8000) });
      if (!r.ok) continue;
      const d = (await r.json()).chart?.result?.[0];
      if (d?.timestamp) return d;
    } catch { /* try the next host */ }
  }
  return null;
}

export default async function handler(req, res) {
  const q = new URL(req.url, 'http://localhost').searchParams;
  const symbol = q.get('symbol') || '', interval = q.get('interval') || '5m', range = q.get('range') || '5d';
  const send = (code, body, cache) => {
    res.statusCode = code;
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', cache || 'no-store');
    res.end(JSON.stringify(body));
  };
  if (!/^(\^NSEI|[A-Z0-9&-]{1,20}\.NS)$/.test(symbol) || !RANGES[interval]?.includes(range))
    return send(400, { error: 'Unknown symbol, interval or range' });

  // Yahoo has no 10-minute candles, so they are built from 5-minute ones.
  const source = interval === '10m' ? '5m' : interval;
  let queries = [`interval=${source}&range=${range}`];
  if (range === '28d') {
    // 1-minute candles come at most a week at a time, for about four weeks.
    const now = Math.floor(Date.now() / 1000);
    queries = [0, 7, 14, 21].map(b => `interval=1m&period1=${now - (b + 7) * DAY}&period2=${now - b * DAY}`);
  }
  const parts = (await Promise.all(queries.map(x => yahoo(symbol, x)))).filter(Boolean);
  if (!parts.length) return send(502, { error: 'Market data is not responding. Try again in a minute.' });

  const step = { '1m': 60, '5m': 300, '15m': 900 }[source], byTime = new Map();
  for (const d of parts.reverse()) {
    const k = d.indicators.quote[0], seen = new Map();
    d.timestamp.forEach((t, i) => {
      const [o, h, l, c] = [k.open[i], k.high[i], k.low[i], k.close[i]];
      if ([o, h, l, c].some(x => x == null)) return;
      if (step) {
        const mins = Math.floor(((t + 19800) % DAY) / 60);
        if (mins < 555 || mins >= 930) return; // keep 9:15 to 15:30 IST
        t -= t % step;
      }
      const v = k.volume[i] || 0, prev = seen.get(t);
      // Yahoo's newest tick can arrive as an extra partial bar: merge it.
      seen.set(t, prev ? [t, prev[1], Math.max(prev[2], h), Math.min(prev[3], l), c, prev[5] + v] : [t, o, h, l, c, v]);
    });
    for (const [t, b] of seen) {
      // Weekly requests can overlap by one unfinished candle. Keep the fuller one.
      if (!byTime.has(t) || byTime.get(t)[5] <= b[5]) byTime.set(t, b);
    }
  }
  let bars = [...byTime.values()].sort((a, b) => a[0] - b[0])
    .map(b => b.map((x, i) => (i && i < 5 ? Math.round(x * 100) / 100 : x)));
  if (interval === '10m') bars = groupBars(bars, 10);
  const m = parts.at(-1).meta;
  send(200, { symbol, price: m.regularMarketPrice, time: m.regularMarketTime, changePct: m.regularMarketChangePercent, bars },
    ['60d', '28d'].includes(range) ? 's-maxage=300' : 's-maxage=10');
}
