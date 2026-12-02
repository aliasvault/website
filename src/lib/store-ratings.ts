/**
 * App store ratings for the homepage (hero rating line and the ratings section).
 *
 * Static: copy them from the store pages whenever the usage numbers in
 * src/lib/usage-stats.ts are updated, so the "figures as of {month}" footnote
 * (USAGE_STATS_AS_OF) is true for both. Apple only allows showing a rating that is
 * current, so keep this on a regular schedule (e.g. monthly).
 */

export type StoreKey = 'appStore' | 'googlePlay' | 'chrome' | 'firefox'

export interface StoreRating {
  key: StoreKey
  name: string
  rating: number
  count: number
}

export interface StoreRatings {
  stores: StoreRating[]
  /** Weighted by number of ratings per store. */
  average: number
  count: number
}

/**
 * Last checked 2026-12-02. App Store ratings are per country: the English page uses
 * the US store (apps.apple.com/us/app/id6745490915), the Dutch page the NL store.
 */
const RATINGS = {
  appStore: { en: { rating: 4.87, count: 15 }, nl: { rating: 5, count: 10 } },
  googlePlay: { rating: 4.6, count: 109 },
  chrome: { rating: 4.9, count: 18 },
  firefox: { rating: 5, count: 20 },
}

export function getStoreRatings(locale: string): StoreRatings {
  const stores: StoreRating[] = [
    { key: 'appStore', name: 'App Store', ...RATINGS.appStore[locale === 'nl' ? 'nl' : 'en'] },
    { key: 'googlePlay', name: 'Google Play', ...RATINGS.googlePlay },
    { key: 'chrome', name: 'Chrome Web Store', ...RATINGS.chrome },
    { key: 'firefox', name: 'Firefox Add-ons', ...RATINGS.firefox },
  ]

  const count = stores.reduce((sum, s) => sum + s.count, 0)
  const average = stores.reduce((sum, s) => sum + s.rating * s.count, 0) / count
  return { stores, average, count }
}
