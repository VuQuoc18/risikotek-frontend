import { MailForm } from "@/components/mail-form";
import { Actions, CmsLink } from "@/components/cms-link";
import { embedUrl } from "@/lib/video";
import { type BlockOf, Paragraphs, Section, SectionHead } from "./shared";

export function CaseListBlock(b: BlockOf<"caseList">) {
  return (
    <>
      {b.showLinks && (
        <div className="container anchor-row" aria-label="Cases on this page">
          {b.cases?.map((c) => (
            <a key={c.id} href={`#${c.caseId || c.id}`}>
              {c.title}
            </a>
          ))}
        </div>
      )}
      <Section id={b.anchorId}>
        <div className="container">
          {b.cases?.map((c) => (
            <article key={c.id} id={c.caseId || c.id || undefined} className="case">
              <div>
                {c.tag && <div className="kicker">{c.tag}</div>}
                <h2>{c.title}</h2>
                {c.summary && <p>{c.summary}</p>}
                <div className="case-meta">
                  <div>
                    <strong>Client</strong>
                    <span>{c.client}</span>
                  </div>
                  <div>
                    <strong>Domain</strong>
                    <span>{c.domain}</span>
                  </div>
                </div>
              </div>
              <div>
                {!!c.approach?.length && (
                  <>
                    <h3>How we approached it</h3>
                    <ol>
                      {c.approach.map((a) => (
                        <li key={a.id}>{a.text}</li>
                      ))}
                    </ol>
                  </>
                )}
                {!!c.patterns?.length && (
                  <>
                    <h3>Patterns identified</h3>
                    <ul>
                      {c.patterns.map((t) => (
                        <li key={t.id}>{t.text}</li>
                      ))}
                    </ul>
                  </>
                )}
                {c.outcome && (
                  <div className="notice" style={{ margin: 0 }}>
                    <strong>Outcome</strong>
                    <p>{c.outcome}</p>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}

export function TimelineBlock(b: BlockOf<"timeline">) {
  return (
    <Section id={b.anchorId} background={b.background}>
      <div className="container">
        <SectionHead head={b.head} />
        <div className="timeline">
          {b.items?.map((r) => (
            <div key={r.id} className="timeline-row">
              <b>{r.when}</b>
              <div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function PeopleBlock(b: BlockOf<"people">) {
  return (
    <Section id={b.anchorId} background={b.background}>
      <div className="container">
        <SectionHead head={b.head} />
        <div className="person-grid">
          {b.people?.map((p) => (
            <div key={p.id} className="person">
              {p.role && <span className="role">{p.role}</span>}
              <h3>{p.name}</h3>
              {p.bio && <p>{p.bio}</p>}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function LeaderFeatureBlock(b: BlockOf<"leaderFeature">) {
  const m = b.media;
  const embed = m?.videoUrl ? embedUrl(m.videoUrl) : null;
  return (
    <Section id={b.anchorId} background={b.background}>
      <div className="container">
        <SectionHead head={b.head} />
        <div className={`leader-feature${m?.videoUrl ? "" : " single"}`}>
          <div className="leader-copy">
            {b.role && <span className="leader-role">{b.role}</span>}
            <h2>{b.name}</h2>
            <Paragraphs text={b.bio} />
            {!!b.facts?.length && (
              <div className="leader-facts">
                {b.facts.map((f) => (
                  <div key={f.id}>
                    <strong>{f.value}</strong>
                    {f.text && <span>{f.text}</span>}
                  </div>
                ))}
              </div>
            )}
            <Actions actions={b.actions} />
          </div>
          {m?.videoUrl && (
            <div className="leader-media">
              {(m.label || m.title) && (
                <div className="leader-media-head">
                  {m.label && <span>{m.label}</span>}
                  {m.title && <strong>{m.title}</strong>}
                </div>
              )}
              <div className="leader-video">
                {embed ? (
                  <iframe
                    src={embed}
                    title={m.title || b.name}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <video src={m.videoUrl} controls preload="metadata" playsInline />
                )}
              </div>
              {m.text && <p>{m.text}</p>}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}

export function GuidesBlock(b: BlockOf<"guides">) {
  return (
    <Section id={b.anchorId} background={b.background}>
      <div className="container">
        <SectionHead head={b.head} />
        {b.items?.map((g) => (
          <article key={g.id} id={g.guideId || undefined} className="guide">
            {g.tag && <span className="tag">{g.tag}</span>}
            <h3>{g.title}</h3>
            <Paragraphs text={g.text} />
          </article>
        ))}
      </div>
    </Section>
  );
}

export function ContactFormBlock(b: BlockOf<"contactForm"> & { to: string }) {
  const h2 = { fontSize: "clamp(2rem,3.4vw,3rem)" };
  return (
    <Section id={b.anchorId} background={b.background}>
      <div className="container contact-grid">
        <div>
          {b.detailsKicker && <div className="kicker">{b.detailsKicker}</div>}
          {b.detailsTitle && <h2 style={h2}>{b.detailsTitle}</h2>}
          {b.detailsText && <p style={{ color: "var(--rt-gray)" }}>{b.detailsText}</p>}
          {!!b.details?.length && (
            <div className="contact-details">
              {b.details.map((d) => (
                <div key={d.id}>
                  <strong>{d.label}</strong>
                  {d.href ? (
                    <CmsLink href={d.href} newTab={/^https?:/.test(d.href)}>
                      {d.value}
                    </CmsLink>
                  ) : (
                    <span>{d.value}</span>
                  )}
                </div>
              ))}
            </div>
          )}
          {(b.notice?.title || b.notice?.text) && (
            <div className="notice" style={{ marginTop: 28 }}>
              {b.notice.title && <strong>{b.notice.title}</strong>}
              <p>{b.notice.text}</p>
            </div>
          )}
        </div>
        <div>
          {b.formKicker && <div className="kicker">{b.formKicker}</div>}
          {b.formTitle && <h2 style={h2}>{b.formTitle}</h2>}
          <MailForm
            id={b.id || "form"}
            to={b.to}
            subject={b.subject}
            submitLabel={b.submitLabel || "Prepare email"}
            note={b.note || ""}
            fields={(b.formFields ?? []).map((f) => ({
              name: f.key,
              label: f.label,
              type: (f.kind || "text") as "text",
              required: !!f.isRequired,
              full: !!f.full,
              options: f.options?.map((o) => o.text),
            }))}
          />
        </div>
      </div>
    </Section>
  );
}
