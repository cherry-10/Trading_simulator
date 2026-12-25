import { useState } from 'react';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Grid } from '@astryxdesign/core/Grid';
import { Text } from '@astryxdesign/core/Text';
import { Heading } from '@astryxdesign/core/Heading';
import { Slider } from '@astryxdesign/core/Slider';
import { Button } from '@astryxdesign/core/Button';
import { Table } from '@astryxdesign/core/Table';
import { ClickableCard } from '@astryxdesign/core/ClickableCard';
import { ProgressBar } from '@astryxdesign/core/ProgressBar';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { PriceChart } from '../components/PriceChart';
import { CHART_TYPES, type Bar, type ChartType } from '../lib/chartTypes';
import { charges, settle } from '../lib/engine.js';
import { useSession } from '../lib/session';
import { rs, signed, upDown } from '../lib/format';
import sample from '../lib/sample.json';
import { Pic, T, L, Dot, C, Candles, type K } from './draw';

const bars = sample as unknown as Bar[];
const Big = ({ label, value, tone }: { label: string; value: string; tone?: number }) => (
  <VStack>
    <Text type="supporting" color="secondary">{label}</Text>
    <Text type="large" weight="semibold" color="inherit" hasTabularNumbers><span style={{ color: upDown(tone ?? 0) }}>{value}</span></Text>
  </VStack>
);
const Tabs = ({ label, value, set, items }: { label: string; value: string; set: (v: any) => void; items: [string, string][] }) => (
  <SegmentedControl label={label} value={value} onChange={set} layout="fill">{items.map(([v, l]) => <SegmentedControlItem key={v} value={v} label={l} />)}</SegmentedControl>
);

/** One chart type on real prices, with a switch back to normal candles. */
export function TypeDemo({ type, show = 45, indicators }: { type: ChartType; show?: number; indicators?: string[] }) {
  const [v, setV] = useState<string>(type);
  const name = CHART_TYPES.find(t => t.value === type)!.label;
  return (
    <VStack gap={3}>
      {type !== 'candles' && <Tabs label="Compare" value={v} set={setV} items={[[type, name], ['candles', 'Normal candles']]} />}
      <PriceChart bars={bars} type={v as ChartType} daily show={show} height={300} indicators={indicators} label={`${name} chart of Reliance daily prices`} />
      <Text type="supporting" color="secondary">Real Reliance prices, one point per day.</Text>
    </VStack>
  );
}

export function Gallery() {
  const to: Record<string, string> = { hollow: 'candles', step: 'step-area', area: 'step-area', volume: 'volume-candles', markers: 'line-markers', heikin: 'heikin-ashi', linebreak: 'line-break' };
  return (
    <Grid columns={{ minWidth: 190 }} gap={3}>
      {CHART_TYPES.map(t => (
        <ClickableCard key={t.value} label={`${t.label} lesson`} href={`/learn/${to[t.value] ?? t.value}`} padding={3}>
          <VStack gap={2}>
            <PriceChart bars={bars} type={t.value} daily isStatic hasVolume={false} show={t.value === 'linebreak' ? 22 : 24} height={110} label={`${t.label} example`} />
            <Text weight="semibold">{t.label}</Text>
          </VStack>
        </ClickableCard>
      ))}
    </Grid>
  );
}

export function SellDemo() {
  const [exit, setExit] = useState(264);
  const r = settle({ side: 'buy', qty: 7, entry: 260 }, exit), y = (v: number) => 230 - ((v - 250) / 20) * 190;
  return (
    <VStack gap={4}>
      <Pic label={`Bought at 260, sold at ${exit}`} h={260}>
        <rect x="70" width="300" y={Math.min(y(260), y(exit))} height={Math.abs(y(260) - y(exit))} style={{ fill: r.net >= 0 ? C.up : C.down, opacity: 0.18 }} />
        <L d={`M20 ${y(260)}H460`} dash />
        <L d={`M20 ${y(257)}L70 ${y(260)}L130 ${y((260 + exit) / 2 + 2)}L200 ${y((260 + exit) / 2 - 2.5)}L280 ${y((260 + 2 * exit) / 3 + 1.5)}L370 ${y(exit)}`} c={C.accent} w={3} />
        <Dot x={70} y={y(260)} /><Dot x={370} y={y(exit)} />
        <T x={80} y={y(260) + (exit >= 260 ? 24 : -12)} b>Buy ₹260</T><T x={384} y={y(exit) + 5} b>Sell ₹{exit}</T>
      </Pic>
      <Slider valueDisplay="text" label="Drag your selling price" min={252} max={268} step={0.5} value={exit} onChange={(v: any) => setExit(v)} formatValue={(v: number) => rs(v)} />
      <Grid columns={3} gap={3}>
        <Big label="7 shares move by" value={signed(r.gross)} tone={r.gross} /><Big label="Charges" value={rs(r.fees)} /><Big label="You keep" value={signed(r.net)} tone={r.net} />
      </Grid>
    </VStack>
  );
}

