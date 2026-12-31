import { getBlogPostBySlug, getAllBlogPosts } from '@/lib/blog'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import AdminEditButton from '@/components/Common/AdminEditButton'
import { Metadata } from 'next'
import RichText from '@/components/Lexical/RichText'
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
        <h1 className="mb-8 text-3xl font-bold leading-tight text-black dark:text-white sm:text-4xl sm:leading-tight" data-aos="fade-up" data-aos-delay="0">
          {post.title}
        </h1>
        <div className="mb-10 flex flex-wrap items-center justify-between border-b border-body-color border-opacity-10 pb-4 dark:border-white dark:border-opacity-10" data-aos="fade-up" data-aos-delay="100">
          <div className="flex flex-wrap items-center">
            <div className="mb-5 mr-10 flex items-center">
              <div className="mr-4">
                <div className="relative h-10 w-10 overflow-hidden rounded-full">
                  <Image
                    src={post.author.image}
                    alt={post.author.name}
                    fill
                    sizes="40px"
                  />
                </div>
              </div>
              <div className="w-full">
                <span className="mb-1 text-base font-medium text-body-color">
                  {t('blogPost.by')} <span>{post.author.name}</span>
                </span>
              </div>
            </div>
            <div className="mb-5 flex items-center">
              <p className="mr-5 flex items-center text-base font-medium text-body-color">
                <span className="mr-3">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    className="fill-current"
                  >
                    <path d="M3.89531 8.67529H3.10666C2.96327 8.67529 2.86768 8.77089 2.86768 8.91428V9.67904C2.86768 9.82243 2.96327 9.91802 3.10666 9.91802H3.89531C4.03871 9.91802 4.1343 9.82243 4.1343 9.67904V8.91428C4.1343 8.77089 4.03871 8.67529 3.89531 8.67529Z" />
                    <path d="M6.429 8.67529H5.64035C5.49696 8.67529 5.40137 8.77089 5.40137 8.91428V9.67904C5.40137 9.82243 5.49696 9.91802 5.64035 9.91802H6.429C6.57239 9.91802 6.66799 9.82243 6.66799 9.67904V8.91428C6.66799 8.77089 6.5485 8.67529 6.429 8.67529Z" />
                    <path d="M8.93828 8.67529H8.14963C8.00624 8.67529 7.91064 8.77089 7.91064 8.91428V9.67904C7.91064 9.82243 8.00624 9.91802 8.14963 9.91802H8.93828C9.08167 9.91802 9.17727 9.82243 9.17727 9.67904V8.91428C9.17727 8.77089 9.08167 8.67529 8.93828 8.67529Z" />
                    <path d="M11.4715 8.67529H10.6828C10.5394 8.67529 10.4438 8.77089 10.4438 8.91428V9.67904C10.4438 9.82243 10.5394 9.91802 10.6828 9.91802H11.4715C11.6149 9.91802 11.7105 9.82243 11.7105 9.67904V8.91428C11.7105 8.77089 11.591 8.67529 11.4715 8.67529Z" />
                    <path d="M3.89531 11.1606H3.10666C2.96327 11.1606 2.86768 11.2562 2.86768 11.3996V12.1644C2.86768 12.3078 2.96327 12.4034 3.10666 12.4034H3.89531C4.03871 12.4034 4.1343 12.3078 4.1343 12.1644V11.3996C4.1343 11.2562 4.03871 11.1606 3.89531 11.1606Z" />
                    <path d="M6.429 11.1606H5.64035C5.49696 11.1606 5.40137 11.2562 5.40137 11.3996V12.1644C5.40137 12.3078 5.49696 12.4034 5.64035 12.4034H6.429C6.57239 12.4034 6.66799 12.3078 6.66799 12.1644V11.3996C6.66799 11.2562 6.5485 11.1606 6.429 11.1606Z" />
                    <path d="M8.93828 11.1606H8.14963C8.00624 11.1606 7.91064 11.2562 7.91064 11.3996V12.1644C7.91064 12.3078 8.00624 12.4034 8.14963 12.4034H8.93828C9.08167 12.4034 9.17727 12.3078 9.17727 12.1644V11.3996C9.17727 11.2562 9.08167 11.1606 8.93828 11.1606Z" />
                    <path d="M11.4715 11.1606H10.6828C10.5394 11.1606 10.4438 11.2562 10.4438 11.3996V12.1644C10.4438 12.3078 10.5394 12.4034 10.6828 12.4034H11.4715C11.6149 12.4034 11.7105 12.3078 11.7105 12.1644V11.3996C11.7105 11.2562 11.591 11.1606 11.4715 11.1606Z" />
                    <path d="M13.2637 3.3697H7.64754V2.58105C8.19721 2.43765 8.62738 1.91189 8.62738 1.31442C8.62738 0.597464 8.02992 0 7.28906 0C6.54821 0 5.95074 0.597464 5.95074 1.31442C5.95074 1.91189 6.35702 2.41376 6.93058 2.58105V3.3697H1.31442C0.597464 3.3697 0 3.96716 0 4.68412V13.2637C0 13.9807 0.597464 14.5781 1.31442 14.5781H13.2637C13.9807 14.5781 14.5781 13.9807 14.5781 13.2637V4.68412C14.5781 3.96716 13.9807 3.3697 13.2637 3.3697ZM6.6677 1.31442C6.6677 0.979841 6.93058 0.716957 7.28906 0.716957C7.62364 0.716957 7.91042 0.979841 7.91042 1.31442C7.91042 1.649 7.64754 1.91189 7.28906 1.91189C6.95448 1.91189 6.6677 1.6251 6.6677 1.31442ZM1.31442 4.08665H13.2637C13.5983 4.08665 13.8612 4.34954 13.8612 4.68412V6.45261H0.716957V4.68412C0.716957 4.34954 0.979841 4.08665 1.31442 4.08665ZM13.2637 13.8612H1.31442C0.979841 13.8612 0.716957 13.5983 0.716957 13.2637V7.16957H13.8612V13.2637C13.8612 13.5983 13.5983 13.8612 13.2637 13.8612Z" />
                  </svg>
                </span>
                {post.date}
              </p>
            </div>
          </div>
          <div className="mb-5">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/blog/tag/${tag}`}
                  className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div data-aos="fade-up" data-aos-delay="200">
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