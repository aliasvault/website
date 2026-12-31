import type { Block } from 'payload'

/** Row of key figures, e.g. the result of an audit or numbers of a milestone. */
export const StatsBlock: Block = {
  slug: 'stats',
  labels: { singular: 'Key figures', plural: 'Key figures' },
  fields: [
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 2,
      maxRows: 4,
      fields: [
        { name: 'value', type: 'text', required: true, admin: { description: 'Short, e.g. "9" or "3,000+".' } },
        { name: 'label', type: 'text', required: true },
        { name: 'note', type: 'text', admin: { description: 'Optional small text under the label.' } },
      ],
    },
  ],
}
