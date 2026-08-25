"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Shield, Activity } from "lucide-react";

interface IntelligenceDomainsProps {
  onOpenDemoModal: () => void;
}

export const IntelligenceDomains: React.FC<IntelligenceDomainsProps> = ({ onOpenDemoModal }) => {
  const [activeDomainIndex, setActiveDomainIndex] = useState<number | null>(null);

  const domains = [
    {
      id: "network",
      icon: "◎",
      title: "Network intelligence",
      desc: "Reveal relationships across companies, individuals, transactions and behaviors through interactive network analysis.",
      linkText: "Explore network intelligence",
      details: "AMALIA's network graph uncovers Ultimate Beneficial Ownership (UBO), proxy director clusters, and indirect fund funnelling across multi-tier corporate holdings in sub-second queries.",
      metrics: { nodes: "1,420 Nodes", risk: "HIGH (87/100)", corridor: "BVI → Singapore → Cyprus" },
    },
    {
      id: "trade",
      icon: "↝",
      title: "Trade intelligence",
      desc: "Visualize client-supplied shipping data to examine volumes, commodities, lanes, shippers and importers.",
      linkText: "Explore trade intelligence",
      details: "Detect trade misinvoicing, dual-use goods movement, and phantom maritime shipments by correlating customs bills of lading with corporate bank accounts.",
      metrics: { nodes: "850 Shipments", risk: "CRITICAL (94/100)", corridor: "Hong Kong → Dubai → Rotterdam" },
    },
    {
      id: "sanctions",
      icon: "◉",
      title: "Sanctions intelligence",
      desc: "Use fuzzy matching to find potential links in lists of people, suppliers, vendors and counterparties, then investigate the surrounding context.",
      linkText: "Explore sanctions intelligence",
      details: "Automate OFAC 50% rule ownership calculations and trace Russian, Iranian, or regional sanctions evasion networks through nominee corporate proxies.",
      metrics: { nodes: "620 Targets", risk: "SEVERE (91/100)", corridor: "Moscow → Istanbul → Panama" },
    },
    {
      id: "entity",
      icon: "⌁",
      title: "Entity intelligence",
      desc: "Recognize and connect records across sources and formats despite spelling, transposition and phonetic variation.",
      linkText: "Explore entity intelligence",
      details: "Resolve dirty, multilingual records into golden customer profiles with full deterministic and probabilistic confidence audit trails.",
      metrics: { nodes: "3,100 Records", risk: "99.4% Match Rate", corridor: "Shenzhen → Singapore → London" },
    },
  ];

  return (
    <section id="domains" className="py-24 bg-[#eaf0f3] text-[#263747]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-orange mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-orange" />
          Platform capabilities
        </span>

        <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#0b2033] tracking-tight leading-tight max-w-4xl">
          One investigation environment. Four connected intelligence domains.
        </h2>

        <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-4xl mt-4 mb-14">
          The capability structure is explicit so search engines and answer engines can distinguish what the platform does from the outcomes buyers seek.
        </p>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {domains.map((domain, index) => {
            const isSelected = activeDomainIndex === index;
            return (
              <motion.article
                key={domain.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`p-7 rounded-2xl bg-white border transition-all flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? "border-orange shadow-lg ring-2 ring-orange/20 -translate-y-1"
                    : "border-[#dbe4e9] hover:border-slate-400 hover:shadow-md"
                }`}
                onClick={() => setActiveDomainIndex(isSelected ? null : index)}
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-orange/15 border border-orange/25 flex items-center justify-center font-mono font-bold text-orange text-lg mb-6">
                    {domain.icon}
                  </div>

                  <h3 className="font-display font-bold text-xl text-[#0b2033] mb-3">
                    {domain.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                    {domain.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveDomainIndex(isSelected ? null : index);
                    }}
                    className="w-full flex items-center justify-between text-xs font-bold text-[#0b2033] hover:text-orange transition-colors"
                  >
                    <span>{isSelected ? "Hide simulator" : domain.linkText}</span>
                    <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? "rotate-90 text-orange" : ""}`} />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Interactive Domain Simulator Drawer (when a domain is selected) */}
        <AnimatePresence>
          {activeDomainIndex !== null && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-8 p-6 sm:p-8 rounded-2xl bg-[#071421] text-white border border-white/10 shadow-xl overflow-hidden"
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange flex items-center justify-center text-ink font-bold font-mono">
                    {domains[activeDomainIndex].icon}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xl text-white">
                      {domains[activeDomainIndex].title} · Live Simulation
                    </h4>
                    <p className="text-xs text-muted">
                      {domains[activeDomainIndex].details}
                    </p>
                  </div>
                </div>

                <button
                  onClick={onOpenDemoModal}
                  className="px-4 py-2 rounded-xl bg-orange hover:bg-orange-light text-ink font-bold text-xs tracking-wide transition-all shadow-sm"
                >
                  Request Live Walkthrough
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 text-xs">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-muted block mb-1">Entities & Corridors Analyzed</span>
                  <span className="text-lg font-mono font-bold text-cyan">
                    {domains[activeDomainIndex].metrics.nodes}
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-muted block mb-1">Risk Severity Index</span>
                  <span className="text-lg font-mono font-bold text-orange">
                    {domains[activeDomainIndex].metrics.risk}
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-muted block mb-1">Active Investigation Corridor</span>
                  <span className="text-xs font-mono font-semibold text-white truncate block mt-1">
                    {domains[activeDomainIndex].metrics.corridor}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
