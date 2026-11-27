'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useBrand } from '@/config/BrandContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ChevronDown,
  Stethoscope,
  ShieldCheck,
  ArrowRight,
  Check,
  FileText,
  Activity,
  Plane,
  ClipboardList,
} from 'lucide-react';
import { CountryFlag, UKFlag } from './Flags';

interface NavbarProps {
  onApply: () => void;
  onSelectService?: (serviceName: string) => void;
  onSelectCountry?: (countryName: string) => void;
  onSelectGuide?: (guideName: string) => void;
  onHomeClick?: () => void;
}

export default function Navbar({
  onApply,
  onSelectService,
  onSelectCountry,
  onSelectGuide,
  onHomeClick,
}: NavbarProps) {
  const brand = useBrand();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState('EN');

  const navRef = useRef<HTMLDivElement>(null);

  // Close dropdowns if clicking anywhere outside the navbar
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
        setLangOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const LogoIcon = brand.logoIconType === 'caduceus' ? Stethoscope : ShieldCheck;

  const languages = [
    { code: 'EN', name: 'English', sub: 'Global / UK', flagCountry: 'UK' },
    { code: 'ID', name: 'Indonesian', sub: 'Bahasa Indonesia', flagCountry: 'Indonesia' },
    { code: 'MS', name: 'Malay', sub: 'Bahasa Melayu', flagCountry: 'Malaysia' },
    { code: 'TH', name: 'Thai', sub: 'ภาษาไทย', flagCountry: 'Thailand' },
    { code: 'VI', name: 'Vietnamese', sub: 'Tiếng Việt', flagCountry: 'Vietnam' },
  ];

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

  const servicesList = [
    { name: 'Sick leave certificate', icon: FileText, desc: 'For workplace, college or school absence' },
    { name: 'Medical fitness certificate', icon: Activity, desc: 'For job, sports, university admission' },
    { name: 'Unfit to fly certificate', icon: Plane, desc: 'For airline cancellation or rebooking' },
    { name: 'General medical certificate', icon: ClipboardList, desc: 'For administrative or official requests' },
  ];

  const guideCategories = [
    {
      title: 'CONDITIONS',
      items: ['Fever', 'Flu', 'Cold and cough', 'Back pain', 'Food poisoning', 'Migraine'],
    },
    {
      title: 'COMMON USES',
      items: ['Fit to fly', 'Fit to work', 'Work from home', 'Fitness for a new job', 'Sports fitness'],
    },
    {
      title: 'WHO IT IS FOR',
      items: ['Students', 'IT employees', 'BPO and call centre staff', 'Bank employees'],
    },
    {
      title: 'GUIDES',
      items: [
        'How to get a certificate online',
        'Is an online certificate valid?',
        'What is a medical certificate?',
        'What a certificate should include',
        'Sick leave or fitness certificate?',
        'If the doctor declines your request',
      ],
    },
  ];

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md shadow-xs transition-colors"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <button
            type="button"
            onClick={onHomeClick}
            className="flex items-center gap-2.5 font-bold text-lg sm:text-xl text-slate-900 group cursor-pointer"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs group-hover:scale-105 transition-transform">
              <LogoIcon className="h-5 w-5" />
            </div>
            <span className="tracking-tight text-blue-900 font-extrabold">{brand.logoText}</span>
          </button>

          {/* Desktop Navigation - Center Aligned Menus */}
          <nav className="hidden lg:flex items-center gap-1.5" aria-label="Main navigation">
            <button
              type="button"
              onClick={onHomeClick}
              className="rounded-lg px-3 py-2 text-sm font-bold text-slate-800 hover:text-blue-600 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Home
            </button>

            {/* Services Dropdown: Centered directly below the button */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === 'services' ? null : 'services')}
                onMouseEnter={() => setActiveMenu('services')}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold transition-colors cursor-pointer ${
                  activeMenu === 'services' ? 'text-blue-600 bg-slate-50' : 'text-slate-800 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                <span>Services</span>
                <ChevronDown className={`h-3.5 w-3.5 text-slate-500 transition-transform duration-200 ${activeMenu === 'services' ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {activeMenu === 'services' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, x: '-50%' }}
                    animate={{ opacity: 1, y: 0, x: '-50%' }}
                    exit={{ opacity: 0, y: 6, x: '-50%' }}
                    transition={{ duration: 0.15 }}
                    onMouseLeave={() => setActiveMenu(null)}
                    className="absolute left-1/2 top-full pt-2 w-72 z-50"
                  >
                    <div className="rounded-2xl border border-slate-200/95 bg-white/98 backdrop-blur-xl p-2.5 shadow-2xl">
                      <div className="space-y-1">
                        {servicesList.map((srv) => {
                          const Icon = srv.icon;
                          return (
                            <button
                              key={srv.name}
                              type="button"
                              onClick={() => {
                                setActiveMenu(null);
                                if (onSelectService) onSelectService(srv.name);
                              }}
                              className="w-full flex items-center gap-3 p-2.5 rounded-xl text-left hover:bg-blue-50/90 transition-colors group cursor-pointer"
                            >
                              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white shrink-0 transition-colors">
                                <Icon className="h-4 w-4" />
                              </div>
                              <div>
                                <span className="text-xs font-semibold text-slate-600 group-hover:text-blue-600 transition-colors block">
                                  {srv.name}
                                </span>
                                <span className="text-[11px] text-slate-400 font-normal line-clamp-1 block">
                                  {srv.desc}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                      <div className="mt-2 pt-2 border-t border-slate-100 px-2.5 pb-1">
                        <a
                          href="#services"
                          onClick={() => setActiveMenu(null)}
                          className="flex items-center justify-between text-xs font-bold text-blue-600 hover:underline"
                        >
                          <span>Explore services</span>
                          <ArrowRight className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* How it works */}
            <a
              href="#how-it-works"
              className="rounded-lg px-3 py-2 text-sm font-bold text-slate-800 hover:text-blue-600 hover:bg-slate-50 transition-colors"
            >
              How it works
            </a>

            {/* Countries Dropdown: Centered directly below the button */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === 'countries' ? null : 'countries')}
                onMouseEnter={() => setActiveMenu('countries')}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold transition-colors cursor-pointer ${
                  activeMenu === 'countries' ? 'text-blue-600 bg-slate-50' : 'text-slate-800 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                <span>Countries</span>
                <ChevronDown className={`h-3.5 w-3.5 text-slate-500 transition-transform duration-200 ${activeMenu === 'countries' ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {activeMenu === 'countries' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, x: '-50%' }}
                    animate={{ opacity: 1, y: 0, x: '-50%' }}
                    exit={{ opacity: 0, y: 6, x: '-50%' }}
                    transition={{ duration: 0.15 }}
                    onMouseLeave={() => setActiveMenu(null)}
                    className="absolute left-1/2 top-full pt-2 w-80 z-50"
                  >
                    <div className="rounded-2xl border border-slate-200/95 bg-white/98 backdrop-blur-xl p-3 shadow-2xl">
                      <div className="grid grid-cols-2 gap-1.5">
                        {countries.map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => {
                              setActiveMenu(null);
                              if (onSelectCountry) onSelectCountry(c);
                            }}
                            className="flex items-center gap-2.5 p-2 rounded-xl text-left hover:bg-blue-50/80 transition-colors group cursor-pointer"
                          >
                            <CountryFlag country={c} className="w-5 h-5" />
                            <span className="text-xs font-medium text-slate-600 group-hover:text-blue-600 transition-colors">
                              {c}
                            </span>
                          </button>
                        ))}
                      </div>
                      <div className="mt-2.5 pt-2 border-t border-slate-100 px-1">
                        <a
                          href="#countries"
                          onClick={() => setActiveMenu(null)}
                          className="flex items-center justify-between text-xs font-bold text-blue-600 hover:underline"
                        >
                          <span>See all countries</span>
                          <ArrowRight className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Guides Mega-Menu: Centered neatly on screen */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setActiveMenu(activeMenu === 'guides' ? null : 'guides')}
                onMouseEnter={() => setActiveMenu('guides')}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold transition-colors cursor-pointer ${
                  activeMenu === 'guides' ? 'text-blue-600 bg-slate-50' : 'text-slate-800 hover:text-blue-600 hover:bg-slate-50'
                }`}
              >
                <span>Guides</span>
                <ChevronDown className={`h-3.5 w-3.5 text-slate-500 transition-transform duration-200 ${activeMenu === 'guides' ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {activeMenu === 'guides' && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, x: '-50%' }}
                    animate={{ opacity: 1, y: 0, x: '-50%' }}
                    exit={{ opacity: 0, y: 6, x: '-50%' }}
                    transition={{ duration: 0.15 }}
                    onMouseLeave={() => setActiveMenu(null)}
                    className="fixed left-1/2 top-16 pt-2 w-[720px] max-w-[94vw] z-50"
                  >
                    <div className="rounded-3xl border border-slate-200/95 bg-white/98 backdrop-blur-xl p-6 shadow-2xl">
                      <div className="grid grid-cols-4 gap-6">
                        {guideCategories.map((cat) => (
                          <div key={cat.title}>
                            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                              {cat.title}
                            </div>
                            <ul className="space-y-1.5">
                              {cat.items.map((item) => (
                                <li key={item}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setActiveMenu(null);
                                      if (onSelectGuide) onSelectGuide(item);
                                    }}
                                    className="text-left text-xs font-medium text-slate-500 hover:text-blue-600 transition-colors leading-relaxed cursor-pointer block py-0.5"
                                  >
                                    {item}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="mt-5 pt-3.5 border-t border-slate-100">
                        <a
                          href="#all"
                          onClick={() => setActiveMenu(null)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline"
                        >
                          <span>All certificates and guides</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* FAQs */}
            <a
              href="#faq"
              className="rounded-lg px-3 py-2 text-sm font-bold text-slate-800 hover:text-blue-600 hover:bg-slate-50 transition-colors"
            >
              FAQs
            </a>
          </nav>

          {/* Right: Brand Switcher + Language Selector + Apply Now CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Direct Brand Switcher in Navbar */}
            <a
              href={`?brand=${brand.id === 'dr' ? 'gmc' : 'dr'}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 hover:bg-white hover:border-blue-300 hover:text-blue-600 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs hover:shadow-xs transition-all cursor-pointer"
              title={`Switch to ${brand.id === 'dr' ? 'GetMedicalCertificate' : 'DrCertificate'}`}
            >
              <span className="text-[10px] text-blue-600 font-bold">⇄</span>
              <span className="hidden xl:inline text-slate-500">Brand:</span>
              <span className="font-bold text-slate-800">{brand.id === 'dr' ? 'GetMedicalCert' : 'DrCertificate'}</span>
            </a>

            {/* Language Selector Dropdown with English Country & Language Labels */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen(!langOpen)}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all cursor-pointer"
              >
                <UKFlag className="w-4 h-4" />
                <span>{selectedLang}</span>
                <ChevronDown className="h-3 w-3 text-slate-500" />
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.1 }}
                    className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-slate-200/95 bg-white/98 backdrop-blur-xl p-2 shadow-xl z-50"
                  >
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => {
                          setSelectedLang(l.code);
                          setLangOpen(false);
                        }}
                        className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                          selectedLang === l.code
                            ? 'bg-blue-50 text-blue-800'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          {l.flagCountry === 'UK' ? <UKFlag className="w-5 h-5 shrink-0" /> : <CountryFlag country={l.flagCountry} className="w-5 h-5 shrink-0" />}
                          <div className="flex flex-col text-left">
                            <span className="text-xs font-bold text-slate-800 leading-tight">{l.name}</span>
                            <span className="text-[10px] text-slate-400 font-medium leading-tight">{l.sub}</span>
                          </div>
                        </div>
                        {selectedLang === l.code && <Check className="h-3.5 w-3.5 text-blue-600 shrink-0" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Primary Apply Button */}
            <button
              type="button"
              onClick={onApply}
              className="hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/20 hover:shadow-lg transition-all cursor-pointer"
            >
              Apply now
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden rounded-xl p-2 text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden border-t border-slate-200 bg-white/95 backdrop-blur-md px-4 py-6 space-y-4 shadow-xl"
          >
            <div className="flex flex-col gap-2 font-bold text-slate-900">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  if (onHomeClick) onHomeClick();
                }}
                className="px-3 py-2 rounded-lg hover:bg-slate-50 text-left"
              >
                Home
              </button>
              <a
                href="#services"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-50"
              >
                Services
              </a>
              <a
                href="#how-it-works"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-50"
              >
                How it works
              </a>
              <a
                href="#countries"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-50"
              >
                Countries
              </a>
              <a
                href="#faq"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg hover:bg-slate-50"
              >
                FAQs
              </a>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onApply();
                }}
                className="w-full py-3 rounded-full bg-blue-600 text-white font-bold text-center text-sm shadow-md"
              >
                Apply now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
