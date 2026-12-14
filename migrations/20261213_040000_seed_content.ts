import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";

// Seeding used to run here. It now runs after all migrations (`npm run seed`), because Payload's data API
// reads every column of the current schema, which later migrations may not have created yet.
// Kept as a no-op so databases that already recorded it stay consistent.
export async function up(_args: MigrateUpArgs): Promise<void> {}

export async function down(_args: MigrateDownArgs): Promise<void> {}
