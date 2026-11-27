'use client';

import React from 'react';
import { useBrand } from '@/config/BrandContext';
import { Stethoscope, ArrowRight, ArrowUp } from 'lucide-react';
import { CountryFlag } from './Flags';

interface FooterProps {
  onSelectService?: (serviceName: string) => void;
}

export default function Footer({ onSelectService }: FooterProps) {
  const brand = useBrand();

  const countries = [
    'Singapore',
    'Indonesia',
    'Philippines',
    'Thailand',
    'Vietnam',
    'Malaysia',
    'Cambodia',
    'Laos',
    'Myanmar',
    'Brunei',
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#0B1E3D] text-white pt-16 pb-12 border-t border-blue-950 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* ─── Top Section: Brand + 3 Navigation Columns ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand & Socials (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
                <Stethoscope className="h-5 w-5" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">{brand.name}</span>
            </div>
            
            <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
              Doctor-reviewed online medical certificates. Apply online; a certified doctor decides on every request.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-blue-600 hover:text-white transition-all text-xs font-bold"
                aria-label="X / Twitter"
              >
                𝕏
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-pink-600 hover:text-white transition-all"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-blue-700 hover:text-white transition-all"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* 3 Nav Columns (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {/* Certificates */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-4">
                Certificates
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li><a href="#services" className="hover:text-white transition-colors">Sick leave</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Medical fitness</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Unfit to fly</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">General medical</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-4">
                Company
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">FAQs</a></li>
                <li><a href="#guides" className="hover:text-white transition-colors">Guides</a></li>
                <li><a href="#blogs" className="hover:text-white transition-colors">Blogs</a></li>
                <li><a href="#work" className="hover:text-white transition-colors">Work with us</a></li>
              </ul>
            </div>

            {/* Legal & Contact */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-4">
                Legal & Contact
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li><a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#terms" className="hover:text-white transition-colors">Terms & Conditions</a></li>
                <li><a href="#refund" className="hover:text-white transition-colors">Refund & Cancellation Policy</a></li>
                <li>
                  <a href="mailto:care@drcertificate.com" className="text-sky-300 hover:text-white transition-colors font-medium">
                    care@drcertificate.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* ─── Middle Section: 4 Mega-Category Lists ─── */}
        <div className="py-10 border-b border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
            
            {/* Conditions */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-4">
                Conditions
              </h4>
              <ul className="space-y-2 text-slate-300 text-xs sm:text-sm">
                {['Fever', 'Flu', 'Cold and cough', 'Back pain', 'Food poisoning', 'Migraine'].map((c) => (
                  <li key={c}>
                    <button
                      type="button"
                      onClick={() => onSelectService && onSelectService(c)}
                      className="hover:text-white transition-colors text-left"
                    >
                      {c}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Common Uses */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-4">
                Common Uses
              </h4>
              <ul className="space-y-2 text-slate-300 text-xs sm:text-sm">
                {['Fit to fly', 'Fit to work', 'Work from home', 'Fitness for a new job', 'Sports fitness'].map((u) => (
                  <li key={u}>
                    <button
                      type="button"
                      onClick={() => onSelectService && onSelectService(u)}
                      className="hover:text-white transition-colors text-left"
                    >
                      {u}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Who It Is For */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-4">
                Who It Is For
              </h4>
              <ul className="space-y-2 text-slate-300 text-xs sm:text-sm">
                {['Students', 'IT employees', 'BPO and call centre staff', 'Bank employees'].map((w) => (
                  <li key={w}>
                    <button
                      type="button"
                      onClick={() => onSelectService && onSelectService(w)}
                      className="hover:text-white transition-colors text-left"
                    >
                      {w}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Guides */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-4">
                Guides
              </h4>
              <ul className="space-y-2 text-slate-300 text-xs sm:text-sm">
                {[
                  'How to get a certificate online',
                  'Is an online certificate valid?',
                  'What is a medical certificate?',
                  'What a certificate should include',
                  'Sick leave or fitness certificate?',
                  'If the doctor declines your request',
                ].map((g) => (
                  <li key={g}>
                    <button
                      type="button"
                      onClick={() => onSelectService && onSelectService(g)}
                      className="hover:text-white transition-colors text-left"
                    >
                      {g}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          <div className="mt-6">
            <a href="#all" className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-400 hover:text-sky-300 transition-colors">
              <span>All certificates and guides</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* ─── Countries Available with Real Circular SVG Flags ─── */}
        <div className="py-8 border-b border-white/10">
          <div className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-4">
            Countries Available
          </div>
          <div className="flex flex-wrap gap-2.5">
            {countries.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => onSelectService && onSelectService(`Medical Certificate in ${c}`)}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10 hover:border-sky-400 hover:text-white transition-all shadow-xs cursor-pointer"
              >
                <CountryFlag country={c} className="w-4.5 h-4.5" />
                <span>{c}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ─── Bottom Legal Disclaimer & Copyright ─── */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-slate-400 leading-relaxed">
          <div className="space-y-2 max-w-4xl">
            <p>
              DrCertificate connects you with certified doctors online. Issuing a certificate is always at the reviewing doctor&apos;s discretion, and acceptance depends on the policies of the organisation you submit it to. Not for emergencies. If you need urgent care, contact your local emergency services.
            </p>
            <p>
              © 2026 DrCertificate is held by Health Venture OU, KMC Armstrong Corporate Center, H.V. Dela Costa, Salcedo Village, Makati City, 1227 Metro Manila, Philippines
            </p>
          </div>

          {/* Back to Top Button */}
          <button
            type="button"
            onClick={scrollToTop}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-slate-900 hover:bg-sky-400 hover:text-white shadow-lg transition-all cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
