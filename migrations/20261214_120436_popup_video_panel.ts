import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_site_settings_announcement_modal_actions_style" AS ENUM('primary', 'secondary', 'light', 'ghost-light');
  CREATE TABLE "site_settings_announcement_modal_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"style" "enum_site_settings_announcement_modal_actions_style" DEFAULT 'primary',
  	"new_tab" boolean
  );
  
  ALTER TABLE "site_settings" ADD COLUMN "announcement_video_poster" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "announcement_modal_kicker" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "announcement_modal_title" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "announcement_modal_text" varchar;
  ALTER TABLE "site_settings_announcement_modal_actions" ADD CONSTRAINT "site_settings_announcement_modal_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_settings_announcement_modal_actions_order_idx" ON "site_settings_announcement_modal_actions" USING btree ("_order");
  CREATE INDEX "site_settings_announcement_modal_actions_parent_id_idx" ON "site_settings_announcement_modal_actions" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "site_settings_announcement_modal_actions" CASCADE;
  ALTER TABLE "site_settings" DROP COLUMN "announcement_video_poster";
  ALTER TABLE "site_settings" DROP COLUMN "announcement_modal_kicker";
  ALTER TABLE "site_settings" DROP COLUMN "announcement_modal_title";
  ALTER TABLE "site_settings" DROP COLUMN "announcement_modal_text";
  DROP TYPE "public"."enum_site_settings_announcement_modal_actions_style";`)
}
