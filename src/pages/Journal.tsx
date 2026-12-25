import { useState } from 'react';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Grid } from '@astryxdesign/core/Grid';
import { Text } from '@astryxdesign/core/Text';
import { Heading } from '@astryxdesign/core/Heading';
import { Table } from '@astryxdesign/core/Table';
import { Button } from '@astryxdesign/core/Button';
import { Banner } from '@astryxdesign/core/Banner';
import { EmptyState } from '@astryxdesign/core/EmptyState';
import { AlertDialog } from '@astryxdesign/core/AlertDialog';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { List, ListItem } from '@astryxdesign/core/List';
import { usePhone } from '../lib/usePhone';
import { useSession, START, type Mode, type Trade } from '../lib/session';
import { stats } from '../lib/engine.js';
import { rs, signed, upDown, when } from '../lib/format';

type Row = Trade & { id: string } & Record<string, unknown>;
const columns = [
  { key: 'time', header: 'Opened', renderCell: (t: Row) => when(t.time, { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) },
  { key: 'name', header: 'Stock' },
  { key: 'side', header: 'Side', renderCell: (t: Row) => (t.side === 'buy' ? 'Buy' : 'Short') },
  { key: 'qty', header: 'Qty', align: 'end' as const },
  { key: 'entry', header: 'Entry', align: 'end' as const, renderCell: (t: Row) => rs(t.entry) },
  { key: 'exit', header: 'Exit', align: 'end' as const, renderCell: (t: Row) => rs(t.exit) },
  { key: 'reason', header: 'Closed by' },
  { key: 'fees', header: 'Charges', align: 'end' as const, renderCell: (t: Row) => rs(t.fees) },
  { key: 'net', header: 'Net result', align: 'end' as const, renderCell: (t: Row) => <Text weight="semibold" color="inherit" hasTabularNumbers><span style={{ color: upDown(t.net) }}>{signed(t.net)}</span></Text> },
];

function Equity({ trades }: { trades: Trade[] }) {
  let e = START; const pts = [e, ...trades.map(t => (e += t.net))];
  const lo = Math.min(...pts), span = Math.max(...pts) - lo || 1;
  const at = (v: number, i: number) => `${(i / (pts.length - 1)) * 600},${110 - ((v - lo) / span) * 100}`;
  return (
    <svg viewBox="0 0 600 120" preserveAspectRatio="none" width="100%" height="140" role="img" aria-label={`Account value from ${rs(START)} to ${rs(e)}`}>
      <line x1="0" x2="600" y1={110 - ((START - lo) / span) * 100} y2={110 - ((START - lo) / span) * 100} style={{ stroke: 'var(--color-border-emphasized)' }} strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
      <polyline points={pts.map(at).join(' ')} fill="none" strokeWidth="2.5" vectorEffect="non-scaling-stroke" style={{ stroke: 'var(--color-accent)' }} />
    </svg>
  );
}

export function Journal() {
  const s = useSession(), isPhone = usePhone();
  const [acct, setAcct] = useState<Mode>(s.mode);
  const [asking, setAsking] = useState(false);
  const trades = s.accounts[acct].trades, st = stats(trades, START);
  const figures: [string, string, number?][] = [
    ['Net result', signed(st.net), st.net], ['Trades', String(st.n)], ['Winning trades', `${st.winRate.toFixed(0)}%`],
    ['Average win', rs(st.avgWin)], ['Average loss', rs(st.avgLoss)], ['Charges paid', rs(st.fees)], ['Biggest drop from peak', rs(st.dd)],
  ];
  const note = st.n < 30 ? ['info', `${30 - st.n} more trades until these numbers mean much.`]
    : st.net <= 0 ? ['warning', 'You are losing after charges. Stay on practice money for now.']
    : st.avgWin < st.avgLoss ? ['warning', 'You are in profit, but your losses are bigger than your wins.']
    : ['success', 'You are in profit and your wins are bigger than your losses. Keep going and see if it lasts.'];
  return (
    <VStack gap={isPhone ? 5 : 6} padding={isPhone ? 4 : 6} maxWidth={1120} width="100%" style={{ marginInline: 'auto' }}>
      <HStack gap={3} hAlign="between" vAlign="center" wrap="wrap">
        <Heading level={1}>Journal</Heading>
        <SegmentedControl layout={isPhone ? 'fill' : 'hug'} style={isPhone ? { width: '100%' } : undefined} label="Account" value={acct} onChange={v => setAcct(v as Mode)}>
          <SegmentedControlItem value="replay" label="Replay account" /><SegmentedControlItem value="live" label="Live account" />
        </SegmentedControl>
      </HStack>
      {!st.n ? <EmptyState title="No trades yet" description="Trades you close will appear here, with charges taken off." actions={<Button variant="primary" label="Go to Trade" href="/trade" />} /> : (
        <>
          <Grid columns={{ minWidth: 130 }} gap={isPhone ? 4 : 5}>
            {figures.map(([k, v, n]) => (
              <VStack key={k}>
                <Text type="supporting" color="secondary">{k}</Text>
                <Text type="large" weight="semibold" color="inherit" hasTabularNumbers><span style={{ color: upDown(n ?? 0) }}>{v}</span></Text>
              </VStack>
            ))}
          </Grid>
          <Equity trades={trades} />
          <Banner status={note[0] as any} title={note[1]} />
          {isPhone ? (
            <VStack gap={2}>
              <Heading level={2}>Your trades</Heading>
              <List hasDividers>
                {trades.map((t, i) => (
                  <ListItem key={i} label={`${t.side === 'buy' ? 'Bought' : 'Sold short'} ${t.qty} ${t.name}`}
                    description={<>{rs(t.entry)} to {rs(t.exit)}<br />{when(t.time, { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}. Closed by: {t.reason}</>}
                    endContent={<VStack hAlign="end"><Text weight="semibold" color="inherit" hasTabularNumbers><span style={{ color: upDown(t.net) }}>{signed(t.net)}</span></Text><Text type="supporting" color="secondary" hasTabularNumbers>Charges {rs(t.fees)}</Text></VStack>} />
                )).reverse()}
              </List>
            </VStack>
          ) : <Table<Row> data={trades.map((t, i) => ({ ...t, id: String(i) })).reverse()} columns={columns as any} idKey="id" density="compact" textOverflow="truncate" />}
          <HStack><Button variant="ghost" label="Reset this account" onClick={() => setAsking(true)} /></HStack>
        </>
      )}
      <AlertDialog isOpen={asking} onOpenChange={setAsking} title="Reset this account?" description="This deletes every trade in this account and sets the balance back to ₹2,000."
        actionLabel="Reset account" onAction={() => { s.reset(acct); setAsking(false); }} />
    </VStack>
  );
}
