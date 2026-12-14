import path from "path";
import { fileURLToPath } from "url";
import type { Payload, PayloadRequest } from "payload";
import { pages, seedImages, settings, type SeedImage } from "./content";

const imgDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../public/assets/img");

/**
 * Loads the initial site content into a database that has no pages. Run after migrations by `npm run seed`.
 * Images are uploaded to the Media collection; blocks reference them by id.
 */
export async function seed(payload: Payload, req?: PayloadRequest) {
  const existing = await payload.count({ collection: "pages", req });
  if (existing.totalDocs > 0) {
    payload.logger.info("Seed skipped: pages already exist.");
    return;
  }

  const media: Partial<Record<SeedImage, number | string>> = {};
  for (const [file, alt] of Object.entries(seedImages) as [SeedImage, string][]) {
    const doc = await payload.create({ collection: "media", data: { alt }, filePath: path.join(imgDir, file), req });
    media[file] = doc.id;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  await payload.updateGlobal({ slug: "site-settings", data: settings as any, req });

  for (const page of pages) {
    const layout = page.layout.map((b) => (b.image ? { ...b, image: media[b.image] } : b));
    await payload.create({
      collection: "pages",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      data: { ...page, layout } as any,
      req,
    });
  }
  payload.logger.info(`Seeded ${pages.length} pages and site settings.`);
}
