'use client';

import React from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, Play, Calendar, Send, BarChart2, MessageCircle, 
  ArrowRight, Instagram, Linkedin, Twitter, Facebook
} from 'lucide-react';

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative pt-32 pb-24 overflow-hidden bg-bg-light dark:bg-bg-dark border-b border-slate-100 dark:border-slate-900">
      {/* Premium Ambient Background Shapes */}
      <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[600px] sm:w-[900px] h-[400px] sm:h-[600px] bg-radial from-violet-600/10 via-transparent to-transparent blur-[120px] pointer-events-none" />
      <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-cyan-500/5 blur-[90px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Announcement Bar */}
        <div className="flex justify-center mb-8">
          <button
            onClick={() => handleScrollTo('demo-section')}
            className="group flex items-center gap-2 p-1.5 px-4 bg-white/70 hover:bg-white dark:bg-slate-900/60 dark:hover:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-full shadow-sm hover:shadow-md transition duration-300 cursor-pointer"
          >
            <span className="flex h-2 w-2 rounded-full bg-violet-600 animate-ping" />
            <span className="text-[11px] font-bold tracking-wide uppercase text-violet-600 dark:text-violet-400">New Feature</span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 border-l border-slate-200 dark:border-slate-800 pl-2">
              AI Content Calendar & Auto Caption Generator
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-display text-slate-900 dark:text-white tracking-tight leading-none">
              Manage Every Social Channel from{' '}
              <span className="bg-gradient-to-r from-violet-600 via-violet-500 to-cyan-500 bg-clip-text text-transparent">
                One Workspace.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Schedule posts, collaborate with your team, analyze performance, and grow your audience across every major social media platform from our unified scheduler dashboard.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={() => handleScrollTo('pricing')}
                className="w-full sm:w-auto py-3.5 px-8 bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm rounded-xl transition duration-300 shadow-xl shadow-violet-500/25 cursor-pointer"
              >
                Start Free Trial
              </button>
              <button
                onClick={() => handleScrollTo('demo-section')}
                className="w-full sm:w-auto py-3.5 px-8 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 font-bold text-sm rounded-xl flex items-center justify-center gap-2 transition duration-300 shadow-sm cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current text-violet-600" />
                <span>Watch Demo / Live Editor</span>
              </button>
            </div>

            {/* Feature lists tags */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 pt-6 text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
              <span className="flex items-center gap-1.5">✓ Content Calendar</span>
              <span className="flex items-center gap-1.5">✓ Post Scheduler</span>
              <span className="flex items-center gap-1.5">✓ AI Caption Writer</span>
              <span className="flex items-center gap-1.5">✓ Team Approvals</span>
            </div>
          </div>

          {/* Hero Right Visual Column */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            {/* Visual containment Frame */}
            <div className="relative aspect-square max-w-[450px] mx-auto flex items-center justify-center">
              
              {/* Central Glowing Shield element */}
              <div className="absolute w-[240px] h-[240px] bg-gradient-to-tr from-violet-600/20 to-cyan-500/20 rounded-full blur-[40px] animate-pulse" />

              {/* Floating Instagram Card */}
              <motion.div
                initial={{ opacity: 0, x: -30, y: -40 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute top-10 left-0 w-[200px] p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-1.5 rounded-lg bg-pink-500/10 text-pink-500">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-900 dark:text-slate-100">Instagram Feed</span>
                </div>
                <div className="aspect-video rounded-lg overflow-hidden bg-slate-200 mb-2">
                  <img src="https://picsum.photos/seed/insta/300/200" alt="Insta Post" className="object-cover w-full h-full" />
                </div>
                <div className="h-1.5 w-1/2 bg-slate-200 dark:bg-slate-800 rounded" />
                <div className="h-1.5 w-3/4 bg-slate-150 dark:bg-slate-850 rounded mt-1.5" />
              </motion.div>

              {/* Floating LinkedIn Card */}
              <motion.div
                initial={{ opacity: 0, x: 30, y: -20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="absolute top-1/4 right-0 w-[220px] p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-blue-600/10 text-blue-600">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-900 dark:text-slate-100">LinkedIn Post</span>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                </div>
                <p className="text-[10px] text-slate-500 leading-normal">
                  {"\"Our business reached new heights. Thrilled to share the dynamic report from today...\""}
                </p>
                <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-[9px] text-violet-500 font-bold">Auto-Queue Active</span>
                  <span className="text-[9px] text-slate-400">11:15 AM</span>
                </div>
              </motion.div>

              {/* Floating Twitter Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute bottom-8 left-10 w-[210px] p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-center gap-2 mb-2.5">
                  <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500">
                    <Twitter className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-900 dark:text-slate-100">X Thread #1</span>
                </div>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  Plan, schedule, and automate across every social channel from our unified calendar workspace! 🚀
                </p>
              </motion.div>

              {/* Little Floating KPI Metrics Bubble */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.45 }}
                className="absolute bottom-20 right-6 p-3 rounded-xl bg-violet-600 text-white shadow-lg flex items-center gap-2 text-[10px] font-bold border border-violet-500"
              >
                <BarChart2 className="w-3.5 h-3.5" />
                <span>+480% Reach Growth</span>
              </motion.div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
