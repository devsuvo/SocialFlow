'use client';

import React from 'react';
import { Sparkles, Twitter, Linkedin, Facebook, Youtube, Github } from 'lucide-react';

export default function Footer() {
  const footerLinks = [
    {
      title: 'Product',
      items: [
        { label: 'Core Features', href: '#features' },
        { label: 'Pricing Plans', href: '#pricing' },
        { label: 'Ecosystem Integrations', href: '#integrations' },
        { label: 'Developer API', href: '#' },
        { label: 'Interactive Demo', href: '#demo-section' },
      ]
    },
    {
      title: 'Resources',
      items: [
        { label: 'Platform Documentation', href: '#' },
        { label: 'Help Desk Center', href: '#faq' },
        { label: 'Marketing Blog', href: '#blog' },
        { label: 'Customer Success Case Studies', href: '#' },
        { label: 'System Uptime Status', href: '#' },
      ]
    },
    {
      title: 'Company',
      items: [
        { label: 'About SocialFlow', href: '#' },
        { label: 'Careers (We are hiring!)', href: '#' },
        { label: 'Partner Program', href: '#' },
        { label: 'Brand Security Center', href: '#security' },
        { label: 'Contact Support Sales', href: '#' },
      ]
    },
  ];

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-slate-900 pb-12 mb-12">
          {/* Brand block */}
          <div className="md:col-span-4 space-y-4">
            <button
              onClick={handleScrollToTop}
              className="flex items-center gap-2 text-left cursor-pointer"
            >
              <div className="p-2 rounded-xl bg-violet-600 text-white shadow">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold font-display tracking-tight text-white">
                SocialFlow
              </span>
            </button>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
              Plan smarter, schedule faster, and grow everywhere. The premium SaaS platform tailored for high-converting social media management.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer">
                <Twitter className="w-4 h-4" />
              </button>
              <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer">
                <Linkedin className="w-4 h-4" />
              </button>
              <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer">
                <Facebook className="w-4 h-4" />
              </button>
              <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer">
                <Youtube className="w-4 h-4" />
              </button>
              <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer">
                <Github className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Links columns */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {footerLinks.map((col, idx) => (
              <div key={idx} className="space-y-4">
                <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest">{col.title}</h4>
                <ul className="space-y-2.5 text-xs">
                  {col.items.map((item, id) => (
                    <li key={id}>
                      <a href={item.href} className="hover:text-violet-400 transition leading-normal">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Legal policies & Copyright block */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-[11px] text-slate-500">
          <p>© 2026 SocialFlow. All Rights Reserved. Scheduled via Cloud Run standalone containers.</p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <button className="hover:text-slate-300 transition">Privacy Policy</button>
            <button className="hover:text-slate-300 transition">Terms of Service</button>
            <button className="hover:text-slate-300 transition">Cookie Settings</button>
            <button onClick={handleScrollToTop} className="hover:text-slate-300 transition font-bold text-violet-400 cursor-pointer">
              Back to Top &uarr;
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
