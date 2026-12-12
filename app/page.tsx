import type { Metadata } from "next";
import Link from "next/link";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { NetworkStage } from "@/components/network-canvas";
import { AMALIA_URL, CASE_WORK_URL, CONTACT_URL, externalProps, GALAXY_PATH, NEWS_URL } from "@/lib/site-links";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: "RisikoTek | Financial Crime Intelligence",
    description: "Advanced investigation technology and practitioner expertise for connected financial crime intelligence.",
    url: "/",
  },
};

const WHEEL = "/assets/img/data-wheel-color.png";

const ribbon = [
  { title: "AMALIA", text: "Plain-English analytics, entity resolution and network investigation." },
  { title: "Investigation Galaxy", text: "AI-assisted, natural-language and immersive network exploration." },
  { title: "Expert Intelligence", text: "Investigations, EDD, compliance advisory and training." },
  { title: "Altix", text: "Legal-funding support for suitable recovery and dispute matters." },
];

const archRows = [
  {
    index: "01 · CONNECT",
    title: "Entity & network intelligence",
    text: "Bring records and relationships into context so investigators can examine the network behind an alert or case.",
  },
  {
    index: "02 · INVESTIGATE",
    title: "Trade & sanctions context",
    text: "Review counterparties, routes, relationships and potential exposure within a broader investigative picture.",
  },
  {
    index: "03 · COLLABORATE",
    title: "Case intelligence",
    text: "Organize findings and analytical work so the investigation remains explainable and usable by human teams.",
  },
];

const amaliaFeatures = [
  {
    title: "Ask in plain English",
    text: "Make complex analysis accessible to subject-matter experts, not only data specialists.",
  },
  {
    title: "Resolve identities and relationships",
    text: "Connect differently formatted records and expose non-obvious links across the investigation.",
  },
  {
    title: "Keep human judgment in the loop",
    text: "Use technology to augment investigation and documentation rather than replacing professional review.",
  },
];

const galaxyPoints = [
  { title: "Multi-source fusion", text: "Agency, financial, corporate, open-source and case material." },
  { title: "AI-assisted discovery", text: "Research associations and surface previously unrecognized connections." },
  { title: "Immersive analysis", text: "Explore complex intelligence networks in desktop or VR environments." },
  { title: "Case management", text: "Move from initiation and ingestion to analysis, collaboration and reporting." },
];

const audiences = [
  {
    num: "01 · FI",
    title: "Financial institutions",
    text: "AML investigations, sanctions-related review, enhanced due diligence, transaction-data analysis and regulatory readiness.",
  },
  {
    num: "02 · GOV",
    title: "Government & law enforcement",
    text: "Complex network investigations, intelligence fusion, illicit-market research and evidence-led case development.",
  },
  {
    num: "03 · CORP",
    title: "Corporates & supply chains",
    text: "Supplier and counterparty investigations, brand protection, trade intelligence and hidden relationship analysis.",
  },
  {
    num: "04 · CF",
    title: "Crypto & fintech",
    text: "Compliance frameworks and complex digital-asset investigations within a broader financial-crime context.",
  },
];

const proofs = [
  {
    title: "40+ years",
    text: "Combined experience stated by RisikoTek across financial crime, compliance and investigations.",
  },
  { title: "INTERPOL", text: "Training delivered to institutions including INTERPOL, as stated by RisikoTek." },
  {
    title: "2021 award",
    text: "Corporate Vision recognition previously independently verified in the project source ledger.",
  },
];

const altixFeatures = [
  { title: "Case readiness", text: "Clarify the matter, evidence and recovery story before funding discussions." },
  {
    title: "Funding conversations",
    text: "Support appropriate matters as they move toward legal-finance discussions.",
  },
  {
    title: "Recovery context",
    text: "Bring investigative and commercial context into the decision-making process.",
  },
];

const stories = [
  {
    tag: "Case work",
    title: "Capital-markets typologies",
    text: "Published work on digitized typologies and methods used to move funds through banking systems.",
    href: CASE_WORK_URL,
  },
  {
    tag: "Investigation",
    title: "Counterfeit medication",
    text: "Published investigative work tracing trade routes, involved parties, online sales points and funds.",
    href: CASE_WORK_URL,
  },
  {
    tag: "Insights",
    title: "News, research & events",
    text: "Ongoing intelligence, updates and educational content for financial crime professionals.",
    href: NEWS_URL,
  },
];

