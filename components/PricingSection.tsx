'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Info, Calculator, Star, Sparkles, TrendingUp } from 'lucide-react';

export default function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [showComparison, setShowComparison] = useState(false);

  // ROI Calculator States
  const [channelsCount, setChannelsCount] = useState(5);
  const [hoursSpent, setHoursSpent] = useState(15);
  const [hourlyRate, setHourlyRate] = useState(40);

  const plans = [
    {
      name: 'Free',
      desc: 'Test the basic posting pipeline.',
      price: { monthly: 0, annual: 0 },
      features: ['1 Brand Profile connected', '10 scheduled posts at a time', 'Standard visual calendar', 'Community basic support'],
      cta: 'Get Started Free',
      popular: false,
    },
    {
      name: 'Creator',
      desc: 'Ideal for solo influencers.',
      price: { monthly: 15, annual: 12 },
      features: ['3 Brand Profiles connected', 'Unlimited scheduled posts', 'AI basic caption suggestions', 'Best posting time tag', 'Email standard support'],
      cta: 'Start 14-day Trial',
      popular: false,
    },
    {
      name: 'Professional',
      desc: 'Perfect for growing teams.',
      price: { monthly: 39, annual: 29 },
      features: ['10 Brand Profiles connected', 'Unlimited scheduled posts', 'Gemini 3.5 advanced captions', 'Best posting heatmaps', 'Dynamic link shorteners', '24/7 priority support'],
      cta: 'Start 14-day Trial',
      popular: true,
    },
    {
      name: 'Agency',
      desc: 'Made for managing multiple clients.',
      price: { monthly: 99, annual: 79 },
      features: ['30 Brand Profiles connected', 'Client review dashboards', 'Custom approval workflows', 'Whitelabel PDF report exports', 'Dedicated account strategist'],
      cta: 'Start 14-day Trial',
      popular: false,
    },
    {
      name: 'Enterprise',
      desc: 'Whitelabel scales for organizations.',
      price: { monthly: 'Custom', annual: 'Custom' },
      features: ['Unlimited Brand Profiles', 'SLA 99.99% uptime rules', 'Custom API access channels', 'SOC 2 compliant integrations', 'Personal engineering support'],
      cta: 'Contact Sales',
      popular: false,
    },
  ];

  // ROI Computations
  const hoursSavedPerMonth = Math.round(hoursSpent * 0.75 * 4); // assume 75% hours saved using SocialFlow
  const monthlySavings = hoursSavedPerMonth * hourlyRate;
  const yearlySavings = monthlySavings * 12;
  const proAnnualCost = 29 * 12;
  const roiMultiplier = proAnnualCost > 0 ? Math.round(yearlySavings / proAnnualCost) : 0;

  return (
    <section id="pricing" className="py-24 bg-white dark:bg-bg-dark border-b border-slate-100 dark:border-slate-800 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Transparent Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-slate-900 dark:text-slate-100 mt-3">
            Plans built for creators, teams, and scales
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
            Choose the plan that matches your current audience size. Toggle to annual billing and save up to 20% instantly.
          </p>

          {/* Monthly / Annual Toggle */}
          <div className="flex items-center justify-center mt-10">
            <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl border border-slate-200/50 dark:border-slate-750">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition ${
                  billingCycle === 'monthly'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                }`}
              >
                Monthly Billing
              </button>
              <button
                onClick={() => setBillingCycle('annual')}
                className={`px-4 py-2 text-xs font-bold rounded-xl flex items-center gap-1.5 transition ${
                  billingCycle === 'annual'
                    ? 'bg-violet-600 text-white shadow'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                }`}
              >
                <span>Annual Billing</span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500 text-[9px] font-extrabold uppercase">
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
          {plans.map((plan) => {
            const isCustom = typeof plan.price[billingCycle] === 'string';
            const priceVal = plan.price[billingCycle];
            
            return (
              <div
                key={plan.name}
                className={`p-6 rounded-3xl border transition duration-300 relative flex flex-col justify-between ${
                  plan.popular
                    ? 'bg-gradient-to-b from-violet-600 to-violet-700 text-white border-violet-500 shadow-xl shadow-violet-500/10 scale-105 z-10'
                    : 'bg-slate-50 dark:bg-slate-900/40 border-slate-100 dark:border-slate-800/80 hover:bg-white dark:hover:bg-slate-900 text-slate-900 dark:text-slate-100'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-cyan-400 text-slate-950 text-[9px] font-black uppercase rounded-full flex items-center gap-1 tracking-wider shadow">
                    <Sparkles className="w-3 h-3 fill-slate-950" />
                    <span>Highly Popular</span>
                  </span>
                )}

                <div>
                  <h3 className="font-bold font-display text-lg tracking-tight block">
                    {plan.name}
                  </h3>
                  <p className={`text-xs mt-1.5 leading-relaxed min-h-[32px] ${plan.popular ? 'text-violet-100' : 'text-slate-500 dark:text-slate-400'}`}>
                    {plan.desc}
                  </p>

                  {/* Price */}
                  <div className="my-6">
                    {isCustom ? (
                      <span className="text-3xl font-black font-display tracking-tight">Custom</span>
                    ) : (
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-black font-display tracking-tight">${priceVal}</span>
                        <span className={`text-[10px] uppercase tracking-wider font-semibold ${plan.popular ? 'text-violet-200' : 'text-slate-400'}`}>
                          / mo
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Bullet points */}
                  <ul className="space-y-3 border-t pt-5 border-slate-200/40 dark:border-slate-800/60">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex gap-2.5 items-start text-xs leading-relaxed">
                        <Check className={`w-4 h-4 shrink-0 ${plan.popular ? 'text-cyan-400' : 'text-violet-500'}`} />
                        <span className={plan.popular ? 'text-violet-100' : 'text-slate-600 dark:text-slate-300'}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action CTA */}
                <button
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold mt-8 transition cursor-pointer ${
                    plan.popular
                      ? 'bg-white text-violet-700 hover:bg-violet-50 shadow-md'
                      : 'bg-violet-600 text-white hover:bg-violet-700'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            );
          })}
        </div>

        {/* Dynamic ROI Calculator Tool */}
        <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/30 border border-slate-100 dark:border-slate-800/80 max-w-4xl mx-auto mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-slate-200/50 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-violet-600 text-white shadow">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold font-display text-lg text-slate-900 dark:text-slate-100">
                  SocialFlow ROI Calculator
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Estimate how much manual work is cost-offset by SocialFlow automation
                </p>
              </div>
            </div>
            {roiMultiplier > 0 && (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-500 text-xs font-extrabold uppercase tracking-wide">
                <TrendingUp className="w-4 h-4" />
                <span>{roiMultiplier}x ROI Return</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Input sliders */}
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  <span>How many social profiles do you manage?</span>
                  <span className="text-violet-600 font-extrabold">{channelsCount} Profiles</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="50"
                  value={channelsCount}
                  onChange={(e) => setChannelsCount(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-violet-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  <span>Weekly hours spent writing & scheduling posts?</span>
                  <span className="text-violet-600 font-extrabold">{hoursSpent} Hours/wk</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="80"
                  value={hoursSpent}
                  onChange={(e) => setHoursSpent(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-violet-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  <span>Average team hourly rate value ($)?</span>
                  <span className="text-violet-600 font-extrabold">${hourlyRate}/hr</span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="150"
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-violet-600"
                />
              </div>
            </div>

            {/* Calculations display panel */}
            <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl grid grid-cols-2 gap-4">
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Hours Saved / Mo</span>
                <span className="text-3xl font-black font-display text-violet-600 block mt-1.5">{hoursSavedPerMonth} hrs</span>
                <span className="text-[9px] text-slate-400 block mt-1">75% time efficiency gain</span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl text-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Hourly Cash Saved</span>
                <span className="text-3xl font-black font-display text-emerald-500 block mt-1.5">${monthlySavings}</span>
                <span className="text-[9px] text-slate-400 block mt-1">re-allocated labor</span>
              </div>
              <div className="col-span-2 p-3 bg-violet-600 text-white rounded-xl text-center">
                <span className="text-[10px] font-bold text-violet-200 uppercase">ESTIMATED SAVINGS / YEAR</span>
                <span className="text-3xl font-black font-display block mt-1">${yearlySavings.toLocaleString()}</span>
                <span className="text-[10px] text-violet-100 block mt-1">
                  Replaces {channelsCount} disconnected post platforms
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Comparison Table Toggle Trigger */}
        <div className="text-center">
          <button
            onClick={() => setShowComparison(!showComparison)}
            className="px-6 py-2.5 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800/80 text-slate-700 dark:text-slate-300 transition cursor-pointer"
          >
            {showComparison ? 'Hide Detailed Comparisons Table' : 'Show Full Feature Comparisons Table'}
          </button>
        </div>

        {/* Interactive Comparison Table */}
        <AnimatePresence>
          {showComparison && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mt-12 max-w-4xl mx-auto"
            >
              <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-950 text-slate-500 font-bold border-b border-slate-200 dark:border-slate-800">
                      <th className="p-4">Feature Set</th>
                      <th className="p-4">Free</th>
                      <th className="p-4">Creator</th>
                      <th className="p-4">Professional</th>
                      <th className="p-4">Agency</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
                    <tr>
                      <td className="p-4 font-bold text-slate-900 dark:text-slate-100">Visual Content Calendar</td>
                      <td className="p-4">Basic</td>
                      <td className="p-4">Standard</td>
                      <td className="p-4">Interactive</td>
                      <td className="p-4">Multi-brand portals</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold text-slate-900 dark:text-slate-100">AI Copywriter Assistant</td>
                      <td className="p-4">No</td>
                      <td className="p-4">Basic</td>
                      <td className="p-4">Advanced (Gemini 3.5)</td>
                      <td className="p-4">Bulk tone configurations</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold text-slate-900 dark:text-slate-100">PDF Executive Reports</td>
                      <td className="p-4">No</td>
                      <td className="p-4">No</td>
                      <td className="p-4">Yes</td>
                      <td className="p-4">Whitelabel Custom Logos</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-bold text-slate-900 dark:text-slate-100">Developer API Access</td>
                      <td className="p-4">No</td>
                      <td className="p-4">No</td>
                      <td className="p-4">No</td>
                      <td className="p-4">Full Access Tokens</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
