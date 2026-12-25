// Step-by-step walk through the Dhan app. Screens are simplified drawings, not screenshots.
import { useState } from 'react';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { Button } from '@astryxdesign/core/Button';
import { Pic, T, L, Box, C } from './draw';

type Line = [label: string, value?: string, kind?: 'buy' | 'sell' | 'main'];
interface Step { title: string; lines: Line[]; tap: number; say: string }

function Walk({ steps }: { steps: Step[] }) {
  const [i, setI] = useState(0), s = steps[i];
  return (
    <VStack gap={3}>
      <Pic label={`Step ${i + 1}: ${s.say}`} h={348} crop={[62, 356]}>
        <Box x={115} y={4} w={250} h={340} r={22} /><rect x="215" y="12" width="50" height="5" rx="2.5" style={{ fill: C.line }} />
        <T x={240} y={44} a="middle" b>{s.title}</T><L d="M129 58H351" w={1} />
        {s.lines.map(([l, v, k], j) => {
          const y = 68 + j * 44, on = j === s.tap, fill = k === 'buy' ? C.up : k === 'sell' ? C.down : k === 'main' ? C.accent : on ? C.soft : C.card;
          return <g key={j}><Box x={129} y={y} w={222} h={36} f={fill} s={on ? C.accent : k ? fill : C.line} r={7} />
            <T x={k ? 240 : 141} y={y + 23} s={14} a={k ? 'middle' : 'start'} b={!!k} c={k ? 'var(--color-background-card)' : C.ink}>{l}</T>{v && <T x={339} y={y + 23} s={14} a="end" b>{v}</T>}
            {on && <L d={`M70 ${y + 18}h46m-10 -8l10 8l-10 8`} c={C.accent} w={3} />}</g>;
        })}
      </Pic>
      <VStack minHeight={48} aria-live="polite"><Text><b>Step {i + 1} of {steps.length}.</b> {s.say}</Text></VStack>
      <HStack gap={2}><Button label="Previous step" isDisabled={!i} onClick={() => setI(i - 1)} /><Button label="Next step" isDisabled={i === steps.length - 1} onClick={() => setI(i + 1)} /></HStack>
      <Text type="supporting" color="secondary">Simplified drawing. Names and positions in the real app can differ.</Text>
    </VStack>
  );
}

