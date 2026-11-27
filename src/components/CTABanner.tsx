'use client';

import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CTABanner({ onApply }: { onApply?: () => void }) {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#0F2B5C] px-6 py-12 sm:px-12 sm:py-16 text-white shadow-2xl">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl text-center md:text-left">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight">
                Ready to apply? It only takes a few minutes.
              </h2>
              <p className="text-sm sm:text-base text-slate-200 font-normal leading-relaxed">
                A certified doctor reviews every request. If approved, your certificate is sent to your email.
              </p>
              <div className="pt-2 flex items-center justify-center md:justify-start gap-2 text-xs text-sky-200">
                <Mail className="h-3.5 w-3.5" />
                <span>Questions first?</span>
                <a href="mailto:care@drcertificate.com" className="text-white underline font-bold hover:text-sky-300">
                  care@drcertificate.com
                </a>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
              <button
                type="button"
                onClick={onApply}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#0F2B5C] font-bold text-sm shadow-xl hover:bg-slate-100 transition-all cursor-pointer"
              >
                <span>Apply now</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#faq"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-white/30 text-white font-bold text-sm hover:bg-white/10 transition-all"
              >
                <span>Read FAQs</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
