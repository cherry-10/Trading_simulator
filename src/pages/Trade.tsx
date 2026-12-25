import { useState } from 'react';
import { Layout, LayoutContent, LayoutPanel } from '@astryxdesign/core/Layout';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { StackItem } from '@astryxdesign/core/Stack';
import { Text } from '@astryxdesign/core/Text';
import { Heading } from '@astryxdesign/core/Heading';
import { List, ListItem } from '@astryxdesign/core/List';
import { TextInput } from '@astryxdesign/core/TextInput';
import { Selector } from '@astryxdesign/core/Selector';
import { Button } from '@astryxdesign/core/Button';
import { Icon } from '@astryxdesign/core/Icon';
import { ToggleButton } from '@astryxdesign/core/ToggleButton';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { EmptyState } from '@astryxdesign/core/EmptyState';
import { useMediaQuery } from '@astryxdesign/core/hooks';
import { PlayIcon, PauseIcon, ForwardIcon, ArrowPathRoundedSquareIcon } from '@heroicons/react/24/outline';
import { useSession, symbols } from '../lib/session';
import { CHART_TYPES, type ChartType } from '../lib/chartTypes';
import { rs, upDown, when } from '../lib/format';
import { istDay } from '../lib/engine.js';
import { PriceChart, INDICATORS, type Level } from '../components/PriceChart';
import { OrderPanel } from '../components/OrderPanel';

const pct = (n: number) => `${n > 0 ? '+' : ''}${n.toFixed(2)}%`;

