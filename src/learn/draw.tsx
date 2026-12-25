// Small SVG kit for lesson pictures. Colors come from the theme, so they work in dark mode.
import type { ReactNode } from 'react';
export const C = {
  ink: 'var(--color-text-primary)', mute: 'var(--color-text-secondary)', line: 'var(--color-border-emphasized)',
  up: 'var(--color-data-categorical-green)', down: 'var(--color-data-categorical-red)', accent: 'var(--color-accent)',
  soft: 'var(--color-accent-muted)', card: 'var(--color-background-card)', on: 'var(--color-on-accent)',
  orange: 'var(--color-data-categorical-orange)', purple: 'var(--color-data-categorical-purple)',
};
export const Pic = ({ label, children, h = 320, w = 480 }: { label: string; children: ReactNode; h?: number; w?: number }) => (
  <svg viewBox={`0 0 ${w} ${h}`} width="100%" role="img" aria-label={label} style={{ display: 'block', fontFamily: 'inherit' }}>{children}</svg>
);
export const T = ({ x, y, children, c = C.ink, s = 16, a = 'start', b }: { x: number; y: number; children: ReactNode; c?: string; s?: number; a?: 'start' | 'middle' | 'end'; b?: boolean }) => (
  <text x={x} y={y} fontSize={s} textAnchor={a} fontWeight={b ? 600 : 400} style={{ fill: c }}>{children}</text>
);
export const L = ({ d, c = C.line, w = 2, dash }: { d: string; c?: string; w?: number; dash?: boolean }) => (
  <path d={d} fill="none" strokeWidth={w} strokeDasharray={dash ? '5 5' : undefined} strokeLinejoin="round" strokeLinecap="round" style={{ stroke: c }} />
);
export const Box = ({ x, y, w, h, f = C.card, s = C.line, r = 8 }: { x: number; y: number; w: number; h: number; f?: string; s?: string; r?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} strokeWidth="1.5" style={{ fill: f, stroke: s }} />
);
export const Dot = ({ x, y, n, c = C.accent }: { x: number; y: number; n?: ReactNode; c?: string }) => (
  <g><circle cx={x} cy={y} r={n ? 13 : 6} style={{ fill: c }} />{n && <T x={x} y={y + 5} a="middle" s={14} b c={C.on}>{n}</T>}</g>
);
export type K = [number, number, number, number]; // open, high, low, close from 0 to 100
export const Candle = ({ x, k: [o, hi, lo, c], w = 26, top = 20, h = 240 }: { x: number; k: K; w?: number; top?: number; h?: number }) => {
  const y = (v: number) => top + h - (v / 100) * h, f = c >= o ? C.up : C.down;
  return <g style={{ fill: f, stroke: f }}><path d={`M${x} ${y(hi)}V${y(lo)}`} strokeWidth="2.5" /><rect x={x - w / 2} y={y(Math.max(o, c))} width={w} height={Math.max(3, (Math.abs(c - o) / 100) * h)} rx="1.5" stroke="none" /></g>;
};
export const Candles = ({ ks, x0 = 40, gap = 40, ...r }: { ks: K[]; x0?: number; gap?: number; w?: number; top?: number; h?: number }) => <>{ks.map((k, i) => <Candle key={i} x={x0 + i * gap} k={k} {...r} />)}</>;
