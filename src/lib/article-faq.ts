import { lexicalToMarkdown, lexicalToPlainText } from './lexical'

export interface ArticleFaqItem {
  question: string
  /** Lexical rich text. */
  answer: unknown
  /** Plain text for JSON-LD. */
  answerText: string
  answerMarkdown: string
}

/** Maps the `faq` field of a Payload article; incomplete rows are left out. */
export function mapArticleFaq(faq: unknown): ArticleFaqItem[] {
  if (!Array.isArray(faq)) return []
  return faq
    .map((f) => ({
      question: f?.question ?? '',
      answer: f?.answer,
      answerText: lexicalToPlainText(f?.answer),
      answerMarkdown: lexicalToMarkdown(f?.answer),
    }))
    .filter((f) => f.question && f.answerText)
}

/** FAQ section for the Markdown twin of an article. */
export function articleFaqMarkdown(faq: ArticleFaqItem[]): string {
  if (!faq.length) return ''
  return ['## Frequently asked questions', ...faq.map((f) => `### ${f.question}\n\n${f.answerMarkdown}`)].join('\n\n')
}
