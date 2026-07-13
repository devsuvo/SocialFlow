'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Gift, Mail, CheckCircle2 } from 'lucide-react';

export default function ExitIntentLeadCapture() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // Trigger if cursor goes above the viewport top edge
      if (e.clientY < 5) {
        const hasTriggered = sessionStorage.getItem('socialflow-exit-triggered');
        if (!hasTriggered) {
          setIsOpen(true);
          sessionStorage.setItem('socialflow-exit-triggered', 'true');
        }
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail('');
    setTimeout(() => setIsOpen(false), 2500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        />

        {/* Lead Capture Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-md overflow-hidden rounded-3xl shadow-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 p-8 text-center text-slate-800 dark:text-slate-100"
        >
          {/* Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <X className="w-4 h-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" />
          </button>

          {/* Icon */}
          <div className="mx-auto p-4 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-500 w-fit mb-6">
            <Gift className="w-8 h-8 animate-bounce" />
          </div>

          <span className="text-[10px] font-bold tracking-widest text-violet-600 dark:text-violet-400 uppercase">
            {"Wait! Before you leave..."}
          </span>

          <h3 className="text-xl sm:text-2xl font-black font-display tracking-tight text-slate-900 dark:text-slate-100 mt-2">
            {"Get our free 2026 Social Growth Playbook"}
          </h3>

          <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 leading-relaxed max-w-xs mx-auto">
            {"We compiled the exact copywriting blueprints, scheduling hacks, and visual templates used by Aura Media to drive 10M+ views."}
          </p>

          <div className="mt-8">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubscribe}
                  className="space-y-3"
                >
                  <div className="flex items-center p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus-within:border-violet-500 transition">
                    <Mail className="w-4 h-4 text-slate-400 ml-2" />
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-transparent border-0 outline-none focus:ring-0 text-xs px-3 text-slate-900 dark:text-white"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-violet-500/10 cursor-pointer transition"
                  >
                    Send My Playbook Instantly
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-500 text-xs font-bold flex flex-col gap-2 items-center"
                >
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <span>Brilliant! Check your inbox for the PDF.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-6 flex justify-center items-center gap-1.5 text-[10px] text-slate-400 font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>Join 12,000+ newsletter subscribers</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
