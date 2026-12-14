import type { MigrateDownArgs, MigrateUpArgs } from "@payloadcms/db-postgres";

const OLD = { label: "Financial Crime Intelligence · Knowing what to look for", title: "See what connects the case." };
const NEW = { label: "Financial Crime Intelligence", title: "Knowing what to look for." };

// Swap the homepage hero slogan in databases seeded before the change.
// Only text still matching the original seed is replaced, so edits made in the CMS are kept.
async function swap(payload: MigrateUpArgs["payload"], req: MigrateUpArgs["req"], from: typeof OLD, to: typeof NEW) {
  const { docs } = await payload.find({ collection: "pages", where: { slug: { equals: "home" } }, depth: 0, limit: 1, req });
  const page = docs[0];
  if (!page?.layout) return;
  let changed = false;
  const layout = page.layout.map((block) => {
    if (block.blockType !== "homeHero") return block;
    const next = { ...block };
    if (next.title === from.title) ((next.title = to.title), (changed = true));
    if (next.label === from.label) ((next.label = to.label), (changed = true));
    return next;
  });
  if (changed) await payload.update({ collection: "pages", id: page.id, data: { layout }, req });
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await swap(payload, req, OLD, NEW);
}

export async function down({ payload, req }: MigrateDownArgs): Promise<void> {
  await swap(payload, req, NEW, OLD);
}
