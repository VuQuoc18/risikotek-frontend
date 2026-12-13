import type { GlobalConfig } from "payload";
import { revalidatePath } from "next/cache";

const linkFields = [
  { name: "label", type: "text", required: true },
  { name: "href", type: "text", required: true },
  { name: "newTab", type: "checkbox", label: "Open in a new tab" },
] as const;

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Site settings",
  access: { read: () => true },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Header",
          fields: [
            {
              name: "navigation",
              type: "array",
              fields: [...linkFields, { name: "highlight", type: "checkbox", label: "Highlight (boxed tab)" }],
            },
            {
              name: "headerAction",
              type: "group",
              label: "Header button",
              fields: [...linkFields],
            },
          ],
        },
        {
          label: "Contact",
          fields: [
            { name: "email", type: "email" },
            { name: "phone", type: "text" },
            { name: "phoneHref", type: "text", admin: { description: "e.g. tel:+6597349222" } },
          ],
        },
        {
          label: "Footer",
          fields: [
            { name: "tagline", type: "text" },
            { name: "taglineStrong", type: "text" },
            {
              name: "columns",
              type: "array",
              fields: [{ name: "heading", type: "text", required: true }, { name: "links", type: "array", fields: [...linkFields] }],
            },
            { name: "bottomLeft", type: "text" },
            { name: "bottomRight", type: "text" },
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [
      () => {
        try {
          revalidatePath("/", "layout");
        } catch {
          // Not inside a Next.js request.
        }
      },
    ],
  },
};
