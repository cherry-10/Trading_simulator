import { useState } from 'react';
import { VStack } from '@astryxdesign/core/VStack';
import { Grid } from '@astryxdesign/core/Grid';
import { Text } from '@astryxdesign/core/Text';
import { Slider } from '@astryxdesign/core/Slider';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { rs, signed, upDown } from '../lib/format';
import { Pic, T, L, Box, Dot, C } from './draw';

const LOT = 65, STRIKE = 25300, PREMIUM = 120;
type Kind = 'buy-call' | 'buy-put' | 'sell-call' | 'sell-put';
const result = (k: Kind, at: number) => {
  const worth = k.endsWith('call') ? Math.max(0, at - STRIKE) : Math.max(0, STRIKE - at);
  return (k.startsWith('buy') ? worth - PREMIUM : PREMIUM - worth) * LOT;
};
export function Payoff({ kinds }: { kinds: Kind[] }) {
  const [k, setK] = useState(kinds[0]), [at, setAt] = useState(STRIKE + (kinds[0] === 'buy-call' ? 300 : -300));
  const r = result(k, at), x = (v: number) => 20 + ((v - 24700) / 1200) * 440, y = (v: number) => 130 - (v / 40000) * 115;
  const name = { 'buy-call': 'Buy call', 'buy-put': 'Buy put', 'sell-call': 'Sell call', 'sell-put': 'Sell put' };
  const pts = Array.from({ length: 49 }, (_, i) => 24700 + i * 25);
  return (
    <VStack gap={4}>
      {kinds.length > 1 && <SegmentedControl label="Trade" layout="fill" value={k} onChange={v => setK(v as Kind)}>{kinds.map(v => <SegmentedControlItem key={v} value={v} label={name[v]} />)}</SegmentedControl>}
      <Pic label={`${name[k]}: result ${rs(r, 0)} if Nifty ends at ${at}`} h={272}>
        <L d="M20 130H460" /><L d={`M${x(STRIKE)} 14V246`} dash /><T x={x(STRIKE)} y={262} a="middle" s={13} c={C.mute}>Strike 25,300</T>
        <T x={22} y={120} s={13} c={C.mute}>Profit</T><T x={22} y={176} s={13} c={C.mute}>Loss</T>
        <L d={`M${pts.map(v => `${x(v)} ${y(result(k, v))}`).join('L')}`} c={C.accent} w={3.5} /><Dot x={x(at)} y={y(r)} c={r >= 0 ? C.up : C.down} />
      </Pic>
      <Slider valueDisplay="text" label="Where Nifty ends on expiry day" min={24700} max={25900} step={25} value={at} onChange={(v: any) => setAt(v)} formatValue={(v: number) => v.toLocaleString('en-IN')} />
      <Grid columns={2} gap={3}>
        <VStack><Text type="supporting" color="secondary">{k.startsWith('buy') ? 'You pay' : 'You receive'}</Text><Text type="large" weight="semibold">{rs(PREMIUM * LOT, 0)}</Text></VStack>
        <VStack><Text type="supporting" color="secondary">Result, before charges</Text><Text type="large" weight="semibold" color="inherit"><span style={{ color: upDown(r) }}>{signed(r, 0)}</span></Text></VStack>
      </Grid>
    </VStack>
  );
}
export const CallPut = () => (
  <Pic label="A call gains when the price rises and a put gains when it falls">
    {([['Call (CE)', 'M30 200L80 170L110 182L190 90', C.up, 'Gains if price rises', 'Right to buy'], ['Put (PE)', 'M30 90L80 122L110 108L190 200', C.down, 'Gains if price falls', 'Right to sell']] as const).map(([n, d, c, t, u], i) => (
      <g key={n} transform={`translate(${i * 244} 0)`}><Box x={4} y={10} w={226} h={296} /><T x={117} y={46} a="middle" s={20} b>{n}</T><L d={d} c={c} w={4} /><T x={117} y={246} a="middle" b>{t}</T><T x={117} y={274} a="middle" c={C.mute}>{u}</T></g>))}
  </Pic>
);
export const InOut = () => (
  <Pic label="Enter with a buy and exit with a sell of the same option" h={338}>
    {([['Expect a fall', 'Buy put', 'Sell the same put', C.accent], ['Expect a rise', 'Buy call', 'Sell the same call', C.accent], ['Expert only', 'Sell put', 'Buy it back', C.down]] as const).map(([h, a, b, c], i) => (
      <g key={h}><T x={14} y={26 + i * 108} s={14} c={C.mute}>{h}</T><rect x="14" y={36 + i * 108} width="180" height="50" rx="8" style={{ fill: c }} /><T x={104} y={67 + i * 108} a="middle" b c={C.on}>{a}</T><L d={`M206 ${61 + i * 108}h58m-10 -8l10 8l-10 8`} c={C.line} w={3} /><Box x={276} y={36 + i * 108} w={190} h={50} /><T x={371} y={67 + i * 108} a="middle" b>{b}</T></g>))}
    <T x={104} y={328} a="middle" s={13} c={C.mute}>Enter</T><T x={371} y={328} a="middle" s={13} c={C.mute}>Exit</T>
  </Pic>
);
export const Decay = () => (
  <Pic label="The time value of an option falls faster as expiry gets closer">
    <path d="M30 60C200 80 360 130 440 260L30 260Z" style={{ fill: C.orange, opacity: 0.18 }} /><L d="M30 60C200 80 360 130 440 260" c={C.orange} w={4} /><L d="M30 20V260H460" />
    <T x={200} y={62} b>Value lost to time</T><T x={30} y={284} s={14}>Weeks left</T><T x={440} y={284} a="end" s={14}>Expiry day</T><T x={290} y={225} a="end">Price of Nifty unchanged</T>
  </Pic>
);
export function LotCost() {
  const [p, setP] = useState(120);
  const cost = p * LOT;
  return (
    <VStack gap={4}>
      <Pic label={`One lot costs ${rs(cost, 0)}`} h={170}>
        {[[rs(p, 0), 'Option price'], ['65', 'Units in 1 Nifty lot'], [rs(cost, 0), 'You need']].map(([v, l], i) => (
          <g key={l}><rect x={i * 170} y="10" width="140" height="70" rx="8" style={{ fill: i === 2 ? (cost > 2000 ? C.down : C.up) : C.soft }} /><T x={i * 170 + 70} y={53} a="middle" s={23} b c={i === 2 ? 'var(--color-background-card)' : C.ink}>{v}</T><T x={i * 170 + 70} y={104} a="middle" s={13} c={C.mute}>{l}</T>{i < 2 && <T x={i * 170 + 155} y={52} a="middle" s={22}>{i ? '=' : '×'}</T>}</g>))}
        <rect x="0" y="130" width="480" height="16" rx="8" style={{ fill: C.soft }} /><rect x="0" y="130" width={Math.min(480, (2000 / cost) * 480)} height="16" rx="8" style={{ fill: C.accent }} />
      </Pic>
      <Slider valueDisplay="text" label="Option price" min={5} max={300} step={5} value={p} onChange={(v: any) => setP(v)} formatValue={(v: number) => rs(v, 0)} />
      <Text>{cost > 2000 ? `₹2,000 covers ${Math.round((2000 / cost) * 100)}% of one lot.` : '₹2,000 is enough, but options this cheap usually end up worth nothing.'}</Text>
    </VStack>
  );
}

