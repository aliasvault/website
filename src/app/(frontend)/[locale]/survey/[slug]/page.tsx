import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getTranslations } from 'next-intl/server'
import { FiChevronDown, FiLock } from 'react-icons/fi'
import Card from '@/components/Common/Card'
import RichText from '@/components/Lexical/RichText'
import SurveyForm, { type SurveyFormItem } from '@/components/Survey/SurveyForm'
import { getSurveyBySlug } from '@/lib/survey-data'
import { generatePageSEOMetadata } from '@/lib/seo-utils'
import { getCurrentUser } from '@/payload/auth'
import { submitSurveyResponse } from './actions'

export const dynamic = 'force-dynamic'

interface SurveyPageProps {
  params: Promise<{ locale: string; slug: string }>
}

// Surveys are unlisted: reachable by link only.
const NO_INDEX = { index: false, follow: false, googleBot: { index: false, follow: false } }

export async function generateMetadata({ params }: SurveyPageProps): Promise<Metadata> {
  const { locale, slug } = await params
  const [survey, t] = await Promise.all([getSurveyBySlug(slug, locale), getTranslations({ locale, namespace: 'survey' })])
  if (!survey || survey.status === 'draft') return { title: t('metaTitle'), robots: NO_INDEX }
  const metadata = await generatePageSEOMetadata({
    title: survey.title,
    description: survey.intro || t('metaDescription'),
    path: `/survey/${survey.slug}`,
    locale,
    ogBadge: t('metaTitle'),
  })
  return { ...metadata, robots: NO_INDEX }
}

export default async function SurveyPage({ params }: SurveyPageProps) {
  const { locale, slug } = await params
  const survey = await getSurveyBySlug(slug, locale)
  if (!survey) notFound()
  const isDraft = survey.status === 'draft'
  // Drafts are only visible to logged-in editors.
  if (isDraft && !(await getCurrentUser())) notFound()

  const t = await getTranslations({ locale, namespace: 'survey' })

  const items: SurveyFormItem[] = survey.items.map((item) =>
    item.kind === 'message' ? { kind: 'message', id: item.id, content: <RichText data={item.message} /> } : item,
  )
  const confirmation = survey.confirmationMessage ? <RichText data={survey.confirmationMessage} /> : null

  return (
    <section className="relative overflow-hidden pb-[120px] pt-[150px]">
      <div
        className="pointer-events-none absolute -top-32 right-[-10%] h-[500px] w-[500px] rounded-full opacity-20 dark:opacity-10"
        aria-hidden
        style={{ background: 'radial-gradient(circle, #f49541 0%, transparent 70%)' }}
      />

      <div className="container relative">
        <div className="mx-auto max-w-2xl md:mt-10">
          {isDraft && (
            <Card variant="dashed" padding="sm" className="mb-8 text-sm text-body-color dark:text-body-color-dark">
              Draft preview, only visible to editors. Set the status to Open to accept answers.
            </Card>
          )}

          <h1 className="mb-4 text-3xl font-bold leading-tight text-black dark:text-white sm:text-4xl">
            {survey.title}
          </h1>
          {survey.intro && (
            <p className="mb-5 whitespace-pre-line text-base !leading-relaxed text-body-color dark:text-body-color-dark sm:text-lg">
              {survey.intro}
            </p>
          )}

          <details className="group mb-8 text-sm text-body-color dark:text-body-color-dark">
            <summary className="inline-flex cursor-pointer select-none items-center gap-2 py-1 font-medium transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
              <FiLock className="h-4 w-4 text-primary" aria-hidden />
              {t('privacy.title')}
              <FiChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <p className="mt-1 pl-6 !leading-relaxed">{t('privacy.body')}</p>
          </details>

          {survey.status === 'closed' ? (
            <Card padding="lg">
              <h2 className="mb-2 text-xl font-bold text-black dark:text-white">{t('closed.title')}</h2>
              <p className="text-body-color dark:text-body-color-dark">{t('closed.body')}</p>
            </Card>
          ) : (
            <SurveyForm
              surveyId={survey.id}
              locale={locale}
              items={items}
              confirmation={confirmation}
              redirectUrl={survey.redirectUrl}
              preview={isDraft}
              action={submitSurveyResponse}
            />
          )}
        </div>
      </div>
    </section>
  )
}
