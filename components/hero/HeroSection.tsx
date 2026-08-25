"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { AmaliaStageGraph } from "./AmaliaStageGraph";
import { ArrowRight, ShieldCheck, Award, GraduationCap, ChevronRight } from "lucide-react";

interface HeroSectionProps {
  onOpenDemoModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenDemoModal }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX,
        y: e.clientY,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-[#071421] text-white"
    >
      {/* Interactive Mouse Parallax Spotlight Glow - High Opacity on Hover */}
      <div
        className={`pointer-events-none absolute -inset-px transition-opacity duration-300 ${
          isHovered ? "opacity-75" : "opacity-35"
        }`}
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(102, 227, 220, 0.25), transparent 45%), radial-gradient(500px circle at ${mousePos.x - 120}px ${mousePos.y + 120}px, rgba(255, 107, 53, 0.2), transparent 45%)`,
        }}
      />

      {/* Cyber Coordinate Background Grid */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)`,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Ambient Radial Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[850px] h-[550px] bg-gradient-to-b from-[#102b42]/40 via-cyan/5 to-transparent blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headlines and Actions */}
          <div className="lg:col-span-6 space-y-8 text-left">
            {/* Eyebrow badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange/15 border border-orange/30 text-orange-light text-xs font-mono font-semibold tracking-wider uppercase"
            >
              <span className="w-2 h-2 rounded-full bg-orange animate-pulse" />
              <span>Financial crime detection · software + expertise</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1]"
            >
              Financial intelligence infrastructure for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange via-orange-light to-amber-400">
                complex investigations.
              </span>
            </motion.h1>

            {/* Body lead */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-gray-300 leading-relaxed font-normal"
            >
              <strong className="text-white font-semibold">RisikoTek is a financial crime detection software and services company.</strong> Its AMALIA platform helps investigators analyze data in plain English, connect entities and networks, examine sanctions links, apply typology-led rules and collaborate on cases.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#platform"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange to-orange-dark hover:from-orange-light hover:to-orange text-ink font-bold text-sm tracking-wide transition-all shadow-lg shadow-orange/30 hover:shadow-orange/50 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
              >
                <span>See AMALIA in action</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenDemoModal}
                className="px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/15 hover:border-cyan/40 font-semibold text-sm tracking-wide transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
              >
                <span>Talk to an expert</span>
                <ChevronRight className="w-4 h-4 text-cyan" />
              </button>
            </motion.div>

            {/* Micro-proof indicators */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-muted"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan flex-shrink-0" />
                <span>40+ years combined experience stated by RisikoTek</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-orange flex-shrink-0" />
                <span>Training delivered to institutions including INTERPOL</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>2021 Corporate Vision award</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive AMALIA Graph Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 w-full"
          >
            <AmaliaStageGraph />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
