import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SERVER_URL || "https://risikotek.com";
export const SITE_NAME = "RisikoTek";

/** Default share image (1200×630) used when a page has none of its own. */
export const shareImage = {
  url: "/assets/img/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "RisikoTek: financial crime intelligence",
};

/** Open Graph and Twitter tags for a page. Next.js replaces these objects whole, so each page sends all of them. */
export function socialMeta({ title, description, path }: { title: string; description?: string; path: string }): Metadata {
  return {
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_SG",
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [shareImage.url] },
  };
}
