'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Search, Sun, Moon, Menu, X, ChevronDown, Calendar, Send, BarChart2, ShieldAlert, MessageCircle, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenSearch: () => void;
}

export default function Navbar({ darkMode, setDarkMode, onOpenSearch }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Features', hasMega: true, targetId: 'features' },
    { label: 'Integrations', targetId: 'integrations' },
    { label: 'Pricing', targetId: 'pricing' },
    { label: 'Security', targetId: 'security' },
    { label: 'FAQ', targetId: 'faq' },
    { label: 'Blog', targetId: 'blog' },
  ];

  const megaMenuFeatures = [
    { name: 'Content Calendar', desc: 'Drag-and-drop planning board', icon: <Calendar className="w-5 h-5 text-violet-500" /> },
    { name: 'Smart Publisher', desc: 'AI-generated captions & schedules', icon: <Send className="w-5 h-5 text-cyan-500" /> },
    { name: 'Unified Inbox', desc: 'Manage comments & direct logs', icon: <MessageCircle className="w-5 h-5 text-emerald-500" /> },
    { name: 'Advanced Analytics', desc: 'Real-time performance reports', icon: <BarChart2 className="w-5 h-5 text-amber-500" /> },
    { name: 'Team Workspace', desc: 'Multi-member workflow approval', icon: <Users className="w-5 h-5 text-pink-500" /> },
    { name: 'Brand Security', desc: 'SOC 2 compliant permissions', icon: <ShieldAlert className="w-5 h-5 text-red-500" /> },
  ];

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
    setActiveMegaMenu(null);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass py-3 shadow-md dark:border-slate-800 border-b border-slate-200'
            : 'bg-transparent py-5 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2 group text-left cursor-pointer"
            >
              <div className="p-2 rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-500/20 group-hover:scale-105 transition duration-300">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight font-display bg-gradient-to-r from-violet-600 via-primary-light to-cyan-500 bg-clip-text text-transparent">
                SocialFlow
              </span>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {menuItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.hasMega && setActiveMegaMenu('features')}
                  onMouseLeave={() => setActiveMegaMenu(null)}
                >
                  <button
                    onClick={() => handleScrollTo(item.targetId || '')}
                    className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-600 hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-400 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition"
                  >
                    {item.label}
                    {item.hasMega && (
                      <ChevronDown className={`w-3.5 h-3.5 transition duration-200 ${activeMegaMenu === 'features' ? 'rotate-180' : ''}`} />
                    )}
                  </button>

                  {/* Mega Menu Dropdown */}
                  {item.hasMega && (
                    <AnimatePresence>
                      {activeMegaMenu === 'features' && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.15 }}
                          className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[550px] p-6 rounded-2xl shadow-xl border glass-premium text-slate-100 bg-slate-950 border-slate-800 overflow-hidden"
                        >
                          <div className="grid grid-cols-2 gap-4">
                            {megaMenuFeatures.map((f) => (
                              <button
                                key={f.name}
                                onClick={() => handleScrollTo('features')}
                                className="flex gap-3 text-left p-3 rounded-xl hover:bg-white/5 transition"
                              >
                                <div className="p-2 rounded-lg bg-white/10 shrink-0">
                                  {f.icon}
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-slate-100">{f.name}</div>
                                  <div className="text-xs text-slate-400 mt-0.5 leading-relaxed">{f.desc}</div>
                                </div>
                              </button>
                            ))}
                          </div>
                          <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center text-xs text-violet-400">
                            <span>🚀 Explore custom AI workflows & dashboards</span>
                            <button onClick={() => handleScrollTo('demo-section')} className="font-semibold hover:underline">
                              Interactive Demo &rarr;
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="hidden md:flex items-center gap-3">
              {/* Command Palette Button */}
              <button
                onClick={onOpenSearch}
                className="flex items-center gap-2 px-3 py-1.5 text-xs text-slate-400 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700/80 rounded-xl border dark:border-slate-700 transition"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Search features...</span>
                <kbd className="px-1.5 py-0.5 bg-white dark:bg-slate-900 border dark:border-slate-700 rounded text-[9px] font-mono shadow-sm">
                  ⌘K
                </kbd>
              </button>

              {/* Theme Switcher */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 dark:border-slate-800 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* CTA */}
              <button
                onClick={() => handleScrollTo('pricing')}
                className="px-4 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-xl shadow-md hover:shadow-violet-500/15 transition cursor-pointer"
              >
                Start Free Trial
              </button>
            </div>

            {/* Mobile Actions Toggle */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button
                onClick={onOpenSearch}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400"
              >
                <Search className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-3">
                {menuItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => handleScrollTo(item.targetId || '')}
                    className="block w-full text-left py-2.5 px-4 text-base font-semibold text-slate-700 hover:text-violet-600 dark:text-slate-200 dark:hover:text-violet-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition"
                  >
                    {item.label}
                  </button>
                ))}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-3">
                  <button
                    onClick={() => handleScrollTo('pricing')}
                    className="w-full py-3 px-4 text-center font-semibold text-white bg-violet-600 hover:bg-violet-700 rounded-xl transition shadow-lg shadow-violet-500/10"
                  >
                    Start Free Trial
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Keyboard Shortcut Hook */}
      <KeyboardShortcutTrigger onTrigger={onOpenSearch} />
    </>
  );
}

function KeyboardShortcutTrigger({ onTrigger }: { onTrigger: () => void }) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        onTrigger();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onTrigger]);

  return null;
}
