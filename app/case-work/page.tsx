import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/page-hero";
import { CASE_WORK_PATH, CONTACT_PATH, REPORT_PATH, SOLUTIONS_PATH } from "@/lib/site-links";

export const metadata: Metadata = {
  title: "Case work | RisikoTek",
  description:
    "Published RisikoTek case work: capital-markets typologies, counterfeit medication supply chains, government asset tracing and illegal wildlife trade networks.",
  alternates: { canonical: CASE_WORK_PATH },
};

type Case = {
  id: string;
  tag: string;
  title: string;
  summary: string;
  client: string;
  domain: string;
  approach: string[];
  typologies: string[];
  outcome: string;
};

const cases: Case[] = [
  {
    id: "capital-markets",
    tag: "Financial institution",
    title: "Capital-markets typologies",
    summary:
      "RisikoTek prepared and digitized typologies that detected seven complex methods used to move illicit funds through international banking systems.",
    client: "Financial institution",
    domain: "AML & capital markets",
    approach: [
      "Translated advanced capital-markets laundering methods into automated, testable typologies.",
      "Correlated trade-settlement activity with unusual correspondent-banking flows.",
      "Resolved layered intermediary accounts back to common beneficial ownership.",
    ],
    typologies: [
      "Layered trading across connected brokers",
      "Back-to-back loan and fund transfers",
      "Offshore shell-company pass-through routing",
    ],
    outcome:
      "Compliance teams could identify high-risk transaction clusters and document them with the network context needed for defensible reporting.",
  },
  {
    id: "counterfeit-medication",
    tag: "Supply chain",
    title: "Counterfeit medication",
    summary:
      "RisikoTek traced the trade routes, involved parties, online sales points and recipients of funds behind a counterfeit pharmaceutical operation.",
    client: "Brand protection / enforcement",
    domain: "Trade-based money laundering & supply chain",
    approach: [
      "Analysed shipping and customs records along the relevant transit routes.",
      "Linked online storefronts and payment descriptors to the entities behind them.",
      "Connected physical consignees to front and holding companies.",
    ],
    typologies: [
      "Trade misinvoicing and consignment masking",
      "Nominee directors in freight-forwarding networks",
      "Split settlement across payment channels",
    ],
    outcome:
      "The supply and financial network was mapped from suppliers to payment endpoints, giving the client an evidence base for enforcement action.",
  },
  {
    id: "asset-tracing",
    tag: "Government",
    title: "Government asset tracing",
    summary:
      "RisikoTek supported a state government agency by unravelling illicit methods, international trade trails, source players and the ultimate recipients of diverted assets.",
    client: "State government agency",
    domain: "Asset recovery & anti-corruption",
    approach: [
      "Combined procurement records with international corporate registries.",
      "Applied entity resolution to name variants of politically exposed persons.",
      "Traced real estate and high-value asset acquisitions back to beneficial owners.",
    ],
    typologies: [
      "Inflated public procurement with kickback loops",
      "Multi-jurisdiction trust structures",
      "Pretextual commercial loans",
    ],
    outcome:
      "Relationship maps and trade trails supported the agency's legal steps toward freezing and recovering assets.",
  },
  {
    id: "wildlife-crime",
    tag: "NGO",
    title: "Illegal wildlife trade networks",
    summary:
      "RisikoTek supported an international conservation NGO by extending its field findings through database research and relationship analysis.",
    client: "International conservation NGO",
    domain: "Environmental crime & AML",
    approach: [
      "Cross-referenced shipping declarations with export and concession records.",
      "Identified anomalies in regional financial and mobile-money activity.",
      "Connected logistics operators with the networks financing the trade.",
    ],
    typologies: [
      "Illicit goods commingled with legitimate cargo",
      "Bribes disguised as licensing or consulting fees",
      "Cash couriers linked to exchange bureaus",
    ],
    outcome:
      "Field observations became a structured intelligence picture that the NGO could share with enforcement partners.",
  },
];

export default function CaseWorkPage() {
  return (
    <>
      <PageHero
        kicker="Case work"
        title="Published investigations, from banks to the field."
        lead="A selection of RisikoTek's published case work. Client details are withheld; each summary shows the problem, how the investigation was approached and what it made possible."
      />

      <div className="container anchor-row" aria-label="Cases on this page">
        {cases.map((c) => (
          <a key={c.id} href={`#${c.id}`}>
            {c.title}
          </a>
        ))}
      </div>

      <section className="section">
        <div className="container">
          {cases.map((c) => (
            <article key={c.id} id={c.id} className="case">
              <div>
                <div className="kicker">{c.tag}</div>
                <h2>{c.title}</h2>
                <p>{c.summary}</p>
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
                <h3>How we approached it</h3>
                <ol>
                  {c.approach.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ol>
                <h3>Patterns identified</h3>
                <ul>
                  {c.typologies.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="notice" style={{ margin: 0 }}>
                  <strong>Outcome</strong>
                  <p>{c.outcome}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="notice" style={{ margin: 0, background: "white" }}>
            <strong>Seen in the media</strong>
            <p>
              RisikoTek&apos;s work appeared in an Australian ABC TV investigation into the fake fashion business,
              tracing the money trail and the organised criminal networks behind it.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Have a matter that needs this kind of work?"
        text="Speak with RisikoTek in confidence about an investigation, or report suspected financial crime."
      >
        <Link className="btn btn-light" href={CONTACT_PATH}>
          Contact RisikoTek
        </Link>
        <Link className="btn btn-ghost-light" href={REPORT_PATH}>
          Report a crime
        </Link>
        <Link className="btn btn-ghost-light" href={SOLUTIONS_PATH}>
          View solutions
        </Link>
      </CtaBand>
    </>
  );
}
