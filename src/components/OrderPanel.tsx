import { useEffect, useState } from 'react';
import { VStack } from '@astryxdesign/core/VStack';
import { Grid } from '@astryxdesign/core/Grid';
import { Text } from '@astryxdesign/core/Text';
import { Heading } from '@astryxdesign/core/Heading';
import { Button } from '@astryxdesign/core/Button';
import { NumberInput } from '@astryxdesign/core/NumberInput';
import { Selector } from '@astryxdesign/core/Selector';
import { Banner } from '@astryxdesign/core/Banner';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList';
import { useSession, type Side } from '../lib/session';
import { charges, riskPlan, settle } from '../lib/engine.js';
import { rs, signed, upDown } from '../lib/format';

const Row = ({ k, v }: { k: string; v: string }) => <MetadataListItem label={k}><Text hasTabularNumbers>{v}</Text></MetadataListItem>;

export function OrderPanel({ startSide = 'buy', onDone }: { startSide?: Side; onDone?: () => void }) {
  const s = useSession();
  const [side, setSide] = useState<Side>(startSide);
  const [qty, setQty] = useState(1);
  const [lev, setLev] = useState('1');
  const [stop, setStop] = useState<number | null>(null);
  const [target, setTarget] = useState<number | null>(null);
  const [error, setError] = useState('');
  const clear = () => { setStop(null); setTarget(null); setError(''); };
  useEffect(clear, [s.sym, side, s.mode, s.day]);

  const p = s.account.pos, open = s.open;
  if (p && open) return (
    <VStack gap={4} padding={4}>
      <VStack gap={1}>
        <Heading level={2}>{p.side === 'buy' ? 'Bought' : 'Sold short'} {p.qty} {p.name}</Heading>
        <Text type="display-3" color="inherit" hasTabularNumbers><span style={{ color: upDown(open.net) }}>{signed(open.net)}</span></Text>
        <Text type="supporting" color="secondary">If you exit now, after charges</Text>
      </VStack>
      <MetadataList>
        <Row k="Entry" v={rs(p.entry)} /><Row k="Price now" v={rs(open.now)} />
        <Row k="Stop loss" v={p.stop ? rs(p.stop) : 'Not set'} /><Row k="Target" v={p.target ? rs(p.target) : 'Not set'} />
        <Row k="Charges" v={rs(open.fees)} />
      </MetadataList>
      <Button variant="primary" size="lg" width="100%" label="Exit trade" onClick={() => { s.exit(); onDone?.(); }} />
    </VStack>
  );
  if (s.sym.index) return (
    <VStack gap={4} padding={4}>
      <Heading level={2}>You can't buy an index</Heading>
      <Text color="secondary">NIFTY 50 is a number that tracks 50 companies. NIFTYBEES is a fund that follows it, and it trades like a share.</Text>
      <Button variant="primary" size="lg" width="100%" label="Trade NIFTYBEES" onClick={() => s.setSymbol('NIFTYBEES.NS')} />
    </VStack>
  );

  const value = qty * s.price, at = (x: number) => settle({ side, qty, entry: s.price }, x).net, blocked = s.blocked;
  const plan = () => {
    const r = riskPlan(s.bars, s.price, side, s.account.cash, +lev);
    setQty(r.qty); setStop(r.stop); setTarget(r.target); setError('');
  };
  return (
    <VStack gap={4} padding={4}>
      <VStack gap={2}>
        <SegmentedControl layout="fill" label="Side" value={side} onChange={v => setSide(v as Side)}>
          <SegmentedControlItem value="buy" label="Buy" /><SegmentedControlItem value="sell" label="Sell short" />
        </SegmentedControl>
        <Text type="supporting" color="secondary">{side === 'buy' ? 'You gain if the price goes up.' : 'You gain if the price goes down.'}</Text>
      </VStack>
      <Grid columns={2} gap={3}>
        <NumberInput label="Quantity" width="100%" isIntegerOnly min={1} value={qty} onChange={v => { setQty(v || 1); setError(''); }} />
        <Selector label="Margin" width="100%" value={lev} onChange={v => v && setLev(v)} options={[{ value: '1', label: '1x' }, { value: '3', label: '3x' }, { value: '5', label: '5x' }]} />
        <NumberInput label="Stop loss" width="100%" min={0} step={0.05} value={stop} onChange={v => { setStop(v || null); setError(''); }} />
        <NumberInput label="Target" width="100%" min={0} step={0.05} value={target} onChange={v => { setTarget(v || null); setError(''); }} />
      </Grid>
      <Button width="100%" label="Fill a 1% risk plan" isDisabled={!s.price} onClick={plan} />
      <MetadataList>
        <Row k={lev === '1' ? 'Money used' : 'Your money used'} v={rs(value / +lev)} />
        <Row k="Charges, about" v={rs(charges(value, value))} />
        {stop ? <Row k="Result at stop" v={signed(at(stop))} /> : null}
        {target ? <Row k="Result at target" v={signed(at(target))} /> : null}
      </MetadataList>
      {error && <Banner status="error" title={error} />}
      <Button variant="primary" size="lg" width="100%" isDisabled={!!blocked}
        label={blocked ?? (side === 'buy' ? `Buy ${s.sym.t}` : `Sell ${s.sym.t} short`)}
        onClick={() => { const e = s.order({ side, qty, stop, target, lev: +lev }); setError(e ?? ''); if (!e) onDone?.(); }} />
    </VStack>
  );
}
