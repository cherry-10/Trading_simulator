// Trading maths, kept free of any page code so it can be tested.
// A bar is [time, open, high, low, close, volume].
export const istDay = t => Math.floor((t + 19800) / 86400);
export const istMins = t => Math.floor(((t + 19800) % 86400) / 60);
export const SQUARE_OFF = 15 * 60 + 15;

// Approximate NSE intraday equity charges.
export function charges(buy, sell) {
  const turnover = buy + sell;
  const brokerage = Math.min(20, buy * 0.0003) + Math.min(20, sell * 0.0003);
  const stt = sell * 0.00025, stamp = buy * 0.00003;
  const exchange = turnover * 0.0000307, sebi = turnover * 0.000001;
  return brokerage + stt + stamp + exchange + sebi + 0.18 * (brokerage + exchange + sebi);
}

export function settle(pos, exit) {
  const dir = pos.side === 'buy' ? 1 : -1;
  const gross = (exit - pos.entry) * dir * pos.qty;
  const a = pos.entry * pos.qty, b = exit * pos.qty;
  const fees = dir === 1 ? charges(a, b) : charges(b, a);
  return { gross, fees, net: gross - fees };
}

// Returns why and where a position leaves during a bar, or null.
// If a bar touches both levels, the stop is assumed to hit first.
export function checkExit(pos, bar) {
  const [t, o, h, l] = bar, long = pos.side === 'buy';
  if (istDay(t) !== istDay(pos.time) || istMins(t) >= SQUARE_OFF) return { price: o, reason: 'Auto square-off' };
  if (pos.stop && (long ? l <= pos.stop : h >= pos.stop))
    return { price: long ? Math.min(o, pos.stop) : Math.max(o, pos.stop), reason: 'Stop loss' };
  if (pos.target && (long ? h >= pos.target : l <= pos.target))
    return { price: long ? Math.max(o, pos.target) : Math.min(o, pos.target), reason: 'Target' };
  return null;
}

export function orderError({ side, qty, price, stop, target, cash, lev }) {
  if (!Number.isInteger(qty) || qty < 1) return 'Enter a quantity of 1 or more.';
  if (qty * price / lev > cash) {
    const max = Math.floor(cash * lev / price);
    return max ? `Not enough money. The most you can take is ${max}.` : 'One share costs more than you have. Pick a cheaper stock.';
  }
  const long = side === 'buy';
  if (stop && (long ? stop >= price : stop <= price)) return `For a ${side}, the stop loss must be ${long ? 'below' : 'above'} the price.`;
  if (target && (long ? target <= price : target >= price)) return `For a ${side}, the target must be ${long ? 'above' : 'below'} the price.`;
  return null;
}

export function ema(bars, n) {
  const k = 2 / (n + 1); let e;
  return bars.map((b, i) => { e = i ? b[4] * k + e * (1 - k) : b[4]; return i < n - 1 ? null : e; });
}

export function vwap(bars) {
  let day, pv = 0, v = 0;
  return bars.map(b => {
    if (istDay(b[0]) !== day) { day = istDay(b[0]); pv = v = 0; }
    pv += (b[2] + b[3] + b[4]) / 3 * b[5]; v += b[5];
    return v ? pv / v : null;
  });
}

export function stats(trades, start) {
  let eq = start, peak = start, dd = 0, wins = 0, win = 0, loss = 0, fees = 0;
  for (const t of trades) {
    eq += t.net; fees += t.fees; peak = Math.max(peak, eq); dd = Math.max(dd, peak - eq);
    if (t.net > 0) { wins++; win += t.net; } else loss -= t.net;
  }
  const n = trades.length, losses = n - wins;
  return { n, net: eq - start, fees, dd, winRate: n ? wins / n * 100 : 0, avgWin: wins ? win / wins : 0, avgLoss: losses ? loss / losses : 0 };
}

// Suggests a stop, target and quantity that risk about 1% of the account.
export function riskPlan(bars, price, side, cash, lev) {
  const dir = side === 'buy' ? 1 : -1, recent = bars.slice(-14);
  const avg = recent.reduce((s, b) => s + b[2] - b[3], 0) / recent.length;
  const gap = Math.max(avg * 1.5, price * 0.003), r = x => Math.round(x * 100) / 100;
  const qty = Math.max(1, Math.min(Math.floor(cash * 0.01 / gap), Math.floor(cash * lev / price)));
  return { qty, stop: r(price - dir * gap), target: r(price + dir * gap * 2) };
}

// The newest day that is fully finished. A day counts as finished at 3:45 pm.
export const DAY_DONE = 15 * 60 + 45;
export const lastFinishedDay = now => istDay(now) - (istMins(now) >= DAY_DONE ? 0 : 1);
// Days that can be replayed, newest first. Each keeps `before` earlier days on the chart.
export function replayDays(bars, now, before = 5) {
  const max = lastFinishedDay(now);
  return [...new Set(bars.map(b => istDay(b[0])))].slice(before).filter(d => d <= max).reverse();
}
