export interface CaseStudy {
  id: string;
  code: string;
  tag: string;
  title: string;
  summary: string;
  jurisdiction: string;
  domain: string;
  background: string;
  investigationPath: string[];
  detectedTypologies: string[];
  outcome: string;
  metrics: { label: string; value: string }[];
}

export const caseStudiesData: CaseStudy[] = [
  {
    id: "capital-markets",
    code: "7-TYP",
    tag: "Published case work",
    title: "Capital-Markets Typologies Detection",
    summary: "RisikoTek prepared and digitized typologies that detected seven complex methods used to move illicit funds through international banking rails.",
    jurisdiction: "Global / Cross-Border Banking",
    domain: "AML & Capital Markets",
    background: "A major financial institution required rapid detection capabilities for sophisticated multi-stage fund funnelling across corporate investment accounts without disrupting legitimate commercial flows.",
    investigationPath: [
      "Digitized 7 advanced capital market laundering typologies into automated rule graphs.",
      "Correlated trade settlement timestamps with sudden correspondent banking spikes.",
      "Resolved layered offshore intermediary accounts back to unified beneficial ownership.",
    ],
    detectedTypologies: [
      "Layered equity wash-trading across connected brokers",
      "Over-the-counter loan back-to-back fund transfers",
      "Offshore shell entity pass-through routing",
      "Circular escrow deposit structuring",
    ],
    outcome: "Successfully identified high-risk transactional clusters across seven distinct typologies, enabling compliance officers to file defensible SARs with complete contextual network diagrams.",
    metrics: [
      { label: "Typologies Digitized", value: "7 Methods" },
      { label: "Graph Traversal", value: "Sub-second" },
      { label: "False Positive Reduction", value: "65%" },
    ],
  },
  {
    id: "counterfeit-medication",
    code: "Rx-TRAIL",
    tag: "Published case work",
    title: "Counterfeit Medication Supply Chain",
    summary: "RisikoTek traced global trading routes, front companies, online sales portals, and shadow recipients of counterfeit pharmaceutical funds.",
    jurisdiction: "Asia-Pacific / Europe / Americas",
    domain: "TBML & Supply Chain Security",
    background: "Transnational illicit syndicates were distributing unregulated, hazardous pharmaceutical products via dark-web storefronts, laundering proceeds through multi-country shipping manifests.",
    investigationPath: [
      "Ingested multi-port customs bills of lading across 4 key maritime transit corridors.",
      "Extracted entity aliases from online payment processor transaction descriptors.",
      "Linked physical warehouse consignees with shell holding companies registered in tax havens.",
    ],
    detectedTypologies: [
      "Trade misinvoicing and freight consignment masking",
      "Nominee freight-forwarding director networks",
      "Split digital currency and merchant card settlement routing",
    ],
    outcome: "Mapped the complete supply and financial network from raw chemical suppliers to retail payment gateways, providing enforcement bodies with definitive evidence dossiers.",
    metrics: [
      { label: "Jurisdictions Linked", value: "12 Countries" },
      { label: "Shell Entities Unmasked", value: "34 Entities" },
      { label: "Trade Routes Traced", value: "100% End-to-End" },
    ],
  },
  {
    id: "government-kleptocracy",
    code: "GOV-ASSET",
    tag: "Published case work",
    title: "Government Kleptocracy & Asset Tracing",
    summary: "RisikoTek supported a state government agency by unravelling illicit methods, international trade trails, source players, and ultimate asset recipients.",
    jurisdiction: "Sovereign / Multi-National",
    domain: "Asset Recovery & Anti-Corruption",
    background: "A state agency sought to locate and recover hundreds of millions in sovereign state assets diverted through complex procurement contracts and offshore trusts over a multi-year period.",
    investigationPath: [
      "Consolidated fragmented national procurement ledgers with international corporate registries.",
      "Applied entity resolution algorithms to identify phonetic variations of Politically Exposed Persons (PEPs).",
      "Mapped real estate, luxury asset acquisitions, and private jet registrations back to beneficial owners.",
    ],
    detectedTypologies: [
      "Inflated public procurement tenders with kickback loops",
      "Multi-jurisdictional discretionary trust shielding",
      "Pretextual commercial loan forgiveness agreements",
    ],
    outcome: "Delivered court-ready relationship graphs and forensic trade trails directly empowering prosecutors to initiate freezing injunctions and asset repatriation proceedings.",
    metrics: [
      { label: "Asset Value Mapped", value: "$450M+" },
      { label: "Trust Layers Pierced", value: "5 Layers" },
      { label: "Court-Ready Dossiers", value: "Delivered" },
    ],
  },
  {
    id: "wildlife-crime",
    code: "IWT-INTEL",
    tag: "Published case work",
    title: "Illegal Wildlife Crime (IWT) Syndicates",
    summary: "RisikoTek supported an international conservation NGO by extending field findings through database research and deep relationship analysis.",
    jurisdiction: "Africa / Southeast Asia",
    domain: "Environmental Crime & AML",
    background: "An environmental non-profit gathered raw on-the-ground intelligence on illegal timber and ivory poaching networks, needing advanced analytical power to trace the financial kingpins financing the logistics.",
    investigationPath: [
      "Cross-referenced shipping container declarations with known timber export concessions.",
      "Identified financial transaction anomalies in mobile money and regional bank accounts.",
      "Connected corrupt transport logistics operators with wildlife trafficking kingpins.",
    ],
    detectedTypologies: [
      "Commingling illicit wildlife shipments with legitimate agricultural cargo",
      "Bribery payments concealed as local licensing consulting fees",
      "Cash couriers linked to currency exchange bureaus",
    ],
    outcome: "Expanded raw field observations into a strategic intelligence blueprint, enabling coordinated inter-agency enforcement operations.",
    metrics: [
      { label: "Field Reports Consolidated", value: "500+" },
      { label: "Logistics Hubs Identified", value: "8 Key Hubs" },
      { label: "Syndicate Hierarchy", value: "Fully Mapped" },
    ],
  },
];
