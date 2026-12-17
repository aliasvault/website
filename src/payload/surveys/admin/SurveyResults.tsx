import type { DocumentViewServerProps } from 'payload'
import { routing } from '@/i18n/routing'
import { surveyPath, type SurveyQuestionType } from '@/lib/surveys'
import { loadSurveyResponses, summarizeSurvey, type QuestionResult } from '../results'

/** "Results" tab on a survey in the admin. Styles are in src/app/(payload)/custom.css. */

const TYPE_LABELS: Record<SurveyQuestionType, string> = {
  text: 'Short answer',
  textarea: 'Long answer',
  select: 'Dropdown',
  radio: 'Single choice',
  multipleChoice: 'Multiple choice',
  rating: 'Rating scale',
}

const percent = (count: number, of: number) => (of > 0 ? Math.round((count / of) * 100) : 0)

function QuestionCard({ result, total }: { result: QuestionResult; total: number }) {
  const { question, answered, counts, texts, average, nps } = result
  return (
    <section className="survey-results__question">
      <h3>{question.label}</h3>
      <p className="survey-results__meta">
        {TYPE_LABELS[question.type]} · <code>{question.name}</code> · {answered} of {total} answered
        {question.type === 'multipleChoice' && answered > 0 && ' · several answers possible, so percentages add up to more than 100%'}
      </p>

      {question.type === 'rating' && answered > 0 && (
        <p className="survey-results__stat">
          Average <strong>{average?.toFixed(1)}</strong>
          {nps !== undefined && nps !== null && (
            <>
              {' · '}Net Promoter Score <strong>{nps}</strong>
            </>
          )}
        </p>
      )}

      {counts && answered > 0 && (
        <table className="survey-results__table">
          <tbody>
            {counts.map((c) => {
              const pct = percent(c.count, answered)
              return (
                <tr key={c.value}>
                  <th scope="row">
                    {c.label}
                    {c.removed && <span className="survey-results__removed"> (no longer an option)</span>}
                  </th>
                  <td className="survey-results__bar-cell">
                    <span className="survey-results__track">
                      <span className="survey-results__bar" style={{ width: `${pct}%` }} />
                    </span>
                  </td>
                  <td className="survey-results__num">{c.count}</td>
                  <td className="survey-results__num">{pct}%</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}

      {texts && texts.length > 0 && (
        <ul className="survey-results__texts">
          {texts.map((text, i) => (
            <li key={i}>{text}</li>
          ))}
        </ul>
      )}
    </section>
  )
}

export async function SurveyResults({ doc, initPageResult }: DocumentViewServerProps) {
  const { req } = initPageResult
  if (!doc?.id) return null
  const locale = initPageResult.locale?.code || req.locale || routing.defaultLocale

  const form = await req.payload.findByID({
    collection: 'forms',
    id: doc.id,
    depth: 0,
    locale: locale as 'en' | 'nl',
    req,
    overrideAccess: false,
    disableErrors: true,
  })
  if (!form) return null

  const results = summarizeSurvey(form, await loadSurveyResponses(req, form.id))
  const csvHref = `${req.payload.config.routes.api}/forms/${form.id}/export-csv`

  return (
    <div className="survey-results">
      <div className="survey-results__summary">
        <div>
          <div className="survey-results__total">{results.total}</div>
          <div className="survey-results__meta">{results.total === 1 ? 'response' : 'responses'}</div>
        </div>
        <div className="survey-results__facts">
          <div>
            Status: <strong>{form.status}</strong>
          </div>
          {results.languages.length > 0 && (
            <div>
              Language:{' '}
              {results.languages.map((l, i) => (
                <span key={l.code}>
                  {i > 0 && ', '}
                  {l.code.toUpperCase()} {l.count}
                </span>
              ))}
            </div>
          )}
          {results.firstDay && (
            <div>
              Received: {results.firstDay}
              {results.lastDay !== results.firstDay && ` to ${results.lastDay}`}
            </div>
          )}
        </div>
        <div className="survey-results__actions">
          {results.total > 0 && (
            <a className="survey-results__button" href={csvHref}>
              Download CSV
            </a>
          )}
          {form.slug && (
            <a
              className="survey-results__button survey-results__button--secondary"
              href={surveyPath(form.slug, locale, routing.defaultLocale)}
              target="_blank"
              rel="noreferrer"
            >
              Open survey ↗
            </a>
          )}
        </div>
      </div>

      <p className="survey-results__note">
        Responses are anonymous: only the answers, the day and the page language are stored.
      </p>

      {results.total === 0 ? (
        <p className="survey-results__empty">No responses yet.</p>
      ) : (
        results.questions.map((result) => (
          <QuestionCard key={result.question.name} result={result} total={results.total} />
        ))
      )}
    </div>
  )
}
