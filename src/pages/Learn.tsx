import { useEffect } from 'react';
import { Navigate, useNavigate, useOutletContext, useParams } from 'react-router-dom';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Grid } from '@astryxdesign/core/Grid';
import { Card } from '@astryxdesign/core/Card';
import { ClickableCard } from '@astryxdesign/core/ClickableCard';
import { Text } from '@astryxdesign/core/Text';
import { Heading } from '@astryxdesign/core/Heading';
import { Button } from '@astryxdesign/core/Button';
import { Icon } from '@astryxdesign/core/Icon';
import { ProgressBar } from '@astryxdesign/core/ProgressBar';
import { List, ListItem } from '@astryxdesign/core/List';
import { StackItem } from '@astryxdesign/core/Stack';
import { useMediaQuery } from '@astryxdesign/core/hooks';
import { usePhone } from '../lib/usePhone';
import { BuildingLibraryIcon, ArrowsRightLeftIcon, ChartBarIcon, EyeIcon, BanknotesIcon, ShieldCheckIcon, ClockIcon, BuildingOffice2Icon, ScaleIcon, DevicePhoneMobileIcon, TicketIcon } from '@heroicons/react/24/outline';
import { LESSONS, MODULES } from '../learn/lessons';

export interface Progress { done: string[]; markDone: (slug: string) => void }
const ICONS = [BuildingLibraryIcon, ArrowsRightLeftIcon, DevicePhoneMobileIcon, ChartBarIcon, ClockIcon, EyeIcon, BanknotesIcon, BuildingOffice2Icon, TicketIcon, ScaleIcon, ShieldCheckIcon];

export function LearnHome() {
  const { done } = useOutletContext<Progress>();
  const next = LESSONS.find(l => !done.includes(l.slug)) ?? LESSONS[0];
  if (usePhone()) return (
    <VStack gap={5} padding={4}>
      <VStack gap={1}>
        <Heading level={1}>Learn the market</Heading>
        <Text color="secondary">{LESSONS.length} short pages, each with a picture or something to try.</Text>
      </VStack>
      <Card padding={4}>
        <VStack gap={3}>
          <ProgressBar label="Lessons done" value={done.length} max={LESSONS.length} hasValueLabel formatValueLabel={(v, m) => `${v} of ${m}`} />
          <Button variant="primary" size="lg" width="100%" label={done.length ? `Continue: ${next.title}` : 'Start the first lesson'} href={`/learn/${next.slug}`} />
        </VStack>
      </Card>
      <List hasDividers>
        {MODULES.map((m, i) => {
          const n = m.lessons.filter(l => done.includes(l.slug)).length;
          return <ListItem key={m.id} label={m.title} description={m.about} href={`/learn/${(m.lessons.find(l => !done.includes(l.slug)) ?? m.lessons[0]).slug}`}
            startContent={<Icon icon={ICONS[i]} size="lg" color="accent" />}
            endContent={n === m.lessons.length ? <Icon icon="check" size="sm" color="success" /> : <Text type="supporting" color="secondary" hasTabularNumbers>{n}/{m.lessons.length}</Text>} />;
        })}
      </List>
    </VStack>
  );
  return (
    <VStack gap={6} padding={6} maxWidth={1080} width="100%" style={{ marginInline: 'auto' }}>
      <HStack hAlign="between" vAlign="end" gap={4} wrap="wrap">
        <VStack gap={1}>
          <Heading level={1}>Learn the market</Heading>
          <Text color="secondary">{LESSONS.length} short pages, each with a picture or something to try.</Text>
        </VStack>
        <Button variant="primary" size="lg" label={done.length ? `Continue: ${next.title}` : 'Start the first lesson'} href={`/learn/${next.slug}`} />
      </HStack>
      <Grid columns={{ minWidth: 280, max: 3 }} gap={4}>
        {MODULES.map((m, i) => {
          const n = m.lessons.filter(l => done.includes(l.slug)).length;
          return (
            <ClickableCard key={m.id} label={m.title} padding={5} href={`/learn/${(m.lessons.find(l => !done.includes(l.slug)) ?? m.lessons[0]).slug}`}>
              <VStack gap={3}>
                <Icon icon={ICONS[i]} size="lg" color="accent" />
                <VStack gap={1}><Heading level={2}>{m.title}</Heading><Text color="secondary">{m.about}</Text></VStack>
                <ProgressBar label={`${n} of ${m.lessons.length} done`} value={n} max={m.lessons.length} />
              </VStack>
            </ClickableCard>
          );
        })}
      </Grid>
    </VStack>
  );
}

