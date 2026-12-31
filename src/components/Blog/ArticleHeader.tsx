import Image from 'next/image'
import { getFormatter, getTranslations } from 'next-intl/server'
import { FiCalendar, FiClock, FiTag } from 'react-icons/fi'
import BreadcrumbTrail from '@/components/Common/BreadcrumbTrail'
import { Link } from '@/i18n/navigation'
import type { ContentPost } from '@/lib/blog'
import { readingTimeMinutes } from '@/lib/lexical'

/** Breadcrumb, title and byline (author, date, reading time, tags) above a blog or news article. */
export default async function ArticleHeader({ post, locale }: { post: ContentPost; locale: string }) {
  const t = await getTranslations({ locale })
  const format = await getFormatter({ locale })

  return (
    <header>
      <BreadcrumbTrail items={[{ label: t('blogPage.breadcrumb.title'), href: '/blog' }, { label: post.title }]} />
      <h1 className="mb-6 text-balance text-3xl font-bold leading-tight text-black dark:text-white sm:text-4xl sm:leading-tight lg:text-[2.625rem] lg:leading-tight">
        {post.title}
      </h1>
      <div className="mb-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-gray-200 pb-6 text-sm text-body-color dark:border-gray-800 dark:text-body-color-dark">
        <span className="inline-flex items-center gap-2.5 font-medium text-black dark:text-white">
          <Image src={post.author.image} alt="" width={32} height={32} className="h-8 w-8 rounded-full object-cover" />
          {post.author.name}
        </span>
        {post.date && (
          <span className="inline-flex items-center gap-1.5">
            <FiCalendar className="h-4 w-4 text-primary" aria-hidden />
            <time dateTime={post.date}>
              {format.dateTime(new Date(`${post.date}T12:00:00Z`), { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}
            </time>
          </span>
        )}
        <span className="inline-flex items-center gap-1.5">
          <FiClock className="h-4 w-4 text-primary" aria-hidden />
          {t('help.readMinutes', { minutes: readingTimeMinutes(post.content) })}
        </span>
        {post.tags.length > 0 && (
          <span className="inline-flex items-center gap-1.5">
            <FiTag className="h-4 w-4 text-primary" aria-hidden />
            {post.tags.map((tag) => (
              <Link key={tag} href={`/blog/tag/${tag}`} className="transition-colors hover:text-primary">
                {tag}
              </Link>
            ))}
          </span>
        )}
      </div>
    </header>
  )
}
