import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_home_hero_actions_style" AS ENUM('primary', 'secondary', 'light', 'ghost-light');
  CREATE TYPE "public"."enum_pages_blocks_galaxy_hero_actions_style" AS ENUM('primary', 'secondary', 'light', 'ghost-light');
  CREATE TYPE "public"."enum_pages_blocks_page_hero_actions_style" AS ENUM('primary', 'secondary', 'light', 'ghost-light');
  CREATE TYPE "public"."enum_pages_blocks_architecture_actions_style" AS ENUM('primary', 'secondary', 'light', 'ghost-light');
  CREATE TYPE "public"."enum_pages_blocks_split_actions_style" AS ENUM('primary', 'secondary', 'light', 'ghost-light');
  CREATE TYPE "public"."enum_pages_blocks_split_background" AS ENUM('white', 'soft', 'blue');
  CREATE TYPE "public"."enum_pages_blocks_split_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_pages_blocks_galaxy_band_actions_style" AS ENUM('primary', 'secondary', 'light', 'ghost-light');
  CREATE TYPE "public"."enum_pages_blocks_card_grid_background" AS ENUM('white', 'soft', 'blue');
  CREATE TYPE "public"."enum_pages_blocks_card_grid_style" AS ENUM('module', 'audience', 'source', 'mission', 'workflow');
  CREATE TYPE "public"."enum_pages_blocks_card_grid_columns" AS ENUM('2', '3', '4', '5');
  CREATE TYPE "public"."enum_pages_blocks_stats_background" AS ENUM('white', 'soft', 'blue');
  CREATE TYPE "public"."enum_pages_blocks_editorial_background" AS ENUM('white', 'soft', 'blue');
  CREATE TYPE "public"."enum_pages_blocks_faq_background" AS ENUM('white', 'soft', 'blue');
  CREATE TYPE "public"."enum_pages_blocks_cta_actions_style" AS ENUM('primary', 'secondary', 'light', 'ghost-light');
  CREATE TYPE "public"."enum_pages_blocks_callout_actions_style" AS ENUM('primary', 'secondary', 'light', 'ghost-light');
  CREATE TYPE "public"."enum_pages_blocks_callout_background" AS ENUM('white', 'soft', 'blue');
  CREATE TYPE "public"."enum_pages_blocks_callout_style" AS ENUM('notice', 'answer');
  CREATE TYPE "public"."enum_pages_blocks_use_case_actions_style" AS ENUM('primary', 'secondary', 'light', 'ghost-light');
  CREATE TYPE "public"."enum_pages_blocks_use_case_background" AS ENUM('white', 'soft', 'blue');
  CREATE TYPE "public"."enum_pages_blocks_roadmap_background" AS ENUM('white', 'soft', 'blue');
  CREATE TYPE "public"."enum_pages_blocks_product_rows_rows_actions_style" AS ENUM('primary', 'secondary', 'light', 'ghost-light');
  CREATE TYPE "public"."enum_pages_blocks_product_rows_background" AS ENUM('white', 'soft', 'blue');
  CREATE TYPE "public"."enum_pages_blocks_timeline_background" AS ENUM('white', 'soft', 'blue');
  CREATE TYPE "public"."enum_pages_blocks_people_background" AS ENUM('white', 'soft', 'blue');
  CREATE TYPE "public"."enum_pages_blocks_guides_background" AS ENUM('white', 'soft', 'blue');
  CREATE TYPE "public"."enum_pages_blocks_contact_form_form_fields_kind" AS ENUM('text', 'email', 'tel', 'select', 'textarea');
  CREATE TYPE "public"."enum_pages_blocks_contact_form_background" AS ENUM('white', 'soft', 'blue');
  CREATE TABLE "pages_blocks_home_hero_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"style" "enum_pages_blocks_home_hero_actions_style" DEFAULT 'primary',
  	"new_tab" boolean
  );
  
  CREATE TABLE "pages_blocks_home_hero_meta" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_home_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"title" varchar NOT NULL,
  	"lead" varchar,
  	"visual_index" varchar DEFAULT '01',
  	"visual_index_label" varchar,
  	"caption_title" varchar,
  	"caption_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_galaxy_hero_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"style" "enum_pages_blocks_galaxy_hero_actions_style" DEFAULT 'primary',
  	"new_tab" boolean
  );
  
  CREATE TABLE "pages_blocks_galaxy_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar NOT NULL,
  	"lead" varchar,
  	"stage_label" varchar,
  	"counter_value" varchar DEFAULT '∞',
  	"counter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_page_hero_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"style" "enum_pages_blocks_page_hero_actions_style" DEFAULT 'primary',
  	"new_tab" boolean
  );
  
  CREATE TABLE "pages_blocks_page_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar NOT NULL,
  	"lead" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_ribbon_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_ribbon" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_marquee_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_marquee" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Highlights',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_anchor_nav_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_anchor_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_architecture_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"style" "enum_pages_blocks_architecture_actions_style" DEFAULT 'primary',
  	"new_tab" boolean
  );
  
  CREATE TABLE "pages_blocks_architecture_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_architecture" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"head_kicker" varchar,
  	"head_title" varchar,
  	"head_text" varchar,
  	"product_label" varchar,
  	"title" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_split_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_split_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"style" "enum_pages_blocks_split_actions_style" DEFAULT 'primary',
  	"new_tab" boolean
  );
  
  CREATE TABLE "pages_blocks_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"background" "enum_pages_blocks_split_background" DEFAULT 'white',
  	"image_id" integer,
  	"image_position" "enum_pages_blocks_split_image_position" DEFAULT 'left',
  	"kicker" varchar,
  	"title" varchar NOT NULL,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_galaxy_band_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_galaxy_band_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"style" "enum_pages_blocks_galaxy_band_actions_style" DEFAULT 'primary',
  	"new_tab" boolean
  );
  
  CREATE TABLE "pages_blocks_galaxy_band_legend" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_galaxy_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"kicker" varchar,
  	"title" varchar NOT NULL,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_card_grid_cards_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_card_grid_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_card_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"background" "enum_pages_blocks_card_grid_background" DEFAULT 'white',
  	"head_kicker" varchar,
  	"head_title" varchar,
  	"head_text" varchar,
  	"style" "enum_pages_blocks_card_grid_style" DEFAULT 'module',
  	"columns" "enum_pages_blocks_card_grid_columns" DEFAULT '3',
  	"footnote_title" varchar,
  	"footnote_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_stats_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"background" "enum_pages_blocks_stats_background" DEFAULT 'white',
  	"head_kicker" varchar,
  	"head_title" varchar,
  	"head_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_editorial_stories" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag" varchar,
  	"title" varchar NOT NULL,
  	"text" varchar,
  	"href" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_editorial" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"background" "enum_pages_blocks_editorial_background" DEFAULT 'white',
  	"head_kicker" varchar,
  	"head_title" varchar,
  	"head_text" varchar,
  	"panel_kicker" varchar,
  	"panel_title" varchar,
  	"panel_text" varchar,
  	"panel_link_label" varchar,
  	"panel_link_href" varchar,
  	"panel_link_new_tab" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"background" "enum_pages_blocks_faq_background" DEFAULT 'white',
  	"head_kicker" varchar,
  	"head_title" varchar,
  	"head_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cta_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"style" "enum_pages_blocks_cta_actions_style" DEFAULT 'primary',
  	"new_tab" boolean
  );
  
  CREATE TABLE "pages_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_callout_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"style" "enum_pages_blocks_callout_actions_style" DEFAULT 'primary',
  	"new_tab" boolean
  );
  
  CREATE TABLE "pages_blocks_callout" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"background" "enum_pages_blocks_callout_background" DEFAULT 'white',
  	"head_kicker" varchar,
  	"head_title" varchar,
  	"head_text" varchar,
  	"style" "enum_pages_blocks_callout_style" DEFAULT 'notice',
  	"title" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_use_case_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"style" "enum_pages_blocks_use_case_actions_style" DEFAULT 'primary',
  	"new_tab" boolean
  );
  
  CREATE TABLE "pages_blocks_use_case" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"background" "enum_pages_blocks_use_case_background" DEFAULT 'white',
  	"kicker" varchar,
  	"title" varchar NOT NULL,
  	"text" varchar,
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_roadmap_future_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_roadmap" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"background" "enum_pages_blocks_roadmap_background" DEFAULT 'white',
  	"head_kicker" varchar,
  	"head_title" varchar,
  	"head_text" varchar,
  	"current_tag" varchar,
  	"current_title" varchar,
  	"current_text" varchar,
  	"future_tag" varchar,
  	"future_title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_product_rows_rows_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"style" "enum_pages_blocks_product_rows_rows_actions_style" DEFAULT 'primary',
  	"new_tab" boolean
  );
  
  CREATE TABLE "pages_blocks_product_rows_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_product_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"background" "enum_pages_blocks_product_rows_background" DEFAULT 'white',
  	"head_kicker" varchar,
  	"head_title" varchar,
  	"head_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_case_list_cases_approach" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_case_list_cases_patterns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_case_list_cases" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"case_id" varchar,
  	"tag" varchar,
  	"title" varchar NOT NULL,
  	"summary" varchar,
  	"client" varchar,
  	"domain" varchar,
  	"outcome" varchar
  );
  
  CREATE TABLE "pages_blocks_case_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"show_links" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_timeline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"when" varchar,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"background" "enum_pages_blocks_timeline_background" DEFAULT 'white',
  	"head_kicker" varchar,
  	"head_title" varchar,
  	"head_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_people_people" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"role" varchar,
  	"name" varchar NOT NULL,
  	"bio" varchar
  );
  
  CREATE TABLE "pages_blocks_people" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"background" "enum_pages_blocks_people_background" DEFAULT 'white',
  	"head_kicker" varchar,
  	"head_title" varchar,
  	"head_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_guides_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"guide_id" varchar,
  	"tag" varchar,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_guides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"background" "enum_pages_blocks_guides_background" DEFAULT 'white',
  	"head_kicker" varchar,
  	"head_title" varchar,
  	"head_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_form_details" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL,
  	"href" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_form_form_fields_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_contact_form_form_fields" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"label" varchar NOT NULL,
  	"kind" "enum_pages_blocks_contact_form_form_fields_kind" DEFAULT 'text',
  	"is_required" boolean,
  	"full" boolean
  );
  
  CREATE TABLE "pages_blocks_contact_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor_id" varchar,
  	"background" "enum_pages_blocks_contact_form_background" DEFAULT 'white',
  	"details_kicker" varchar,
  	"details_title" varchar,
  	"details_text" varchar,
  	"notice_title" varchar,
  	"notice_text" varchar,
  	"form_kicker" varchar,
  	"form_title" varchar,
  	"subject" varchar DEFAULT 'Website enquiry' NOT NULL,
  	"submit_label" varchar DEFAULT 'Prepare email',
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"media_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_settings_navigation" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"new_tab" boolean,
  	"highlight" boolean
  );
  
  CREATE TABLE "site_settings_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"new_tab" boolean
  );
  
  CREATE TABLE "site_settings_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"header_action_label" varchar NOT NULL,
  	"header_action_href" varchar NOT NULL,
  	"header_action_new_tab" boolean,
  	"email" varchar,
  	"phone" varchar,
  	"phone_href" varchar,
  	"tagline" varchar,
  	"tagline_strong" varchar,
  	"bottom_left" varchar,
  	"bottom_right" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "pages_blocks_home_hero_actions" ADD CONSTRAINT "pages_blocks_home_hero_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_home_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_hero_meta" ADD CONSTRAINT "pages_blocks_home_hero_meta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_home_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_hero" ADD CONSTRAINT "pages_blocks_home_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_galaxy_hero_actions" ADD CONSTRAINT "pages_blocks_galaxy_hero_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_galaxy_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_galaxy_hero" ADD CONSTRAINT "pages_blocks_galaxy_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_hero_actions" ADD CONSTRAINT "pages_blocks_page_hero_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_hero" ADD CONSTRAINT "pages_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_ribbon_items" ADD CONSTRAINT "pages_blocks_ribbon_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_ribbon"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_ribbon" ADD CONSTRAINT "pages_blocks_ribbon_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_marquee_items" ADD CONSTRAINT "pages_blocks_marquee_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_marquee"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_marquee" ADD CONSTRAINT "pages_blocks_marquee_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_anchor_nav_links" ADD CONSTRAINT "pages_blocks_anchor_nav_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_anchor_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_anchor_nav" ADD CONSTRAINT "pages_blocks_anchor_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_architecture_actions" ADD CONSTRAINT "pages_blocks_architecture_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_architecture"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_architecture_rows" ADD CONSTRAINT "pages_blocks_architecture_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_architecture"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_architecture" ADD CONSTRAINT "pages_blocks_architecture_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_split_features" ADD CONSTRAINT "pages_blocks_split_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_split_actions" ADD CONSTRAINT "pages_blocks_split_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_split" ADD CONSTRAINT "pages_blocks_split_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_split" ADD CONSTRAINT "pages_blocks_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_galaxy_band_points" ADD CONSTRAINT "pages_blocks_galaxy_band_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_galaxy_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_galaxy_band_actions" ADD CONSTRAINT "pages_blocks_galaxy_band_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_galaxy_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_galaxy_band_legend" ADD CONSTRAINT "pages_blocks_galaxy_band_legend_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_galaxy_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_galaxy_band" ADD CONSTRAINT "pages_blocks_galaxy_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid_cards_list" ADD CONSTRAINT "pages_blocks_card_grid_cards_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_card_grid_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid_cards" ADD CONSTRAINT "pages_blocks_card_grid_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid" ADD CONSTRAINT "pages_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_items" ADD CONSTRAINT "pages_blocks_stats_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats" ADD CONSTRAINT "pages_blocks_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_editorial_stories" ADD CONSTRAINT "pages_blocks_editorial_stories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_editorial"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_editorial" ADD CONSTRAINT "pages_blocks_editorial_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_items" ADD CONSTRAINT "pages_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_actions" ADD CONSTRAINT "pages_blocks_cta_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta" ADD CONSTRAINT "pages_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_callout_actions" ADD CONSTRAINT "pages_blocks_callout_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_callout"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_callout" ADD CONSTRAINT "pages_blocks_callout_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_use_case_actions" ADD CONSTRAINT "pages_blocks_use_case_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_use_case"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_use_case" ADD CONSTRAINT "pages_blocks_use_case_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_roadmap_future_items" ADD CONSTRAINT "pages_blocks_roadmap_future_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_roadmap"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_roadmap" ADD CONSTRAINT "pages_blocks_roadmap_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_rows_rows_actions" ADD CONSTRAINT "pages_blocks_product_rows_rows_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_product_rows_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_rows_rows" ADD CONSTRAINT "pages_blocks_product_rows_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_product_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_rows" ADD CONSTRAINT "pages_blocks_product_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_case_list_cases_approach" ADD CONSTRAINT "pages_blocks_case_list_cases_approach_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_case_list_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_case_list_cases_patterns" ADD CONSTRAINT "pages_blocks_case_list_cases_patterns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_case_list_cases"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_case_list_cases" ADD CONSTRAINT "pages_blocks_case_list_cases_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_case_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_case_list" ADD CONSTRAINT "pages_blocks_case_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline_items" ADD CONSTRAINT "pages_blocks_timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline" ADD CONSTRAINT "pages_blocks_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_people_people" ADD CONSTRAINT "pages_blocks_people_people_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_people"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_people" ADD CONSTRAINT "pages_blocks_people_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_guides_items" ADD CONSTRAINT "pages_blocks_guides_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_guides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_guides" ADD CONSTRAINT "pages_blocks_guides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_form_details" ADD CONSTRAINT "pages_blocks_contact_form_details_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_form_form_fields_options" ADD CONSTRAINT "pages_blocks_contact_form_form_fields_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact_form_form_fields"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_form_form_fields" ADD CONSTRAINT "pages_blocks_contact_form_form_fields_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_contact_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_form" ADD CONSTRAINT "pages_blocks_contact_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_navigation" ADD CONSTRAINT "site_settings_navigation_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_columns_links" ADD CONSTRAINT "site_settings_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_columns" ADD CONSTRAINT "site_settings_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_home_hero_actions_order_idx" ON "pages_blocks_home_hero_actions" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_hero_actions_parent_id_idx" ON "pages_blocks_home_hero_actions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_hero_meta_order_idx" ON "pages_blocks_home_hero_meta" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_hero_meta_parent_id_idx" ON "pages_blocks_home_hero_meta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_hero_order_idx" ON "pages_blocks_home_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_hero_parent_id_idx" ON "pages_blocks_home_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_hero_path_idx" ON "pages_blocks_home_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_galaxy_hero_actions_order_idx" ON "pages_blocks_galaxy_hero_actions" USING btree ("_order");
  CREATE INDEX "pages_blocks_galaxy_hero_actions_parent_id_idx" ON "pages_blocks_galaxy_hero_actions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_galaxy_hero_order_idx" ON "pages_blocks_galaxy_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_galaxy_hero_parent_id_idx" ON "pages_blocks_galaxy_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_galaxy_hero_path_idx" ON "pages_blocks_galaxy_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_page_hero_actions_order_idx" ON "pages_blocks_page_hero_actions" USING btree ("_order");
  CREATE INDEX "pages_blocks_page_hero_actions_parent_id_idx" ON "pages_blocks_page_hero_actions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_hero_order_idx" ON "pages_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_page_hero_parent_id_idx" ON "pages_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_hero_path_idx" ON "pages_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_ribbon_items_order_idx" ON "pages_blocks_ribbon_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_ribbon_items_parent_id_idx" ON "pages_blocks_ribbon_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_ribbon_order_idx" ON "pages_blocks_ribbon" USING btree ("_order");
  CREATE INDEX "pages_blocks_ribbon_parent_id_idx" ON "pages_blocks_ribbon" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_ribbon_path_idx" ON "pages_blocks_ribbon" USING btree ("_path");
  CREATE INDEX "pages_blocks_marquee_items_order_idx" ON "pages_blocks_marquee_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_marquee_items_parent_id_idx" ON "pages_blocks_marquee_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_marquee_order_idx" ON "pages_blocks_marquee" USING btree ("_order");
  CREATE INDEX "pages_blocks_marquee_parent_id_idx" ON "pages_blocks_marquee" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_marquee_path_idx" ON "pages_blocks_marquee" USING btree ("_path");
  CREATE INDEX "pages_blocks_anchor_nav_links_order_idx" ON "pages_blocks_anchor_nav_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_anchor_nav_links_parent_id_idx" ON "pages_blocks_anchor_nav_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_anchor_nav_order_idx" ON "pages_blocks_anchor_nav" USING btree ("_order");
  CREATE INDEX "pages_blocks_anchor_nav_parent_id_idx" ON "pages_blocks_anchor_nav" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_anchor_nav_path_idx" ON "pages_blocks_anchor_nav" USING btree ("_path");
  CREATE INDEX "pages_blocks_architecture_actions_order_idx" ON "pages_blocks_architecture_actions" USING btree ("_order");
  CREATE INDEX "pages_blocks_architecture_actions_parent_id_idx" ON "pages_blocks_architecture_actions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_architecture_rows_order_idx" ON "pages_blocks_architecture_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_architecture_rows_parent_id_idx" ON "pages_blocks_architecture_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_architecture_order_idx" ON "pages_blocks_architecture" USING btree ("_order");
  CREATE INDEX "pages_blocks_architecture_parent_id_idx" ON "pages_blocks_architecture" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_architecture_path_idx" ON "pages_blocks_architecture" USING btree ("_path");
  CREATE INDEX "pages_blocks_split_features_order_idx" ON "pages_blocks_split_features" USING btree ("_order");
  CREATE INDEX "pages_blocks_split_features_parent_id_idx" ON "pages_blocks_split_features" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_split_actions_order_idx" ON "pages_blocks_split_actions" USING btree ("_order");
  CREATE INDEX "pages_blocks_split_actions_parent_id_idx" ON "pages_blocks_split_actions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_split_order_idx" ON "pages_blocks_split" USING btree ("_order");
  CREATE INDEX "pages_blocks_split_parent_id_idx" ON "pages_blocks_split" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_split_path_idx" ON "pages_blocks_split" USING btree ("_path");
  CREATE INDEX "pages_blocks_split_image_idx" ON "pages_blocks_split" USING btree ("image_id");
  CREATE INDEX "pages_blocks_galaxy_band_points_order_idx" ON "pages_blocks_galaxy_band_points" USING btree ("_order");
  CREATE INDEX "pages_blocks_galaxy_band_points_parent_id_idx" ON "pages_blocks_galaxy_band_points" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_galaxy_band_actions_order_idx" ON "pages_blocks_galaxy_band_actions" USING btree ("_order");
  CREATE INDEX "pages_blocks_galaxy_band_actions_parent_id_idx" ON "pages_blocks_galaxy_band_actions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_galaxy_band_legend_order_idx" ON "pages_blocks_galaxy_band_legend" USING btree ("_order");
  CREATE INDEX "pages_blocks_galaxy_band_legend_parent_id_idx" ON "pages_blocks_galaxy_band_legend" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_galaxy_band_order_idx" ON "pages_blocks_galaxy_band" USING btree ("_order");
  CREATE INDEX "pages_blocks_galaxy_band_parent_id_idx" ON "pages_blocks_galaxy_band" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_galaxy_band_path_idx" ON "pages_blocks_galaxy_band" USING btree ("_path");
  CREATE INDEX "pages_blocks_card_grid_cards_list_order_idx" ON "pages_blocks_card_grid_cards_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_card_grid_cards_list_parent_id_idx" ON "pages_blocks_card_grid_cards_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_card_grid_cards_order_idx" ON "pages_blocks_card_grid_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_card_grid_cards_parent_id_idx" ON "pages_blocks_card_grid_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_card_grid_order_idx" ON "pages_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_card_grid_parent_id_idx" ON "pages_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_card_grid_path_idx" ON "pages_blocks_card_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_stats_items_order_idx" ON "pages_blocks_stats_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_items_parent_id_idx" ON "pages_blocks_stats_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_order_idx" ON "pages_blocks_stats" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_parent_id_idx" ON "pages_blocks_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_path_idx" ON "pages_blocks_stats" USING btree ("_path");
  CREATE INDEX "pages_blocks_editorial_stories_order_idx" ON "pages_blocks_editorial_stories" USING btree ("_order");
  CREATE INDEX "pages_blocks_editorial_stories_parent_id_idx" ON "pages_blocks_editorial_stories" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_editorial_order_idx" ON "pages_blocks_editorial" USING btree ("_order");
  CREATE INDEX "pages_blocks_editorial_parent_id_idx" ON "pages_blocks_editorial" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_editorial_path_idx" ON "pages_blocks_editorial" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_items_order_idx" ON "pages_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_items_parent_id_idx" ON "pages_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "pages_blocks_faq" USING btree ("_path");
  CREATE INDEX "pages_blocks_cta_actions_order_idx" ON "pages_blocks_cta_actions" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_actions_parent_id_idx" ON "pages_blocks_cta_actions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_order_idx" ON "pages_blocks_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_parent_id_idx" ON "pages_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_path_idx" ON "pages_blocks_cta" USING btree ("_path");
  CREATE INDEX "pages_blocks_callout_actions_order_idx" ON "pages_blocks_callout_actions" USING btree ("_order");
  CREATE INDEX "pages_blocks_callout_actions_parent_id_idx" ON "pages_blocks_callout_actions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_callout_order_idx" ON "pages_blocks_callout" USING btree ("_order");
  CREATE INDEX "pages_blocks_callout_parent_id_idx" ON "pages_blocks_callout" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_callout_path_idx" ON "pages_blocks_callout" USING btree ("_path");
  CREATE INDEX "pages_blocks_use_case_actions_order_idx" ON "pages_blocks_use_case_actions" USING btree ("_order");
  CREATE INDEX "pages_blocks_use_case_actions_parent_id_idx" ON "pages_blocks_use_case_actions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_use_case_order_idx" ON "pages_blocks_use_case" USING btree ("_order");
  CREATE INDEX "pages_blocks_use_case_parent_id_idx" ON "pages_blocks_use_case" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_use_case_path_idx" ON "pages_blocks_use_case" USING btree ("_path");
  CREATE INDEX "pages_blocks_roadmap_future_items_order_idx" ON "pages_blocks_roadmap_future_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_roadmap_future_items_parent_id_idx" ON "pages_blocks_roadmap_future_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_roadmap_order_idx" ON "pages_blocks_roadmap" USING btree ("_order");
  CREATE INDEX "pages_blocks_roadmap_parent_id_idx" ON "pages_blocks_roadmap" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_roadmap_path_idx" ON "pages_blocks_roadmap" USING btree ("_path");
  CREATE INDEX "pages_blocks_product_rows_rows_actions_order_idx" ON "pages_blocks_product_rows_rows_actions" USING btree ("_order");
  CREATE INDEX "pages_blocks_product_rows_rows_actions_parent_id_idx" ON "pages_blocks_product_rows_rows_actions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_product_rows_rows_order_idx" ON "pages_blocks_product_rows_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_product_rows_rows_parent_id_idx" ON "pages_blocks_product_rows_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_product_rows_order_idx" ON "pages_blocks_product_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_product_rows_parent_id_idx" ON "pages_blocks_product_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_product_rows_path_idx" ON "pages_blocks_product_rows" USING btree ("_path");
  CREATE INDEX "pages_blocks_case_list_cases_approach_order_idx" ON "pages_blocks_case_list_cases_approach" USING btree ("_order");
  CREATE INDEX "pages_blocks_case_list_cases_approach_parent_id_idx" ON "pages_blocks_case_list_cases_approach" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_case_list_cases_patterns_order_idx" ON "pages_blocks_case_list_cases_patterns" USING btree ("_order");
  CREATE INDEX "pages_blocks_case_list_cases_patterns_parent_id_idx" ON "pages_blocks_case_list_cases_patterns" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_case_list_cases_order_idx" ON "pages_blocks_case_list_cases" USING btree ("_order");
  CREATE INDEX "pages_blocks_case_list_cases_parent_id_idx" ON "pages_blocks_case_list_cases" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_case_list_order_idx" ON "pages_blocks_case_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_case_list_parent_id_idx" ON "pages_blocks_case_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_case_list_path_idx" ON "pages_blocks_case_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_timeline_items_order_idx" ON "pages_blocks_timeline_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_timeline_items_parent_id_idx" ON "pages_blocks_timeline_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_timeline_order_idx" ON "pages_blocks_timeline" USING btree ("_order");
  CREATE INDEX "pages_blocks_timeline_parent_id_idx" ON "pages_blocks_timeline" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_timeline_path_idx" ON "pages_blocks_timeline" USING btree ("_path");
  CREATE INDEX "pages_blocks_people_people_order_idx" ON "pages_blocks_people_people" USING btree ("_order");
  CREATE INDEX "pages_blocks_people_people_parent_id_idx" ON "pages_blocks_people_people" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_people_order_idx" ON "pages_blocks_people" USING btree ("_order");
  CREATE INDEX "pages_blocks_people_parent_id_idx" ON "pages_blocks_people" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_people_path_idx" ON "pages_blocks_people" USING btree ("_path");
  CREATE INDEX "pages_blocks_guides_items_order_idx" ON "pages_blocks_guides_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_guides_items_parent_id_idx" ON "pages_blocks_guides_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_guides_order_idx" ON "pages_blocks_guides" USING btree ("_order");
  CREATE INDEX "pages_blocks_guides_parent_id_idx" ON "pages_blocks_guides" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_guides_path_idx" ON "pages_blocks_guides" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_form_details_order_idx" ON "pages_blocks_contact_form_details" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_form_details_parent_id_idx" ON "pages_blocks_contact_form_details" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_form_form_fields_options_order_idx" ON "pages_blocks_contact_form_form_fields_options" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_form_form_fields_options_parent_id_idx" ON "pages_blocks_contact_form_form_fields_options" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_form_form_fields_order_idx" ON "pages_blocks_contact_form_form_fields" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_form_form_fields_parent_id_idx" ON "pages_blocks_contact_form_form_fields" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_form_order_idx" ON "pages_blocks_contact_form" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_form_parent_id_idx" ON "pages_blocks_contact_form" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_form_path_idx" ON "pages_blocks_contact_form" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "site_settings_navigation_order_idx" ON "site_settings_navigation" USING btree ("_order");
  CREATE INDEX "site_settings_navigation_parent_id_idx" ON "site_settings_navigation" USING btree ("_parent_id");
  CREATE INDEX "site_settings_columns_links_order_idx" ON "site_settings_columns_links" USING btree ("_order");
  CREATE INDEX "site_settings_columns_links_parent_id_idx" ON "site_settings_columns_links" USING btree ("_parent_id");
  CREATE INDEX "site_settings_columns_order_idx" ON "site_settings_columns" USING btree ("_order");
  CREATE INDEX "site_settings_columns_parent_id_idx" ON "site_settings_columns" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_home_hero_actions" CASCADE;
  DROP TABLE "pages_blocks_home_hero_meta" CASCADE;
  DROP TABLE "pages_blocks_home_hero" CASCADE;
  DROP TABLE "pages_blocks_galaxy_hero_actions" CASCADE;
  DROP TABLE "pages_blocks_galaxy_hero" CASCADE;
  DROP TABLE "pages_blocks_page_hero_actions" CASCADE;
  DROP TABLE "pages_blocks_page_hero" CASCADE;
  DROP TABLE "pages_blocks_ribbon_items" CASCADE;
  DROP TABLE "pages_blocks_ribbon" CASCADE;
  DROP TABLE "pages_blocks_marquee_items" CASCADE;
  DROP TABLE "pages_blocks_marquee" CASCADE;
  DROP TABLE "pages_blocks_anchor_nav_links" CASCADE;
  DROP TABLE "pages_blocks_anchor_nav" CASCADE;
  DROP TABLE "pages_blocks_architecture_actions" CASCADE;
  DROP TABLE "pages_blocks_architecture_rows" CASCADE;
  DROP TABLE "pages_blocks_architecture" CASCADE;
  DROP TABLE "pages_blocks_split_features" CASCADE;
  DROP TABLE "pages_blocks_split_actions" CASCADE;
  DROP TABLE "pages_blocks_split" CASCADE;
  DROP TABLE "pages_blocks_galaxy_band_points" CASCADE;
  DROP TABLE "pages_blocks_galaxy_band_actions" CASCADE;
  DROP TABLE "pages_blocks_galaxy_band_legend" CASCADE;
  DROP TABLE "pages_blocks_galaxy_band" CASCADE;
  DROP TABLE "pages_blocks_card_grid_cards_list" CASCADE;
  DROP TABLE "pages_blocks_card_grid_cards" CASCADE;
  DROP TABLE "pages_blocks_card_grid" CASCADE;
  DROP TABLE "pages_blocks_stats_items" CASCADE;
  DROP TABLE "pages_blocks_stats" CASCADE;
  DROP TABLE "pages_blocks_editorial_stories" CASCADE;
  DROP TABLE "pages_blocks_editorial" CASCADE;
  DROP TABLE "pages_blocks_faq_items" CASCADE;
  DROP TABLE "pages_blocks_faq" CASCADE;
  DROP TABLE "pages_blocks_cta_actions" CASCADE;
  DROP TABLE "pages_blocks_cta" CASCADE;
  DROP TABLE "pages_blocks_callout_actions" CASCADE;
  DROP TABLE "pages_blocks_callout" CASCADE;
  DROP TABLE "pages_blocks_use_case_actions" CASCADE;
  DROP TABLE "pages_blocks_use_case" CASCADE;
  DROP TABLE "pages_blocks_roadmap_future_items" CASCADE;
  DROP TABLE "pages_blocks_roadmap" CASCADE;
  DROP TABLE "pages_blocks_product_rows_rows_actions" CASCADE;
  DROP TABLE "pages_blocks_product_rows_rows" CASCADE;
  DROP TABLE "pages_blocks_product_rows" CASCADE;
  DROP TABLE "pages_blocks_case_list_cases_approach" CASCADE;
  DROP TABLE "pages_blocks_case_list_cases_patterns" CASCADE;
  DROP TABLE "pages_blocks_case_list_cases" CASCADE;
  DROP TABLE "pages_blocks_case_list" CASCADE;
  DROP TABLE "pages_blocks_timeline_items" CASCADE;
  DROP TABLE "pages_blocks_timeline" CASCADE;
  DROP TABLE "pages_blocks_people_people" CASCADE;
  DROP TABLE "pages_blocks_people" CASCADE;
  DROP TABLE "pages_blocks_guides_items" CASCADE;
  DROP TABLE "pages_blocks_guides" CASCADE;
  DROP TABLE "pages_blocks_contact_form_details" CASCADE;
  DROP TABLE "pages_blocks_contact_form_form_fields_options" CASCADE;
  DROP TABLE "pages_blocks_contact_form_form_fields" CASCADE;
  DROP TABLE "pages_blocks_contact_form" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "site_settings_navigation" CASCADE;
  DROP TABLE "site_settings_columns_links" CASCADE;
  DROP TABLE "site_settings_columns" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_home_hero_actions_style";
  DROP TYPE "public"."enum_pages_blocks_galaxy_hero_actions_style";
  DROP TYPE "public"."enum_pages_blocks_page_hero_actions_style";
  DROP TYPE "public"."enum_pages_blocks_architecture_actions_style";
  DROP TYPE "public"."enum_pages_blocks_split_actions_style";
  DROP TYPE "public"."enum_pages_blocks_split_background";
  DROP TYPE "public"."enum_pages_blocks_split_image_position";
  DROP TYPE "public"."enum_pages_blocks_galaxy_band_actions_style";
  DROP TYPE "public"."enum_pages_blocks_card_grid_background";
  DROP TYPE "public"."enum_pages_blocks_card_grid_style";
  DROP TYPE "public"."enum_pages_blocks_card_grid_columns";
  DROP TYPE "public"."enum_pages_blocks_stats_background";
  DROP TYPE "public"."enum_pages_blocks_editorial_background";
  DROP TYPE "public"."enum_pages_blocks_faq_background";
  DROP TYPE "public"."enum_pages_blocks_cta_actions_style";
  DROP TYPE "public"."enum_pages_blocks_callout_actions_style";
  DROP TYPE "public"."enum_pages_blocks_callout_background";
  DROP TYPE "public"."enum_pages_blocks_callout_style";
  DROP TYPE "public"."enum_pages_blocks_use_case_actions_style";
  DROP TYPE "public"."enum_pages_blocks_use_case_background";
  DROP TYPE "public"."enum_pages_blocks_roadmap_background";
  DROP TYPE "public"."enum_pages_blocks_product_rows_rows_actions_style";
  DROP TYPE "public"."enum_pages_blocks_product_rows_background";
  DROP TYPE "public"."enum_pages_blocks_timeline_background";
  DROP TYPE "public"."enum_pages_blocks_people_background";
  DROP TYPE "public"."enum_pages_blocks_guides_background";
  DROP TYPE "public"."enum_pages_blocks_contact_form_form_fields_kind";
  DROP TYPE "public"."enum_pages_blocks_contact_form_background";`)
}
