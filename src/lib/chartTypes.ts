export type ChartType = 'candles' | 'hollow' | 'bars' | 'volume' | 'line' | 'markers' | 'step' | 'area' | 'heikin' | 'linebreak';
export const CHART_TYPES: { value: ChartType; label: string }[] = [
  { value: 'candles', label: 'Candles' },
  { value: 'hollow', label: 'Hollow candles' },
  { value: 'volume', label: 'Volume candles' },
  { value: 'bars', label: 'Bars' },
  { value: 'line', label: 'Line' },
  { value: 'markers', label: 'Line with markers' },
  { value: 'step', label: 'Step line' },
  { value: 'area', label: 'Area' },
  { value: 'heikin', label: 'Heikin Ashi' },
  { value: 'linebreak', label: 'Line break' },
];
export type Bar = [number, number, number, number, number, number];
