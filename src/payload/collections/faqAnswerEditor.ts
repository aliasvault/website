import {
  BoldFeature,
  InlineCodeFeature,
  InlineToolbarFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  UnorderedListFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

/**
 * Restricted rich text for short FAQ answers (Faqs collection and the FAQ on
 * Help articles): paragraphs, emphasis, links, lists and inline code. Markdown
 * shortcuts such as `[text](url)` and `**bold**` convert while typing.
 */
export const faqAnswerFeatures = () => [
  ParagraphFeature(),
  BoldFeature(),
  ItalicFeature(),
  InlineCodeFeature(),
  LinkFeature(),
  UnorderedListFeature(),
  OrderedListFeature(),
  InlineToolbarFeature(),
]

export const faqAnswerEditor = lexicalEditor({ features: faqAnswerFeatures })
