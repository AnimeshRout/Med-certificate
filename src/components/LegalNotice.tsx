'use client';

import React from 'react';
import { useBrand } from '@/config/BrandContext';
import { AlertTriangle, Info, AlertCircle } from 'lucide-react';

export default function LegalNotice() {
  const brand = useBrand();

  return (
    <section className="py-12 sm:py-16 bg-brand-bg-alt">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-brand-text">Important notices</h2>
        </div>
        <div className="space-y-4">
          {brand.legalDisclaimers.map((item, i) => {
            if (item.type === 'emergency') {
              return (
                <div key={i} className="flex gap-4 rounded-xl border border-red-300 bg-red-50 p-4 sm:p-5">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  <div>
                    <h3 className="font-semibold text-sm text-red-900">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-red-800/80">{item.text}</p>
                  </div>
                </div>
              );
            }
            if (item.type === 'warning') {
              return (
                <div key={i} className="flex gap-4 rounded-xl border border-amber-300 bg-amber-50 p-4 sm:p-5">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <div>
                    <h3 className="font-semibold text-sm text-amber-900">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-amber-800/80">{item.text}</p>
                  </div>
                </div>
              );
            }
            return (
              <div key={i} className="flex gap-4 rounded-xl border border-blue-300 bg-blue-50 p-4 sm:p-5">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                <div>
                  <h3 className="font-semibold text-sm text-blue-900">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-blue-800/80">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
