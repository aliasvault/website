import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'
import {
  BoldFeature,
  InlineCodeFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  UnorderedListFeature,
  convertLexicalToMarkdown,
  convertMarkdownToLexical,
  editorConfigFactory,
} from '@payloadcms/richtext-lexical'
import type { Payload } from 'payload'

// Help article FAQ answers: plain textarea → rich text (same column, Lexical JSON).
// Existing answers are read as Markdown, so typed [text](url) becomes a real link.

const TABLES = ['help_articles_faq', '_help_articles_v_version_faq'] as const

const editorConfig = (payload: Payload) =>
  editorConfigFactory.fromFeatures({
    config: payload.config,
    features: () => [
      ParagraphFeature(),
      BoldFeature(),
      ItalicFeature(),
      InlineCodeFeature(),
      LinkFeature(),
      UnorderedListFeature(),
      OrderedListFeature(),
    ],
  })

function parseLexical(value: string): { root: unknown } | null {
  try {
    const parsed = JSON.parse(value)
    return parsed && typeof parsed === 'object' && 'root' in parsed ? parsed : null
  } catch {
    return null
  }
}

export async function up({ db, payload }: MigrateUpArgs): Promise<void> {
  const config = await editorConfig(payload)
  for (const table of TABLES) {
    const { rows } = await db.run(sql`SELECT id, answer FROM ${sql.identifier(table)} WHERE answer IS NOT NULL`)
    for (const row of rows) {
      const answer = String(row.answer)
      if (parseLexical(answer)) continue
      const lexical = convertMarkdownToLexical({ editorConfig: config, markdown: answer })
      await db.run(
        sql`UPDATE ${sql.identifier(table)} SET answer = ${JSON.stringify(lexical)} WHERE id = ${row.id}`,
      )
    }
  }
}

export async function down({ db, payload }: MigrateDownArgs): Promise<void> {
  const config = await editorConfig(payload)
  for (const table of TABLES) {
    const { rows } = await db.run(sql`SELECT id, answer FROM ${sql.identifier(table)} WHERE answer IS NOT NULL`)
    for (const row of rows) {
      const lexical = parseLexical(String(row.answer))
      if (!lexical) continue
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const markdown = convertLexicalToMarkdown({ data: lexical as any, editorConfig: config })
      await db.run(sql`UPDATE ${sql.identifier(table)} SET answer = ${markdown} WHERE id = ${row.id}`)
    }
  }
}
