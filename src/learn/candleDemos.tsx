// Interactive pictures for the "Candle by candle" section.
import { useEffect, useState } from 'react';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { SideBySide } from './SideBySide';
import { usePhone } from '../lib/usePhone';
import { Grid } from '@astryxdesign/core/Grid';
import { Text } from '@astryxdesign/core/Text';
import { Heading } from '@astryxdesign/core/Heading';
import { Slider } from '@astryxdesign/core/Slider';
import { Button } from '@astryxdesign/core/Button';
import { ProgressBar } from '@astryxdesign/core/ProgressBar';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { nextCandle } from '../lib/shapes.js';
import type { Bar } from '../lib/chartTypes';
import sample from '../lib/sample.json';
import { Pic, T, L, Dot, Candle, Candles, C, type K } from './draw';

const TICKS = [40, 46, 43, 37, 30, 24, 18, 22, 29, 26, 34, 42, 50, 47, 55, 63, 60, 70, 78, 86, 90, 84, 79, 82, 75, 70, 73, 68, 71, 72];
export function Forming() {
  const [n, setN] = useState(12), [on, setOn] = useState(false);
  useEffect(() => {
    if (!on) return;
    const t = setInterval(() => setN(x => { if (x >= TICKS.length) { setOn(false); return x; } return x + 1; }), 220);
    return () => clearInterval(t);
  }, [on]);
  const seen = TICKS.slice(0, n), k: K = [TICKS[0], Math.max(...seen), Math.min(...seen), seen.at(-1)!], y = (v: number) => 270 - v * 2.5, x = (i: number) => 16 + i * 8.6;
  return (
    <VStack gap={4}>
      <Pic label="Price moving on the left and its candle forming on the right" h={290}>
        <L d={`M${seen.map((v, i) => `${x(i)} ${y(v)}`).join('L')}`} c={C.accent} w={3} /><Dot x={x(n - 1)} y={y(k[3])} />
        <L d={`M${x(n - 1)} ${y(k[3])}H352`} dash /><Candle x={376} k={k} w={48} top={20} h={250} />
        <T x={412} y={y(k[1]) + 5} s={14}>High</T><T x={412} y={y(k[2]) + 5} s={14}>Low</T>
        <T x={340} y={y(k[0]) + 5} s={14} a="end" c={C.mute}>Open</T><T x={412} y={y(k[3]) + 5} s={14} b>{Math.abs(k[3] - k[1]) < 7 || Math.abs(k[3] - k[2]) < 7 ? '' : 'Now'}</T>
      </Pic>
      <Slider valueDisplay="text" label="Time inside a 5-minute candle" min={1} max={30} value={n} onChange={(v: any) => { setOn(false); setN(v); }} formatValue={(v: number) => `${Math.floor(v / 6)}m ${String((v % 6) * 10).padStart(2, '0')}s`} />
      <HStack><Button label={on ? 'Pause' : 'Play the candle'} onClick={() => { if (!on && n >= TICKS.length) setN(1); setOn(!on); }} /></HStack>
    </VStack>
  );
}

export function Pressure() {
  const [b, setB] = useState(65);
  const move = (b - 50) * 0.8, close = 50 + move, k: K = [50, Math.max(50, close) + (100 - b) * 0.08 + 2, Math.min(50, close) - b * 0.08 - 2, close];
  return (
    <VStack gap={4}>
      <Pic label={`Buyers ${b} percent, sellers ${100 - b} percent`} h={270}>
        <rect x="20" y={230 - b * 2} width="90" height={b * 2} rx="5" style={{ fill: C.up }} /><rect x="130" y={230 - (100 - b) * 2} width="90" height={(100 - b) * 2} rx="5" style={{ fill: C.down }} />
        <T x={65} y={254} a="middle">Buyers</T><T x={175} y={254} a="middle">Sellers</T>
        <L d="M262 130h36m-10 -8l10 8l-10 8" c={C.accent} w={3} /><Candle x={380} k={k} w={56} top={10} h={240} />
      </Pic>
      <Slider valueDisplay="text" label="How strong are the buyers?" min={5} max={95} step={5} value={b} onChange={(v: any) => setB(v)} formatValue={(v: number) => `${v}%`} />
      <Text>{b > 55 ? 'Buyers accept higher prices to get shares, so the candle closes green.' : b < 45 ? 'Sellers accept lower prices to get out, so the candle closes red.' : 'Both sides are nearly equal, so the candle has almost no body.'}</Text>
    </VStack>
  );
}

