'use client';

import React, { useState } from 'react';
import { useBrand } from '@/config/BrandContext';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FAQSection() {
  const brand = useBrand();
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First open by default like screenshot

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header - Aligned to left of max-w-7xl */}
        <div className="mb-10">
          <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">
            — FAQs
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-600 tracking-tight">
            Common questions
          </h2>
        </div>

        {/* Full-width Accordion List aligned seamlessly from the left edge */}
        <div className="space-y-3 w-full">
          {brand.faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="rounded-2xl border border-slate-200/90 overflow-hidden bg-white transition-colors w-full"
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left transition-colors hover:bg-slate-50 cursor-pointer"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className={`text-sm sm:text-base font-bold ${isOpen ? 'text-slate-900' : 'text-slate-800'}`}>
                    {faq.question}
                  </span>
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen ? 'bg-blue-600 text-white' : 'border border-slate-300 text-slate-500 bg-white'
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-5 pt-1 text-xs sm:text-sm leading-relaxed text-slate-600 border-t border-slate-100 bg-slate-50/30">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
