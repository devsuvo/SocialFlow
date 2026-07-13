'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, Mail, CheckCircle2 } from 'lucide-react';

export default function FinalCTA() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="relative py-28 bg-slate-900 border-b border-slate-800 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-violet-600/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-10">
        
        {/* Visual Badge */}
        <div className="mx-auto p-2 bg-white/5 border border-white/10 rounded-2xl w-fit flex items-center gap-2 text-violet-300 text-xs font-bold px-4 tracking-wide shadow-inner">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span>Launch Offer: Get 2 Months Free on Annual Plans</span>
        </div>

        {/* Content */}
        <div className="max-w-3xl mx-auto space-y-5">
          <h2 className="text-4xl sm:text-5xl font-black font-display text-white tracking-tight leading-none">
            Start Scheduling Smarter Today.
          </h2>
          <p className="text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Join over 48,000 creators, marketers, and agencies who use SocialFlow to automate scheduling, generate captions with Gemini AI, and consolidate performance reporting.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 max-w-md mx-auto pt-4">
          <button
            onClick={() => {
              const el = document.getElementById('pricing');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto py-3 px-8 bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm rounded-xl transition duration-300 shadow-xl shadow-violet-500/20 cursor-pointer"
          >
            Start Free Trial
          </button>
          <button
            onClick={() => {
              const el = document.getElementById('demo-section');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto py-3 px-8 bg-slate-800 hover:bg-slate-700/80 text-white font-semibold text-sm border border-slate-700 rounded-xl transition duration-300 cursor-pointer"
          >
            Book Live Demo
          </button>
        </div>

        {/* Email Newsletter lead capture */}
        <div className="max-w-md mx-auto pt-8">
          <AnimatePresence mode="wait">
            {!subscribed ? (
              <motion.form
                key="sub-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubscribe}
                className="flex items-center p-1.5 bg-white/5 border border-white/10 rounded-2xl focus-within:border-violet-500 transition duration-300"
              >
                <Mail className="w-4 h-4 text-slate-500 ml-3 shrink-0" />
                <input
                  type="email"
                  placeholder="Enter your email to receive Marketing tips..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border-0 outline-none focus:ring-0 text-xs text-white placeholder-slate-500 px-3 py-1.5"
                  required
                />
                <button
                  type="submit"
                  className="py-2 px-4 bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs rounded-xl transition shrink-0 cursor-pointer"
                >
                  Join Newsletter
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="sub-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center gap-2 text-emerald-400 text-xs font-bold"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Excellent! You have joined SocialFlow Insights. Check your inbox soon.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* bullet validations */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 pt-6 text-[11px] text-slate-500 font-medium">
          <span className="flex items-center gap-1.5">✓ 14-day free trial on all plans</span>
          <span className="flex items-center gap-1.5">✓ No credit card required</span>
          <span className="flex items-center gap-1.5">✓ Cancel or switch anytime</span>
        </div>

      </div>
    </section>
  );
}
