"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface IndustriesSectionProps {
  onOpenDemoModal: () => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({ onOpenDemoModal }) => {
  const sectors = [
    {
      code: "FI",
      title: "Financial institutions",
      desc: "Support AML investigations, sanctions reviews, enhanced due diligence, transaction-data analysis and regulatory readiness.",
      linkText: "For financial institutions",
    },
    {
      code: "GV",
      title: "Government & law enforcement",
      desc: "Support complex network investigations, illicit-market research, corruption matters and evidence-led case development.",
      linkText: "For government",
    },
    {
      code: "CO",
      title: "Corporates & supply chains",
      desc: "Investigate suppliers, counterparties, counterfeit activity, trade patterns and hidden corporate relationships.",
      linkText: "For corporates",
    },
    {
      code: "CF",
      title: "Crypto & fintech",
      desc: "Build compliance frameworks and investigate digital-asset related financial crime within a broader risk context.",
      linkText: "For crypto & fintech",
    },
  ];

  return (
    <section id="industries" className="py-24 bg-[#f5f7f8] text-[#263747]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-orange mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-orange" />
          Who RisikoTek supports
        </span>

        <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#0b2033] tracking-tight leading-tight max-w-4xl mb-12">
          Built for institutions dealing with complex, cross-border risk.
        </h2>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sectors.map((sector, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="p-7 rounded-2xl bg-white border border-[#dbe4e9] hover:border-slate-400 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-orange/15 border border-orange/25 flex items-center justify-center font-mono font-bold text-orange text-sm mb-6">
                  {sector.code}
                </div>

                <h3 className="font-display font-bold text-xl text-[#0b2033] mb-3">
                  {sector.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  {sector.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={onOpenDemoModal}
                  className="w-full flex items-center justify-between text-xs font-bold text-[#0b2033] hover:text-orange transition-colors"
                >
                  <span>{sector.linkText}</span>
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
