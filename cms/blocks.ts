import type { Block } from "payload";
import { actions, anchorId, background, items, link, sectionHead, textList } from "./fields";

/**
 * One block per section style the site uses. Editors compose pages from these;
 * colours, type and spacing stay fixed by the brand stylesheet.
 */

export const HomeHero: Block = {
  slug: "homeHero",
  labels: { singular: "Home hero", plural: "Home heroes" },
  fields: [
    { name: "label", type: "text" },
    { name: "title", type: "text", required: true },
    { name: "lead", type: "textarea" },
    actions,
    items("meta", "Highlights under the buttons"),
    { name: "visualIndex", type: "text", defaultValue: "01" },
    { name: "visualIndexLabel", type: "text" },
    { name: "captionTitle", type: "text" },
    { name: "captionText", type: "textarea" },
  ],
};

export const GalaxyHero: Block = {
  slug: "galaxyHero",
  labels: { singular: "Network hero (navy)", plural: "Network heroes" },
  fields: [
    { name: "kicker", type: "text" },
    { name: "title", type: "text", required: true },
    { name: "lead", type: "textarea" },
    actions,
    { name: "stageLabel", type: "text" },
    { name: "counterValue", type: "text", defaultValue: "∞" },
    { name: "counterLabel", type: "text" },
  ],
};

export const PageHero: Block = {
  slug: "pageHero",
  labels: { singular: "Page hero", plural: "Page heroes" },
  fields: [
    { name: "kicker", type: "text" },
    { name: "title", type: "text", required: true },
    { name: "lead", type: "textarea" },
    actions,
  ],
};

export const Ribbon: Block = {
  slug: "ribbon",
  labels: { singular: "Capability ribbon", plural: "Capability ribbons" },
  fields: [items("items", "Items")],
};

export const Marquee: Block = {
  slug: "marquee",
  labels: { singular: "Scrolling ticker", plural: "Scrolling tickers" },
  fields: [{ name: "label", type: "text", defaultValue: "Highlights" }, textList("items", "Items")],
};

export const AnchorNav: Block = {
  slug: "anchorNav",
  labels: { singular: "On-page links", plural: "On-page links" },
  fields: [
    {
      name: "links",
      type: "array",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text", required: true, admin: { description: "For example #services" } },
      ],
    },
  ],
};

export const Architecture: Block = {
  slug: "architecture",
  labels: { singular: "Product architecture", plural: "Product architectures" },
  fields: [
    anchorId,
    sectionHead,
    { name: "productLabel", type: "text" },
    { name: "title", type: "text" },
    { name: "text", type: "textarea" },
    actions,
    {
      name: "rows",
      type: "array",
      fields: [
        { name: "code", type: "text" },
        { name: "title", type: "text", required: true },
        { name: "text", type: "textarea" },
      ],
    },
  ],
};

export const Split: Block = {
  slug: "split",
  labels: { singular: "Photo and text", plural: "Photo and text" },
  fields: [
    anchorId,
    background,
    { name: "image", type: "upload", relationTo: "media" },
    {
      name: "imagePosition",
      type: "select",
      defaultValue: "left",
      options: [
        { label: "Left", value: "left" },
        { label: "Right", value: "right" },
      ],
    },
    { name: "kicker", type: "text" },
    { name: "title", type: "text", required: true },
    { name: "text", type: "textarea" },
    items("features", "Numbered points"),
    actions,
  ],
};

export const GalaxyBand: Block = {
  slug: "galaxyBand",
  labels: { singular: "Network feature band", plural: "Network feature bands" },
  fields: [
    anchorId,
    { name: "kicker", type: "text" },
    { name: "title", type: "text", required: true },
    { name: "text", type: "textarea" },
    items("points", "Points"),
    actions,
    textList("legend", "Legend"),
  ],
};

export const CardGrid: Block = {
  slug: "cardGrid",
  labels: { singular: "Card grid", plural: "Card grids" },
  fields: [
    anchorId,
    background,
    sectionHead,
    {
      name: "style",
      type: "select",
      defaultValue: "module",
      options: [
        { label: "Cards", value: "module" },
        { label: "Tall cards with number", value: "audience" },
        { label: "Cards with Data Wheel icon", value: "source" },
        { label: "Cards with short code", value: "mission" },
        { label: "Numbered steps (best on navy)", value: "workflow" },
      ],
    },
    {
      name: "columns",
      type: "select",
      defaultValue: "3",
      options: ["2", "3", "4", "5"].map((v) => ({ label: `${v} columns`, value: v })),
    },
    {
      name: "cards",
      type: "array",
      fields: [
        { name: "label", type: "text", admin: { description: "Small code or number. Left empty, steps are numbered automatically." } },
        { name: "title", type: "text", required: true },
        { name: "text", type: "textarea" },
        textList("list", "Bullet points"),
      ],
    },
    {
      name: "footnote",
      type: "group",
      fields: [
        { name: "title", type: "text" },
        { name: "text", type: "textarea" },
      ],
    },
  ],
};

