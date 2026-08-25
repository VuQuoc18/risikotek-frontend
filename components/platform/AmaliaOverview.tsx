"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Shield, Network, Cpu, FileText, Search, Sparkles } from "lucide-react";

interface AmaliaOverviewProps {
  onOpenDemoModal: () => void;
}

export const AmaliaOverview: React.FC<AmaliaOverviewProps> = ({ onOpenDemoModal }) => {
  const capabilities = [
    "Write analytical rules in plain English",
    "Work across multiple structured and unstructured files",
    "Build multi-hop relationship networks",
    "Resolve ambiguous entity aliases across languages",
    "Review direct and indirect sanctions involvement",
    "Apply typologies and collaborate through case dossiers",
  ];

  return (
    <section id="platform" className="py-24 bg-[#f5f7f8] text-[#263747]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Exact Wireframe Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-orange">
              <span className="w-1.5 h-1.5 rounded-full bg-orange" />
              The platform
            </span>

            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#0b2033] tracking-tight leading-tight">
              Meet AMALIA: investigation intelligence for financial crime professionals.
            </h2>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              AMALIA is positioned around the investigator’s question—not the data scientist’s workflow. RisikoTek states that investigators can write analytical rules in plain English, work across multiple files, build networks, resolve entities, review sanctions involvement, apply typologies and collaborate through case management.
            </p>

            {/* Checklist of what investigators can do */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {capabilities.map((cap, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-orange flex-shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onOpenDemoModal}
                className="px-6 py-3.5 rounded-xl bg-[#071421] hover:bg-[#0b2033] text-white font-bold text-sm tracking-wide transition-all shadow-md flex items-center gap-2"
              >
                <span>Explore the AMALIA platform</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenDemoModal}
                className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-[#0b2033] border border-slate-300 font-semibold text-sm tracking-wide transition-all"
              >
                Request a platform walkthrough
              </button>
            </div>
          </div>

          {/* Right Column: Visual Graphic with Official Brand Graphic Asset */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-6 rounded-2xl bg-white border border-[#dbe4e9] shadow-lg relative overflow-hidden space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="h-6 flex items-center">
                  <img
                    src="/brand/5%20AMALIA/Amalia_colour.png"
                    alt="AMALIA"
                    className="h-5 w-auto object-contain"
                  />
                </div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-orange/10 text-orange font-bold">
                  Intelligence Engine
                </span>
              </div>

              {/* Graphic Asset Image */}
              <div className="rounded-xl overflow-hidden bg-slate-900 border border-slate-200 relative aspect-video flex items-center justify-center">
                <img
                  src="/brand/2%20Graphic/RisikoTek%20Main%20Graphic.png"
                  alt="AMALIA Graph Intelligence"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-snug">
                <strong className="text-[#0b2033] block mb-1">Investigator-Centric Workflow</strong>
                Transforms multi-source corporate filings, transactions, and customs documents into queryable, interactive network graphs.
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