const form = (tap: number, price = '₹288.50'): Omit<Step, 'say'> => ({ title: 'Buy NIFTYBEES', tap, lines: [['Product', 'Intraday / Delivery'], ['Quantity', '1'], ['Order type', 'Limit'], ['Price', price], ['Buy', undefined, 'buy']] });
export const Start = () => <Walk steps={[
  { title: 'Dhan', tap: 0, lines: [['Add money', '₹2,000'], ['Search', 'NIFTYBEES'], ['Watchlist']], say: 'Add money from your own bank account, by UPI or net banking.' },
  { title: 'Dhan', tap: 1, lines: [['Add money', '₹2,000'], ['Search', 'NIFTYBEES'], ['Watchlist']], say: 'Search for the share you want.' },
  { title: 'Results', tap: 0, lines: [['NIFTYBEES', 'NSE'], ['NIFTYBEES', 'BSE'], ['NIFTY 50', 'Index']], say: 'Pick the NSE one. It usually has more buyers and sellers.' },
  { title: 'NIFTYBEES', tap: 2, lines: [['Price', '₹288.53'], ['Chart'], ['Add to watchlist']], say: 'Add it to your watchlist, then look at the chart before doing anything else.' },
]} />;
export const Buy = () => <Walk steps={[
  { title: 'NIFTYBEES', tap: 2, lines: [['Price', '₹288.53'], ['Chart'], ['Buy', undefined, 'buy'], ['Sell', undefined, 'sell']], say: 'Open the share and tap Buy.' },
  { ...form(0), say: 'Choose Intraday to sell today, or Delivery to keep it. Check this every time.' },
  { ...form(1), say: 'Enter the quantity. Start with 1.' },
  { ...form(2), say: 'Choose Limit to set your own price. Market buys at once at the going price.' },
  { ...form(3), say: 'Type the most you will pay for each share.' },
  { ...form(4), say: 'Check the total and charges, then confirm the buy.' },
]} />;
export const Check = () => <Walk steps={[
  { title: 'Orders', tap: 0, lines: [['NIFTYBEES', 'Pending'], ['Change order'], ['Cancel order']], say: 'Pending means nobody has sold to you yet. You own nothing so far.' },
  { title: 'Orders', tap: 2, lines: [['NIFTYBEES', 'Pending'], ['Change order'], ['Cancel order']], say: 'You can change or cancel an order while it is pending.' },
  { title: 'Orders', tap: 0, lines: [['NIFTYBEES', 'Traded']], say: 'Once it has traded, the order is done and you are in the market.' },
  { title: 'Positions', tap: 0, lines: [['NIFTYBEES  1', '+₹0.40'], ['Average price', '₹288.50'], ['Price now', '₹288.90']], say: "Today's trades sit in Positions, with live profit or loss. Delivery shares move to your portfolio later." },
]} />;
export const Exit = () => <Walk steps={[
  { title: 'Orders & Positions', tap: 0, lines: [['NIFTYBEES  1', '+₹1.20'], ['ITC  2', '-₹0.60']], say: 'Open your positions and tap the trade you want to close.' },
  { title: 'NIFTYBEES', tap: 2, lines: [['Quantity', '1'], ['Profit or loss', '+₹1.20'], ['Exit', undefined, 'sell']], say: 'Tap Exit. This places the opposite order: a sell if you bought, a buy if you sold short.' },
  { title: 'Exit NIFTYBEES', tap: 1, lines: [['Quantity', '1'], ['Order type', 'Market'], ['Confirm', undefined, 'sell']], say: 'Market gets you out fastest. Limit waits for your price, and may not fill.' },
  { title: 'Positions', tap: 0, lines: [['NIFTYBEES  0', 'Closed']], say: 'Make sure the quantity shows 0. Then cancel any leftover pending orders for it.' },
]} />;
export const SellHolding = () => <Walk steps={[
  { title: 'Portfolio', tap: 0, lines: [['NIFTYBEES  5', '+₹42.00'], ['ITC  3', '-₹6.00']], say: 'Shares you kept overnight are in your portfolio. Tap the one you want to sell.' },
  { title: 'NIFTYBEES', tap: 2, lines: [['You own', '5'], ['Buy more', undefined, 'buy'], ['Sell', undefined, 'sell']], say: 'Tap Sell.' },
  { title: 'Sell NIFTYBEES', tap: 1, lines: [['Product', 'Delivery'], ['Quantity', '2'], ['Price', '₹297.00'], ['Sell', undefined, 'sell']], say: 'Choose Delivery and how many to sell. You can sell only some of them.' },
  { title: 'Approve the sale', tap: 0, lines: [['Enter PIN and OTP', '••••'], ['Approve', undefined, 'main']], say: 'You may be asked to approve the sale with a PIN and OTP. Enter these only inside the official app or page.' },
]} />;
const sup = (tap: number): Omit<Step, 'say'> => ({ title: 'Super Order', tap, lines: [['Entry price', '₹288.50'], ['Target', '₹291.50'], ['Stop loss', '₹287.00'], ['Trailing stop', 'Optional'], ['Instant Buy', undefined, 'buy']] });
export const Super = () => <Walk steps={[
  { title: 'Buy NIFTYBEES', tap: 1, lines: [['Normal order'], ['Super Order'], ['Quantity', '1']], say: 'Tap Buy on a share, then choose Super Order as the order type.' },
  { ...sup(0), say: 'Enter the price where you want to buy.' },
  { ...sup(1), say: 'Enter your target. Dhan sells for you if the price gets there.' },
  { ...sup(2), say: 'Enter your stop loss. Dhan sells for you if the price falls there.' },
  { ...sup(3), say: 'A trailing stop is optional. It moves up behind a rising price to protect profit.' },
  { ...sup(4), say: 'Tap Instant Buy. When one exit happens, the other is cancelled.' },
]} />;
export const Forever = () => <Walk steps={[
  { title: 'Orders', tap: 1, lines: [['Today'], ['Forever'], ['Set a Forever Order', undefined, 'main']], say: 'Go to Orders, then Forever. You can also tap the clock on a share page.' },
  { title: 'Orders', tap: 2, lines: [['Today'], ['Forever'], ['Set a Forever Order', undefined, 'main']], say: 'Tap Set a Forever Order and choose the share.' },
  { title: 'Forever Order', tap: 1, lines: [['Single', 'One price'], ['OCO', 'Two prices']], say: 'Single waits for one price. OCO holds a target and a stop loss together.' },
  { title: 'OCO', tap: 1, lines: [['Target', '₹310.00'], ['Stop loss', '₹275.00'], ['Place order', undefined, 'main']], say: 'Whichever price comes first is used, and the other is cancelled.' },
]} />;
export const PnlExit = () => <Walk steps={[
  { title: 'Orders & Positions', tap: 2, lines: [['NIFTYBEES  1', '+₹1.20'], ['ITC  2', '-₹0.60'], ['P&L Exit', undefined, 'main']], say: 'Open Orders & Positions and find P&L Exit.' },
  { title: 'P&L Exit', tap: 0, lines: [['Target profit', '₹80'], ['Maximum loss', '₹40'], ['Kill Switch', 'Off'], ['Confirm', undefined, 'main']], say: 'Enter the profit where you are happy to stop for the day.' },
  { title: 'P&L Exit', tap: 1, lines: [['Target profit', '₹80'], ['Maximum loss', '₹40'], ['Kill Switch', 'Off'], ['Confirm', undefined, 'main']], say: 'Enter the most you are willing to lose today. For ₹2,000, ₹40 is 2%.' },
  { title: 'P&L Exit', tap: 2, lines: [['Target profit', '₹80'], ['Maximum loss', '₹40'], ['Kill Switch', 'On'], ['Confirm', undefined, 'main']], say: 'Turn on Kill Switch too if you want new orders blocked after a limit is hit.' },
]} />;
export const PutWalk = () => <Walk steps={[
  { title: 'Search', tap: 0, lines: [['NIFTY 50', 'Index'], ['Option chain']], say: 'Search for NIFTY and open its option chain.' },
  { title: 'Option chain', tap: 0, lines: [['Expiry', 'Pick a date'], ['25,300 CE', '₹118'], ['25,300 PE', '₹124']], say: 'Pick an expiry date. After it, the option is finished.' },
  { title: 'Option chain', tap: 2, lines: [['Expiry', 'Pick a date'], ['25,300 CE', '₹118'], ['25,300 PE', '₹124']], say: 'CE is a call and PE is a put. Choose PE if you expect a fall.' },
  { title: 'Buy 25,300 PE', tap: 0, lines: [['1 lot', '65 units'], ['Cost', '₹8,060'], ['Buy', undefined, 'buy']], say: 'You buy whole lots. Here 65 units at ₹124 cost ₹8,060.' },
  { title: 'Positions', tap: 1, lines: [['25,300 PE', '+₹650'], ['Exit', undefined, 'sell']], say: 'To get out, sell the same put. That is an exit, not a new "sell put" trade.' },
]} />;
export const Flash = () => <Walk steps={[
  { title: 'Orders', tap: 1, lines: [['Today'], ['Flash'], ['Forever']], say: 'Go to Home, then Orders, and tap Flash.' },
  { title: 'Flash Trade', tap: 0, lines: [['NIFTY 50', '25,280'], ['Buy Call  ▲ Up', undefined, 'buy'], ['Buy Put  ▼ Down', undefined, 'sell']], say: 'Pick what to trade, such as Nifty 50.' },
  { title: 'Flash Trade', tap: 1, lines: [['NIFTY 50', '25,280'], ['Buy Call  ▲ Up', undefined, 'buy'], ['Buy Put  ▼ Down', undefined, 'sell']], say: 'Choose Call if you expect a rise, or Put if you expect a fall.' },
  { title: 'Choose a contract', tap: 0, lines: [['ATM', 'Near price'], ['Highest OI', 'Most open'], ['Most traded', 'Busiest'], ['25,300 CE', '₹120']], say: 'Dhan lists up to 7 options in each group. ATM means the strike closest to the price now.' },
  { title: 'Buy 25,300 CE', tap: 1, lines: [['1 lot', '65 units'], ['You pay', '₹7,800'], ['Buy', undefined, 'buy']], say: 'Check the total before you buy. It is the option price times 65, not the option price alone.' },
  { title: 'Positions', tap: 1, lines: [['25,300 CE', '+₹650'], ['Exit', undefined, 'sell']], say: 'To get out, open Positions and tap Exit on this same option.' },
]} />;
export const Costs = () => (
  <Pic label="Dhan brokerage and closing times" h={330}>
    {([['Delivery shares', '₹0 brokerage', 'No forced exit'], ['Intraday shares', '0.03% or ₹20, whichever is lower', 'Closed at 3:20 pm'], ['Options', '₹20 for each order', 'Intraday closed at 3:25 pm']] as const).map(([h, a, b], i) => (
      <g key={h}><Box x={14} y={8 + i * 106} w={452} h={94} /><T x={34} y={38 + i * 106} b>{h}</T><T x={34} y={62 + i * 106} s={15}>{a}</T><T x={34} y={85 + i * 106} s={15} c={C.mute}>{b}</T></g>))}
  </Pic>
);