const MIN: K[] = [[30, 36, 27, 34], [34, 40, 32, 38], [38, 39, 30, 32], [32, 37, 28, 36], [36, 46, 35, 45], [45, 52, 43, 50], [50, 51, 42, 44], [44, 48, 38, 40], [40, 47, 39, 46], [46, 58, 45, 57], [57, 66, 55, 64], [64, 68, 60, 61], [61, 72, 59, 71], [71, 80, 69, 74], [74, 78, 66, 68]];
export function Timeframes() {
  const [f, setF] = useState('5');
  const n = +f, groups = Array.from({ length: 15 / n }, (_, i) => MIN.slice(i * n, i * n + n));
  const big = groups.map(g => [g[0][0], Math.max(...g.map(k => k[1])), Math.min(...g.map(k => k[2])), g.at(-1)![3]] as K), w = 450 / groups.length;
  return (
    <VStack gap={4}>
      <SegmentedControl label="Candle size" layout="fill" value={f} onChange={setF}>
        {['1', '5', '15'].map(v => <SegmentedControlItem key={v} value={v} label={`${v} minute`} />)}
      </SegmentedControl>
      <Pic label={`Fifteen minutes shown as ${groups.length} candles`} h={280}>
        {n > 1 && <g opacity="0.28"><Candles ks={MIN} x0={30} gap={30} w={16} top={0} h={260} /></g>}
        {big.map((k, i) => <Candle key={i} x={15 + w * i + w / 2} k={k} w={n === 1 ? 18 : n === 5 ? 60 : 110} top={0} h={260} />)}
        <T x={15} y={276} s={14}>10:00</T><T x={465} y={276} s={14} a="end">10:15 am</T>
      </Pic>
      <Text>{n === 1 ? 'Fifteen small candles. You see every wobble, and a lot of noise.' : n === 5 ? 'Three candles. Each one joins five 1-minute candles, shown faintly behind.' : 'One candle. It has the first open, the last close, and the highest and lowest price of all fifteen.'}</Text>
    </VStack>
  );
}

const Meter = ({ label, v }: { label: string; v: number }) => (
  <ProgressBar label={label} value={v} hasValueLabel formatValueLabel={x => `${x}%`} marks={[{ value: 50, label: 'Coin toss' }]} variant="accent" />
);
export function Depends() {
  const [stock, setStock] = useState('NIFTYBEES.NS'), [s, setS] = useState<ReturnType<typeof nextCandle> | null>(null), [bad, setBad] = useState(false);
  useEffect(() => {
    let live = true; setS(null); setBad(false);
    fetch(`/api/chart?symbol=${stock}&interval=5m&range=60d`).then(r => (r.ok ? r.json() : Promise.reject())).then(d => live && setS(nextCandle(d.bars))).catch(() => live && setBad(true));
    return () => { live = false; };
  }, [stock]);
  return (
    <VStack gap={4}>
      <SegmentedControl label="Share" layout="fill" value={stock} onChange={setStock}>
        {['NIFTYBEES', 'RELIANCE', 'HDFCBANK'].map(x => <SegmentedControlItem key={x} value={`${x}.NS`} label={x} />)}
      </SegmentedControl>
      <Text weight="semibold">How often was the next candle green?</Text>
      <VStack gap={4} minHeight={190}>
        {bad ? <Text color="secondary">Prices didn't load. Pick another share to try again.</Text> : !s ? <Text color="secondary">Counting real candles…</Text> : (
          <>
            <Meter label="After a green candle" v={s.afterGreen} /><Meter label="After a red candle" v={s.afterRed} /><Meter label={`After 3 green in a row (${s.countThree} times)`} v={s.afterThree} />
            <Text type="supporting" color="secondary">Counted from {s.count.toLocaleString('en-IN')} real 5-minute candles over about 60 days.</Text>
          </>
        )}
      </VStack>
    </VStack>
  );
}

const Pair = ({ ks }: { ks: K[] }) => <Pic label="Two candles" w={160} h={130} crop={[20, 118]}><Candles ks={ks} x0={50} gap={56} w={30} top={5} h={120} /></Pic>;
const PAIRS: [string, K[], string][] = [
  ['Higher high, higher low', [[25, 55, 15, 45], [47, 85, 38, 76]], 'Buyers pushed further and gave back less. The rise is healthy.'],
  ['Lower high, lower low', [[76, 86, 45, 54], [52, 62, 12, 22]], 'Sellers pushed further. The fall is healthy.'],
  ['Inside', [[20, 92, 10, 80], [64, 70, 40, 48]], 'The second stays inside the first. The market is waiting.'],
  ['Outside', [[46, 62, 38, 56], [60, 90, 10, 20]], 'The second passes both ends. A sudden fight, won by the closing side.'],
  ['Same high twice', [[30, 82, 22, 74], [72, 82, 40, 46]], 'Buyers failed at the same price again. Watch for a fall.'],
  ['Same low twice', [[72, 80, 18, 26], [28, 62, 18, 56]], 'Sellers failed at the same price again. Watch for a rise.'],
];
export const Pairs = () => (
  <Grid columns={usePhone() ? 1 : { minWidth: 220, max: 3 }} gap={usePhone() ? 3 : 5}>
    {PAIRS.map(([n, ks, t]) => <SideBySide key={n} picture={<VStack maxWidth={190} width="100%"><Pair ks={ks} /></VStack>}><Heading level={2}>{n}</Heading><Text>{t}</Text></SideBySide>)}
  </Grid>
);

