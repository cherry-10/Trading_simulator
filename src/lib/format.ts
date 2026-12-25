export const rs = (n: number, d = 2) =>
  (n < 0 ? '−\u2060' : '') + '₹' + Math.abs(n).toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d });
export const signed = (n: number, d = 2) => (n > 0 ? '+' : '') + rs(n, d);
export const when = (t: number, o: Intl.DateTimeFormatOptions) =>
  new Date(t * 1000).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', ...o });
export const upDown = (n: number) =>
  n > 0 ? 'var(--color-text-green)' : n < 0 ? 'var(--color-text-red)' : 'var(--color-text-primary)';
