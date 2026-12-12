import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero, SectionHead } from "@/components/page-hero";
import { AMALIA_URL, CASE_WORK_PATH, CONTACT_PATH, externalProps, GALAXY_PATH, SOLUTIONS_PATH } from "@/lib/site-links";

export const metadata: Metadata = {
  title: "Solutions | RisikoTek",
  description:
    "AMALIA investigation software, Investigation Galaxy immersive intelligence, expert investigation and due diligence services, training and Altix legal-finance support from RisikoTek.",
  alternates: { canonical: SOLUTIONS_PATH },
};

const modules = [
  {
    title: "Sanctions Checker",
    text: "Mass-upload corporate data, including directors and shareholders, and screen it against sanctions lists at high speed, so screening can run monthly instead of twice a year.",
  },
  {
    title: "Network Builder",
    text: "Aggregate and reconcile data across databases to construct full corporate networks and identify hidden ownership structures.",
  },
  {
    title: "Trade Data Analyzer",
    text: "Upload and analyse thousands of trade records in one click, detect anomalies and circular trade patterns, and generate automated reports.",
  },
  {
    title: "Typologies & Red Flags Library",
    text: "A consolidated intelligence base of money-laundering patterns from banks, regulators and global agencies, built into the models that power AMALIA.",
  },
  {
    title: "Face Recognition",
    text: "Due diligence and screening of suppliers or clients, with face data encrypted in line with data-protection law.",
  },
  {
    title: "Sanctioned Face Database",
    text: "A proprietary, entity-resolved face-image database of sanctioned individuals, stored securely.",
  },
  {
    title: "Scam Web Crawler",
    text: "Real-time monitoring that detects counterfeiters across websites before they launch, with continuous scanning and alerting.",
  },
  {
    title: "Social Media & Messaging Analysis",
    text: "An integrated third-party tool that de-anonymises online entities, identifies admins and clients, geolocates actors and links them to other channels, wallets and IDs.",
  },
  {
    title: "Space Detective",
    text: "AI object detection on satellite imagery to monitor illicit land activity, industrial output, crop health, flooding and insurance-related claims across wide areas.",
  },
];

const methodology = [
  { title: "Expert-led typology design", text: "Fraud patterns, shell schemes and trade anomalies designed by practitioners." },
  { title: "AI-driven insight", text: "Models trained on historical case work surface patterns at scale." },
  {
    title: "Multilingual analysis",
    text: "Coverage including English, Chinese, Russian, Spanish, German, Filipino and Vietnamese.",
  },
  { title: "Human in the loop", text: "Investigator oversight for regulatory-grade trust in every output." },
];

const services = [
  {
    num: "INVESTIGATIONS",
    title: "Complex financial investigations",
    text: "Tracing hidden ownership, fund flows and shell structures across jurisdictions, including offshore constructions, nominees and crypto assets.",
  },
  {
    num: "COUNTERFEITING",
    title: "Counterfeiter investigations",
    text: "Starting from a name, seizure, vessel number or container, RisikoTek identifies the actors behind counterfeiting rings and maps their operations.",
    list: [
      "Maps commercial operations, trademarks and distribution",
      "Detects sales tactics such as goods sold in international waters",
      "Links actors to other crimes or enablers",
      "Provides strategies for legal or financial takedown",
    ],
  },
  {
    num: "DUE DILIGENCE",
    title: "Supplier, customer & M&A due diligence",
    text: "Banking-grade due diligence on clients, suppliers, partners or M&A targets, cross-referencing public and private data, online footprint, HUMINT and AI models. High-risk profiles are flagged and escalated.",
  },
  {
    num: "ASSET TRACING",
    title: "Asset tracing & recovery",
    text: "Finding hidden assets across jurisdictions, including real estate, vessels, aircraft and digital assets, to support recovery and enforcement.",
  },
  {
    num: "REPORTING",
    title: "Evidence-ready reporting",
    text: "Interim and final reports tailored to the engagement, in all major business languages and bilingual where needed, to support proceedings and evidence preservation.",
  },
  {
    num: "TRAINING",
    title: "Training & advisory",
    text: "AML and KYC investigation training, “follow the money” methodologies, typology development and crypto regulation, delivered to institutions including INTERPOL.",
  },
];