export function LessonPage() {
  const { slug } = useParams(), go = useNavigate(), { markDone } = useOutletContext<Progress>();
  const isPhone = usePhone(), isNarrow = useMediaQuery('(max-width: 700px)');
  const i = LESSONS.findIndex(l => l.slug === slug), l = LESSONS[i], prev = LESSONS[i - 1], next = LESSONS[i + 1];
  useEffect(() => { if (l) document.title = `${l.title} | Nifty Practice`; return () => { document.title = 'Nifty Practice'; }; }, [l]);
  if (!l) return <Navigate to="/learn" replace />;
  const at = l.module.lessons.findIndex(x => x.slug === slug) + 1;
  const finish = () => { markDone(l.slug); go(next ? `/learn/${next.slug}` : '/trade'); };
  const page = (
    <VStack key={l.slug} gap={isPhone ? 4 : 5} padding={isPhone ? 4 : 6} maxWidth={1120} width="100%" style={{ marginInline: 'auto' }}>
      <VStack gap={1}>
        <Text type="supporting" color="secondary">{l.module.title}, {at} of {l.module.lessons.length}</Text>
        <Heading level={1}>{l.title}</Heading>
      </VStack>
      {l.wide ? l.visual : (
        <Grid columns={isNarrow ? 1 : 2} gap={isPhone ? 5 : 6} align="start">
          <Card padding={isPhone ? 3 : 5}>{l.visual}</Card>
          <VStack gap={5}>
            {l.points.map(([h, t]) => <VStack key={h} gap={1}><Heading level={2}>{h}</Heading><Text type="large" weight="normal" as="p">{t}</Text></VStack>)}
            {l.tryIt && <HStack><Button label="Try it in the simulator" href="/trade" width={isPhone ? '100%' : undefined} /></HStack>}
          </VStack>
        </Grid>
      )}
      {!isPhone && <HStack hAlign="between" gap={3} wrap="wrap">
        {prev ? <Button variant="ghost" label={prev.title} icon={<Icon icon="chevronLeft" size="sm" />} href={`/learn/${prev.slug}`} /> : <Text> </Text>}
        <Button variant="primary" label={next ? `Next: ${next.title}` : 'Finish and go to Trade'} endContent={<Icon icon="chevronRight" size="sm" color="inherit" />}
          onClick={finish} />
      </HStack>}
    </VStack>
  );
  if (!isPhone) return page;
  return (
    <VStack minHeight="100%">
      <StackItem size="fill">{page}</StackItem>
      <HStack gap={2} padding={3} style={{ position: 'sticky', bottom: 0, zIndex: 1, background: 'var(--color-background-surface)', borderTop: 'var(--border-width) solid var(--color-border)' }}>
        <Button size="lg" label="Back" icon={<Icon icon="chevronLeft" size="sm" />} href={prev ? `/learn/${prev.slug}` : '/learn'} />
        <StackItem size="fill" style={{ minWidth: 0 }}><Button size="lg" width="100%" variant="primary" label={next ? 'Next' : 'Finish'} endContent={<Icon icon="chevronRight" size="sm" color="inherit" />} onClick={finish} /></StackItem>
      </HStack>
    </VStack>
  );
}
