'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { XCircle, CheckCircle, Clock, Zap, Users, AlertTriangle, RefreshCw, BarChart } from 'lucide-react';

export default function ProblemSolution() {
  const [activeTab, setActiveTab] = useState<'problem' | 'solution'>('solution');

  const painPoints = [
    {
      title: 'Fragmented Tab Chaos',
      desc: 'Logging in and out of 8 different platform dashboards to schedule standard daily content.',
      icon: <AlertTriangle className="w-5 h-5 text-red-500" />
    },
    {
      title: 'Manual Alarm Triggers',
      desc: 'Waking up at midnight to hit "Publish" on a timezone-specific promotional campaign.',
      icon: <Clock className="w-5 h-5 text-red-500" />
    },
    {
      title: 'Approval Spreadsheet Nightmares',
      desc: 'Chasing clients over WhatsApp, Slack, and endless emails to approve a single image asset.',
      icon: <Users className="w-5 h-5 text-red-500" />
    },
    {
      title: 'Flying Blind on Performance',
      desc: 'Manually copy-pasting numbers into Excel sheets to compute engagement or brand ROI.',
      icon: <BarChart className="w-5 h-5 text-red-500" />
    }
  ];

  const valuePoints = [
    {
      title: 'Centralized Dashboard',
      desc: 'Connect every major account in one secure dashboard. Plan, write, and authorize in 3 clicks.',
      icon: <Zap className="w-5 h-5 text-emerald-500" />
    },
    {
      title: 'Auto-Pilot Automation',
      desc: 'Queue content weeks in advance. Let SocialFlow auto-publish exactly at your highest engagement windows.',
      icon: <RefreshCw className="w-5 h-5 text-emerald-500" />
    },
    {
      title: 'Clean Approval Flows',
      desc: 'Invite clients & teammates directly. Let them review drafts, add inline comments, and click "Approve" securely.',
      icon: <Users className="w-5 h-5 text-emerald-500" />
    },
    {
      title: 'Unified Executive Reports',
      desc: 'Instant consolidated analytics reporting with PDF exports ready for clients and management teams.',
      icon: <BarChart className="w-5 h-5 text-emerald-500" />
    }
  ];

  return (
    <section className="py-24 bg-white dark:bg-bg-dark border-b border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            A Better Way To Grow
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-slate-900 dark:text-slate-100 mt-3">
            Stop juggling tabs. Start growing smarter.
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
            {"Managing organic growth shouldn't feel like a full-time system administration role. Here is how SocialFlow shifts your workflows from chaotic to automated."}
          </p>

          {/* Interactive Mobile Toggles */}
          <div className="flex items-center justify-center mt-8 md:hidden">
            <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
              <button
                onClick={() => setActiveTab('problem')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                  activeTab === 'problem'
                    ? 'bg-red-500 text-white shadow'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-300'
                }`}
              >
                The Old Messy Way
              </button>
              <button
                onClick={() => setActiveTab('solution')}
                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                  activeTab === 'solution'
                    ? 'bg-violet-600 text-white shadow'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-300'
                }`}
              >
                The SocialFlow Way
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Side-by-Side Grid */}
        <div className="hidden md:grid grid-cols-2 gap-10">
          {/* Problem Side */}
          <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/80">
            <div className="flex items-center gap-3 mb-6">
              <XCircle className="w-6 h-6 text-red-500 shrink-0 animate-pulse" />
              <h3 className="text-xl font-bold font-display text-slate-800 dark:text-slate-200">
                The Manual Spreadsheet Method
              </h3>
            </div>
            <div className="space-y-6">
              {painPoints.map((point, index) => (
                <div key={index} className="flex gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-red-500/5 hover:border-red-500/10 transition group">
                  <div className="p-2 h-fit rounded-xl bg-red-50 dark:bg-red-950/10 text-red-500 shrink-0">
                    {point.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-900 dark:text-slate-100 group-hover:text-red-500 transition duration-200">
                      {point.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      {point.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Solution Side */}
          <div className="p-8 rounded-3xl bg-gradient-to-br from-violet-50/50 via-white to-cyan-50/20 dark:from-violet-950/5 dark:via-slate-900 dark:to-cyan-950/5 border border-violet-500/10 shadow-lg shadow-violet-500/5">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-6 h-6 text-emerald-500 shrink-0" />
              <h3 className="text-xl font-bold font-display text-slate-900 dark:text-slate-100">
                The Automated SocialFlow Method
              </h3>
            </div>
            <div className="space-y-6">
              {valuePoints.map((point, index) => (
                <div key={index} className="flex gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900/60 border border-emerald-500/5 hover:border-emerald-500/15 transition group">
                  <div className="p-2 h-fit rounded-xl bg-emerald-50 dark:bg-emerald-950/10 text-emerald-500 shrink-0">
                    {point.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-900 dark:text-slate-100 group-hover:text-emerald-500 transition duration-200">
                      {point.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      {point.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Responsive Mobile Tabbed Rendering */}
        <div className="md:hidden">
          <AnimatePresence mode="wait">
            {activeTab === 'problem' ? (
              <motion.div
                key="problems"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800"
              >
                <div className="space-y-4">
                  {painPoints.map((point, index) => (
                    <div key={index} className="flex gap-3 p-3 rounded-xl bg-white dark:bg-slate-900">
                      <div className="p-1.5 h-fit rounded-lg bg-red-50 dark:bg-red-950/10 text-red-500">
                        {point.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-slate-900 dark:text-slate-100">{point.title}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{point.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="solutions"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-violet-50/50 via-white to-cyan-50/20 dark:from-violet-950/5 dark:via-slate-900 dark:to-cyan-950/5 border border-violet-500/10"
              >
                <div className="space-y-4">
                  {valuePoints.map((point, index) => (
                    <div key={index} className="flex gap-3 p-3 rounded-xl bg-white dark:bg-slate-900/60">
                      <div className="p-1.5 h-fit rounded-lg bg-emerald-50 dark:bg-emerald-950/10 text-emerald-500">
                        {point.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-slate-900 dark:text-slate-100">{point.title}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{point.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