const faqs = [
  {
    q: "What is RisikoTek?",
    a: "RisikoTek is a financial crime intelligence company combining investigation software and specialist services for complex financial crime, compliance and intelligence work.",
  },
  {
    q: "What is AMALIA?",
    a: "AMALIA is RisikoTek's investigation intelligence platform, supporting plain-English analytical rules, entity resolution, network analysis, sanctions-related review and case collaboration.",
  },
  {
    q: "What is Investigation Galaxy?",
    a: "Investigation Galaxy is the public-facing name for the RisikoVR Intelligence Platform: an immersive intelligence environment for multi-source data fusion, AI-assisted discovery, natural-language investigation and desktop or VR network exploration.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://risikotek.com/#organization",
      name: "RisikoTek",
      url: "https://risikotek.com/",
      description:
        "RisikoTek combines investigation software and specialist services for complex financial crime, intelligence and compliance work.",
    },
    {
      "@type": "SoftwareApplication",
      name: "AMALIA",
      url: AMALIA_URL,
      applicationCategory: "BusinessApplication",
      creator: { "@id": "https://risikotek.com/#organization" },
    },
    {
      "@type": "SoftwareApplication",
      name: "Investigation Galaxy",
      alternateName: "RisikoVR Intelligence Platform",
      url: `https://risikotek.com${GALAXY_PATH}`,
      applicationCategory: "BusinessApplication",
      creator: { "@id": "https://risikotek.com/#organization" },
    },
    { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

function FeatureLines({ items }: { items: { title: string; text: string }[] }) {
  return (
    <div className="feature-lines">
      {items.map((f, i) => (
        <div key={f.title} className="feature-line">
          <b>{String(i + 1).padStart(2, "0")}</b>
          <div>
            <strong>{f.title}</strong>
            <span>{f.text}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-label">
              <img src={WHEEL} alt="" />
              <span>Financial Crime Intelligence · Knowing what to look for</span>
            </div>
            <h1>See what connects the case.</h1>
            <p className="lead">
              RisikoTek combines investigation technology and practitioner expertise to connect people, companies,
              transactions, trade, evidence and risk across complex financial crime investigations.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href={AMALIA_URL} {...externalProps}>
                Explore AMALIA
              </a>
              <Link className="btn btn-secondary" href={GALAXY_PATH}>
                Enter Investigation Galaxy
              </Link>
            </div>
            <div className="hero-meta">
              <div>
                <strong>Software</strong>
                <span>AMALIA investigation intelligence</span>
              </div>
              <div>
                <strong>Immersive analytics</strong>
                <span>Investigation Galaxy / RisikoVR</span>
              </div>
              <div>
                <strong>Expert support</strong>
                <span>Investigations, advisory and training</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <NetworkStage mode="hero" />
            <div className="visual-index">
              <strong>01</strong>
              <span>Connected intelligence</span>
            </div>
            <div className="visual-caption">
              <strong>Brand-native investigation visualization</strong>
              <span>The data wheel remains the visual anchor while connected nodes reveal context around the target.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="capability-ribbon">
        <div className="container ribbon-grid">
          {ribbon.map((r) => (
            <div key={r.title} className="ribbon-item">
              <img src={WHEEL} alt="" />
              <div>
                <strong>{r.title}</strong>
                <span>{r.text}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="kicker">The RisikoTek investigation ecosystem</div>
              <h2>Technology for the data. Expertise for the judgment.</h2>
            </div>
            <p>
              Rather than presenting a generic catalogue of services, the homepage shows how RisikoTek&apos;s software,
              immersive investigation environment and specialist teams fit together. The structure takes the clarity of
              leading enterprise technology and legal-finance sites while keeping RisikoTek&apos;s own visual language at
              the centre.
            </p>
          </div>
          <div className="architecture">
            <div className="architecture-main">
              <div className="product-mark">
                <img src={WHEEL} alt="" />
                <strong>AMALIA</strong>
              </div>
              <h2>Investigation intelligence for financial crime professionals.</h2>
              <p>
                AMALIA is positioned as the primary software platform: supporting plain-English analytical rules,
                multi-file analysis, entity resolution, network investigation, sanctions-related review and case
                collaboration.
              </p>
              <div className="actions">
                <a className="btn btn-primary" href={AMALIA_URL} {...externalProps}>
                  Open AMALIA Platform
                </a>
              </div>
            </div>
            <div className="architecture-side">
              {archRows.map((r) => (
                <div key={r.index} className="arch-row">
                  <span className="arch-index">{r.index}</span>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="split section-soft">
        <div className="photo-panel">
          <img
            src="/assets/img/amalia-analyst.jpg"
            alt="Analyst reviewing connected network intelligence across multiple screens"
            loading="lazy"
          />
          <img className="wheel-stamp" src="/assets/img/data-wheel-white.png" alt="" />
        </div>
        <div className="split-copy">
          <div className="kicker">AMALIA in practice</div>
          <h2>Built around the investigator&apos;s question.</h2>
          <p>
            Instead of making the homepage look like an abstract AI company, this section connects the product story to
            the work investigators actually do: search, connect, test, review, escalate and collaborate.
          </p>
          <FeatureLines items={amaliaFeatures} />
        </div>
      </section>

      <section className="galaxy-band">
        <div className="container galaxy-grid">
          <div className="galaxy-copy">
            <div className="kicker dark">New highlighted capability</div>
            <h2>Investigation Galaxy</h2>
            <p>
              Investigation Galaxy turns a dense case into a navigable intelligence universe. It combines multi-source
              data fusion, AI-assisted discovery, natural-language querying, relationship analysis and immersive desktop
              or VR visual analytics.
            </p>
            <div className="galaxy-points">
              {galaxyPoints.map((p) => (
                <div key={p.title}>
                  <strong>{p.title}</strong>
                  <span>{p.text}</span>
                </div>
              ))}
            </div>
            <div className="actions">
              <Link className="btn btn-light" href={GALAXY_PATH}>
                Explore Investigation Galaxy
              </Link>
              <a className="btn btn-ghost-light" href={CONTACT_URL}>
                Request a capability demonstration
              </a>
            </div>
          </div>
          <div className="galaxy-stage">
            <NetworkStage mode="galaxy" />
            <div className="galaxy-legend">
              {["People", "Companies", "Funds", "Trade", "Documents", "Evidence"].map((l) => (
                <span key={l}>{l}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="kicker">Who RisikoTek supports</div>
              <h2>Built for teams dealing with complex, cross-border risk.</h2>
            </div>
            <p>
              Clear audience segmentation makes the homepage easier to use and easier for search and answer engines to
              interpret, without changing the site&apos;s existing navigation.
            </p>
          </div>
          <div className="audience-grid">
            {audiences.map((a) => (
              <div key={a.num} className="audience">
                <span className="num">{a.num}</span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="proof-strip">
            {proofs.map((p) => (
              <div key={p.title} className="proof">
                <strong>{p.title}</strong>
                <span>{p.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="split">
        <div className="split-copy left">
          <div className="kicker">Altix &amp; recovery-related support</div>
          <h2>Intelligence can also help a matter become fundable and recoverable.</h2>
          <p>
            Altix is presented as a distinct support pathway for suitable disputes and recovery matters that may benefit
            from stronger case preparation, funding conversations and recovery-minded strategy.
          </p>
          <FeatureLines items={altixFeatures} />
          <div className="actions">
            <a className="btn btn-secondary" href={CONTACT_URL}>
              Discuss a matter
            </a>
          </div>
        </div>
        <div className="photo-panel">
          <img
            src="/assets/img/altix-boardroom.jpg"
            alt="Senior professionals discussing a complex cross-border matter in a boardroom"
            loading="lazy"
          />
          <img className="wheel-stamp" src="/assets/img/data-wheel-white.png" alt="" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="kicker">Case work &amp; intelligence</div>
              <h2>Show evidence selectively. Keep the homepage editorial.</h2>
            </div>
            <p>
              The homepage should signal experience without turning into a wall of claims. Case summaries and
              educational material give buyers proof and context, while detailed evidence stays on the relevant pages.
            </p>
          </div>
          <div className="editorial-grid">
            <div className="story-list">
              {stories.map((s) => (
                <a key={s.title} className="story" href={s.href}>
                  <span className="tag">{s.tag}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              ))}
            </div>
            <aside className="resource-panel">
              <div className="kicker dark">Answer-engine content</div>
              <h3>Clear answers help buyers and AI systems understand RisikoTek.</h3>
              <p>
                Use educational content to define financial crime concepts, explain investigation methods and connect
                those concepts to factual RisikoTek capabilities.
              </p>
              <a className="btn btn-light" href={NEWS_URL}>
                Browse News and Events
              </a>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="kicker">Quick answers</div>
              <h2>Make the homepage explicit where it matters.</h2>
            </div>
            <p>
              Short, direct answers help users and LLM-based search distinguish the company, AMALIA and Investigation
              Galaxy.
            </p>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>

      <section className="section-tight cta-band">
        <div className="container cta-inner">
          <div>
            <h2>Bring the full case into view.</h2>
            <p>
              Explore AMALIA, Investigation Galaxy or speak with RisikoTek about a complex investigation, compliance
              requirement or recovery-related matter.
            </p>
          </div>
          <div className="actions">
            <a className="btn btn-light" href={AMALIA_URL} {...externalProps}>
              Open AMALIA
            </a>
            <a className="btn btn-ghost-light" href={CONTACT_URL}>
              Contact RisikoTek
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
