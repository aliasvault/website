/**
 * schema.org / JSON-LD builders.
 */
import type { ContentPost } from '@/lib/blog'
import type { HelpArticle } from '@/lib/help'
import { routing } from '@/i18n/routing'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.aliasvault.com'

const ORG = {
  '@type': 'Organization',
  '@id': `${BASE_URL}/#organization`,
  name: 'AliasVault',
  url: BASE_URL,
  logo: `${BASE_URL}/presskit/logo-1024.png`,
  sameAs: [
    'https://github.com/aliasvault/aliasvault',
    'https://x.com/AliasVault',
    'https://mastodon.social/@aliasvault',
    'https://www.youtube.com/@AliasVault',
    'https://www.facebook.com/aliasvault',
  ],
} as const

export function organizationJsonLd() {
  return { '@context': 'https://schema.org', ...ORG }
}

/** Site-wide Organization + WebSite graph, injected once in the locale layout. */
export function siteJsonLd(locale: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ORG,
      {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        name: 'AliasVault',
        url: BASE_URL,
        inLanguage: locale,
        publisher: { '@id': `${BASE_URL}/#organization` },
      },
    ],
  }
}

/** JSON-LD for a breadcrumb trail. Without an href, Google uses the URL of the page itself. */
export function breadcrumbJsonLd(crumbs: { label: string; href?: string }[], locale: string) {
  const prefix = locale === routing.defaultLocale ? '' : `/${locale}`
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(({ label, href }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: label,
      ...(href ? { item: `${BASE_URL}${prefix}${href === '/' ? '' : href}` } : {}),
    })),
  }
}

/** A question with a plain-text answer. */
export interface FaqJsonLdItem {
  question: string
  answer: string
}

function faqPage(faq: FaqJsonLdItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }
}

/** JSON-LD for the /faq page: one FAQPage with every published question (plain-text answers). */
export function faqPageJsonLd({ items, url, locale }: { items: FaqJsonLdItem[]; url: string; locale: string }) {
  return { '@context': 'https://schema.org', ...faqPage(items), url, inLanguage: locale }
}

/**
 * Full JSON-LD @graph for a Help article page.
 */
export function articleJsonLd({
  article,
  url,
  locale,
}: {
  article: HelpArticle
  url: string
  locale: string
}) {
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Article',
      headline: article.seoTitle || article.title,
      description: article.summary || article.description,
      inLanguage: locale,
      url,
      mainEntityOfPage: url,
      ...(article.published ? { datePublished: article.published } : {}),
      ...(article.updated || article.published ? { dateModified: article.updated || article.published } : {}),
      author: { '@type': 'Organization', name: 'AliasVault' },
      publisher: ORG,
    },
  ]
  if (article.faq.length) {
    graph.push(faqPage(article.faq.map((f) => ({ question: f.question, answer: f.answerText }))))
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

/** JSON-LD for a blog post: BlogPosting and, when it has one, its FAQ. */
export function blogPostJsonLd({ post, url, locale }: { post: ContentPost; url: string; locale: string }) {
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      inLanguage: locale,
      url,
      mainEntityOfPage: url,
      ...(post.date ? { datePublished: post.date } : {}),
      ...(post.image ? { image: new URL(post.image, BASE_URL).href } : {}),
      author: { '@type': 'Person', name: post.author.name },
      publisher: ORG,
    },
  ]
  if (post.faq.length) {
    graph.push(faqPage(post.faq.map((f) => ({ question: f.question, answer: f.answerText }))))
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

/** JSON-LD for a section landing page: ItemList of articles. */
export function sectionJsonLd({
  articles,
  baseUrlForArticle,
}: {
  articles: { slug: string; title: string }[]
  baseUrlForArticle: (slug: string) => string
}) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ItemList',
        itemListElement: articles.map((a, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: a.title,
          url: baseUrlForArticle(a.slug),
        })),
      },
    ],
  }
}

/** Serialize for a <script type="application/ld+json"> tag. */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
