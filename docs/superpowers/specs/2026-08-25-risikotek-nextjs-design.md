# RisikoTek Enterprise Next.js Frontend Website Design Specification

**Date**: 2026-08-25  
**Topic**: RisikoTek Frontend Next.js Landing Page  
**Status**: Approved by User  

---

## 1. Executive Summary

This document specifies the technical design, component architecture, design system, and interactive behaviors for building the **RisikoTek Frontend** in **Next.js (App Router)**. The application is faithfully based on the authentic content, typography, and section flow from the official `risikotek-complete-html-website/index.html` prototype, enhanced into a modern, production-grade, interactive enterprise B2B FinTech & AML intelligence web platform.

---

## 2. Technical Stack & Architecture

- **Framework**: Next.js 14/15 with React Server Components (RSC) and Client Components (`"use client"`) for interactive widgets.
- **Language**: TypeScript with strict type checking.
- **Styling**: Tailwind CSS configured with RisikoTek's curated color system (`--ink: #071421`, `--navy: #0b2033`, `--navy-2: #102b42`, `--panel: #123149`, `--cyan: #66e3dc`, `--orange: #ff6b35`, `--paper: #f5f7f8`).
- **Icons**: `lucide-react` for clean, professional enterprise iconography.
- **Animations**: `framer-motion` for smooth micro-animations, fade-in reveals, domain transitions, and modal animations.
- **Data Architecture**: Structured, typed data files in `src/data/` (or `data/`) separating copy and static data from presentation logic.
- **SEO & Metadata**: Complete Next.js `Metadata` export with OpenGraph, Twitter cards, and JSON-LD structured schemas for `Organization`, `SoftwareApplication`, and `WebPage`.

---

## 3. Directory Structure

```
risikotek/
├── app/
│   ├── layout.tsx                    # Root layout with fonts, meta, schema & providers
│   ├── page.tsx                      # Main landing page orchestrating all 13 sections
│   ├── globals.css                   # Tailwind base, components, utilities, custom tokens
│   └── favicon.ico                   # Custom SVG/PNG favicon
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx                # Sticky top bar with Mega Menu & CTA trigger
│   │   ├── MegaMenu.tsx              # Interactive mega menu dropdowns for 5 categories
│   │   ├── MobileNav.tsx             # Responsive slide-out drawer navigation
│   │   └── Footer.tsx                # Enterprise footer with directory links & disclosures
│   ├── hero/
│   │   ├── HeroSection.tsx           # Hero headlines, CTAs, proof badges
│   │   └── AmaliaStageGraph.tsx      # Interactive SVG/Canvas Entity & TBML Network Graph
│   ├── trust/
│   │   └── TrustStrip.tsx            # 4 Key metrics/trust signals bar
│   ├── overview/
│   │   └── WhatIsRisikotek.tsx       # Dual positioning (Software + Expert Services)
│   ├── problem/
│   │   └── ProblemSection.tsx        # 3 Core investigative challenges
│   ├── platform/
│   │   └── AmaliaOverview.tsx        # 6 core platform capabilities of AMALIA
│   ├── domains/
│   │   └── IntelligenceDomains.tsx   # Interactive tabs for Network, Trade, Sanctions, Entity
│   ├── spotlight/
│   │   └── TbmlSpotlight.tsx         # TBML & Trade patterns differentiator section
│   ├── industries/
│   │   └── IndustriesSection.tsx     # 4 Target market audience cards
│   ├── services/
│   │   └── ExpertServices.tsx        # Human practitioner services & separation callout
│   ├── case-studies/
│   │   ├── CaseStudiesSection.tsx   # 4 Published case studies grid
│   │   └── CaseStudyDrawer.tsx       # Interactive drawer for deep-dive case inspection
│   ├── intelligence-library/
│   │   └── LibrarySection.tsx        # AEO/GEO Answer engine articles
│   ├── recognition/
│   │   └── AwardSection.tsx          # Corporate Vision 2021 award highlight
│   ├── cta/
│   │   └── CtaBand.tsx               # Final high-converting CTA band
│   ├── modals/
│   │   └── DemoRequestModal.tsx      # Multi-step consultation request modal
│   └── ui/                           # Reusable badges, buttons, cards, tabs, tooltips
├── data/
│   ├── navigation.ts                 # Mega menu & footer link definitions
│   ├── case-studies.ts               # Case study metadata, challenges, methods, outcomes
│   ├── intelligence-domains.ts       # 4 domains data, features, metrics simulation
│   ├── problems.ts                   # 3 investigative challenge definitions
│   └── platform-features.ts          # AMALIA 6 core feature specs
└── docs/
    └── superpowers/
        └── specs/
            └── 2026-08-25-risikotek-nextjs-design.md
```