const STORY: [K, string, string][] = [
  [[30, 40, 14, 24], 'A weak start', 'Red candle. Sellers are ahead, but one candle proves nothing.'],
  [[24, 28, 8, 12], 'Sellers continue', 'Lower high and lower low. The fall is real for now.'],
  [[12, 24, 2, 20], 'Rejected at the low', 'A long lower wick. Sellers tried again and buyers fought back.'],
  [[20, 38, 18, 36], 'Buyers confirm', 'It closes above the last two candles. Now the wick means something.'],
  [[36, 56, 34, 54], 'Growing body', 'Bigger than the one before, with small wicks. Momentum is building.'],
  [[54, 60, 46, 50], 'A small rest', 'A small red candle that holds most of the rise. Sellers are weak.'],
  [[50, 74, 49, 72], 'The rise goes on', 'It passes the high of the resting candle. This is where many traders enter.'],
  [[72, 84, 68, 78], 'Slowing down', 'Still green, but a smaller body and a longer upper wick.'],
  [[78, 95, 72, 76], 'Rejected at the high', 'A long upper wick. Buyers are getting tired, so protect your profit.'],
  [[76, 78, 54, 58], 'Sellers confirm', 'It closes below the last three candles. The move up is over for now.'],
];
export function Story() {
  const [i, setI] = useState(0);
  const [, h, t] = STORY[i];
  return (
    <VStack gap={4} maxWidth={760}>
      <Pic label={`Candle ${i + 1} of ${STORY.length}`} w={640} h={270}>
        <rect x={12 + i * 62} y="0" width="54" height="262" rx="8" style={{ fill: C.soft }} /><Candles ks={STORY.slice(0, i + 1).map(s => s[0])} x0={39} gap={62} w={32} top={8} h={245} />
      </Pic>
      <VStack gap={1} minHeight={80} aria-live="polite"><Heading level={2}>{i + 1}. {h}</Heading><Text type="large" weight="normal">{t}</Text></VStack>
      <HStack gap={2}><Button label="Previous candle" isDisabled={!i} onClick={() => setI(i - 1)} /><Button label="Next candle" isDisabled={i === STORY.length - 1} onClick={() => setI(i + 1)} /></HStack>
    </VStack>
  );
}

const DAYS = sample as unknown as Bar[];
const pickDay = () => 16 + Math.floor(Math.random() * (DAYS.length - 17));
export function GuessNext() {
  const [at, setAt] = useState(pickDay), [guess, setGuess] = useState<number | null>(null), [score, setScore] = useState([0, 0]);
  const part = DAYS.slice(at - 15, at + 1), lo = Math.min(...part.map(b => b[3])), hi = Math.max(...part.map(b => b[2])), z = (v: number) => ((v - lo) / (hi - lo)) * 100;
  const ks = part.map(b => [z(b[1]), z(b[2]), z(b[3]), z(b[4])] as K), up = part[15][4] >= part[14][4] ? 1 : 0;
  const choose = (g: number) => { setGuess(g); setScore([score[0] + (g === up ? 1 : 0), score[1] + 1]); };
  return (
    <VStack gap={4} maxWidth={760}>
      <Pic label="Fifteen real daily candles with the next one hidden" w={640} h={260}>
        <Candles ks={guess === null ? ks.slice(0, 15) : ks} x0={24} gap={39} w={22} top={8} h={240} />
        {guess === null && <><rect x="592" y="8" width="38" height="240" rx="6" style={{ fill: C.soft }} /><T x={611} y={136} a="middle" s={24} b>?</T></>}
      </Pic>
      <HStack gap={2} vAlign="center" wrap="wrap">
        {guess === null ? <><Button variant="primary" label="It closes higher" onClick={() => choose(1)} /><Button variant="primary" label="It closes lower" onClick={() => choose(0)} /></>
          : <Button variant="primary" label="Try another" onClick={() => { setGuess(null); setAt(pickDay()); }} />}
        <Text weight="semibold" aria-live="polite">{guess === null ? '' : guess === up ? 'Correct.' : 'Not this time.'}</Text>
      </HStack>
      <Text color="secondary" hasTabularNumbers>Score: {score[0]} of {score[1]}. Real Reliance daily candles. Play 20 rounds: most people end up near half, which is why a stop loss matters more than a good guess.</Text>
    </VStack>
  );
}
