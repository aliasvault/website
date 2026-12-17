'use server'

import { getPayloadClient } from '@/payload/client'
import { routing } from '@/i18n/routing'
import {
  surveyQuestions,
  validateSurveyAnswers,
  type SubmitSurveyInput,
  type SubmitSurveyResult,
} from '@/lib/surveys'

/** Minimum time between page load and submit. */
const MIN_FILL_TIME_MS = 3000

/**
 * Store one anonymous survey response.
 */
export async function submitSurveyResponse(input: SubmitSurveyInput): Promise<SubmitSurveyResult> {
  // Likely a bot: report success, store nothing.
  if (input.website || (typeof input.elapsedMs === 'number' && input.elapsedMs < MIN_FILL_TIME_MS)) {
    return { ok: true }
  }

  try {
    const payload = await getPayloadClient()
    const form = await payload.findByID({
      collection: 'forms',
      id: input.surveyId,
      depth: 0,
      overrideAccess: true,
      disableErrors: true,
    })
    if (!form || form.status !== 'open') return { ok: false, error: 'closed' }

    const { rows, errors } = validateSurveyAnswers(surveyQuestions(form), input.answers)
    if (Object.keys(errors).length > 0) return { ok: false, error: 'invalid', fieldErrors: errors }
    if (rows.length === 0) return { ok: false, error: 'empty' }

    const language = (routing.locales as readonly string[]).includes(input.locale)
      ? (input.locale as 'en' | 'nl')
      : routing.defaultLocale
    await payload.create({
      collection: 'form-submissions',
      data: { form: form.id, submissionData: rows, language },
      overrideAccess: true,
    })
    return { ok: true }
  } catch (error) {
    const { name, code, cause } = (error ?? {}) as { name?: string; code?: string; cause?: { code?: string } }
    console.error('Survey submission failed:', name, code ?? cause?.code ?? '')
    return { ok: false, error: 'generic' }
  }
}