export function OrderTypes() {
  const [t, setT] = useState('market');
  const path = 'M20 90L70 120L120 80L180 130L240 190L300 150L360 210L460 240';
  const info: Record<string, [string, number, number, number, string]> = {
    market: ['Buys at once, at whatever price sellers offer.', 70, 120, 120, 'Order fills here'],
    limit: ['Waits, and buys only at your price or lower.', 240, 190, 190, 'Your limit price'],
    stop: ['Sleeps until the price hits your level, then sells to stop a bigger loss.', 360, 210, 210, 'Your stop price'],
  };
  const [text, x, y, line, label] = info[t];
  return (
    <VStack gap={4}>
      <Tabs label="Order type" value={t} set={setT} items={[['market', 'Market'], ['limit', 'Limit'], ['stop', 'Stop loss']]} />
      <Pic label={text} h={270}>
        {t !== 'market' && <L d={`M20 ${line}H460`} c={t === 'stop' ? C.down : C.up} dash />}
        <L d={path} c={C.accent} w={3} /><Dot x={x} y={y} c={t === 'stop' ? C.down : C.up} />
        <T x={t === 'market' ? x : t === 'stop' ? 340 : x - 20} y={t === 'market' ? y + 30 : y + 28} a={t === 'market' ? 'middle' : 'end'} b>{label}</T>
      </Pic>
      <Text>{text}</Text>
    </VStack>
  );
}

export const PATTERNS: { id: string; name: string; ks: K[]; means: string; act: string }[] = [
  { id: 'hammer', name: 'Hammer', ks: [[80, 84, 62, 66], [66, 70, 46, 50], [48, 56, 12, 54]], means: 'After a fall, sellers pushed down but buyers brought the price back.', act: 'Wait for the next candle to close above it.' },
  { id: 'bull', name: 'Bullish engulfing', ks: [[80, 84, 58, 62], [60, 64, 42, 46], [42, 80, 38, 74]], means: 'A big green candle covers the whole red body before it.', act: 'Buyers took over. Check that volume is high.' },
  { id: 'morning', name: 'Morning star', ks: [[86, 90, 46, 50], [42, 48, 34, 40], [46, 80, 44, 76]], means: 'A long red candle, a small pause, then a strong green candle.', act: 'The fall may be over if green closes past the middle of red.' },
  { id: 'star', name: 'Shooting star', ks: [[20, 38, 16, 34], [34, 54, 30, 50], [52, 92, 44, 46]], means: 'After a rise, buyers pushed up but lost control.', act: 'Wait for the next candle to close below it.' },
  { id: 'bear', name: 'Bearish engulfing', ks: [[22, 44, 18, 40], [40, 58, 36, 54], [58, 62, 22, 28]], means: 'A big red candle covers the whole green body before it.', act: 'Sellers took over. Avoid new buys here.' },
  { id: 'evening', name: 'Evening star', ks: [[14, 54, 10, 50], [58, 66, 52, 60], [54, 56, 20, 24]], means: 'A long green candle, a small pause, then a strong red candle.', act: 'The rise may be over if red closes past the middle of green.' },
  { id: 'doji', name: 'Doji', ks: [[25, 50, 20, 46], [46, 72, 42, 66], [66, 88, 44, 67]], means: 'Open and close are nearly equal, so nobody won.', act: 'Wait. It is not a signal by itself.' },
  { id: 'strong', name: 'Strong candle', ks: [[30, 40, 24, 36], [36, 44, 30, 40], [40, 92, 39, 90]], means: 'A long body with tiny wicks. One side is in full control.', act: "Don't chase it. Your stop loss would be far away." },
  { id: 'inside', name: 'Inside candle', ks: [[30, 50, 26, 46], [44, 88, 36, 80], [66, 74, 54, 60]], means: 'The whole candle fits inside the one before. The market is resting.', act: 'Watch which side it breaks out of.' },
  { id: 'piercing', name: 'Piercing line', ks: [[90, 94, 66, 70], [70, 74, 34, 38], [30, 64, 26, 60]], means: 'It opens below the red candle but closes above its middle.', act: 'Stronger near a support level.' },
  { id: 'soldiers', name: 'Three white soldiers', ks: [[14, 38, 10, 34], [28, 62, 26, 58], [50, 88, 48, 84]], means: 'Three solid green candles, each closing higher than the last.', act: 'Good strength, but wait for a dip instead of chasing.' },
  { id: 'inverted', name: 'Inverted hammer', ks: [[86, 90, 62, 66], [66, 70, 38, 42], [30, 74, 27, 38]], means: 'After a fall, buyers tried to push up and nearly held on.', act: 'Weak alone. The next candle must close higher.' },
  { id: 'cloud', name: 'Dark cloud cover', ks: [[10, 34, 6, 30], [30, 66, 26, 62], [70, 74, 36, 40]], means: 'It opens above the green candle but closes below its middle.', act: 'Stronger near a resistance level.' },
  { id: 'crows', name: 'Three black crows', ks: [[86, 90, 62, 66], [72, 74, 38, 42], [50, 52, 12, 16]], means: 'Three solid red candles, each closing lower than the last.', act: "Don't try to catch the bottom." },
  { id: 'hanging', name: 'Hanging man', ks: [[20, 44, 16, 40], [40, 66, 36, 62], [76, 80, 36, 70]], means: 'It looks like a hammer, but appears after a rise. Sellers are showing up.', act: 'Only matters if the next candle closes lower.' },
];
const PatternPic = ({ ks, name }: { ks: K[]; name: string }) => <Pic label={`${name} candles`} w={200} h={170}><Candles ks={ks} x0={50} gap={50} w={28} top={10} h={150} /></Pic>;
export const PatternSet = ({ ids }: { ids: string[] }) => (
  <Grid columns={{ minWidth: 220, max: 3 }} gap={6}>
    {PATTERNS.filter(p => ids.includes(p.id)).map(p => (
      <VStack key={p.id} gap={2}><PatternPic {...p} /><Heading level={2}>{p.name}</Heading><Text>{p.means}</Text><Text color="secondary">{p.act}</Text></VStack>
    ))}
  </Grid>
);

