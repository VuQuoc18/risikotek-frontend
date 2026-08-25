"use client";

import React from "react";
import { ShieldCheck, MapPin, Award, CheckCircle } from "lucide-react";

export const TrustStrip: React.FC = () => {
  return (
    <section className="relative py-7 bg-white text-slate-800 border-b border-[#dce4e8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-center">
          {/* Main Trust Lead */}
          <div className="space-y-1">
            <h3 className="font-display font-bold text-base text-[#0b2033] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-orange flex-shrink-0" />
              <span>Evidence, not empty claims.</span>
            </h3>
            <p className="text-xs text-slate-600 leading-snug">
              Every factual statement in this prototype is mapped to a source ledger.
            </p>
          </div>

          {/* Metric 1 */}
          <div className="flex items-center gap-3.5 pl-0 lg:pl-6 lg:border-l border-[#dce4e8]">
            <span className="text-3xl font-display font-black text-[#0b2033] tracking-tight">
              40+
            </span>
            <span className="text-xs text-slate-600 leading-tight">
              years of collective experience stated on the current site
            </span>
          </div>

          {/* Metric 2 */}
          <div className="flex items-center gap-3.5 pl-0 lg:pl-6 lg:border-l border-[#dce4e8]">
            <span className="text-3xl font-display font-black text-[#0b2033] tracking-tight">
              4
            </span>
            <span className="text-xs text-slate-600 leading-tight">
              office locations listed: Singapore, Australia, UAE, Vietnam
            </span>
          </div>

          {/* Metric 3 */}
          <div className="flex items-center gap-3.5 pl-0 lg:pl-6 lg:border-l border-[#dce4e8]">
            <span className="text-3xl font-display font-black text-[#0b2033] tracking-tight text-orange">
              2021
            </span>
            <span className="text-xs text-slate-600 leading-tight">
              Corporate Vision award independently verified
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
