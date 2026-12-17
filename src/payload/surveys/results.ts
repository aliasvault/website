import type { PayloadRequest } from 'payload'
import { ratingValues, surveyQuestions, type SurveyQuestion } from '@/lib/surveys'

/** Survey reporting: totals per question, and a CSV export. */

export interface SurveyResponse {
  id: number | string
  submittedOn?: string | null
  language?: string | null
  answers: Map<string, string[]>
}

export interface ChoiceCount {
  value: string
  label: string
  count: number
  /** No longer one of the question's options. */
  removed?: boolean
}

export interface QuestionResult {
  question: SurveyQuestion
  answered: number
  counts?: ChoiceCount[]
  average?: number | null
  /** Net Promoter Score, for 0–10 scales only. */
  nps?: number | null
  /** Newest first. */
  texts?: string[]
}

export interface SurveyResults {
  total: number
  languages: { code: string; count: number }[]
  firstDay?: string
  lastDay?: string
  questions: QuestionResult[]
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type FormDoc = { id: number | string; slug?: string | null; fields?: any[] | null }

/** Oldest first. */
export async function loadSurveyResponses(req: PayloadRequest, formId: number | string): Promise<SurveyResponse[]> {
  const res = await req.payload.find({
    collection: 'form-submissions',
    where: { form: { equals: formId } },
    pagination: false,
    depth: 0,
    sort: 'id',
    req,
    overrideAccess: false,
  })
  return res.docs.map((doc) => {
    const answers = new Map<string, string[]>()
    for (const row of doc.submissionData ?? []) {
      if (!row?.field) continue
      answers.set(row.field, [...(answers.get(row.field) ?? []), String(row.value ?? '')])
    }
    return { id: doc.id, submittedOn: doc.submittedOn, language: doc.language, answers }
  })
}

const day = (iso?: string | null) => (iso ? iso.slice(0, 10) : undefined)

export function summarizeSurvey(form: FormDoc, responses: SurveyResponse[]): SurveyResults {
  const languages = new Map<string, number>()
  for (const r of responses) {
    const code = r.language || 'unknown'
    languages.set(code, (languages.get(code) ?? 0) + 1)
  }
  const days = responses.map((r) => day(r.submittedOn)).filter((d): d is string => Boolean(d)).sort()

  const questions = surveyQuestions(form).map((question): QuestionResult => {
    const answered = responses.filter((r) => (r.answers.get(question.name)?.length ?? 0) > 0)
    const values = answered.flatMap((r) => r.answers.get(question.name) ?? [])
    const tally = (value: string) => values.filter((v) => v === value).length

    if (question.type === 'text' || question.type === 'textarea') {
      const texts = answered
        .slice()
        .reverse()
        .flatMap((r) => r.answers.get(question.name) ?? [])
      return { question, answered: answered.length, texts }
    }

    if (question.type === 'rating') {
      const scale = ratingValues(question)
      const numbers = values.map(Number).filter((n) => Number.isFinite(n))
      const average = numbers.length ? numbers.reduce((a, b) => a + b, 0) / numbers.length : null
      let nps: number | null | undefined
      if (question.scale?.min === 0 && question.scale?.max === 10) {
        nps = numbers.length
          ? Math.round(
              ((numbers.filter((n) => n >= 9).length - numbers.filter((n) => n <= 6).length) / numbers.length) * 100,
            )
          : null
      }
      const counts = scale.map((n) => ({ value: String(n), label: String(n), count: tally(String(n)) }))
      return { question, answered: answered.length, counts, average, nps }
    }

    const counts: ChoiceCount[] = question.options.map((o) => ({ value: o.value, label: o.label, count: tally(o.value) }))
    const known = new Set(question.options.map((o) => o.value))
    for (const value of new Set(values.filter((v) => !known.has(v)))) {
      counts.push({ value, label: value, count: tally(value), removed: true })
    }
    return { question, answered: answered.length, counts }
  })

  return {
    total: responses.length,
    languages: [...languages.entries()].map(([code, count]) => ({ code, count })).sort((a, b) => b.count - a.count),
    firstDay: days[0],
    lastDay: days[days.length - 1],
    questions,
  }
}

/** Formats a value as plain text for spreadsheets. */
function csvCell(value: string): string {
  const flat = value.replace(/\s*[\r\n]+\s*/g, ' ').replace(/;/g, ',')
  const safe = /^[=+\-@\t]/.test(flat) ? `'${flat}` : flat
  return /[",]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe
}

/** One row per response, one column per question. Removed questions come last. */
export function surveyCsv(form: FormDoc, responses: SurveyResponse[]): string {
  const names = surveyQuestions(form).map((q) => q.name)
  for (const r of responses) {
    for (const field of r.answers.keys()) if (!names.includes(field)) names.push(field)
  }
  const header = ['response', 'submitted_on', 'language', ...names]
  const lines = responses.map((r, i) =>
    [String(i + 1), day(r.submittedOn) ?? '', r.language ?? '', ...names.map((n) => (r.answers.get(n) ?? []).join(', '))]
      .map(csvCell)
      .join(','),
  )
  // BOM so Excel opens the file as UTF-8.
  return '﻿' + [header.join(','), ...lines].join('\r\n') + '\r\n'
}
