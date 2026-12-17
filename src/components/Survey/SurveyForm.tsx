'use client'

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useTranslations } from 'next-intl'
import Card from '@/components/Common/Card'
import { buttonClasses } from '@/components/Common/Button'
import {
  SURVEY_TEXTAREA_MAX_LENGTH,
  SURVEY_TEXT_MAX_LENGTH,
  ratingValues,
  validateSurveyAnswers,
  type SubmitSurveyInput,
  type SubmitSurveyResult,
  type SurveyAnswerError,
  type SurveyAnswers,
  type SurveyQuestion,
} from '@/lib/surveys'

export type SurveyFormItem =
  | { kind: 'question'; question: SurveyQuestion }
  | { kind: 'message'; id: string; content: ReactNode }

interface SurveyFormProps {
  surveyId: number | string
  locale: string
  items: SurveyFormItem[]
  confirmation: ReactNode
  redirectUrl?: string
  /** Shows the form without submitting. */
  preview?: boolean
  action: (input: SubmitSurveyInput) => Promise<SubmitSurveyResult>
}

const inputClasses =
  'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-base text-black outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 aria-[invalid=true]:border-red-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-white'

const optionClasses =
  'flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 text-body-color transition-colors hover:border-primary/40 has-[:checked]:border-primary has-[:checked]:bg-primary/5 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/40 dark:border-white/10 dark:text-body-color-dark dark:has-[:checked]:bg-primary/10'

/** Remembered in this browser only. localStorage can be unavailable. */
function hasSubmitted(key: string): boolean {
  try {
    return window.localStorage.getItem(key) !== null
  } catch {
    return false
  }
}

function rememberSubmitted(key: string): void {
  try {
    window.localStorage.setItem(key, '1')
  } catch {
    // Optional.
  }
}

function initialAnswers(items: SurveyFormItem[]): SurveyAnswers {
  const answers: SurveyAnswers = {}
  for (const item of items) {
    if (item.kind !== 'question') continue
    const q = item.question
    if (q.type === 'multipleChoice') answers[q.name] = []
    else if (q.defaultValue && (q.options.length === 0 || q.options.some((o) => o.value === q.defaultValue))) {
      answers[q.name] = q.defaultValue
    }
  }
  return answers
}

