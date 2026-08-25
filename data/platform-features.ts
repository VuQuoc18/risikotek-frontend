export interface PlatformFeature {
  id: string;
  title: string;
  category: string;
  description: string;
  badge?: string;
  capabilities: string[];
  iconName: string;
}

export const platformFeaturesData: PlatformFeature[] = [
  {
    id: "natural-query",
    title: "Plain-English Query Engine",
    category: "Analytical Interface",
    description: "Investigators can ask complex analytical questions in natural English without writing SQL, GraphQL, or Cypher queries.",
    badge: "NLP Powered",
    capabilities: [
      "Translates intent into multi-hop database queries",
      "Dynamic entity name suggestions and autocomplete",
      "Explainable query decomposition for regulatory compliance",
    ],
    iconName: "MessageSquareCode",
  },
  {
    id: "entity-resolution",
    title: "High-Precision Entity Resolution",
    category: "Data Integrity",
    description: "Connects disparate references to the same person, company, vessel, or address across messy, multilingual records.",
    badge: "Deterministic + Probabilistic",
    capabilities: [
      "Phonetic algorithms handling non-Latin name variations",
      "Dynamic confidence scoring and link explanations",
      "Preserves original raw data alongside golden resolved entities",
    ],
    iconName: "Fingerprint",
  },
  {
    id: "network-graph",
    title: "Multi-Hop Network Graph Analysis",
    category: "Visualization",
    description: "Interactive visual workspace for unravelling complex ownership structures, fund flows, and hidden intermediaries.",
    capabilities: [
      "Real-time expansion up to 10 degrees of separation",
      "Automated shortest-path and common-node identification",
      "Cluster filtering by risk score, date, and jurisdiction",
    ],
    iconName: "Network",
  },
  {
    id: "sanctions-nexus",
    title: "Sanctions & Watchlist Nexus Engine",
    category: "Compliance & Risk",
    description: "Evaluates direct listings, indirect 50% ownership rules, and PEP associates across OFAC, EU, UN, and regional watchlists.",
    badge: "50% Rule Automated",
    capabilities: [
      "Continuous daily watchlist updates and automated rescans",
      "Beneficial ownership threshold aggregation",
      "Evasion hub and shell intermediary flagging",
    ],
    iconName: "ShieldCheck",
  },
  {
    id: "typology-rules",
    title: "Typology-Led Detection Rules",
    category: "Detection Engine",
    description: "Pre-built, configurable detection rule templates based on FATF, Wolfsberg Group, and real-world investigative casework.",
    capabilities: [
      "TBML misinvoicing and circular trading detectors",
      "Rapid fund pass-through and structuring patterns",
      "Custom typology rule builder with zero code needed",
    ],
    iconName: "Cpu",
  },
  {
    id: "case-collaboration",
    title: "Audit-Ready Case Dossiers",
    category: "Case Management",
    description: "Enables multi-investigator collaboration, structured evidence timelines, and one-click regulatory SAR package export.",
    capabilities: [
      "Tamper-evident audit trails of every query and expansion",
      "Evidence pinning with interactive graph snapshots",
      "Export directly to PDF, CSV, and secure regulatory formats",
    ],
    iconName: "FolderGit2",
  },
];
