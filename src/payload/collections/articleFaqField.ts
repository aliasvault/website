import type { Field } from 'payload'
import { faqAnswerEditor } from './faqAnswerEditor'

/** Optional Q&A pairs of an article, shared by Help articles and Posts (blog). */
export const articleFaqField: Field = {
  name: 'faq',
  type: 'array',
  localized: true,
  labels: { singular: 'FAQ', plural: 'FAQs' },
  admin: {
    description: 'Optional Q&A pairs. Rendered at the bottom and emitted as FAQPage structured data.',
  },
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'richText', required: true, editor: faqAnswerEditor },
  ],
}
