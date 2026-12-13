import type { Field } from "payload";

/** Optional HTML id so anchor links (#section) can target the block. */
export const anchorId: Field = {
  name: "anchorId",
  type: "text",
  label: "Anchor ID",
  admin: { description: "Optional. Lets links such as #services jump to this block. Letters, numbers and hyphens." },
};

export const background: Field = {
  name: "background",
  type: "select",
  defaultValue: "white",
  options: [
    { label: "White", value: "white" },
    { label: "Light grey", value: "soft" },
    { label: "Brand navy", value: "blue" },
  ],
};

export const sectionHead: Field = {
  name: "head",
  type: "group",
  label: "Section heading",
  fields: [
    { name: "kicker", type: "text", label: "Small label above the heading" },
    { name: "title", type: "text" },
    { name: "text", type: "textarea", label: "Intro text" },
  ],
};

const linkFields: Field[] = [
  { name: "label", type: "text", required: true },
  {
    name: "href",
    type: "text",
    required: true,
    admin: { description: "A page path such as /contact-us, an anchor such as #services, or a full URL." },
  },
];

export const actions: Field = {
  name: "actions",
  type: "array",
  label: "Buttons",
  labels: { singular: "Button", plural: "Buttons" },
  fields: [
    ...linkFields,
    {
      name: "style",
      type: "select",
      defaultValue: "primary",
      options: [
        { label: "Orange (primary)", value: "primary" },
        { label: "Navy outline", value: "secondary" },
        { label: "White (on dark)", value: "light" },
        { label: "White outline (on dark)", value: "ghost-light" },
      ],
    },
    { name: "newTab", type: "checkbox", label: "Open in a new tab" },
  ],
};

export const link = (name: string, label: string): Field => ({
  name,
  type: "group",
  label,
  fields: [
    { name: "label", type: "text" },
    { name: "href", type: "text" },
    { name: "newTab", type: "checkbox", label: "Open in a new tab" },
  ],
});

/** A repeatable title + text pair, the most common list item on the site. */
export const items = (name: string, label: string, extra: Field[] = []): Field => ({
  name,
  type: "array",
  label,
  fields: [{ name: "title", type: "text", required: true }, { name: "text", type: "textarea" }, ...extra],
});

export const textList = (name: string, label: string): Field => ({
  name,
  type: "array",
  label,
  fields: [{ name: "text", type: "text", required: true }],
});
