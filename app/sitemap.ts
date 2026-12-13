import type { MetadataRoute } from "next";
import { getAllSlugs } from "@/lib/cms";

const SITE = process.env.NEXT_PUBLIC_SERVER_URL || "https://risikotek.com";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    const pages = await getAllSlugs();
    return pages.map((p) => ({
      url: p.slug === "home" ? SITE : `${SITE}/${p.slug}`,
      lastModified: new Date(p.updatedAt),
      changeFrequency: "monthly",
      priority: p.slug === "home" ? 1 : 0.8,
    }));
  } catch {
    return [{ url: SITE }];
  }
}
