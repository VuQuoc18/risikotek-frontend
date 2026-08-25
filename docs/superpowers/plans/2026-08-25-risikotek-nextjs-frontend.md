# RisikoTek Next.js Enterprise Frontend Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a production-grade, highly responsive, interactive Next.js 14/15 enterprise frontend for RisikoTek with all 13 core sections from `index.html`, featuring an interactive AMALIA Entity & TBML Network Graph, 4 Intelligence Domains Explorer, Case Study Deep-Dive Drawer, and Consultation Request Modal.

**Architecture:** Next.js App Router with React Server Components for optimal performance and Client Components for rich interactive widgets (interactive canvas/SVG graph, domain simulator tabs, drawer and modal). Styling uses Tailwind CSS with customized design tokens matching RisikoTek's enterprise palette (`ink`, `navy`, `cyan`, `orange`, `paper`).

**Architecture Diagram:**

```mermaid
graph TD
    subgraph "Next.js App Layer (app/)"
        Layout[Root Layout: SEO Metadata, JSON-LD, Fonts]
        Page[page.tsx: Orchestrates 13 Sections]
    end

    subgraph "Components Layer (components/)"
        Nav[Navbar & MegaMenu & MobileNav]
        Hero[HeroSection & AmaliaStageGraph]
        Trust[TrustStrip]
        Overview[WhatIsRisikotek]
        Problem[ProblemSection]
        Platform[AmaliaOverview]
        Domains[IntelligenceDomains Tabs]
        Spotlight[TbmlSpotlight]
        Industries[IndustriesSection]
        Services[ExpertServices]
        Cases[CaseStudiesSection & CaseStudyDrawer]
        Library[LibrarySection]
        Award[AwardSection]
        CTA[CtaBand & DemoRequestModal]
        Footer[Footer]
    end

    subgraph "Data Layer (data/)"
        NavData[navigation.ts]
        CaseData[case-studies.ts]
        DomainData[intelligence-domains.ts]
        FeatureData[platform-features.ts]
    end

    Layout --> Page
    Page --> Nav
    Page --> Hero
    Page --> Trust
    Page --> Overview
    Page --> Problem
    Page --> Platform
    Page --> Domains
    Page --> Spotlight
    Page --> Industries
    Page --> Services
    Page --> Cases
    Page --> Library
    Page --> Award
    Page --> CTA
    Page --> Footer

    NavData -.-> Nav
    CaseData -.-> Cases
    DomainData -.-> Domains
    FeatureData -.-> Platform
```

**Tech Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Lucide Icons (`lucide-react`), Framer Motion (`framer-motion`), clsx, tailwind-merge.

## Global Constraints

- Must implement all 13 sections present in the original `index.html`.
- Preserve RisikoTek brand identity tokens (`--ink: #071421`, `--navy: #0b2033`, `--navy-2: #102b42`, `--panel: #123149`, `--cyan: #66e3dc`, `--orange: #ff6b35`, `--paper: #f5f7f8`).
- Strictly zero build errors with `npm run build`.
- Fully responsive on mobile (375px), tablet (768px), and desktop (1280px+).

---

### Task 1: Initialize Next.js Project & Configure Tailwind Theme

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `tailwind.config.ts`
- Create: `postcss.config.mjs`
- Create: `next.config.mjs`
- Create: `app/globals.css`

**Interfaces:**
- Produces: Base project structure, package scripts, Tailwind utility classes with custom colors (`bg-ink`, `bg-navy`, `text-cyan`, `text-orange`, `border-line`, etc.).

- [ ] **Step 1: Initialize Next.js app with dependencies**

Run in `/Volumes/Extend/HomeMigrated/Project/risikotek/risikotek`:
```bash
npm init -y
npm install next react react-dom lucide-react framer-motion clsx tailwind-merge
npm install -D typescript @types/node @types/react @types/react-dom tailwindcss postcss autoprefixer
```

- [ ] **Step 2: Configure TypeScript (`tsconfig.json`)**

