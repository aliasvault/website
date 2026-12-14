import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`users\` ADD \`reset_password_requested_at\` text;`)
  await db.run(sql`CREATE INDEX \`help_articles_locales_parent_id_idx\` ON \`help_articles_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_help_articles_v_locales_parent_id_idx\` ON \`_help_articles_v_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`faqs_locales_parent_id_idx\` ON \`faqs_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_faqs_v_locales_parent_id_idx\` ON \`_faqs_v_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`posts_locales_parent_id_idx\` ON \`posts_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_posts_v_locales_parent_id_idx\` ON \`_posts_v_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`news_locales_parent_id_idx\` ON \`news_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_news_v_locales_parent_id_idx\` ON \`_news_v_locales\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`media_locales_parent_id_idx\` ON \`media_locales\` (\`_parent_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP INDEX \`help_articles_locales_parent_id_idx\`;`)
  await db.run(sql`DROP INDEX \`_help_articles_v_locales_parent_id_idx\`;`)
  await db.run(sql`DROP INDEX \`faqs_locales_parent_id_idx\`;`)
  await db.run(sql`DROP INDEX \`_faqs_v_locales_parent_id_idx\`;`)
  await db.run(sql`DROP INDEX \`posts_locales_parent_id_idx\`;`)
  await db.run(sql`DROP INDEX \`_posts_v_locales_parent_id_idx\`;`)
  await db.run(sql`DROP INDEX \`news_locales_parent_id_idx\`;`)
  await db.run(sql`DROP INDEX \`_news_v_locales_parent_id_idx\`;`)
  await db.run(sql`DROP INDEX \`media_locales_parent_id_idx\`;`)
  await db.run(sql`ALTER TABLE \`users\` DROP COLUMN \`reset_password_requested_at\`;`)
}
