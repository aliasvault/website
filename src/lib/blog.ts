import { getPayloadClient } from '@/payload/client'
import type { User } from '@/payload-types'
import { resolveAuthor, type ResolvedAuthor } from './authors'
import { lexicalToMarkdown } from './lexical'
import { articleFaqMarkdown, mapArticleFaq, type ArticleFaqItem } from './article-faq'

export interface ContentPost {
  /** Payload document id, used for the editor-only "Edit in admin" link. */
  id: string | number
  type: 'blog' | 'news'
  slug: string
  title: string
  description: string
  date: string
  image?: string
  /** Blog only: 'full' = no sidebar (news-style), omit or 'default' = with sidebar */
  layout?: 'default' | 'full'
  /** Resolved from the stored author key via src/lib/authors.ts. */
  author: ResolvedAuthor
  tags: string[]
  content: unknown
  /** Blog only: Q&A pairs shown below the article. */
  faq: ArticleFaqItem[]
}

/**
 * Resolve a Media upload field to a same-origin /uploads/<filename> path that
 * next/image accepts. Accepts a populated media doc (depth >= 1), a bare id, or
 * a string path.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mediaUrl(value: any): string | undefined {
  if (!value) return undefined
  if (typeof value === 'string') return value
  if (typeof value === 'object' && value.filename) return `/uploads/${value.filename}`
  return undefined
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapPost(doc: any, type: 'blog' | 'news', locale: string): ContentPost {
  return {
    id: doc.id,
    type,
    slug: doc.slug,
    title: doc.title,
    description: doc.description ?? '',
    date: doc.date ? String(doc.date).slice(0, 10) : '',
    image: mediaUrl(doc.image),
    layout: doc.layout ?? undefined,
    author: resolveAuthor(doc.author, locale),
    tags: Array.isArray(doc.tags) ? doc.tags : [],
    content: doc.content,
    faq: mapArticleFaq(doc.faq),
  }
}

async function findAll(collection: 'posts' | 'news', locale: string): Promise<ContentPost[]> {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection,
    locale: locale as 'en' | 'nl',
    where: { _status: { equals: 'published' } },
    sort: '-date',
    limit: 1000,
    depth: 1,
    overrideAccess: false,
    // List view only select card field instead of rendering full body.
    select: {
      slug: true,
      title: true,
      description: true,
      date: true,
      image: true,
      layout: true,
      author: true,
      tags: true,
    },
  })
  return res.docs.map((d) => mapPost(d, collection === 'posts' ? 'blog' : 'news', locale))
}

async function findBySlug(
  collection: 'posts' | 'news',
  slug: string,
  locale: string,
  { draft = false, user = null }: { draft?: boolean; user?: User | null } = {},
): Promise<ContentPost | null> {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection,
    locale: locale as 'en' | 'nl',
    draft,
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 2,
    overrideAccess: false,
    user,
  })
  const doc = res.docs[0]
  return doc ? mapPost(doc, collection === 'posts' ? 'blog' : 'news', locale) : null
}

export async function getAllBlogPosts(locale: string = 'en'): Promise<ContentPost[]> {
  return findAll('posts', locale)
}

export async function getAllNewsPosts(locale: string = 'en'): Promise<ContentPost[]> {
  return findAll('news', locale)
}

export async function getAllBlogAndNewsPosts(locale: string = 'en'): Promise<ContentPost[]> {
  const [blog, news] = await Promise.all([findAll('posts', locale), findAll('news', locale)])
  return [...blog, ...news].sort((a, b) => (a.date < b.date ? 1 : -1))
}

/**
 * Clean Markdown twin of a blog/news post — title, summary blockquote, a meta
 * line, then the body. Served at `/blog/<slug>.md` and `/news/<slug>.md` for
 * LLM crawlers (the body without site layout).
 */
export function contentPostToMarkdown(post: ContentPost): string {
  const parts: string[] = [`# ${post.title}`, '']
  if (post.description) parts.push(`> ${post.description}`, '')
  const meta: string[] = []
  if (post.author?.name) meta.push(`*By ${post.author.name}*`)
  if (post.date) meta.push(`*Published: ${post.date}*`)
  if (post.tags?.length) meta.push(`*Tags: ${post.tags.join(', ')}*`)
  parts.push(...meta, '', '---', '', lexicalToMarkdown(post.content))
  if (post.faq.length) parts.push('', articleFaqMarkdown(post.faq))
  return parts.join('\n')
}

export async function getBlogPostBySlug(
  slug: string,
  locale: string = 'en',
  opts: { draft?: boolean; user?: User | null } = {},
): Promise<ContentPost | null> {
  return findBySlug('posts', slug, locale, opts)
}

export async function getNewsBySlug(
  slug: string,
  locale: string = 'en',
  opts: { draft?: boolean; user?: User | null } = {},
): Promise<ContentPost | null> {
  return findBySlug('news', slug, locale, opts)
}

export async function getBlogPostsByTag(tag: string, locale: string = 'en'): Promise<ContentPost[]> {
  const all = await getAllBlogAndNewsPosts(locale)
  return all.filter((post) => post.tags.includes(tag))
}
