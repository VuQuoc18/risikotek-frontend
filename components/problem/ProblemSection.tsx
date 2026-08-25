"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export const ProblemSection: React.FC = () => {
  const problems = [
    {
      num: "01",
      title: "Data is fragmented",
      desc: "Investigators often work across spreadsheets, structured records, unstructured material and separate systems. The analytical question is lost in the handoffs.",
      linkText: "See the intelligence library",
      href: "#intelligence-library",
    },
    {
      num: "02",
      title: "Relationships are hidden",
      desc: "Shell companies, intermediaries, trading routes and aliases can make activity look disconnected when it belongs to one network.",
      linkText: "See network analysis",
      href: "#domains",
    },
    {
      num: "03",
      title: "Expertise is difficult to scale",
      desc: "Financial crime typologies live in guidance, case experience and expert judgment. Teams need a practical way to apply that knowledge to data.",
      linkText: "See AMALIA",
      href: "#platform",
    },
  ];

  return (
    <section className="py-24 bg-[#071421] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-orange mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-orange" />
          The investigation problem
        </span>

        <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight max-w-4xl">
          Financial crime hides in fragmented data and non-obvious relationships.
        </h2>

        <p className="text-base sm:text-lg text-[#bed0dc] leading-relaxed max-w-4xl mt-4 mb-14">
          Traditional lists and isolated alerts may show individual facts. Investigators need context: which records refer to the same person, how companies are connected, where goods moved, and which red flags deserve escalation.
        </p>

        {/* 3 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-white/[0.055] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-orange/15 border border-orange/30 flex items-center justify-center font-mono font-bold text-orange text-sm mb-6">
                  {problem.num}
                </div>

                <h3 className="font-display font-bold text-2xl text-white mb-3">
                  {problem.title}
                </h3>

                <p className="text-sm text-[#bed0dc] leading-relaxed mb-6">
                  {problem.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <a
                  href={problem.href}
                  className="inline-flex items-center gap-2 text-xs font-bold text-white hover:text-cyan transition-colors"
                >
                  <span>{problem.linkText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
