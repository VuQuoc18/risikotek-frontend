import type { ReactNode } from "react";
import type { Page } from "@/payload-types";

export type LayoutBlock = NonNullable<Page["layout"]>[number];
export type BlockOf<T extends LayoutBlock["blockType"]> = Extract<LayoutBlock, { blockType: T }>;

type Head = { kicker?: string | null; title?: string | null; text?: string | null } | null | undefined;

const bgClass = (bg?: string | null) => (bg === "soft" ? " section-soft" : bg === "blue" ? " section-blue" : "");

export function Section({
  id,
  background,
  className = "section",
  children,
}: {
  id?: string | null;
  background?: string | null;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id || undefined} className={`${className}${bgClass(background)}`}>
      {children}
    </section>
  );
}

export function SectionHead({ head }: { head: Head }) {
  if (!head?.kicker && !head?.title && !head?.text) return null;
  return (
    <div className="section-head">
      <div>
        {head.kicker && <div className="kicker">{head.kicker}</div>}
        {head.title && <h2>{head.title}</h2>}
      </div>
      {head.text && <p>{head.text}</p>}
    </div>
  );
}

/** Splits CMS text on blank lines into paragraphs. */
export function Paragraphs({ text }: { text?: string | null }) {
  if (!text) return null;
  return (
    <>
      {text
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <p key={i}>{p}</p>
        ))}
    </>
  );
}

export const pad = (n: number) => String(n).padStart(2, "0");

export const colsClass = (cols?: string | null) => (cols ? ` cols-${cols}` : "");
