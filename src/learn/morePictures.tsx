import { useState } from 'react';
import { VStack } from '@astryxdesign/core/VStack';
import { Text } from '@astryxdesign/core/Text';
import { Slider } from '@astryxdesign/core/Slider';
import { rs } from '../lib/format';
import { Pic, T, L, Box, Dot, Candles, Candle, C, type K } from './draw';

/* Candle by candle */
export const Gap = () => (
  <Pic label="Yesterday's last candle and a higher first candle today">
    <Candles ks={[[20, 34, 16, 30], [30, 42, 26, 38], [38, 46, 32, 42]]} x0={60} gap={52} w={30} /><L d="M210 20V270" dash />
    <Candles ks={[[66, 82, 60, 78], [78, 86, 70, 74], [74, 78, 56, 60]]} x0={270} gap={52} w={30} />
    <rect x="180" y="102" width="74" height="57" style={{ fill: C.orange, opacity: 0.25 }} /><T x={217} y={136} a="middle" b>Gap</T><T x={110} y={300} a="middle">Yesterday</T><T x={322} y={300} a="middle">Today</T>
  </Pic>
);
export const Momentum = () => (
  <Pic label="Bodies grow while a move is strong and shrink as it tires">
    <Candles ks={[[8, 18, 5, 15], [15, 31, 13, 28], [28, 52, 26, 49], [49, 68, 46, 63], [63, 78, 59, 70], [70, 86, 65, 73]]} x0={46} gap={76} w={36} />
    <T x={110} y={74} a="middle" b>Bodies grow</T><T x={110} y={95} a="middle" s={14} c={C.mute}>Move is strong</T><T x={420} y={216} a="middle" b>Bodies shrink</T><T x={420} y={237} a="middle" s={14} c={C.mute}>Move is tired</T>
  </Pic>
);
export const VolumeProof = () => (
  <Pic label="The same candle with high volume and with low volume" h={330}>
    {([['High volume', [22, 26, 24, 80], C.accent], ['Low volume', [40, 36, 38, 10], C.mute]] as const).map(([n, v, c], j) => (
      <g key={n} transform={`translate(${j * 245} 0)`}><Candles ks={[[20, 30, 14, 26], [26, 34, 20, 30], [30, 38, 24, 32], [32, 82, 30, 78]]} x0={34} gap={50} w={28} top={10} h={190} />
        {v.map((x, i) => <rect key={i} x={20 + i * 50} y={290 - x} width="28" height={x} rx="2" style={{ fill: c }} />)}<T x={108} y={318} a="middle" b>{n}</T></g>))}
  </Pic>
);

