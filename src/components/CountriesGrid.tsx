'use client';

import React from 'react';
import { useBrand } from '@/config/BrandContext';
import { ArrowRight } from 'lucide-react';
import { CountryFlag } from './Flags';

interface CountriesGridProps {
  onSelectCountry?: (countryName: string) => void;
}

export default function CountriesGrid({ onSelectCountry }: CountriesGridProps) {
  const brand = useBrand();

  const countries = [
    { name: 'Singapore', currency: '25 SGD' },
    { name: 'Indonesia', currency: 'Rp 290.000' },
    { name: 'Philippines', currency: '399 pesos' },
    { name: 'Thailand', currency: '850 THB' },
    { name: 'Vietnam', currency: '620.000 VND' },
    { name: 'Malaysia', currency: '30 MYR' },
    { name: 'Cambodia', currency: '$25 USD' },
    { name: 'Laos', currency: '$25 USD' },
    { name: 'Myanmar', currency: '$25 USD' },
    { name: 'Brunei', currency: '35 BND' },
  ];

  return (
    <section id="countries" className="relative py-16 sm:py-20 bg-slate-50/70 border-b border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 mb-2">
              <span className="h-1.5 w-6 bg-emerald-500 rounded-full" />
              Availability
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-600 tracking-tight">
              Where the service is available
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Each country has its own certificate pages, and available services can differ. Choose your country to check before you apply.
          </p>
        </div>

        {/* Available today pill */}
        <div className="flex items-center gap-2 mb-6">
          <span className="text-xs font-bold text-slate-700">Available today</span>
          <span className="rounded-full bg-emerald-100/80 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
            10 countries
          </span>
        </div>

        {/* 10 Countries Cards Grid: Dynamic hover without persistent stuck borders */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {countries.map((c) => (
            <div
              key={c.name}
              onClick={() => onSelectCountry && onSelectCountry(c.name)}
              className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-emerald-500 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
            >
              <div className="mb-3">
                <CountryFlag country={c.name} className="w-9 h-9" />
              </div>
              <h3 className="font-extrabold text-slate-900 text-sm sm:text-base tracking-tight mb-2 group-hover:text-emerald-700 transition-colors">
                {c.name}
              </h3>
              <div className="flex items-center gap-1 text-xs font-semibold text-slate-500 group-hover:text-blue-600 transition-colors">
                <span>View certificates</span>
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>

        {/* "Who runs DrCertificate and how can you contact us?" Section */}
        <div className="mt-20 pt-12 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
              Who runs DrCertificate and how can you contact us?
            </h3>
          </div>

          <div className="lg:col-span-7 space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              DrCertificate is run by <strong className="text-slate-900">Health Venture OU</strong>. You can reach the team at{' '}
              <a href="mailto:care@drcertificate.com" className="text-blue-600 font-semibold hover:underline">
                care@drcertificate.com
              </a>{' '}
              or at KMC Armstrong Corporate Center, H.V. Dela Costa, Salcedo Village, Makati City, 1227 Metro Manila, Philippines.
            </p>
            <p>
              Doctors handle fitness cases from <strong className="text-slate-800">9 am to 9 pm IST</strong>, Monday to Saturday, and <strong className="text-slate-800">10 am to 8 pm IST</strong> on Sunday.
            </p>
            <p>
              For a problem with a certificate or payment, email us with the name used on your form.
            </p>

            {/* Contact Action Buttons */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href="mailto:care@drcertificate.com"
                className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-white hover:border-blue-400 hover:shadow-xs transition-all group"
              >
                <span className="text-xs font-bold text-slate-800 group-hover:text-blue-600">Contact DrCertificate</span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
              </a>
              <a
                href="#about"
                className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-white hover:border-blue-400 hover:shadow-xs transition-all group"
              >
                <span className="text-xs font-bold text-slate-800 group-hover:text-blue-600">About DrCertificate</span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
              </a>
              <a
                href="#faq"
                className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-white hover:border-blue-400 hover:shadow-xs transition-all group"
              >
                <span className="text-xs font-bold text-slate-800 group-hover:text-blue-600">DrCertificate FAQs</span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
