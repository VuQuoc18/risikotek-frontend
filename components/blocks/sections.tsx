import { Actions, CmsLink } from "@/components/cms-link";
import { AmbientVideo } from "@/components/ambient-video";
import { FaqList } from "@/components/faq-list";
import { NetworkStage } from "@/components/network-canvas";
import { asset } from "@/lib/site-links";
import { type BlockOf, colsClass, pad, Paragraphs, Section, SectionHead } from "./shared";

const WHEEL = asset("/assets/img/data-wheel-color.png");
const WHEEL_WHITE = asset("/assets/img/data-wheel-white.png");

export function ArchitectureBlock(b: BlockOf<"architecture">) {
  return (
    <Section id={b.anchorId}>
      <div className="container">
        <SectionHead head={b.head} />
        <div className="architecture">
          <div className="architecture-main">
            {b.productLabel && (
              <div className="product-mark">
                <img src={WHEEL} alt="" />
                <strong>{b.productLabel}</strong>
              </div>
            )}
            {b.title && <h2>{b.title}</h2>}
            {b.text && <p>{b.text}</p>}
            <Actions actions={b.actions} />
          </div>
          <div className="architecture-side">
            {b.rows?.map((r) => (
              <div key={r.id} className="arch-row">
                <span className="arch-index">{r.code}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

function FeatureLines({ items }: { items?: { id?: string | null; title: string; text?: string | null }[] | null }) {
  if (!items?.length) return null;
  return (
    <div className="feature-lines">
      {items.map((f, i) => (
        <div key={f.id ?? i} className="feature-line">
          <b>{pad(i + 1)}</b>
          <div>
            <strong>{f.title}</strong>
            <span>{f.text}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function SplitBlock(b: BlockOf<"split">) {
  const img = typeof b.image === "object" && b.image ? b.image : null;
  const photo = img?.url ? (
    <div className="photo-panel">
      <img src={img.url} alt={img.alt} loading="lazy" />
      <img className="wheel-stamp" src={WHEEL_WHITE} alt="" />
    </div>
  ) : null;
  const right = b.imagePosition === "right";
  const copy = (
    <div className={`split-copy${right ? " left" : ""}`}>
      {b.kicker && <div className="kicker">{b.kicker}</div>}
      <h2>{b.title}</h2>
      {b.text && <p>{b.text}</p>}
      <FeatureLines items={b.features} />
      <Actions actions={b.actions} />
    </div>
  );
  return (
    <Section id={b.anchorId} background={b.background} className="split">
      {right ? (
        <>
          {copy}
          {photo}
        </>
      ) : (
        <>
          {photo}
          {copy}
        </>
      )}
    </Section>
  );
}

export function GalaxyBandBlock(b: BlockOf<"galaxyBand">) {
  return (
    <section id={b.anchorId || undefined} className="galaxy-band">
      <div className="container galaxy-grid">
        <div className="galaxy-copy">
          {b.kicker && <div className="kicker dark">{b.kicker}</div>}
          <h2>{b.title}</h2>
          {b.text && <p>{b.text}</p>}
          {!!b.points?.length && (
            <div className="galaxy-points">
              {b.points.map((p) => (
                <div key={p.id}>
                  <strong>{p.title}</strong>
                  <span>{p.text}</span>
                </div>
              ))}
            </div>
          )}
          <Actions actions={b.actions} />
        </div>
        <div className="galaxy-stage">
          <NetworkStage mode="galaxy" />
          {!!b.legend?.length && (
            <div className="galaxy-legend">
              {b.legend.map((l) => (
                <span key={l.id}>{l.text}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

const GRID: Record<string, string> = {
  module: "module-grid",
  audience: "audience-grid",
  source: "source-grid",
  mission: "mission-grid",
  workflow: "workflow",
};

export function CardGridBlock(b: BlockOf<"cardGrid">) {
  const style = b.style || "module";
  return (
    <Section id={b.anchorId} background={b.background}>
      <div className="container">
        <SectionHead head={b.head} />
        <div className={`${GRID[style]}${colsClass(b.columns)}`}>
          {b.cards?.map((c, i) => {
            const list = !!c.list?.length && (
              <ul>
                {c.list.map((l) => (
                  <li key={l.id}>{l.text}</li>
                ))}
              </ul>
            );
            if (style === "workflow")
              return (
                <div key={c.id} className="workflow-step">
                  <b>{c.label || pad(i + 1)}</b>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              );
            if (style === "source")
              return (
                <div key={c.id} className="source">
                  <img src={WHEEL} alt="" />
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              );
            if (style === "audience")
              return (
                <div key={c.id} className="audience">
                  <span className="num">{c.label}</span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              );
            if (style === "mission")
              return (
                <div key={c.id} className="mission">
                  <span className="mission-icon">{c.label}</span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              );
            return (
              <div key={c.id} className="module">
                {c.label && <span className="num">{c.label}</span>}
                <h3>{c.title}</h3>
                {c.text && <p>{c.text}</p>}
                {list}
              </div>
            );
          })}
        </div>
        {(b.footnote?.title || b.footnote?.text) && (
          <div className="notice" style={{ marginTop: 36 }}>
            {b.footnote.title && <strong>{b.footnote.title}</strong>}
            <p>{b.footnote.text}</p>
          </div>
        )}
      </div>
    </Section>
  );
}

export function StatsBlock(b: BlockOf<"stats">) {
  return (
    <Section id={b.anchorId} background={b.background}>
      <div className="container">
        <SectionHead head={b.head} />
        <div className={`proof-strip${colsClass(String(b.items?.length || 3))}`}>
          {b.items?.map((p) => (
            <div key={p.id} className="proof">
              <strong>{p.value}</strong>
              <span>{p.text}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function EditorialBlock(b: BlockOf<"editorial">) {
  const panel = b.panel;
  return (
    <Section id={b.anchorId} background={b.background}>
      <div className="container">
        <SectionHead head={b.head} />
        <div className="editorial-grid">
          <div className="story-list">
            {b.stories?.map((s) => (
              <CmsLink key={s.id} className="story" href={s.href}>
                <span className="tag">{s.tag}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </CmsLink>
            ))}
          </div>
          {(panel?.title || panel?.text) && (
            <aside className="resource-panel">
              {panel.kicker && <div className="kicker dark">{panel.kicker}</div>}
              {panel.title && <h3>{panel.title}</h3>}
              {panel.text && <p>{panel.text}</p>}
              {panel.link?.href && (
                <CmsLink className="btn btn-light" href={panel.link.href} newTab={panel.link.newTab}>
                  {panel.link.label}
                </CmsLink>
              )}
            </aside>
          )}
        </div>
      </div>
    </Section>
  );
}

export function FaqBlock(b: BlockOf<"faq">) {
  return (
    <Section id={b.anchorId} background={b.background}>
      <div className="container">
        <SectionHead head={b.head} />
        <FaqList items={(b.items ?? []).map((i) => ({ q: i.question, a: i.answer }))} />
      </div>
    </Section>
  );
}

export function CalloutBlock(b: BlockOf<"callout">) {
  const answer = b.style === "answer";
  const body = (
    <>
      <div className={answer ? "direct-answer" : "notice"} style={answer ? undefined : { margin: 0 }}>
        {b.title && <strong>{b.title}</strong>}
        {b.text && <p>{b.text}</p>}
      </div>
      <Actions actions={b.actions} />
    </>
  );
  return (
    <Section id={b.anchorId} background={b.background}>
      <div className="container">
        <SectionHead head={b.head} />
        {b.video?.src ? (
          <div className="callout-media">
            <div>{body}</div>
            <figure className="callout-video">
              <AmbientVideo src={b.video.src} poster={b.video.poster} label={b.video.caption || b.title} />
              {b.video.caption && <figcaption>{b.video.caption}</figcaption>}
            </figure>
          </div>
        ) : (
          body
        )}
      </div>
    </Section>
  );
}

export function UseCaseBlock(b: BlockOf<"useCase">) {
  return (
    <Section id={b.anchorId} background={b.background}>
      <div className="container">
        <div className="counter-usecase">
          <div className="counter-copy">
            {b.kicker && <div className="kicker">{b.kicker}</div>}
            <h2>{b.title}</h2>
            {b.text && <p>{b.text}</p>}
            <Actions actions={b.actions} />
          </div>
          <div className="counter-graphic">
            <NetworkStage mode="galaxy" />
            {b.note && <div className="note">{b.note}</div>}
          </div>
        </div>
      </div>
    </Section>
  );
}

export function RoadmapBlock(b: BlockOf<"roadmap">) {
  return (
    <Section id={b.anchorId} background={b.background}>
      <div className="container">
        <SectionHead head={b.head} />
        <div className="roadmap-grid">
          <div className="roadmap-current">
            {b.current?.tag && <span className="status-tag status-live">{b.current.tag}</span>}
            <h3>{b.current?.title}</h3>
            <p>{b.current?.text}</p>
          </div>
          <div className="roadmap-future">
            {b.future?.tag && <span className="status-tag status-roadmap">{b.future.tag}</span>}
            <h3>{b.future?.title}</h3>
            <ul>
              {b.future?.items?.map((r) => (
                <li key={r.id}>{r.text}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function ProductRowsBlock(b: BlockOf<"productRows">) {
  return (
    <Section id={b.anchorId} background={b.background}>
      <div className="container">
        <SectionHead head={b.head} />
        {b.rows?.map((r) => (
          <div key={r.id} className="product-row">
            <div>
              {r.kicker && <div className="kicker">{r.kicker}</div>}
              <h3>{r.title}</h3>
            </div>
            <div>
              <Paragraphs text={r.text} />
              <Actions actions={r.actions} />
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
