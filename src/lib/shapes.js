// Turns normal bars into other chart shapes. A bar is [time, open, high, low, close, volume].
export function heikinAshi(bars) {
  let po, pc;
  return bars.map(([t, o, h, l, c, v], i) => {
    const hc = (o + h + l + c) / 4, ho = i ? (po + pc) / 2 : (o + c) / 2;
    po = ho; pc = hc;
    return [t, ho, Math.max(h, ho, hc), Math.min(l, ho, hc), hc, v];
  });
}

// Classic three-line break, built from closing prices only.
export function lineBreak(bars, n = 3) {
  const out = [];
  if (!bars.length) return out;
  const base = bars[0][4];
  for (const b of bars.slice(1)) {
    const c = b[4], last = out.at(-1), t = b[0];
    let open = null;
    if (!last) { if (c !== base) open = base; }
    else {
      const recent = out.slice(-n), hi = Math.max(...recent.map(x => x[2])), lo = Math.min(...recent.map(x => x[3]));
      const up = last[4] > last[1];
      if (up ? c > last[4] : c < last[4]) open = last[4];
      else if (up ? c < lo : c > hi) open = last[1];
    }
    if (open !== null) out.push([t, open, Math.max(open, c), Math.min(open, c), c, 0]);
  }
  return out;
}

// Joins small candles into bigger ones, counting from the 9:15 am open.
export function groupBars(bars, minutes) {
  const out = [];
  for (const [t, o, h, l, c, v] of bars) {
    const mins = Math.floor(((t + 19800) % 86400) / 60), start = t - ((mins - 555) % minutes) * 60 - (t % 60), last = out.at(-1);
    if (last && last[0] === start) { last[2] = Math.max(last[2], h); last[3] = Math.min(last[3], l); last[4] = c; last[5] += v; }
    else out.push([start, o, h, l, c, v]);
  }
  return out;
}

// How often a green candle follows green or red ones, inside the same day.
export function nextCandle(bars) {
  const day = t => Math.floor((t + 19800) / 86400), r = { green: [0, 0], red: [0, 0], three: [0, 0] }, gaps = [], sizes = [];
  for (let i = 1; i < bars.length; i++) {
    const a = bars[i - 1], b = bars[i];
    if (day(a[0]) !== day(b[0])) continue;
    gaps.push(Math.abs(b[1] - a[4])); sizes.push(a[2] - a[3]);
    if (a[4] === a[1] || b[4] === b[1]) continue;
    const up = b[4] > b[1] ? 1 : 0, k = a[4] > a[1] ? 'green' : 'red';
    r[k][0] += up; r[k][1]++;
    if (i > 2 && day(bars[i - 3][0]) === day(b[0]) && [1, 2, 3].every(n => bars[i - n][4] > bars[i - n][1])) { r.three[0] += up; r.three[1]++; }
  }
  const pct = ([n, d]) => (d ? Math.round((n / d) * 100) : 0), mid = x => x.sort((p, q) => p - q)[Math.floor(x.length / 2)] || 0;
  return { afterGreen: pct(r.green), afterRed: pct(r.red), afterThree: pct(r.three), count: r.green[1] + r.red[1], countThree: r.three[1], gap: Math.round((mid(gaps) / (mid(sizes) || 1)) * 100) };
}
