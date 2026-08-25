"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navigationData, NavCategory } from "@/data/navigation";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { X, ChevronDown, ArrowRight, Shield } from "lucide-react";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenDemoModal: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ isOpen, onClose, onOpenDemoModal }) => {
  const [expandedCategory, setExpandedCategory] = useState<string | null>("Platform");

  const toggleCategory = (title: string) => {
    setExpandedCategory(expandedCategory === title ? null : title);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-ink/80 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-[85vw] max-w-md bg-navy-900 border-l border-white/10 p-6 flex flex-col justify-between overflow-y-auto shadow-2xl"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-orange flex items-center justify-center text-ink font-black text-sm">
                    RT
                  </div>
                  <span className="font-display font-black text-lg tracking-wider text-white">
                    RISIKOTEK
                  </span>
                </div>
                <button
                  onClick={onClose}
                  className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-muted hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Accordion */}
              <div className="py-6 space-y-3">
                {navigationData.map((category: NavCategory) => {
                  const isExpanded = expandedCategory === category.title;
                  return (
                    <div key={category.title} className="rounded-xl bg-white/[0.03] border border-white/5 overflow-hidden">
                      <button
                        onClick={() => toggleCategory(category.title)}
                        className="w-full flex items-center justify-between p-4 text-left font-display font-semibold text-white hover:text-cyan transition-colors"
                      >
                        <span>{category.title}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-muted transition-transform duration-200 ${
                            isExpanded ? "rotate-180 text-cyan" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="px-4 pb-4 space-y-2 border-t border-white/5 pt-3"
                          >
                            {category.items.map((subItem, idx) => (
                              <a
                                key={idx}
                                href={subItem.href}
                                onClick={onClose}
                                className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-white/5 transition-colors"
                              >
                                <div className="p-1.5 rounded-md bg-panel text-cyan">
                                  <DynamicIcon name={subItem.iconName} className="w-4 h-4" />
                                </div>
                                <div>
                                  <div className="text-sm font-medium text-white flex items-center gap-1.5">
                                    {subItem.title}
                                    {subItem.badge && (
                                      <span className="text-[9px] px-1.5 py-0.2 rounded bg-orange/20 text-orange-light">
                                        {subItem.badge}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs text-muted leading-tight mt-0.5 line-clamp-1">
                                    {subItem.description}
                                  </p>
                                </div>
                              </a>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-white/10 space-y-3">
              <button
                onClick={() => {
                  onClose();
                  onOpenDemoModal();
                }}
                className="w-full py-3.5 px-4 rounded-xl bg-orange hover:bg-orange-light text-ink font-bold text-sm tracking-wide transition-all shadow-lg shadow-orange/20 flex items-center justify-center gap-2"
              >
                <span>Request Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="flex items-center justify-center gap-2 text-xs text-muted">
                <Shield className="w-3.5 h-3.5 text-cyan" />
                <span>Enterprise Investigation Ready</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
