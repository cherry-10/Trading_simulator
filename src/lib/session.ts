// Holds both practice accounts and the running market. It lives outside React,
// so a replay keeps its place while you visit a lesson.
import { useSyncExternalStore } from 'react';
import { SYMBOLS } from './symbols.js';
import { istDay, istMins, SQUARE_OFF, settle, checkExit, orderError, replayDays } from './engine.js';
import { rs, signed, when } from './format';
import type { Bar } from './chartTypes';

export const START = 2000;
const KEY = 'nifty-practice-v1';
export type Mode = 'replay' | 'live';
export type Side = 'buy' | 'sell';
export interface Position { symbol: string; name: string; side: Side; qty: number; entry: number; stop: number | null; target: number | null; lev: number; time: number }
export interface Trade extends Position { exit: number; reason: string; exitTime: number; net: number; fees: number }
export interface Account { cash: number; pos: Position | null; trades: Trade[] }
export interface Sym { s: string; t: string; n: string; index?: boolean }
export const symbols = SYMBOLS as Sym[];
const fresh = (): Account => ({ cash: START, pos: null, trades: [] });

async function getData(symbol: string, interval: string, range: string) {
  let r: Response;
  try { r = await fetch(`/api/chart?symbol=${encodeURIComponent(symbol)}&interval=${interval}&range=${range}`); }
  catch { throw Error('No connection. Check your internet and try again.'); }
  const j = await r.json().catch(() => ({ error: 'Market data is not responding.' }));
  if (!r.ok) throw Error(j.error);
  return j as { price: number; time: number; bars: Bar[] };
}

class Session {
  accounts: Record<Mode, Account> = { replay: fresh(), live: fresh() };
  mode: Mode = 'replay';
  sym: Sym = symbols[1];
  interval = '5m';
  bars: Bar[] = [];
  price = 0;
  status = '';
  error = '';
  days: number[] = [];
  day = 0;
  speed = '900';
  playing = false;
  liveOpen = false;
  fitKey = 0;
  quotes: Record<string, [number, number]> = {};
  notify: (m: string) => void = () => {};

  private all: Bar[] = [];
  private idx = 0;
  private dayEnd = 0;
  private timer: ReturnType<typeof setInterval> | undefined;
  private req = 0;
  private liveTime = 0;
  private livePosPrice = 0;
  private version = 0;
  private subs = new Set<() => void>();
  private started = false;
  private refreshed = 0;
  private cancelled = false;

