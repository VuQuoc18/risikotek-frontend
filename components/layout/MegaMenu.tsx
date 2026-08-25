"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NavCategory } from "@/data/navigation";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { ChevronRight } from "lucide-react";

interface MegaMenuProps {
  category: NavCategory | null;
  isOpen: boolean;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ category, isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && category && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.98 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-full left-1/2 -translate-x-1/2 w-[92vw] max-w-5xl mt-2 p-6 rounded-2xl bg-navy-800/95 backdrop-blur-2xl border border-white/10 shadow-2xl shadow-ink/80 z-50 overflow-hidden"
          onMouseLeave={onClose}
        >
          {/* Subtle background glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-orange/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan animate-pulse" />
                <h4 className="text-xs uppercase tracking-widest font-bold text-cyan">
                  {category.title} Capabilities & Ecosystem
                </h4>
              </div>
              <span className="text-xs text-muted">RisikoTek Intelligence Architecture</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {category.items.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  onClick={onClose}
                  className="group relative flex items-start gap-4 p-3.5 rounded-xl bg-navy-700/40 hover:bg-navy-700/80 border border-white/5 hover:border-cyan/30 transition-all duration-200"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-panel/80 flex items-center justify-center text-cyan group-hover:text-white group-hover:bg-cyan/20 transition-colors border border-white/5">
                    <DynamicIcon name={item.iconName} className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold text-white group-hover:text-cyan transition-colors truncate">
                        {item.title}
                      </span>
                      {item.badge && (
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-orange/20 text-orange-light border border-orange/30">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-cyan group-hover:translate-x-0.5 transition-all flex-shrink-0 self-center" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
