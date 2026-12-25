import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral/built';

export const niftyTheme = defineTheme({
  name: 'nifty',
  extends: neutralTheme,
  tokens: {
    '--color-accent': ['#1F55C4', '#8FB2FF'],
    '--color-on-accent': ['#FFFFFF', '#0B1733'],
    '--color-text-accent': ['#1F55C4', '#8FB2FF'],
    '--color-icon-accent': ['#1F55C4', '#8FB2FF'],
    '--color-accent-muted': ['#E6EDFB', '#1D2B4D'],
    '--color-text-green': ['#137A45', '#6FD39B'],
    '--color-text-red': ['#BE322C', '#FF9A92'],
    '--color-data-categorical-green': ['#1B9A5F', '#3DBE83'],
    '--color-data-categorical-red': ['#D9453F', '#F0706A'],
  },
});
