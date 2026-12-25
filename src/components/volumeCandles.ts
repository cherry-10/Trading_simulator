// Candles whose width shows how much was traded.
import { customSeriesDefaultOptions, type ICustomSeriesPaneView, type CustomData, type Time, type PaneRendererCustomData, type CustomSeriesOptions } from 'lightweight-charts';

interface Point extends CustomData<Time> { open: number; high: number; low: number; close: number; volume: number }
interface Options extends CustomSeriesOptions { upColor: string; downColor: string }

export class VolumeCandles implements ICustomSeriesPaneView<Time, Point, Options> {
  private data: PaneRendererCustomData<Time, Point> | null = null;
  private opts: Options | null = null;
  renderer() {
    return {
      draw: (target: any, toY: (p: number) => number | null) => {
        const d = this.data, o = this.opts;
        if (!d?.visibleRange || !o) return;
        const bars = d.bars.slice(Math.max(0, Math.floor(d.visibleRange.from)), Math.ceil(d.visibleRange.to) + 1);
        const max = Math.max(1, ...bars.map(b => b.originalData.volume || 0));
        target.useBitmapCoordinateSpace(({ context: ctx, horizontalPixelRatio: hr, verticalPixelRatio: vr }: any) => {
          for (const b of bars) {
            const p = b.originalData, [yo, yh, yl, yc] = [p.open, p.high, p.low, p.close].map(v => (toY(v) ?? 0) * vr);
            const w = Math.max(hr, d.barSpacing * hr * (0.12 + 0.83 * Math.sqrt((p.volume || 0) / max))), x = b.x * hr;
            ctx.fillStyle = p.close >= p.open ? o.upColor : o.downColor;
            ctx.fillRect(x - hr / 2, yh, Math.max(1, hr), yl - yh);
            ctx.fillRect(x - w / 2, Math.min(yo, yc), w, Math.max(vr, Math.abs(yc - yo)));
          }
        });
      },
    };
  }
  update(data: PaneRendererCustomData<Time, Point>, opts: Options) { this.data = data; this.opts = opts; }
  priceValueBuilder(p: Point) { return [p.high, p.low, p.close]; }
  isWhitespace(p: any): p is never { return p.close === undefined; }
  defaultOptions() { return { ...customSeriesDefaultOptions, upColor: '', downColor: '' } as Options; }
}
