/** Safe for browser code. Keep price data out of this file: it stays in umrah-packages.ts on the server. */
export const umrahDurations = [10, 15, 20] as const;

export function umrahQuoteUrl(packageName: string) {
  return `/umrah-packages/book?package=${encodeURIComponent(packageName)}`;
}
