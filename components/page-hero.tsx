import type { ReactNode } from "react";
import { NetworkStage } from "@/components/network-canvas";

export function PageHero({
  kicker,
  title,
  lead,
  children,
}: {
  kicker: string;
  title: string;
  lead: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="page-hero-net" aria-hidden="true">
        <NetworkStage mode="hero" />
      </div>
      <div className="container page-hero-inner">
        <div className="kicker dark">{kicker}</div>
        <h1>{title}</h1>
        <p>{lead}</p>
        {children && <div className="actions">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHead({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return (
    <div className="section-head">
      <div>
        <div className="kicker">{kicker}</div>
        <h2>{title}</h2>
      </div>
      {text && <p>{text}</p>}
    </div>
  );
}

export function CtaBand({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <section className="section-tight cta-band">
      <div className="container cta-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="actions">{children}</div>
      </div>
    </section>
  );
}