/* Trader's rules */
const Row = ({ y, n, t, c = C.accent }: { y: number; n: string; t: string; c?: string }) => <g><Dot x={34} y={y} n={n} c={c} /><T x={62} y={y + 5}>{t}</T></g>;
export const Buckets = () => (
  <Pic label="Money for living, safety and learning kept apart">
    {([['Living', 'Rent, food, fees', 210, C.up], ['Safety', '6 months of costs', 150, C.accent], ['Trading', 'Only what you can lose', 46, C.orange]] as const).map(([n, t, h, c], i) => (
      <g key={n}><Box x={18 + i * 156} y={20} w={132} h={226} /><rect x={22 + i * 156} y={242 - h} width="124" height={h} rx="5" style={{ fill: c }} /><T x={84 + i * 156} y={274} a="middle" b>{n}</T><T x={84 + i * 156} y={296} a="middle" s={13} c={C.mute}>{t}</T></g>))}
  </Pic>
);
export const Moods = () => (
  <Pic label="Emotions a trader feels as the price rises and falls">
    <L d="M20 190L80 158L170 70L240 158L310 240L410 181L460 150" c={C.accent} w={3.5} />
    {([[80, 158, 'Hope', 'end', -8, -14], [170, 70, 'Greed', 'middle', 0, -18], [240, 158, 'Denial', 'start', 14, 0], [310, 240, 'Panic', 'middle', 0, 32], [410, 181, 'Regret', 'end', -4, -16]] as const).map(([x, y, n, a, dx, dy]) => <g key={n}><Dot x={x} y={y} c={C.orange} /><T x={x + dx} y={y + dy} a={a} b>{n}</T></g>)}
  </Pic>
);
export const Plan = () => (
  <Pic label="A plan written before the market opens">
    <Box x={14} y={10} w={452} h={300} /><T x={34} y={46} s={18} b>Before 9:15 am, write down</T>
    <Row y={86} n="1" t="Which share, and is it rising or falling?" /><Row y={132} n="2" t="At what price will I enter?" /><Row y={178} n="3" t="Where is my stop loss?" /><Row y={224} n="4" t="Where is my target?" /><Row y={270} n="5" t="After how much loss will I stop today?" c={C.down} />
  </Pic>
);
export const Wait = () => (
  <Pic label="A month calendar with only a few trading days marked">
    {Array.from({ length: 20 }, (_, i) => { const on = [1, 6, 7, 13, 18].includes(i); return <g key={i}><Box x={30 + (i % 5) * 86} y={16 + Math.floor(i / 5) * 62} w={76} h={52} f={on ? C.accent : C.soft} s={on ? C.accent : C.soft} /><T x={68 + (i % 5) * 86} y={48 + Math.floor(i / 5) * 62} a="middle" s={14} b={on} c={on ? C.on : C.mute}>{on ? 'Trade' : 'Watch'}</T></g>; })}
    <T x={240} y={292} a="middle" b>Watching is also work</T>
  </Pic>
);
export const Ranges = () => (
  <Pic label="Price breaking out above the previous range">
    <rect x="20" y="130" width="230" height="110" style={{ fill: C.orange, opacity: 0.18 }} /><L d="M20 130H460" c={C.up} dash /><L d="M20 240H460" c={C.down} dash />
    <L d="M24 190L60 140L100 230L145 145L190 225L235 150L275 165L310 110L345 125L390 70L420 84L455 44" c={C.accent} w={3} /><Dot x={299} y={127} c={C.up} />
    <T x={24} y={118}>Previous high</T><T x={24} y={264}>Previous low</T><T x={322} y={160} b>Breaks out here</T>
  </Pic>
);
export const Pyramid = () => (
  <Pic label="Adding smaller amounts to a winner is safer than adding bigger amounts to a loser">
    {([['Safer', [4, 3, 2], C.up, 0], ['Dangerous', [2, 4, 7], C.down, 1]] as const).map(([n, q, c, j]) => (
      <g key={n} transform={`translate(${j * 244} 0)`}><T x={110} y={28} a="middle" s={18} b>{n}</T>
        {q.map((v, i) => <g key={i}><rect x={110 - v * 14} y={j ? 60 + i * 66 : 192 - i * 66} width={v * 28} height="46" rx="5" style={{ fill: c }} /><T x={110} y={(j ? 60 : 192) + (j ? i : -i) * 66 + 29} a="middle" b c="var(--color-background-card)">{v}</T></g>)}
        <T x={110} y={272} a="middle" s={14}>{j ? 'More as the price falls' : 'Less as the price rises'}</T></g>))}
  </Pic>
);
export function LongRun() {
  const [loss, setLoss] = useState(1);
  const seq = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0]; let e = 0; const pts = [0, ...seq.map(w => (e += w ? 50 : -20 * loss))];
  const y = (v: number) => 130 - v * 0.52;
  return (
    <VStack gap={4}>
      <Pic label={`Three wins and seven losses end at ${e} rupees`} h={270}>
        <L d="M20 130H460" dash /><L d={`M${pts.map((v, i) => `${20 + i * 40} ${y(v)}`).join('L')}`} c={e >= 0 ? C.up : C.down} w={3.5} />
        {pts.slice(1).map((v, i) => <Dot key={i} x={60 + i * 40} y={y(v)} c={seq[i] ? C.up : C.down} />)}<T x={452} y={y(e) + (e >= 0 ? -14 : 26)} a="end" b>{(e > 0 ? '+' : '') + rs(e, 0)}</T>
      </Pic>
      <Slider valueDisplay="text" label="Size of each loss" min={0.5} max={2} step={0.5} value={loss} onChange={(v: any) => setLoss(v)} formatValue={(v: number) => rs(v * 20, 0)} />
      <Text>Only 3 wins of ₹50 in 10 trades, before charges. The size of the losses decides the result.</Text>
    </VStack>
  );
}
export const Liquid = () => (
  <Pic label="Buy and sell prices are close in a busy share and far apart in a quiet one">
    {([['Busy share', '₹100.00', '₹100.05', 26], ['Quiet share', '₹99.00', '₹101.50', 116]] as const).map(([n, b, s, g], i) => (
      <g key={n} transform={`translate(0 ${i * 150})`}><T x={20} y={30} b>{n}</T><rect x={190 - g / 2} y="50" width="0" height="0" /><rect x="20" y="50" width={220 - g / 2} height="44" rx="5" style={{ fill: C.up }} /><rect x={240 + g / 2} y="50" width={220 - g / 2} height="44" rx="5" style={{ fill: C.down }} />
        <T x={32} y={78} b c="var(--color-background-card)">Buyers {b}</T><T x={450} y={78} a="end" b c="var(--color-background-card)">Sellers {s}</T><T x={240} y={118} a="middle" s={14}>{i ? 'You lose ₹2.50 at once' : 'You lose 5 paise at once'}</T></g>))}
  </Pic>
);
export const Leaders = () => (
  <Pic label="One bank share rising faster than others and one lagging">
    <L d="M20 200L100 175L180 185L270 130L350 110L440 40" c={C.up} w={3.5} /><L d="M20 200L100 190L180 195L270 165L350 160L440 130" c={C.mute} w={3} /><L d="M20 200L100 205L180 222L270 215L350 235L440 250" c={C.down} w={3.5} />
    <T x={440} y={26} a="end" b>Strongest</T><T x={440} y={188} a="end">Group average</T><T x={440} y={278} a="end" b>Weakest</T>
  </Pic>
);

