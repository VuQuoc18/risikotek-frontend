"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { navigationData, NavCategory } from "@/data/navigation";
import { MegaMenu } from "./MegaMenu";
import { MobileNav } from "./MobileNav";
import { ChevronDown, Menu, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  onOpenDemoModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDemoModal }) => {
  const [activeCategory, setActiveCategory] = useState<NavCategory | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#071421]/95 backdrop-blur-xl border-b border-white/10 py-3.5 shadow-xl"
          : "bg-[#071421] border-b border-white/10 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Official Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative h-9 w-36 sm:w-44 flex items-center">
            {/* Using official RisikoTek white logo asset */}
            <img
              src="/brand/1%20Logo/RisikoTek%20Logo_white.png"
              alt="RisikoTek"
              className="h-8 w-auto object-contain"
              onError={(e) => {
                // Fallback text if image cannot load
                e.currentTarget.style.display = "none";
              }}
            />
            <span className="font-display font-black text-xl tracking-wider text-white hidden only:block">
              RISIKOTEK
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navigationData.map((category) => {
            const isActive = activeCategory?.title === category.title;
            return (
              <div
                key={category.title}
                className="relative"
                onMouseEnter={() => setActiveCategory(category)}
              >
                <button
                  onClick={() => setActiveCategory(isActive ? null : category)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? "text-cyan bg-white/10"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
                  aria-expanded={isActive}
                >
                  <span>{category.title}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isActive ? "rotate-180 text-cyan" : "text-muted"
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </nav>

        {/* Mega Menu Dropdown */}
        <div
          onMouseLeave={() => setActiveCategory(null)}
          className="hidden lg:block"
        >
          <MegaMenu
            category={activeCategory}
            isOpen={activeCategory !== null}
            onClose={() => setActiveCategory(null)}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <a
            href="#platform"
            className="hidden md:inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-muted hover:text-cyan transition-colors px-3 py-2"
          >
            <span>Explore AMALIA</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={onOpenDemoModal}
            className="px-4 sm:px-5 py-2.5 rounded-xl bg-orange hover:bg-orange-light text-ink font-bold text-xs sm:text-sm tracking-wide transition-all shadow-lg shadow-orange/25 hover:shadow-orange/40 hover:-translate-y-0.5 active:translate-y-0"
          >
            Request a conversation
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileNavOpen(true)}
            className="lg:hidden p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/5"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <MobileNav
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
        onOpenDemoModal={onOpenDemoModal}
      />
    </header>
  );
};
