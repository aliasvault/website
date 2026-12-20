import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`help_articles\` ADD \`published_at\` text;`)
  await db.run(sql`ALTER TABLE \`_help_articles_v\` ADD \`version_published_at\` text;`)

  // Articles that are already live: use their creation date as publication date.
  await db.run(sql`UPDATE \`help_articles\` SET \`published_at\` = \`created_at\` WHERE \`_status\` = 'published' AND \`published_at\` IS NULL;`)
  await db.run(sql`UPDATE \`_help_articles_v\` SET \`version_published_at\` = (SELECT h.\`published_at\` FROM \`help_articles\` h WHERE h.\`id\` = \`_help_articles_v\`.\`parent_id\`) WHERE \`version_published_at\` IS NULL;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`help_articles\` DROP COLUMN \`published_at\`;`)
  await db.run(sql`ALTER TABLE \`_help_articles_v\` DROP COLUMN \`version_published_at\`;`)
}
