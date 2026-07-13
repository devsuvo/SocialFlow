'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cookie, X } from 'lucide-react';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('socialflow-cookie-consent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('socialflow-cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('socialflow-cookie-consent', 'declined');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-sm z-50 p-5 rounded-2xl glass border border-slate-200/50 dark:border-slate-800 shadow-2xl flex flex-col gap-4 text-slate-800 dark:text-slate-100"
        >
          <div className="flex gap-3">
            <div className="p-2 h-fit rounded-xl bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 shrink-0">
              <Cookie className="w-5 h-5 animate-pulse" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm font-display leading-tight">Cookie Consent Policy</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                We utilize cookies to optimize scheduling calculations, memorize user light/dark mode choices, and analyze traffic metrics.
              </p>
            </div>
          </div>

          <div className="flex gap-2 text-xs">
            <button
              onClick={handleAccept}
              className="flex-1 py-1.5 px-3 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-lg transition cursor-pointer"
            >
              Accept All
            </button>
            <button
              onClick={handleDecline}
              className="flex-1 py-1.5 px-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg transition cursor-pointer"
            >
              Decline Optional
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
