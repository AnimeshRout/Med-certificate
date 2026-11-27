'use client';

import React from 'react';
import { useBrand } from '@/config/BrandContext';

export default function PricingSection() {
  const brand = useBrand();
  if (brand.pricing.length === 0) return null;

  return (
    <section id="pricing" className="py-16 sm:py-20 bg-brand-bg">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="mb-3 inline-block rounded-full bg-brand-badge-bg text-brand-badge-text px-4 py-1.5 text-xs font-semibold uppercase tracking-wider">
            Transparent Pricing
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-text">
            {brand.id === 'gmc' ? 'Simple, transparent pricing' : 'Pricing by country'}
          </h2>
        </div>

        <div className="rounded-2xl border border-brand/12 bg-brand-surface overflow-hidden">
          <div className="grid grid-cols-3 gap-4 px-6 py-4 text-xs font-semibold uppercase tracking-wider bg-brand-bg-alt text-brand-muted">
            <div>Country</div>
            <div>Currency</div>
            <div className="text-right">Price</div>
          </div>
          {brand.pricing.map((item, i) => (
            <div key={i} className="grid grid-cols-3 gap-4 px-6 py-4 items-center border-t border-brand/5">
              <div className="flex items-center gap-2">
                <span className="text-lg">{item.flag}</span>
                <span className="text-sm font-medium text-brand-text">{item.country}</span>
              </div>
              <div className="text-sm text-brand-muted">{item.currency}</div>
              <div className="text-right text-lg font-bold text-brand">{item.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
