'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import SearchModal from '@/components/SearchModal';
import Hero from '@/components/Hero';
import TrustedBy from '@/components/TrustedBy';
import ProblemSolution from '@/components/ProblemSolution';
import FeaturesSection from '@/components/FeaturesSection';
import InteractiveDashboardDemo from '@/components/InteractiveDashboardDemo';
import HowItWorks from '@/components/HowItWorks';
import Integrations from '@/components/Integrations';
import Testimonials from '@/components/Testimonials';
import PricingSection from '@/components/PricingSection';
import SecurityAndFaq from '@/components/SecurityAndFaq';
import BlogPreview from '@/components/BlogPreview';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import CookieBanner from '@/components/CookieBanner';
import ExitIntentLeadCapture from '@/components/ExitIntentLeadCapture';

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Sync state-based dark mode with standard document selectors if possible,
  // and maintain local theme preference.
  useEffect(() => {
    const savedTheme = localStorage.getItem('socialflow-dark-mode');
    const timer = setTimeout(() => {
      if (savedTheme === 'true') {
        setDarkMode(true);
        document.documentElement.classList.add('dark');
      } else {
        setDarkMode(false);
        document.documentElement.classList.remove('dark');
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleSetDarkMode = (val: boolean) => {
    setDarkMode(val);
    localStorage.setItem('socialflow-dark-mode', String(val));
    if (val) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className={darkMode ? 'dark bg-bg-dark text-slate-100' : 'bg-bg-light text-secondary'}>
      {/* Search Command Palette Overlay */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        darkMode={darkMode}
      />

      {/* Persistent Cookie notification */}
      <CookieBanner />

      {/* Exit Intent Marketing Lead Capture Popup */}
      <ExitIntentLeadCapture />

      {/* Sticky Top Nav */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={handleSetDarkMode}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Structured Sections layout */}
      <main className="relative">
        <Hero />
        
        <TrustedBy />
        
        <ProblemSolution />
        
        <FeaturesSection />
        
        {/* Real Live Dashboard Preview Workspace */}
        <InteractiveDashboardDemo />
        
        <HowItWorks />
        
        <Integrations />
        
        <Testimonials />
        
        <PricingSection />
        
        <SecurityAndFaq />
        
        <BlogPreview />
        
        <FinalCTA />
      </main>

      {/* Brand Footer links */}
      <Footer />
    </div>
  );
}
