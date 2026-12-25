import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral/built';
import { tokens } from './tokens';

// Bigger touch targets and text for phones and small tablets. 16px inputs also stop iPhones zooming in.
export const niftyPhoneTheme = defineTheme({
  name: 'nifty-phone',
  extends: neutralTheme,
  tokens: {
    ...tokens,
    '--size-element-sm': '40px', '--size-element-md': '44px', '--size-element-lg': '48px',
    '--font-size-base': '1rem', '--font-size-sm': '0.8125rem',
  },
});
