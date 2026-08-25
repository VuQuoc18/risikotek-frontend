"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface CtaBandProps {
  onOpenDemoModal: () => void;
}

export const CtaBand: React.FC<CtaBandProps> = ({ onOpenDemoModal }) => {
  return (
    <section id="contact" className="py-20 bg-[#071421] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="p-8 sm:p-12 lg:p-16 rounded-3xl bg-[#0d263a] border border-white/15 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8"
        >
          <div className="max-w-2xl space-y-3 text-center lg:text-left">
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
              Bring context to your next investigation.
            </h2>

            <p className="text-base sm:text-lg text-[#bed0dc] leading-relaxed">
              Discuss AMALIA, an investigation, enhanced due diligence, trade analysis, sanctions screening, compliance advisory or training.
            </p>
          </div>

          <div className="flex-shrink-0">
            <button
              onClick={onOpenDemoModal}
              className="px-8 py-4 rounded-xl bg-orange hover:bg-orange-light text-ink font-display font-bold text-base tracking-wide transition-all shadow-xl shadow-orange/30 hover:shadow-orange/50 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-3"
            >
              <span>Request a conversation</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
