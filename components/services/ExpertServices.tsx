"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface ExpertServicesProps {
  onOpenDemoModal: () => void;
}

export const ExpertServices: React.FC<ExpertServicesProps> = ({ onOpenDemoModal }) => {
  const steps = [
    {
      title: "Investigate",
      desc: "Research illicit markets, fraud, asset locations, corporate networks and trade routes.",
    },
    {
      title: "Strengthen controls",
      desc: "Review policies, governance, risk assessments, systems and difficult cases.",
    },
    {
      title: "Build capability",
      desc: "Train teams on AML, sanctions, KYC, transaction monitoring, investigations and governance.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-[#eaf0f3] text-[#263747]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Narrative, 3 Steps & CTA */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-orange mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-orange" />
                Expert services
              </span>

              <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#0b2033] tracking-tight leading-tight">
                When software is not the whole answer, practitioners step in.
              </h2>

              <p className="text-base sm:text-lg text-slate-700 mt-4 leading-relaxed">
                RisikoTek’s current offering includes financial crime investigations, enhanced due diligence, compliance policy and governance reviews, licensing support, implementation support, staff augmentation and tailored training.
              </p>
            </div>

            {/* 3 Steps */}
            <div className="space-y-4">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-white border border-[#dbe4e9] shadow-sm flex items-start gap-4"
                >
                  <div className="w-8 h-8 rounded-lg bg-orange/15 text-orange flex items-center justify-center font-mono font-bold text-xs flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#0b2033] mb-1">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <button
                onClick={onOpenDemoModal}
                className="px-6 py-3.5 rounded-xl bg-[#071421] hover:bg-[#0b2033] text-white font-bold text-sm tracking-wide transition-all shadow-md flex items-center gap-2"
              >
                <span>View expert services</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Platform != Service Menu Card */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-8 rounded-2xl bg-white border border-[#dbe4e9] shadow-md space-y-4"
            >
              <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-orange">
                <span className="w-1.5 h-1.5 rounded-full bg-orange" />
                Separation that improves clarity
              </span>

              <h3 className="font-display font-black text-3xl text-[#0b2033]">
                Platform ≠ service menu
              </h3>

              <p className="text-sm text-slate-700 leading-relaxed">
                AMALIA and its capabilities sit under <strong className="text-[#0b2033]">Platform</strong>. Buyer problems sit under <strong className="text-[#0b2033]">Solutions</strong>. Human-delivered work sits under <strong className="text-[#0b2033]">Expert services</strong>. This prevents search systems from misclassifying RisikoTek as only a consultancy.
              </p>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-2 mt-6">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange flex-shrink-0 mt-0.5" />
                  <span>
                    Software delivers continuous automated graph screening and case correlation.
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0b2033] flex-shrink-0 mt-0.5" />
                  <span>
                    Practitioners deliver forensic judgment, court-admissible dossiers, and regulatory dialogue.
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
