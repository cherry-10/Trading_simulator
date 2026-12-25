import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral/built';
import { tokens } from './tokens';

export const niftyTheme = defineTheme({
  name: 'nifty',
  extends: neutralTheme,
  tokens,
});
