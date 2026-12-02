/**
 * Headline usage numbers, shown in the homepage ratings section and on the press kit
 * (Statistics). When updating, also update `statistics.description` in the message
 * files, which states the month, and the store ratings in src/lib/store-ratings.ts.
 * GitHub stars are fetched live (src/lib/github-stars.ts).
 */
export const USAGE_STATS = {
  cloudRegistrations: '25k+',
  selfHostedDownloads: '500k+',
  emailAliasesCreated: '150k+',
} as const

/** Month the numbers above were taken (YYYY-MM). */
export const USAGE_STATS_AS_OF = '2026-12'
