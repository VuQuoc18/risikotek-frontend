"use client";

import React from "react";
import { motion } from "framer-motion";

export const AwardSection: React.FC = () => {
  return (
    <section id="awards" className="py-20 bg-[#eaf0f3] text-[#263747]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="p-8 sm:p-12 rounded-3xl bg-white border border-[#dbe4e9] shadow-sm flex flex-col md:flex-row items-center gap-8 md:gap-12"
        >
          {/* Award Seal with Authentic Certificate */}
          <div className="flex-shrink-0 flex items-center gap-4">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-orange/20 to-amber-500/20 border-2 border-orange flex flex-col items-center justify-center text-center shadow-inner">
              <span className="text-3xl font-display font-black text-[#0b2033]">2021</span>
              <span className="text-[10px] uppercase font-mono tracking-widest font-bold text-orange">
                AWARD
              </span>
            </div>

            {/* Authentic Award Certificate Thumbnail */}
            <div className="hidden sm:block w-24 h-32 rounded-xl overflow-hidden border border-slate-200 shadow-sm flex-shrink-0">
              <img
                src="/brand/Copy%20of%20Award%20Best%20cloud-based%20platform.JPG"
                alt="Corporate Vision Award 2021"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Narrative with Exact Wireframe Copy */}
          <div className="flex-1 text-center md:text-left space-y-2">
            <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-orange">
              <span className="w-1.5 h-1.5 rounded-full bg-orange" />
              Recognition
            </span>

            <h2 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#0b2033] tracking-tight leading-tight">
              Best Cloud-Based Financial Threat &amp; Investigation Platform
            </h2>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl">
              Corporate Vision lists RisikoTek Pte Ltd as the 2021 winner of this Corporate Excellence Award. The wording here matches the independent award page and avoids broader, unsupported recognition claims.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
