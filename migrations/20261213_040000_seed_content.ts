import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";
import { seed } from "../seed";

// Loads the initial site content into an empty database. Does nothing if pages already exist.
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await seed(payload, req);
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Content is left in place: it may have been edited in the CMS since it was seeded.
}
