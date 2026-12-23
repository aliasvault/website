import { getPayloadClient } from '@/payload/client'
import { lexicalToMarkdown } from '@/lib/lexical'

/** A published page from the Payload `pages` collection. */
export interface ContentPage {
  id: string | number
  title: string
  /** Day of the current revision in the page's language, e.g. "October 2, 2026"; empty when not set. */
  lastUpdated: string
  /** Lexical rich text. */
  content: unknown
}

/** Long date of a day-only Payload date in the given language, in Dutch time like the other CMS dates. */
function formatDay(value: unknown, locale: string): string {
  if (!value) return ''
  const date = new Date(String(value))
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat(locale === 'nl' ? 'nl-NL' : 'en-US', { dateStyle: 'long', timeZone: 'Europe/Amsterdam' }).format(date)
}

/** The published page with this slug; a language without its own text gets the English text. */
export async function getPageBySlug(slug: string, locale: string): Promise<ContentPage | null> {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'pages',
    locale: locale === 'nl' ? 'nl' : 'en',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
    // Access control limits anonymous requests to published pages.
    overrideAccess: false,
  })
  const doc = res.docs[0]
  if (!doc) return null
  return { id: doc.id, title: doc.title, lastUpdated: formatDay(doc.lastUpdated, locale), content: doc.content }
}

/**
 * Response for a page's `.md` URL: Markdown with title and revision date, absolute links and open CORS. The
 * AliasVault apps fetch it cross-origin, e.g. to show the terms during registration.
 */
export async function pageMarkdownResponse(slug: string): Promise<Response> {
  const page = await getPageBySlug(slug, 'en')
  if (!page) return new Response('Not found', { status: 404 })

  const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || 'https://www.aliasvault.com').replace(/\/$/, '')
  const body = lexicalToMarkdown(page.content).replace(/\]\(\//g, `](${baseUrl}/`)
  const markdown = [`# ${page.title}`, '', `*Last updated: ${page.lastUpdated}*`, '', body, ''].join('\n')

  return new Response(markdown, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