export default function SurveyForm({
  surveyId,
  locale,
  items,
  confirmation,
  redirectUrl,
  preview = false,
  action,
}: SurveyFormProps) {
  const t = useTranslations('survey')
  const questions = items.flatMap((item) => (item.kind === 'question' ? [item.question] : []))
  const storageKey = `aliasvault-survey-${surveyId}`

  const [answers, setAnswers] = useState<SurveyAnswers>(() => initialAnswers(items))
  const [fieldErrors, setFieldErrors] = useState<Record<string, SurveyAnswerError>>({})
  const [formError, setFormError] = useState<'generic' | 'closed' | 'empty' | 'invalid' | null>(null)
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'alreadyDone'>('idle')
  const [honeypot, setHoneypot] = useState('')
  const startedAt = useRef(0)
  const confirmationRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    startedAt.current = Date.now()
    if (preview || !hasSubmitted(storageKey)) return
    if (redirectUrl) window.location.replace(redirectUrl)
    else setState('alreadyDone')
  }, [preview, storageKey, redirectUrl])

  useEffect(() => {
    if (state !== 'done') return
    confirmationRef.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [state])

  const setAnswer = (name: string, value: string | string[]) => {
    setAnswers((prev) => ({ ...prev, [name]: value }))
    setFieldErrors((prev) => {
      if (!prev[name]) return prev
      const next = { ...prev }
      delete next[name]
      return next
    })
  }

  const toggleChoice = (name: string, value: string, checked: boolean) => {
    const current = Array.isArray(answers[name]) ? (answers[name] as string[]) : []
    setAnswer(name, checked ? [...current, value] : current.filter((v) => v !== value))
  }

  const showErrors = (errors: Record<string, SurveyAnswerError>) => {
    setFieldErrors(errors)
    setFormError('invalid')
    const first = questions.find((q) => errors[q.name])
    if (first) document.getElementById(`question-${first.name}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (preview || state === 'sending') return
    setFormError(null)

    const { rows, errors } = validateSurveyAnswers(questions, answers)
    if (Object.keys(errors).length > 0) return showErrors(errors)
    if (rows.length === 0) return setFormError('empty')

    setState('sending')
    const result = await action({
      surveyId,
      locale,
      answers,
      website: honeypot,
      elapsedMs: Date.now() - startedAt.current,
    }).catch((): SubmitSurveyResult => ({ ok: false, error: 'generic' }))

    if (result.ok) {
      rememberSubmitted(storageKey)
      if (redirectUrl) {
        window.location.assign(redirectUrl)
        return
      }
      setState('done')
      return
    }
    setState('idle')
    if (result.error === 'invalid') showErrors(result.fieldErrors)
    else setFormError(result.error)
  }

  if (state === 'done' || state === 'alreadyDone') {
    return (
      <div ref={confirmationRef} role="status" tabIndex={-1} className="outline-none">
        <Card variant="highlight" padding="lg">
          {confirmation}
        </Card>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      {items.map((item) =>
        item.kind === 'message' ? (
          <div key={item.id}>{item.content}</div>
        ) : (
          <Question
            key={item.question.name}
            question={item.question}
            value={answers[item.question.name]}
            error={fieldErrors[item.question.name]}
            onChange={setAnswer}
            onToggle={toggleChoice}
          />
        ),
      )}

      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          {t('honeypot')}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </label>
      </div>

      <div className="flex flex-col items-start gap-3 pt-2">
        {formError && (
          <p role="alert" className="text-sm font-medium text-red-600 dark:text-red-400">
            {t(`errors.${formError === 'invalid' ? 'summary' : formError}`)}
          </p>
        )}
        <button
          type="submit"
          disabled={preview || state === 'sending'}
          className={buttonClasses({ size: 'lg', className: 'disabled:cursor-not-allowed disabled:opacity-60' })}
        >
          {state === 'sending' ? t('sending') : t('submit')}
        </button>
      </div>
    </form>
  )
}

function Question({
  question: q,
  value,
  error,
  onChange,
  onToggle,
}: {
  question: SurveyQuestion
  value: string | string[] | undefined
  error?: SurveyAnswerError
  onChange: (name: string, value: string) => void
  onToggle: (name: string, value: string, checked: boolean) => void
}) {
  const t = useTranslations('survey')
  const id = `question-${q.name}`
  const errorId = `${id}-error`
  const invalid = Boolean(error)
  const describedBy = invalid ? errorId : undefined
  const single = typeof value === 'string' ? value : ''
  const multiple = Array.isArray(value) ? value : []

  const heading = (
    <span className="flex flex-wrap items-baseline gap-x-2 text-lg font-semibold text-black dark:text-white">
      {q.label}
      {q.required && (
        <span className="text-sm font-medium text-primary">{t('required')}</span>
      )}
    </span>
  )
  const errorText = invalid && (
    <p id={errorId} className="mt-3 text-sm text-red-600 dark:text-red-400">
      {t(`errors.${error}`)}
    </p>
  )

  if (q.type === 'text' || q.type === 'textarea' || q.type === 'select') {
    const freeText = q.type !== 'select'
    const hintId = `${id}-hint`
    const textDescribedBy = invalid ? `${hintId} ${errorId}` : hintId
    return (
      <Card id={id} padding="lg" className="scroll-mt-32">
        <label htmlFor={`${id}-input`} className={freeText ? 'mb-1 block' : 'mb-4 block'}>
          {heading}
        </label>
        {freeText && (
          <p id={hintId} className="mb-4 text-sm text-body-color dark:text-body-color-dark">
            {t('textHint')}
          </p>
        )}
        {q.type === 'text' && (
          <input
            id={`${id}-input`}
            type="text"
            value={single}
            maxLength={SURVEY_TEXT_MAX_LENGTH}
            placeholder={q.placeholder}
            aria-invalid={invalid}
            aria-describedby={textDescribedBy}
            onChange={(e) => onChange(q.name, e.target.value)}
            className={inputClasses}
          />
        )}
        {q.type === 'textarea' && (
          <textarea
            id={`${id}-input`}
            rows={5}
            value={single}
            maxLength={SURVEY_TEXTAREA_MAX_LENGTH}
            placeholder={q.placeholder}
            aria-invalid={invalid}
            aria-describedby={textDescribedBy}
            onChange={(e) => onChange(q.name, e.target.value)}
            className={inputClasses}
          />
        )}
        {q.type === 'select' && (
          <select
            id={`${id}-input`}
            value={single}
            aria-invalid={invalid}
            aria-describedby={describedBy}
            onChange={(e) => onChange(q.name, e.target.value)}
            className={inputClasses}
          >
            <option value="">{q.placeholder || t('selectPlaceholder')}</option>
            {q.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        )}
        {errorText}
      </Card>
    )
  }

  return (
    <Card id={id} padding="lg" className="scroll-mt-32">
      <fieldset aria-describedby={describedBy} aria-invalid={invalid}>
        <legend className="mb-1">{heading}</legend>
        {q.type === 'multipleChoice' && (
          <p className="text-sm text-body-color dark:text-body-color-dark">{t('multipleHint')}</p>
        )}

        {(q.type === 'radio' || q.type === 'multipleChoice') && (
          <div className="mt-4 grid gap-2">
            {q.options.map((o) => (
              <label key={o.value} className={optionClasses}>
                <input
                  type={q.type === 'radio' ? 'radio' : 'checkbox'}
                  name={q.name}
                  value={o.value}
                  checked={q.type === 'radio' ? single === o.value : multiple.includes(o.value)}
                  onChange={(e) =>
                    q.type === 'radio' ? onChange(q.name, o.value) : onToggle(q.name, o.value, e.target.checked)
                  }
                  className="h-4 w-4 shrink-0 accent-primary"
                />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
        )}

        {q.type === 'rating' && (
          <div className="mt-4">
            <div className={`grid gap-2 ${ratingValues(q).length > 5 ? 'grid-cols-6 sm:grid-cols-11' : 'grid-cols-5'}`}>
              {ratingValues(q).map((n) => (
                <label key={n} className="relative">
                  <input
                    type="radio"
                    name={q.name}
                    value={n}
                    checked={single === String(n)}
                    onChange={() => onChange(q.name, String(n))}
                    className="peer sr-only"
                  />
                  <span className="flex h-11 cursor-pointer items-center justify-center rounded-xl border border-gray-200 font-semibold text-black transition-colors hover:border-primary/50 peer-checked:border-primary peer-checked:bg-primary peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-primary/50 dark:border-white/10 dark:text-white">
                    {n}
                  </span>
                </label>
              ))}
            </div>
            {(q.scale?.minLabel || q.scale?.maxLabel) && (
              <div className="mt-2 flex justify-between gap-4 text-sm text-body-color dark:text-body-color-dark">
                <span>{q.scale?.minLabel}</span>
                <span className="text-right">{q.scale?.maxLabel}</span>
              </div>
            )}
          </div>
        )}
      </fieldset>
      {errorText}
    </Card>
  )
}
