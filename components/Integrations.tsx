'use client';

import React from 'react';
import { motion } from 'motion/react';
import { 
  Instagram, Linkedin, Twitter, Facebook, Slack, 
  Youtube, Palette, Cloud, Settings, Layers, FileText
} from 'lucide-react';

export default function Integrations() {
  const integrations = [
    { name: 'Instagram', cat: 'Social', icon: <Instagram className="w-5 h-5 text-pink-500" />, color: 'shadow-pink-500/5 hover:border-pink-500/30' },
    { name: 'LinkedIn', cat: 'Social', icon: <Linkedin className="w-5 h-5 text-blue-600" />, color: 'shadow-blue-600/5 hover:border-blue-600/30' },
    { name: 'X / Twitter', cat: 'Social', icon: <Twitter className="w-5 h-5 text-slate-400" />, color: 'shadow-slate-400/5 hover:border-slate-400/30' },
    { name: 'Meta / Facebook', cat: 'Social', icon: <Facebook className="w-5 h-5 text-blue-700" />, color: 'shadow-blue-700/5 hover:border-blue-700/30' },
    { name: 'YouTube', cat: 'Social', icon: <Youtube className="w-5 h-5 text-red-500" />, color: 'shadow-red-500/5 hover:border-red-500/30' },
    { name: 'Canva Pro', cat: 'Creation', icon: <Palette className="w-5 h-5 text-cyan-500" />, color: 'shadow-cyan-500/5 hover:border-cyan-500/30' },
    { name: 'Google Drive', cat: 'Cloud Assets', icon: <Cloud className="w-5 h-5 text-emerald-500" />, color: 'shadow-emerald-500/5 hover:border-emerald-500/30' },
    { name: 'Dropbox Storage', cat: 'Cloud Assets', icon: <Layers className="w-5 h-5 text-blue-500" />, color: 'shadow-blue-500/5 hover:border-blue-500/30' },
    { name: 'Slack Alerts', cat: 'Teamwork', icon: <Slack className="w-5 h-5 text-amber-500" />, color: 'shadow-amber-500/5 hover:border-amber-500/30' },
    { name: 'Notion Workspace', cat: 'Planning', icon: <FileText className="w-5 h-5 text-slate-500" />, color: 'shadow-slate-500/5 hover:border-slate-500/30' },
    { name: 'Zapier Automation', cat: 'Workflows', icon: <Settings className="w-5 h-5 text-orange-500" />, color: 'shadow-orange-500/5 hover:border-orange-500/30' },
    { name: 'WordPress', cat: 'CMS Blogs', icon: <Layers className="w-5 h-5 text-blue-800" />, color: 'shadow-blue-800/5 hover:border-blue-800/30' },
  ];

  return (
    <section id="integrations" className="py-24 bg-white dark:bg-bg-dark border-b border-slate-100 dark:border-slate-800 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Connected Ecosystem
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-slate-900 dark:text-slate-100 mt-3">
            Synergize your entire marketing stack
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
            {"Direct integrations with the industry's premier creation, collaboration, cloud storage, and messaging tools, working in harmony with SocialFlow."}
          </p>
        </div>

        {/* Integrations Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {integrations.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.3 }}
              className={`p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/80 hover:bg-white dark:hover:bg-slate-900 transition-all duration-300 flex items-center gap-3.5 shadow-sm group cursor-pointer ${item.color}`}
            >
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 shadow-sm shrink-0 group-hover:scale-105 transition-transform duration-300">
                {item.icon}
              </div>
              <div>
                <span className="font-bold text-sm text-slate-900 dark:text-slate-100 block group-hover:text-violet-500 transition-colors duration-200">
                  {item.name}
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500 block mt-0.5">
                  {item.cat}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Promotional footer */}
        <div className="mt-12 text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {"Don't see your specific platform? We launch custom REST endpoints and API channels every month."}{' '}
            <button className="text-violet-600 dark:text-violet-400 font-bold hover:underline cursor-pointer">
              Suggest an Integration &rarr;
            </button>
          </p>
        </div>

      </div>
    </section>
  );
}
