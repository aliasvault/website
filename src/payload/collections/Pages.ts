import type { CollectionConfig } from 'payload'
import { EXPERIMENTAL_TableFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { publishedOrAuthenticated, authenticated, adminsOnly } from '../access'

/**
 * Standalone content pages, such as the Terms and Conditions and the Privacy Policy.
 *
 * Each page is shown by a route in code that loads it by `slug` (e.g. `/terms-and-conditions`), so a page only
 * appears on the site once such a route exists. A language without its own text shows the English text.
 */
export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Page', plural: 'Pages' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'lastUpdated', '_status'],
    group: 'Content',
  },
  versions: { drafts: true },
  access: {
    read: publishedOrAuthenticated,
    create: adminsOnly,
    update: authenticated,
    delete: adminsOnly,
  },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'URL of the page, e.g. "terms-and-conditions". The site loads the page by this value, so changing it takes the page offline.',
      },
    },
    {
      name: 'lastUpdated',
      type: 'date',
      label: 'Last updated',
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayOnly', displayFormat: 'd MMM yyyy' },
        description: 'Shown at the top of the page; leave empty to hide it (e.g. for non-legal pages). Change it when the content changes.',
      },
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
      localized: true,
      editor: lexicalEditor({ features: ({ rootFeatures }) => [...rootFeatures, EXPERIMENTAL_TableFeature()] }),
    },
  ],
}