---

## 4. Detailed Specification of All 13 Sections

### 4.1 Header & Mega Menu (`Navbar.tsx`)
- **Logo**: Crisp RisikoTek geometric brandmark with bold uppercase typography.
- **Navigation Groups**:
  1. *Platform*: AMALIA Platform, Network Intelligence, Trade Intelligence, Sanctions Intelligence, Entity Intelligence.
  2. *Solutions*: AML Investigations, Trade-Based Money Laundering (TBML), Sanctions Screening, Enhanced Due Diligence (EDD).
  3. *Industries*: Financial Institutions, Government & Law Enforcement, Corporates & Supply Chains, Crypto & Fintech.
  4. *Intelligence*: Intelligence Library, Case Studies, Source Ledger, LLM Summary (`llms.txt`).
  5. *Company*: About Us, Contact, Report a Crime, Public Ledger.
- **Action Buttons**:
  - `Request a conversation` (primary button that opens the `DemoRequestModal`).
  - Mobile hamburger toggle for responsive navigation drawer.

### 4.2 Hero Section & AMALIA Live Stage (`HeroSection.tsx` & `AmaliaStageGraph.tsx`)
- **Copy**:
  - Eyebrow: `Financial crime detection · software + expertise`
  - Headline: `Financial intelligence infrastructure for complex investigations.`
  - Lead: `RisikoTek is a financial crime detection software and services company. Its AMALIA platform helps investigators analyze data in plain English, connect entities and networks, examine sanctions links, apply typology-led rules and collaborate on cases.`
  - CTAs: `See AMALIA in action` (smooth scrolls to AMALIA section) and `Talk to an expert` (opens Consultation Modal).
  - Micro-proof items: *40+ years combined experience*, *Training delivered to institutions including INTERPOL*, *2021 Corporate Vision award*.
- **Interactive AMALIA Stage**:
  - An interactive SVG/Canvas graph visualization representing complex cross-border financial networks.
  - Interactive nodes: Multi-jurisdictional shell company, PEP Director, Dual-use trade shipment, Offshore intermediary, Sanctioned entity alert.
  - Hover/Click triggers an Entity Inspection Tooltip displaying Risk Score, Jurisdiction, Typology Flags, and Transaction Trails.
  - Live animated signal pulses flowing along connection lines.

### 4.3 Trust Strip (`TrustStrip.tsx`)
- 4 grid columns highlighting verified core strengths:
  1. `40+ Years Experience`: Practical investigative expertise across law enforcement, banking & analytics.
  2. `Multi-Jurisdictional Trade & Sanctions`: Deep coverage of customs, corporate registries, and watchlists.
  3. `Plain-English Natural Querying`: Search complex databases without requiring SQL knowledge.
  4. `Typology-Led Detection Engines`: Pre-built rules detecting complex laundering mechanisms.

### 4.4 What is RisikoTek? (`WhatIsRisikotek.tsx`)
- **Context**: Clarifies RisikoTek's unique dual model.
- Two distinct cards:
  - **Enterprise Platform (AMALIA)**: Software for automated entity resolution, network graphs, and case collaboration.
  - **Practitioner Advisory & Investigations**: Human intelligence for high-stakes due diligence, policy reviews, and complex forensic cases.

### 4.5 The Investigative Challenge (`ProblemSection.tsx`)
- Headline: `Financial crime hides in fragmented data and non-obvious relationships.`
- 3 problem cards with high-contrast visual cues:
  1. **Data is fragmented**: Critical signals scattered across internal core banking, external registries, shipping manifests, and sanction lists.
  2. **Relationships are hidden**: Illicit actors use multi-tiered corporate layers, nominee directors, and circular trade routes.
  3. **Expertise is difficult to scale**: High-value investigators spend 80% of time manually compiling spreadsheets instead of making decisions.

### 4.6 Meet AMALIA Platform (`AmaliaOverview.tsx`)
- Headline: `Meet AMALIA: investigation intelligence for financial crime professionals.`
- 6 key capabilities with interactive feature cards:
  1. *Plain-English Data Analysis* (Natural language query conversion).
  2. *Entity Resolution* (Disambiguation across messy multi-source names).
  3. *Network Intelligence* (Interactive multi-hop relationship visualization).
  4. *Sanctions Link Detection* (Tracing indirect ownership & PEP connections).
  5. *Typology Rule Execution* (Automated red-flag detection).
  6. *Case Collaboration* (Audit-ready investigation dossiers and notes).

