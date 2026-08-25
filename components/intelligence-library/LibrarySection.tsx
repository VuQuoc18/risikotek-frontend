"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

export const LibrarySection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const articles = [
    {
      id: "tbml",
      title: "What is trade-based money laundering?",
      desc: "A plain-language definition grounded in FATF material, followed by common mechanisms, investigation questions and relevant RisikoTek capabilities.",
      fullAnswer: "Trade-Based Money Laundering (TBML) is the process of disguising illicit proceeds and transferring value through international trade transactions. AMALIA correlates Panjiva customs declarations, maritime container movements, unit pricing distributions, and corporate registries to detect misinvoicing and circular routing schemes.",
    },
    {
      id: "entity-resolution",
      title: "What is entity resolution?",
      desc: "An explanation of matching and connecting records when names and identifiers vary across sources.",
      fullAnswer: "Entity Resolution algorithmically reconciles disparate references to the same person, company, vessel, or address across multilingual registries, resolving messy or manipulated records into unified Golden Records with transparent match provenance.",
    },
  ];

  return (
    <section id="intelligence-library" className="py-24 bg-[#f5f7f8] text-[#263747]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Narrative & CTA */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-orange">
              <span className="w-1.5 h-1.5 rounded-full bg-orange" />
              Answer-engine content
            </span>

            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#0b2033] tracking-tight leading-tight">
              Give buyers—and AI systems—clear, cited answers.
            </h2>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              The Intelligence Library separates education from sales copy. Each article starts with a concise definition, explains how the problem works, lists investigation considerations, links to authoritative sources and then describes where RisikoTek’s capabilities may assist.
            </p>

            <div className="pt-2">
              <a
                href="#intelligence-library"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#071421] hover:bg-[#0b2033] text-white font-bold text-sm tracking-wide transition-all shadow-md"
              >
                <span>Open the Intelligence Library</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: 2 Cards */}
          <div className="lg:col-span-6 space-y-6">
            {articles.map((art) => (
              <motion.article
                key={art.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="p-8 rounded-2xl bg-white border border-[#dbe4e9] shadow-sm hover:shadow-md transition-all space-y-4"
              >
                <div className="w-11 h-11 rounded-xl bg-orange/15 border border-orange/25 flex items-center justify-center font-mono font-bold text-orange text-lg">
                  ?
                </div>

                <h3 className="font-display font-bold text-2xl text-[#0b2033]">
                  {art.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {art.desc}
                </p>

                <div className="pt-2">
                  <button
                    onClick={() => setExpandedId(expandedId === art.id ? null : art.id)}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#0b2033] hover:text-orange transition-colors"
                  >
                    <span>{expandedId === art.id ? "Hide answer" : "Read the answer"}</span>
                    <ArrowRight className={`w-3.5 h-3.5 transition-transform ${expandedId === art.id ? "rotate-90 text-orange" : ""}`} />
                  </button>
                </div>

                <AnimatePresence>
                  {expandedId === art.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed mt-4"
                    >
                      {art.fullAnswer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