const MOVES = { up: ['Nifty rises 100 points', 1], flat: ['Nifty stays still', 0], down: ['Nifty falls 100 points', -1] } as const;
/** The two quick buttons in trading apps, and which one gains from each move. */
export function UpDown() {
  const [m, setM] = useState<keyof typeof MOVES>('up');
  const [text, dir] = MOVES[m], call = (dir * 50 - 10) * LOT, put = (-dir * 50 - 10) * LOT;
  const path = { up: 'M30 118L100 96L160 104L240 66L310 76L450 22', flat: 'M30 70L100 60L160 78L240 64L310 76L450 70', down: 'M30 22L100 44L160 36L240 74L310 64L450 118' }[m];
  return (
    <VStack gap={4}>
      <SegmentedControl label="What Nifty does" layout="fill" value={m} onChange={v => setM(v as keyof typeof MOVES)}>
        <SegmentedControlItem value="up" label="Goes up" /><SegmentedControlItem value="flat" label="Stays" /><SegmentedControlItem value="down" label="Goes down" />
      </SegmentedControl>
      <Pic label={`${text}. Buy Call result about ${rs(call, 0)}, Buy Put result about ${rs(put, 0)}`} h={290}>
        <L d={path} c={dir > 0 ? C.up : dir < 0 ? C.down : C.mute} w={4} />
        {([['Buy Call', 'Up', C.up, call, 'M0 8L8 -4L16 8Z'], ['Buy Put', 'Down', C.down, put, 'M0 -4L8 8L16 -4Z']] as const).map(([n, d, c, r, tri], i) => (
          <g key={n} transform={`translate(${14 + i * 236} 146)`}>
            <rect width="216" height="58" rx="10" style={{ fill: c }} /><T x={96} y={36} a="middle" s={19} b c="var(--color-background-card)">{n} {d}</T>
            <path d={tri} transform="translate(180 28)" style={{ fill: 'var(--color-background-card)' }} />
            <T x={108} y={98} a="middle" s={24} b c={r > 0 ? C.up : C.down}>{signed(r, 0)}</T><T x={108} y={126} a="middle" c={C.mute}>{r > 0 ? 'This one gains' : 'This one loses'}</T>
          </g>))}
      </Pic>
      <Text type="supporting" color="secondary">Rough example for 1 Nifty lot (65 units) within one day, before charges.</Text>
    </VStack>
  );
}
