'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';

export default function BlogPreview() {
  const blogs = [
    {
      title: 'Cracking the LinkedIn Algorithm: A 2026 Growth Playbook',
      desc: 'Learn the exact structuring rules, spacing variables, and hook frameworks that drive 3x executive post reach.',
      cat: 'Content Strategy',
      img: 'https://picsum.photos/seed/strategy/600/400',
      date: 'July 10, 2026',
      read: '6 min read'
    },
    {
      title: 'How Generative AI is Reshaping the Modern Agency Workflow',
      desc: 'Discover how elite multi-client agencies automate caption drafts and asset scheduling to reduce weekly manual labor by 70%.',
      cat: 'AI Marketing',
      img: 'https://picsum.photos/seed/ai/600/400',
      date: 'July 05, 2026',
      read: '8 min read'
    },
    {
      title: 'Navigating Meta’s Carousel Rules for E-commerce CTR Boosts',
      desc: 'Step-by-step visual dimensions, pixel optimizations, and description hooks that elevate direct-sales click-through rates.',
      cat: 'Growth Tips',
      img: 'https://picsum.photos/seed/retail/600/400',
      date: 'June 28, 2026',
      read: '5 min read'
    }
  ];

  return (
    <section id="blog" className="py-24 bg-white dark:bg-bg-dark border-b border-slate-100 dark:border-slate-800 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
              Insights & Guides
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-slate-900 dark:text-slate-100 mt-3">
              Become an expert on audience engagement
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm">
              We write daily blueprints explaining algorithm updates, agency growth templates, and AI prompt engineering guides.
            </p>
          </div>
          <button className="px-5 py-2.5 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 transition shrink-0 flex items-center gap-1.5 cursor-pointer">
            <span>Explore All Articles</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Blogs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog, idx) => (
            <motion.article
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className="group flex flex-col justify-between bg-slate-50 dark:bg-slate-900/30 border border-slate-100 dark:border-slate-800/80 rounded-3xl overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div>
                {/* Image Wrap */}
                <div className="aspect-video w-full overflow-hidden bg-slate-200 relative">
                  <img
                    src={blog.img}
                    alt={blog.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 px-2.5 py-1 bg-slate-950/85 backdrop-blur text-white text-[9px] font-bold uppercase rounded tracking-wider shadow">
                    {blog.cat}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  {/* Meta indicators */}
                  <div className="flex items-center gap-4 text-[10px] text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-violet-500" />
                      <span>{blog.date}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-cyan-500" />
                      <span>{blog.read}</span>
                    </span>
                  </div>

                  <h3 className="font-bold font-display text-base text-slate-900 dark:text-slate-100 leading-snug group-hover:text-violet-600 transition duration-200">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {blog.desc}
                  </p>
                </div>
              </div>

              {/* Footer read CTA */}
              <div className="p-6 pt-0 mt-2">
                <button className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1 group-hover:text-violet-600 transition duration-200 cursor-pointer">
                  <span>Read full guide</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
