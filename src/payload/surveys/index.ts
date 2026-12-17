import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { randomUUID } from 'node:crypto'
import { APIError, type CollectionBeforeChangeHook, type Field, type PayloadHandler, type Plugin } from 'payload'
import { routing } from '@/i18n/routing'
import {
  SURVEY_FIELD_NAME_PATTERN,
  isSafeRedirectUrl,
  surveyPath,
  surveyQuestions,
  validateSurveyAnswers,
  type SurveyAnswers,
} from '@/lib/surveys'
import { adminsOnly, authenticated } from '../access'
import { MultipleChoiceBlock, RatingBlock } from './blocks'
import { loadSurveyResponses, surveyCsv } from './results'

/**
 * Anonymous surveys, built on Payload's official form-builder plugin.
 */

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

const siteUrl = () =>
  process.env.NEXT_PUBLIC_SERVER_URL || process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3100'

/** Question names label the stored answers and CSV columns. */
const validateQuestions = (value: unknown): true | string => {
  if (!Array.isArray(value)) return true
  const seen = new Set<string>()
  for (const block of value) {
    if (!block || typeof block !== 'object' || block.blockType === 'message') continue
    const name = typeof block.name === 'string' ? block.name : ''
    if (!SURVEY_FIELD_NAME_PATTERN.test(name)) {
      return `Question name "${name}" must use lowercase letters, numbers and underscores, starting with a letter (e.g. "how_heard").`
    }
    if (seen.has(name)) return `Two questions are named "${name}". Each question needs its own name.`
    seen.add(name)
    if (Array.isArray(block.options)) {
      const values = block.options.map((o: { value?: string }) => o?.value)
      const duplicate = values.find((v: string | undefined, i: number) => v && values.indexOf(v) !== i)
      if (duplicate) return `Question "${name}" has two options with the value "${duplicate}".`
    }
  }
  return true
}

/** Validates the answers and sets the day of submission. */
const prepareSubmission: CollectionBeforeChangeHook = async ({ data, operation, req }) => {
  if (operation !== 'create') return data
  const formId = typeof data.form === 'object' && data.form ? data.form.id : data.form
  const form = await req.payload.findByID({
    collection: 'forms',
    id: formId,
    depth: 0,
    req,
    overrideAccess: true,
    disableErrors: true,
  })
  if (!form) throw new APIError('This survey does not exist.', 400)

  const questions = surveyQuestions(form)
  const byField = new Map<string, string[]>()
  for (const row of Array.isArray(data.submissionData) ? data.submissionData : []) {
    if (typeof row?.field !== 'string') continue
    byField.set(row.field, [...(byField.get(row.field) ?? []), String(row.value ?? '')])
  }
  const answers: SurveyAnswers = {}
  for (const q of questions) {
    const values = byField.get(q.name)
    if (values) answers[q.name] = q.type === 'multipleChoice' ? values : values[0]
  }
  const { rows, errors } = validateSurveyAnswers(questions, answers)
  if (Object.keys(errors).length > 0) {
    throw new APIError(`Invalid answers for: ${Object.keys(errors).join(', ')}.`, 400)
  }

  const today = new Date()
  today.setUTCHours(0, 0, 0, 0)
  // Random row ids: only the day is stored, not the time.
  const submissionData = rows.map((row) => ({ ...row, id: randomUUID() }))
  return { ...data, submissionData, submittedOn: today.toISOString() }
}

