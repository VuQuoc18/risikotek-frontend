import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero, SectionHead } from "@/components/page-hero";
import { CONTACT_PATH, NEWS_PATH, SOLUTIONS_PATH } from "@/lib/site-links";

export const metadata: Metadata = {
  title: "News and Events | RisikoTek",
  description:
    "RisikoTek recognition, media coverage, training and plain-language guides to trade-based money laundering, beneficial ownership, entity resolution and sanctions exposure.",
  alternates: { canonical: NEWS_PATH },
};

const recognition = [
  {
    when: "2021",
    title: "Best Cloud-Based Financial Threat & Investigation Platform",
    by: "Corporate Vision",
  },
  { when: "2020", title: "Top 10 Startups in Singapore", by: "Startup City" },
  { when: "Award", title: "Leading Lights and Women of the Future Kindness Award", by: "Financial Times" },
  { when: "Ranking", title: "Top Leading Singapore Risk Management Startup", by: "Industry ranking" },
  { when: "Ranking", title: "Top 50 Fast Growing Startups", by: "Industry ranking" },
];

const guides = [
  {
    id: "tbml",
    tag: "Trade",
    title: "What is trade-based money laundering?",
    body: [
      "Trade-based money laundering (TBML) disguises the movement of illicit value through trade transactions. Common techniques include over- and under-invoicing, multiple invoicing of the same shipment, misdescribing goods, and \"phantom\" shipments where goods never move.",
      "Because the evidence is spread across invoices, shipping records, payments and company registries, TBML is rarely visible in any single data set. Investigators look for prices that do not fit the market, routes that make no commercial sense and counterparties that share owners or addresses.",
    ],
  },
  {
    id: "beneficial-ownership",
    tag: "Ownership",
    title: "Why beneficial ownership matters",
    body: [
      "The beneficial owner is the natural person who ultimately owns or controls a company, even when the legal shareholders are other companies, trusts or nominees. Layered offshore structures and nominee directors are often used to hide that person.",
      "Resolving beneficial ownership means following each layer of ownership across jurisdictions until it reaches a person, and checking whether control is exercised through other means such as shared directors, powers of attorney or financing.",
    ],
  },
  {
    id: "entity-resolution",
    tag: "Data",
    title: "Entity resolution in investigations",
    body: [
      "The same person or company often appears in different records under different spellings, transliterations, addresses or identifiers. Entity resolution decides which records refer to the same real-world entity.",
      "Done well, it turns disconnected rows of data into a network, and exposes links that name matching alone would miss. Done badly, it creates false links or hides true ones, which is why investigator review stays in the loop.",
    ],
  },
  {
    id: "sanctions-exposure",
    tag: "Sanctions",
    title: "Sanctions exposure beyond the list",
    body: [
      "A counterparty can carry sanctions risk without appearing on a list. Under ownership-based rules, such as the US 50% rule, entities owned in aggregate 50% or more by blocked persons are themselves treated as blocked.",
      "Screening therefore has to look at the ownership network around each counterparty, not just at its name, and has to be repeated as ownership changes. Frequent, automated network screening makes that practical.",
    ],
  },
];

export default function NewsPage() {
  return (
    <>
      <PageHero
        kicker="News and Events"
        title="Recognition, media and insight."
        lead="Highlights of RisikoTek's recognition and media coverage, training for professionals, and plain-language guides to the methods behind financial crime investigation."
      />

      <div className="container anchor-row" aria-label="On this page">
        <a href="#recognition">Recognition</a>
        <a href="#media">Media</a>
        <a href="#training">Training & events</a>
        <a href="#insights">Insights</a>
      </div>

      <section className="section" id="recognition">
        <div className="container">
          <SectionHead
            kicker="Recognition"
            title="Awards and rankings."
            text="Independent recognition for RisikoTek's platform and leadership."
          />
          <div className="timeline">
            {recognition.map((r) => (
              <div key={r.title} className="timeline-row">
                <b>{r.when}</b>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.by}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft" id="media">
        <div className="container">
          <SectionHead kicker="Media" title="RisikoTek on screen." />
          <div className="guide" style={{ borderBottom: "1px solid var(--line)" }}>
            <span className="tag">Australian ABC TV</span>
            <h3>Inside the fake fashion business</h3>
            <p>
              An ABC TV investigation into counterfeit fashion featured RisikoTek&apos;s work tracing the money trail,
              revealing the organised criminal networks involved and showing how leading authenticators spot fakes.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="training">
        <div className="container">
          <SectionHead
            kicker="Training & events"
            title="Training for financial crime professionals."
            text="RisikoTek designs and delivers courses on AML and KYC investigation, “follow the money” methodologies, typology development and crypto regulation, and has trained institutions including INTERPOL."
          />
          <div className="actions" style={{ marginTop: 0 }}>
            <Link className="btn btn-primary" href={CONTACT_PATH}>
              Ask about training or a briefing
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-soft" id="insights">
        <div className="container">
          <SectionHead
            kicker="Insights"
            title="Guides to the methods behind the work."
            text="Short explanations of concepts that come up in almost every financial crime investigation."
          />
          {guides.map((g) => (
            <article key={g.id} id={g.id} className="guide">
              <span className="tag">{g.tag}</span>
              <h3>{g.title}</h3>
              {g.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        title="Put these methods to work."
        text="See how AMALIA and RisikoTek's investigators apply them to real cases."
      >
        <Link className="btn btn-light" href={SOLUTIONS_PATH}>
          View solutions
        </Link>
        <Link className="btn btn-ghost-light" href={CONTACT_PATH}>
          Contact RisikoTek
        </Link>
      </CtaBand>
    </>
  );
}