export const Stats: Block = {
  slug: "stats",
  labels: { singular: "Key figures", plural: "Key figures" },
  fields: [
    anchorId,
    background,
    sectionHead,
    {
      name: "items",
      type: "array",
      fields: [
        { name: "value", type: "text", required: true, admin: { description: "Figures such as 40+ count up on scroll." } },
        { name: "text", type: "textarea" },
      ],
    },
  ],
};

export const Editorial: Block = {
  slug: "editorial",
  labels: { singular: "Stories and panel", plural: "Stories and panels" },
  fields: [
    anchorId,
    background,
    sectionHead,
    {
      name: "stories",
      type: "array",
      fields: [
        { name: "tag", type: "text" },
        { name: "title", type: "text", required: true },
        { name: "text", type: "textarea" },
        { name: "href", type: "text", required: true },
      ],
    },
    {
      name: "panel",
      type: "group",
      fields: [
        { name: "kicker", type: "text" },
        { name: "title", type: "text" },
        { name: "text", type: "textarea" },
        link("link", "Button"),
      ],
    },
  ],
};

export const Faq: Block = {
  slug: "faq",
  labels: { singular: "FAQ", plural: "FAQs" },
  fields: [
    anchorId,
    background,
    sectionHead,
    {
      name: "items",
      type: "array",
      fields: [
        { name: "question", type: "text", required: true },
        { name: "answer", type: "textarea", required: true },
      ],
    },
  ],
};

export const Cta: Block = {
  slug: "cta",
  labels: { singular: "Call to action band", plural: "Call to action bands" },
  fields: [{ name: "title", type: "text", required: true }, { name: "text", type: "textarea" }, actions],
};

export const Callout: Block = {
  slug: "callout",
  labels: { singular: "Callout", plural: "Callouts" },
  fields: [
    anchorId,
    background,
    sectionHead,
    {
      name: "style",
      type: "select",
      defaultValue: "notice",
      options: [
        { label: "Boxed notice", value: "notice" },
        { label: "Highlighted answer", value: "answer" },
      ],
    },
    { name: "title", type: "text" },
    { name: "text", type: "textarea" },
    actions,
    {
      name: "video",
      type: "group",
      label: "Video beside the text (optional)",
      admin: { description: "A short silent clip that loops beside the text, e.g. /assets/video/clip.mp4 or a full .mp4 URL." },
      fields: [
        { name: "src", type: "text", label: "Video file URL (.mp4 or .webm)" },
        { name: "poster", type: "text", label: "Still image URL", admin: { description: "Shown before the video loads and for visitors who prefer reduced motion." } },
        { name: "caption", type: "text" },
      ],
    },
  ],
};

export const UseCase: Block = {
  slug: "useCase",
  labels: { singular: "Use case with network", plural: "Use cases with network" },
  fields: [
    anchorId,
    background,
    { name: "kicker", type: "text" },
    { name: "title", type: "text", required: true },
    { name: "text", type: "textarea" },
    actions,
    { name: "note", type: "text", label: "Caption on the network graphic" },
  ],
};

export const Roadmap: Block = {
  slug: "roadmap",
  labels: { singular: "Current vs roadmap", plural: "Current vs roadmap" },
  fields: [
    anchorId,
    background,
    sectionHead,
    {
      name: "current",
      type: "group",
      fields: [
        { name: "tag", type: "text" },
        { name: "title", type: "text" },
        { name: "text", type: "textarea" },
      ],
    },
    {
      name: "future",
      type: "group",
      fields: [{ name: "tag", type: "text" }, { name: "title", type: "text" }, textList("items", "Roadmap items")],
    },
  ],
};

export const ProductRows: Block = {
  slug: "productRows",
  labels: { singular: "Product rows", plural: "Product rows" },
  fields: [
    anchorId,
    background,
    sectionHead,
    {
      name: "rows",
      type: "array",
      fields: [
        { name: "kicker", type: "text" },
        { name: "title", type: "text", required: true },
        { name: "text", type: "textarea", admin: { description: "Leave a blank line between paragraphs." } },
        actions,
      ],
    },
  ],
};