/** GET /api/forms/:id/export-csv (logged-in users only) */
const exportCsv: PayloadHandler = async (req) => {
  if (!req.user) return Response.json({ message: 'Unauthorized' }, { status: 401 })
  const id = req.routeParams?.id as string | undefined
  const form = id
    ? await req.payload.findByID({ collection: 'forms', id, depth: 0, req, overrideAccess: false, disableErrors: true })
    : null
  if (!form) return Response.json({ message: 'Not found' }, { status: 404 })

  const csv = surveyCsv(form, await loadSurveyResponses(req, form.id))
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="survey-${form.slug || form.id}-responses.csv"`,
      'Cache-Control': 'no-store',
    },
  })
}

const validateRedirectUrl = (value: unknown): true | string =>
  isSafeRedirectUrl(value) ? true : 'Use an address starting with https://, or a path on this site starting with /.'

const pick = (fields: Field[], name: string) =>
  fields.find((f) => 'name' in f && f.name === name) as Field | undefined

const formBuilder = formBuilderPlugin({
  fields: {
    text: { labels: { singular: 'Short answer', plural: 'Short answers' } },
    textarea: { labels: { singular: 'Long answer', plural: 'Long answers' } },
    select: { labels: { singular: 'Dropdown', plural: 'Dropdowns' } },
    radio: { labels: { singular: 'Single choice', plural: 'Single choice' } },
    message: { labels: { singular: 'Text block', plural: 'Text blocks' } },
    multipleChoice: MultipleChoiceBlock,
    rating: RatingBlock,
    // Not used for anonymous surveys.
    checkbox: false,
    country: false,
    date: false,
    email: false,
    number: false,
    payment: false,
    state: false,
    upload: false,
  },
  formOverrides: {
    labels: { singular: 'Survey', plural: 'Surveys' },
    admin: {
      group: 'Surveys',
      useAsTitle: 'title',
      defaultColumns: ['title', 'slug', 'status', 'updatedAt'],
      description:
        'Anonymous surveys at /survey/<slug>. They are not linked from the website or indexed by search engines: share the link yourself (use "Preview" to open it). Each survey has a Results tab.',
      preview: (doc, { locale }) =>
        typeof doc?.slug === 'string' && doc.slug
          ? `${siteUrl()}${surveyPath(doc.slug, locale || routing.defaultLocale, routing.defaultLocale)}`
          : null,
      components: {
        views: {
          edit: {
            results: {
              Component: '/src/payload/surveys/admin/SurveyResults#SurveyResults',
              path: '/results',
              tab: { label: 'Results', href: '/results', order: 150 },
            },
          },
        },
      },
    },
    access: {
      read: ({ req: { user } }) => (user ? true : { status: { not_equals: 'draft' } }),
      create: authenticated,
      update: authenticated,
      delete: adminsOnly,
    },
    endpoints: [{ path: '/:id/export-csv', method: 'get', handler: exportCsv }],
    fields: ({ defaultFields }) => {
      const title = pick(defaultFields, 'title')
      const questions = pick(defaultFields, 'fields')
      return [
        ...(title ? [{ ...title, localized: true } as Field] : []),
        {
          name: 'slug',
          type: 'text',
          required: true,
          unique: true,
          index: true,
          admin: {
            position: 'sidebar',
            description: 'Survey address: /survey/<slug>, e.g. "end-of-year-2026". Shared across languages.',
          },
          validate: (value: unknown) =>
            typeof value === 'string' && SLUG_PATTERN.test(value)
              ? true
              : 'Use lowercase letters, numbers and single dashes (e.g. "end-of-year-2026").',
        },
        {
          name: 'status',
          type: 'select',
          required: true,
          defaultValue: 'draft',
          options: [
            { label: 'Draft (only visible when logged in)', value: 'draft' },
            { label: 'Open (accepting responses)', value: 'open' },
            { label: 'Closed (shows a "closed" message)', value: 'closed' },
          ],
          admin: { position: 'sidebar' },
        },
        {
          name: 'intro',
          type: 'textarea',
          localized: true,
          admin: { description: 'Shown under the title, above the questions.' },
        },
        ...(questions
          ? [
              {
                ...questions,
                label: 'Questions',
                labels: { singular: 'Question', plural: 'Questions' },
                validate: validateQuestions,
                admin: {
                  description:
                    'Questions are optional for respondents unless you tick "Required". Option values and question names are stored with the answers, so keep them the same in both languages.',
                },
              } as Field,
            ]
          : []),
        ...['confirmationType', 'confirmationMessage', 'redirect'].flatMap((name) => {
          const field = pick(defaultFields, name)
          if (field?.type === 'group') {
            const fields = field.fields.map((f) =>
              'name' in f && f.name === 'url' ? ({ ...f, validate: validateRedirectUrl } as Field) : f,
            )
            return [{ ...field, fields } as Field]
          }
          return field ? [field] : []
        }),
      ]
    },
  },
  formSubmissionOverrides: {
    labels: { singular: 'Survey response', plural: 'Survey responses' },
    // Only the day is stored (`submittedOn`).
    timestamps: false,
    defaultSort: '-id',
    admin: {
      group: 'Surveys',
      defaultColumns: ['form', 'submittedOn', 'language'],
      description:
        'Anonymous responses: only the answers, the day and the page language are stored. No IP address, account or exact time. Totals per question are on each survey\'s Results tab.',
    },
    access: {
      create: () => false,
      read: authenticated,
      update: () => false,
      delete: adminsOnly,
    },
    hooks: { beforeChange: [prepareSubmission] },
    fields: ({ defaultFields }) => [
      ...defaultFields.map((field): Field => {
        if ('name' in field && field.name === 'form') return { ...field, label: 'Survey' } as Field
        if ('name' in field && field.name === 'submissionData') return { ...field, label: 'Answers' } as Field
        return field
      }),
      {
        name: 'submittedOn',
        type: 'date',
        admin: {
          position: 'sidebar',
          readOnly: true,
          description: 'Day only (UTC), no time.',
          date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' },
        },
      },
      {
        name: 'language',
        type: 'select',
        options: routing.locales.map((code) => ({ label: code.toUpperCase(), value: code })),
        admin: { position: 'sidebar', readOnly: true, description: 'Language of the survey page.' },
      },
    ],
  },
})

export const surveysPlugin: Plugin = async (incomingConfig) => {
  const config = await formBuilder(incomingConfig)
  // Survey responses don't send emails.
  const responses = config.collections?.find((c) => c.slug === 'form-submissions')
  if (responses?.hooks) responses.hooks.afterChange = []
  return config
}
