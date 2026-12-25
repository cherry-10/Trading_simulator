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
