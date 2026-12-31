import { getBlogPostBySlug, getAllBlogPosts } from '@/lib/blog'
import { notFound } from 'next/navigation'
import AdminEditButton from '@/components/Common/AdminEditButton'
import { Metadata } from 'next'
import RichText from '@/components/Lexical/RichText'
import ArticleHeader from '@/components/Blog/ArticleHeader'
import ArticleFaq from '@/components/Blog/ArticleFaq'
import RelatedPost from '@/components/Blog/RelatedPost'
import TagButton from '@/components/Blog/TagButton'
import { getTranslations } from 'next-intl/server'
import { generatePageSEOMetadata } from '@/lib/seo-utils'
import { blogPostJsonLd, jsonLdScript } from '@/lib/jsonLd'
import { routing } from '@/i18n/routing'

// Post content lives in the Payload database (runtime-only), so render on demand
// at request time rather than prerendering at build.
export const dynamic = 'force-dynamic'

interface BlogPostPageProps {
  params: Promise<{
    slug: string
    locale: string
  }>
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug, locale } = await params
  const post = await getBlogPostBySlug(slug, locale)

  if (!post) {
    return {
      title: 'Post Not Found',
      description: 'The requested blog post could not be found.',
    }
  }

  const imageUrl = post.image ? post.image : '/images/blog/post-placeholder.jpg'

  return generatePageSEOMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
    locale,
    image: imageUrl,
    type: 'article',
    publishedTime: post.date,
    authors: [post.author.name],
    tags: post.tags,
    contentLanguage: 'en'
  })
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug, locale } = await params
  const post = await getBlogPostBySlug(slug, locale)
  const allPosts = await getAllBlogPosts(locale)
  const t = await getTranslations()

  if (!post) {
    notFound()
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.aliasvault.com'
  const url = `${baseUrl}${locale === routing.defaultLocale ? '' : `/${locale}`}/blog/${slug}`
  const jsonLd = blogPostJsonLd({
    post,
    url,
    locale,
  })

  const useFullLayout = post.layout === 'full'

  // Get related posts (excluding current post) — only for sidebar layout
  const relatedPosts = useFullLayout
    ? []
    : allPosts
        .filter(p => p.slug !== slug)
        .slice(0, 3)

  // Get all unique tags from all posts — only for sidebar layout
  const allTags = useFullLayout ? [] : Array.from(new Set(allPosts.flatMap(p => p.tags)))

  const contentArea = (
    <div className={useFullLayout ? 'w-full px-4 lg:w-8/12' : 'w-full px-4 lg:w-8/12'}>
      <div>
        <ArticleHeader post={post} locale={locale} />
        <div data-aos="fade" data-aos-delay="200">
          <RichText data={post.content} />
        </div>
        <ArticleFaq faq={post.faq} locale={locale} />
        {!useFullLayout && (
          <div className="items-center justify-between sm:flex">
            <div className="mb-5">
              <h4 className="mb-3 text-sm font-medium text-body-color">
                {t('blogComponent.tags')}
              </h4>
              <div className="flex items-center">
                {post.tags.map((tag) => (
                  <TagButton key={tag} text={tag} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )

  return (
    <section className="pb-[120px] pt-[150px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <div className="container">
        <div className={`-mx-4 flex flex-wrap ${useFullLayout ? 'justify-center' : ''}`}>
          {contentArea}
          {!useFullLayout && (
            <div className="w-full px-4 lg:w-4/12">
              <div className="shadow-three dark:bg-gray-dark mb-10 rounded-sm bg-white dark:shadow-none" data-aos="fade-up" data-aos-delay="150">
                <h3 className="border-b border-body-color border-opacity-10 px-8 py-4 text-lg font-semibold text-black dark:border-white dark:border-opacity-10 dark:text-white">
                  {t('blogComponent.relatedPosts')}
                </h3>
                <ul className="p-8">
                  {relatedPosts.map((relatedPost) => (
                    <li key={relatedPost.slug} className="mb-6 border-b border-body-color border-opacity-10 pb-6 dark:border-white dark:border-opacity-10">
                      <RelatedPost
                        title={relatedPost.title}
                        image={relatedPost.image || '/images/blog/post-placeholder.jpg'}
                        slug={`/blog/${relatedPost.slug}`}
                        date={relatedPost.date}
                      />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="shadow-three dark:bg-gray-dark mb-10 rounded-sm bg-white dark:shadow-none" data-aos="fade-up" data-aos-delay="250">
                <h3 className="border-b border-body-color border-opacity-10 px-8 py-4 text-lg font-semibold text-black dark:border-white dark:border-opacity-10 dark:text-white">
                  {t('blogComponent.popularTags')}
                </h3>
                <div className="flex flex-wrap px-8 py-6">
                  {allTags.map((tag) => (
                    <TagButton key={tag} text={tag} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <AdminEditButton collection="posts" id={post.id} locale={locale} />
    </section>
  )
}