/* Companies and news */
export const Checks = () => (
  <Pic label="Five checks before buying a company">
    <Box x={14} y={10} w={452} h={300} /><T x={34} y={46} s={18} b>Is this a healthy company?</T>
    <Row y={86} n="1" t="Do sales grow most years?" c={C.up} /><Row y={132} n="2" t="Does profit grow too?" c={C.up} /><Row y={178} n="3" t="Is debt small next to its own money?" c={C.up} /><Row y={224} n="4" t="Does real cash come in?" c={C.up} /><Row y={270} n="5" t="Do the owners keep their shares?" c={C.up} />
  </Pic>
);
export function PE() {
  const [p, setP] = useState(500), [e, setE] = useState(25);
  const pe = p / e;
  return (
    <VStack gap={4}>
      <Pic label={`A price of ${p} and yearly profit of ${e} give a P/E of ${pe.toFixed(1)}`} h={150}>
        {[[rs(p, 0), 'Share price'], [rs(e, 0), 'Profit per share'], [pe.toFixed(1), 'P/E ratio']].map(([v, l], i) => (
          <g key={l}><rect x={i * 170} y="10" width="140" height="70" rx="8" style={{ fill: i === 2 ? C.accent : C.soft }} /><T x={i * 170 + 70} y={53} a="middle" s={24} b c={i === 2 ? C.on : C.ink}>{v}</T><T x={i * 170 + 70} y={104} a="middle" s={14} c={C.mute}>{l}</T>{i < 2 && <T x={i * 170 + 155} y={52} a="middle" s={22}>{i ? '=' : '÷'}</T>}</g>))}
      </Pic>
      <Slider valueDisplay="text" label="Share price" min={100} max={2000} step={50} value={p} onChange={(v: any) => setP(v)} formatValue={(v: number) => rs(v, 0)} />
      <Slider valueDisplay="text" label="Profit per share in a year" min={5} max={100} step={5} value={e} onChange={(v: any) => setE(v)} formatValue={(v: number) => rs(v, 0)} />
      <Text>You pay {rs(pe, 1)} for each ₹1 of yearly profit.</Text>
    </VStack>
  );
}
const calm: K[] = [[40, 48, 36, 44], [44, 50, 40, 42], [42, 48, 38, 46], [46, 50, 40, 44]];
export const News = () => (
  <Pic label="Small candles, then a large candle when news arrives">
    <Candles ks={calm} x0={40} gap={48} w={26} /><Candle x={250} k={[44, 90, 10, 22]} w={30} /><Candles ks={[[22, 40, 16, 34], [34, 40, 24, 28], [28, 36, 22, 32]]} x0={310} gap={48} w={26} />
    <L d="M222 20V272" c={C.orange} dash /><T x={212} y={36} a="end" b>News arrives</T><T x={124} y={296} a="middle">Calm</T><T x={250} y={296} a="middle">Both ways</T><T x={360} y={296} a="middle">Settles</T>
  </Pic>
);
export const Taxes = () => (
  <Pic label="Tax by how long you hold the share">
    {([['Same day', 'Your income slab rate', 'Counts as business income', C.orange], ['Up to 12 months', '20% of the gain', 'Short-term gain', C.accent], ['Over 12 months', '12.5% of the gain', 'Only on gains above ₹1.25 lakh a year', C.up]] as const).map(([h, r, s, c], i) => (
      <g key={h}><rect x="14" y={12 + i * 102} width="8" height="86" rx="4" style={{ fill: c }} /><T x={38} y={38 + i * 102} c={C.mute}>{h}</T><T x={38} y={64 + i * 102} s={20} b>{r}</T><T x={38} y={88 + i * 102} s={14}>{s}</T></g>))}
  </Pic>
);
