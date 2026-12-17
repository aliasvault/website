import { getPayloadClient } from '@/payload/client'
import { isSafeRedirectUrl, surveyItems, type SurveyItem, type SurveyStatus } from '@/lib/surveys'

export interface Survey {
  id: number | string
  slug: string
  status: SurveyStatus
  title: string
  intro?: string
  items: SurveyItem[]
  confirmationType: 'message' | 'redirect'
  /** Lexical rich text. */
  confirmationMessage?: unknown
  redirectUrl?: string
}

const asLocale = (locale: string): 'en' | 'nl' => (locale === 'nl' ? 'nl' : 'en')

/** Returns surveys of any status, including drafts. */
export async function getSurveyBySlug(slug: string, locale: string): Promise<Survey | null> {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'forms',
    where: { slug: { equals: slug } },
    locale: asLocale(locale),
    limit: 1,
    depth: 0,
  })
  const doc = res.docs[0]
  if (!doc) return null
  const redirectUrl = doc.confirmationType === 'redirect' ? doc.redirect?.url : undefined
  return {
    id: doc.id,
    slug: doc.slug,
    status: doc.status,
    title: doc.title,
    intro: doc.intro || undefined,
    items: surveyItems(doc),
    confirmationType: doc.confirmationType === 'redirect' ? 'redirect' : 'message',
    confirmationMessage: doc.confirmationMessage || undefined,
    redirectUrl: isSafeRedirectUrl(redirectUrl) ? redirectUrl : undefined,
  }
}