export const CaseList: Block = {
  slug: "caseList",
  labels: { singular: "Case studies", plural: "Case studies" },
  fields: [
    anchorId,
    { name: "showLinks", type: "checkbox", defaultValue: true, label: "Show links to each case at the top" },
    {
      name: "cases",
      type: "array",
      fields: [
        { name: "caseId", type: "text", label: "Anchor ID", admin: { description: "For example capital-markets" } },
        { name: "tag", type: "text" },
        { name: "title", type: "text", required: true },
        { name: "summary", type: "textarea" },
        { name: "client", type: "text" },
        { name: "domain", type: "text" },
        textList("approach", "How we approached it"),
        textList("patterns", "Patterns identified"),
        { name: "outcome", type: "textarea" },
      ],
    },
  ],
};

export const Timeline: Block = {
  slug: "timeline",
  labels: { singular: "Timeline", plural: "Timelines" },
  fields: [
    anchorId,
    background,
    sectionHead,
    {
      name: "items",
      type: "array",
      fields: [
        { name: "when", type: "text" },
        { name: "title", type: "text", required: true },
        { name: "text", type: "textarea" },
      ],
    },
  ],
};

export const People: Block = {
  slug: "people",
  labels: { singular: "People", plural: "People" },
  fields: [
    anchorId,
    background,
    sectionHead,
    {
      name: "people",
      type: "array",
      fields: [
        { name: "role", type: "text" },
        { name: "name", type: "text", required: true },
        { name: "bio", type: "textarea" },
      ],
    },
  ],
};

export const Guides: Block = {
  slug: "guides",
  labels: { singular: "Articles", plural: "Articles" },
  fields: [
    anchorId,
    background,
    sectionHead,
    {
      name: "items",
      type: "array",
      fields: [
        { name: "guideId", type: "text", label: "Anchor ID" },
        { name: "tag", type: "text" },
        { name: "title", type: "text", required: true },
        { name: "text", type: "textarea", admin: { description: "Leave a blank line between paragraphs." } },
      ],
    },
  ],
};

export const ContactForm: Block = {
  slug: "contactForm",
  labels: { singular: "Contact details and form", plural: "Contact details and forms" },
  fields: [
    anchorId,
    background,
    { name: "detailsKicker", type: "text" },
    { name: "detailsTitle", type: "text" },
    { name: "detailsText", type: "textarea" },
    {
      name: "details",
      type: "array",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "value", type: "text", required: true },
        { name: "href", type: "text", admin: { description: "Optional, e.g. mailto:info@risikotek.com" } },
      ],
    },
    {
      name: "notice",
      type: "group",
      fields: [
        { name: "title", type: "text" },
        { name: "text", type: "textarea" },
      ],
    },
    { name: "formKicker", type: "text" },
    { name: "formTitle", type: "text" },
    { name: "subject", type: "text", required: true, defaultValue: "Website enquiry" },
    { name: "submitLabel", type: "text", defaultValue: "Prepare email" },
    {
      name: "formFields",
      type: "array",
      label: "Form fields",
      fields: [
        { name: "key", type: "text", required: true, admin: { description: "Internal key, e.g. email" } },
        { name: "label", type: "text", required: true },
        {
          name: "kind",
          type: "select",
          defaultValue: "text",
          options: ["text", "email", "tel", "select", "textarea"].map((v) => ({ label: v, value: v })),
        },
        { name: "isRequired", type: "checkbox", label: "Required" },
        { name: "full", type: "checkbox", label: "Full width" },
        textList("options", "Options (for select)"),
      ],
    },
    { name: "note", type: "textarea", label: "Note under the form" },
  ],
};

export const LeaderFeature: Block = {
  slug: "leaderFeature",
  labels: { singular: "Leader profile with video", plural: "Leader profiles" },
  fields: [
    anchorId,
    background,
    sectionHead,
    { name: "role", type: "text" },
    { name: "name", type: "text", required: true },
    { name: "bio", type: "textarea" },
    { name: "facts", type: "array", fields: [{ name: "value", type: "text", required: true }, { name: "text", type: "textarea" }] },
    actions,
    {
      name: "media",
      type: "group",
      label: "Video panel",
      fields: [
        { name: "label", type: "text", admin: { description: "Small label, e.g. the broadcaster." } },
        { name: "title", type: "text" },
        { name: "videoUrl", type: "text", label: "Video URL", admin: { description: "YouTube or Vimeo link (a start time such as ?t=1080 is kept), or a .mp4 file." } },
        { name: "text", type: "textarea" },
      ],
    },
  ],
};

export const pageBlocks: Block[] = [
  HomeHero,
  GalaxyHero,
  PageHero,
  Ribbon,
  Marquee,
  AnchorNav,
  Architecture,
  Split,
  GalaxyBand,
  CardGrid,
  Stats,
  Editorial,
  Faq,
  Cta,
  Callout,
  UseCase,
  Roadmap,
  ProductRows,
  CaseList,
  Timeline,
  People,
  LeaderFeature,
  Guides,
  ContactForm,
];
