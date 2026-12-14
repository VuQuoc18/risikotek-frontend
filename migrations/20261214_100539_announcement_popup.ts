import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_site_settings_announcement_show_on" AS ENUM('home', 'all');
  ALTER TABLE "site_settings" ADD COLUMN "announcement_enabled" boolean DEFAULT false;
  ALTER TABLE "site_settings" ADD COLUMN "announcement_show_on" "enum_site_settings_announcement_show_on" DEFAULT 'home';
  ALTER TABLE "site_settings" ADD COLUMN "announcement_delay" numeric DEFAULT 3;
  ALTER TABLE "site_settings" ADD COLUMN "announcement_kicker" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "announcement_title" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "announcement_text" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "announcement_primary_label" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "announcement_primary_href" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "announcement_primary_new_tab" boolean;
  ALTER TABLE "site_settings" ADD COLUMN "announcement_video_url" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "announcement_secondary_label" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "announcement_secondary_href" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "announcement_secondary_new_tab" boolean;`)


  // Fill in the launch popup on sites that already have content; a fresh database gets it from the seed.
  await db.execute(sql`
   UPDATE "site_settings" SET
    "announcement_enabled" = true,
    "announcement_show_on" = 'home',
    "announcement_delay" = 3,
    "announcement_kicker" = 'New from RisikoTek',
    "announcement_title" = 'Step inside Investigation Galaxy.',
    "announcement_text" = 'See how RisikoVR turns fragmented intelligence into a navigable universe of entities, funding, trade and evidence.',
    "announcement_primary_label" = 'Watch the preview',
    "announcement_primary_href" = '/investigation-galaxy',
    "announcement_secondary_label" = 'Explore Investigation Galaxy',
    "announcement_secondary_href" = '/investigation-galaxy'
   WHERE "announcement_title" IS NULL;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" DROP COLUMN "announcement_enabled";
  ALTER TABLE "site_settings" DROP COLUMN "announcement_show_on";
  ALTER TABLE "site_settings" DROP COLUMN "announcement_delay";
  ALTER TABLE "site_settings" DROP COLUMN "announcement_kicker";
  ALTER TABLE "site_settings" DROP COLUMN "announcement_title";
  ALTER TABLE "site_settings" DROP COLUMN "announcement_text";
  ALTER TABLE "site_settings" DROP COLUMN "announcement_primary_label";
  ALTER TABLE "site_settings" DROP COLUMN "announcement_primary_href";
  ALTER TABLE "site_settings" DROP COLUMN "announcement_primary_new_tab";
  ALTER TABLE "site_settings" DROP COLUMN "announcement_video_url";
  ALTER TABLE "site_settings" DROP COLUMN "announcement_secondary_label";
  ALTER TABLE "site_settings" DROP COLUMN "announcement_secondary_href";
  ALTER TABLE "site_settings" DROP COLUMN "announcement_secondary_new_tab";
  DROP TYPE "public"."enum_site_settings_announcement_show_on";`)
}
