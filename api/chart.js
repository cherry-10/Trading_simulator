// Proxies free Yahoo Finance candles so the browser avoids CORS limits.
const RANGES = {
  '1m': ['1d', '5d'], '5m': ['1d', '5d', '1mo', '60d'],
  '15m': ['5d', '1mo', '60d'], '1d': ['1y', '2y'],
};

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

  for (const host of ['query1', 'query2']) {
    try {
      const r = await fetch(
        `https://${host}.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=${interval}&range=${range}`,
        { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(8000) });
      if (!r.ok) continue;
      const d = (await r.json()).chart?.result?.[0];
      if (!d?.timestamp) continue;
      const k = d.indicators.quote[0], step = { '1m': 60, '5m': 300, '15m': 900 }[interval];
      const byTime = new Map();
      d.timestamp.forEach((t, i) => {
        const [o, h, l, c] = [k.open[i], k.high[i], k.low[i], k.close[i]];
        if ([o, h, l, c].some(x => x == null)) return;
        if (step) {
          const mins = Math.floor(((t + 19800) % 86400) / 60);
          if (mins < 555 || mins >= 930) return; // keep 9:15 to 15:30 IST
          t -= t % step;
        }
        const v = k.volume[i] || 0, prev = byTime.get(t);
        // Yahoo's newest tick can arrive as an extra partial bar: merge it.
        byTime.set(t, prev ? [t, prev[1], Math.max(prev[2], h), Math.min(prev[3], l), c, prev[5] + v] : [t, o, h, l, c, v]);
      });
      const bars = [...byTime.values()].sort((a, b) => a[0] - b[0])
        .map(b => b.map((x, i) => (i && i < 5 ? Math.round(x * 100) / 100 : x)));
      const m = d.meta;
      return send(200, { symbol, price: m.regularMarketPrice, time: m.regularMarketTime, changePct: m.regularMarketChangePercent, bars },
        range === '60d' ? 's-maxage=600' : 's-maxage=10');
    } catch { /* try the next host */ }
  }
  send(502, { error: 'Market data is not responding. Try again in a minute.' });
}
