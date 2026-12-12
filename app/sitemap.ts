import { MetadataRoute } from "next";
import { primaryNav, SITE_URL } from "@/lib/site-links";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return primaryNav.map(({ href }) => ({
    url: href === "/" ? SITE_URL : `${SITE_URL}${href}`,
    lastModified,
    changeFrequency: "monthly",
    priority: href === "/" ? 1.0 : 0.8,
  }));
}
