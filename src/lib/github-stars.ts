/**
 * Live GitHub star count for the hero's Star button and the press kit statistics.
 * Fetched on the server and cached temporarily.
 */

const REPO = 'aliasvault/aliasvault'
const SIX_HOURS = 60 * 60 * 6

/** Last known count, shown in the press kit statistics if the GitHub API can't be reached. */
export const GITHUB_STARS_FALLBACK = 3600

export async function getGitHubStars(): Promise<number | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}`, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'aliasvault-website' },
      next: { revalidate: SIX_HOURS },
      signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) return null
    const data = (await res.json()) as { stargazers_count?: unknown }
    return typeof data.stargazers_count === 'number' ? data.stargazers_count : null
  } catch {
    return null
  }
}

/** GitHub-style short count: 3612 → "3.6k", 950 → "950". */
export function formatStarCount(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(n)
}
