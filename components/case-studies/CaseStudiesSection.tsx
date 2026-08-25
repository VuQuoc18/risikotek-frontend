"use client";

import React from "react";
import { motion } from "framer-motion";
import { caseStudiesData, CaseStudy } from "@/data/case-studies";
import { ArrowRight } from "lucide-react";

interface CaseStudiesSectionProps {
  onSelectCase: (caseStudy: CaseStudy) => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({ onSelectCase }) => {
  const cases = [
    {
      id: "capital-markets",
      icon: "7",
      tag: "Published case work",
      title: "Capital-markets typologies",
      desc: "RisikoTek says it prepared and digitized typologies that detected seven methods used to move funds through banks.",
      originalData: caseStudiesData[0],
    },
    {
      id: "counterfeit-medication",
      icon: "Rx",
      tag: "Published case work",
      title: "Counterfeit medication",
      desc: "RisikoTek says it traced trading routes, parties, online sales portals and recipients of funds.",
      originalData: caseStudiesData[1],
    },
    {
      id: "government-kleptocracy",
      icon: "Gov",
      tag: "Published case work",
      title: "Government kleptocracy",
      desc: "RisikoTek says it supported a government agency by identifying methods, trade trails, source players and recipients.",
      originalData: caseStudiesData[2],
    },
    {
      id: "wildlife-crime",
      icon: "IWT",
      tag: "Published case work",
      title: "Wildlife crime",
      desc: "RisikoTek says it supported an NGO by extending field findings through database research and relationship analysis.",
      originalData: caseStudiesData[3],
    },
  ];

  return (
    <section id="case-studies" className="py-24 bg-[#071421] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-orange mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-orange" />
          Selected evidence
        </span>

        <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight max-w-4xl">
          Case work described by RisikoTek.
        </h2>

        <p className="text-base sm:text-lg text-[#bed0dc] leading-relaxed max-w-4xl mt-4 mb-12">
          The prototype avoids invented customer names and fabricated metrics. It presents only generalized case descriptions already published by RisikoTek.
        </p>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cases.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="p-6 rounded-2xl bg-white/[0.055] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-orange/15 border border-orange/30 flex items-center justify-center font-mono font-black text-orange text-sm">
                    {item.icon}
                  </div>
                  <span className="text-[10px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded-full bg-white/5 text-muted border border-white/10">
                    {item.tag}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-white mb-2">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#bed0dc] leading-relaxed mb-6">
                  {item.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <button
                  onClick={() => onSelectCase(item.originalData)}
                  className="w-full flex items-center justify-between text-xs font-bold text-white hover:text-cyan transition-colors py-1"
                >
                  <span>Read case summary</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
