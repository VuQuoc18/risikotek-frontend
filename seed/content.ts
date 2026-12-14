/**
 * Initial site content, loaded into the CMS by the seed migration.
 * After seeding, the CMS is the source of truth: edit content in /admin, not here.
 */

const AMALIA = "https://risiko.ai/";

type Style = "primary" | "secondary" | "light" | "ghost-light";
const btn = (label: string, href: string, style: Style = "primary") => ({
  label,
  href,
  style,
  newTab: /^https?:/.test(href),
});
const it = (title: string, text?: string) => ({ title, text });
const tl = (...items: string[]) => items.map((text) => ({ text }));

/** Images seeded into the Media collection, keyed by file name in /public/assets/img. */
export const seedImages = {
  "amalia-analyst.jpg": "Analyst reviewing connected network intelligence across multiple screens",
  "altix-boardroom.jpg": "Senior professionals discussing a complex cross-border matter in a boardroom",
} as const;
export type SeedImage = keyof typeof seedImages;

/** Looping product footage shown beside the Investigation Galaxy overview. */
export const galaxyVideo = {
  src: "/assets/video/investigation-galaxy-network.mp4",
  poster: "/assets/video/investigation-galaxy-network.jpg",
  caption: "Investigation Galaxy · network exploration",
};

/** Heading, text and buttons around the preview video that the homepage popup opens. */
export const galaxyVideoModal = {
  kicker: "Investigation Galaxy · RisikoVR",
  title: "See connected intelligence in motion.",
  text: "Multi-source intelligence fusion, AI-assisted discovery and immersive network exploration in one investigative environment.",
  actions: [
    { label: "Explore Investigation Galaxy", href: "/investigation-galaxy", style: "primary" as const, newTab: false },
    { label: "Request a capability demonstration", href: "/contact-us", style: "secondary" as const, newTab: false },
  ],
};