const newQuestion = (not?: string) => {
  const pool = PATTERNS.filter(p => p.id !== not), a = pool[Math.floor(Math.random() * pool.length)];
  const opts = [a, ...PATTERNS.filter(p => p !== a).sort(() => Math.random() - 0.5).slice(0, 3)].sort(() => Math.random() - 0.5);
  return { a, opts };
};
export function Quiz() {
  const [q, setQ] = useState(() => newQuestion());
  const [pick, setPick] = useState<string | null>(null);
  const [score, setScore] = useState([0, 0]);
  const right = pick === q.a.id;
  return (
    <VStack gap={4} maxWidth={560}>
      <VStack maxWidth={300} width="100%" style={{ marginInline: 'auto' }}><PatternPic ks={q.a.ks} name="Mystery" /></VStack>
      <Grid columns={2} gap={2}>
        {q.opts.map(o => (
          <Button key={o.id} width="100%" label={o.name} isDisabled={!!pick && o !== q.a && o.id !== pick} variant={pick && o === q.a ? 'primary' : 'secondary'}
            onClick={() => { if (pick) return; setPick(o.id); setScore([score[0] + (o === q.a ? 1 : 0), score[1] + 1]); }} />
        ))}
      </Grid>
      <VStack gap={2} minHeight={96} aria-live="polite">
        {pick && <><Text weight="semibold">{right ? 'Correct.' : `Not quite. This is a ${q.a.name.toLowerCase()}.`}</Text><Text>{q.a.means}</Text></>}
      </VStack>
      <HStack hAlign="between" vAlign="center">
        <Text color="secondary" hasTabularNumbers>Score: {score[0]} of {score[1]}</Text>
        <Button label="Next question" isDisabled={!pick} onClick={() => { setQ(newQuestion(q.a.id)); setPick(null); }} />
      </HStack>
    </VStack>
  );
}

