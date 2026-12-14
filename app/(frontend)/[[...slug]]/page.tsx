import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { RenderBlocks } from "@/components/blocks/render-blocks";
import { getAllSlugs, getPage, getSettings } from "@/lib/cms";
import { socialMeta } from "@/lib/seo";

type Args = { params: Promise<{ slug?: string[] }> };

const toSlug = (parts?: string[]) => (parts?.length ? parts.join("/") : "home");

// Pages render on first request and are cached; saving a page in the CMS revalidates its path.
export const dynamicParams = true;

export async function generateStaticParams() {
  try {
    const pages = await getAllSlugs();
    return pages.map((p) => ({ slug: p.slug === "home" ? [] : [p.slug] }));
  } catch {
    // Database not reachable at build time: render every page on demand instead.
    return [];
  }
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPage(toSlug(slug));
  if (!page) return {};
  const path = page.slug === "home" ? "/" : `/${page.slug}`;
  const title = page.meta?.title || `${page.title} | RisikoTek`;
  const description = page.meta?.description || undefined;
  return {
    title,
    description,
    alternates: { canonical: path },
    ...socialMeta({ title, description, path }),
  };
}

export default async function CmsPage({ params }: Args) {
  const { slug } = await params;
  const page = await getPage(toSlug(slug));
  if (!page) notFound();
  const settings = await getSettings();

  const faqs = (page.layout ?? []).flatMap((b) => (b.blockType === "faq" ? (b.items ?? []) : []));
  return (
    <>
      {faqs.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          }}
        />
      )}
      <RenderBlocks blocks={page.layout} contactEmail={settings.email || "info@risikotek.com"} />
    </>
  );
}
