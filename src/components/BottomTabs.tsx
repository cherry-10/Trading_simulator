import { Link, useLocation } from 'react-router-dom';
import { Icon } from '@astryxdesign/core/Icon';
import { Text } from '@astryxdesign/core/Text';
import { HStack } from '@astryxdesign/core/HStack';
import { Stack } from '@astryxdesign/core/Stack';
import { ArrowTrendingUpIcon, AcademicCapIcon, ClipboardDocumentListIcon } from '@heroicons/react/24/outline';
import { ArrowTrendingUpIcon as TradeOn, AcademicCapIcon as LearnOn, ClipboardDocumentListIcon as JournalOn } from '@heroicons/react/24/solid';
import { useShort } from '../lib/usePhone';

const TABS = [['/trade', 'Trade', ArrowTrendingUpIcon, TradeOn], ['/learn', 'Learn', AcademicCapIcon, LearnOn], ['/journal', 'Journal', ClipboardDocumentListIcon, JournalOn]] as const;

export function BottomTabs() {
  const { pathname } = useLocation(), isShort = useShort();
  return (
    <nav aria-label="Main" style={{ flexShrink: 0, borderTop: 'var(--border-width) solid var(--color-border)', background: 'var(--color-background-surface)', paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <HStack>
        {TABS.map(([to, label, off, on]) => {
          const isOn = pathname.startsWith(to);
          return (
            <Link key={to} to={to} aria-current={isOn ? 'page' : undefined} style={{ flex: 1, textDecoration: 'none', color: isOn ? 'var(--color-text-accent)' : 'var(--color-text-secondary)' }}>
              <Stack direction={isShort ? 'horizontal' : 'vertical'} hAlign="center" vAlign="center" gap={isShort ? 2 : 0.5} minHeight="var(--size-element-lg)" paddingBlock={isShort ? 0 : 1.5}>
                <Icon icon={isOn ? on : off} size="md" color="inherit" />
                <Text type="supporting" color="inherit" weight={isOn ? 'semibold' : 'medium'}>{label}</Text>
              </Stack>
            </Link>
          );
        })}
      </HStack>
    </nav>
  );
}