### 4.7 Intelligence Architecture: 4 Connected Domains (`IntelligenceDomains.tsx`)
- Interactive tab switcher allowing users to explore:
  1. **Network Intelligence**: Multi-level corporate ownership, family ties, proxy directors.
  2. **Trade Intelligence**: Shipping bills of lading, pricing anomalies, dual-use goods, vessel tracking.
  3. **Sanctions Intelligence**: Direct & indirect SDN listings, evasion corridors, Russian/OFAC nexus checks.
  4. **Entity Intelligence**: Phonetic/fuzzy matching, transliteration, cross-border alias consolidation.
- Each tab features an interactive interactive metrics simulator and illustrative graph state.

### 4.8 TBML Spotlight (`TbmlSpotlight.tsx`)
- Headline: `Connect trade patterns to the people and companies behind them.`
- Visual comparison component comparing traditional siloed transaction monitoring with RisikoTek's multidimensional trade graph correlation.

### 4.9 Target Industries (`IndustriesSection.tsx`)
- 4 tailored sector cards:
  1. **Financial Institutions**: Tier-1/2 banks, private wealth, payment processors.
  2. **Government & Law Enforcement**: FIUs, customs authorities, anticorruption agencies, police forces.
  3. **Corporates & Supply Chains**: Global traders, procurement teams, compliance officers.
  4. **Crypto & Fintech**: VASPs, digital asset exchanges, cross-border payment rails.

### 4.10 Expert Services (`ExpertServices.tsx`)
- Headline: `When software is not the whole answer, practitioners step in.`
- 3-stage practitioner pathway:
  - *Investigate*: Forensic research, asset tracing, illicit market mapping.
  - *Strengthen Controls*: Governance audits, risk assessments, model validation.
  - *Build Capability*: Bespoke training programs (e.g. INTERPOL AML modules).
- Prominent callout card: **Platform ≠ Service Menu** (Explaining why software and advisory are distinct yet complementary).

### 4.11 Published Case Studies (`CaseStudiesSection.tsx` & `CaseStudyDrawer.tsx`)
- 4 verified case studies:
  1. **Capital-Markets Typologies**: Digitized typologies detecting 7 banking funnel methods.
  2. **Counterfeit Medication**: Tracing international distribution routes and shadow payment gateways.
  3. **Government Kleptocracy**: Supporting state recovery of misappropriated sovereign funds.
  4. **Wildlife Crime (IWT)**: Assisting conservation NGOs in dismantling illicit supply chains.
- Clicking any card opens a dedicated **CaseStudyDrawer** with tabs for *Background*, *Investigation Method*, *Detection Mechanism*, and *Impact*.

### 4.12 Intelligence Library (`LibrarySection.tsx`)
- Answer-engine optimized (AEO/GEO) educational modules:
  - *What is Trade-Based Money Laundering (TBML)?*
  - *What is Entity Resolution in Financial Intelligence?*
  - Direct citations to FATF recommendations and regulatory standards.

### 4.13 Recognition & Award (`AwardSection.tsx`)
- Corporate Vision 2021 Excellence Award: `Best Cloud-Based Financial Threat & Investigation Platform`.

### 4.14 CTA Band & Footer (`CtaBand.tsx` & `Footer.tsx`)
- CTA: `Bring context to your next investigation.` with direct consultation button.
- Comprehensive footer with categorised sitemap, copyright notices, prototype disclaimers, and back-to-top shortcut.

### 4.15 Modals (`DemoRequestModal.tsx`)
- Interactive dialog with step-by-step inquiry fields (Name, Organization, Role, Investigation Interests, Message) and submission feedback.

---

## 5. Non-Functional Requirements & Polish

- **Performance**: First Contentful Paint (FCP) < 1.0s, perfect responsiveness on mobile, tablet, and ultra-wide desktops.
- **Accessibility (a11y)**: Proper ARIA roles, semantic headings (`h1` -> `h2` -> `h3`), keyboard accessible modals and menus, color contrast compliant with WCAG AA.
- **Visual Excellence**: Dark theme aesthetic with subtle gradients, frosted glass backdrop filters (`backdrop-blur-md`), and micro-interactions.

---

## 6. Verification & Validation Plan

1. Run Next.js local development server (`npm run dev`) and test all interactive components.
2. Verify responsive layout on Mobile (375px), Tablet (768px), Laptop (1280px), and Desktop (1920px).
3. Test all 4 interactive components:
   - AMALIA stage graph node clicking and risk tooltips.
   - 4 Intelligence Domain tab switching.
   - Case study drawer opening and tab navigation.
   - Request consultation modal form flow.
4. Run production build (`npm run build`) to ensure zero TypeScript errors or bundle issues.
