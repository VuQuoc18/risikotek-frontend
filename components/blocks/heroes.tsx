import { Actions } from "@/components/cms-link";
import { Marquee } from "@/components/marquee";
import { NetworkStage } from "@/components/network-canvas";
import { asset } from "@/lib/site-links";
import type { BlockOf } from "./shared";

const WHEEL = asset("/assets/img/data-wheel-color.png");

export function HomeHeroBlock(b: BlockOf<"homeHero">) {
  return (
    <section className="hero">
      <div className="hero-grid">
        <div className="hero-copy">
          {b.label && (
            <div className="hero-label">
              <img src={WHEEL} alt="" />
              <span>{b.label}</span>
            </div>
          )}
          <h1>{b.title}</h1>
          {b.lead && <p className="lead">{b.lead}</p>}
          <Actions actions={b.actions} />
          {!!b.meta?.length && (
            <div className="hero-meta">
              {b.meta.map((m) => (
                <div key={m.id}>
                  <strong>{m.title}</strong>
                  <span>{m.text}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="hero-visual">
          <NetworkStage mode="hero" />
          {(b.visualIndex || b.visualIndexLabel) && (
            <div className="visual-index">
              <strong>{b.visualIndex}</strong>
              <span>{b.visualIndexLabel}</span>
            </div>
          )}
          {(b.captionTitle || b.captionText) && (
            <div className="visual-caption">
              <strong>{b.captionTitle}</strong>
              <span>{b.captionText}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function GalaxyHeroBlock(b: BlockOf<"galaxyHero">) {
  return (
    <section className="gx-hero">
      <div className="container gx-hero-grid">
        <div className="gx-copy">
          {b.kicker && <div className="kicker dark">{b.kicker}</div>}
          <h1>{b.title}</h1>
          {b.lead && <p>{b.lead}</p>}
          <Actions actions={b.actions} />
        </div>
        <div className="gx-stage">
          <NetworkStage mode="galaxy" />
          {b.stageLabel && <div className="gx-label">{b.stageLabel}</div>}
          {(b.counterValue || b.counterLabel) && (
            <div className="gx-counter">
              <strong>{b.counterValue}</strong>
              <span>{b.counterLabel}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function PageHeroBlock(b: BlockOf<"pageHero">) {
  return (
    <section className="page-hero">
      <div className="page-hero-net" aria-hidden="true">
        <NetworkStage mode="hero" />
      </div>
      <div className="container page-hero-inner">
        {b.kicker && <div className="kicker dark">{b.kicker}</div>}
        <h1>{b.title}</h1>
        {b.lead && <p>{b.lead}</p>}
        <Actions actions={b.actions} />
      </div>
    </section>
  );
}

export function RibbonBlock(b: BlockOf<"ribbon">) {
  return (
    <section className="capability-ribbon">
      <div className="container ribbon-grid">
        {b.items?.map((r) => (
          <div key={r.id} className="ribbon-item">
            <img src={WHEEL} alt="" />
            <div>
              <strong>{r.title}</strong>
              <span>{r.text}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function MarqueeBlock(b: BlockOf<"marquee">) {
  return <Marquee label={b.label || "Highlights"} items={(b.items ?? []).map((i) => i.text)} />;
}

export function AnchorNavBlock(b: BlockOf<"anchorNav">) {
  return (
    <div className="container anchor-row" aria-label="On this page">
      {b.links?.map((l) => (
        <a key={l.id} href={l.href}>
          {l.label}
        </a>
      ))}
    </div>
  );
}

export function CtaBlock(b: BlockOf<"cta">) {
  return (
    <section className="section-tight cta-band">
      <div className="container cta-inner">
        <div>
          <h2>{b.title}</h2>
          {b.text && <p>{b.text}</p>}
        </div>
        <Actions actions={b.actions} />
      </div>
    </section>
  );
}
