'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Users, Send, Star, Trophy, ArrowUpRight } from 'lucide-react';

export default function TrustedBy() {
  const stats = [
    { label: 'Active Creators & Teams', value: '48,200+', icon: <Users className="w-5 h-5 text-violet-500" />, suffix: 'globally' },
    { label: 'Posts Scheduled', value: '14.2M+', icon: <Send className="w-5 h-5 text-cyan-500" />, suffix: 'auto-published' },
    { label: 'Satisfaction Rating', value: '4.95/5', icon: <Star className="w-5 h-5 fill-amber-400 text-amber-400" />, suffix: 'from 2k+ reviews' },
    { label: 'Avg. Traffic Growth', value: '185%', icon: <Trophy className="w-5 h-5 text-emerald-500" />, suffix: 'within 90 days' },
  ];

  const brands = [
    { name: 'Aura Media', type: 'Agency' },
    { name: 'Vortex Co.', type: 'E-commerce' },
    { name: 'Kreator', type: 'Creator Hub' },
    { name: 'ByteTech', type: 'Enterprise' },
    { name: 'Nova Marketing', type: 'Agency' },
    { name: 'Forte Fashion', type: 'Brand' },
    { name: 'Solara', type: 'E-commerce' },
    { name: 'Ascent Studios', type: 'Creative' },
  ];

  return (
    <section className="py-20 border-t border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Trusted by Elite Brands, Marketers & Agencies
          </p>
        </div>

        {/* Endless Logo Marquee */}
        <div className="relative flex items-center w-full overflow-hidden py-4 mask-gradient">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg-light to-transparent dark:from-bg-dark z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg-light to-transparent dark:from-bg-dark z-10 pointer-events-none" />

          <div className="flex gap-16 shrink-0 animate-marquee whitespace-nowrap min-w-full">
            {[...brands, ...brands].map((brand, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-300 transition-colors duration-200"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-violet-500/20 dark:bg-violet-500/10 border border-violet-500" />
                <span className="font-display font-semibold text-lg tracking-tight">
                  {brand.name}
                </span>
                <span className="text-[10px] uppercase tracking-wider font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                  {brand.type}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className="relative p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition duration-300 group"
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 group-hover:scale-105 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                  <span>+12.4% MoM</span>
                  <ArrowUpRight className="w-3 h-3" />
                </div>
              </div>
              <div className="mt-6">
                <div className="text-3xl font-bold tracking-tight font-display text-slate-900 dark:text-slate-100">
                  {stat.value}
                </div>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-1">
                  {stat.label}
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                  {stat.suffix}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
