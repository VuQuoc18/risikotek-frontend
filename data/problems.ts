export interface ProblemItem {
  id: string;
  number: string;
  title: string;
  description: string;
  impact: string;
  solutionPoint: string;
  iconName: string;
}

export const problemsData: ProblemItem[] = [
  {
    id: "data-fragmentation",
    number: "01",
    title: "Data is fragmented across siloes",
    description: "Critical investigation signals are scattered across internal core banking ledgers, external corporate registries, shipping manifests, and disparate sanction databases.",
    impact: "Investigators waste up to 70% of their time manually pulling records instead of analyzing threats.",
    solutionPoint: "AMALIA ingests and harmonizes multi-source data into a single queryable intelligence environment.",
    iconName: "Layers",
  },
  {
    id: "hidden-relationships",
    number: "02",
    title: "Relationships are deliberately obscured",
    description: "Illicit actors camouflage beneficial ownership through multi-layered shell companies, nominee directors, offshore trusts, and complex trade intermediaries.",
    impact: "Standard tabular screening tools miss indirect links and non-obvious multi-hop correlations.",
    solutionPoint: "High-performance graph intelligence computes multi-degree connection paths instantly.",
    iconName: "GitMerge",
  },
  {
    id: "scaling-expertise",
    number: "03",
    title: "Expertise is difficult to scale",
    description: "High-complexity AML, TBML, and sanctions investigations require deep forensic tradecraft that cannot be solved by generic AI text summaries or rigid keyword filters alone.",
    impact: "Backlogs mount while junior analysts struggle with false positives and convoluted typologies.",
    solutionPoint: "Digitized investigative playbooks and plain-English querying empower analysts at all skill levels.",
    iconName: "TrendingUp",
  },
];
