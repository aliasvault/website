import type { Block } from 'payload'

/** Site path (`/survey/x`, locale prefix added on render) or full http(s)/mailto URL. */
export function isAllowedCtaUrl(url: unknown): url is string {
  return typeof url === 'string' && /^(\/(?!\/)|https?:\/\/|mailto:)/.test(url.trim())
}

/**
 * Lexical block for a prominent theme-styled button inside rich text (e.g. a
 * "Fill in the survey" link in a blog post). Rendered by the `callToAction`
 * converter in src/components/Lexical/RichText.tsx.
 */
export const CallToActionBlock: Block = {
  slug: 'callToAction',
  labels: { singular: 'Call to action button', plural: 'Call to action buttons' },
  fields: [
    {
      name: 'label',
      type: 'text',
      required: true,
      admin: { description: 'Button text, e.g. "Fill in the survey".' },
    },
    {
      name: 'url',
      type: 'text',
      required: true,
      admin: {
        description:
          'A page on this site as a path, e.g. /survey/my-survey (the language prefix is added automatically), or a full https:// URL or file such as /audits/report.pdf (opens in a new tab).',
      },
      validate: (value: unknown) =>
        !value || isAllowedCtaUrl(value) || 'Use a path starting with / or a full https:// URL.',
    },
    {
      name: 'title',
      type: 'text',
      admin: { description: 'Optional. When set, the button is shown in a highlighted card with this title.' },
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Optional text under the card title.',
        condition: (_, siblingData) => Boolean(siblingData?.title),
      },
    },
  ],
}
