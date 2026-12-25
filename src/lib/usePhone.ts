import { useMediaQuery } from '@astryxdesign/core/hooks';
/** Phones in both directions, and small tablets. */
export const usePhone = () => useMediaQuery('(max-width: 1000px)');
/** A phone held sideways, where height is scarce. */
export const useShort = () => useMediaQuery('(max-width: 1000px) and (max-height: 500px)');