  constructor() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || '{}');
      if (s.replay) this.accounts.replay = s.replay;
      if (s.live) this.accounts.live = s.live;
    } catch { /* start with fresh accounts */ }
    if (this.accounts.replay.pos) { this.accounts.replay.pos = null; this.save(); this.cancelled = true; }
  }
  subscribe = (f: () => void) => { this.subs.add(f); return () => { this.subs.delete(f); }; };
  snapshot = () => this.version;
  private emit() { this.version++; this.subs.forEach(f => f()); }
  private save() { try { localStorage.setItem(KEY, JSON.stringify(this.accounts)); } catch { /* storage is off */ } }

  start() {
    if (this.started) return;
    this.started = true;
    if (this.cancelled) this.notify('The page was reloaded, so your open replay trade was cancelled.');
    this.load(); this.loadQuotes();
    this.checkLivePosition().catch(() => {});
    setInterval(() => {
      if (document.hidden) return;
      if (this.mode === 'live') this.pollLive(this.req).catch(e => { this.status = e.message; this.emit(); });
      this.checkLivePosition().catch(() => {});
    }, 15000);
    setInterval(() => { if (!document.hidden) { this.loadQuotes(); this.refresh(); } }, 60000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) this.refresh(); });
  }

  get account() { return this.accounts[this.mode]; }
  get open() {
    const p = this.account.pos;
    if (!p) return null;
    const now = (p.symbol === this.sym.s && this.price) || (this.mode === 'live' && this.livePosPrice) || p.entry;
    return { ...settle(p, now), now };
  }
  get dayDone() { return this.mode === 'replay' && this.dayEnd > 0 && this.idx >= this.dayEnd; }
  /** Why a new order can't be placed right now, or null. */
  get blocked(): string | null {
    if (!this.price) return this.error ? 'No prices yet' : 'Loading prices';
    if (this.mode === 'live') return this.liveOpen && istMins(Date.now() / 1000) < SQUARE_OFF ? null : 'Opens 9:15 am on market days';
    if (this.dayDone) return 'Day finished. Pick another day';
    return istMins(this.bars.at(-1)![0]) >= SQUARE_OFF ? 'No new trades after 3:15 pm' : null;
  }
  private locked() {
    if (this.mode === 'replay' && this.accounts.replay.pos) { this.notify('Close your open trade first.'); return true; }
    return false;
  }

  setMode(m: Mode) { if (m === this.mode || this.locked()) return; this.mode = m; if (m === 'replay' && this.interval === '1d') this.interval = '5m'; this.load(); }
  setSymbol(s: string) { const x = symbols.find(y => y.s === s); if (!x || x === this.sym || this.locked()) return; this.sym = x; this.load(); }
  setInterval(i: string) { if (i === this.interval || this.locked()) return; this.interval = i; this.load(); }
  setDay(d: number) { if (d === this.day || this.locked()) return; this.day = d; this.startDay(); }
  randomDay() {
    if (!this.days.length || this.locked()) return;
    const others = this.days.filter(d => d !== this.day);
    this.day = others[Math.floor(Math.random() * others.length)] ?? this.day; this.startDay();
  }
  setSpeed(s: string) { this.speed = s; if (this.playing) { this.pause(); this.play(); } this.emit(); }

  async loadQuotes() {
    try { const r = await fetch('/api/quotes'); if (r.ok) { this.quotes = await r.json(); this.emit(); } } catch { /* keep the old prices */ }
  }
  async load() {
    this.pause(); const id = ++this.req;
    this.price = 0; this.bars = []; this.all = []; this.dayEnd = 0; this.error = ''; this.status = 'Loading prices…'; this.emit();
    try {
      if (this.mode === 'live') return await this.pollLive(id, true);
      const d = await this.history();
      if (id !== this.req) return;
      this.all = d.bars;
      this.days = replayDays(d.bars, Date.now() / 1000);
      if (!this.days.length) throw Error('No finished days to replay yet.');
      if (!this.days.includes(this.day)) this.day = this.days[0];
      this.startDay();
    } catch (e) { if (id === this.req) { this.error = this.status = (e as Error).message; this.emit(); } }
  }

  private history() { this.refreshed = Date.now(); return getData(this.sym.s, this.interval, this.interval === '1m' ? '28d' : '60d'); }

  /** Picks up newly finished days without losing your place in a replay. */
  private async refresh() {
    if (this.mode !== 'replay' || !this.dayEnd || Date.now() - this.refreshed < 10 * 60000) return;
    const id = this.req;
    try {
      const d = await this.history(), days = replayDays(d.bars, Date.now() / 1000) as number[];
      if (id !== this.req || !days.length) return;
      const now = this.all[this.idx - 1][0], at = d.bars.findIndex(b => b[0] === now);
      if (at < 0 || !days.includes(this.day)) return; // the open day aged out: keep the old data until it is changed
      const isNew = days[0] > this.days[0];
      this.all = d.bars; this.days = days; this.idx = at + 1;
      let end = at; while (end < d.bars.length && istDay(d.bars[end][0]) === this.day) end++;
      this.dayEnd = end; this.emit();
      if (isNew) this.notify(`${when(days[0] * 86400, { weekday: 'long', day: 'numeric', month: 'long' })} is finished and ready to replay.`);
    } catch { /* try again in a few minutes */ }
  }

  private startDay() {
    this.pause(); const first = this.all.findIndex(b => istDay(b[0]) === this.day);
    if (first < 0) return;
    let end = first; while (end < this.all.length && istDay(this.all[end][0]) === this.day) end++;
    this.dayEnd = end; this.idx = first + 1; this.fitKey++; this.reveal();
  }
  private reveal() {
    // Show the five trading days before this one, then the day so far.
    const shown = new Set<number>(); let from = this.idx;
    while (from > 0) { shown.add(istDay(this.all[from - 1][0])); if (shown.size > 6) break; from--; }
    this.bars = this.all.slice(from, this.idx); this.price = this.bars.at(-1)![4];
    this.status = this.dayDone ? 'Day finished' : when(this.bars.at(-1)![0], { hour: 'numeric', minute: '2-digit' });
    this.emit();
  }
  next = () => {
    if (!this.dayEnd || this.idx >= this.dayEnd) return this.pause();
    this.idx++;
    const b = this.all[this.idx - 1], p = this.accounts.replay.pos, end = this.idx >= this.dayEnd;
    const out = p && (checkExit(p, b) || (end ? { price: b[4], reason: 'Auto square-off' } : null));
    if (out) this.close('replay', out.price, out.reason, b[0]);
    if (end) this.pause();
    this.reveal();
  };
  play() { if (this.playing || !this.dayEnd || this.dayDone) return; this.playing = true; this.timer = setInterval(this.next, +this.speed); this.emit(); }
  pause() { clearInterval(this.timer); if (this.playing) { this.playing = false; this.emit(); } }

  private async pollLive(id: number, fit = false) {
    const range = ({ '1m': '7d', '5m': '1mo', '10m': '1mo', '15m': '1mo', '1d': '1y' } as Record<string, string>)[this.interval];
    const d = await getData(this.sym.s, this.interval, range);
    if (id !== this.req || this.mode !== 'live') return;
    this.bars = d.bars; this.price = d.price; this.liveTime = d.time;
    const now = Date.now() / 1000, m = istMins(now);
    this.liveOpen = now - d.time < 1800 && m >= 555 && m < 930;
    this.status = this.liveOpen ? `Open. Price from ${when(d.time, { hour: 'numeric', minute: '2-digit' })}` : `Closed. Last price ${when(d.time, { day: 'numeric', month: 'short' })}`;
    if (fit) this.fitKey++;
    this.emit();
  }
  private async checkLivePosition() {
    const p = this.accounts.live.pos;
    if (!p) return;
    const old = Date.now() / 1000 - p.time > 4 * 86400;
    const d = await getData(p.symbol, old ? '5m' : '1m', old ? '60d' : '5d');
    if (this.accounts.live.pos !== p) return;
    const latest: Bar = [d.time, d.price, d.price, d.price, d.price, 0];
    for (const b of [...d.bars.filter(x => x[0] > p.time), latest]) {
      const out = checkExit(p, b);
      if (out) { this.close('live', out.price, out.reason, b[0]); break; }
    }
    this.livePosPrice = d.price; this.emit();
  }

  /** Places an order and returns an error message, or null when it worked. */
  order(o: { side: Side; qty: number; stop: number | null; target: number | null; lev: number }): string | null {
    const err = this.blocked || orderError({ ...o, price: this.price, cash: this.account.cash });
    if (err) return err;
    this.account.pos = { ...o, symbol: this.sym.s, name: this.sym.t, entry: this.price, time: this.mode === 'live' ? this.liveTime : this.bars.at(-1)![0] };
    this.livePosPrice = this.price; this.save(); this.emit();
    this.notify(o.stop ? 'Trade opened.' : 'Trade opened without a stop loss. Your loss has no limit.');
    return null;
  }
  exit() {
    if (!this.open) return;
    if (this.mode === 'live' && !this.liveOpen) return this.notify('The market is closed. This trade will close at its 3:15 pm price.');
    this.close(this.mode, this.open.now, 'You', this.mode === 'live' ? this.liveTime : this.bars.at(-1)![0]);
  }
  private close(m: Mode, exit: number, reason: string, time: number) {
    const a = this.accounts[m], p = a.pos!, r = settle(p, exit);
    a.cash += r.net; a.trades.push({ ...p, exit, reason, exitTime: time, net: r.net, fees: r.fees }); a.pos = null; this.save(); this.emit();
    this.notify(`${p.name} closed at ${rs(exit)}. ${reason === 'You' ? '' : reason + '. '}Net ${signed(r.net)}`);
  }
  reset(m: Mode) { this.accounts[m] = fresh(); this.save(); this.emit(); }
}

export const session = new Session();
export function useSession() { useSyncExternalStore(session.subscribe, session.snapshot); return session; }
