'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ArrowRight, ArrowLeft, Quote, Heart } from 'lucide-react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const list = [
    {
      name: 'Sarah Jenkins',
      role: 'Growth Lead @ Aura Media',
      handle: '@sarahj_marketing',
      avatar: 'SJ',
      metric: 'Saved 28 hours / week',
      quote: 'Scheduling multi-carousel visual Instagram posts and LinkedIn threads was a nightmare of spreadsheet cross-checking. SocialFlow centralized our approvals and auto-published everything with 99.9% uptime. It has saved our client support pipeline.',
      rating: 5
    },
    {
      name: 'Marcus Vance',
      role: 'E-commerce Creator',
      handle: '@marcus_v_codes',
      avatar: 'MV',
      metric: '+310% Organic Reach Growth',
      quote: 'The AI caption generator on SocialFlow is insane! It drafts channel-specific hooks optimized for the TikTok and X algorithms in 3 seconds. I literally enter the topic, select witty tone, and click queue. Organic sales doubled.',
      rating: 5
    },
    {
      name: 'Elena Rostova',
      role: 'Communications VP @ Forte',
      handle: '@elena_forte',
      avatar: 'ER',
      metric: 'Seamless Multi-Client Sync',
      quote: 'We isolate 12 different brand clients in SocialFlow workspaces. The clients review upcoming post calendars and click approve directly from email links without having to log into our internal dashboard. Highly professional.',
      rating: 5
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % list.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + list.length) % list.length);
  };

  return (
    <section className="py-24 bg-slate-50 dark:bg-bg-dark border-b border-slate-100 dark:border-slate-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Social Proof & Case Studies
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-slate-900 dark:text-slate-100 mt-3">
            What growth marketers say about us
          </h2>
        </div>

        {/* Dynamic Carousel Slide */}
        <div className="relative max-w-4xl mx-auto">
          {/* background quote visual decoration */}
          <Quote className="absolute -top-12 -left-8 w-24 h-24 text-violet-500/5 select-none pointer-events-none" />

          <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none min-h-[320px] flex flex-col justify-between">
            <div className="space-y-6">
              {/* Stars & Metric Badge */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-1">
                  {[...Array(list[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="px-3 py-1 rounded-full bg-violet-600/10 text-violet-600 dark:text-violet-400 font-bold text-xs">
                  {list[activeIndex].metric}
                </span>
              </div>

              {/* Quote text */}
              <p className="text-lg text-slate-700 dark:text-slate-300 italic font-medium leading-relaxed">
                {"\""}{list[activeIndex].quote}{"\""}
              </p>
            </div>

            {/* Author Profile Footer */}
            <div className="flex items-center justify-between gap-4 pt-8 border-t border-slate-100 dark:border-slate-800/80 mt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-violet-600 text-white flex items-center justify-center font-bold text-sm">
                  {list[activeIndex].avatar}
                </div>
                <div>
                  <span className="font-bold text-sm text-slate-900 dark:text-slate-100 block">
                    {list[activeIndex].name}
                  </span>
                  <span className="text-xs text-slate-400 dark:text-slate-500 block">
                    {list[activeIndex].role} &middot; {list[activeIndex].handle}
                  </span>
                </div>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="p-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Global ratings brief */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 max-w-2xl mx-auto p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl">
          <div className="text-center sm:text-left">
            <span className="text-3xl font-black font-display text-slate-900 dark:text-slate-100 block">4.95 / 5</span>
            <span className="text-xs text-slate-400 mt-1 block">Consolidated customer satisfaction</span>
          </div>
          <div className="h-px w-12 bg-slate-200 sm:h-8 sm:w-px hidden sm:block" />
          <div className="text-center sm:text-left">
            <span className="text-3xl font-black font-display text-slate-900 dark:text-slate-100 block">99.9%</span>
            <span className="text-xs text-slate-400 mt-1 block">Uptime and scheduling accuracy guarantee</span>
          </div>
          <div className="h-px w-12 bg-slate-200 sm:h-8 sm:w-px hidden sm:block" />
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 fill-red-500 text-red-500 animate-pulse shrink-0" />
            <span className="text-xs text-slate-500 dark:text-slate-400 font-bold leading-relaxed">
              Loved by 48,000+ creators globally
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
