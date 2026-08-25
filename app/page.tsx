"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { TrustStrip } from "@/components/trust/TrustStrip";
import { WhatIsRisikotek } from "@/components/overview/WhatIsRisikotek";
import { ProblemSection } from "@/components/problem/ProblemSection";
import { AmaliaOverview } from "@/components/platform/AmaliaOverview";
import { IntelligenceDomains } from "@/components/domains/IntelligenceDomains";
import { TbmlSpotlight } from "@/components/spotlight/TbmlSpotlight";
import { IndustriesSection } from "@/components/industries/IndustriesSection";
import { ExpertServices } from "@/components/services/ExpertServices";
import { CaseStudiesSection } from "@/components/case-studies/CaseStudiesSection";
import { CaseStudyDrawer } from "@/components/case-studies/CaseStudyDrawer";
import { LibrarySection } from "@/components/intelligence-library/LibrarySection";
import { AwardSection } from "@/components/recognition/AwardSection";
import { CtaBand } from "@/components/cta/CtaBand";
import { Footer } from "@/components/layout/Footer";
import { DemoRequestModal } from "@/components/modals/DemoRequestModal";
import { CaseStudy } from "@/data/case-studies";

export default function HomePage() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const [isCaseDrawerOpen, setIsCaseDrawerOpen] = useState(false);

  const handleOpenCaseStudy = (caseStudy: CaseStudy) => {
    setSelectedCaseStudy(caseStudy);
    setIsCaseDrawerOpen(true);
  };

  const handleCloseCaseDrawer = () => {
    setIsCaseDrawerOpen(false);
    setSelectedCaseStudy(null);
  };

  return (
    <div className="min-h-screen bg-ink text-gray-200 selection:bg-orange selection:text-ink relative">
      {/* 1. Header & Mega Navigation */}
      <Navbar onOpenDemoModal={() => setIsDemoModalOpen(true)} />

      <main>
        {/* 2. Hero Section with Interactive AMALIA Graph */}
        <HeroSection onOpenDemoModal={() => setIsDemoModalOpen(true)} />

        {/* 3. Trust Strip Metrics */}
        <TrustStrip />

        {/* 4. What is RisikoTek (Software vs Expert Services) */}
        <WhatIsRisikotek onOpenDemoModal={() => setIsDemoModalOpen(true)} />

        {/* 5. The Investigative Challenge (3 Core Problems) */}
        <ProblemSection />

        {/* 6. AMALIA Platform Overview (6 Core Features) */}
        <AmaliaOverview onOpenDemoModal={() => setIsDemoModalOpen(true)} />

        {/* 7. 4 Connected Intelligence Domains (Interactive Tabs) */}
        <IntelligenceDomains onOpenDemoModal={() => setIsDemoModalOpen(true)} />

        {/* 8. TBML & Maritime Cargo Spotlight (Differentiator) */}
        <TbmlSpotlight onOpenDemoModal={() => setIsDemoModalOpen(true)} />

        {/* 9. Target Industries & Sectors */}
        <IndustriesSection onOpenDemoModal={() => setIsDemoModalOpen(true)} />

        {/* 10. Practitioner Expert Services */}
        <ExpertServices onOpenDemoModal={() => setIsDemoModalOpen(true)} />

        {/* 11. Published Case Studies */}
        <CaseStudiesSection onSelectCase={handleOpenCaseStudy} />

        {/* 12. Answer-Engine Intelligence Library (AEO/GEO) */}
        <LibrarySection />

        {/* 13. Recognition & Awards */}
        <AwardSection />

        {/* 14. Final Call-to-Action Band */}
        <CtaBand onOpenDemoModal={() => setIsDemoModalOpen(true)} />
      </main>

      {/* 15. Global Enterprise Footer */}
      <Footer onOpenDemoModal={() => setIsDemoModalOpen(true)} />

      {/* Interactive Case Study Drawer */}
      <CaseStudyDrawer
        caseStudy={selectedCaseStudy}
        isOpen={isCaseDrawerOpen}
        onClose={handleCloseCaseDrawer}
        onOpenDemoModal={() => {
          setIsCaseDrawerOpen(false);
          setIsDemoModalOpen(true);
        }}
      />

      {/* Interactive Demo & Consultation Modal */}
      <DemoRequestModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />
    </div>
  );
}
