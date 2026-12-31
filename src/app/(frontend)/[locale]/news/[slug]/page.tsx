import { getNewsBySlug } from '@/lib/blog'
import { notFound } from 'next/navigation'
import AdminEditButton from '@/components/Common/AdminEditButton'
import { Metadata } from 'next'
import RichText from '@/components/Lexical/RichText'
import ArticleHeader from '@/components/Blog/ArticleHeader'
import { generatePageSEOMetadata } from '@/lib/seo-utils'

// News content lives in the Payload database (runtime-only), so render on demand
// at request time rather than prerendering at build.
export const dynamic = 'force-dynamic'

interface NewsArticlePageProps {
  params: Promise<{
    slug: string
    locale: string
  }>
}

export async function generateMetadata({ params }: NewsArticlePageProps): Promise<Metadata> {
  const { slug, locale } = await params
  const post = await getNewsBySlug(slug, locale)

  if (!post) {
    return {
      title: 'News Article Not Found',
      description: 'The requested news article could not be found.',
    }
  }

  const imageUrl = post.image ? post.image : '/images/blog/post-placeholder.jpg'

  return generatePageSEOMetadata({
    title: post.title,
    description: post.description,
    path: `/news/${slug}`,
    locale,
    image: imageUrl,
    type: 'article',
    publishedTime: post.date,
    authors: [post.author.name],
    tags: post.tags,
    contentLanguage: 'en'
  })
}

export default async function NewsArticlePage({ params }: NewsArticlePageProps) {
  const { slug, locale } = await params
  const post = await getNewsBySlug(slug, locale)

  if (!post) {
    notFound()
  }

  return (
    <section className="pb-[120px] pt-[150px]">
      <div className="container">
        <div className="-mx-4 flex flex-wrap justify-center">
          <div className="w-full px-4 lg:w-8/12">
            <div>
              <ArticleHeader post={post} locale={locale} />
              <div data-aos="fade" data-aos-delay="200">
                <RichText data={post.content} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <AdminEditButton collection="news" id={post.id} locale={locale} />
    </section>
  )
}