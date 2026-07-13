'use client';

import React from 'react';
import { motion } from 'motion/react';
import { 
  Key, Sparkles, Calendar, Users, Send, BarChart2, ChevronRight 
} from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Connect Social Accounts',
      desc: 'Connect Instagram, LinkedIn, X, TikTok, Facebook, or Pinterest profiles in one click.',
      icon: <Key className="w-5 h-5 text-violet-500" />
    },
    {
      num: '02',
      title: 'Create Content & Media',
      desc: 'Draft content directly or leverage our Gemini AI copywriting assistant to write hooks.',
      icon: <Sparkles className="w-5 h-5 text-cyan-500" />
    },
    {
      num: '03',
      title: 'Visual Drag & Drop Schedule',
      desc: 'Drop scheduled cards into calendar rows or auto-queue into the highest engagement windows.',
      icon: <Calendar className="w-5 h-5 text-emerald-500" />
    },
    {
      num: '04',
      title: 'Collaborate & Approvals',
      desc: 'Verify drafts, receive feedback, or request custom verification flags from teammates and clients.',
      icon: <Users className="w-5 h-5 text-pink-500" />
    },
    {
      num: '05',
      title: 'Auto-Publish Everywhere',
      desc: 'Our enterprise pipelines auto-publish carousels, videos, threads, or posts at the exact millisecond scheduled.',
      icon: <Send className="w-5 h-5 text-amber-500" />
    },
    {
      num: '06',
      title: 'Analyze & Grow Performance',
      desc: 'Inspect weekly consolidated metrics to double-down on copy themes that drive client leads.',
      icon: <BarChart2 className="w-5 h-5 text-red-500" />
    }
  ];

  return (
    <section className="py-24 bg-slate-50 dark:bg-bg-dark border-b border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-slate-900 dark:text-slate-100 mt-3">
            Streamline your publishing pipeline in 6 steps
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
            Zero configurations, zero complex code. Get your entire team connected, writing, and auto-publishing in minutes.
          </p>
        </div>

        {/* Step Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className="relative p-6 sm:p-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm hover:shadow-md transition duration-300 group overflow-hidden"
            >
              {/* background step counter indicator */}
              <div className="absolute top-4 right-4 text-7xl font-black font-display text-slate-50 dark:text-slate-800/40 select-none pointer-events-none group-hover:scale-110 group-hover:text-violet-500/10 transition-all duration-300">
                {step.num}
              </div>

              {/* Icon */}
              <div className="p-3 bg-slate-50 dark:bg-slate-800 w-fit rounded-2xl group-hover:scale-105 transition duration-300">
                {step.icon}
              </div>

              <div className="mt-6 relative z-10">
                <h3 className="font-bold font-display text-base text-slate-900 dark:text-slate-100">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              {/* Connecting indicators for desktop */}
              {idx < 5 && (
                <ChevronRight className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 dark:text-slate-700 z-10" />
              )}
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
