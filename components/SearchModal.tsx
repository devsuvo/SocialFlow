'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, Sparkles, Calendar, Zap, CreditCard, HelpCircle, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SearchItem {
  title: string;
  category: string;
  icon: React.ReactNode;
  targetId: string;
  description: string;
}

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

export default function SearchModal({ isOpen, onClose, darkMode }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const modalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const searchItems: SearchItem[] = [
    { title: 'Content Calendar', category: 'Features', icon: <Calendar className="w-4 h-4" />, targetId: 'features', description: 'Visual drag-and-drop planning board' },
    { title: 'AI Caption Generator', category: 'Features', icon: <Sparkles className="w-4 h-4" />, targetId: 'demo-section', description: 'Generate high-converting captions with Gemini 3.5' },
    { title: 'Analytics Dashboard', category: 'Features', icon: <Zap className="w-4 h-4" />, targetId: 'features', description: 'Real-time performance reports and engagement' },
    { title: 'Pricing Plans', category: 'Pricing', icon: <CreditCard className="w-4 h-4" />, targetId: 'pricing', description: 'Free, Creator, Professional, Agency, Enterprise tiers' },
    { title: 'ROI Calculator', category: 'Pricing', icon: <Zap className="w-4 h-4" />, targetId: 'pricing', description: 'Estimate your team time & monetary savings' },
    { title: 'Supported Platforms', category: 'Integrations', icon: <Zap className="w-4 h-4" />, targetId: 'integrations', description: 'Meta, LinkedIn, X, TikTok, YouTube, Pinterest' },
    { title: 'Security & Compliance', category: 'Trust', icon: <HelpCircle className="w-4 h-4" />, targetId: 'security', description: 'SOC 2 Ready, GDPR compliance & SSL encryption' },
    { title: 'FAQ & Help', category: 'Support', icon: <HelpCircle className="w-4 h-4" />, targetId: 'faq', description: 'Got questions? We have the answers' },
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 100);
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const filteredItems = searchItems.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleItemClick = (targetId: string) => {
    onClose();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.15 }}
          ref={modalRef}
          className={`relative w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl border ${
            darkMode 
              ? 'bg-slate-900 border-slate-800 text-slate-100' 
              : 'bg-white border-slate-200 text-slate-900'
          }`}
        >
          {/* Header Input */}
          <div className="flex items-center px-4 py-4 border-b border-slate-200 dark:border-slate-800">
            <Search className="w-5 h-5 text-slate-400 mr-3 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Type to search features, guides, plans..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-0 outline-none focus:ring-0 text-base placeholder-slate-400"
            />
            <button 
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <X className="w-4 h-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" />
            </button>
          </div>

          {/* Search Results */}
          <div className="max-h-[350px] overflow-y-auto p-2 no-scrollbar">
            {filteredItems.length > 0 ? (
              <div className="space-y-1">
                {filteredItems.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => handleItemClick(item.targetId)}
                    className="flex items-center justify-between w-full p-3 rounded-xl hover:bg-violet-50 dark:hover:bg-violet-950/30 text-left transition group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 group-hover:text-primary transition shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <div className="font-medium text-sm text-slate-900 dark:text-slate-100">
                          {item.title}
                        </div>
                        <div className="text-xs text-slate-400">
                          {item.description}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                        {item.category}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 text-primary transition-all duration-200" />
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center">
                <p className="text-sm text-slate-400">{"No results found for \""}{searchQuery}{"\""}</p>
                <p className="text-xs text-slate-500 mt-1">{"Try searching for \"Calendar\", \"AI\" or \"Pricing\""}</p>
              </div>
            )}
          </div>

          {/* Footer Shortcuts */}
          <div className="flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5">
              <span>Press</span>
              <kbd className="px-1.5 py-0.5 bg-white dark:bg-slate-800 border dark:border-slate-700 rounded shadow-sm text-[10px] font-mono">ESC</kbd>
              <span>to close</span>
            </span>
            <span className="flex items-center gap-1">
              <span>Powered by Gemini 3.5</span>
              <Sparkles className="w-3 h-3 text-primary animate-pulse" />
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
