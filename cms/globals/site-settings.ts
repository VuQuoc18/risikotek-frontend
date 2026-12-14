import type { GlobalConfig } from "payload";
import { revalidatePath } from "next/cache";
import { actions } from "../fields";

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
          label: "Popup",
          description: "A small announcement that slides in at the bottom right. Visitors who close it do not see it again until the title changes.",
          fields: [
            {
              name: "announcement",
              type: "group",
              label: false,
              fields: [
                { name: "enabled", type: "checkbox", label: "Show the popup", defaultValue: false },
                {
                  type: "row",
                  fields: [
                    {
                      name: "showOn",
                      type: "select",
                      label: "Show on",
                      defaultValue: "home",
                      options: [
                        { label: "Homepage only", value: "home" },
                        { label: "Every page", value: "all" },
                      ],
                    },
                    { name: "delay", type: "number", label: "Delay (seconds)", defaultValue: 3, min: 0, max: 60 },
                  ],
                },
                { name: "kicker", type: "text" },
                { name: "title", type: "text" },
                { name: "text", type: "textarea" },
                {
                  name: "primary",
                  type: "group",
                  label: "Main link",
                  fields: [
                    { name: "label", type: "text" },
                    { name: "href", type: "text" },
                    { name: "newTab", type: "checkbox", label: "Open in a new tab" },
                  ],
                },
                {
                  name: "videoUrl",
                  type: "text",
                  label: "Preview video URL",
                  admin: {
                    description:
                      "Optional. When set, the main link plays this video in a player instead of opening its link. Use a YouTube or Vimeo link, or a direct .mp4 or .webm file.",
                  },
                },
                {
                  name: "videoPoster",
                  type: "text",
                  label: "Video still image URL",
                  admin: { description: "Optional. Shown while an .mp4 or .webm file loads." },
                },
                {
                  name: "modal",
                  type: "group",
                  label: "Video panel",
                  admin: { description: "Heading, text and buttons around the video when it plays." },
                  fields: [{ name: "kicker", type: "text" }, { name: "title", type: "text" }, { name: "text", type: "textarea" }, actions],
                },
                {
                  name: "secondary",
                  type: "group",
                  label: "Second link",
                  fields: [
                    { name: "label", type: "text" },
                    { name: "href", type: "text" },
                    { name: "newTab", type: "checkbox", label: "Open in a new tab" },
                  ],
                },
              ],
            },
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
