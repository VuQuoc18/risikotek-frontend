"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Ship, ShieldAlert, CheckCircle2 } from "lucide-react";

interface TbmlSpotlightProps {
  onOpenDemoModal: () => void;
}

export const TbmlSpotlight: React.FC<TbmlSpotlightProps> = ({ onOpenDemoModal }) => {
  return (
    <section id="tbml-spotlight" className="py-24 bg-[#0b2033] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Conceptual Map / Brand Asset Visualization */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-6 rounded-2xl bg-[#071421] border border-white/10 shadow-2xl relative overflow-hidden space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2 text-xs font-mono text-cyan">
                  <Ship className="w-4 h-4" />
                  <span>Trade Intelligence · Panjiva Manifest Integration</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan/15 text-cyan">
                  TBML PATTERNS
                </span>
              </div>

              {/* Graphic container */}
              <div className="rounded-xl overflow-hidden bg-navy-950 border border-white/5 relative aspect-video flex items-center justify-center">
                <img
                  src="/brand/2%20Graphic/RisikoTek%20Main%20Graphic%20with%20Logo%20(orange).png"
                  alt="RisikoTek Trade Intelligence"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "/brand/2%20Graphic/RisikoTek%20Main%20Graphic.png";
                  }}
                />
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/5 text-xs text-[#bed0dc] leading-relaxed">
                <strong className="text-white block mb-1">Misinvoicing & Shipping Anomaly Detection</strong>
                Correlates commodities, volumes, trade lanes, customs values, and corporate beneficiaries to expose complex TBML syndicates.
              </div>
            </motion.div>
          </div>

          {/* Right Column: Exact Wireframe Narrative */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-orange">
              <span className="w-1.5 h-1.5 rounded-full bg-orange" />
              Strategic differentiator
            </span>

            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
              Connect trade patterns to the people and companies behind them.
            </h2>

            <p className="text-base sm:text-lg text-[#bed0dc] leading-relaxed">
              RisikoTek’s current Trade Data Dashboard works with client-supplied Panjiva shipping data and can report on volumes, commodities, lanes, shippers, importers and shipping patterns. In the redesigned site, that factual capability becomes the foundation of a clear trade-intelligence and TBML story.
            </p>

            <div className="pt-2">
              <button
                onClick={onOpenDemoModal}
                className="px-6 py-3.5 rounded-xl bg-orange hover:bg-orange-light text-ink font-bold text-sm tracking-wide transition-all shadow-lg shadow-orange/20 flex items-center gap-2"
              >
                <span>Explore the TBML solution</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
