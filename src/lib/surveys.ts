/**
 * Shared survey logic.
 */

export type SurveyStatus = 'draft' | 'open' | 'closed'

export type SurveyQuestionType = 'text' | 'textarea' | 'select' | 'radio' | 'multipleChoice' | 'rating'

export interface SurveyOption {
  label: string
  value: string
}

export interface SurveyQuestion {
  type: SurveyQuestionType
  /** Stored with each answer. Same in every language. */
  name: string
  label: string
  required: boolean
  options: SurveyOption[]
  scale?: { min: number; max: number; minLabel?: string; maxLabel?: string }
  placeholder?: string
  defaultValue?: string
}

export type SurveyItem =
  | { kind: 'question'; question: SurveyQuestion }
  | { kind: 'message'; id: string; message: unknown }

/** A string, or a list for multiple choice. */
export type SurveyAnswers = Record<string, string | string[] | undefined>

export type SurveyAnswerError = 'required' | 'invalid' | 'tooLong'

/** Multiple choice stores one row per selected option. */
export interface SurveyAnswerRow {
  field: string
  value: string
}

export interface SubmitSurveyInput {
  surveyId: number | string
  locale: string
  answers: SurveyAnswers
  /** Honeypot. */
  website?: string
  /** Time between page load and submit. */
  elapsedMs?: number
}

export type SubmitSurveyResult =
  | { ok: true }
  | { ok: false; error: 'closed' | 'empty' | 'generic' }
  | { ok: false; error: 'invalid'; fieldErrors: Record<string, SurveyAnswerError> }

export const SURVEY_FIELD_NAME_PATTERN = /^[a-z][a-z0-9_]*$/

export const SURVEY_TEXT_MAX_LENGTH = 500
export const SURVEY_TEXTAREA_MAX_LENGTH = 5000

export const RATING_SCALES: Record<string, { min: number; max: number }> = {
  '1-5': { min: 1, max: 5 },
  '0-10': { min: 0, max: 10 },
}

const QUESTION_TYPES = new Set<string>(['text', 'textarea', 'select', 'radio', 'multipleChoice', 'rating'])

const str = (v: unknown): string => (typeof v === 'string' ? v : '')

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toOptions(options: any): SurveyOption[] {
  if (!Array.isArray(options)) return []
  return options
    .map((o) => ({ label: str(o?.label) || str(o?.value), value: str(o?.value) }))
    .filter((o) => o.value !== '')
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function surveyItems(form: { fields?: any[] | null }): SurveyItem[] {
  const blocks = Array.isArray(form.fields) ? form.fields : []
  const items: SurveyItem[] = []
  blocks.forEach((block, index) => {
    if (!block || typeof block !== 'object') return
    if (block.blockType === 'message') {
      items.push({ kind: 'message', id: String(block.id ?? index), message: block.message })
      return
    }
    if (!QUESTION_TYPES.has(block.blockType)) return
    const name = str(block.name)
    if (!name) return
    const question: SurveyQuestion = {
      type: block.blockType as SurveyQuestionType,
      name,
      label: str(block.label) || name,
      required: Boolean(block.required),
      options: toOptions(block.options),
      placeholder: str(block.placeholder) || undefined,
      defaultValue: str(block.defaultValue) || undefined,
    }
    if (question.type === 'rating') {
      const scale = RATING_SCALES[str(block.scale)] ?? RATING_SCALES['1-5']
      question.scale = {
        ...scale,
        minLabel: str(block.minLabel) || undefined,
        maxLabel: str(block.maxLabel) || undefined,
      }
    }
    items.push({ kind: 'question', question })
  })
  return items
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function surveyQuestions(form: { fields?: any[] | null }): SurveyQuestion[] {
  return surveyItems(form).flatMap((item) => (item.kind === 'question' ? [item.question] : []))
}

export function ratingValues(question: SurveyQuestion): number[] {
  const { min, max } = question.scale ?? RATING_SCALES['1-5']
  return Array.from({ length: max - min + 1 }, (_, i) => min + i)
}

/** Returns the rows to store, and an error per invalid question. Unknown fields are ignored. */
export function validateSurveyAnswers(
  questions: SurveyQuestion[],
  answers: SurveyAnswers,
): { rows: SurveyAnswerRow[]; errors: Record<string, SurveyAnswerError> } {
  const rows: SurveyAnswerRow[] = []
  const errors: Record<string, SurveyAnswerError> = {}
  const source = answers && typeof answers === 'object' ? answers : {}

  for (const q of questions) {
    const raw = Object.prototype.hasOwnProperty.call(source, q.name) ? source[q.name] : undefined

    if (q.type === 'multipleChoice') {
      const picked = Array.isArray(raw) ? raw.filter((v): v is string => typeof v === 'string') : []
      if (picked.some((v) => !q.options.some((o) => o.value === v))) {
        errors[q.name] = 'invalid'
        continue
      }
      const selected = q.options.filter((o) => picked.includes(o.value))
      if (selected.length === 0) {
        if (q.required) errors[q.name] = 'required'
        continue
      }
      selected.forEach((o) => rows.push({ field: q.name, value: o.value }))
      continue
    }

    if (raw !== undefined && typeof raw !== 'string') {
      errors[q.name] = 'invalid'
      continue
    }
    const value = (raw ?? '').replace(/\r\n?/g, '\n').trim()
    if (value === '') {
      if (q.required) errors[q.name] = 'required'
      continue
    }

    if (q.type === 'select' || q.type === 'radio') {
      if (!q.options.some((o) => o.value === value)) {
        errors[q.name] = 'invalid'
        continue
      }
    } else if (q.type === 'rating') {
      if (!/^\d+$/.test(value) || !ratingValues(q).includes(Number(value))) {
        errors[q.name] = 'invalid'
        continue
      }
    } else {
      const max = q.type === 'textarea' ? SURVEY_TEXTAREA_MAX_LENGTH : SURVEY_TEXT_MAX_LENGTH
      if (value.length > max) {
        errors[q.name] = 'tooLong'
        continue
      }
    }
    rows.push({ field: q.name, value })
  }

  return { rows, errors }
}

/** Full http(s) addresses and paths on this site. */
export function isSafeRedirectUrl(value: unknown): value is string {
  return typeof value === 'string' && /^(https?:\/\/|\/)/i.test(value)
}

export function surveyPath(slug: string, locale: string, defaultLocale = 'en'): string {
  return `${locale === defaultLocale ? '' : `/${locale}`}/survey/${slug}`
}
