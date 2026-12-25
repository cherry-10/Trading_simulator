import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import { useEffect, useState, type Ref } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link as RouterLink, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { Theme } from '@astryxdesign/core/theme';
import { LinkProvider } from '@astryxdesign/core/Link';
import { LayerProvider } from '@astryxdesign/core/Layer';
import { AppShell } from '@astryxdesign/core/AppShell';
import { TopNav, TopNavHeading, TopNavItem } from '@astryxdesign/core/TopNav';
import { SideNav, SideNavItem, SideNavSection } from '@astryxdesign/core/SideNav';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { StackItem } from '@astryxdesign/core/Stack';
import { Text } from '@astryxdesign/core/Text';
import { Icon } from '@astryxdesign/core/Icon';
import { IconButton } from '@astryxdesign/core/IconButton';
import { ProgressBar } from '@astryxdesign/core/ProgressBar';
import { useToast } from '@astryxdesign/core/Toast';
import { MoonIcon, SunIcon } from '@heroicons/react/24/outline';
import '@astryxdesign/theme-neutral/fonts.css';
import './nifty.css';
import './nifty-phone.css';
import { niftyTheme } from './nifty.js';
import { niftyPhoneTheme } from './nifty-phone.js';
import { usePhone, useShort } from './lib/usePhone';
import { BottomTabs } from './components/BottomTabs';
import { useSession } from './lib/session';
import { rs } from './lib/format';
import { LESSONS, MODULES, readDone, saveDone } from './learn/lessons';
import { Trade } from './pages/Trade';
import { Journal } from './pages/Journal';
import { LearnHome, LessonPage } from './pages/Learn';

type ColorMode = 'light' | 'dark';
const AppLink = ({ href, ref, ...p }: any & { ref?: Ref<HTMLAnchorElement> }) =>
  href?.startsWith('/') ? <RouterLink to={href} ref={ref} {...p} /> : <a href={href} ref={ref} {...p} />;

function Shell({ mode, setMode }: { mode: ColorMode; setMode: (m: ColorMode) => void }) {
  const isPhone = usePhone(), isShort = useShort();
  const s = useSession(), toast = useToast(), { pathname } = useLocation();
  const [done, setDone] = useState(readDone);
  const markDone = (slug: string) => setDone(d => { const n = d.includes(slug) ? d : [...d, slug]; saveDone(n); return n; });
  useEffect(() => { s.notify = body => toast({ body, uniqueID: 'session' }); s.start(); }, [toast]);
  const learning = pathname.startsWith('/learn'), here = LESSONS.find(l => pathname === `/learn/${l.slug}`);
  // Stop the replay while another page is open, so candles don't pass unseen.
  useEffect(() => { if (pathname !== '/trade') s.pause(); }, [pathname]);
  return (
    <AppShell contentPadding={0} height="fill" mobileNav={isPhone && !here ? false : undefined} hiddenRegions={isShort && pathname === '/trade' ? ['topNav'] : undefined}
      topNav={
        <TopNav heading={<TopNavHeading heading="Nifty Practice" headingHref="/trade" logo={<img src="/icon.svg" alt="" width="24" height="24" />} />}
          startContent={isPhone ? undefined : <>
            <TopNavItem label="Trade" href="/trade" isSelected={pathname === '/trade'} />
            <TopNavItem label="Learn" href="/learn" isSelected={learning} />
            <TopNavItem label="Journal" href="/journal" isSelected={pathname === '/journal'} />
          </>}
          endContent={
            <HStack gap={3} vAlign="center">
              <VStack hAlign="end">
                <Text type="supporting" color="secondary">{s.mode === 'live' ? 'Live account' : 'Replay account'}</Text>
                <Text weight="semibold" hasTabularNumbers>{rs(s.account.cash + (s.open?.gross ?? 0))}</Text>
              </VStack>
              <IconButton variant="ghost" label={mode === 'dark' ? 'Use light colors' : 'Use dark colors'} icon={<Icon icon={mode === 'dark' ? SunIcon : MoonIcon} size="sm" />} onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')} />
            </HStack>
          } />
      }
      sideNav={here ? (
        <SideNav topContent={<ProgressBar label="Lessons done" value={done.length} max={LESSONS.length} hasValueLabel formatValueLabel={(v, m) => `${v} of ${m}`} />}>
          <SideNavSection title="Lessons" isHeaderHidden>
            {MODULES.map(m => (
              <SideNavItem key={m.id + (here.module.id === m.id)} label={m.title} collapsible={{ defaultIsCollapsed: here.module.id !== m.id }}>
                {m.lessons.map(l => <SideNavItem key={l.slug} size="sm" label={l.title} href={`/learn/${l.slug}`} isSelected={here.slug === l.slug}
                  endContent={done.includes(l.slug) ? <Icon icon="check" size="xsm" color="success" /> : undefined} />)}
              </SideNavItem>
            ))}
          </SideNavSection>
        </SideNav>
      ) : undefined}>
      {isPhone ? (
        <VStack height="100%">
          <StackItem key={pathname} size="fill" style={{ minHeight: 0, overflowY: 'auto', overflowX: 'hidden' }}><Outlet context={{ done, markDone }} /></StackItem>
          <BottomTabs />
        </VStack>
      ) : <Outlet context={{ done, markDone }} />}
    </AppShell>
  );
}

function App() {
  const isPhone = usePhone();
  const [mode, setMode] = useState<ColorMode>(() => (localStorage.getItem('nifty-colors') as ColorMode) || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  return (
    <Theme theme={isPhone ? niftyPhoneTheme : niftyTheme} mode={mode}>
      <LayerProvider toast={{ position: isPhone ? 'topEnd' : 'bottomEnd' }}><LinkProvider component={AppLink}>
        <BrowserRouter>
          <Routes>
            <Route element={<Shell mode={mode} setMode={m => { localStorage.setItem('nifty-colors', m); setMode(m); }} />}>
              <Route path="/trade" element={<Trade />} />
              <Route path="/learn" element={<LearnHome />} />
              <Route path="/learn/:slug" element={<LessonPage />} />
              <Route path="/journal" element={<Journal />} />
              <Route path="*" element={<Navigate to="/trade" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </LinkProvider></LayerProvider>
    </Theme>
  );
}
createRoot(document.getElementById('root')!).render(<App />);
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  // On the first visit prices load before the offline helper is ready, so ask for them once more to save them.
  if (!navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener('controllerchange', () => {
    for (const e of performance.getEntriesByType('resource')) if (/range=(60|28)d/.test(e.name)) fetch(e.name).catch(() => {});
  }, { once: true });
  navigator.serviceWorker.register('/sw.js').catch(() => { /* the app still works online */ });
}
