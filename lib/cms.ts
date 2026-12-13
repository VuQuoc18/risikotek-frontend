import config from "@payload-config";
import { getPayload } from "payload";
import { cache } from "react";

// Server-side only: these read the CMS database through Payload's local API.

export const payloadClient = () => getPayload({ config });

export const getPage = cache(async (slug: string) => {
  const payload = await payloadClient();
  const res = await payload.find({ collection: "pages", where: { slug: { equals: slug } }, limit: 1, depth: 1 });
  return res.docs[0] ?? null;
});

export const getSettings = cache(async () => {
  const payload = await payloadClient();
  return payload.findGlobal({ slug: "site-settings", depth: 0 });
});

export const getAllSlugs = async () => {
  const payload = await payloadClient();
  const res = await payload.find({ collection: "pages", limit: 200, depth: 0, pagination: false });
  return res.docs.map((d) => ({ slug: d.slug, updatedAt: d.updatedAt }));
};
