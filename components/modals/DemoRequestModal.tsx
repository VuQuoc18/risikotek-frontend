"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShieldCheck, CheckCircle, Send, ArrowRight, Lock, Building, Mail, User, Briefcase } from "lucide-react";

interface DemoRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DemoRequestModal: React.FC<DemoRequestModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    organization: "",
    role: "",
    interest: "AMALIA Software Platform Demo",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      fullName: "",
      email: "",
      organization: "",
      role: "",
      interest: "AMALIA Software Platform Demo",
      message: "",
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-ink/85 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl rounded-2xl bg-navy-900 border border-white/15 p-6 sm:p-8 shadow-2xl shadow-ink/90 overflow-hidden z-10 my-8"
          >
            {/* Top Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-muted hover:text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {!isSubmitted ? (
              <div>
                {/* Header */}
                <div className="mb-6 pr-8">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan/15 text-cyan text-xs font-mono font-bold border border-cyan/30">
                      CONFIDENTIAL INQUIRY
                    </span>
                  </div>
                  <h3 className="font-display font-black text-2xl text-white">
                    Request a Consultation
                  </h3>
                  <p className="text-xs sm:text-sm text-muted mt-1">
                    Connect with RisikoTek directors to discuss AMALIA deployment or active case advisory.
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="e.g. Sarah Jenkins"
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-navy-950/80 border border-white/10 text-white text-xs placeholder:text-muted/60 focus:outline-none focus:border-cyan transition-colors"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                        Institutional Email *
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="s.jenkins@bank.com"
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-navy-950/80 border border-white/10 text-white text-xs placeholder:text-muted/60 focus:outline-none focus:border-cyan transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Organization */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                        Organization / Agency *
                      </label>
                      <div className="relative">
                        <Building className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={formData.organization}
                          onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                          placeholder="Bank / Authority / Firm"
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-navy-950/80 border border-white/10 text-white text-xs placeholder:text-muted/60 focus:outline-none focus:border-cyan transition-colors"
                        />
                      </div>
                    </div>

                    {/* Role */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                        Role / Title
                      </label>
                      <div className="relative">
                        <Briefcase className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={formData.role}
                          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                          placeholder="Head of AML / Lead Investigator"
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-navy-950/80 border border-white/10 text-white text-xs placeholder:text-muted/60 focus:outline-none focus:border-cyan transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Primary Interest */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                      Primary Area of Interest
                    </label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-navy-950/80 border border-white/10 text-white text-xs focus:outline-none focus:border-cyan transition-colors"
                    >
                      <option value="AMALIA Software Platform Demo">AMALIA Software Platform Demo</option>
                      <option value="Active Forensic Investigation">Active Forensic Investigation & Asset Tracing</option>
                      <option value="Trade-Based Money Laundering (TBML)">Trade-Based Money Laundering (TBML) Analysis</option>
                      <option value="Sanctions 50% Rule & Evasion Screening">Sanctions 50% Rule & Evasion Screening</option>
                      <option value="Institutional Practitioner Training">Institutional Practitioner Training</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                      Case Context / Inquiries (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Briefly describe your analytical scope or target timelines..."
                      className="w-full p-3.5 rounded-xl bg-navy-950/80 border border-white/10 text-white text-xs placeholder:text-muted/60 focus:outline-none focus:border-cyan transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-4 rounded-xl bg-orange hover:bg-orange-light text-ink font-bold text-sm tracking-wide transition-all shadow-lg shadow-orange/20 flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Transmitting Inquiry...</span>
                      ) : (
                        <>
                          <span>Submit Consultation Request</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-center gap-2 text-[11px] text-muted pt-1">
                    <Lock className="w-3 h-3 text-cyan" />
                    <span>Protected by non-disclosure & strict privacy protocols</span>
                  </div>
                </form>
              </div>
            ) : (
              <div className="py-8 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-green-500/20 border border-green-500/30 text-green-400 flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="font-display font-black text-2xl text-white">
                  Consultation Request Received
                </h3>
                <p className="text-sm text-gray-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-white">{formData.fullName}</strong>. Your inquiry regarding <span className="text-cyan">{formData.interest}</span> has been logged. A senior RisikoTek practitioner will reach out to <strong className="text-white">{formData.email}</strong> within 24 business hours.
                </p>
                <div className="pt-4">
                  <button
                    onClick={handleReset}
                    className="px-6 py-2.5 rounded-xl bg-panel hover:bg-navy-700 text-white text-xs font-semibold border border-white/10 transition-colors"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
