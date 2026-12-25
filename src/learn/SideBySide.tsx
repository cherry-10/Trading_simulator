import type { ReactNode } from 'react';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { StackItem } from '@astryxdesign/core/Stack';
import { usePhone } from '../lib/usePhone';

/** Picture above the text on a wide screen, and beside it on a phone so pages stay short. */
export const SideBySide = ({ picture, children }: { picture: ReactNode; children: ReactNode }) => usePhone()
  ? <HStack gap={3} vAlign="center"><VStack width="36%" style={{ flexShrink: 0 }}>{picture}</VStack><StackItem size="fill"><VStack gap={1}>{children}</VStack></StackItem></HStack>
  : <VStack gap={2}>{picture}{children}</VStack>;