export const settings = {
  navigation: [
    { label: "Home", href: "/" },
    { label: "Solutions", href: "/solutions" },
    { label: "Case work", href: "/case-work" },
    { label: "About Us", href: "/about-us" },
    { label: "News and Events", href: "/news-and-events" },
    { label: "Contact us", href: "/contact-us" },
    { label: "Report a Crime", href: "/report-crime" },
    { label: "Investigation Galaxy", href: "/investigation-galaxy", highlight: true },
  ],
  headerAction: { label: "Open AMALIA", href: AMALIA, newTab: true },
  email: "info@risikotek.com",
  announcement: {
    enabled: true,
    showOn: "home" as const,
    delay: 3,
    kicker: "New from RisikoTek",
    title: "Step inside Investigation Galaxy.",
    text: "See how RisikoVR turns fragmented intelligence into a navigable universe of entities, funding, trade and evidence.",
    primary: { label: "Watch the preview", href: "/investigation-galaxy", newTab: false },
    videoUrl: galaxyVideo.src,
    videoPoster: galaxyVideo.poster,
    modal: galaxyVideoModal,
    secondary: { label: "Explore Investigation Galaxy", href: "/investigation-galaxy", newTab: false },
  },
  phone: "+65 9734 9222",
  phoneHref: "tel:+6597349222",
  tagline: "Financial Crime Intelligence",
  taglineStrong: "Knowing what to look for.",
  columns: [
    {
      heading: "Navigation",
      links: [
        { label: "Home", href: "/" },
        { label: "Solutions", href: "/solutions" },
        { label: "Case work", href: "/case-work" },
        { label: "About Us", href: "/about-us" },
      ],
    },
    {
      heading: "Intelligence",
      links: [
        { label: "AMALIA", href: AMALIA, newTab: true },
        { label: "Investigation Galaxy", href: "/investigation-galaxy" },
        { label: "News and Events", href: "/news-and-events" },
      ],
    },
    {
      heading: "Contact",
      links: [
        { label: "Contact us", href: "/contact-us" },
        { label: "Report a Crime", href: "/report-crime" },
        { label: "info@risikotek.com", href: "mailto:info@risikotek.com" },
        { label: "+65 9734 9222", href: "tel:+6597349222" },
      ],
    },
  ],
  bottomLeft: "© RisikoTek Pte. Ltd. Singapore.",
  bottomRight: "Financial Crime Intelligence · Knowing what to look for.",
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type SeedBlock = { blockType: string; image?: SeedImage; [k: string]: any };
export type SeedPage = { title: string; slug: string; meta: { title: string; description: string }; layout: SeedBlock[] };

/** Opening blocks of the About page: hero, CEO profile with the ABC feature, and what the feature covers. */
export const aboutIntro: SeedBlock[] = [
  {
    blockType: "homeHero",
    label: "About RisikoTek",
    title: "Knowing what to look for.",
    visualIndex: "",
    lead: "RisikoTek brings together financial crime practitioners, investigation technology and data-led analysis to help teams understand complex networks, illicit markets and cross-border risk.",
    captionTitle: "Financial Crime Intelligence",
    captionText: "Technology supports the analysis. Practitioner experience shapes what to look for.",
  },
  {
    blockType: "leaderFeature",
    head: {
      kicker: "Leadership & experience",
      title: "Practitioner credibility behind the technology.",
      text: "RisikoTek's founders bring more than 40 years of collective financial-sector experience, including leadership roles at global banks and critical financial institutions. The team combines that experience with investigation software, financial crime research and specialist advisory work.",
    },
    role: "CEO · Financial crime investigator",
    name: "Elke Biechele",
    bio: "Elke Biechele is RisikoTek's CEO and a Singapore-based financial crime investigator who has worked on money laundering and financial crime for two decades. Her work focuses on following illicit financial flows, understanding how criminal proceeds move through legitimate-looking businesses, and explaining the networks behind financial crime.\n\nAn award-winning career banker with over 25 years in financial services, she holds a technology prize for AI-enabled data-analytics software and has led RisikoTek since 2018.",
    facts: [
      { value: "20+ years", text: "Investigating money laundering and financial crime." },
      { value: "ABC Foreign Correspondent", text: "Featured in the 2024 investigation into counterfeit fashion, organised crime and money laundering." },
    ],
    actions: [
      btn("Watch Elke on ABC TV · from 18:00", "https://youtu.be/jd7wH3FUrs4?t=1080"),
      btn("Read the ABC feature", "https://www.abc.net.au/news/2024-02-29/who-really-pays-the-price-for-your-fake-fashion-/103529918", "secondary"),
    ],
    media: {
      label: "Australian ABC TV · Foreign Correspondent",
      title: "Faking It",
      videoUrl: "https://youtu.be/jd7wH3FUrs4?t=1080",
      text: "Elke appears in ABC's coverage of counterfeit fashion and the financial networks around organised crime. The video starts at her segment, around the 18-minute mark.",
    },
  },
  {
    blockType: "cardGrid",
    style: "audience",
    columns: "4",
    background: "soft",
    head: {
      kicker: "What Elke discusses in the ABC feature",
      title: "Following the money behind illicit trade.",
      text: "The ABC report uses counterfeit fashion as the entry point into a broader financial crime story: criminal income, money laundering, apparently legitimate businesses and cross-border movement of funds.",
    },
    cards: [
      { label: "01 · MONEY", title: "Criminal proceeds", text: "Why the economics of counterfeiting can make it highly profitable for criminal groups." },
      {
        label: "02 · LAUNDERING",
        title: "Legitimate-looking businesses",
        text: "How restaurants and other businesses come under scrutiny when investigators ask how illicit gains are integrated back into the economy.",
      },
      { label: "03 · NETWORKS", title: "Cross-border movement", text: "Why tracing money becomes harder once funds move across jurisdictions and through international networks." },
      { label: "04 · CONTEXT", title: "Organised crime", text: "How counterfeiting connects with organised crime, money laundering and other serious criminal activity." },
    ],
  },
];


const home: SeedPage = {
  title: "Home",
  slug: "home",
  meta: {
    title: "RisikoTek | Financial Crime Intelligence & Investigation Technology",
    description:
      "RisikoTek combines AMALIA investigation software, Investigation Galaxy immersive intelligence and specialist financial crime services for complex investigations, compliance and recovery-related work.",
  },
  layout: [
    {
      blockType: "homeHero",
      label: "Financial Crime Intelligence",
      title: "Knowing what to look for.",
      lead: "RisikoTek combines investigation technology and practitioner expertise to connect people, companies, transactions, trade, evidence and risk across complex financial crime investigations.",
      actions: [btn("Explore AMALIA", AMALIA), btn("Enter Investigation Galaxy", "/investigation-galaxy", "secondary")],
      meta: [
        it("Software", "AMALIA investigation intelligence"),
        it("Immersive analytics", "Investigation Galaxy / RisikoVR"),
        it("Expert support", "Investigations, advisory and training"),
      ],
      visualIndex: "01",
      visualIndexLabel: "Connected intelligence",
      captionTitle: "Connected intelligence",
      captionText: "People, companies, funds and trade resolved into one network around the subject of a case.",
    },
    {
      blockType: "ribbon",
      items: [
        it("AMALIA", "Plain-English analytics, entity resolution and network investigation."),
        it("Investigation Galaxy", "AI-assisted, natural-language and immersive network exploration."),
        it("Expert Intelligence", "Investigations, EDD, compliance advisory and training."),
        it("Altix", "Legal-funding support for suitable recovery and dispute matters."),
      ],
    },
    {
      blockType: "marquee",
      label: "Areas of investigation",
      items: tl(
        "Trade-based money laundering",
        "Sanctions evasion",
        "Beneficial ownership",
        "Counterfeiting & illicit trade",
        "Crypto & blockchain scams",
        "Terrorism financing",
        "Insurance fraud",
        "Asset tracing & recovery",
        "Corporate misconduct",
      ),
    },
    {
      blockType: "architecture",
      head: {
        kicker: "The RisikoTek investigation ecosystem",
        title: "Technology for the data. Expertise for the judgment.",
        text: "AMALIA analyses the data, Investigation Galaxy makes complex networks navigable, and RisikoTek's investigators bring the judgment that turns findings into evidence. Together they cover a case from the first alert to the final report.",
      },
      productLabel: "AMALIA",
      title: "Investigation intelligence for financial crime professionals.",
      text: "AMALIA is RisikoTek's core SaaS platform, supporting plain-English analytical rules, multi-file analysis, entity resolution, network investigation, sanctions-related review and case collaboration.",
      actions: [btn("Open AMALIA Platform", AMALIA), btn("View all solutions", "/solutions", "secondary")],
      rows: [
        {
          code: "01 · CONNECT",
          title: "Entity & network intelligence",
          text: "Bring records and relationships into context so investigators can examine the network behind an alert or case.",
        },
        {
          code: "02 · INVESTIGATE",
          title: "Trade & sanctions context",
          text: "Review counterparties, routes, relationships and potential exposure within a broader investigative picture.",
        },
        {
          code: "03 · COLLABORATE",
          title: "Case intelligence",
          text: "Organize findings and analytical work so the investigation remains explainable and usable by human teams.",
        },
      ],
    },
    {
      blockType: "split",
      background: "soft",
      image: "amalia-analyst.jpg",
      imagePosition: "left",
      kicker: "AMALIA in practice",
      title: "Built around the investigator's question.",
      text: "AMALIA follows the work investigators actually do: search, connect, test, review, escalate and collaborate. Analysts get answers without waiting on a data-science team.",
      features: [
        it("Ask in plain English", "Make complex analysis accessible to subject-matter experts, not only data specialists."),
        it(
          "Resolve identities and relationships",
          "Connect differently formatted records and expose non-obvious links across the investigation.",
        ),
        it(
          "Keep human judgment in the loop",
          "Use technology to augment investigation and documentation rather than replacing professional review.",
        ),
      ],
    },
    {
      blockType: "galaxyBand",
      kicker: "New capability",
      title: "Investigation Galaxy",
      text: "Investigation Galaxy turns a dense case into a navigable intelligence universe. It combines multi-source data fusion, AI-assisted discovery, natural-language querying, relationship analysis and immersive desktop or VR visual analytics.",
      points: [
        it("Multi-source fusion", "Agency, financial, corporate, open-source and case material."),
        it("AI-assisted discovery", "Research associations and surface previously unrecognized connections."),
        it("Immersive analysis", "Explore complex intelligence networks in desktop or VR environments."),
        it("Case management", "Move from initiation and ingestion to analysis, collaboration and reporting."),
      ],
      actions: [
        btn("Explore Investigation Galaxy", "/investigation-galaxy", "light"),
        btn("Request a capability demonstration", "/contact-us", "ghost-light"),
      ],
      legend: tl("People", "Companies", "Funds", "Trade", "Documents", "Evidence"),
    },
    {
      blockType: "cardGrid",
      style: "audience",
      columns: "4",
      head: {
        kicker: "Who RisikoTek supports",
        title: "Built for teams dealing with complex, cross-border risk.",
        text: "RisikoTek works with financial institutions, regulators, law firms and corporates across Asia, Europe and beyond, with investigators working in more than 20 business languages.",
      },
      cards: [
        {
          label: "01 · FI",
          title: "Financial institutions",
          text: "AML investigations, sanctions-related review, enhanced due diligence, transaction-data analysis and regulatory readiness.",
        },
        {
          label: "02 · GOV",
          title: "Government & law enforcement",
          text: "Complex network investigations, intelligence fusion, illicit-market research and evidence-led case development.",
        },
        {
          label: "03 · CORP",
          title: "Corporates & supply chains",
          text: "Supplier and counterparty investigations, brand protection, trade intelligence and hidden relationship analysis.",
        },
        {
          label: "04 · CF",
          title: "Crypto & fintech",
          text: "Compliance frameworks and complex digital-asset investigations within a broader financial-crime context.",
        },
      ],
    },
    {
      blockType: "stats",
      background: "soft",
      items: [
        { value: "40+ years", text: "Combined team experience across financial crime, compliance and investigations." },
        { value: "INTERPOL", text: "Training delivered to institutions including INTERPOL." },
        { value: "2021 award", text: "Corporate Vision: Best Cloud-Based Financial Threat & Investigation Platform." },
      ],
    },
    {
      blockType: "split",
      image: "altix-boardroom.jpg",
      imagePosition: "right",
      kicker: "Altix & recovery-related support",
      title: "Intelligence can also help a matter become fundable and recoverable.",
      text: "Altix is RisikoTek's legal-finance pathway for suitable disputes and recovery matters. AMALIA supplies the due diligence on claims, parties and counterparties, so a matter arrives at funding conversations with a clear evidence and recovery story.",
      features: [
        it("Case readiness", "Clarify the matter, evidence and recovery story before funding discussions."),
        it("Funding conversations", "Support appropriate matters as they move toward legal-finance discussions."),
        it("Recovery context", "Bring investigative and commercial context into the decision-making process."),
      ],
      actions: [btn("Discuss a matter", "/contact-us", "secondary")],
    },
    {
      blockType: "editorial",
      head: {
        kicker: "Case work & intelligence",
        title: "Published investigations and insight.",
        text: "Selected case work from RisikoTek's investigations team, alongside guides to the methods behind financial crime investigation. Full case summaries are on the Case work page.",
      },
      stories: [
        {
          tag: "Case work",
          title: "Capital-markets typologies",
          text: "Published work on digitized typologies and methods used to move funds through banking systems.",
          href: "/case-work#capital-markets",
        },
        {
          tag: "Investigation",
          title: "Counterfeit medication",
          text: "Published investigative work tracing trade routes, involved parties, online sales points and funds.",
          href: "/case-work#counterfeit-medication",
        },
        {
          tag: "Insights",
          title: "News, research & events",
          text: "Ongoing intelligence, updates and educational content for financial crime professionals.",
          href: "/news-and-events",
        },
      ],
      panel: {
        kicker: "Insights",
        title: "Understand the methods behind financial crime investigation.",
        text: "Plain-language guides to trade-based money laundering, beneficial ownership, entity resolution and sanctions exposure, and how investigators apply them.",
        link: { label: "Read the guides", href: "/news-and-events#insights" },
      },
    },
    {
      blockType: "faq",
      background: "soft",
      head: {
        kicker: "Quick answers",
        title: "RisikoTek, AMALIA and Investigation Galaxy in brief.",
        text: "Short answers to the questions new clients ask most often.",
      },
      items: [
        {
          question: "What is RisikoTek?",
          answer:
            "RisikoTek is a financial crime intelligence company combining investigation software and specialist services for complex financial crime, compliance and intelligence work.",
        },
        {
          question: "What is AMALIA?",
          answer:
            "AMALIA is RisikoTek's investigation intelligence platform, supporting plain-English analytical rules, entity resolution, network analysis, sanctions-related review and case collaboration.",
        },
        {
          question: "What is Investigation Galaxy?",
          answer:
            "Investigation Galaxy is the public-facing name for the RisikoVR Intelligence Platform: an immersive intelligence environment for multi-source data fusion, AI-assisted discovery, natural-language investigation and desktop or VR network exploration.",
        },
      ],
    },
    {
      blockType: "cta",
      title: "Bring the full case into view.",
      text: "Explore AMALIA, Investigation Galaxy or speak with RisikoTek about a complex investigation, compliance requirement or recovery-related matter.",
      actions: [btn("Open AMALIA", AMALIA, "light"), btn("Contact RisikoTek", "/contact-us", "ghost-light")],
    },
  ],
};

const galaxy: SeedPage = {
  title: "Investigation Galaxy",
  slug: "investigation-galaxy",
  meta: {
    title: "Investigation Galaxy | RisikoTek Immersive Intelligence Platform",
    description:
      "Investigation Galaxy is RisikoTek's immersive intelligence environment for multi-source intelligence fusion, AI-assisted discovery, natural-language querying, network exploration and desktop or VR visual analytics.",
  },
  layout: [
    {
      blockType: "galaxyHero",
      kicker: "RisikoVR Intelligence Platform",
      title: "Investigation Galaxy",
      lead: "Connected intelligence. Enhanced understanding. Explore complex cases as navigable networks of people, companies, funding, trade, documents, evidence and relationships.",
      actions: [btn("Request a capability demonstration", "/contact-us", "light"), btn("Open AMALIA", AMALIA, "ghost-light")],
      stageLabel: "Multi-source intelligence · immersive visual analytics",
      counterValue: "∞",
      counterLabel: "Connected investigative context",
    },
    {
      blockType: "callout",
      style: "answer",
      head: {
        kicker: "Overview",
        title: "What is Investigation Galaxy?",
        text: "Investigation Galaxy is the public-facing name for RisikoVR: an AI-enabled intelligence fusion, investigation and immersive visual analytics platform designed for complex, multi-source intelligence analysis.",
      },
      title: "Its purpose is to move investigations from fragmented information to connected understanding.",
      text: "It brings multi-source intelligence, AI-assisted discovery, immersive visual analytics and structured case management together in one environment.",
      video: galaxyVideo,
    },
    {
      blockType: "cardGrid",
      style: "source",
      columns: "5",
      background: "soft",
      head: {
        kicker: "Multi-source intelligence",
        title: "Bring different kinds of evidence into one investigative environment.",
        text: "Investigation Galaxy is designed to combine structured and unstructured sources so investigators can move from records to relationships and from relationships to actionable intelligence.",
      },
      cards: [
        it("Agency data", "Bring authorized agency and mission data into the investigation environment."),
        it("Corporate & financial records", "Connect organizations, people, transactions and financial relationships."),
        it("Open-source intelligence", "Use open-source research alongside structured investigative data."),
        it("Documents & case files", "Integrate case material and evidence into the same connected context."),
        it("Relationship & network data", "Explore how entities, activities and evidence connect across the case."),
      ],
    },
    {
      blockType: "cardGrid",
      style: "workflow",
      columns: "5",
      background: "blue",
      head: {
        kicker: "Case lifecycle",
        title: "Initiate. Ingest. Analyse. Collaborate. Report.",
        text: "A structured, end-to-end environment for intelligence and investigative cases, from the first objective to the final report.",
      },
      cards: [
        it("Initiate", "Create the case, define objectives and establish access and classification requirements."),
        it("Ingest", "Add data, files and entities, then link them to existing information."),
        it("Analyse", "Explore networks, apply AI-assisted research and identify relationships and leads."),
        it("Collaborate", "Work as a team, share findings, manage tasks and maintain an evidence record."),
        it("Report", "Compile findings, generate reports, capture assessments and maintain traceability."),
      ],
    },
    {
      blockType: "cardGrid",
      style: "mission",
      columns: "3",
      head: {
        kicker: "Mission applications",
        title: "Built for relationship-heavy investigations.",
        text: "Investigation Galaxy supports counter-terrorism, organised crime, border and maritime security, critical infrastructure protection and cyber-threat analysis. The same model can be configured for scam and fraud cases.",
      },
      cards: [
        { label: "CT", ...it("Counter-terrorism", "Correlate disparate signals across networks and explore funding, trade and associated entities.") },
        { label: "OC", ...it("Organised crime", "Trace illicit entities, assets and cross-border links through connected intelligence.") },
        { label: "BM", ...it("Border & maritime security", "Analyze corridor and approach movement patterns in wider network context.") },
        { label: "CI", ...it("Critical infrastructure", "Explore emerging energy and transport risks through connected signals and evidence.") },
        { label: "CY", ...it("Cyber-threat analysis", "Fuse network telemetry with wider threat reporting and relationship intelligence.") },
        {
          label: "FR",
          ...it(
            "Scam & fraud networks",
            "Configure the same investigation model around scam actors, accounts, communications and connected evidence.",
          ),
        },
      ],
    },
    {
      blockType: "useCase",
      background: "soft",
      kicker: "Illustrative counter-terrorism use case",
      title: "Follow the money behind a terrorist network.",
      text: "This illustrative example shows how RisikoVR can map entities, funding and trade links. The visual is a representation of the approach, not evidence from a live case.",
      actions: [btn("Request a capability demonstration", "/contact-us")],
      note: "Illustrative network visualization · people · companies · funding · trade · evidence",
    },
    {
      blockType: "roadmap",
      head: {
        kicker: "Deployment & roadmap",
        title: "Sovereign by design. Clear about what comes next.",
        text: "Investigation Galaxy runs inside the customer's sovereign boundary. Additional governance controls are on the product roadmap and are labelled as such.",
      },
      current: {
        tag: "Deployment model",
        title: "Sovereign deployment",
        text: "Deployed on-premises, air-gapped or in a national cloud, within the customer's sovereign boundary.",
      },
      future: {
        tag: "Roadmap",
        title: "Roadmap capabilities",
        items: tl("Role-based access", "Audit trail", "Encryption", "Data-classification controls"),
      },
    },
    {
      blockType: "cta",
      title: "Explore the case as a connected universe.",
      text: "Discuss Investigation Galaxy, a mission-specific deployment or an immersive intelligence demonstration with RisikoTek.",
      actions: [btn("Request a demonstration", "/contact-us", "light"), btn("Open AMALIA", AMALIA, "ghost-light")],
    },
  ],
};

const solutions: SeedPage = {
  title: "Solutions",
  slug: "solutions",
  meta: {
    title: "Solutions | RisikoTek",
    description:
      "AMALIA investigation software, Investigation Galaxy immersive intelligence, expert investigation and due diligence services, training and Altix legal-finance support from RisikoTek.",
  },
  layout: [
    {
      blockType: "pageHero",
      kicker: "Solutions",
      title: "Software and expertise for complex financial crime.",
      lead: "RisikoTek pairs its own investigation technology with practitioner-led services. Use the platforms directly, engage our investigators, or combine both on a single matter.",
      actions: [btn("Open AMALIA", AMALIA, "light"), btn("Talk to an investigator", "/contact-us", "ghost-light")],
    },
    {
      blockType: "anchorNav",
      links: [
        { label: "Platforms", href: "#platforms" },
        { label: "AMALIA modules", href: "#amalia-modules" },
        { label: "Expert services", href: "#services" },
        { label: "Altix", href: "#altix" },
      ],
    },
    {
      blockType: "productRows",
      anchorId: "platforms",
      head: {
        kicker: "Platforms",
        title: "Two ways to see the whole case.",
        text: "AMALIA is the analytical engine for day-to-day investigation and due diligence. Investigation Galaxy turns the most complex, multi-source cases into an explorable intelligence environment.",
      },
      rows: [
        {
          kicker: "AMALIA · Advanced Money Laundering and Investigation Analytics",
          title: "Investigation intelligence, from months to minutes.",
          text: "AMALIA is RisikoTek's core SaaS platform for financial crime investigation and due diligence. It analyses corporate records, trade data, sanctions and alerts, and public and alternative data sources, and produces structured, evidence-ready outputs.\n\nIt detects financial crime patterns, resolves beneficial-ownership networks, flags money-laundering and fraud typologies, and supports litigation, compliance and regulatory filings.",
          actions: [btn("Open AMALIA", AMALIA), btn("See the modules", "#amalia-modules", "secondary")],
        },
        {
          kicker: "Investigation Galaxy · RisikoVR",
          title: "An immersive environment for multi-source intelligence.",
          text: "Investigation Galaxy fuses agency, financial, corporate, open-source and case data, applies AI-assisted discovery and natural-language querying, and lets teams explore the resulting networks on desktop or in VR, deployed inside a sovereign boundary.",
          actions: [btn("Explore Investigation Galaxy", "/investigation-galaxy")],
        },
      ],
    },
    {
      blockType: "cardGrid",
      anchorId: "amalia-modules",
      style: "module",
      columns: "3",
      background: "soft",
      head: {
        kicker: "AMALIA modules",
        title: "A modular toolkit, configured per client.",
        text: "AMALIA's modular architecture allows custom configuration by sector and jurisdiction. Core modules and intelligence tools include:",
      },
      cards: [
        it("Sanctions Checker", "Mass-upload corporate data, including directors and shareholders, and screen it against sanctions lists at high speed, so screening can run monthly instead of twice a year."),
        it("Network Builder", "Aggregate and reconcile data across databases to construct full corporate networks and identify hidden ownership structures."),
        it("Trade Data Analyzer", "Upload and analyse thousands of trade records in one click, detect anomalies and circular trade patterns, and generate automated reports."),
        it("Typologies & Red Flags Library", "A consolidated intelligence base of money-laundering patterns from banks, regulators and global agencies, built into the models that power AMALIA."),
        it("Face Recognition", "Due diligence and screening of suppliers or clients, with face data encrypted in line with data-protection law."),
        it("Sanctioned Face Database", "A proprietary, entity-resolved face-image database of sanctioned individuals, stored securely."),
        it("Scam Web Crawler", "Real-time monitoring that detects counterfeiters across websites before they launch, with continuous scanning and alerting."),
        it("Social Media & Messaging Analysis", "An integrated third-party tool that de-anonymises online entities, identifies admins and clients, geolocates actors and links them to other channels, wallets and IDs."),
        it("Space Detective", "AI object detection on satellite imagery to monitor illicit land activity, industrial output, crop health, flooding and insurance-related claims across wide areas."),
      ],
    },
    {
      blockType: "cardGrid",
      style: "workflow",
      columns: "4",
      background: "blue",
      head: {
        kicker: "Methodology",
        title: "Hybrid AI and rules, with investigators in charge.",
        text: "AMALIA combines expert-designed typologies with AI-driven insight, so results are both scalable and explainable.",
      },
      cards: [
        it("Expert-led typology design", "Fraud patterns, shell schemes and trade anomalies designed by practitioners."),
        it("AI-driven insight", "Models trained on historical case work surface patterns at scale."),
        it("Multilingual analysis", "Coverage including English, Chinese, Russian, Spanish, German, Filipino and Vietnamese."),
        it("Human in the loop", "Investigator oversight for regulatory-grade trust in every output."),
      ],
    },
    {
      blockType: "cardGrid",
      anchorId: "services",
      style: "module",
      columns: "3",
      head: {
        kicker: "Expert services",
        title: "Investigators who know what to look for.",
        text: "Beyond software, RisikoTek's international team runs confidential investigations, screening and due diligence, combining its own tools with access to more than 20 global databases covering trade, real estate, vessels and aircraft.",
      },
      cards: [
        { label: "INVESTIGATIONS", ...it("Complex financial investigations", "Tracing hidden ownership, fund flows and shell structures across jurisdictions, including offshore constructions, nominees and crypto assets.") },
        {
          label: "COUNTERFEITING",
          ...it("Counterfeiter investigations", "Starting from a name, seizure, vessel number or container, RisikoTek identifies the actors behind counterfeiting rings and maps their operations."),
          list: tl(
            "Maps commercial operations, trademarks and distribution",
            "Detects sales tactics such as goods sold in international waters",
            "Links actors to other crimes or enablers",
            "Provides strategies for legal or financial takedown",
          ),
        },
        { label: "DUE DILIGENCE", ...it("Supplier, customer & M&A due diligence", "Banking-grade due diligence on clients, suppliers, partners or M&A targets, cross-referencing public and private data, online footprint, HUMINT and AI models. High-risk profiles are flagged and escalated.") },
        { label: "ASSET TRACING", ...it("Asset tracing & recovery", "Finding hidden assets across jurisdictions, including real estate, vessels, aircraft and digital assets, to support recovery and enforcement.") },
        { label: "REPORTING", ...it("Evidence-ready reporting", "Interim and final reports tailored to the engagement, in all major business languages and bilingual where needed, to support proceedings and evidence preservation.") },
        { label: "TRAINING", ...it("Training & advisory", "AML and KYC investigation training, “follow the money” methodologies, typology development and crypto regulation, delivered to institutions including INTERPOL.") },
      ],
      footnote: {
        title: "Typical matters",
        text: "Complex financial investigations · Anti-counterfeiting & supply-chain abuse · Crypto & blockchain scams · Terrorism financing & high-risk entities · Insurance fraud & corporate misconduct · Asset tracing & recovery · Trade-based money laundering",
      },
    },
    {
      blockType: "productRows",
      anchorId: "altix",
      background: "soft",
      rows: [
        {
          kicker: "Altix · Legal finance",
          title: "Detect, investigate and verify, then fund.",
          text: "Altix is RisikoTek's legal-finance platform for suitable litigation and recovery matters. AMALIA powers it with due diligence on claims, parties and counterparties, risk analysis of cases and ongoing monitoring of funded litigation.\n\nThe result is one pathway from detecting wrongdoing, through investigation and verification, to funding a credible claim.",
          actions: [btn("Discuss a matter", "/contact-us", "secondary"), btn("See case work", "/case-work", "secondary")],
        },
      ],
    },
    {
      blockType: "cta",
      title: "Find the right starting point.",
      text: "Tell us about the investigation, screening programme or recovery matter, and we will recommend the platform, service or combination that fits.",
      actions: [btn("Contact RisikoTek", "/contact-us", "light"), btn("Open AMALIA", AMALIA, "ghost-light")],
    },
  ],
};

const caseWork: SeedPage = {
  title: "Case work",
  slug: "case-work",
  meta: {
    title: "Case work | RisikoTek",
    description:
      "Published RisikoTek case work: capital-markets typologies, counterfeit medication supply chains, government asset tracing and illegal wildlife trade networks.",
  },
  layout: [
    {
      blockType: "pageHero",
      kicker: "Case work",
      title: "Published investigations, from banks to the field.",
      lead: "A selection of RisikoTek's published case work. Client details are withheld; each summary shows the problem, how the investigation was approached and what it made possible.",
    },
    {
      blockType: "caseList",
      showLinks: true,
      cases: [
        {
          caseId: "capital-markets",
          tag: "Financial institution",
          title: "Capital-markets typologies",
          summary: "RisikoTek prepared and digitized typologies that detected seven complex methods used to move illicit funds through international banking systems.",
          client: "Financial institution",
          domain: "AML & capital markets",
          approach: tl(
            "Translated advanced capital-markets laundering methods into automated, testable typologies.",
            "Correlated trade-settlement activity with unusual correspondent-banking flows.",
            "Resolved layered intermediary accounts back to common beneficial ownership.",
          ),
          patterns: tl("Layered trading across connected brokers", "Back-to-back loan and fund transfers", "Offshore shell-company pass-through routing"),
          outcome: "Compliance teams could identify high-risk transaction clusters and document them with the network context needed for defensible reporting.",
        },
        {
          caseId: "counterfeit-medication",
          tag: "Supply chain",
          title: "Counterfeit medication",
          summary: "RisikoTek traced the trade routes, involved parties, online sales points and recipients of funds behind a counterfeit pharmaceutical operation.",
          client: "Brand protection / enforcement",
          domain: "Trade-based money laundering & supply chain",
          approach: tl(
            "Analysed shipping and customs records along the relevant transit routes.",
            "Linked online storefronts and payment descriptors to the entities behind them.",
            "Connected physical consignees to front and holding companies.",
          ),
          patterns: tl("Trade misinvoicing and consignment masking", "Nominee directors in freight-forwarding networks", "Split settlement across payment channels"),
          outcome: "The supply and financial network was mapped from suppliers to payment endpoints, giving the client an evidence base for enforcement action.",
        },
        {
          caseId: "asset-tracing",
          tag: "Government",
          title: "Government asset tracing",
          summary: "RisikoTek supported a state government agency by unravelling illicit methods, international trade trails, source players and the ultimate recipients of diverted assets.",
          client: "State government agency",
          domain: "Asset recovery & anti-corruption",
          approach: tl(
            "Combined procurement records with international corporate registries.",
            "Applied entity resolution to name variants of politically exposed persons.",
            "Traced real estate and high-value asset acquisitions back to beneficial owners.",
          ),
          patterns: tl("Inflated public procurement with kickback loops", "Multi-jurisdiction trust structures", "Pretextual commercial loans"),
          outcome: "Relationship maps and trade trails supported the agency's legal steps toward freezing and recovering assets.",
        },
        {
          caseId: "wildlife-crime",
          tag: "NGO",
          title: "Illegal wildlife trade networks",
          summary: "RisikoTek supported an international conservation NGO by extending its field findings through database research and relationship analysis.",
          client: "International conservation NGO",
          domain: "Environmental crime & AML",
          approach: tl(
            "Cross-referenced shipping declarations with export and concession records.",
            "Identified anomalies in regional financial and mobile-money activity.",
            "Connected logistics operators with the networks financing the trade.",
          ),
          patterns: tl("Illicit goods commingled with legitimate cargo", "Bribes disguised as licensing or consulting fees", "Cash couriers linked to exchange bureaus"),
          outcome: "Field observations became a structured intelligence picture that the NGO could share with enforcement partners.",
        },
      ],
    },
    {
      blockType: "callout",
      background: "soft",
      style: "notice",
      title: "Seen in the media",
      text: "RisikoTek's work appeared in an Australian ABC TV investigation into the fake fashion business, tracing the money trail and the organised criminal networks behind it.",
    },
    {
      blockType: "cta",
      title: "Have a matter that needs this kind of work?",
      text: "Speak with RisikoTek in confidence about an investigation, or report suspected financial crime.",
      actions: [
        btn("Contact RisikoTek", "/contact-us", "light"),
        btn("Report a crime", "/report-crime", "ghost-light"),
        btn("View solutions", "/solutions", "ghost-light"),
      ],
    },
  ],
};

const about: SeedPage = {
  title: "About Us",
  slug: "about-us",
  meta: {
    title: "About Us | RisikoTek",
    description:
      "RisikoTek is a Singapore-based RegTech and FinTech company founded in 2018 to combat financial crime through data intelligence, investigation software and expert services.",
  },
  layout: [
    ...aboutIntro,
    {
      blockType: "stats",
      head: {
        kicker: "Who we are",
        title: "Experts in investigation, anti-financial crime and background intelligence.",
        text: "Founded in 2018, RisikoTek builds technology for real-world financial crime work. Its flagship platform AMALIA streamlines investigations into fraud, money laundering, sanctions evasion and illicit trade. Paired with complementary tools and deep investigative services, RisikoTek serves financial institutions, law firms, regulators and corporates across Asia, Europe and beyond.",
      },
      items: [
        { value: "2018", text: "Founded in Singapore to combat financial crime through data intelligence." },
        { value: "50+", text: "Blue-chip clients worked with worldwide." },
        { value: "30+ people", text: "An international team of more than 15 nationalities." },
        { value: "20+ languages", text: "Analysis across major business languages, dialects and scripts." },
      ],
    },
    {
      blockType: "people",
      background: "soft",
      head: {
        kicker: "Leadership",
        title: "Led by practitioners.",
        text: "RisikoTek is led by people who have spent their careers inside financial services and investigations, bringing more than 25 years of experience in global financial investigation.",
      },
      people: [
        {
          role: "Managing Director & Partner, Europe",
          name: "Prof. Dr. Jochen Vogel",
          bio: "Leads RisikoTek's European team alongside Elke Biechele.",
        },
      ],
    },
    {
      blockType: "cardGrid",
      style: "module",
      columns: "3",
      head: {
        kicker: "What sets us apart",
        title: "A defensible combination of data, tools and people.",
        text: "RisikoTek's edge comes from owning the full investigative workflow: data access, analytical software, typology know-how and experienced investigators.",
      },
      cards: [
        { label: "DATA", ...it("Global data access", "Access to more than 20 global, paywalled databases with over five billion records, including trade data, real estate, vessels and aircraft.") },
        { label: "METHOD", ...it("Hybrid AI and human intelligence", "Proprietary software and red-flag libraries combined with investigator judgment and human-in-the-loop review.") },
        { label: "LANGUAGE", ...it("Multilingual, multicultural teams", "Coverage including English, Chinese, Russian, Spanish, German, Indian languages, Filipino and Vietnamese.") },
        { label: "STACK", ...it("A full investigative toolkit", "From satellite imagery to social-media de-anonymisation, crypto tracing and trade-data analytics.") },
        { label: "REGULATION", ...it("Regulatory and forensic depth", "Global banking and compliance regulation, AML and fraud typology development, and crypto and blockchain regulation.") },
        { label: "PARTNERS", ...it("On-the-ground reach", "Strategic partnerships with investigative teams on the ground, extending desk research into the field.") },
      ],
    },
    {
      blockType: "callout",
      background: "blue",
      style: "answer",
      head: {
        kicker: "Why it matters",
        title: "A force multiplier for justice and compliance.",
        text: "Compliance costs keep rising while efficiency stays low, and high-value litigation and enforcement need a credible, data-driven backbone. RisikoTek helps teams across risk, law and finance make faster, more confident decisions.",
      },
      actions: [btn("Explore our solutions", "/solutions", "light"), btn("See recognition", "/news-and-events#recognition", "ghost-light")],
    },
    {
      blockType: "cta",
      title: "Meet the people behind the intelligence.",
      text: "Talk to RisikoTek about AMALIA, Investigation Galaxy, complex investigations, compliance requirements or training.",
      actions: [btn("Contact RisikoTek", "/contact-us", "light"), btn("Open AMALIA", AMALIA, "ghost-light")],
    },
  ],
};

const news: SeedPage = {
  title: "News and Events",
  slug: "news-and-events",
  meta: {
    title: "News and Events | RisikoTek",
    description:
      "RisikoTek recognition, media coverage, training and plain-language guides to trade-based money laundering, beneficial ownership, entity resolution and sanctions exposure.",
  },
  layout: [
    {
      blockType: "pageHero",
      kicker: "News and Events",
      title: "Recognition, media and insight.",
      lead: "Highlights of RisikoTek's recognition and media coverage, training for professionals, and plain-language guides to the methods behind financial crime investigation.",
    },
    {
      blockType: "anchorNav",
      links: [
        { label: "Recognition", href: "#recognition" },
        { label: "Media", href: "#media" },
        { label: "Training & events", href: "#training" },
        { label: "Insights", href: "#insights" },
      ],
    },
    {
      blockType: "timeline",
      anchorId: "recognition",
      head: { kicker: "Recognition", title: "Awards and rankings.", text: "Independent recognition for RisikoTek's platform and leadership." },
      items: [
        { when: "2021", title: "Best Cloud-Based Financial Threat & Investigation Platform", text: "Corporate Vision" },
        { when: "2020", title: "Top 10 Startups in Singapore", text: "Startup City" },
        { when: "Award", title: "Leading Lights and Women of the Future Kindness Award", text: "Financial Times" },
        { when: "Ranking", title: "Top Leading Singapore Risk Management Startup", text: "Industry ranking" },
        { when: "Ranking", title: "Top 50 Fast Growing Startups", text: "Industry ranking" },
      ],
    },
    {
      blockType: "guides",
      anchorId: "media",
      background: "soft",
      head: { kicker: "Media", title: "RisikoTek on screen." },
      items: [
        {
          tag: "Australian ABC TV",
          title: "Inside the fake fashion business",
          text: "An ABC TV investigation into counterfeit fashion featured RisikoTek's work tracing the money trail, revealing the organised criminal networks involved and showing how leading authenticators spot fakes.",
        },
      ],
    },
    {
      blockType: "callout",
      anchorId: "training",
      style: "answer",
      head: {
        kicker: "Training & events",
        title: "Training for financial crime professionals.",
        text: "RisikoTek designs and delivers courses on AML and KYC investigation, “follow the money” methodologies, typology development and crypto regulation, and has trained institutions including INTERPOL.",
      },
      actions: [btn("Ask about training or a briefing", "/contact-us")],
    },
    {
      blockType: "guides",
      anchorId: "insights",
      background: "soft",
      head: {
        kicker: "Insights",
        title: "Guides to the methods behind the work.",
        text: "Short explanations of concepts that come up in almost every financial crime investigation.",
      },
      items: [
        {
          guideId: "tbml",
          tag: "Trade",
          title: "What is trade-based money laundering?",
          text: 'Trade-based money laundering (TBML) disguises the movement of illicit value through trade transactions. Common techniques include over- and under-invoicing, multiple invoicing of the same shipment, misdescribing goods, and "phantom" shipments where goods never move.\n\nBecause the evidence is spread across invoices, shipping records, payments and company registries, TBML is rarely visible in any single data set. Investigators look for prices that do not fit the market, routes that make no commercial sense and counterparties that share owners or addresses.',
        },
        {
          guideId: "beneficial-ownership",
          tag: "Ownership",
          title: "Why beneficial ownership matters",
          text: "The beneficial owner is the natural person who ultimately owns or controls a company, even when the legal shareholders are other companies, trusts or nominees. Layered offshore structures and nominee directors are often used to hide that person.\n\nResolving beneficial ownership means following each layer of ownership across jurisdictions until it reaches a person, and checking whether control is exercised through other means such as shared directors, powers of attorney or financing.",
        },
        {
          guideId: "entity-resolution",
          tag: "Data",
          title: "Entity resolution in investigations",
          text: "The same person or company often appears in different records under different spellings, transliterations, addresses or identifiers. Entity resolution decides which records refer to the same real-world entity.\n\nDone well, it turns disconnected rows of data into a network, and exposes links that name matching alone would miss. Done badly, it creates false links or hides true ones, which is why investigator review stays in the loop.",
        },
        {
          guideId: "sanctions-exposure",
          tag: "Sanctions",
          title: "Sanctions exposure beyond the list",
          text: "A counterparty can carry sanctions risk without appearing on a list. Under ownership-based rules, such as the US 50% rule, entities owned in aggregate 50% or more by blocked persons are themselves treated as blocked.\n\nScreening therefore has to look at the ownership network around each counterparty, not just at its name, and has to be repeated as ownership changes. Frequent, automated network screening makes that practical.",
        },
      ],
    },
    {
      blockType: "cta",
      title: "Put these methods to work.",
      text: "See how AMALIA and RisikoTek's investigators apply them to real cases.",
      actions: [btn("View solutions", "/solutions", "light"), btn("Contact RisikoTek", "/contact-us", "ghost-light")],
    },
  ],
};

const contact: SeedPage = {
  title: "Contact us",
  slug: "contact-us",
  meta: {
    title: "Contact us | RisikoTek",
    description: "Contact RisikoTek about AMALIA, Investigation Galaxy, investigations, due diligence, training or a recovery-related matter.",
  },
  layout: [
    {
      blockType: "pageHero",
      kicker: "Contact us",
      title: "Talk to RisikoTek.",
      lead: "Ask for a demonstration, discuss an investigation in confidence, or explore training and partnerships. A member of the team will reply.",
    },
    {
      blockType: "contactForm",
      detailsKicker: "Direct contact",
      detailsTitle: "Reach the team.",
      details: [
        { label: "Email", value: "info@risikotek.com", href: "mailto:info@risikotek.com" },
        { label: "Phone", value: "+65 9734 9222", href: "tel:+6597349222" },
        { label: "Headquarters", value: "RisikoTek Pte. Ltd., Singapore" },
        { label: "AMALIA platform", value: "risiko.ai", href: AMALIA },
      ],
      notice: {
        title: "Reporting suspected wrongdoing?",
        text: "Use the Report a Crime page instead, so your report reaches the right people.",
      },
      formKicker: "Send a message",
      formTitle: "Tell us about your request.",
      subject: "Website enquiry",
      submitLabel: "Prepare email",
      formFields: [
        { key: "name", label: "Full name", kind: "text", isRequired: true },
        { key: "organisation", label: "Organisation", kind: "text" },
        { key: "email", label: "Work email", kind: "email", isRequired: true },
        { key: "phone", label: "Phone", kind: "tel" },
        {
          key: "topic",
          label: "What can we help with?",
          kind: "select",
          isRequired: true,
          full: true,
          options: tl(
            "AMALIA demonstration",
            "Investigation Galaxy capability demonstration",
            "Investigation or due diligence",
            "Asset tracing or recovery / Altix",
            "Training or briefing",
            "Partnership",
            "Other",
          ),
        },
        { key: "message", label: "Message", kind: "textarea", isRequired: true },
      ],
      note: "This form opens your email app with the message addressed to info@risikotek.com. Nothing is sent until you press send there.",
    },
  ],
};

const report: SeedPage = {
  title: "Report a Crime",
  slug: "report-crime",
  meta: {
    title: "Report a Crime | RisikoTek",
    description: "Report suspected financial crime, counterfeiting, scams or illicit trade to RisikoTek's investigations team.",
  },
  layout: [
    {
      blockType: "pageHero",
      kicker: "Report a Crime",
      title: "Seen something that doesn't add up?",
      lead: "Tell RisikoTek about suspected fraud, scams, money laundering, counterfeiting or illicit trade. Every report is read by our investigations team.",
    },
    {
      blockType: "callout",
      style: "notice",
      title: "In danger or need urgent help?",
      text: "Contact your local police or emergency services first. RisikoTek is a private investigations and technology company, not a law enforcement agency. If you have lost money, also report it to your bank and to the police.",
    },
    {
      blockType: "cardGrid",
      style: "module",
      columns: "3",
      head: { kicker: "How it works", title: "Three steps to a useful report." },
      cards: [
        { label: "01", ...it("Describe what you know", "Names, companies, websites, wallet addresses, dates, amounts and where it happened.") },
        { label: "02", ...it("Keep your evidence", "Save messages, receipts, screenshots and transaction records. Do not alter them.") },
        { label: "03", ...it("Send it to our team", "RisikoTek's investigators review reports and may contact you if you leave details.") },
      ],
    },
    {
      blockType: "contactForm",
      background: "soft",
      detailsKicker: "Your report",
      detailsTitle: "Tell us what happened.",
      detailsText: "You can leave your name and contact details blank. Note that a report sent by email shows your email address to RisikoTek.",
      details: [
        { label: "Email", value: "info@risikotek.com", href: "mailto:info@risikotek.com" },
        { label: "Phone", value: "+65 9734 9222", href: "tel:+6597349222" },
      ],
      subject: "Crime report via website",
      submitLabel: "Prepare report email",
      formFields: [
        {
          key: "category",
          label: "Type of activity",
          kind: "select",
          isRequired: true,
          full: true,
          options: tl(
            "Fraud or scam",
            "Crypto or blockchain scam",
            "Money laundering",
            "Counterfeit goods or illicit trade",
            "Sanctions evasion",
            "Insurance fraud or corporate misconduct",
            "Other",
          ),
        },
        { key: "where", label: "Country or region involved", kind: "text" },
        { key: "when", label: "When did it happen?", kind: "text" },
        { key: "parties", label: "People, companies, websites or wallets involved", kind: "textarea" },
        { key: "details", label: "What happened?", kind: "textarea", isRequired: true },
        { key: "name", label: "Your name (optional)", kind: "text" },
        { key: "contact", label: "How can we reach you? (optional)", kind: "text" },
      ],
      note: "This form opens your email app with the report addressed to info@risikotek.com. Nothing is sent until you press send there.",
    },
  ],
};

export const pages: SeedPage[] = [home, solutions, caseWork, about, news, contact, report, galaxy];