const STEPS = [100, 300, 500, 1000, 2000, 5000, 10000, 25000, 50000, 100000];
export function Afford() {
  const s = useSession();
  const [i, setI] = useState(4);
  const money = STEPS[i], show = ['NIFTYBEES.NS', 'ITC.NS', 'SBIN.NS', 'RELIANCE.NS', 'TCS.NS', 'MARUTI.NS'].filter(k => s.quotes[k]);
  const rows = show.map(k => ({ id: k, name: k.replace('.NS', ''), price: rs(s.quotes[k][0], 0), n: Math.floor(money / s.quotes[k][0]) }));
  return (
    <VStack gap={4}>
      <Big label="Your money" value={rs(money, 0)} />
      <Slider valueDisplay="text" label="Change the amount" min={0} max={STEPS.length - 1} step={1} value={i} onChange={(v: any) => setI(v)} formatValue={(v: number) => rs(STEPS[v], 0)} />
      {rows.length ? <Table data={rows} idKey="id" density="compact" columns={[
        { key: 'name', header: 'Share' }, { key: 'price', header: 'Price', align: 'end' },
        { key: 'n', header: 'You can buy', align: 'end', renderCell: (r: any) => <Text weight="semibold" color={r.n ? 'primary' : 'disabled'}>{r.n || 'None'}</Text> },
      ] as any} /> : <Text color="secondary">Prices are loading.</Text>}
    </VStack>
  );
}

const PLAN: Record<string, { parts: [string, number, string][]; note: string }> = {
  '2000': { parts: [['Index fund or ETF', 75, C.accent], ['Learning trades', 25, C.orange]], note: 'About 5 units of NIFTYBEES, and one or two cheap shares to learn with.' },
  '10000': { parts: [['Index fund or ETF', 85, C.accent], ['Learning trades', 15, C.orange]], note: 'Put it in over 4 or 5 months instead of all on one day.' },
  '100000': { parts: [['Index funds', 70, C.accent], ['A few strong shares', 20, C.purple], ['Trading', 10, C.orange]], note: 'Keep any single share under about 5% of the total.' },
  '1000000': { parts: [['Index funds', 60, C.accent], ['Fixed deposits, bonds', 25, C.up], ['Shares', 10, C.purple], ['Trading', 5, C.orange]], note: 'At this size, pay a SEBI-registered adviser for a plan that fits you.' },
};
export function Bigger() {
  const [k, setK] = useState('10000');
  const { parts, note } = PLAN[k]; let x = 0;
  return (
    <VStack gap={5}>
      <Tabs label="Amount" value={k} set={setK} items={[['2000', '₹2,000'], ['10000', '₹10,000'], ['100000', '₹1 lakh'], ['1000000', '₹10 lakh']]} />
      <Pic label={parts.map(p => `${p[0]} ${p[1]}%`).join(', ')} h={60 + parts.length * 36}>
        {parts.map(([n, p, c], i) => { const at = x; x += p * 4.8; return (
          <g key={n}><rect x={at} y="0" width={p * 4.8 - 3} height="38" rx="4" style={{ fill: c }} />
            <rect x="0" y={62 + i * 36} width="14" height="14" rx="3" style={{ fill: c }} /><T x={24} y={75 + i * 36}>{n}</T><T x={478} y={75 + i * 36} a="end" b>{rs((+k * p) / 100, 0)}</T></g>); })}
      </Pic>
      <Text>{note}</Text>
      <Text type="supporting" color="secondary">Examples to show how risk shrinks as money grows. They are not personal advice.</Text>
    </VStack>
  );
}

export function Sip() {
  const [m, setM] = useState(500), [y, setY] = useState(10), [r, setR] = useState(10);
  const fv = (years: number) => { const i = r / 1200, n = years * 12; return i ? m * (((1 + i) ** n - 1) / i) * (1 + i) : m * n; };
  const end = fv(y), put = m * y * 12, pts = Array.from({ length: 31 }, (_, i) => (i / 30) * y);
  const X = (v: number) => (v / y) * 470 + 5, Y = (v: number) => 180 - (v / Math.max(end, put)) * 165;
  return (
    <VStack gap={4}>
      <Pic label={`Savings grow to ${rs(end, 0)}`} h={190}>
        <path d={`M5 180${pts.map(p => `L${X(p)} ${Y(fv(p))}`).join('')}V180Z`} style={{ fill: C.soft }} />
        <L d={`M${pts.map(p => `${X(p)} ${Y(fv(p))}`).join('L')}`} c={C.accent} w={3} /><L d={`M5 180L475 ${Y(put)}`} c={C.mute} dash />
      </Pic>
      <Grid columns={2} gap={3}><Big label="You put in (dashed)" value={rs(put, 0)} /><Big label="It could become" value={rs(end, 0)} /></Grid>
      <Slider valueDisplay="text" label="Each month" min={100} max={10000} step={100} value={m} onChange={(v: any) => setM(v)} formatValue={(v: number) => rs(v, 0)} />
      <Slider valueDisplay="text" label="Years" min={1} max={30} value={y} onChange={(v: any) => setY(v)} />
      <Slider valueDisplay="text" label="Yearly return you assume" min={-4} max={14} value={r} onChange={(v: any) => setR(v)} formatValue={(v: number) => `${v}%`} />
    </VStack>
  );
}

