import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { NetworkStage } from "@/components/network-canvas";
import { AMALIA_URL, CONTACT_URL, externalProps, GALAXY_PATH } from "@/lib/site-links";

const description =
  "Investigation Galaxy is RisikoTek's immersive intelligence environment for multi-source intelligence fusion, AI-assisted discovery, natural-language querying, network exploration and desktop or VR visual analytics.";

export const metadata: Metadata = {
  title: "Investigation Galaxy | RisikoTek Immersive Intelligence Platform",
  description,
  alternates: { canonical: GALAXY_PATH },
  openGraph: {
    title: "Investigation Galaxy | RisikoTek",
    description: "Connected intelligence, AI-assisted discovery and immersive visual analytics for complex investigations.",
    url: GALAXY_PATH,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Investigation Galaxy",
  alternateName: "RisikoVR Intelligence Platform",
  applicationCategory: "BusinessApplication",
  url: `https://risikotek.com${GALAXY_PATH}`,
  description:
    "An immersive intelligence environment for multi-source intelligence fusion, AI-assisted discovery, natural-language investigation, network exploration and desktop or VR visual analytics.",
  creator: { "@type": "Organization", name: "RisikoTek", url: "https://risikotek.com/" },
};

const sources = [
  { title: "Agency data", text: "Bring authorized agency and mission data into the investigation environment." },
  { title: "Corporate & financial records", text: "Connect organizations, people, transactions and financial relationships." },
  { title: "Open-source intelligence", text: "Use open-source research alongside structured investigative data." },
  { title: "Documents & case files", text: "Integrate case material and evidence into the same connected context." },
  { title: "Relationship & network data", text: "Explore how entities, activities and evidence connect across the case." },
];

const workflow = [
  { title: "Initiate", text: "Create the case, define objectives and establish access and classification requirements." },
  { title: "Ingest", text: "Add data, files and entities, then link them to existing information." },
  { title: "Analyse", text: "Explore networks, apply AI-assisted research and identify relationships and leads." },
  { title: "Collaborate", text: "Work as a team, share findings, manage tasks and maintain an evidence record." },
  { title: "Report", text: "Compile findings, generate reports, capture assessments and maintain traceability." },
];

const missions = [
  { icon: "CT", title: "Counter-terrorism", text: "Correlate disparate signals across networks and explore funding, trade and associated entities." },
  { icon: "OC", title: "Organised crime", text: "Trace illicit entities, assets and cross-border links through connected intelligence." },
  { icon: "BM", title: "Border & maritime security", text: "Analyze corridor and approach movement patterns in wider network context." },
  { icon: "CI", title: "Critical infrastructure", text: "Explore emerging energy and transport risks through connected signals and evidence." },
  { icon: "CY", title: "Cyber-threat analysis", text: "Fuse network telemetry with wider threat reporting and relationship intelligence." },
  {
    icon: "FR",
    title: "Scam & fraud networks",
    text: "Configure the same investigation model around scam actors, accounts, communications and connected evidence.",
  },
];

const roadmap = ["Role-based access", "Audit trail", "Encryption", "Data-classification controls"];

export default function InvestigationGalaxyPage() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="gx-hero">
        <div className="container gx-hero-grid">
          <div className="gx-copy">
            <div className="kicker dark">RisikoVR Intelligence Platform</div>
            <h1>Investigation Galaxy</h1>
            <p>
              Connected intelligence. Enhanced understanding. Explore complex cases as navigable networks of people,
              companies, funding, trade, documents, evidence and relationships.
            </p>
            <div className="actions">
              <a className="btn btn-light" href={CONTACT_URL}>
                Request a capability demonstration
              </a>
              <a className="btn btn-ghost-light" href={AMALIA_URL} {...externalProps}>
                Open AMALIA
              </a>
            </div>
          </div>
          <div className="gx-stage">
            <NetworkStage mode="galaxy" />
            <div className="gx-label">Multi-source intelligence · immersive visual analytics</div>
            <div className="gx-counter">
              <strong>∞</strong>
              <span>Connected investigative context</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="kicker">Direct answer</div>
              <h2>What is Investigation Galaxy?</h2>
            </div>
            <p>
              Investigation Galaxy is the public-facing name for RisikoVR: an AI-enabled intelligence fusion,
              investigation and immersive visual analytics platform designed for complex, multi-source intelligence
              analysis.
            </p>
          </div>
          <div className="direct-answer">
            <strong>Its purpose is to move investigations from fragmented information to connected understanding.</strong>
            <p>
              The RisikoVR platform presentation describes multi-source intelligence, AI-assisted discovery, immersive
              visual analytics and structured case management as core components.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="kicker">Multi-source intelligence</div>
              <h2>Bring different kinds of evidence into one investigative environment.</h2>
            </div>
            <p>
              Investigation Galaxy is designed to combine structured and unstructured sources so investigators can move
              from records to relationships and from relationships to actionable intelligence.
            </p>
          </div>
          <div className="source-grid">
            {sources.map((s) => (
              <div key={s.title} className="source">
                <img src="/assets/img/data-wheel-color.png" alt="" />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-blue">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="kicker dark">Case lifecycle</div>
              <h2>Initiate. Ingest. Analyse. Collaborate. Report.</h2>
            </div>
            <p>
              RisikoVR is described as a structured, end-to-end environment for intelligence and investigative cases.
              This lifecycle is translated here into a simple visual workflow.
            </p>
          </div>
          <div className="workflow">
            {workflow.map((w, i) => (
              <div key={w.title} className="workflow-step">
                <b>{String(i + 1).padStart(2, "0")}</b>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="kicker">Mission applications</div>
              <h2>Built for relationship-heavy investigations.</h2>
            </div>
            <p>
              The platform presentation identifies counter-terrorism, organised crime, border and maritime security,
              critical infrastructure protection and cyber-threat analysis as mission applications. RisikoTek has also
              described scam/fraud cases as a configurable use case.
            </p>
          </div>
          <div className="mission-grid">
            {missions.map((m) => (
              <div key={m.icon} className="mission">
                <span className="mission-icon">{m.icon}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="counter-usecase">
            <div className="counter-copy">
              <div className="kicker">Illustrative counter-terrorism use case</div>
              <h2>Follow the money behind a terrorist network.</h2>
              <p>
                This illustrative example shows how RisikoVR can map entities, funding and trade links. The visual is a
                representation of the approach, not evidence from a live case.
              </p>
              <div className="actions">
                <a className="btn btn-primary" href={CONTACT_URL}>
                  Request a capability demonstration
                </a>
              </div>
            </div>
            <div className="counter-graphic">
              <NetworkStage mode="galaxy" />
              <div className="note">Illustrative network visualization · people · companies · funding · trade · evidence</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="kicker">Deployment &amp; roadmap</div>
              <h2>Separate current deployment positioning from roadmap capabilities.</h2>
            </div>
            <p>
              Sovereign deployment options are part of the current positioning. Role-based access, audit trail,
              encryption and data-classification controls are roadmap capabilities.
            </p>
          </div>
          <div className="roadmap-grid">
            <div className="roadmap-current">
              <span className="status-tag status-live">Deployment positioning</span>
              <h3>Sovereign deployment</h3>
              <p>
                On-premises, air-gapped or national-cloud deployment within a sovereign boundary is the presented
                deployment model.
              </p>
            </div>
            <div className="roadmap-future">
              <span className="status-tag status-roadmap">Roadmap</span>
              <h3>Capabilities marked as roadmap</h3>
              <ul>
                {roadmap.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight cta-band">
        <div className="container cta-inner">
          <div>
            <h2>Explore the case as a connected universe.</h2>
            <p>
              Discuss Investigation Galaxy, a mission-specific deployment or an immersive intelligence demonstration with
              RisikoTek.
            </p>
          </div>
          <div className="actions">
            <a className="btn btn-light" href={CONTACT_URL}>
              Request a demonstration
            </a>
            <a className="btn btn-ghost-light" href={AMALIA_URL} {...externalProps}>
              Open AMALIA
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
