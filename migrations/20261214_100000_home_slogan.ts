import { type MigrateDownArgs, type MigrateUpArgs, sql } from "@payloadcms/db-postgres";

// Swap the homepage hero slogan in databases seeded before the change.
// Only text still matching the original seed is replaced, so edits made in the CMS are kept.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    UPDATE "pages_blocks_home_hero" SET "title" = 'Knowing what to look for.' WHERE "title" = 'See what connects the case.';
    UPDATE "pages_blocks_home_hero" SET "label" = 'Financial Crime Intelligence' WHERE "label" = 'Financial Crime Intelligence · Knowing what to look for';`);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    UPDATE "pages_blocks_home_hero" SET "title" = 'See what connects the case.' WHERE "title" = 'Knowing what to look for.';
    UPDATE "pages_blocks_home_hero" SET "label" = 'Financial Crime Intelligence · Knowing what to look for' WHERE "label" = 'Financial Crime Intelligence';`);
}
