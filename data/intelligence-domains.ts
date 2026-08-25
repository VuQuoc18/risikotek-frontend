export interface IntelligenceDomain {
  id: string;
  tabTitle: string;
  title: string;
  eyebrow: string;
  summary: string;
  iconName: string;
  accentColor: string;
  highlights: string[];
  capabilities: { title: string; description: string }[];
  simulationData: {
    nodesCount: string;
    connectionsCount: string;
    riskScore: string;
    sampleEntities: string[];
    sampleCorridor: string;
  };
}

export const intelligenceDomainsData: IntelligenceDomain[] = [
  {
    id: "network",
    tabTitle: "Network Intelligence",
    eyebrow: "Domain 01 · Structural Analysis",
    title: "Uncover hidden relationships across multi-tiered corporate layers.",
    summary: "Visualise complex multi-hop networks of companies, directors, beneficial owners, and intermediaries. Transform fragmented records into an interconnected investigation graph in seconds.",
    iconName: "Network",
    accentColor: "cyan",
    highlights: [
      "Ultimate Beneficial Ownership (UBO) discovery across 120+ corporate registries",
      "Nominee director & shared address cluster detection",
      "Automated shortest-path tracing between suspect entities and target accounts",
    ],
    capabilities: [
      {
        title: "Multi-Hop Traversal",
        description: "Expand up to 10 degrees of separation instantly without degrading query performance.",
      },
      {
        title: "Cluster & Community Detection",
        description: "Identify tight rings of shell companies cycling funds between common controllers.",
      },
      {
        title: "Timeline Chronology",
        description: "Replay corporate formation and resignation events alongside transaction flows.",
      },
    ],
    simulationData: {
      nodesCount: "1,420 Nodes",
      connectionsCount: "4,890 Links",
      riskScore: "HIGH (87/100)",
      sampleEntities: ["AeroLink Holdings Ltd", "Pacific Horizon Trading", "Apex Nominees BVI"],
      sampleCorridor: "BVI → Singapore → Cyprus",
    },
  },
  {
    id: "trade",
    tabTitle: "Trade Intelligence",
    eyebrow: "Domain 02 · Cargo & Maritime",
    title: "Connect global shipping manifests and pricing anomalies to illicit cash flows.",
    summary: "Cross-examine customs bills of lading, container movements, HS code classifications, and unit pricing distributions to expose Trade-Based Money Laundering (TBML) schemes.",
    iconName: "Ship",
    accentColor: "orange",
    highlights: [
      "Trade misinvoicing & unit-price outlier detection against benchmark pricing",
      "Vessel AIS tracking and suspicious transshipment flag correlation",
      "Dual-use and strategic export control watchlist cross-referencing",
    ],
    capabilities: [
      {
        title: "Misinvoicing Analytics",
        description: "Detect severe over-invoicing or under-invoicing designed to transfer value across borders.",
      },
      {
        title: "Bill of Lading Parsing",
        description: "Extract consignor, consignee, notify party, and freight forwarder relationships.",
      },
      {
        title: "Phantom Shipment Auditing",
        description: "Flag transactions where payment settlements occur with no recorded cargo movements.",
      },
    ],
    simulationData: {
      nodesCount: "850 Shipments",
      connectionsCount: "2,310 Routes",
      riskScore: "CRITICAL (94/100)",
      sampleEntities: ["Orient Freight Services", "Global Marine Logistics", "Vertex Minerals Corp"],
      sampleCorridor: "Hong Kong → Dubai → Rotterdam",
    },
  },
  {
    id: "sanctions",
    tabTitle: "Sanctions Intelligence",
    eyebrow: "Domain 03 · Regulatory Watchlists",
    title: "Trace indirect ownership, PEP links, and sanctions evasion corridors.",
    summary: "Look beyond direct match lists. AMALIA analyzes 50% rule ownership thresholds, family associations of Politically Exposed Persons (PEPs), and evasive intermediary networks.",
    iconName: "ShieldAlert",
    accentColor: "cyan",
    highlights: [
      "OFAC 50% Rule & EU indirect ownership automated calculation",
      "PEP family member & close associate (RCA) relational graphing",
      "Dynamic tracking of Russian, Iranian, and North Korean sanctions evasion hubs",
    ],
    capabilities: [
      {
        title: "Indirect Nexus Analysis",
        description: "Calculate aggregated ownership percentages across multi-jurisdiction holding chains.",
      },
      {
        title: "Transliteration Matching",
        description: "Identify sanctioned individuals across Cyrillic, Arabic, Chinese, and Latin scripts.",
      },
      {
        title: "Evasion Corridor Mapping",
        description: "Flag newly incorporated third-country proxies acting on behalf of sanctioned entities.",
      },
    ],
    simulationData: {
      nodesCount: "620 Targets",
      connectionsCount: "1,940 Links",
      riskScore: "SEVERE (91/100)",
      sampleEntities: ["Vostok Trading AG", "Zarya Investments LLC", "Novikov Asset Holdings"],
      sampleCorridor: "Moscow → Istanbul → Panama",
    },
  },
  {
    id: "entity",
    tabTitle: "Entity Intelligence",
    eyebrow: "Domain 04 · Data Resolution",
    title: "Resolve ambiguous identities across disparate, multi-language registries.",
    summary: "Overcome dirty, misspelled, or intentionally manipulated name records. AMALIA's entity resolution correlates corporate IDs, addresses, tax numbers, and phonetic aliases into single unified profiles.",
    iconName: "Users",
    accentColor: "orange",
    highlights: [
      "Probabilistic fuzzy matching with contextual scoring",
      "Address normalization across non-standard international formats",
      "Unified Golden Record creation from dozens of conflicting records",
    ],
    capabilities: [
      {
        title: "Contextual Resolution",
        description: "Evaluate shared dates of birth, co-directorships, and registered offices before merging.",
      },
      {
        title: "Audit Trail Transparency",
        description: "Full visibility into match confidence scores and underlying source evidence.",
      },
      {
        title: "Real-Time Deduplication",
        description: "Prevent investigation blind spots caused by duplicate customer records.",
      },
    ],
    simulationData: {
      nodesCount: "3,100 Records",
      connectionsCount: "9,420 Matches",
      riskScore: "OPTIMIZED (99.4% Match)",
      sampleEntities: ["Zhang Wei (Alias 1)", "Chang Wai Corp", "Z.W. Enterprise Ltd"],
      sampleCorridor: "Shenzhen → Singapore → London",
    },
  },
];
