"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Users2, ArrowRight } from "lucide-react";

interface WhatIsRisikotekProps {
  onOpenDemoModal: () => void;
}

export const WhatIsRisikotek: React.FC<WhatIsRisikotekProps> = ({ onOpenDemoModal }) => {
  return (
    <section id="overview" className="py-20 bg-[#f5f7f8] text-[#263747]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-orange mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-orange" />
          Direct answer
        </span>

        {/* Answer Block */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="p-8 sm:p-10 rounded-2xl bg-white border border-[#dbe4e9] shadow-sm"
        >
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#0b2033] tracking-tight mb-4">
            What is RisikoTek?
          </h2>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-4xl">
            RisikoTek combines investigation software and specialist services to help organizations detect, investigate and respond to financial crime. AMALIA is the company’s investigation platform; expert teams also provide investigations, enhanced due diligence, compliance advisory, training and legal-funding introductions.
          </p>

          {/* Quick Pillar Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 pt-8 border-t border-slate-100">
            <a
              href="#platform"
              className="flex items-center justify-between p-4 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-white border border-slate-200 text-orange">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-sm text-[#0b2033] block">AMALIA Software Platform</strong>
                  <span className="text-xs text-slate-500">Plain-English queries, entity resolution & network graph</span>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-orange group-hover:translate-x-0.5 transition-all" />
            </a>

            <a
              href="#services"
              className="flex items-center justify-between p-4 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-white border border-slate-200 text-[#0b2033]">
                  <Users2 className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-sm text-[#0b2033] block">Expert Practitioner Services</strong>
                  <span className="text-xs text-slate-500">Forensic investigations, EDD, policy audits & training</span>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0b2033] group-hover:translate-x-0.5 transition-all" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
