import type { Block } from 'payload'

/** Large quote with its source. For a plain quote, use the normal quote style of the editor. */
export const QuoteBlock: Block = {
  slug: 'quote',
  labels: { singular: 'Large quote', plural: 'Large quotes' },
  fields: [
    { name: 'text', type: 'textarea', required: true, admin: { description: 'Without quotation marks.' } },
    { name: 'source', type: 'text', admin: { description: 'Who or what is quoted.' } },
  ],
}
