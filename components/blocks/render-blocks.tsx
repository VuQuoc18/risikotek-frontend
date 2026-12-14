import type { ComponentType } from "react";
import * as H from "./heroes";
import * as L from "./lists";
import * as S from "./sections";
import type { LayoutBlock } from "./shared";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const registry: Record<LayoutBlock["blockType"], ComponentType<any>> = {
  homeHero: H.HomeHeroBlock,
  galaxyHero: H.GalaxyHeroBlock,
  pageHero: H.PageHeroBlock,
  ribbon: H.RibbonBlock,
  marquee: H.MarqueeBlock,
  anchorNav: H.AnchorNavBlock,
  cta: H.CtaBlock,
  architecture: S.ArchitectureBlock,
  split: S.SplitBlock,
  galaxyBand: S.GalaxyBandBlock,
  cardGrid: S.CardGridBlock,
  stats: S.StatsBlock,
  editorial: S.EditorialBlock,
  faq: S.FaqBlock,
  callout: S.CalloutBlock,
  useCase: S.UseCaseBlock,
  roadmap: S.RoadmapBlock,
  productRows: S.ProductRowsBlock,
  caseList: L.CaseListBlock,
  timeline: L.TimelineBlock,
  people: L.PeopleBlock,
  leaderFeature: L.LeaderFeatureBlock,
  guides: L.GuidesBlock,
  contactForm: L.ContactFormBlock,
};

export function RenderBlocks({ blocks, contactEmail }: { blocks?: LayoutBlock[] | null; contactEmail: string }) {
  return (
    <>
      {blocks?.map((block, i) => {
        const Block = registry[block.blockType];
        if (!Block) return null;
        return <Block key={block.id ?? i} {...block} to={contactEmail} />;
      })}
    </>
  );
}
