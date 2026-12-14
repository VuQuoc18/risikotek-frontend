import type { CollectionConfig } from "payload";
import { revalidatePath } from "next/cache";
import { pageBlocks } from "../blocks";

/** Public path for a page: the "home" slug is the site root. */
export const pagePath = (slug?: string | null) => (!slug || slug === "home" ? "/" : `/${slug}`);

const revalidate = (slug?: string | null) => {
  try {
    revalidatePath(pagePath(slug));
    revalidatePath("/sitemap.xml");
  } catch {
    // Outside a Next.js request (CLI, migrations) there is nothing to revalidate.
  }
};

export const Pages: CollectionConfig = {
  slug: "pages",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "updatedAt"],
    preview: (doc) => pagePath(doc.slug as string),
  },
  access: { read: () => true },
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: {
        position: "sidebar",
        description: 'URL path without slashes, e.g. "solutions". Use "home" for the homepage.',
      },
      validate: (v: unknown) =>
        typeof v === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v) ? true : "Use lowercase letters, numbers and hyphens.",
    },
    {
      name: "meta",
      type: "group",
      label: "SEO",
      admin: { position: "sidebar" },
      fields: [
        {
          name: "title",
          type: "text",
          label: "Browser title",
          admin: { description: "Shown in search results and browser tabs. Aim for 50–60 characters, ending in “| RisikoTek”." },
        },
        {
          name: "description",
          type: "textarea",
          admin: { description: "Summary shown under the title in search results and link previews. Aim for 140–160 characters." },
        },
      ],
    },
    { name: "layout", type: "blocks", label: "Page blocks", blocks: pageBlocks },
  ],
  hooks: {
    afterChange: [
      ({ doc, previousDoc }) => {
        revalidate(doc.slug);
        if (previousDoc?.slug && previousDoc.slug !== doc.slug) revalidate(previousDoc.slug);
      },
    ],
    afterDelete: [({ doc }) => revalidate(doc.slug)],
  },
};
