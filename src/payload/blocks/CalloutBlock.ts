import type { Block } from 'payload'
import { faqAnswerEditor } from '../collections/faqAnswerEditor'

/** Highlighted box for the one thing readers should not miss, e.g. a summary or what to do. */
export const CalloutBlock: Block = {
  slug: 'callout',
  labels: { singular: 'Highlight box', plural: 'Highlight boxes' },
  fields: [
    { name: 'title', type: 'text' },
    { name: 'content', type: 'richText', required: true, editor: faqAnswerEditor },
  ],
}
