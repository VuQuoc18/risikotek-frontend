import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_leader_feature_actions_style" AS ENUM('primary', 'secondary', 'light', 'ghost-light');
  CREATE TYPE "public"."enum_pages_blocks_leader_feature_background" AS ENUM('white', 'soft', 'blue');
  CREATE TABLE "pages_blocks_leader_feature_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_leader_feature_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"style" "enum_pages_blocks_leader_feature_actions_style" DEFAULT 'primary',
  	"new_tab" boolean
  );
  
  CREATE TABLE "pages_blocks_leader_feature" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"background" "enum_pages_blocks_leader_feature_background" DEFAULT 'white',
  	"head_kicker" varchar,
  	"head_title" varchar,
  	"head_text" varchar,
  	"role" varchar,
  	"name" varchar NOT NULL,
  	"bio" varchar,
  	"media_label" varchar,
  	"media_title" varchar,
  	"media_video_url" varchar,
  	"media_text" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_callout" ADD COLUMN "video_src" varchar;
  ALTER TABLE "pages_blocks_callout" ADD COLUMN "video_poster" varchar;
  ALTER TABLE "pages_blocks_callout" ADD COLUMN "video_caption" varchar;
  ALTER TABLE "pages_blocks_leader_feature_facts" ADD CONSTRAINT "pages_blocks_leader_feature_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_leader_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_leader_feature_actions" ADD CONSTRAINT "pages_blocks_leader_feature_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_leader_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_leader_feature" ADD CONSTRAINT "pages_blocks_leader_feature_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_leader_feature_facts_order_idx" ON "pages_blocks_leader_feature_facts" USING btree ("_order");
  CREATE INDEX "pages_blocks_leader_feature_facts_parent_id_idx" ON "pages_blocks_leader_feature_facts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_leader_feature_actions_order_idx" ON "pages_blocks_leader_feature_actions" USING btree ("_order");
  CREATE INDEX "pages_blocks_leader_feature_actions_parent_id_idx" ON "pages_blocks_leader_feature_actions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_leader_feature_order_idx" ON "pages_blocks_leader_feature" USING btree ("_order");
  CREATE INDEX "pages_blocks_leader_feature_parent_id_idx" ON "pages_blocks_leader_feature" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_leader_feature_path_idx" ON "pages_blocks_leader_feature" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_leader_feature_facts" CASCADE;
  DROP TABLE "pages_blocks_leader_feature_actions" CASCADE;
  DROP TABLE "pages_blocks_leader_feature" CASCADE;
  ALTER TABLE "pages_blocks_callout" DROP COLUMN "video_src";
  ALTER TABLE "pages_blocks_callout" DROP COLUMN "video_poster";
  ALTER TABLE "pages_blocks_callout" DROP COLUMN "video_caption";
  DROP TYPE "public"."enum_pages_blocks_leader_feature_actions_style";
  DROP TYPE "public"."enum_pages_blocks_leader_feature_background";`)
}
