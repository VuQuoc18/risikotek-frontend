"use client";

import React from "react";
import { ArrowUp } from "lucide-react";

interface FooterProps {
  onOpenDemoModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDemoModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#05101a] text-[#a2b4c1] border-t border-white/10 pt-16 pb-12 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Brand Column with Official Logo */}
          <div className="lg:col-span-1 space-y-4">
            <a href="#" className="flex items-center gap-3">
              <div className="relative h-8 w-36 flex items-center">
                <img
                  src="/brand/1%20Logo/RisikoTek%20Logo_white.png"
                  alt="RisikoTek"
                  className="h-7 w-auto object-contain"
                />
              </div>
            </a>
            <p className="text-xs text-[#a2b4c1] leading-relaxed">
              RisikoTek is a financial crime detection software and services company. Its AMALIA platform supports plain-English data analysis, network analysis, entity resolution, sanctions investigations, typology-led detection and case collaboration.
            </p>
            <p className="text-[11px] text-[#7a8f9f] italic">
              This is a factual-content prototype. Conceptual visuals are not product screenshots. Forms are not connected.
            </p>
          </div>

          {/* Column 1: Platform */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">
              Platform
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#a2b4c1]">
              <li>
                <a href="#platform" className="hover:text-white transition-colors">
                  AMALIA
                </a>
              </li>
              <li>
                <a href="#domains" className="hover:text-white transition-colors">
                  Network intelligence
                </a>
              </li>
              <li>
                <a href="#domains" className="hover:text-white transition-colors">
                  Trade intelligence
                </a>
              </li>
              <li>
                <a href="#domains" className="hover:text-white transition-colors">
                  Sanctions intelligence
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Solutions */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">
              Solutions
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#a2b4c1]">
              <li>
                <a href="#case-studies" className="hover:text-white transition-colors">
                  AML investigations
                </a>
              </li>
              <li>
                <a href="#tbml-spotlight" className="hover:text-white transition-colors">
                  TBML
                </a>
              </li>
              <li>
                <a href="#domains" className="hover:text-white transition-colors">
                  Sanctions screening
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Enhanced due diligence
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">
              Resources
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#a2b4c1]">
              <li>
                <a href="#intelligence-library" className="hover:text-white transition-colors">
                  Intelligence library
                </a>
              </li>
              <li>
                <a href="#case-studies" className="hover:text-white transition-colors">
                  Case studies
                </a>
              </li>
              <li>
                <a href="#awards" className="hover:text-white transition-colors">
                  Source ledger
                </a>
              </li>
              <li>
                <a href="#overview" className="hover:text-white transition-colors">
                  LLM summary
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#a2b4c1]">
              <li>
                <a href="#overview" className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenDemoModal}
                  className="hover:text-white transition-colors text-left"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenDemoModal}
                  className="hover:text-white transition-colors text-left"
                >
                  Report a crime
                </button>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Current website
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7a8f9f]">
          <span>
            © RisikoTek sample website prototype · Prepared for redesign evaluation
          </span>
          <div className="flex items-center gap-6">
            <span>Financial intelligence infrastructure · Software + expert services</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
