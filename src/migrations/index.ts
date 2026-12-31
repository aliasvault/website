import * as migration_20260624_074028_initial_schema from './20260624_074028_initial_schema';
import * as migration_20260624_193323_help_center_schema from './20260624_193323_help_center_schema';
import * as migration_20260624_222124_help_rename_schema from './20260624_222124_help_rename_schema';
import * as migration_20261108_131059_faqs_schema from './20261108_131059_faqs_schema';
import * as migration_20261214_130829_payload_3_96_upgrade from './20261214_130829_payload_3_96_upgrade';
import * as migration_20261214_140018_surveys from './20261214_140018_surveys';
import * as migration_20261220_130300_help_faq_rich_text from './20261220_130300_help_faq_rich_text';
import * as migration_20261220_134553_help_published_date from './20261220_134553_help_published_date';
import * as migration_20261223_101942_pages_schema from './20261223_101942_pages_schema';
import * as migration_20261223_102000_pages_seed from './20261223_102000_pages_seed';
import * as migration_20261227_183641_blog_faq from './20261227_183641_blog_faq';

export const migrations = [
  {
    up: migration_20260624_074028_initial_schema.up,
    down: migration_20260624_074028_initial_schema.down,
    name: '20260624_074028_initial_schema',
  },
  {
    up: migration_20260624_193323_help_center_schema.up,
    down: migration_20260624_193323_help_center_schema.down,
    name: '20260624_193323_help_center_schema',
  },
  {
    up: migration_20260624_222124_help_rename_schema.up,
    down: migration_20260624_222124_help_rename_schema.down,
    name: '20260624_222124_help_rename_schema',
  },
  {
    up: migration_20261108_131059_faqs_schema.up,
    down: migration_20261108_131059_faqs_schema.down,
    name: '20261108_131059_faqs_schema',
  },
  {
    up: migration_20261214_130829_payload_3_96_upgrade.up,
    down: migration_20261214_130829_payload_3_96_upgrade.down,
    name: '20261214_130829_payload_3_96_upgrade',
  },
  {
    up: migration_20261214_140018_surveys.up,
    down: migration_20261214_140018_surveys.down,
    name: '20261214_140018_surveys',
  },
  {
    up: migration_20261220_130300_help_faq_rich_text.up,
    down: migration_20261220_130300_help_faq_rich_text.down,
    name: '20261220_130300_help_faq_rich_text',
  },
  {
    up: migration_20261220_134553_help_published_date.up,
    down: migration_20261220_134553_help_published_date.down,
    name: '20261220_134553_help_published_date',
  },
  {
    up: migration_20261223_101942_pages_schema.up,
    down: migration_20261223_101942_pages_schema.down,
    name: '20261223_101942_pages_schema',
  },
  {
    up: migration_20261223_102000_pages_seed.up,
    down: migration_20261223_102000_pages_seed.down,
    name: '20261223_102000_pages_seed',
  },
  {
    up: migration_20261227_183641_blog_faq.up,
    down: migration_20261227_183641_blog_faq.down,
    name: '20261227_183641_blog_faq'
  },
];
