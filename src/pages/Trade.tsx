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
import { IconButton } from '@astryxdesign/core/IconButton';
import { BottomSheet } from '@astryxdesign/core/BottomSheet';
import { usePhone, useShort } from '../lib/usePhone';
import { PlayIcon, PauseIcon, ForwardIcon, ArrowPathRoundedSquareIcon, AdjustmentsHorizontalIcon, CalendarDaysIcon } from '@heroicons/react/24/outline';
import { useSession, symbols, type Side } from '../lib/session';
import { CHART_TYPES, type ChartType } from '../lib/chartTypes';
import { rs, signed, upDown, when } from '../lib/format';
import { istDay } from '../lib/engine.js';
import { PriceChart, INDICATORS, type Level } from '../components/PriceChart';
import { OrderPanel } from '../components/OrderPanel';

const pct = (n: number) => `${n > 0 ? '+' : ''}${n.toFixed(2)}%`;

function Watchlist({ onPick }: { onPick?: () => void }) {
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
          <List density={onPick ? 'balanced' : 'compact'}>
            {hits.map(x => {
              const p = s.quotes[x.s];
              return (
                <ListItem key={x.s} label={x.t} description={x.n} isSelected={x === s.sym} onClick={() => { s.setSymbol(x.s); onPick?.(); }}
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

function useChart(show: number) {
  const s = useSession();
  const [type, setType] = useState<ChartType>('candles');
  const [ind, setInd] = useState<string[]>(['ema9', 'ema21']);
  const [zoom, setZoom] = useState('near');
  // Zooming out shows the five earlier days plus the current one.
  const wide = (() => { const seen = new Set<number>(); let i = s.bars.length; while (i > 0) { seen.add(istDay(s.bars[i - 1][0])); if (seen.size > 6) break; i--; } return s.bars.length - i; })();
  const p = s.account.pos;
  const levels: Level[] = p && p.symbol === s.sym.s ? [
    { price: p.entry, title: 'Entry', tone: 'accent' },
    ...(p.stop ? [{ price: p.stop, title: 'Stop', tone: 'red' } as Level] : []),
    ...(p.target ? [{ price: p.target, title: 'Target', tone: 'green' } as Level] : []),
  ] : [];
  const chart = s.error
    ? <EmptyState title="Prices didn't load" description={s.error} actions={<Button label="Try again" onClick={() => s.load()} />} />
    : <PriceChart bars={s.bars} type={type} indicators={ind} levels={levels} fitKey={s.fitKey} show={zoom === 'days' && s.interval !== '1d' ? wide : show} daily={s.interval === '1d'} hasVolume={!s.sym.index} label={`${s.sym.t} price chart`} />;
  const toggles = INDICATORS.map(i => (
    <ToggleButton key={i.value} size="sm" label={i.label} isPressed={ind.includes(i.value)} isDisabled={type === 'linebreak'}
      icon={<svg width="12" height="4" aria-hidden="true"><rect width="12" height="4" rx="2" style={{ fill: `var(${i.token})` }} /></svg>}
      onPressedChange={on => setInd(on ? [...ind, i.value] : ind.filter(x => x !== i.value))} />
  ));
  return { type, setType, zoom, setZoom, toggles, chart, changesPrices: type === 'heikin' || type === 'linebreak' };
}
const SIZES = [['1m', '1m'], ['5m', '5m'], ['10m', '10m'], ['15m', '15m']], DAILY = [['1d', '1D']];
const SPEEDS = [{ value: '2000', label: 'Slow' }, { value: '900', label: 'Normal' }, { value: '250', label: 'Fast' }];
const NOTE = 'This chart type changes the prices it draws. Your orders still use the real price shown at the top.';

function ChartArea() {
  const s = useSession(), { type, setType, zoom, setZoom, toggles, chart, changesPrices } = useChart(90);
  const recent = s.days.slice(0, 5), last = s.bars.at(-1), replay = s.mode === 'replay';
  return (
    <VStack gap={3} padding={4} height="100%">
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
      <HStack gap={2} vAlign="center" wrap="wrap">
        <SegmentedControl size="sm" label="Candle size" value={s.interval} onChange={v => s.setInterval(v)}>
          {[...SIZES, ...(replay ? [] : DAILY)].map(([v, l]) => <SegmentedControlItem key={v} value={v} label={l} />)}
        </SegmentedControl>
        {s.interval !== '1d' && (
          <SegmentedControl size="sm" label="Zoom" value={zoom} onChange={setZoom}>
            <SegmentedControlItem value="near" label="Close up" /><SegmentedControlItem value="days" label="Last 5 days" />
          </SegmentedControl>
        )}
        <Selector size="sm" label="Chart type" isLabelHidden width={170} value={type} onChange={v => v && setType(v as ChartType)} options={CHART_TYPES} />
        {toggles}
        {last && (
          <Text type="supporting" color="secondary" hasTabularNumbers>O {last[1].toFixed(2)}  H {last[2].toFixed(2)}  L {last[3].toFixed(2)}  C {last[4].toFixed(2)}</Text>
        )}
      </HStack>
      {changesPrices && <Text type="supporting" color="secondary">{NOTE}</Text>}
      <StackItem size="fill" style={{ minHeight: 0, position: 'relative' }}>{chart}</StackItem>
      {replay && recent.length > 0 && (
        <HStack gap={2} vAlign="center" wrap="wrap">
          <Text type="supporting" color="secondary">Past days</Text>
          <SegmentedControl size="sm" label="Past days" value={String(s.day)} onChange={v => s.setDay(+v)}>
            {recent.map(d => <SegmentedControlItem key={d} value={String(d)} label={when(d * 86400, { weekday: 'short', day: 'numeric', month: 'short' })} />)}
          </SegmentedControl>
        </HStack>
      )}
      {replay && (
        <HStack gap={2} vAlign="center" wrap="wrap">
          <Button variant="primary" label={s.playing ? 'Pause' : 'Play'} icon={<Icon icon={s.playing ? PauseIcon : PlayIcon} size="sm" color="inherit" />}
            isDisabled={!s.price || s.dayDone} onClick={() => (s.playing ? s.pause() : s.play())} />
          <Button label="Next candle" icon={<Icon icon={ForwardIcon} size="sm" />} isDisabled={!s.price || s.dayDone} onClick={() => { s.pause(); s.next(); }} />
          <Selector label="Replay speed" isLabelHidden width={120} value={s.speed} onChange={v => v && s.setSpeed(v)}
            options={SPEEDS} />
          <Selector label="Day to replay" isLabelHidden width={190} value={s.day ? String(s.day) : undefined} onChange={v => v && s.setDay(+v)}
            options={s.days.map(d => ({ value: String(d), label: when(d * 86400, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) }))} />
          <Button variant="ghost" label="Random day" icon={<Icon icon={ArrowPathRoundedSquareIcon} size="sm" />} isDisabled={!s.days.length} onClick={() => s.randomDay()} />
        </HStack>
      )}
    </VStack>
  );
}

type Sheet = 'stocks' | 'order' | 'position' | 'days' | 'chart' | null;
const dayName = (d: number) => when(d * 86400, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

/** One screen on a phone: the chart takes the free space and everything else opens from the bottom. */
function PhoneTrade() {
  const s = useSession(), isShort = useShort(), c = useChart(isShort ? 70 : 45);
  const [sheet, setSheet] = useState<Sheet>(null), [side, setSide] = useState<Side>('buy');
  const replay = s.mode === 'replay', p = s.account.pos, open = s.open, close = () => setSheet(null);
  const show = (x: Sheet) => { s.pause(); setSheet(x); }; // no candles should pass behind a sheet
  const props = (x: Sheet) => ({ isOpen: sheet === x, onOpenChange: (o: boolean) => { if (!o) close(); } });
  const sideButton = (v: Side, label: string, color: string) => (
    <StackItem size="fill"><Button size="lg" width="100%" variant="primary" label={label} style={{ background: `var(${color})`, color: 'var(--color-on-accent)' }} onClick={() => { setSide(v); show('order'); }} /></StackItem>
  );
  const action = p && open ? (
    <HStack gap={2} vAlign="center" wrap={isShort ? 'wrap' : 'nowrap'}>
      <StackItem size="fill" style={{ minWidth: 0, flexBasis: isShort ? '100%' : undefined }}>
        <HStack gap={isShort ? 2 : 0} wrap={isShort ? 'nowrap' : 'wrap'} hAlign={isShort ? 'between' : undefined} vAlign="center">
          <StackItem size="fill" style={{ minWidth: 0, flexBasis: isShort ? undefined : '100%' }}><Text type="supporting" color="secondary" maxLines={1}>{p.side === 'buy' ? 'Bought' : 'Sold short'} {p.qty} {p.name}</Text></StackItem>
          <Text type="large" weight="semibold" color="inherit" hasTabularNumbers><span style={{ color: upDown(open.net) }}>{signed(open.net)}</span></Text>
        </HStack>
      </StackItem>
      <Button size={isShort ? 'md' : 'lg'} label="Details" style={{ flexShrink: 0 }} onClick={() => show('position')} />
      <Button size={isShort ? 'md' : 'lg'} variant="primary" label="Exit trade" style={{ flexShrink: 0 }} onClick={() => s.exit()} />
    </HStack>
  ) : s.sym.index ? <Button size="lg" width="100%" variant="primary" label="Trade NIFTYBEES instead" onClick={() => s.setSymbol('NIFTYBEES.NS')} />
    : s.dayDone ? <Button size="lg" width="100%" variant="primary" label="Day finished. Pick another day" onClick={() => show('days')} />
    : s.blocked ? <Button size="lg" width="100%" isDisabled label={s.blocked} />
    : <HStack gap={2}>{sideButton('buy', 'Buy', '--color-text-green')}{sideButton('sell', 'Sell short', '--color-text-red')}</HStack>;
  const mode = (
    <SegmentedControl layout="fill" label="Market" value={s.mode} onChange={v => s.setMode(v as any)}>
      <SegmentedControlItem value="replay" label="Replay" /><SegmentedControlItem value="live" label="Live" />
    </SegmentedControl>
  );
  const top = (
    <>
      <HStack hAlign="between" vAlign="center" gap={2}>
        <Button variant="ghost" size="lg" label={`${s.sym.t}. Change stock`} style={{ paddingInline: 0 }} onClick={() => show('stocks')}>
          <HStack gap={1} vAlign="center"><Heading level={1}>{s.sym.t}</Heading><Icon icon="chevronDown" size="sm" /></HStack>
        </Button>
        <VStack hAlign="end">
          <Text type="large" weight="semibold" hasTabularNumbers>{s.price > 0 ? rs(s.price) : ' '}</Text>
          {!isShort && <Text type="supporting" color="secondary" hasTabularNumbers>{s.status}</Text>}
        </VStack>
      </HStack>
      {isShort && <Text type="supporting" color="secondary" hasTabularNumbers>{s.status}</Text>}
      {isShort && mode}
      <HStack gap={2} vAlign="center">
        <StackItem size="fill">{isShort ? <Button width="100%" label={s.day && replay ? `Day: ${dayName(s.day)}` : 'Today'} isDisabled={!replay} icon={<Icon icon={CalendarDaysIcon} size="sm" />} onClick={() => show('days')}>{s.day && replay ? when(s.day * 86400, { day: 'numeric', month: 'short' }) : 'Today'}</Button> : mode}</StackItem>
        <Selector label="Candle size" isLabelHidden width={88} value={s.interval} onChange={v => v && s.setInterval(v)} options={[...SIZES, ...(replay ? [] : DAILY)].map(([value, label]) => ({ value, label }))} />
        <IconButton variant="secondary" label="Chart settings" icon={<Icon icon={AdjustmentsHorizontalIcon} size="sm" />} onClick={() => show('chart')} />
      </HStack>
    </>
  );
  const bottom = (
    <>
      {replay && (
        <HStack gap={2}>
          {!isShort && <Button label={s.day ? `Day: ${dayName(s.day)}` : 'Pick a day'} icon={<Icon icon={CalendarDaysIcon} size="sm" />} onClick={() => show('days')}>{s.day ? when(s.day * 86400, { day: 'numeric', month: 'short' }) : 'Day'}</Button>}
          <StackItem size="fill"><Button width="100%" label={s.playing ? 'Pause' : 'Play'} icon={<Icon icon={s.playing ? PauseIcon : PlayIcon} size="sm" />} isDisabled={!s.price || s.dayDone} onClick={() => (s.playing ? s.pause() : s.play())} /></StackItem>
          <StackItem size="fill"><Button width="100%" label="Next candle" icon={<Icon icon={ForwardIcon} size="sm" />} isDisabled={!s.price || s.dayDone} onClick={() => { s.pause(); s.next(); }}>Next</Button></StackItem>
        </HStack>
      )}
      {action}
    </>
  );
  return (
    <>
      {isShort ? (
        <HStack height="100%">
          <StackItem size="fill" style={{ minWidth: 0, position: 'relative' }}>{c.chart}</StackItem>
          <VStack width={300} gap={2} padding={2} vAlign="between" height="100%" style={{ overflowY: 'auto' }}><VStack gap={2}>{top}</VStack><VStack gap={2}>{bottom}</VStack></VStack>
        </HStack>
      ) : (
        <VStack height="100%" gap={2} padding={3}>
          {top}
          <StackItem size="fill" style={{ minHeight: 160, position: 'relative' }}>{c.chart}</StackItem>
          {bottom}
        </VStack>
      )}
      <BottomSheet {...props('stocks')} label="Choose a stock" height="tall" padding={0}><Watchlist onPick={close} /></BottomSheet>
      <BottomSheet {...props('order')} label="Place an order" height="tall" padding={0}><OrderPanel key={side} startSide={side} onDone={close} /></BottomSheet>
      <BottomSheet {...props('position')} label="Your open trade" height="hug" padding={0}><OrderPanel onDone={close} /></BottomSheet>
      <BottomSheet {...props('days')} label="Choose a day" padding={0}>
        <VStack gap={2} padding={4}>
          <HStack hAlign="between" vAlign="center"><Heading level={2}>Choose a day</Heading><Button label="Random day" icon={<Icon icon={ArrowPathRoundedSquareIcon} size="sm" />} onClick={() => { s.randomDay(); close(); }} /></HStack>
          <List>{s.days.map(d => <ListItem key={d} label={dayName(d)} isSelected={d === s.day} onClick={() => { s.setDay(d); close(); }} />)}</List>
        </VStack>
      </BottomSheet>
      <BottomSheet {...props('chart')} label="Chart settings" height="hug" padding={4}>
        <VStack gap={4}>
          <Heading level={2}>Chart settings</Heading>
          <Selector label="Chart type" width="100%" value={c.type} onChange={v => v && c.setType(v as ChartType)} options={CHART_TYPES} />
          {c.changesPrices && <Text type="supporting" color="secondary">{NOTE}</Text>}
          {s.interval !== '1d' && (
            <SegmentedControl layout="fill" label="Zoom" value={c.zoom} onChange={c.setZoom}>
              <SegmentedControlItem value="near" label="Close up" /><SegmentedControlItem value="days" label="Last 5 days" />
            </SegmentedControl>
          )}
          <VStack gap={2}><Text weight="medium">Lines on the chart</Text><HStack gap={2} wrap="wrap">{c.toggles}</HStack></VStack>
          {replay && (
            <VStack gap={2}><Text weight="medium">Replay speed</Text>
              <SegmentedControl layout="fill" label="Replay speed" value={s.speed} onChange={v => s.setSpeed(v)}>{SPEEDS.map(x => <SegmentedControlItem key={x.value} {...x} />)}</SegmentedControl>
            </VStack>
          )}
          <Button variant="primary" size="lg" width="100%" label="Done" onClick={close} />
        </VStack>
      </BottomSheet>
    </>
  );
}

export function Trade() {
  if (usePhone()) return <PhoneTrade />;
  return (
    <Layout height="fill"
      start={<LayoutPanel width={260} hasDivider padding={0} isScrollable={false} label="Watchlist"><Watchlist /></LayoutPanel>}
      content={<LayoutContent padding={0}><ChartArea /></LayoutContent>}
      end={<LayoutPanel width={310} hasDivider padding={0} label="Order"><OrderPanel /></LayoutPanel>} />
  );
}