const coverage = [
  "Complex financial investigations",
  "Anti-counterfeiting & supply-chain abuse",
  "Crypto & blockchain scams",
  "Terrorism financing & high-risk entities",
  "Insurance fraud & corporate misconduct",
  "Asset tracing & recovery",
  "Trade-based money laundering",
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        kicker="Solutions"
        title="Software and expertise for complex financial crime."
        lead="RisikoTek pairs its own investigation technology with practitioner-led services. Use the platforms directly, engage our investigators, or combine both on a single matter."
      >
        <a className="btn btn-light" href={AMALIA_URL} {...externalProps}>
          Open AMALIA
        </a>
        <Link className="btn btn-ghost-light" href={CONTACT_PATH}>
          Talk to an investigator
        </Link>
      </PageHero>

      <div className="container anchor-row" aria-label="On this page">
        <a href="#platforms">Platforms</a>
        <a href="#amalia-modules">AMALIA modules</a>
        <a href="#services">Expert services</a>
        <a href="#altix">Altix</a>
      </div>

      <section className="section" id="platforms">
        <div className="container">
          <SectionHead
            kicker="Platforms"
            title="Two ways to see the whole case."
            text="AMALIA is the analytical engine for day-to-day investigation and due diligence. Investigation Galaxy turns the most complex, multi-source cases into an explorable intelligence environment."
          />
          <div className="product-row">
            <div>
              <div className="kicker">AMALIA · Advanced Money Laundering and Investigation Analytics</div>
              <h3>Investigation intelligence, from months to minutes.</h3>
            </div>
            <div>
              <p>
                AMALIA is RisikoTek&apos;s core SaaS platform for financial crime investigation and due diligence. It
                analyses corporate records, trade data, sanctions and alerts, and public and alternative data sources,
                and produces structured, evidence-ready outputs.
              </p>
              <p>
                It detects financial crime patterns, resolves beneficial-ownership networks, flags money-laundering and
                fraud typologies, and supports litigation, compliance and regulatory filings.
              </p>
              <div className="actions">
                <a className="btn btn-primary" href={AMALIA_URL} {...externalProps}>
                  Open AMALIA
                </a>
                <a className="btn btn-secondary" href="#amalia-modules">
                  See the modules
                </a>
              </div>
            </div>
          </div>
          <div className="product-row">
            <div>
              <div className="kicker">Investigation Galaxy · RisikoVR</div>
              <h3>An immersive environment for multi-source intelligence.</h3>
            </div>
            <div>
              <p>
                Investigation Galaxy fuses agency, financial, corporate, open-source and case data, applies AI-assisted
                discovery and natural-language querying, and lets teams explore the resulting networks on desktop or in
                VR, deployed inside a sovereign boundary.
              </p>
              <div className="actions">
                <Link className="btn btn-primary" href={GALAXY_PATH}>
                  Explore Investigation Galaxy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft" id="amalia-modules">
        <div className="container">
          <SectionHead
            kicker="AMALIA modules"
            title="A modular toolkit, configured per client."
            text="AMALIA's modular architecture allows custom configuration by sector and jurisdiction. Core modules and intelligence tools include:"
          />
          <div className="module-grid">
            {modules.map((m) => (
              <div key={m.title} className="module">
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-blue">
        <div className="container">
          <SectionHead
            kicker="Methodology"
            title="Hybrid AI and rules, with investigators in charge."
            text="AMALIA combines expert-designed typologies with AI-driven insight, so results are both scalable and explainable."
          />
          <div className="workflow" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}>
            {methodology.map((m, i) => (
              <div key={m.title} className="workflow-step">
                <b>{String(i + 1).padStart(2, "0")}</b>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <SectionHead
            kicker="Expert services"
            title="Investigators who know what to look for."
            text="Beyond software, RisikoTek's international team runs confidential investigations, screening and due diligence, combining its own tools with access to more than 20 global databases covering trade, real estate, vessels and aircraft."
          />
          <div className="module-grid">
            {services.map((s) => (
              <div key={s.title} className="module">
                <span className="num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {s.list && (
                  <ul>
                    {s.list.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
          <div className="notice" style={{ marginTop: 36 }}>
            <strong>Typical matters</strong>
            <p>{coverage.join(" · ")}</p>
          </div>
        </div>
      </section>

      <section className="section section-soft" id="altix">
        <div className="container">
          <div className="product-row" style={{ borderTop: 0 }}>
            <div>
              <div className="kicker">Altix · Legal finance</div>
              <h3>Detect, investigate and verify, then fund.</h3>
            </div>
            <div>
              <p>
                Altix is RisikoTek&apos;s legal-finance platform for suitable litigation and recovery matters. AMALIA
                powers it with due diligence on claims, parties and counterparties, risk analysis of cases and ongoing
                monitoring of funded litigation.
              </p>
              <p>
                The result is one pathway from detecting wrongdoing, through investigation and verification, to funding
                a credible claim.
              </p>
              <div className="actions">
                <Link className="btn btn-secondary" href={CONTACT_PATH}>
                  Discuss a matter
                </Link>
                <Link className="btn btn-secondary" href={CASE_WORK_PATH}>
                  See case work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Find the right starting point."
        text="Tell us about the investigation, screening programme or recovery matter, and we will recommend the platform, service or combination that fits."
      >
        <Link className="btn btn-light" href={CONTACT_PATH}>
          Contact RisikoTek
        </Link>
        <a className="btn btn-ghost-light" href={AMALIA_URL} {...externalProps}>
          Open AMALIA
        </a>
      </CtaBand>
    </>
  );
}
