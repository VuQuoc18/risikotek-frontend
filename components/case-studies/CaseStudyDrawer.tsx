"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CaseStudy } from "@/data/case-studies";
import { X, ShieldAlert, CheckCircle2, FileText, ArrowRight, Activity, Layers, Globe } from "lucide-react";

interface CaseStudyDrawerProps {
  caseStudy: CaseStudy | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenDemoModal: () => void;
}

export const CaseStudyDrawer: React.FC<CaseStudyDrawerProps> = ({
  caseStudy,
  isOpen,
  onClose,
  onOpenDemoModal,
}) => {
  const [activeTab, setActiveTab] = useState<"overview" | "path" | "typologies" | "outcome">("overview");

  if (!caseStudy) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-ink/80 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Slide-over Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 220 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-2xl bg-navy-900 border-l border-white/10 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto shadow-2xl z-10"
          >
            <div>
              {/* Top Header */}
              <div className="flex items-start justify-between pb-6 border-b border-white/10">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan/15 text-cyan text-xs font-mono font-bold border border-cyan/30">
                      {caseStudy.code}
                    </span>
                    <span className="text-xs text-muted font-mono uppercase">
                      {caseStudy.domain}
                    </span>
                  </div>
                  <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
                    {caseStudy.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-muted font-mono mt-1">
                    <Globe className="w-3.5 h-3.5 text-orange" />
                    <span>Jurisdiction: {caseStudy.jurisdiction}</span>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-muted hover:text-white transition-colors"
                  aria-label="Close drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Tabs */}
              <div className="flex items-center gap-2 py-4 border-b border-white/10">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === "overview"
                      ? "bg-cyan/20 text-cyan border border-cyan/40"
                      : "text-muted hover:text-white"
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab("path")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === "path"
                      ? "bg-cyan/20 text-cyan border border-cyan/40"
                      : "text-muted hover:text-white"
                  }`}
                >
                  Investigation Path
                </button>
                <button
                  onClick={() => setActiveTab("typologies")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === "typologies"
                      ? "bg-cyan/20 text-cyan border border-cyan/40"
                      : "text-muted hover:text-white"
                  }`}
                >
                  Detected Typologies
                </button>
                <button
                  onClick={() => setActiveTab("outcome")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === "outcome"
                      ? "bg-cyan/20 text-cyan border border-cyan/40"
                      : "text-muted hover:text-white"
                  }`}
                >
                  Factual Outcome
                </button>
              </div>

              {/* Tab Content */}
              <div className="py-6">
                {activeTab === "overview" && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xs uppercase font-mono text-cyan font-bold tracking-wider mb-2">
                        Case Background & Mandate
                      </h4>
                      <p className="text-sm text-gray-300 leading-relaxed">
                        {caseStudy.background}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {caseStudy.metrics.map((m, i) => (
                        <div key={i} className="p-3.5 rounded-xl bg-navy-950/80 border border-white/5">
                          <span className="text-[11px] text-muted block">{m.label}</span>
                          <span className="text-base font-bold font-mono text-cyan mt-0.5 block">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "path" && (
                  <div className="space-y-4">
                    <h4 className="text-xs uppercase font-mono text-cyan font-bold tracking-wider mb-2">
                      Investigation & Analytical Sequence
                    </h4>
                    <div className="space-y-3">
                      {caseStudy.investigationPath.map((step, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-4 rounded-xl bg-navy-950/60 border border-white/5"
                        >
                          <span className="w-6 h-6 rounded-full bg-cyan/20 text-cyan font-mono text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "typologies" && (
                  <div className="space-y-4">
                    <h4 className="text-xs uppercase font-mono text-orange font-bold tracking-wider mb-2">
                      Laundering & Evasion Typologies Unmasked
                    </h4>
                    <div className="space-y-2.5">
                      {caseStudy.detectedTypologies.map((typology, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-3.5 rounded-xl bg-orange/10 border border-orange/20 text-orange-light text-xs sm:text-sm"
                        >
                          <ShieldAlert className="w-4 h-4 flex-shrink-0 mt-0.5 text-orange" />
                          <span>{typology}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "outcome" && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xs uppercase font-mono text-green-400 font-bold tracking-wider mb-2">
                        Deliverable & Impact
                      </h4>
                      <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-xs sm:text-sm text-green-300 leading-relaxed">
                        {caseStudy.outcome}
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-panel/60 border border-white/5 text-xs text-muted leading-relaxed">
                      <strong>Audit Note:</strong> All case narratives are presented strictly according to published, generalized RisikoTek case work without disclosing proprietary customer identities or non-public data.
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-white/10 flex items-center justify-between gap-4">
              <button
                onClick={() => {
                  onClose();
                  onOpenDemoModal();
                }}
                className="w-full py-3.5 px-4 rounded-xl bg-orange hover:bg-orange-light text-ink font-bold text-sm tracking-wide transition-all shadow-lg shadow-orange/20 flex items-center justify-center gap-2"
              >
                <span>Inquire About Similar Case Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
