export interface NavSubItem {
  title: string;
  description: string;
  href: string;
  badge?: string;
  iconName: string;
}

export interface NavCategory {
  title: string;
  href: string;
  items: NavSubItem[];
}

export const navigationData: NavCategory[] = [
  {
    title: "Platform",
    href: "#platform",
    items: [
      {
        title: "AMALIA Core Platform",
        description: "Investigation intelligence engine with plain-English querying & graph analysis.",
        href: "#platform",
        badge: "Flagship",
        iconName: "ShieldAlert",
      },
      {
        title: "Network Intelligence",
        description: "Unravel multi-layered corporate structures, proxy directors & hidden links.",
        href: "#domains",
        iconName: "Network",
      },
      {
        title: "Trade Intelligence",
        description: "Correlate bills of lading, pricing anomalies & dual-use goods movement.",
        href: "#domains",
        iconName: "Ship",
      },
      {
        title: "Sanctions Intelligence",
        description: "Trace indirect SDN ownership, Russian nexus & evasion networks.",
        href: "#domains",
        iconName: "Lock",
      },
      {
        title: "Entity Intelligence",
        description: "Multi-jurisdiction entity resolution, fuzzy matching & transliteration.",
        href: "#domains",
        iconName: "Users",
      },
    ],
  },
  {
    title: "Solutions",
    href: "#solutions",
    items: [
      {
        title: "AML Investigations",
        description: "Accelerate high-complexity money laundering investigations end-to-end.",
        href: "#case-studies",
        iconName: "Search",
      },
      {
        title: "Trade-Based Money Laundering (TBML)",
        description: "Detect trade misinvoicing, circular routing & phantom shipments.",
        href: "#tbml-spotlight",
        badge: "Differentiated",
        iconName: "Boxes",
      },
      {
        title: "Sanctions & PEP Screening",
        description: "Comprehensive screening across global watchlists with false-positive reduction.",
        href: "#domains",
        iconName: "ShieldCheck",
      },
      {
        title: "Enhanced Due Diligence (EDD)",
        description: "Deep investigative dossiers on high-risk corporate and individual targets.",
        href: "#services",
        iconName: "FileCheck",
      },
    ],
  },
  {
    title: "Industries",
    href: "#industries",
    items: [
      {
        title: "Financial Institutions",
        description: "Tier-1/2 banks, private wealth, payment providers & merchant acquirers.",
        href: "#industries",
        iconName: "Landmark",
      },
      {
        title: "Government & Law Enforcement",
        description: "Financial Intelligence Units (FIUs), customs authorities & police forces.",
        href: "#industries",
        iconName: "Building2",
      },
      {
        title: "Corporates & Supply Chains",
        description: "Multinationals, commodity traders, maritime shippers & procurement.",
        href: "#industries",
        iconName: "Container",
      },
      {
        title: "Crypto & Fintech",
        description: "VASPs, digital asset exchanges & cross-border remittance rails.",
        href: "#industries",
        iconName: "Coins",
      },
    ],
  },
  {
    title: "Intelligence",
    href: "#intelligence-library",
    items: [
      {
        title: "Intelligence Library",
        description: "AEO/GEO educational guides: What is TBML?, Entity Resolution & Sanctions.",
        href: "#intelligence-library",
        iconName: "BookOpen",
      },
      {
        title: "Published Case Studies",
        description: "Four verified case narratives across banking, pharma, kleptocracy & wildlife.",
        href: "#case-studies",
        iconName: "FileText",
      },
      {
        title: "Factual Source Ledger",
        description: "Auditable public citations, corporate records & regulatory guidelines.",
        href: "#library",
        iconName: "Scroll",
      },
    ],
  },
  {
    title: "Company",
    href: "#about",
    items: [
      {
        title: "About RisikoTek",
        description: "Financial intelligence infrastructure founded by veteran investigators.",
        href: "#overview",
        iconName: "Compass",
      },
      {
        title: "Expert Services",
        description: "Human-led forensic investigations, policy audits & capacity building.",
        href: "#services",
        iconName: "Briefcase",
      },
      {
        title: "Awards & Recognition",
        description: "Corporate Vision 2021 Award Winner for Cloud-Based Financial Threat Platform.",
        href: "#awards",
        iconName: "Trophy",
      },
      {
        title: "Contact & Consultation",
        description: "Schedule a confidential briefing with our investigation directors.",
        href: "#contact",
        badge: "Get in touch",
        iconName: "Mail",
      },
    ],
  },
];
