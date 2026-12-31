import { RichText as PayloadRichText } from '@payloadcms/richtext-lexical/react'
import ClickableImage from '@/components/MDX/ClickableImage'
import { GitHubRelease } from '@/components/Common/GitHubRelease'
import CodeBlock from '@/components/Common/CodeBlock'
import CtaBlock, { CtaButton } from '@/components/Common/CtaBlock'
import { isAllowedCtaUrl } from '@/payload/blocks/CallToActionBlock'
import Card from '@/components/Common/Card'
import { headingId, transformCodeBlocks } from '@/lib/lexical'

/**
 * Renders Payload Lexical content using the site theme.
 *
 * Custom converters:
 * - `upload` nodes render the ClickableImage lightbox (src resolved to the
 *   static /uploads/<filename> path, with caption).
 * - `githubRelease` blocks render the live GitHubRelease download widget.
 * - `callToAction` blocks render a theme button, or a CtaBlock card with a title.
 * - `stats`, `callout` and `quote` blocks break up longer articles.
 * - `codeblock` nodes (synthesised from literal ```fences``` by
 *   transformCodeBlocks) render the styled CodeBlock component.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function headingText(node: any): string {
  if (typeof node?.text === 'string') return node.text
  if (Array.isArray(node?.children)) return node.children.map(headingText).join('')
  return ''
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const jsxConverters = ({ defaultConverters }: any) => ({
  ...defaultConverters,
  // Inject a stable anchor id on h2/h3 so the "On this page" TOC can link to
  // them (id slug matches extractHeadings() in lib/lexical). Other tags keep
  // default rendering; .rich-text CSS styles by element so nothing else changes.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  heading: ({ node, nodesToJSX }: any) => {
    const Tag = (node?.tag || 'h2') as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
    const children = nodesToJSX({ nodes: node?.children })
    const id = Tag === 'h2' || Tag === 'h3' ? headingId(headingText(node)) : undefined
    return <Tag id={id}>{children}</Tag>
  },
  // Styled code block synthesised from raw Markdown fences (see lib/lexical).
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  codeblock: ({ node }: any) => <CodeBlock code={node?.code ?? ''} language={node?.language} />,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  upload: ({ node }: any) => {
    const doc = node?.value
    if (!doc || typeof doc !== 'object') return null
    const src = doc.filename ? `/uploads/${doc.filename}` : doc.url
    if (!src) return null
    const caption = node.fields?.caption || doc.alt || ''
    const alt = doc.alt || caption || ''
    // Wrapped in .rich-text-embed so the .rich-text img margins don't stack on
    // the component's own card spacing (it brings its own mb-8).
    return (
      <div className="rich-text-embed">
        <ClickableImage src={src} alt={alt} caption={caption} />
      </div>
    )
  },
  blocks: {
    // Wrapped in .rich-text-embed so the .rich-text prose margins don't leak
    // into the component's own h2/h3/p (it brings its own spacing).
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    githubRelease: ({ node }: any) => (
      <div className="rich-text-embed">
        <GitHubRelease version={node?.fields?.version || 'latest'} />
      </div>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    callToAction: ({ node }: any) => {
      const { label, url, title, description } = node?.fields ?? {}
      if (!label || !isAllowedCtaUrl(url)) return null
      const href = url.trim()
      // Files such as PDFs have no language prefix and open in a new tab too.
      const external = !href.startsWith('/') || /\.[a-z0-9]+$/i.test(href)
      return (
        <div className="rich-text-embed my-8">
          {title ? (
            <CtaBlock
              title={title}
              description={description}
              buttonLabel={label}
              href={href}
              external={external}
              variant="highlight"
            />
          ) : (
            <CtaButton label={label} href={href} external={external} size="lg" />
          )}
        </div>
      )
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    stats: ({ node }: any) => (
      <Card as="ul" className="rich-text-embed my-8 flex list-none flex-col gap-6 text-center sm:flex-row sm:gap-4">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        {(node?.fields?.items ?? []).map((item: any, i: number) => (
          <li key={item.id ?? i} className="flex-1">
            <span className="block text-4xl font-bold leading-tight text-primary">{item.value}</span>
            <span className="mt-1 block text-base font-semibold leading-snug text-black dark:text-white">{item.label}</span>
            {item.note && <span className="mt-1 block text-sm leading-snug">{item.note}</span>}
          </li>
        ))}
      </Card>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    callout: ({ node }: any) => (
      <Card variant="highlight" className="rich-text-embed my-8">
        {node?.fields?.title && (
          <p className="!mb-2 text-lg font-semibold text-black dark:text-white">{node.fields.title}</p>
        )}
        <RichText data={node?.fields?.content} className="faq-answer" />
      </Card>
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    quote: ({ node }: any) => (
      <figure className="rich-text-embed my-10 border-l-4 border-primary pl-6">
        <blockquote className="border-0 bg-transparent p-0 text-xl font-medium not-italic leading-relaxed text-black dark:text-white sm:text-2xl sm:leading-relaxed">
          &ldquo;{node?.fields?.text}&rdquo;
        </blockquote>
        {node?.fields?.source && (
          <figcaption className="mt-3 text-sm text-body-color dark:text-body-color-dark">{node.fields.source}</figcaption>
        )}
      </figure>
    ),
  },
})

export default function RichText({ data, className = 'rich-text max-w-none' }: { data: unknown; className?: string }) {
  if (!data) return null
  // Fold any literal ```fenced``` paragraphs into real code-block nodes first.
  const prepared = transformCodeBlocks(data)
  return (
    <PayloadRichText
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      data={prepared as any}
      converters={jsxConverters}
      className={className}
    />
  )
}
