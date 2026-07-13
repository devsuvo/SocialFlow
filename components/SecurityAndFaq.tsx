'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Lock, RefreshCw, Key, HelpCircle, ChevronDown, CheckCircle } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
}

export default function SecurityAndFaq() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const securityBadges = [
    { title: 'SOC 2 Ready Audit', desc: 'Secure enterprise pipeline standards verifying client data parameters.', icon: <ShieldCheck className="w-5 h-5 text-violet-500" /> },
    { title: 'GDPR Compliance', desc: 'Strict workspace permission policies guarding European customer data rights.', icon: <Lock className="w-5 h-5 text-cyan-500" /> },
    { title: 'Automatic Backups', desc: 'Hourly data replicas so you never lose calendar schedules or visual libraries.', icon: <RefreshCw className="w-5 h-5 text-emerald-500" /> },
    { title: 'Role-Based Access', desc: 'Client work spaces isolate brands with secure password and token bounds.', icon: <Key className="w-5 h-5 text-pink-500" /> },
  ];

  const faqs: FaqItem[] = [
    {
      q: 'How does the AI Caption Generator actually work?',
      a: 'SocialFlow is fully integrated on the server-side with Google’s Gemini 3.5 Flash model. When you enter a topic, platform type, and persona/tone, our copywriting prompt optimizer compiles the prompt and queries Gemini. It returns tailored, high-converting social copy complete with emojis and hashtags in real-time.'
    },
    {
      q: 'Which social media networks are supported?',
      a: 'We support all major social channels out of the box, including Instagram (carousels, reels, stories), LinkedIn (professional copy, documents, images), X (Twitter threads and media), Meta Facebook pages, TikTok videos, YouTube shorts, and Pinterest pins.'
    },
    {
      q: 'Can I connect multiple client brands in different workspaces?',
      a: 'Absolutely. If you choose our Agency or Enterprise tiers, you can instantiate isolated "Workspace Portals" for each client brand. Teammates and external clients can access custom-whitelabeled planning calendars without seeing other accounts.'
    },
    {
      q: 'Is there a free trial period for the premium plans?',
      a: 'Yes, we offer a completely free, unrestricted 14-day trial on our Creator, Professional, and Agency tiers. No credit card is required to set up your account, test the visual calendars, or connect basic profiles.'
    },
    {
      q: 'How do client approval workflows operate?',
      a: 'When you draft posts under a client workspace, you can flag them as "Pending Review". The client receives an automated secure magic link where they can visually preview the post on active mobile/browser mockups, add inline comments, and click "Approve" directly.'
    },
    {
      q: 'Is my social media account information secure?',
      a: 'Security is our principal engineering priority. All profile connection authentications are authorized via official OAuth protocols (OIDC) directly with the social networks. We never store or see your raw passwords, and all session cookies are heavily encrypted with SSL protocols.'
    }
  ];

  return (
    <section id="security" className="py-24 bg-slate-50 dark:bg-bg-dark border-b border-slate-100 dark:border-slate-800 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Security / Compliance Grid Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              Enterprise Security
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-slate-900 dark:text-slate-100">
              Your security is our absolute blueprint
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm">
              We understand the critical responsibility of managing company social pipelines. SocialFlow implements banking-level encryption standards, official OIDC credential gates, and audited SOC 2 protocols to keep your data safe.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <span className="px-3 py-1 bg-white dark:bg-slate-900 border text-slate-500 dark:text-slate-300 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                <span>99.9% Uptime Guarantee</span>
              </span>
              <span className="px-3 py-1 bg-white dark:bg-slate-900 border text-slate-500 dark:text-slate-300 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                <span>OIDC Direct Auth</span>
              </span>
            </div>
          </div>

          {/* Compliance cards list */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {securityBadges.map((badge, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 hover:shadow-md transition duration-300 flex gap-4"
              >
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 h-fit shrink-0">
                  {badge.icon}
                </div>
                <div>
                  <h3 className="font-bold font-display text-sm text-slate-900 dark:text-slate-100">
                    {badge.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                    {badge.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs Accordion Block */}
        <div id="faq" className="max-w-4xl mx-auto scroll-mt-20">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              Support & Help Desk
            </span>
            <h2 className="text-3xl font-bold tracking-tight font-display text-slate-900 dark:text-slate-100 mt-3">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm transition-all"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="flex justify-between items-center w-full p-5 text-left text-sm font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-950/40 transition"
                  >
                    <span className="flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-violet-500 shrink-0" />
                      <span>{faq.q}</span>
                    </span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden border-t border-slate-100 dark:border-slate-850"
                      >
                        <p className="p-5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed bg-slate-50/50 dark:bg-slate-950/20">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