function Watchlist() {
  const s = useSession();
  const [q, setQ] = useState('');
  const hits = symbols.filter(x => `${x.t} ${x.n}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <VStack height="100%">
      <VStack padding={3} gap={2}>
        <TextInput label="Search Nifty 50 stocks" isLabelHidden placeholder="Search Nifty 50" startIcon="search" type="search" hasClear value={q} onChange={setQ} width="100%" />
        <Text type="supporting" color="secondary">Latest market prices</Text>
      </VStack>
      <StackItem size="fill" style={{ overflowY: 'auto', minHeight: 0 }}>
        {hits.length ? (
          <List density="compact">
            {hits.map(x => {
              const p = s.quotes[x.s];
              return (
                <ListItem key={x.s} label={x.t} description={x.n} isSelected={x === s.sym} onClick={() => s.setSymbol(x.s)}
                  endContent={p && (
                    <VStack hAlign="end">
                      <Text type="supporting" color="primary" hasTabularNumbers>{p[0].toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</Text>
                      <Text type="supporting" color="inherit" hasTabularNumbers><span style={{ color: upDown(p[1]) }}>{pct(p[1])}</span></Text>
                    </VStack>
                  )} />
              );
            })}
          </List>
        ) : <EmptyState isCompact title="No stock found" description="Only Nifty 50 stocks are listed." />}
      </StackItem>
    </VStack>
  );
}

function ChartArea({ isNarrow }: { isNarrow: boolean }) {
  const s = useSession();
  const [type, setType] = useState<ChartType>('candles');
  const [ind, setInd] = useState<string[]>(['ema9', 'ema21']);
  const [zoom, setZoom] = useState('near');
  // Zooming out shows the five earlier days plus the current one.
  const wide = (() => { const seen = new Set<number>(); let i = s.bars.length; while (i > 0) { seen.add(istDay(s.bars[i - 1][0])); if (seen.size > 6) break; i--; } return s.bars.length - i; })();
  const recent = s.days.slice(0, 5);
  const last = s.bars.at(-1), p = s.account.pos, replay = s.mode === 'replay';
  const levels: Level[] = p && p.symbol === s.sym.s ? [
    { price: p.entry, title: 'Entry', tone: 'accent' },
    ...(p.stop ? [{ price: p.stop, title: 'Stop', tone: 'red' } as Level] : []),
    ...(p.target ? [{ price: p.target, title: 'Target', tone: 'green' } as Level] : []),
  ] : [];
  return (
    <VStack gap={3} padding={isNarrow ? 3 : 4} height={isNarrow ? undefined : '100%'}>
      <HStack gap={3} vAlign="center" hAlign="between" wrap="wrap">
        <HStack gap={3} vAlign="center" wrap="wrap">
          <Heading level={1}>{s.sym.t}</Heading>
          {s.price > 0 && <Text type="large" weight="semibold" hasTabularNumbers>{rs(s.price)}</Text>}
          <Text color="secondary" hasTabularNumbers>{s.status}</Text>
        </HStack>
        <SegmentedControl label="Market" value={s.mode} onChange={v => s.setMode(v as any)}>
          <SegmentedControlItem value="replay" label="Replay a past day" />
          <SegmentedControlItem value="live" label="Live market" />
        </SegmentedControl>
      </HStack>
      {isNarrow && (
        <Selector label="Stock" isLabelHidden hasSearch width="100%" value={s.sym.s} onChange={v => v && s.setSymbol(v)}
          options={symbols.map(x => ({ value: x.s, label: x.t, description: x.n }))} />
      )}
      <HStack gap={2} vAlign="center" wrap="wrap">
        <SegmentedControl size="sm" label="Candle size" value={s.interval} onChange={v => s.setInterval(v)}>
          {[['1m', '1m'], ['5m', '5m'], ['10m', '10m'], ['15m', '15m'], ...(replay ? [] : [['1d', '1D']])].map(([v, l]) => <SegmentedControlItem key={v} value={v} label={l} />)}
        </SegmentedControl>
        {s.interval !== '1d' && (
          <SegmentedControl size="sm" label="Zoom" value={zoom} onChange={setZoom}>
            <SegmentedControlItem value="near" label="Close up" /><SegmentedControlItem value="days" label="Last 5 days" />
          </SegmentedControl>
        )}
        <Selector size="sm" label="Chart type" isLabelHidden width={170} value={type} onChange={v => v && setType(v as ChartType)} options={CHART_TYPES} />
        {INDICATORS.map(i => (
          <ToggleButton key={i.value} size="sm" label={i.label} isPressed={ind.includes(i.value)} isDisabled={type === 'linebreak'}
            icon={<svg width="12" height="4" aria-hidden="true"><rect width="12" height="4" rx="2" style={{ fill: `var(${i.token})` }} /></svg>}
            onPressedChange={on => setInd(on ? [...ind, i.value] : ind.filter(x => x !== i.value))} />
        ))}
        {last && !isNarrow && (
          <Text type="supporting" color="secondary" hasTabularNumbers>O {last[1].toFixed(2)}  H {last[2].toFixed(2)}  L {last[3].toFixed(2)}  C {last[4].toFixed(2)}</Text>
        )}
      </HStack>
      {(type === 'heikin' || type === 'linebreak') && (
        <Text type="supporting" color="secondary">This chart type changes the prices it draws. Your orders still use the real price shown at the top.</Text>
      )}
      <StackItem size="fill" style={{ minHeight: isNarrow ? 360 : 0, height: isNarrow ? 360 : undefined, position: 'relative' }}>
        {s.error
          ? <EmptyState title="Prices didn't load" description={s.error} actions={<Button label="Try again" onClick={() => s.load()} />} />
          : <PriceChart bars={s.bars} type={type} indicators={ind} levels={levels} fitKey={s.fitKey} show={zoom === 'days' && s.interval !== '1d' ? wide : isNarrow ? 45 : 90} daily={s.interval === '1d'} hasVolume={!s.sym.index} label={`${s.sym.t} price chart`} />}
      </StackItem>
      {replay && recent.length > 0 && (
        <HStack gap={2} vAlign="center" wrap="wrap">
          <Text type="supporting" color="secondary">Past days</Text>
          <SegmentedControl size="sm" label="Past days" value={String(s.day)} onChange={v => s.setDay(+v)}>
            {recent.map(d => <SegmentedControlItem key={d} value={String(d)} label={when(d * 86400, isNarrow ? { day: 'numeric', month: 'short' } : { weekday: 'short', day: 'numeric', month: 'short' })} />)}
          </SegmentedControl>
        </HStack>
      )}
      {replay && (
        <HStack gap={2} vAlign="center" wrap="wrap">
          <Button variant="primary" label={s.playing ? 'Pause' : 'Play'} icon={<Icon icon={s.playing ? PauseIcon : PlayIcon} size="sm" color="inherit" />}
            isDisabled={!s.price || s.dayDone} onClick={() => (s.playing ? s.pause() : s.play())} />
          <Button label="Next candle" icon={<Icon icon={ForwardIcon} size="sm" />} isDisabled={!s.price || s.dayDone} onClick={() => { s.pause(); s.next(); }} />
          <Selector label="Replay speed" isLabelHidden width={120} value={s.speed} onChange={v => v && s.setSpeed(v)}
            options={[{ value: '2000', label: 'Slow' }, { value: '900', label: 'Normal' }, { value: '250', label: 'Fast' }]} />
          <Selector label="Day to replay" isLabelHidden width={190} value={s.day ? String(s.day) : undefined} onChange={v => v && s.setDay(+v)}
            options={s.days.map(d => ({ value: String(d), label: when(d * 86400, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) }))} />
          <Button variant="ghost" label="Random day" icon={<Icon icon={ArrowPathRoundedSquareIcon} size="sm" />} isDisabled={!s.days.length} onClick={() => s.randomDay()} />
        </HStack>
      )}
    </VStack>
  );
}

export function Trade() {
  const isNarrow = useMediaQuery('(max-width: 1000px)');
  if (isNarrow) return <VStack><ChartArea isNarrow /><OrderPanel /></VStack>;
  return (
    <Layout height="fill"
      start={<LayoutPanel width={260} hasDivider padding={0} isScrollable={false} label="Watchlist"><Watchlist /></LayoutPanel>}
      content={<LayoutContent padding={0}><ChartArea isNarrow={false} /></LayoutContent>}
      end={<LayoutPanel width={310} hasDivider padding={0} label="Order"><OrderPanel /></LayoutPanel>} />
  );
}
