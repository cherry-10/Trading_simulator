import { Pic, T, L, Box, Dot, Candles, Candle, C, type K } from './draw';

export const Share = () => (
  <Pic label="A company cut into ten equal parts, one of them yours">
    {Array.from({ length: 10 }, (_, i) => <Box key={i} x={40 + (i % 5) * 82} y={50 + Math.floor(i / 5) * 92} w={72} h={82} f={i === 7 ? C.accent : C.soft} s={i === 7 ? C.accent : C.soft} />)}
    <T x={240} y={30} a="middle" b>One company, cut into 10 shares</T>
    <L d="M240 228V256" c={C.accent} /><T x={240} y={278} a="middle" b c="var(--color-text-accent)">Your share: 1 of 10</T><T x={240} y={302} a="middle" c={C.mute}>You own 10% of the company</T>
  </Pic>
);
export const Sectors = () => {
  const d: [string, number][] = [['Banks, finance', 12], ['Auto', 5], ['Healthcare', 5], ['IT', 4], ['Daily goods', 4], ['Metals', 4], ['Oil, gas, coal', 3], ['Others', 13]];
  return <Pic label="Nifty 50 companies by industry" h={340}>{d.map(([n, v], i) => <g key={n}><T x={140} y={34 + i * 40} a="end">{n}</T><rect x="154" y={16 + i * 40} width={v * 21} height="26" rx="4" style={{ fill: i ? C.accent : C.orange, opacity: i === 7 ? 0.45 : 1 }} /><T x={162 + v * 21} y={34 + i * 40} b>{v}</T></g>)}</Pic>;
};
export const Indices = () => (
  <Pic label="Indices by company size, from Nifty 50 at the top to Smallcap 250 at the bottom" h={330}>
    {([['Nifty 50', 'Largest 50', 200], ['Nifty Next 50', 'Ranks 51 to 100', 290], ['Midcap 150', 'Ranks 101 to 250', 380], ['Smallcap 250', 'Ranks 251 to 500', 470]] as const).map(([n, s, w], i) => (
      <g key={n}><rect x={240 - w / 2} y={10 + i * 80} width={w} height="68" rx="8" style={{ fill: i ? C.soft : C.accent }} />
        <T x={240} y={39 + i * 80} a="middle" b c={i ? C.ink : C.on}>{n}</T><T x={240} y={61 + i * 80} a="middle" s={14} c={i ? C.mute : C.on}>{s}</T></g>))}
  </Pic>
);
export const Day = () => (
  <Pic label="Market day from 9:00 am to 3:40 pm">
    {([[20, 60, C.orange], [84, 300, C.accent], [388, 72, C.purple]] as const).map(([x, w, c]) => <rect key={x} x={x} y="140" width={w} height="42" rx="6" style={{ fill: c }} />)}
    <T x={20} y={205} s={14}>9:00</T><T x={84} y={205} s={14}>9:15 am</T><T x={384} y={205} s={14} a="end">3:30</T><T x={460} y={205} s={14} a="end">3:40 pm</T>
    <L d="M50 140V96" /><T x={20} y={84} b>Opening auction</T><T x={234} y={167} a="middle" b c={C.on}>Normal trading</T>
    <L d="M424 140V56" /><T x={460} y={44} a="end" b>Closing auction</T>
    <L d="M344 182V240" c={C.down} /><T x={344} y={262} a="middle" b c="var(--color-text-red)">About 3:15 pm</T><T x={344} y={284} a="middle" s={14} c={C.mute}>Brokers close intraday trades</T>
  </Pic>
);
export const Accounts = () => (
  <Pic label="Money goes from bank to trading account, and shares go to the demat account">
    {([['Bank account', 'Holds your money'], ['Trading account', 'Places the orders'], ['Demat account', 'Holds your shares']] as const).map(([n, s], i) => (
      <g key={n}><Box x={110} y={14 + i * 106} w={260} h={72} f={i === 1 ? C.accent : C.card} s={i === 1 ? C.accent : C.line} />
        <T x={240} y={45 + i * 106} a="middle" b c={i === 1 ? C.on : C.ink}>{n}</T><T x={240} y={68 + i * 106} a="middle" s={14} c={i === 1 ? C.on : C.mute}>{s}</T>
        {i < 2 && <L d={`M240 ${90 + i * 106}v24m-6 -7l6 7l6 -7`} c={C.accent} />}</g>))}
  </Pic>
);
export const Ticket = () => (
  <Pic label="An order form with five numbered steps" h={350}>
    <Box x={100} y={6} w={350} h={338} />
    {([['Pick the share', 'NIFTYBEES'], ['Type', 'Intraday or Delivery'], ['Quantity', '5'], ['Price', 'Limit ₹288.50']] as const).map(([l, v], i) => (
      <g key={l}><Dot x={60} y={44 + i * 64} n={i + 1} /><L d={`M76 ${44 + i * 64}H100`} /><T x={118} y={30 + i * 64} s={13} c={C.mute}>{l}</T><Box x={118} y={36 + i * 64} w={314} h={32} r={5} /><T x={130} y={58 + i * 64}>{v}</T></g>))}
    <Dot x={60} y={307} n={5} /><L d="M76 307H100" /><rect x="118" y="284" width="314" height="46" rx="6" style={{ fill: C.accent }} /><T x={275} y={313} a="middle" b c={C.on}>Buy</T>
  </Pic>
);
export const Short = () => (
  <Pic label="Sell at 260 first, buy back at 254 later, gain 6 per share">
    <rect x="90" y="90" width="280" height="130" style={{ fill: C.up, opacity: 0.16 }} />
    <L d="M20 110L90 90L140 130L190 115L250 180L300 165L370 220L460 205" c={C.accent} w={3} />
    <Dot x={90} y={90} n="1" /><Dot x={370} y={220} n="2" />
    <T x={90} y={62} a="middle" b>Sell first at ₹260</T><T x={370} y={256} a="middle" b>Buy back at ₹254</T><T x={360} y={118} a="end" b c="var(--color-text-green)">Gain ₹6 a share</T>
  </Pic>
);
export const TwoWays = () => (
  <Pic label="Intraday compared with delivery">
    {([['Intraday', ['Buy and sell today', 'Broker may lend money', 'Closed by 3:15 pm', 'Taxed as business income', 'High risk']], ['Delivery', ['Keep for days or years', 'Pay the full amount', 'Shares go to your demat', 'Taxed as capital gains', 'Lower risk if you wait']]] as const).map(([h, r], i) => (
      <g key={h}><Box x={i * 244} y={10} w={232} h={296} f={C.card} s={i ? C.accent : C.orange} /><T x={i * 244 + 116} y={46} a="middle" s={20} b>{h}</T>
        {r.map((t, j) => <T key={t} x={i * 244 + 116} y={92 + j * 46} a="middle" s={15.5}>{t}</T>)}</g>))}
  </Pic>
);
export const Anatomy = () => (
  <Pic label="Parts of a green candle and a red candle">
    <Candle x={150} k={[25, 98, 4, 78]} w={62} h={280} /><Candle x={330} k={[78, 98, 4, 25]} w={62} h={280} />
    <T x={106} y={88} a="end">Close</T><T x={106} y={236} a="end">Open</T><T x={374} y={88}>Open</T><T x={374} y={236}>Close</T>
    <T x={240} y={32} a="middle">High</T><T x={240} y={294} a="middle">Low</T><T x={240} y={160} a="middle" b>Body</T><T x={240} y={62} a="middle" c={C.mute} s={14}>Wick</T>
  </Pic>
);
export const BarAnatomy = () => (
  <Pic label="A price bar with the open on the left and the close on the right">
    <L d="M150 30V290M110 230H150M150 90H190" c={C.up} w={8} /><L d="M340 30V290M300 90H340M340 230H380" c={C.down} w={8} />
    <T x={100} y={235} a="end">Open</T><T x={200} y={95}>Close</T><T x={290} y={95} a="end">Open</T><T x={390} y={235}>Close</T><T x={245} y={36} a="middle">High</T><T x={245} y={294} a="middle">Low</T>
  </Pic>
);
export const Levels = () => (
  <Pic label="Price bouncing between support and resistance">
    <rect x="10" y="50" width="460" height="22" style={{ fill: C.down, opacity: 0.18 }} /><rect x="10" y="236" width="460" height="22" style={{ fill: C.up, opacity: 0.18 }} />
    <L d="M20 160L70 70L125 245L190 66L255 248L320 72L385 240L455 130" c={C.accent} w={3} />
    <T x={14} y={38} b>Resistance: rises stop here</T><T x={14} y={284} b>Support: falls stop here</T>
  </Pic>
);
export const Trends = () => (
  <Pic label="Uptrend, downtrend and sideways market">
    {([['Up', 'M10 230L40 160L60 190L95 110L115 140L145 70', C.up], ['Down', 'M10 70L40 140L60 110L95 190L115 160L145 230', C.down], ['Sideways', 'M10 150L35 110L65 190L95 112L120 188L145 140', C.mute]] as const).map(([n, d, c], i) => (
      <g key={n} transform={`translate(${i * 162} 0)`}><L d={d} c={c} w={3.5} /><T x={78} y={278} a="middle" b>{n}</T></g>))}
  </Pic>
);
export const Vwap = () => (
  <Pic label="Price moving above and below the VWAP line through a day">
    <L d="M20 200C120 190 160 175 240 165S400 140 460 135" c={C.purple} w={3} />
    <L d="M20 215L60 235L100 205L140 180L180 130L225 100L265 155L300 110L350 75L400 95L460 50" c={C.accent} w={3} />
    <T x={466} y={164} a="end" b>VWAP</T><T x={150} y={78} a="middle">Above: buyers in profit</T><T x={60} y={268}>Below: buyers in loss</T><L d="M265 160V190" /><T x={265} y={212} a="middle">Dip to VWAP</T>
  </Pic>
);
const orb: K[] = [[30, 48, 22, 42], [42, 50, 32, 36], [36, 46, 26, 40], [40, 47, 34, 44], [44, 62, 42, 60], [60, 72, 56, 68], [68, 74, 60, 64], [64, 84, 62, 82]];
export const Orb = () => (
  <Pic label="Price breaks above the high of the first 15 minutes">
    <rect x="24" y="140" width="136" height="68" style={{ fill: C.orange, opacity: 0.18 }} /><L d="M24 140H460" c={C.orange} dash /><L d="M250 162H460" c={C.down} dash /><L d="M250 40H460" c={C.up} dash />
    <Candles ks={orb} x0={46} gap={46} w={26} /><T x={24} y={234} s={14}>First 15 minutes</T><T x={462} y={180} a="end" s={14} b c="var(--color-text-red)">Stop loss</T><T x={250} y={32} s={14} b c="var(--color-text-green)">Target</T><T x={214} y={100} a="end" b>Buy on breakout</T><L d="M218 104L228 112" />
  </Pic>
);
const pull: K[] = [[14, 28, 10, 26], [26, 42, 22, 40], [40, 56, 36, 54], [54, 58, 44, 46], [46, 48, 36, 40], [40, 56, 38, 54], [54, 70, 50, 68], [68, 84, 64, 80]];
export const Pullback = () => (
  <Pic label="Price rises, dips to the average line, then rises again">
    <L d="M20 250C120 210 180 180 240 168S400 110 460 80" c={C.orange} w={3} /><Candles ks={pull} x0={46} gap={52} w={28} />
    <T x={462} y={118} a="end" s={14}>EMA 21</T><T x={262} y={236} a="middle">Dip</T><L d="M258 216V192" /><T x={300} y={78} a="end" b>Buy when it turns green</T><L d="M304 82V116" />
  </Pic>
);
export const Roadmap = () => (
  <Pic label="Four stages from replay to real money" h={340}>
    <L d="M34 34V300" />
    {([['Weeks 1 to 2', 'Replay 10 days and just read candles'], ['Weeks 3 to 6', '30 replay trades with one setup'], ['Weeks 7 to 10', 'Live market mode, dummy money'], ['Then decide', 'Profit after charges over 50 trades?']] as const).map(([h, t], i) => (
      <g key={h}><Dot x={34} y={36 + i * 86} n={i + 1} c={i === 3 ? C.up : C.accent} /><T x={66} y={34 + i * 86} s={18} b>{h}</T><T x={66} y={58 + i * 86} c={C.mute}>{t}</T></g>))}
  </Pic>
);
export const LineBreakPic = () => (
  <Pic label="Three rising blocks followed by a block that reverses them">
    <Candles ks={[[20, 38, 20, 38], [38, 54, 38, 54], [54, 72, 54, 72], [54, 54, 12, 12], [12, 12, 2, 2]]} x0={70} gap={70} w={62} h={260} />
    <T x={14} y={24} b>Three blocks up</T><T x={300} y={110} b>Falls past all three:</T><T x={300} y={132}>a new red block</T>
  </Pic>
);
export const Loss = () => (
  <Pic label="Seven of ten intraday traders lost money">
    {Array.from({ length: 10 }, (_, i) => <g key={i} transform={`translate(${64 + (i % 5) * 88} ${60 + Math.floor(i / 5) * 118})`} style={{ fill: i < 7 ? C.down : C.up }}><circle r="16" cy="-14" /><path d="M-26 44v-12a26 26 0 0 1 52 0v12z" /></g>)}
    <T x={240} y={272} a="middle" s={18} b>7 in 10 lost money trading intraday</T><T x={240} y={298} a="middle" s={14} c={C.mute}>SEBI study of shares traders, 2022-23</T>
  </Pic>
);
