import { useEffect, useRef } from 'react';
import {
  createChart, CandlestickSeries, BarSeries, LineSeries, AreaSeries, HistogramSeries, LineType,
  type IChartApi, type ISeriesApi, type Time,
} from 'lightweight-charts';
import { useTheme } from '@astryxdesign/core/theme';
import { VStack } from '@astryxdesign/core/VStack';
import { heikinAshi, lineBreak } from '../lib/shapes.js';
import { ema, vwap } from '../lib/engine.js';
import type { Bar, ChartType } from '../lib/chartTypes';
import { VolumeCandles } from './volumeCandles';

export interface Level { price: number; title: string; tone: 'accent' | 'red' | 'green' }
interface Props {
  bars: Bar[]; type: ChartType; label: string;
  indicators?: string[]; levels?: Level[];
  /** Change this number to zoom back to the newest candles. */
  fitKey?: number; show?: number; daily?: boolean; hasVolume?: boolean;
  isStatic?: boolean; height?: number | string;
}
const ist = (t: number) => (t + 19800) as Time; // the library draws UTC, so shift to Indian time
export const INDICATORS = [
  { value: 'ema9', label: 'EMA 9', token: '--color-data-categorical-blue' },
  { value: 'ema21', label: 'EMA 21', token: '--color-data-categorical-orange' },
  { value: 'vwap', label: 'VWAP', token: '--color-data-categorical-purple' },
] as const;

export function PriceChart({ bars, type, label, indicators = [], levels = [], fitKey = 0, show = 90, daily, hasVolume = true, isStatic, height = '100%' }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const chart = useRef<IChartApi>(null);
  const main = useRef<ISeriesApi<any>>(null);
  const vol = useRef<ISeriesApi<'Histogram'>>(null);
  const lines = useRef<Record<string, ISeriesApi<'Line'>>>({});
  const { token, mode } = useTheme();
  const up = token('--color-data-categorical-green'), down = token('--color-data-categorical-red'), accent = token('--color-accent');
  const key = indicators.join();

  // Build the chart again when its shape or the color mode changes.
  useEffect(() => {
    const line = token('--color-border');
    const c = createChart(box.current!, {
      autoSize: true, handleScroll: !isStatic, handleScale: !isStatic,
      layout: { background: { color: 'transparent' }, textColor: token('--color-text-secondary'), fontFamily: getComputedStyle(box.current!).fontFamily, attributionLogo: !isStatic },
      grid: { vertLines: { visible: false }, horzLines: { color: line } }, crosshair: { mode: 0 },
      rightPriceScale: { visible: !isStatic, borderVisible: false, scaleMargins: { top: 0.08, bottom: hasVolume ? 0.22 : 0.08 } },
      timeScale: { borderColor: line, timeVisible: !daily, secondsVisible: false, rightOffset: isStatic ? 1 : 6 },
    });
    const noLine = { priceLineVisible: type !== 'heikin' && !isStatic, lastValueVisible: type !== 'heikin' && !isStatic };
    const colors = { upColor: up, downColor: down };
    main.current =
      type === 'bars' ? c.addSeries(BarSeries, { ...colors, ...noLine, thinBars: false })
      : type === 'line' ? c.addSeries(LineSeries, { color: accent, lineWidth: 2, ...noLine })
      : type === 'markers' ? c.addSeries(LineSeries, { color: accent, lineWidth: 2, pointMarkersVisible: true, pointMarkersRadius: 3, ...noLine })
      : type === 'step' ? c.addSeries(LineSeries, { color: accent, lineWidth: 2, lineType: LineType.WithSteps, ...noLine })
      : type === 'area' ? c.addSeries(AreaSeries, { lineColor: accent, topColor: accent + '55', bottomColor: accent + '05', lineWidth: 2, ...noLine })
      : type === 'volume' ? c.addCustomSeries(new VolumeCandles(), { upColor: up, downColor: down, ...noLine })
      : c.addSeries(CandlestickSeries, { ...colors, wickUpColor: up, wickDownColor: down, borderVisible: type === 'hollow', ...noLine });
    vol.current = hasVolume && type !== 'linebreak'
      ? c.addSeries(HistogramSeries, { priceScaleId: 'vol', priceFormat: { type: 'volume' }, lastValueVisible: false, priceLineVisible: false }) : null;
    vol.current?.priceScale().applyOptions({ scaleMargins: { top: 0.85, bottom: 0 } });
    lines.current = {};
    if (type !== 'linebreak') for (const i of INDICATORS) if (indicators.includes(i.value))
      lines.current[i.value] = c.addSeries(LineSeries, { color: token(i.token), lineWidth: 2, lastValueVisible: false, priceLineVisible: false, crosshairMarkerVisible: false });
    chart.current = c;
    return () => { c.remove(); chart.current = null; };
  }, [type, mode, key, hasVolume, daily, isStatic]);

  useEffect(() => {
    const src = (type === 'heikin' ? heikinAshi(bars) : type === 'linebreak' ? lineBreak(bars) : bars) as Bar[];
    const single = ['line', 'markers', 'step', 'area'].includes(type);
    main.current!.setData(src.map(([t, open, high, low, close, volume], i) => {
      if (single) return { time: ist(t), value: close };
      const d = { time: ist(t), open, high, low, close };
      if (type === 'volume') return { ...d, volume };
      if (type !== 'hollow') return d;
      const col = i && close < src[i - 1][4] ? down : up;
      return { ...d, color: close >= open ? 'transparent' : col, borderColor: col, wickColor: col };
    }) as any);
    vol.current?.setData(bars.map(b => ({ time: ist(b[0]), value: b[5], color: (b[4] >= b[1] ? up : down) + '66' })));
    for (const [k, s] of Object.entries(lines.current)) {
      const v = (k === 'vwap' ? (daily ? [] : vwap(bars)) : ema(bars, k === 'ema9' ? 9 : 21)) as (number | null)[];
      s.setData(v.flatMap((x, i) => (x == null ? [] : [{ time: ist(bars[i][0]), value: x }])));
    }
  }, [bars, type, mode, key, hasVolume, daily, isStatic]);

  useEffect(() => {
    const n = type === 'linebreak' ? lineBreak(bars).length : bars.length;
    if (n) chart.current!.timeScale().setVisibleLogicalRange({ from: Math.max(n - show, -2), to: n + (isStatic ? 0 : 6) });
  }, [fitKey, type, mode, key, hasVolume, daily, show, isStatic]);

  const lv = JSON.stringify(levels);
  useEffect(() => {
    const s = main.current!;
    const made = levels.map(l => s.createPriceLine({
      price: l.price, title: l.title, lineWidth: 1, lineStyle: 2, axisLabelVisible: true,
      color: l.tone === 'red' ? down : l.tone === 'green' ? up : accent,
    }));
    return () => { if (chart.current) made.forEach(l => s.removePriceLine(l)); };
  }, [lv, type, mode, key, hasVolume, daily, isStatic]);

  return <VStack ref={box} role="img" aria-label={label} width="100%" height={height} style={{ minWidth: 0, overflow: 'hidden', position: 'relative' }}>{null}</VStack>;
}
