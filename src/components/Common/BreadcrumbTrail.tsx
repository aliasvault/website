import { useLocale, useTranslations } from 'next-intl'
import { FiChevronRight } from 'react-icons/fi'
import { Link } from '@/i18n/navigation'
import { breadcrumbJsonLd, jsonLdScript } from '@/lib/jsonLd'

export interface Crumb {
  label: string
  /** Omit href for the current (last) item. */
  href?: string
}

/**
 * Breadcrumb trail above a page title, with its JSON-LD. Only for pages below another page; main
 * pages have none. Shows Home and the pages above ("Home > Help Center > Security"), since the
 * title of the current page follows right below; the JSON-LD has the full trail.
 */
export default function BreadcrumbTrail({ items }: { items: Crumb[] }) {
  const locale = useLocale()
  const t = useTranslations('common')
  const crumbs: Crumb[] = [{ label: t('home'), href: '/' }, ...items]
  return (
    <nav aria-label="Breadcrumb" className="mb-3 text-sm text-body-color dark:text-body-color-dark">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd(crumbs, locale)) }} />
      <ol className="flex flex-wrap items-center gap-x-2">
        {crumbs.map(
          ({ label, href }, i) =>
            href && (
              <li key={href} className="flex items-center gap-x-2">
                {i > 0 && <FiChevronRight aria-hidden className="h-3.5 w-3.5 opacity-60" />}
                <Link href={href} className="py-1 font-medium transition-colors hover:text-primary">
                  {label}
                </Link>
              </li>
            ),
        )}
      </ol>
    </nav>
  )
}