```json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 3: Configure Tailwind CSS (`tailwind.config.ts`) and CSS Variables (`app/globals.css`)**

Configure `colors.ink: '#071421'`, `colors.navy: '#0b2033'`, `colors.navy2: '#102b42'`, `colors.panel: '#123149'`, `colors.cyan: '#66e3dc'`, `colors.orange: '#ff6b35'`, `colors.paper: '#f5f7f8'`.

- [ ] **Step 4: Verify build config**

Run `npm run build` or `npx next build` to ensure base setup passes without syntax errors.

---

### Task 2: Build Structured Typed Data Layer

**Files:**
- Create: `data/navigation.ts`
- Create: `data/case-studies.ts`
- Create: `data/intelligence-domains.ts`
- Create: `data/problems.ts`
- Create: `data/platform-features.ts`

**Interfaces:**
- Produces: Strongly typed data structures (`NavItem`, `CaseStudy`, `IntelligenceDomain`, `ProblemCard`, `PlatformFeature`) exported for UI components.

- [ ] **Step 1: Write `data/navigation.ts`**
Include mega-menu data for Platform, Solutions, Industries, Intelligence, and Company with descriptions and target anchors/routes.

- [ ] **Step 2: Write `data/case-studies.ts`**
Include data for Capital-markets typologies, Counterfeit medication, Government kleptocracy, Wildlife crime with full background, detection methods, and verified outcomes.

- [ ] **Step 3: Write `data/intelligence-domains.ts`**
Include data for Network, Trade, Sanctions, and Entity intelligence domains with metrics, red flags, and simulation features.

- [ ] **Step 4: Write `data/problems.ts` & `data/platform-features.ts`**
Include the 3 investigative challenge definitions and 6 AMALIA core platform capabilities.

---

### Task 3: Build Header, Mega Menu, Mobile Navigation & Footer

**Files:**
- Create: `components/layout/Navbar.tsx`
- Create: `components/layout/MegaMenu.tsx`
- Create: `components/layout/MobileNav.tsx`
- Create: `components/layout/Footer.tsx`

**Interfaces:**
- Consumes: `data/navigation.ts`
- Produces: Global responsive layout wrapper and navigation controls with interactive dropdowns and mobile menu.

- [ ] **Step 1: Create `MegaMenu.tsx`** with smooth hover transitions, icon indicators, and group categorization.
- [ ] **Step 2: Create `Navbar.tsx`** with sticky glassmorphism backdrop blur, scroll awareness, Logo, Desktop Menu, and CTA button.
- [ ] **Step 3: Create `MobileNav.tsx`** with slide-over drawer and accordion sub-menus.
- [ ] **Step 4: Create `Footer.tsx`** with 4 navigation columns, logo, legal prototype disclaimer, and back-to-top button.

---

### Task 4: Build Hero Section with Interactive AMALIA Graph Stage & Trust Strip

**Files:**
- Create: `components/hero/HeroSection.tsx`
- Create: `components/hero/AmaliaStageGraph.tsx`
- Create: `components/trust/TrustStrip.tsx`

**Interfaces:**
- Produces: Hero landing section with interactive entity graph simulation (clickable nodes, risk scoring tooltip, animated transaction pulses, and status indicator).

- [ ] **Step 1: Build `AmaliaStageGraph.tsx`**
Interactive canvas/SVG graph with 6 nodes (Target Entity, Shell Co, PEP Director, Trade Port, Sanctioned Corrupt Node, Proxy Intermediary). Hovering/clicking a node displays risk level, jurisdiction, and relationship links.
- [ ] **Step 2: Build `HeroSection.tsx`**
Headline, badges, CTAs (`See AMALIA in action` & `Talk to an expert`), and micro-proof metrics.
- [ ] **Step 3: Build `TrustStrip.tsx`**
4-metric trust bar highlighting 40+ years experience, multi-jurisdiction trade & sanctions, plain-English querying, and typology detection.

---

### Task 5: Build Overview (What is RisikoTek) & Investigative Challenge (Problems)

**Files:**
- Create: `components/overview/WhatIsRisikotek.tsx`
- Create: `components/problem/ProblemSection.tsx`

**Interfaces:**
- Consumes: `data/problems.ts`
- Produces: Clear dual-positioning section (Software vs Expert Services) and 3-card problem grid (Data fragmented, Relationships hidden, Expertise hard to scale).

- [ ] **Step 1: Build `WhatIsRisikotek.tsx`**
Highlighting AMALIA Software vs Practitioner Expert Services.
- [ ] **Step 2: Build `ProblemSection.tsx`**
3 interactive problem cards with red-flag badges and dark theme contrast.

---

### Task 6: Build AMALIA Platform Overview, 4 Intelligence Domains Explorer & TBML Spotlight

**Files:**
- Create: `components/platform/AmaliaOverview.tsx`
- Create: `components/domains/IntelligenceDomains.tsx`
- Create: `components/spotlight/TbmlSpotlight.tsx`

**Interfaces:**
- Consumes: `data/platform-features.ts`, `data/intelligence-domains.ts`
- Produces: 6-feature grid for AMALIA platform, animated 4-domain tab switcher with live simulation cards, and TBML differentiator comparison.

- [ ] **Step 1: Build `AmaliaOverview.tsx`** with 6 platform capability cards and interactive hover effects.
- [ ] **Step 2: Build `IntelligenceDomains.tsx`** with tabbed navigation (Network, Trade, Sanctions, Entity) and animated preview panels.
- [ ] **Step 3: Build `TbmlSpotlight.tsx`** showcasing RisikoTek's unique trade correlation advantage.

---

### Task 7: Build Target Industries & Expert Services

**Files:**
- Create: `components/industries/IndustriesSection.tsx`
- Create: `components/services/ExpertServices.tsx`

**Interfaces:**
- Produces: 4 sector audience cards (Financial Institutions, Government/Law Enforcement, Corporates/Supply Chains, Crypto/Fintech) and 3-step practitioner services workflow (Investigate -> Strengthen controls -> Build capability) with the "Platform ≠ service menu" callout.

- [ ] **Step 1: Build `IndustriesSection.tsx`** with 4 industry cards and specific compliance use cases.
- [ ] **Step 2: Build `ExpertServices.tsx`** with step-by-step advisory cards and architectural separation card.

---

### Task 8: Build Published Case Studies & Interactive Deep-Dive Drawer

**Files:**
- Create: `components/case-studies/CaseStudiesSection.tsx`
- Create: `components/case-studies/CaseStudyDrawer.tsx`

**Interfaces:**
- Consumes: `data/case-studies.ts`
- Produces: 4 published case study cards and an interactive slide-in drawer/modal showing background, detection typologies, and factual outcomes.

- [ ] **Step 1: Build `CaseStudiesSection.tsx`**
Grid of 4 case studies with tags and "Read case summary" action buttons.
- [ ] **Step 2: Build `CaseStudyDrawer.tsx`**
Framer-motion slide-over drawer displaying structured tabs: Summary, Typology Breakdown, and Evidence/Outcome.

---

### Task 9: Build Intelligence Library, Awards, CTA Band & Consultation Request Modal

**Files:**
- Create: `components/intelligence-library/LibrarySection.tsx`
- Create: `components/recognition/AwardSection.tsx`
- Create: `components/cta/CtaBand.tsx`
- Create: `components/modals/DemoRequestModal.tsx`

**Interfaces:**
- Produces: AEO/GEO Answer Engine cards (TBML, Entity Resolution), Corporate Vision 2021 Award card, high-impact CTA section, and interactive multi-step consultation modal with form validation.

- [ ] **Step 1: Build `LibrarySection.tsx`**
Educational answer-engine cards with FATF citations.
- [ ] **Step 2: Build `AwardSection.tsx`**
Corporate Vision 2021 award badge and factual attribution.
- [ ] **Step 3: Build `CtaBand.tsx`**
High-converting final CTA with action button.
- [ ] **Step 4: Build `DemoRequestModal.tsx`**
Interactive modal with step fields (Name, Organization, Email, Interest Area, Notes) and submission confirmation.

---

### Task 10: Assemble Page, Layout, Metadata, SEO JSON-LD & Verification

**Files:**
- Create: `app/layout.tsx`
- Create: `app/page.tsx`
- Create: `app/sitemap.ts`
- Create: `app/robots.ts`

**Interfaces:**
- Produces: Complete Next.js application, SEO meta tags, JSON-LD schemas (`Organization`, `SoftwareApplication`, `Service`), full page orchestration, and verified responsive build.

- [ ] **Step 1: Build `app/layout.tsx`** with Inter and Outfit fonts, global SEO metadata, and JSON-LD schema script.
- [ ] **Step 2: Build `app/page.tsx`** assembling all 13 sections in sequence with state management for the Case Study Drawer and Demo Request Modal.
- [ ] **Step 3: Run full production build**
`npm run build` to verify zero TypeScript or linting errors.
- [ ] **Step 4: Run local dev server & verify with browser/curl**
Test all interactive behaviors: Graph node click, Domain tabs, Case study drawer, Consultation modal.
