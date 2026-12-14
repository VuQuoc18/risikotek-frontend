import type { Payload } from "payload";
import { aboutIntro, galaxyVideo } from "./content";

// Content changes for sites seeded before they were made. Each one checks for the original seeded text
// and does nothing otherwise, so it is safe to run on every build and never overwrites CMS edits.
// They run after migrations (from `npm run seed`), when the schema is current.

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Block = Record<string, any>;

async function updateLayout(payload: Payload, slug: string, change: (layout: Block[]) => Block[] | null, label: string) {
  const { docs } = await payload.find({ collection: "pages", where: { slug: { equals: slug } }, depth: 0, limit: 1 });
  const page = docs[0];
  if (!page?.layout) return;
  const next = change(page.layout as Block[]);
  if (!next) return;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  await payload.update({ collection: "pages", id: page.id, data: { layout: next as any } });
  payload.logger.info(`Content update applied: ${label}`);
}

/** About page: hero, CEO profile with the ABC feature, and a new closing call to action. */
function aboutMediaUpdate(layout: Block[]) {
  const first = layout[0];
  if (first?.blockType !== "pageHero" || first.title !== "Financial crime intelligence. Knowing what to look for.") return null;
  return [...aboutIntro, ...layout.slice(1)].map((b) => {
    // Elke now has her own profile above, so her short card leaves the people grid.
    if (b.blockType === "people") {
      const people = (b.people ?? []).filter(
        (p: Block) => !(p.name === "Elke Biechele" && String(p.bio ?? "").startsWith("Award-winning career banker")),
      );
      return { ...b, people };
    }
    if (b.blockType === "cta" && b.title === "Work with RisikoTek.") {
      return {
        ...b,
        title: "Meet the people behind the intelligence.",
        text: "Talk to RisikoTek about AMALIA, Investigation Galaxy, complex investigations, compliance requirements or training.",
        actions: [
          { label: "Contact RisikoTek", href: "/contact-us", style: "light", newTab: false },
          { label: "Open AMALIA", href: "https://risiko.ai/", style: "ghost-light", newTab: true },
        ],
      };
    }
    return b;
  });
}

/** Investigation Galaxy overview: looping product footage beside the text. */
function galaxyVideoUpdate(layout: Block[]) {
  let changed = false;
  const next = layout.map((b) => {
    if (b.blockType !== "callout" || !String(b.title ?? "").startsWith("Its purpose is to move investigations") || b.video?.src) return b;
    changed = true;
    return { ...b, video: galaxyVideo };
  });
  return changed ? next : null;
}

export async function applyContentUpdates(payload: Payload) {
  await updateLayout(payload, "about-us", aboutMediaUpdate, "About page media update");
  await updateLayout(payload, "investigation-galaxy", galaxyVideoUpdate, "Investigation Galaxy overview video");
}