export function SizeCalc() {
  const [cash, setCash] = useState(2000), [gap, setGap] = useState(2);
  const risk = cash * 0.01, n = Math.floor(risk / gap);
  return (
    <VStack gap={5}>
      <Pic label={`Risk ${rs(risk)} divided by a stop ${gap} away gives ${n} shares`} h={130}>
        {[[rs(risk, 0), '1% of your money'], [rs(gap), 'Stop loss distance'], [String(n), 'Shares to buy']].map(([v, l], i) => (
          <g key={l}><rect x={i * 170} y="10" width="140" height="70" rx="8" style={{ fill: i === 2 ? C.accent : C.soft }} />
            <T x={i * 170 + 70} y={53} a="middle" s={24} b c={i === 2 ? C.on : C.ink}>{v}</T><T x={i * 170 + 70} y={104} a="middle" s={14} c={C.mute}>{l}</T>
            {i < 2 && <T x={i * 170 + 155} y={52} a="middle" s={22}>{i ? '=' : '÷'}</T>}</g>))}
      </Pic>
      <Slider valueDisplay="text" label="Your trading money" min={1000} max={100000} step={1000} value={cash} onChange={(v: any) => setCash(v)} formatValue={(v: number) => rs(v, 0)} />
      <Slider valueDisplay="text" label="Stop loss distance from entry" min={0.5} max={20} step={0.5} value={gap} onChange={(v: any) => setGap(v)} formatValue={(v: number) => rs(v)} />
    </VStack>
  );
}

export function Reward() {
  const [win, setWin] = useState(4), [mult, setMult] = useState(2);
  const net = win * 20 * mult - (10 - win) * 20;
  return (
    <VStack gap={5}>
      <Pic label={`${win} wins and ${10 - win} losses in 10 trades`} h={190}>
        <L d="M0 95H480" />
        {Array.from({ length: 10 }, (_, i) => { const w = [0, 3, 6, 9, 1, 4, 7, 2, 5, 8].indexOf(i) < win, h = w ? 28 * mult : 28; return <rect key={i} x={i * 48 + 8} y={w ? 95 - h : 95} width="32" height={h} rx="3" style={{ fill: w ? C.up : C.down }} />; })}
      </Pic>
      <Big label="Result of 10 trades, risking ₹20 each, before charges" value={signed(net, 0)} tone={net} />
      <Slider valueDisplay="text" label="Winning trades out of 10" min={0} max={10} value={win} onChange={(v: any) => setWin(v)} formatValue={String} />
      <Slider valueDisplay="text" label="Win size compared with loss size" min={0.5} max={3} step={0.5} value={mult} onChange={(v: any) => setMult(v)} formatValue={(v: number) => `${v}x`} />
    </VStack>
  );
}

export function Costs() {
  const [v, setV] = useState(2000);
  const base = charges(v, v) - 2 * Math.min(20, v * 0.0003) * 1.18;
  const rows: [string, number][] = [['0.03% brokerage', charges(v, v)], ['₹5 minimum per order', base + 11.8], ['Flat ₹20 per order', base + 47.2]];
  return (
    <VStack gap={4}>
      <Slider valueDisplay="text" label="Size of your trade" min={1000} max={50000} step={1000} value={v} onChange={(x: any) => setV(x)} formatValue={(x: number) => rs(x, 0)} />
      {rows.map(([n, c]) => (
        <VStack key={n} gap={1}>
          <HStack hAlign="between"><Text weight="semibold">{n}</Text><Text hasTabularNumbers>{rs(c)}</Text></HStack>
          <ProgressBar label={n} isLabelHidden value={Math.min(100, (c / v) * 100 / 2.5 * 100)} variant={c / v > 0.005 ? 'error' : 'accent'} />
          <Text type="supporting" color="secondary">Price must move {((c / v) * 100).toFixed(2)}% before you earn anything</Text>
        </VStack>
      ))}
    </VStack>
  );
}
