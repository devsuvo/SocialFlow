'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, Send, Users, BarChart2, Sparkles, MessageCircle, 
  ShieldCheck, Share2, Instagram, Facebook, Linkedin, Twitter, 
  Plus, Check, Eye, ChevronRight, FileText, Image as ImageIcon, Link2
} from 'lucide-react';

interface FeatureItem {
  id: string;
  name: string;
  icon: React.ReactNode;
  desc: string;
}

export default function FeaturesSection() {
  const [activeCategory, setActiveCategory] = useState<'scheduling' | 'ai' | 'inbox' | 'analytics'>('scheduling');
  const [activeFeatureDetail, setActiveFeatureDetail] = useState<string>('calendar');

  const categories = [
    { id: 'scheduling', name: 'Smart Scheduling', icon: <Calendar className="w-4 h-4" />, subtitle: 'Visual planning boards and multi-channel publication' },
    { id: 'ai', name: 'AI & Copywriting', icon: <Sparkles className="w-4 h-4" />, subtitle: 'Gemini-powered creative copywriter and hashtag optimization' },
    { id: 'inbox', name: 'Unified Inbox', icon: <MessageCircle className="w-4 h-4" />, subtitle: 'Direct comment moderation and workflow approvals' },
    { id: 'analytics', name: 'Advanced Analytics', icon: <BarChart2 className="w-4 h-4" />, subtitle: 'Consolidated performance reporting and custom exports' },
  ];

  const categoryFeatures: Record<string, FeatureItem[]> = {
    scheduling: [
      { id: 'calendar', name: 'Content Calendar', desc: 'Drag-and-drop planning board to organize multi-week campaigns visually.', icon: <Calendar className="w-4 h-4" /> },
      { id: 'bulk', name: 'Bulk Post Scheduler', desc: 'Upload CSV spreadsheets containing hundreds of posts to queue them in seconds.', icon: <Send className="w-4 h-4" /> },
      { id: 'channels', name: 'Multi-Channel publishing', desc: 'Simultaneously format and preview posts across Instagram, LinkedIn, X, Threads, and TikTok.', icon: <Share2 className="w-4 h-4" /> },
      { id: 'link', name: 'Link Shortener', desc: 'Auto-shorten links and inject custom UTM codes for micro-conversion tracking.', icon: <Link2 className="w-4 h-4" /> }
    ],
    ai: [
      { id: 'caption', name: 'AI Caption Generator', desc: 'Create unique tailored copy suited for the precise algorithm behavior of each platform.', icon: <Sparkles className="w-4 h-4" /> },
      { id: 'ideas', name: 'AI Content Idea Assistant', desc: 'Input your niche and let Gemini output 10 viral title suggestions and blueprints.', icon: <FileText className="w-4 h-4" /> },
      { id: 'hashtags', name: 'Hashtag Recommendation', desc: 'Analyze image metadata and content body to fetch low-competition tags.', icon: <Plus className="w-4 h-4" /> },
      { id: 'media', name: 'Asset Media Manager', desc: 'Store high-res promotional templates, raw assets, and Canva designs directly.', icon: <ImageIcon className="w-4 h-4" /> }
    ],
    inbox: [
      { id: 'collaboration', name: 'Client Workspaces', desc: 'Isolate client brands with clean workspace portals for safe permission bounds.', icon: <Users className="w-4 h-4" /> },
      { id: 'workflows', name: 'Approval Workflows', desc: 'Require draft verification from senior editors before standard posts auto-publish.', icon: <ShieldCheck className="w-4 h-4" /> },
      { id: 'comments', name: 'Comment Management', desc: 'A unified feed to read, filter, flag, and reply to comments in one browser tab.', icon: <MessageCircle className="w-4 h-4" /> }
    ],
    analytics: [
      { id: 'reports', name: 'Performance Reports', desc: 'Generate visual PDF summaries displaying engagement metrics, follower gains, and reach.', icon: <BarChart2 className="w-4 h-4" /> },
      { id: 'competitors', name: 'Competitor Tracking', desc: 'Monitor competitor follower counts and copy themes with smart comparative trackers.', icon: <Eye className="w-4 h-4" /> },
      { id: 'heatmaps', name: 'Engagement Heatmaps', desc: 'Visualize when your precise followers are actively scrolling to find optimal posting hours.', icon: <Calendar className="w-4 h-4" /> }
    ]
  };

  // Mock mini previews for interactive states
  const renderInteractivePreview = () => {
    switch (activeCategory) {
      case 'scheduling':
        return (
          <div className="p-6 bg-slate-950 text-slate-100 rounded-2xl border border-slate-800 font-mono text-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Calendar className="w-3.5 h-3.5 text-violet-400" />
                <span>Multi-Platform Calendar Preview</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-violet-500/10 text-violet-400 text-[10px]">Active</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-[10px]">
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <div className="flex items-center justify-between text-slate-500 mb-1">
                  <span>Instagram Draft</span>
                  <Instagram className="w-3.5 h-3.5 text-pink-500" />
                </div>
                <p className="line-clamp-2">{"\"🚀 Big announcement coming tomorrow! Check our bio.\""}</p>
                <div className="mt-2 text-violet-400 text-[9px]">Monday @ 10:30 AM</div>
              </div>
              <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl">
                <div className="flex items-center justify-between text-slate-500 mb-1">
                  <span>LinkedIn Post</span>
                  <Linkedin className="w-3.5 h-3.5 text-blue-500" />
                </div>
                <p className="line-clamp-2">{"\"We are absolutely thrilled to launch our new automated content builder...\""}</p>
                <div className="mt-2 text-violet-400 text-[9px]">Monday @ 11:15 AM</div>
              </div>
            </div>
            <div className="flex items-center justify-center p-2 rounded-lg bg-violet-600/10 border border-violet-500/20 text-violet-400 text-[10px] cursor-pointer hover:bg-violet-600/20 transition">
              <span>+ Drag & Drop to reschedule in Calendar view</span>
            </div>
          </div>
        );
      case 'ai':
        return (
          <div className="p-6 bg-slate-950 text-slate-100 rounded-2xl border border-slate-800 font-mono text-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span>AI Prompt Assistant</span>
              </span>
              <span className="text-cyan-400 text-[10px]">Connected</span>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-slate-500 block">Prompt Topic</label>
              <div className="p-2.5 bg-slate-900 rounded-lg text-slate-300 text-[11px] border border-slate-800">
                Write a viral hook for product launch...
              </div>
            </div>
            <div className="p-3 bg-violet-950/20 border border-violet-500/20 rounded-xl space-y-1">
              <div className="text-violet-400 font-bold text-[9px] uppercase">Generated Output (Tone: Professional)</div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                {"\"90% of marketing agencies fail to scale because of spreadsheet bloat. Here is how we automated 30 hours of client calendar management...\""}
              </p>
            </div>
            <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1">
              <span>🔠 Word Count: 28</span>
              <span className="text-cyan-400 hover:underline cursor-pointer">Generate Variations &rarr;</span>
            </div>
          </div>
        );
      case 'inbox':
        return (
          <div className="p-6 bg-slate-950 text-slate-100 rounded-2xl border border-slate-800 font-mono text-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Users className="w-3.5 h-3.5 text-emerald-400" />
                <span>Team Verification Flow</span>
              </span>
              <span className="text-amber-500 text-[10px]">Pending Approval</span>
            </div>
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400">Draft #281 - Nova Marketing</span>
                <span className="px-1.5 py-0.2 bg-amber-500/10 text-amber-500 rounded text-[9px]">Awaiting Owner</span>
              </div>
              <p className="text-[10px] text-slate-400">{"\"Check our visual roadmap for next quarter’s agency features.\""}</p>
              <div className="flex items-center gap-2 pt-1 border-t border-slate-800/60">
                <div className="w-5 h-5 rounded-full bg-violet-600 flex items-center justify-center text-[8px] font-bold">JD</div>
                <span className="text-[9px] text-slate-500">Drafted by John (Marketing lead)</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-700 rounded-lg text-white font-bold text-[10px] transition cursor-pointer">
                Approve & Schedule
              </button>
              <button className="flex-1 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 text-[10px] transition">
                Send Comments
              </button>
            </div>
          </div>
        );
      case 'analytics':
        return (
          <div className="p-6 bg-slate-950 text-slate-100 rounded-2xl border border-slate-800 font-mono text-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="flex items-center gap-1.5 text-slate-400">
                <BarChart2 className="w-3.5 h-3.5 text-amber-400" />
                <span>Smart Performance Metrics</span>
              </span>
              <span className="text-emerald-400 text-[10px]">Live Syncing</span>
            </div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                  <span>LinkedIn Reach Growth</span>
                  <span className="text-emerald-400">+48.2%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '78%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                  <span>Instagram CTR</span>
                  <span className="text-cyan-400">4.92% (Optimal)</span>
                </div>
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-500 rounded-full" style={{ width: '62%' }} />
                </div>
              </div>
            </div>
            <div className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-center text-[10px] text-slate-400">
              💡 Pro tip: Schedule posts at <span className="text-amber-400">2:15 PM</span> tomorrow for optimal reach.
            </div>
          </div>
        );
    }
  };

  return (
    <section id="features" className="py-24 bg-slate-50 dark:bg-bg-dark border-b border-slate-100 dark:border-slate-800 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Enterprise-Grade Core Features
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-slate-900 dark:text-slate-100 mt-3">
            Every platform integration, built in.
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
            From bulk content imports and dynamic pixel shorteners, to complex brand workflow gates. SocialFlow has everything built in to facilitate multi-channel growth.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 max-w-4xl mx-auto p-1.5 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800/80 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id as any);
                setActiveFeatureDetail(categoryFeatures[cat.id][0].id);
              }}
              className={`flex flex-col items-center justify-center p-3.5 rounded-xl transition cursor-pointer text-center ${
                activeCategory === cat.id
                  ? 'bg-violet-600 text-white shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <div className="mb-1">{cat.icon}</div>
              <span className="text-xs font-bold">{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Feature Grid Details and Active UI Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* List of features under active category */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Interactive Capabilities
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {categoryFeatures[activeCategory].map((feat) => {
                const isActive = activeFeatureDetail === feat.id;
                return (
                  <button
                    key={feat.id}
                    onClick={() => setActiveFeatureDetail(feat.id)}
                    className={`flex flex-col text-left p-5 rounded-2xl border transition duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-white dark:bg-slate-900 border-violet-500 shadow-md shadow-violet-500/5'
                        : 'bg-white/60 dark:bg-slate-900/40 hover:bg-white dark:hover:bg-slate-900 border-slate-100 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-lg border transition ${
                        isActive
                          ? 'bg-violet-600/10 border-violet-500 text-violet-500'
                          : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                      }`}>
                        {feat.icon}
                      </div>
                      <span className="font-bold text-sm text-slate-900 dark:text-slate-100">{feat.name}</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
                      {feat.desc}
                    </p>
                    <span className="flex items-center gap-1 text-[11px] font-bold text-violet-600 dark:text-violet-400 mt-4 opacity-0 group-hover:opacity-100 hover:underline">
                      <span>Learn more</span>
                      <ChevronRight className="w-3 h-3" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sticky Interactive Visual Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-4">
              Live Mockup Preview
            </h3>
            <div className="relative rounded-3xl bg-slate-900 border border-slate-800 p-1 shadow-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-tr from-violet-600/10 to-cyan-500/10 opacity-30 pointer-events-none" />
              
              {/* Mock Window Controls */}
              <div className="flex items-center gap-1.5 px-4 py-3 bg-slate-950 border-b border-slate-800 rounded-t-2xl">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-[10px] text-slate-500 font-mono ml-4">https://app.socialflow.co</span>
              </div>

              {/* Window Content */}
              <div className="p-4 bg-slate-950/60 rounded-b-2xl min-h-[280px] flex flex-col justify-center">
                {renderInteractivePreview()}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
