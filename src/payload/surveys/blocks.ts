import type { Block, Field } from 'payload'

/** Question types the form-builder plugin doesn't include. */

const nameAndLabel: Field = {
  type: 'row',
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      admin: {
        width: '50%',
        description: 'Stored with each answer, e.g. "how_heard". Same for all languages.',
      },
    },
    { name: 'label', type: 'text', localized: true, required: true, admin: { width: '50%' } },
  ],
}

const required: Field = { name: 'required', type: 'checkbox' }

export const MultipleChoiceBlock: Block = {
  slug: 'multipleChoice',
  interfaceName: 'SurveyMultipleChoiceBlock',
  labels: { singular: 'Multiple choice', plural: 'Multiple choice' },
  fields: [
    nameAndLabel,
    {
      name: 'options',
      type: 'array',
      minRows: 1,
      required: true,
      labels: { singular: 'Option', plural: 'Options' },
      admin: { description: 'Respondents can pick several options.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', localized: true, required: true, admin: { width: '50%' } },
            {
              name: 'value',
              type: 'text',
              required: true,
              admin: { width: '50%', description: 'Stored value, e.g. "reddit". Same for all languages.' },
            },
          ],
        },
      ],
    },
    required,
  ],
}

export const RatingBlock: Block = {
  slug: 'rating',
  interfaceName: 'SurveyRatingBlock',
  labels: { singular: 'Rating scale', plural: 'Rating scales' },
  fields: [
    nameAndLabel,
    {
      name: 'scale',
      type: 'select',
      required: true,
      defaultValue: '1-5',
      options: [
        { label: '1 to 5', value: '1-5' },
        { label: '0 to 10 (e.g. "How likely are you to recommend…")', value: '0-10' },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'minLabel',
          type: 'text',
          localized: true,
          admin: { width: '50%', description: 'Shown under the lowest number, e.g. "Not likely".' },
        },
        {
          name: 'maxLabel',
          type: 'text',
          localized: true,
          admin: { width: '50%', description: 'Shown under the highest number, e.g. "Very likely".' },
        },
      ],
    },
    required,
  ],
}
