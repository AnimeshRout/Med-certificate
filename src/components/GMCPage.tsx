'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Zap,
  CheckCircle2,
  FileCheck,
  Clock,
  Globe,
  Activity,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Lock,
  HeartPulse,
  Thermometer,
  Dumbbell,
  Home as HomeIcon,
  Plane,
  AlertCircle,
  HelpCircle,
  Check,
  ExternalLink,
  MessageSquare,
  Users,
  Award,
  Calendar,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  Send,
  Building,
  CheckCheck,
  Briefcase,
  GraduationCap,
  Laptop,
  Heart,
  Share2,
  FileText,
  Calculator,
  BookOpen,
  Star,
  Menu,
  X,
} from 'lucide-react';
import { GenericEuroFlag, EUFlag } from './Flags';

interface GMCPageProps {
  onApply: () => void;
}

type GMCView = 'home' | 'about' | 'contact' | 'service' | 'country' | 'blog';

export default function GMCPage({ onApply }: GMCPageProps) {
  const [currentView, setCurrentView] = useState<GMCView>('home');
  const [selectedServiceTitle, setSelectedServiceTitle] = useState('Sick Leave Certificate');
  const [selectedCountryName, setSelectedCountryName] = useState('Ireland');

  // Blog state
  const [selectedBlogArticle, setSelectedBlogArticle] = useState<string | null>(null);
  const [activeBlogCategory, setActiveBlogCategory] = useState<string>('All articles');
  const [activeBlogTOC, setActiveBlogTOC] = useState<string>('Tendonitis Recovery Time by Body Area');
  const [activeServiceTOC, setActiveServiceTOC] = useState<string>("Who It's For");

  const [activeDropdown, setActiveDropdown] = useState<'services' | 'countries' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFAQ, setActiveFAQ] = useState<number | null>(0);
  const [certModalOpen, setCertModalOpen] = useState(false);

  // Contact form state
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const navRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavigate = (view: GMCView) => {
    setCurrentView(view);
    if (view === 'blog') {
      setSelectedBlogArticle(null);
    }
    setActiveDropdown(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectService = (title: string) => {
    setSelectedServiceTitle(title);
    setCurrentView('service');
    setActiveDropdown(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCountry = (country: string) => {
    setSelectedCountryName(country);
    setCurrentView('country');
    setActiveDropdown(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Full European Countries list matching screenshot bf6c0efa.jpg
  const euroDropdownCountries = [
    'Albania', 'Andorra', 'Austria', 'Belgium', 'Bosnia & Herzegovina',
    'Bulgaria', 'Croatia', 'Cyprus', 'Czechia', 'Denmark',
    'Estonia', 'Finland', 'France', 'Germany', 'Greece',
    'Hungary', 'Iceland', 'Ireland', 'Italy', 'Latvia',
    'Liechtenstein', 'Lithuania', 'Luxembourg', 'Malta', 'Moldova',
    'Monaco', 'Montenegro', 'Netherlands', 'North Macedonia', 'Norway',
    'Poland', 'Portugal', 'Romania', 'San Marino', 'Serbia',
    'Slovakia', 'Slovenia', 'Spain', 'Sweden', 'Switzerland',
    'Ukraine', 'United Kingdom',
  ];

  const quickCerts = [
    {
      title: 'Sick Leave Certificate',
      price: '€34.99',
      iconEmoji: '📋',
      icon: Thermometer,
      desc: 'Work or school absence due to illness, usually from day 8',
      image: 'https://getmedicalcertificate.com/sick.webp',
    },
    {
      title: 'Fitness Certificate',
      price: '€34.99',
      iconEmoji: '💪',
      icon: HeartPulse,
      desc: 'General clearance that you are fit for physical activity',
      image: 'https://getmedicalcertificate.com/gym.webp',
    },
    {
      title: 'Sports Fitness Certificate',
      price: '€34.99',
      iconEmoji: '⚽',
      icon: Dumbbell,
      desc: 'Medical clearance to train and compete in sport',
      image: 'https://getmedicalcertificate.com/sports.webp',
    },
    {
      title: 'Work From Home',
      price: '€34.99',
      iconEmoji: '🏠',
      icon: HomeIcon,
      desc: 'GP note suggesting work from home due to illness',
      image: 'https://getmedicalcertificate.com/gym.webp',
    },
  ];

  const faqs = [
    {
      q: 'Will my employer or university accept this certificate?',
      a: 'Yes. Every certificate is issued by a registered medical doctor licensed within Europe, containing their medical council registration number (e.g. IMC in Ireland, ÄK in Germany, RPPS in France) and an instant digital verification reference that HR or admissions can verify.',
    },
    {
      q: 'How fast will I receive my certificate?',
      a: 'Approved certificates are typically delivered as a secure PDF via email within 30 to 60 minutes after the reviewing doctor completes your assessment.',
    },
    {
      q: 'What happens if the doctor declines my request?',
      a: 'If a doctor decides after clinical review that a certificate cannot safely be issued, you are automatically refunded 100% of the €34.99 fee.',
    },
    {
      q: 'Are these certificates valid across the European Union and EEA?',
      a: 'Yes, our network of registered doctors practices cross-border telemedicine adhering to European healthcare standards, accepted across 40+ European nations.',
    },
    {
      q: 'Do I need to install an app or join a video call?',
      a: 'No app download is required. The assessment is completed entirely through our secure, mobile-friendly online portal.',
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-800 font-sans">
      {/* ─── 1. Glassmorphism European Navbar with Interactive Dropdowns ─── */}
      <header
        ref={navRef}
        className="sticky top-0 z-40 border-b border-purple-100/80 bg-white/95 backdrop-blur-md shadow-xs"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="flex items-center gap-2.5 group cursor-pointer"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4F1787] text-white shadow-xs group-hover:scale-105 transition-transform">
                <ShieldCheck className="h-5 w-5 text-purple-200" />
              </div>
              <span className="text-lg sm:text-xl font-extrabold tracking-tight text-purple-800">
                <span className="hidden sm:inline">GetMedicalCertificate</span>
                <span className="sm:hidden">GMC</span>
              </span>
            </button>

            {/* Nav Items */}
            <nav className="hidden md:flex items-center gap-3 text-sm font-semibold text-slate-600">
              {/* Home */}
              <button
                type="button"
                onClick={() => handleNavigate('home')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  currentView === 'home' && activeDropdown === null
                    ? 'text-[#4F1787] bg-purple-50 font-bold'
                    : 'hover:text-[#4F1787] hover:bg-slate-50'
                }`}
              >
                Home
              </button>

              {/* Services Dropdown (Screenshot df112315.jpg) */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setActiveDropdown(activeDropdown === 'services' ? null : 'services')
                  }
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                    activeDropdown === 'services'
                      ? 'text-[#4F1787] bg-purple-50'
                      : 'hover:text-[#4F1787] hover:bg-slate-50'
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      activeDropdown === 'services' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {activeDropdown === 'services' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 top-full mt-2 w-64 rounded-2xl border border-purple-100 bg-white/98 backdrop-blur-xl p-2.5 shadow-xl z-50 space-y-1"
                    >
                      {[
                        'Sick Leave Certificate',
                        'Fitness Certificate',
                        'Sports Fitness Certificate',
                        'Medical Certificate',
                      ].map((srv) => (
                        <button
                          key={srv}
                          type="button"
                          onClick={() => handleSelectService(srv)}
                          className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-700 hover:text-[#4F1787] hover:bg-purple-50/80 transition-colors cursor-pointer"
                        >
                          {srv}
                        </button>
                      ))}
                      <div className="pt-2 border-t border-slate-100 px-1">
                        <button
                          type="button"
                          onClick={() => handleSelectService('Sick Leave Certificate')}
                          className="w-full text-left px-2.5 py-1 text-xs font-bold text-[#4F1787] hover:underline flex items-center justify-between cursor-pointer"
                        >
                          <span>All services →</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Countries Dropdown (Screenshot bf6c0efa.jpg) */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setActiveDropdown(activeDropdown === 'countries' ? null : 'countries')
                  }
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                    activeDropdown === 'countries'
                      ? 'text-[#4F1787] bg-purple-50'
                      : 'hover:text-[#4F1787] hover:bg-slate-50'
                  }`}
                >
                  <span>Countries</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      activeDropdown === 'countries' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {activeDropdown === 'countries' && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 top-full mt-2 w-64 max-h-80 overflow-y-auto rounded-2xl border border-purple-100 bg-white/98 backdrop-blur-xl p-2 shadow-xl z-50 space-y-1"
                    >
                      {euroDropdownCountries.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => handleSelectCountry(c)}
                          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 hover:text-[#4F1787] hover:bg-purple-50/80 transition-colors cursor-pointer text-left"
                        >
                          <GenericEuroFlag country={c} className="w-4 h-4 shrink-0" />
                          <span className="truncate">{c}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* About us Navigation */}
              <button
                type="button"
                onClick={() => handleNavigate('about')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  currentView === 'about'
                    ? 'text-[#4F1787] bg-purple-50 font-bold'
                    : 'hover:text-[#4F1787] hover:bg-slate-50'
                }`}
              >
                About us
              </button>

              {/* Blogs Navigation */}
              <button
                type="button"
                onClick={() => handleNavigate('blog')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  currentView === 'blog'
                    ? 'text-[#4F1787] bg-purple-50 font-bold'
                    : 'hover:text-[#4F1787] hover:bg-slate-50'
                }`}
              >
                Blogs
              </button>

              {/* Contact Us Navigation */}
              <button
                type="button"
                onClick={() => handleNavigate('contact')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  currentView === 'contact'
                    ? 'text-[#4F1787] bg-purple-50 font-bold'
                    : 'hover:text-[#4F1787] hover:bg-slate-50'
                }`}
              >
                Contact Us
              </button>
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              {/* Quick Brand Switcher in Navbar - compact on mobile */}
              <a
                href="?brand=dr"
                className="flex items-center gap-1 sm:gap-1.5 rounded-full bg-blue-50/90 hover:bg-blue-100 text-[#0F2B5C] px-2.5 sm:px-3.5 py-1.5 text-[10px] sm:text-xs font-bold transition-all border border-blue-200 shadow-xs group"
                title="Switch to DrCertificate"
              >
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="hidden sm:inline">DrCertificate</span>
                <span className="sm:hidden">Dr</span>
                <ArrowRight className="h-3 w-3 text-blue-500 group-hover:translate-x-0.5 transition-transform" />
              </a>

              {/* Coral CTA Button */}
              <button
                type="button"
                onClick={onApply}
                className="hidden sm:block rounded-full bg-[#FF4B55] hover:bg-[#E5434C] text-white text-xs sm:text-sm font-bold px-5 sm:px-6 py-2.5 shadow-md shadow-rose-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                Get a certificate
              </button>

              {/* Mobile Hamburger Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden flex items-center justify-center h-10 w-10 rounded-xl hover:bg-purple-50 text-slate-600 transition-colors cursor-pointer"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="md:hidden overflow-hidden border-t border-purple-100"
              >
                <nav className="px-4 py-4 space-y-1 bg-white">
                  <button
                    type="button"
                    onClick={() => { handleNavigate('home'); setMobileMenuOpen(false); }}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                      currentView === 'home' ? 'text-[#4F1787] bg-purple-50 font-bold' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Home
                  </button>
                  {['Sick Leave Certificate', 'Fitness Certificate', 'Sports Fitness Certificate', 'Medical Certificate'].map((srv) => (
                    <button
                      key={srv}
                      type="button"
                      onClick={() => { handleSelectService(srv); setMobileMenuOpen(false); }}
                      className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-medium text-slate-600 hover:text-[#4F1787] hover:bg-purple-50 transition-colors cursor-pointer pl-8"
                    >
                      {srv}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => { handleNavigate('about'); setMobileMenuOpen(false); }}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                      currentView === 'about' ? 'text-[#4F1787] bg-purple-50 font-bold' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    About us
                  </button>
                  <button
                    type="button"
                    onClick={() => { handleNavigate('blog'); setMobileMenuOpen(false); }}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                      currentView === 'blog' ? 'text-[#4F1787] bg-purple-50 font-bold' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Blogs
                  </button>
                  <button
                    type="button"
                    onClick={() => { handleNavigate('contact'); setMobileMenuOpen(false); }}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                      currentView === 'contact' ? 'text-[#4F1787] bg-purple-50 font-bold' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Contact Us
                  </button>
                  <a
                    href="?brand=dr"
                    className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-[#0F2B5C] hover:bg-blue-50 transition-colors"
                  >
                    <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    Switch to DrCertificate
                  </a>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* ─── 2. VIEW SWITCHER (HOME vs ABOUT US vs CONTACT US vs SERVICE vs COUNTRY) ─── */}
      <main className="flex-1">
        {currentView === 'about' ? (
          /* ══════════════════════════════════════════════════════════════════
             ABOUT US PAGE (Matches screenshots 2957803f, 77c6a3c4, ddce67a8, 88673fd0)
             ══════════════════════════════════════════════════════════════════ */
          <div className="bg-white">
            {/* Breadcrumb */}
            <div className="border-b border-slate-100 bg-slate-50/70 py-3">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs font-semibold text-slate-500">
                <button
                  type="button"
                  onClick={() => handleNavigate('home')}
                  className="hover:text-[#4F1787] cursor-pointer"
                >
                  Home
                </button>
                <ChevronRight className="h-3.5 w-3.5" />
                <span className="text-purple-900 font-bold">About us</span>
              </div>
            </div>

            {/* Hero Section */}
            <section className="py-12 sm:py-16 border-b border-slate-100">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-12 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-7 space-y-6">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-purple-900 tracking-tight leading-tight">
                      Registered doctors, real certificates, no waiting rooms
                    </h1>
                    <p className="text-sm sm:text-base leading-relaxed text-slate-600 font-normal">
                      At GetMedicalCertificate.com, by combining our secure tech with certified medical professionals, we offer an easy and safe method for obtaining genuine medical documents from anywhere and anytime without the need of visiting a clinic. Each case is thoroughly reviewed by a licensed medical professional and the document is issued with their proper registration details, stamp and signature within just 15 minutes* even on weekends and holidays.
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed text-slate-600 font-normal">
                      Our certificates are accepted by employers, educational establishments, airlines, and immigration services in Europe and all over the world. Each certificate is issued with secure digital proof, making it easy for anyone to verify that it&apos;s genuine. Your privacy is our top concern. We apply strong encryption and adhere to GDPR (General Data Protection Regulation) and EU health data compliance standards to ensure your personal health data is completely confidential. Available 24/7 and in various languages, our service is perfect for professionals, students, or travelers who need reliable, discreet medical certification—anytime, anywhere.
                    </p>
                  </div>

                  {/* Collage of doctor images matching screenshot e425698d.jpg */}
                  <div className="lg:col-span-5 flex justify-center">
                    <div className="grid grid-cols-2 gap-3 w-full max-w-md">
                      {/* Top-left: larger image */}
                      <div className="col-span-1 row-span-1 overflow-hidden rounded-2xl shadow-lg">
                        <img
                          src="https://getmedicalcertificate.com/doc1.webp"
                          alt="Doctor consultation"
                          className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      {/* Top-right: image */}
                      <div className="col-span-1 row-span-1 overflow-hidden rounded-2xl shadow-lg">
                        <img
                          src="https://getmedicalcertificate.com/doc3.webp"
                          alt="Medical professional"
                          className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      {/* Bottom: wide image spanning both cols */}
                      <div className="col-span-2 overflow-hidden rounded-2xl shadow-lg">
                        <img
                          src="https://getmedicalcertificate.com/doc2.webp"
                          alt="Doctor video call"
                          className="w-full h-52 object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* By the Numbers (Screenshot 88673fd0.jpg) */}
            <section className="py-14 bg-slate-50/70 border-b border-slate-100">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
                <div className="text-center">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-purple-700">
                    By the numbers
                  </h2>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs text-center space-y-1">
                    <div className="text-3xl sm:text-4xl font-black text-rose-500">480,000+</div>
                    <div className="text-xs text-slate-500 font-medium">Consultations reviewed</div>
                  </div>
                  <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs text-center space-y-1">
                    <div className="text-3xl sm:text-4xl font-black text-rose-500">9 min</div>
                    <div className="text-xs text-slate-500 font-medium">Average wait for review</div>
                  </div>
                  <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs text-center space-y-1">
                    <div className="text-3xl sm:text-4xl font-black text-rose-500">40+</div>
                    <div className="text-xs text-slate-500 font-medium">Countries served across the UK and Europe</div>
                  </div>
                  <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs text-center space-y-1">
                    <div className="text-3xl sm:text-4xl font-black text-rose-500">30 min</div>
                    <div className="text-xs text-slate-500 font-medium">Typical time from approval to PDF</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Trust and Compliance (Screenshot 77c6a3c4.jpg) */}
            <section className="py-16 border-b border-slate-100">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="max-w-2xl space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-700">
                    Trust and compliance
                  </h2>
                  <p className="text-sm sm:text-base text-slate-500">
                    We operate under EU and UK data and telemedicine rules. These are the frameworks and safeguards behind every certificate we issue.
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-xs space-y-3">
                    <h3 className="font-bold text-sm text-slate-700">Registered doctors</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Our clinicians hold current registration in the markets we serve, including the General Medical Council (GMC) in the UK. A certificate is only ever issued by a registered clinician.
                    </p>
                  </div>
                  <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-xs space-y-3">
                    <h3 className="font-bold text-sm text-slate-700">GDPR</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Your data is processed under UK and EU GDPR (Regulation 2016/679). You can request deletion of your data at any time.
                    </p>
                  </div>
                  <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-xs space-y-3">
                    <h3 className="font-bold text-sm text-slate-700">eIDAS</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Certificates carry a digital signature valid under EU Regulation 910/2014 (eIDAS), and are widely accepted across Europe.
                    </p>
                  </div>
                  <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-xs space-y-3">
                    <h3 className="font-bold text-sm text-slate-700">ISO 27001</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      We follow ISO 27001 information security standards for the storage and handling of your data.
                    </p>
                  </div>
                </div>

                {/* Company behind the service table */}
                <div className="p-6 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-3">
                  <h3 className="text-lg font-bold text-slate-700">The company behind the service</h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    GetMedicalCertificate is operated by HealthVenture OÜ, a company registered in Estonia. We serve customers across the UK and Europe.
                  </p>
                  <div className="pt-2 flex items-center gap-6 text-xs text-slate-500">
                    <div><strong>Legal entity:</strong> HealthVenture OÜ</div>
                    <div><strong>Jurisdiction:</strong> Estonia / European Union</div>
                  </div>
                </div>
              </div>
            </section>

            {/* What we believe (Screenshot ddce67a8.jpg) */}
            <section className="py-16 bg-slate-50/50 border-b border-slate-100">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="text-center max-w-2xl mx-auto space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-700">What we believe</h2>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2.5">
                    <h3 className="font-bold text-sm text-slate-700">A doctor decides, always</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Every request is reviewed by a registered clinician. No automatic approvals, no certificate issued without a medical judgement behind it.
                    </p>
                  </div>
                  <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2.5">
                    <h3 className="font-bold text-sm text-slate-700">Honest about the rules</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Sick leave law differs by country. Where an online certificate does not fit local rules, we tell you before you pay rather than sell you a document that will not hold up.
                    </p>
                  </div>
                  <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2.5">
                    <h3 className="font-bold text-sm text-slate-700">Private by design</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Only the reviewing doctor sees your medical details. Your employer sees the certificate, never your health history.
                    </p>
                  </div>
                  <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2.5">
                    <h3 className="font-bold text-sm text-slate-700">You pay for a decision, not a document</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      If a doctor decides a certificate is not right for your case, you get a full refund. The clinical review is what you are paying for.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Need a certificate CTA banner */}
            <section className="py-12 bg-white text-center">
              <div className="mx-auto max-w-xl px-4 space-y-4">
                <h2 className="text-2xl sm:text-3xl font-black text-purple-900">Need a certificate?</h2>
                <p className="text-sm text-slate-600">
                  A registered doctor reviews your request, usually within 30 minutes. You pay only if a certificate is issued.
                </p>
                <button
                  type="button"
                  onClick={onApply}
                  className="rounded-full bg-[#FF4B55] hover:bg-[#E5434C] text-white font-bold text-sm px-8 py-3.5 shadow-lg shadow-rose-500/20 cursor-pointer"
                >
                  Get my certificate
                </button>
              </div>
            </section>
          </div>
        ) : currentView === 'contact' ? (
          /* ══════════════════════════════════════════════════════════════════
             CONTACT US PAGE (Matches screenshots 86608c12, 9994c454, f4e727af)
             ══════════════════════════════════════════════════════════════════ */
          <div className="bg-white">
            {/* Breadcrumb */}
            <div className="border-b border-slate-100 bg-slate-50/70 py-3">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs font-semibold text-slate-500">
                <button
                  type="button"
                  onClick={() => handleNavigate('home')}
                  className="hover:text-[#4F1787] cursor-pointer"
                >
                  Home
                </button>
                <ChevronRight className="h-3.5 w-3.5" />
                <span className="text-purple-900 font-bold">Contact Us</span>
              </div>
            </div>

            {/* Header */}
            <section className="py-12 sm:py-16 border-b border-slate-100">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
                <div className="text-xs font-bold uppercase tracking-wider text-purple-700">
                  Contact Us
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-purple-900 tracking-tight">
                  Talk to a human
                </h1>
                <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
                  Need help with a certificate, a refund, or verifying a document an employee sent you? Our care team is here. For a new certificate the fastest route is the request form — a registered doctor reviews it, usually within 30 minutes.
                </p>

                {/* 4 Contact Cards */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 pt-6">
                  <div className="p-6 rounded-2xl bg-slate-50/70 border border-slate-200/80 shadow-xs space-y-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-[#4F1787]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="text-xs font-bold text-slate-400 uppercase">Email</div>
                    <div className="text-sm font-bold text-purple-900 break-all">care@getmedicalcertificate.com</div>
                    <p className="text-xs text-slate-500">Best for billing, refunds, and general questions. We reply within one working day.</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-50/70 border border-slate-200/80 shadow-xs space-y-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-[#4F1787]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="text-xs font-bold text-slate-400 uppercase">Phone</div>
                    <div className="text-sm font-bold text-purple-900">+372 5601 1442</div>
                    <p className="text-xs text-slate-500">Monday to Friday, 9:00–18:00 CET. For anything clinical, please use the request form.</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-50/70 border border-slate-200/80 shadow-xs space-y-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-[#4F1787]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div className="text-xs font-bold text-slate-400 uppercase">Registered office</div>
                    <div className="text-sm font-bold text-purple-900">Narva mnt 5, Tallinn, 10117, Estonia</div>
                    <p className="text-xs text-slate-500">HealthVenture OÜ. Postal enquiries only — we do not see patients in person.</p>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-50/70 border border-slate-200/80 shadow-xs space-y-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-[#4F1787]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div className="text-xs font-bold text-slate-400 uppercase">Response time</div>
                    <div className="text-sm font-bold text-purple-900">Within 1 working day</div>
                    <p className="text-xs text-slate-500">Certificate requests are reviewed by a doctor, usually within 30 minutes of submission.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* "What do you need help with?" 3 Cards */}
            <section className="py-14 bg-slate-50/40 border-b border-slate-100">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
                <h2 className="text-xl sm:text-2xl font-black text-purple-900">
                  What do you need help with?
                </h2>

                <div className="grid gap-6 md:grid-cols-3">
                  <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
                    <div className="space-y-2">
                      <h3 className="font-bold text-base text-slate-800">I need a certificate</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Don&apos;t email us — the request form is faster. Fill it in and a registered doctor reviews your case, usually within 30 minutes. You only pay if a certificate is issued.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onApply}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#FF4B55] hover:bg-[#E5434C] text-white font-bold text-xs shadow-xs cursor-pointer"
                    >
                      Start a request
                    </button>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
                    <div className="space-y-2">
                      <h3 className="font-bold text-base text-slate-800">I&apos;m an employer verifying a document</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Every certificate carries a unique reference code and a verification link. Open it to confirm the document is genuine — no medical detail is ever shown.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCertModalOpen(true)}
                      className="text-xs font-bold text-[#4F1787] hover:underline text-left cursor-pointer"
                    >
                      Verify a certificate →
                    </button>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between">
                    <div className="space-y-2">
                      <h3 className="font-bold text-base text-slate-800">Billing, refunds or my data</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Email care@getmedicalcertificate.com. If a doctor decided a certificate was not right for your case, your refund is automatic — reply to your confirmation email if it has not arrived.
                      </p>
                    </div>
                    <a
                      href="mailto:care@getmedicalcertificate.com"
                      className="text-xs font-bold text-[#4F1787] hover:underline text-left"
                    >
                      Email the care team →
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* "Send us a message" interactive form */}
            <section className="py-16 border-b border-slate-100">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-12 lg:grid-cols-12 items-start">
                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-black text-purple-900">Send us a message</h2>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        Fill in the form and our care team will get back to you, usually within one working day.
                      </p>
                    </div>

                    {contactSubmitted ? (
                      <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 space-y-2">
                        <div className="flex items-center gap-2 font-bold text-sm">
                          <CheckCheck className="h-5 w-5 text-emerald-600" />
                          <span>Message sent successfully!</span>
                        </div>
                        <p className="text-xs text-emerald-700">
                          Thank you for contacting our European care desk. A team member will respond to {contactForm.email} within 1 working day.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setContactSubmitted(false);
                            setContactForm({ name: '', email: '', subject: '', message: '' });
                          }}
                          className="text-xs font-bold underline text-emerald-900 pt-2 cursor-pointer"
                        >
                          Send another message
                        </button>
                      </div>
                    ) : (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          setContactSubmitted(true);
                        }}
                        className="space-y-4"
                      >
                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Your name</label>
                          <input
                            type="text"
                            required
                            value={contactForm.name}
                            onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
                            placeholder="John Doe"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
                          <input
                            type="email"
                            required
                            value={contactForm.email}
                            onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
                            placeholder="john@example.com"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
                          <input
                            type="text"
                            required
                            value={contactForm.subject}
                            onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
                            placeholder="Certificate status inquiry"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 mb-1">Message</label>
                          <textarea
                            rows={4}
                            required
                            value={contactForm.message}
                            onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
                            placeholder="How can we help you?"
                          />
                        </div>

                        <button
                          type="submit"
                          className="py-3 px-6 rounded-xl bg-[#4F1787] hover:bg-[#3E116B] text-white font-bold text-xs shadow-md transition-all cursor-pointer flex items-center gap-2"
                        >
                          <span>Send message</span>
                          <Send className="h-3.5 w-3.5" />
                        </button>
                      </form>
                    )}
                  </div>

                  {/* Company Info Box */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="p-6 rounded-3xl bg-purple-50/60 border border-purple-100 space-y-4">
                      <h3 className="font-bold text-sm text-purple-950">The company behind the service</h3>
                      <div className="space-y-2 text-xs text-slate-600">
                        <div><strong>Legal entity:</strong> HealthVenture OÜ</div>
                        <div><strong>Registered address:</strong> Narva mnt 5, Tallinn, Harju Maakond, 10117, Estonia</div>
                        <div><strong>Email:</strong> care@getmedicalcertificate.com</div>
                        <div><strong>Phone:</strong> +372 5601 1442</div>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 space-y-1">
                      <div className="font-bold text-rose-900 flex items-center gap-1.5">
                        <AlertCircle className="h-4 w-4" />
                        <span>Emergency Notice</span>
                      </div>
                      <p>
                        This service does not replace urgent or ongoing care from your own doctor. If this is an emergency, call 999 or 112, or go to your nearest emergency department. Do not use this contact page for medical emergencies.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        ) : currentView === 'blog' ? (
          /* ══════════════════════════════════════════════════════════════════
             BLOG LISTING & READER VIEW (Matches screenshots beeb5a0c.png, c73410a3)
             ══════════════════════════════════════════════════════════════════ */
          <div className="bg-white">
            {/* Breadcrumb */}
            <div className="border-b border-slate-100 bg-slate-50/70 py-3">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs font-semibold text-slate-500">
                <button
                  type="button"
                  onClick={() => handleNavigate('home')}
                  className="hover:text-[#4F1787] cursor-pointer"
                >
                  Home
                </button>
                <ChevronRight className="h-3.5 w-3.5" />
                <button
                  type="button"
                  onClick={() => setSelectedBlogArticle(null)}
                  className={`hover:text-[#4F1787] cursor-pointer ${
                    !selectedBlogArticle ? 'text-purple-900 font-bold' : ''
                  }`}
                >
                  Blogs
                </button>
                {selectedBlogArticle && (
                  <>
                    <ChevronRight className="h-3.5 w-3.5" />
                    <span className="text-purple-900 font-bold truncate max-w-xs sm:max-w-md">
                      Tendonitis sick note, time off work and recovery
                    </span>
                  </>
                )}
              </div>
            </div>

            {selectedBlogArticle ? (
              /* ─── 1. Article Reader View with Table of Contents & AI Pills (Screenshot beeb5a0c.png) ─── */
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
                <button
                  type="button"
                  onClick={() => setSelectedBlogArticle(null)}
                  className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#4F1787] hover:underline cursor-pointer"
                >
                  <span>← Back to all articles</span>
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                  {/* Left Sticky Table of Contents (Exact match to screenshot beeb5a0c.png) */}
                  <aside className="lg:col-span-4 hidden lg:block sticky top-24 space-y-4">
                    <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      CONTENTS
                    </div>
                    <nav className="space-y-1 text-xs border-l-2 border-slate-200">
                      {[
                        'Can You Get a Sick Note for Tendonitis?',
                        'How Much Time Off Work for Tendonitis Is Typical?',
                        'Tendonitis Recovery Time by Body Area',
                        'What Tendonitis Does to Your Work Day',
                        'How to Get a Tendonitis Sick Note Online',
                        'Online Certificate Providers Compared',
                        'Practical Steps to Speed Up Recovery',
                        'Frequently Asked Questions',
                      ].map((item) => {
                        const isActive = item === activeBlogTOC;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setActiveBlogTOC(item)}
                            className={`w-full text-left pl-3.5 py-2 font-medium transition-colors cursor-pointer relative ${
                              isActive
                                ? 'text-rose-600 font-bold border-l-2 -ml-[2px] border-rose-500 bg-rose-50/50 rounded-r-lg'
                                : 'text-slate-500 hover:text-slate-800'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </nav>

                    <div className="pt-6">
                      <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-100 space-y-2.5">
                        <div className="text-xs font-bold text-purple-950">Need a sick note for tendonitis?</div>
                        <p className="text-[11px] text-slate-600 leading-relaxed">
                          A registered doctor reviews your case in ~9 min. Valid across Europe for €34.99.
                        </p>
                        <button
                          type="button"
                          onClick={onApply}
                          className="w-full py-2 px-3 rounded-xl bg-[#FF4B55] hover:bg-[#E5434C] text-white text-xs font-bold shadow-xs cursor-pointer"
                        >
                          Get a certificate
                        </button>
                      </div>
                    </div>
                  </aside>

                  {/* Main Article Body */}
                  <article className="lg:col-span-8 space-y-8">
                    {/* Header */}
                    <div className="space-y-4">
                      <div className="inline-flex items-center gap-2 rounded-full bg-purple-100 text-[#4F1787] px-3 py-1 text-xs font-bold">
                        <span>Europe</span>
                        <span>·</span>
                        <span>Clinical Guide</span>
                      </div>
                      <h1 className="text-2xl sm:text-4xl font-black text-purple-900 tracking-tight leading-tight">
                        Tendonitis sick note, time off work and recovery
                      </h1>

                      {/* Author Pill */}
                      <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-500">
                        <div className="flex items-center gap-2">
                          <div className="h-7 w-7 rounded-full bg-purple-100 text-[#4F1787] flex items-center justify-center font-bold text-xs">
                            AI
                          </div>
                          <span className="font-semibold text-slate-700">Dr. Anjum Ilahi, MBBS MS GMC 7009418</span>
                        </div>
                        <span>·</span>
                        <span>6 min read</span>
                        <span>·</span>
                        <span>Updated November 2026</span>
                      </div>

                      {/* Discuss with AI pills (Exact match to screenshot beeb5a0c.png) */}
                      <div className="pt-2 flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-slate-400">Discuss with AI:</span>
                        {['ChatGPT', 'Claude', 'Perplexity', 'Google AI'].map((ai) => (
                          <span
                            key={ai}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium cursor-pointer transition-colors border border-slate-200/80"
                          >
                            <Sparkles className="h-3 w-3 text-purple-600" />
                            <span>{ai}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="prose prose-purple max-w-none text-slate-600 leading-relaxed text-sm sm:text-base space-y-4 font-normal">
                      <p>
                        Tendonitis recovery time varies widely. The table below gives general ranges, not guarantees. Your own timeline depends on your age, activity level, how early you start treatment and whether the cause continues.
                      </p>
                    </div>

                    {/* Exact Clinical Table from Screenshot beeb5a0c.png */}
                    <div className="overflow-hidden rounded-2xl border border-purple-100 shadow-xs bg-white">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs sm:text-sm">
                          <thead>
                            <tr className="bg-purple-50/80 text-purple-950 font-bold uppercase text-[11px] tracking-wider border-b border-purple-100">
                              <th className="py-3 px-4">BODY AREA</th>
                              <th className="py-3 px-4">COMMON NAME</th>
                              <th className="py-3 px-4">TYPICAL RECOVERY RANGE</th>
                              <th className="py-3 px-4">WORK IMPACT</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-purple-50">
                            {[
                              { area: 'Elbow (outer)', common: 'Tennis elbow', recovery: 'Several weeks to a few months', impact: 'Gripping, lifting, typing' },
                              { area: 'Elbow (inner)', common: "Golfer's elbow", recovery: 'Several weeks to a few months', impact: 'Wrist flexing, carrying' },
                              { area: 'Shoulder', common: 'Rotator cuff tendonitis', recovery: 'Several weeks to a few months', impact: 'Overhead work, reaching' },
                              { area: 'Wrist', common: "De Quervain's tenosynovitis", recovery: 'Several weeks', impact: 'Typing, pinching, lifting' },
                              { area: 'Heel', common: 'Achilles tendonitis', recovery: 'Several weeks to months', impact: 'Standing, walking, driving' },
                              { area: 'Knee', common: 'Patellar tendonitis', recovery: 'Several weeks to months', impact: 'Stairs, squatting, standing' },
                              { area: 'Fingers', common: 'Trigger finger', recovery: 'Weeks, sometimes longer', impact: 'Grip, tools, keyboards' },
                            ].map((row) => (
                              <tr key={row.area} className="hover:bg-purple-50/40 transition-colors">
                                <td className="py-3.5 px-4 font-bold text-purple-900">{row.area}</td>
                                <td className="py-3.5 px-4 text-slate-600">{row.common}</td>
                                <td className="py-3.5 px-4 text-slate-600">{row.recovery}</td>
                                <td className="py-3.5 px-4 text-slate-600">{row.impact}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                      <h2 className="text-xl sm:text-2xl font-black text-purple-900 pt-4">
                        Can You Get a Sick Note for Tendonitis?
                      </h2>
                      <p>
                        Yes. Tendonitis often causes significant functional impairment that prevents regular duties, particularly in desk work requiring continuous typing, manual labor with heavy lifting, or jobs requiring prolonged standing.
                      </p>
                      <p>
                        When resting the affected tendon is necessary to prevent chronic micro-tears and permanent tissue degeneration, a licensed European doctor can issue an official medical certificate (fit note) recommending temporary sickness absence or temporary modified duties.
                      </p>
                    </div>

                    {/* Bottom CTA Card */}
                    <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-50 to-rose-50 border border-purple-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-bold text-purple-950">Need medical leave for tendonitis?</div>
                        <div className="text-xs text-slate-500">Apply online in 5 minutes. Flat €34.99 with full refund guarantee.</div>
                      </div>
                      <button
                        type="button"
                        onClick={onApply}
                        className="rounded-full bg-[#FF4B55] hover:bg-[#E5434C] text-white font-bold text-xs px-6 py-2.5 shadow-md shadow-rose-500/20 cursor-pointer shrink-0"
                      >
                        Request sick note (€34.99)
                      </button>
                    </div>
                  </article>
                </div>
              </div>
            ) : (
              /* ─── 2. Blog Index View with Topic Filters ─── */
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-10">
                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-purple-700">
                    Clinical Knowledge Base
                  </div>
                  <h1 className="text-3xl sm:text-5xl font-black text-purple-900 tracking-tight">
                    Telemedicine & Health Law Guides
                  </h1>
                  <p className="text-sm sm:text-base text-slate-600 max-w-2xl font-normal">
                    Evidence-based articles written and clinically reviewed by registered European physicians.
                  </p>
                </div>

                {/* Topic Filter Pills */}
                <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-4">
                  {[
                    'All articles (146)',
                    'Europe (30)',
                    'Travel (15)',
                    'Sports (14)',
                    'UK Rules (11)',
                    'Work (6)',
                    'Assistance Animals (6)',
                    'Guides (1)',
                  ].map((cat) => {
                    const isActive = cat.startsWith(activeBlogCategory);
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setActiveBlogCategory(cat.split(' ')[0])}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#4F1787] text-white shadow-xs'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {/* Article Grid */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    {
                      id: 'tendonitis',
                      title: 'Tendonitis sick note, time off work and recovery',
                      tag: 'Europe',
                      author: 'Dr. Anjum Ilahi',
                      readTime: '6 min read',
                      desc: 'Can you get a sick note for tendonitis? Typical time off work, recovery ranges by body area, and online fit note rules across European employers.',
                    },
                    {
                      id: 'acne',
                      title: 'Get acne medication in Gran Canaria',
                      tag: 'Travel',
                      author: 'Dr. Lukas Brandt',
                      readTime: '4 min read',
                      desc: 'How tourists and digital nomads in the Canary Islands can legally access prescription dermatology treatments through cross-border EU telemedicine.',
                    },
                    {
                      id: 'ireland',
                      title: 'Online GP consultation in Ireland: How fit notes work',
                      tag: 'UK & Ireland',
                      author: 'Dr. Sinéad Whelan',
                      readTime: '5 min read',
                      desc: 'Understanding medical certificate rules in Ireland, self-certification limits, employer acceptance, and when an illness benefit cert is required.',
                    },
                    {
                      id: 'occupational',
                      title: 'Occupational health referrals and your UK workplace rights',
                      tag: 'Work',
                      author: 'Dr. Anna Kowalska',
                      readTime: '7 min read',
                      desc: 'What happens when your employer requests an independent medical assessment, your right to privacy under GDPR, and fit note statutory rules.',
                    },
                    {
                      id: 'fitness',
                      title: 'Sports club medical certificates: What French & Italian law requires',
                      tag: 'Sports',
                      author: 'Dr. Camille Dubois',
                      readTime: '5 min read',
                      desc: 'Mandatory non-contre-indication certificates for marathons, gyms, and competitive sports leagues in France and Italy.',
                    },
                    {
                      id: 'travel',
                      title: 'Unfit to fly certificates for airline cancellations and insurance',
                      tag: 'Travel',
                      author: 'Dr. Lukas Brandt',
                      readTime: '4 min read',
                      desc: 'How airlines evaluate medical cancellation notes and how registered doctors verify acute travel contraindications.',
                    },
                  ].map((art) => (
                    <div
                      key={art.id}
                      onClick={() => {
                        setSelectedBlogArticle(art.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs hover:border-[#4F1787] hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between group"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-[#4F1787] bg-purple-50 px-2.5 py-1 rounded-full">
                            {art.tag}
                          </span>
                          <span className="text-slate-400">{art.readTime}</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-700 group-hover:text-[#4F1787] transition-colors leading-snug">
                          {art.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal">
                          {art.desc}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs mt-4">
                        <div className="flex items-center gap-2">
                          <img
                            src="https://getmedicalcertificate.com/doc1.webp"
                            alt={art.author}
                            className="h-7 w-7 rounded-full object-cover border border-purple-200"
                          />
                          <div>
                            <span className="font-semibold text-slate-700 block leading-tight">{art.author}</span>
                            <span className="text-[10px] text-slate-400">(MBBS, MS) GMC</span>
                          </div>
                        </div>
                        <span className="font-bold text-[#4F1787] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                          Read article →
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : currentView === 'service' ? (
          /* ══════════════════════════════════════════════════════════════════
             SERVICE SUBPAGE VIEW (Matches screenshot 259976f0.jpg)
             ══════════════════════════════════════════════════════════════════ */
          <div className="bg-white">
            {/* Breadcrumb */}
            <div className="border-b border-slate-100 bg-slate-50/70 py-3">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs font-semibold text-slate-500">
                <button
                  type="button"
                  onClick={() => handleNavigate('home')}
                  className="hover:text-[#4F1787] cursor-pointer"
                >
                  Home
                </button>
                <ChevronRight className="h-3.5 w-3.5" />
                <span>Services</span>
                <ChevronRight className="h-3.5 w-3.5" />
                <span className="text-purple-900 font-bold">{selectedServiceTitle}</span>
              </div>
            </div>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Left Sticky Table of Contents (Exact match to screenshot 259976f0.jpg) */}
                <aside className="lg:col-span-3 hidden lg:block sticky top-24 space-y-4">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    ON THIS PAGE
                  </div>
                  <nav className="space-y-1 text-xs border-l-2 border-slate-200">
                    {[
                      'What Is a Sick Leave Certificate?',
                      "Sick Leave Certificate vs Fit Note vs Doctor's Note",
                      'How It Works',
                      'When You Need a Sick Leave Certificate',
                      'Who Needs One',
                      "Who It's For",
                      'Which Conditions Qualify',
                      'What a Valid Sick Leave Certificate Contains',
                      'Is an Online Sick Note Legal?',
                      'Sick Leave Rules by Country',
                      'Countries and Languages We Cover',
                      'Pricing and Delivery',
                    ].map((item) => {
                      const isActive = item === activeServiceTOC;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setActiveServiceTOC(item)}
                          className={`w-full text-left pl-3.5 py-1.5 font-medium transition-colors cursor-pointer relative ${
                            isActive
                              ? 'text-rose-600 font-bold border-l-2 -ml-[2px] border-rose-500 bg-rose-50/50 rounded-r-lg'
                              : 'text-slate-500 hover:text-slate-800'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </nav>

                  <div className="pt-4">
                    <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-100 space-y-2">
                      <div className="text-xs font-bold text-purple-950">Flat €34.99</div>
                      <div className="text-[11px] text-slate-500">Same-day delivery as verified PDF.</div>
                      <button
                        type="button"
                        onClick={onApply}
                        className="w-full py-2 px-3 rounded-xl bg-[#FF4B55] hover:bg-[#E5434C] text-white text-xs font-bold shadow-xs cursor-pointer"
                      >
                        Start request
                      </button>
                    </div>
                  </div>
                </aside>

                {/* Right Main Content (Exact match to screenshot 259976f0.jpg + f240207a.jpg) */}
                <main className="lg:col-span-9 space-y-12">
                  {/* Hero Intro with Image (matching live site medical-certificate page) */}
                  <div className="space-y-6">
                    <h1 className="text-3xl sm:text-5xl font-black text-purple-900 tracking-tight leading-tight">
                      {selectedServiceTitle}
                    </h1>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                      {/* Left: Description + bullet points */}
                      <div className="space-y-5">
                        <h2 className="text-lg sm:text-xl font-bold text-slate-700 leading-snug">
                          {selectedServiceTitle} Online — Get Yours Same Day From €34.99
                        </h2>
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                          Official medical certificate from registered doctors. For insurance claims, visa applications, legal proceedings, university, disability benefits, and general health documentation worldwide. Same-day PDF.
                        </p>

                        {/* Green checkmark bullet points (matching screenshot f240207a.jpg) */}
                        <ul className="space-y-3">
                          {[
                            'Registered medical professionals — qualified doctors',
                            'Accepted worldwide by insurance, embassies, universities, courts',
                            'Same-day PDF delivery with unique verification reference',
                            'Valid for use in 40+ countries with official credentials',
                            'Includes doctor details, medical findings, digital signature',
                            'Full refund if doctor cannot issue certificate',
                          ].map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 shrink-0 mt-0.5">
                                <Check className="h-3 w-3" />
                              </div>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <button
                          type="button"
                          onClick={onApply}
                          className="rounded-xl bg-[#FF4B55] hover:bg-[#E5434C] text-white font-bold text-sm px-7 py-3.5 shadow-lg shadow-rose-500/20 cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98]"
                        >
                          Get My {selectedServiceTitle.replace(' Certificate', '')} Certificate
                        </button>
                      </div>

                      {/* Right: Service image */}
                      <div className="relative overflow-hidden rounded-2xl shadow-xl group">
                        <img
                          src={
                            selectedServiceTitle.includes('Sick')
                              ? 'https://getmedicalcertificate.com/sick.webp'
                              : selectedServiceTitle.includes('Fitness') && !selectedServiceTitle.includes('Sports')
                              ? 'https://getmedicalcertificate.com/gym.webp'
                              : selectedServiceTitle.includes('Sports')
                              ? 'https://getmedicalcertificate.com/sports.webp'
                              : selectedServiceTitle.includes('Work')
                              ? 'https://getmedicalcertificate.com/gym.webp'
                              : 'https://getmedicalcertificate.com/doctor2.webp'
                          }
                          alt={selectedServiceTitle}
                          className="w-full h-64 sm:h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#4F1787]/20 to-transparent pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Section: "WHO IT'S FOR" / "Who uses a sick leave certificate?" (Screenshot 259976f0.jpg) */}
                  <section className="space-y-6 pt-2">
                    <div className="text-center space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-rose-500">
                        WHO IT&apos;S FOR
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-black text-purple-900">
                        Who uses a sick leave certificate?
                      </h2>
                    </div>

                    {/* 5 Cards matching screenshot 259976f0.jpg */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                      {/* 1. Employees */}
                      <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm text-center flex flex-col items-center justify-between space-y-3 hover:border-purple-300 hover:shadow-md transition-all">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-800">
                          <Briefcase className="h-6 w-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-bold text-sm text-purple-950">Employees</h3>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            Cover a sick day for your employer without a trip to the GP.
                          </p>
                        </div>
                      </div>

                      {/* 2. Students */}
                      <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm text-center flex flex-col items-center justify-between space-y-3 hover:border-purple-300 hover:shadow-md transition-all">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-800">
                          <GraduationCap className="h-6 w-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-bold text-sm text-purple-950">Students</h3>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            Notes for university, exams or placements, accepted by most institutions.
                          </p>
                        </div>
                      </div>

                      {/* 3. Freelancers */}
                      <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm text-center flex flex-col items-center justify-between space-y-3 hover:border-purple-300 hover:shadow-md transition-all">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-800">
                          <Laptop className="h-6 w-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-bold text-sm text-purple-950">Freelancers</h3>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            Documentation for clients or income-protection claims when you can&apos;t work.
                          </p>
                        </div>
                      </div>

                      {/* 4. Travellers */}
                      <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm text-center flex flex-col items-center justify-between space-y-3 hover:border-purple-300 hover:shadow-md transition-all">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-800">
                          <Plane className="h-6 w-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-bold text-sm text-purple-950">Travellers</h3>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            Fit-to-fly letters and cancellation notes for airlines and insurers.
                          </p>
                        </div>
                      </div>

                      {/* 5. Carers */}
                      <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm text-center flex flex-col items-center justify-between space-y-3 hover:border-purple-300 hover:shadow-md transition-all">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-800">
                          <Heart className="h-6 w-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-bold text-sm text-purple-950">Carers</h3>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            Certificates for carer&apos;s leave when someone who depends on you is unwell.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="text-center pt-3">
                      <button
                        type="button"
                        onClick={onApply}
                        className="rounded-full bg-[#FF4B55] hover:bg-[#E5434C] text-white font-bold text-sm px-8 py-3.5 shadow-lg shadow-rose-500/20 cursor-pointer"
                      >
                        Get a certificate
                      </button>
                    </div>
                  </section>

                  {/* Section: "Which Conditions Qualify" (Screenshot 259976f0.jpg) */}
                  <section className="space-y-4 pt-4 border-t border-slate-100">
                    <h2 className="text-xl sm:text-2xl font-black text-purple-900">
                      Which Conditions Qualify
                    </h2>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                      <li className="flex items-start gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-purple-600 mt-2 shrink-0" />
                        <span>Short-term illness, such as flu, infections, acute gastroenteritis or migraines</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-purple-600 mt-2 shrink-0" />
                        <span>Mental health symptoms, acute stress, burnout, insomnia or anxiety</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-purple-600 mt-2 shrink-0" />
                        <span>Musculoskeletal pain, back strain, joint sprains or tendonitis recovery</span>
                      </li>
                    </ul>
                  </section>

                  {/* Section: Sick Leave Rules across Europe Table */}
                  <section className="space-y-4 pt-4 border-t border-slate-100">
                    <h2 className="text-xl sm:text-2xl font-black text-purple-900">
                      Sick leave rules by country
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Rules for self-certification and doctor-signed fit notes differ across the continent:
                    </p>
                    <div className="overflow-hidden rounded-2xl border border-slate-200">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="bg-purple-50 text-purple-950 font-bold border-b border-purple-100">
                            <th className="py-2.5 px-4">Country</th>
                            <th className="py-2.5 px-4">Self-Certification Rule</th>
                            <th className="py-2.5 px-4">Doctor Note Required From</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          <tr>
                            <td className="py-3 px-4 font-bold text-slate-800">United Kingdom</td>
                            <td className="py-3 px-4 text-slate-600">Up to 7 calendar days self-certified</td>
                            <td className="py-3 px-4 text-slate-600">Day 8 onward</td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 font-bold text-slate-800">Ireland</td>
                            <td className="py-3 px-4 text-slate-600">Typically 2–3 days per company policy</td>
                            <td className="py-3 px-4 text-slate-600">Day 3 or Day 4</td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 font-bold text-slate-800">Germany</td>
                            <td className="py-3 px-4 text-slate-600">AU-Bescheinigung standard</td>
                            <td className="py-3 px-4 text-slate-600">Day 4 (Day 1 if contract specifies)</td>
                          </tr>
                          <tr>
                            <td className="py-3 px-4 font-bold text-slate-800">France</td>
                            <td className="py-3 px-4 text-slate-600">Arrêt de travail required</td>
                            <td className="py-3 px-4 text-slate-600">Within 48 hours for CPAM coverage</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </section>
                </main>
              </div>
            </div>
          </div>
        ) : currentView === 'country' ? (
          /* ══════════════════════════════════════════════════════════════════
             COUNTRY SUBPAGE VIEW (Matches screenshot bf6c0efa.jpg)
             ══════════════════════════════════════════════════════════════════ */
          <div className="bg-white">
            <div className="border-b border-slate-100 bg-slate-50/70 py-3">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs font-semibold text-slate-500">
                <button
                  type="button"
                  onClick={() => handleNavigate('home')}
                  className="hover:text-[#4F1787] cursor-pointer"
                >
                  Home
                </button>
                <ChevronRight className="h-3.5 w-3.5" />
                <span>Countries</span>
                <ChevronRight className="h-3.5 w-3.5" />
                <span className="text-purple-900 font-bold">{selectedCountryName}</span>
              </div>
            </div>

            <section className="py-14 sm:py-20 border-b border-slate-100">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
                <div className="flex items-center gap-3">
                  <GenericEuroFlag country={selectedCountryName} className="w-10 h-10" />
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-purple-700">
                      Country Guidelines
                    </div>
                    <h1 className="text-3xl sm:text-5xl font-black text-purple-900 tracking-tight">
                      Medical Certificates in {selectedCountryName}
                    </h1>
                  </div>
                </div>

                <p className="text-base text-slate-600 max-w-3xl leading-relaxed">
                  Doctor-reviewed certificates valid for residents, students, and employees in {selectedCountryName}. Submitted online in 5 minutes and delivered as a verified PDF straight to your email.
                </p>

                <div className="pt-2 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={onApply}
                    className="rounded-full bg-[#FF4B55] hover:bg-[#E5434C] text-white font-bold text-sm px-8 py-3.5 shadow-lg shadow-rose-500/20 cursor-pointer"
                  >
                    Apply for {selectedCountryName} Certificate (€34.99)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigate('home')}
                    className="text-xs font-bold text-[#4F1787] hover:underline cursor-pointer"
                  >
                    ← Browse all 40+ European countries
                  </button>
                </div>
              </div>
            </section>

            {/* All countries grid for easy navigation */}
            <section className="py-12 bg-slate-50/50">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
                <h2 className="text-xl font-bold text-purple-950">Select another European country</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {euroDropdownCountries.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => handleSelectCountry(c)}
                      className={`flex items-center gap-2.5 p-3 rounded-xl border text-left text-xs font-medium transition-all cursor-pointer ${
                        c === selectedCountryName
                          ? 'bg-purple-100 border-[#4F1787] text-[#4F1787] font-bold'
                          : 'bg-white border-slate-200 hover:border-[#4F1787] text-slate-700'
                      }`}
                    >
                      <GenericEuroFlag country={c} className="w-5 h-5 shrink-0" />
                      <span className="truncate">{c}</span>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </div>
        ) : (
          /* ══════════════════════════════════════════════════════════════════
             DEFAULT HOMEPAGE VIEW
             ══════════════════════════════════════════════════════════════════ */
          <>
            {/* ─── 2. European Hero Section (#4F1787) ─── */}
            <section className="relative overflow-hidden bg-gradient-to-b from-[#4F1787] via-[#3E116B] to-[#2D0A4E] text-white py-12 sm:py-16 lg:py-20">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_50%)] pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-12 lg:grid-cols-12 items-center">
                  {/* Left 7 cols: Headline, CTA & Trust Points */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold text-purple-200 border border-white/15">
                      <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                      <span>Telemedicine & Medical Certificates</span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12]">
                      Get a medical certificate online —{' '}
                      <span className="text-rose-400">same day from €34.99</span>
                    </h1>

                    <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed max-w-2xl font-normal">
                      Certificates from registered doctors, delivered the same-day as a PDF your employer or institution can verify.
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <button
                        type="button"
                        onClick={onApply}
                        className="rounded-xl bg-[#FF4B55] hover:bg-[#E5434C] text-white font-bold text-sm sm:text-base px-7 py-3.5 shadow-xl shadow-rose-900/30 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                      >
                        Get a certificate now
                      </button>
                      <a
                        href="#how-it-works"
                        className="rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white font-bold text-sm sm:text-base px-6 py-3.5 transition-colors"
                      >
                        How it works
                      </a>
                    </div>

                    {/* 3 Trust bullet checks matching screenshot */}
                    <div className="space-y-3 pt-4 border-t border-white/10">
                      <div className="flex items-start gap-3 text-xs sm:text-sm text-purple-100">
                        <FileCheck className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-white font-semibold">Certificate types</strong> — sick leave, unfit to travel, work from home, fitness, sports fitness, good health
                        </span>
                      </div>
                      <div className="flex items-start gap-3 text-xs sm:text-sm text-purple-100">
                        <Zap className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-white font-semibold">Same-day delivery</strong> — usually within 30 minutes of a doctor approving your case
                        </span>
                      </div>
                      <div className="flex items-start gap-3 text-xs sm:text-sm text-purple-100">
                        <ShieldCheck className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-white font-semibold">Registered doctors</strong> — every case reviewed by a registered doctor and released with their stamp and signature
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right 5 cols: "CHOOSE YOUR CERTIFICATE" 2x2 Grid (Exact match to screenshot ffeafabd.jpg) */}
                  <div className="lg:col-span-5 space-y-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-purple-200">
                      Choose your certificate
                    </div>

                    <div className="grid grid-cols-2 gap-3.5">
                      {quickCerts.map((c) => (
                        <button
                          key={c.title}
                          type="button"
                          onClick={() => handleSelectService(c.title)}
                          className="p-5 rounded-2xl text-left bg-white/[0.08] border border-white/10 hover:bg-white/15 hover:border-white/25 hover:shadow-2xl hover:shadow-purple-950/50 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
                        >
                          <div>
                            <div className="text-2xl mb-2.5 filter drop-shadow-sm group-hover:scale-110 transition-transform duration-300">
                              {c.iconEmoji}
                            </div>
                            <h3 className="font-bold text-sm sm:text-base text-white leading-snug">
                              {c.title}
                            </h3>
                            <p className="text-xs text-purple-200/80 leading-relaxed mt-1.5">
                              {c.desc}
                            </p>
                          </div>
                          <div className="text-sm sm:text-base font-extrabold text-white mt-3.5">
                            {c.price}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ─── 3. European Trust Bar ─── */}
            <section className="bg-white border-b border-slate-200 py-6">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                  <div className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-purple-700 shrink-0" />
                    <div>
                      <div className="text-sm font-bold text-slate-600">Registered doctors</div>
                      <div className="text-xs text-slate-500">Verified licensed doctors</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Zap className="h-5 w-5 text-amber-500 shrink-0" />
                    <div>
                      <div className="text-sm font-bold text-slate-600">Same-day PDF</div>
                      <div className="text-xs text-slate-500">Usually within 30 minutes*</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Lock className="h-5 w-5 text-emerald-600 shrink-0" />
                    <div>
                      <div className="text-sm font-bold text-slate-600">GDPR compliant</div>
                      <div className="text-xs text-slate-500">Encrypted, never shared</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="h-5 w-5 text-blue-600 shrink-0" />
                    <div>
                      <div className="text-sm font-bold text-slate-600">40+ countries</div>
                      <div className="text-xs text-slate-500">Across Europe and the EEA</div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ─── 4. "Three steps, one real clinical review" ─── */}
            <section id="how-it-works" className="py-16 sm:py-20 bg-slate-50/70 border-b border-slate-200">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
                <div className="text-center max-w-3xl mx-auto space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#4F1787]">
                    How it works
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-black text-slate-600 tracking-tight">
                    Three steps, one real clinical review — start to finish, no waiting room.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-500">
                    Every visit follows the same clinical sequence, available in English, German, French, Spanish, Italian, Polish or Dutch.
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                  <div className="p-7 rounded-3xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-shadow relative space-y-4">
                    <div className="text-4xl font-black text-purple-200">01</div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-600">Submit your questionnaire online</h3>
                    <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
                      Fill out a quick medical intake outlining your symptoms or activity clearance request. Takes roughly 5 minutes from your smartphone or laptop.
                    </p>
                  </div>

                  <div className="p-7 rounded-3xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-shadow relative space-y-4">
                    <div className="text-4xl font-black text-purple-200">02</div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-600">A registered doctor assesses your case</h3>
                    <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
                      A licensed European practitioner evaluates your health details against standard telemedicine protocols to confirm medical necessity.
                    </p>
                  </div>

                  <div className="p-7 rounded-3xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-shadow relative space-y-4">
                    <div className="text-4xl font-black text-purple-200">03</div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-600">Receive your verified PDF certificate</h3>
                    <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
                      When approved, a digitally signed PDF with official credentials and a verifiable reference code is delivered directly to your email inbox.
                    </p>
                  </div>
                </div>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={onApply}
                    className="rounded-full bg-[#FF4B55] hover:bg-[#E5434C] text-white font-bold text-sm px-8 py-3.5 shadow-lg shadow-rose-500/20 transition-all cursor-pointer"
                  >
                    Get a certificate
                  </button>
                </div>
              </div>
            </section>

            {/* ─── 5. "Every certificate type, in one place" ─── */}
            <section id="services" className="py-16 sm:py-20 bg-white border-b border-slate-200">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
                <div className="max-w-2xl space-y-3">
                  <h2 className="text-2xl sm:text-4xl font-black text-slate-600 tracking-tight">
                    Every certificate type, in one place
                  </h2>
                  <div className="p-4 rounded-xl bg-purple-50/80 border-l-4 border-l-[#4F1787] text-sm sm:text-base text-purple-900 font-medium">
                    Quick answer — what can I get online? Official sick leave fit notes, gym and sports clearance, work from home recommendations, and airline unfit to travel notes.
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {quickCerts.map((cert) => (
                    <motion.div
                      key={cert.title}
                      whileHover={{ y: -8 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="relative overflow-hidden rounded-3xl cursor-pointer group shadow-lg hover:shadow-2xl transition-shadow duration-500"
                      onClick={() => handleSelectService(cert.title)}
                    >
                      {/* Background Image */}
                      <div className="relative h-72 sm:h-80 overflow-hidden">
                        <img
                          src={cert.image}
                          alt={cert.title}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        />
                        {/* Gradient Overlays */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                        <div className="absolute inset-0 bg-[#4F1787]/20 group-hover:bg-[#4F1787]/35 transition-colors duration-500" />
                      </div>

                      {/* Content Overlay */}
                      <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6">
                        {/* Price Badge */}
                        <div className="absolute top-4 right-4">
                          <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-sm font-extrabold text-[#4F1787] shadow-sm">
                            {cert.price}
                          </span>
                        </div>

                        {/* Text Content */}
                        <div className="space-y-2">
                          <h3 className="text-lg sm:text-xl font-bold text-white leading-snug drop-shadow-lg">
                            {cert.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-white/80 leading-relaxed line-clamp-2">
                            {cert.desc}
                          </p>
                          {/* Hover CTA */}
                          <div className="flex items-center gap-1.5 text-xs font-bold text-white/90 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 pt-1">
                            <span>Request this</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* ─── 6. European Stats Bar (#4F1787) ─── */}
            <section className="bg-[#4F1787] text-white py-12">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                  <div className="space-y-1">
                    <div className="text-3xl sm:text-5xl font-black text-purple-100">480K+</div>
                    <div className="text-xs sm:text-sm text-purple-200 font-medium">Consultations Completed</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-3xl sm:text-5xl font-black text-purple-100">~9 min</div>
                    <div className="text-xs sm:text-sm text-purple-200 font-medium">Average Doctor Intake Review</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-3xl sm:text-5xl font-black text-purple-100">40+</div>
                    <div className="text-xs sm:text-sm text-purple-200 font-medium">European Countries Covered</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-3xl sm:text-5xl font-black text-purple-100">24/7</div>
                    <div className="text-xs sm:text-sm text-purple-200 font-medium">Doctor Access & Submissions</div>
                  </div>
                </div>
              </div>
            </section>

            {/* ─── 7. "Registered practitioners, not a call centre" ─── */}
            <section className="py-16 sm:py-20 bg-purple-50/40 border-b border-purple-100/60">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
                <div className="text-center max-w-3xl mx-auto space-y-3">
                  <h2 className="text-2xl sm:text-4xl font-black text-purple-900 tracking-tight">
                    Registered practitioners, not a call centre.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600">
                    Every doctor is independently verified against their national medical council before they see a single patient — across Ireland, Germany, France and beyond.
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    {
                      name: 'Dr. Sinéad Whelan',
                      specialty: 'General Medicine · IE',
                      reg: 'IMC Reg. #114892',
                      image: 'https://getmedicalcertificate.com/doctor.webp',
                    },
                    {
                      name: 'Dr. Lukas Brandt',
                      specialty: 'Family Medicine · DE',
                      reg: 'ÄK Reg. #BE-33210',
                      image: 'https://getmedicalcertificate.com/dr1.webp',
                    },
                    {
                      name: 'Dr. Camille Dubois',
                      specialty: 'Psychiatry · FR',
                      reg: 'RPPS #10029384',
                      image: 'https://getmedicalcertificate.com/dr2.webp',
                    },
                    {
                      name: 'Dr. Anna Kowalska',
                      specialty: 'Occupational Health · PL',
                      reg: 'NIL Reg. #7741029',
                      image: 'https://getmedicalcertificate.com/dr3.webp',
                    },
                  ].map((doc) => (
                    <div
                      key={doc.name}
                      className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all text-center space-y-3 group"
                    >
                      <div className="relative mx-auto w-16 h-16 rounded-full overflow-hidden shadow-md border-2 border-purple-100 group-hover:scale-105 transition-transform">
                        <img
                          src={doc.image}
                          alt={doc.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-bold text-sm sm:text-base text-purple-900">
                          {doc.name}
                        </h3>
                        <div className="text-xs text-slate-500 font-medium">
                          {doc.specialty}
                        </div>
                        <div className="text-[11px] font-mono text-slate-600 pt-0.5">
                          {doc.reg}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ─── 8. "Recognised across 40+ countries in Europe & the EEA" ─── */}
            <section id="countries" className="py-16 sm:py-20 bg-white border-b border-slate-200">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="text-center max-w-3xl mx-auto space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#4F1787]">
                    Coverage
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-black text-slate-600 tracking-tight">
                    Recognised across 40+ countries in Europe & the EEA
                  </h2>
                  <p className="text-base sm:text-lg text-slate-500">
                    Our registered doctors review each request according to medical guidelines — so your certificate is valid where you actually need it.
                  </p>
                </div>

                {/* 5-Column Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {euroDropdownCountries.map((c) => (
                    <div
                      key={c}
                      onClick={() => handleSelectCountry(c)}
                      className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-[#4F1787] hover:shadow-md transition-all cursor-pointer group"
                    >
                      <GenericEuroFlag country={c} className="w-6 h-6 shrink-0" />
                      <span className="text-sm font-semibold text-slate-600 group-hover:text-[#4F1787] transition-colors truncate">
                        {c}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="text-center pt-4">
                  <button
                    type="button"
                    onClick={onApply}
                    className="rounded-full bg-[#FF4B55] hover:bg-[#E5434C] text-white font-bold text-sm px-8 py-3.5 shadow-lg shadow-rose-500/20 transition-all cursor-pointer"
                  >
                    Get a certificate
                  </button>
                </div>
              </div>
            </section>

            {/* ─── 9. "A certificate anyone can check - in seconds" ─── */}
            <section className="py-16 sm:py-20 bg-gradient-to-b from-[#4F1787] to-[#3A0F63] text-white">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-10 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-6 space-y-6">
                    <div className="text-xs font-bold uppercase tracking-wider text-purple-200">
                      Medical Certificates
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                      A certificate anyone can check <br />— in seconds.
                    </h2>
                    <p className="text-sm sm:text-base text-purple-100 leading-relaxed font-normal">
                      Every certificate is issued by a doctor registered with their national medical council, after a real assessment, and carries a reference code that resolves instantly — whether your employer is in Dublin, Berlin or Warsaw.
                    </p>

                    <div className="space-y-3 pt-2">
                      {[
                        'Issued only after a genuine clinical review',
                        'Unique reference code, checkable by anyone',
                        'Covers sick leave, fitness-to-work & carer’s leave',
                        'Delivered as a signed PDF within the hour',
                      ].map((point) => (
                        <div key={point} className="flex items-center gap-3 text-sm text-purple-100">
                          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 flex items-center gap-4">
                      <button
                        type="button"
                        onClick={onApply}
                        className="rounded-full bg-[#FF4B55] hover:bg-[#E5434C] text-white font-bold text-sm px-8 py-3.5 shadow-lg shadow-rose-900/30 transition-all cursor-pointer hover:scale-[1.02]"
                      >
                        Request a certificate
                      </button>
                    </div>
                  </div>

                  {/* Doctor photo card matching Image 1 */}
                  <div className="lg:col-span-6 flex justify-center">
                    <div className="w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 group">
                      <img
                        src="https://getmedicalcertificate.com/doc1.webp"
                        alt="Doctor reviewing medical certificate"
                        className="w-full h-80 sm:h-96 object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ─── 10. Sample Medical Certificate PDF Modal ─── */}
            <AnimatePresence>
              {certModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl p-6 sm:p-8 space-y-6 border border-purple-200"
                  >
                    <button
                      type="button"
                      onClick={() => setCertModalOpen(false)}
                      className="absolute top-4 right-4 rounded-full p-2 text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                    >
                      ✕
                    </button>

                    {/* Exact European Certificate PDF header */}
                    <div className="flex items-start justify-between border-b-2 border-[#4F1787] pb-4">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#4F1787] text-white">
                          <ShieldCheck className="h-6 w-6" />
                        </div>
                        <div>
                          <div className="text-xs font-black uppercase text-[#4F1787] tracking-wider">GetMedicalCertificate</div>
                          <div className="text-[10px] text-slate-400">Registered Telemedicine Portal</div>
                        </div>
                      </div>

                      <div className="text-right">
                        <h3 className="text-sm font-black text-purple-950 uppercase">Doctor&apos;s Name</h3>
                        <div className="text-[10px] text-slate-500 font-medium">Doctor&apos;s Qualification | Registration Number</div>
                        <div className="text-[10px] text-purple-600">doctor@getmedicalcertificate.com</div>
                      </div>
                    </div>

                    <div className="text-center py-2">
                      <span className="text-xs font-extrabold uppercase tracking-widest text-purple-900 bg-purple-50 px-4 py-1.5 rounded-full border border-purple-200">
                        Medical Certificate — Sick Leave
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="font-bold text-slate-400 block text-[10px]">ISSUE DATE:</span>
                        <span className="font-semibold text-slate-800">DD / MM / YYYY</span>
                      </div>
                      <div>
                        <span className="font-bold text-slate-400 block text-[10px]">DOCUMENT NO.:</span>
                        <span className="font-semibold text-slate-800">GMC-EU-SAMPLE-2026</span>
                      </div>
                    </div>

                    <div className="relative p-6 rounded-2xl bg-purple-50/40 border border-purple-100 space-y-4 overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-10">
                        <span className="text-4xl sm:text-5xl font-black text-purple-950 -rotate-45 tracking-widest">
                          SAMPLE ONLY. NOT FOR USE.
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed relative z-10">
                        This is to certify that I, Dr. [Registered Physician], after clinically examining Julia Castillo, aged about 22 years, gender female, have diagnosed the patient with acute respiratory symptoms and common cold.
                      </p>

                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed relative z-10">
                        I do consider patient rest for 3 days from date of consultation. It is necessary for the restoration of the patient&apos;s good health.
                      </p>

                      <div className="text-xs text-slate-700 space-y-1 pt-2 border-t border-purple-100 relative z-10">
                        <div><strong>Patient Address:</strong> Marlfield Lawn, Tallaght, Dublin, D24NY34, Ireland</div>
                        <div><strong>Patient Name:</strong> Ms. Julia Castillo</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <div className="text-xs text-slate-400 font-medium max-w-xs">
                        Official verification reference valid for 12 months.
                      </div>
                      <div className="text-right">
                        <div className="font-serif italic text-base text-purple-900">Doctor&apos;s Signature</div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-purple-900 border-t border-purple-300 pt-1">
                          Doctor Stamp with Name, Qualification & Reg Number
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setCertModalOpen(false);
                        onApply();
                      }}
                      className="w-full py-3.5 rounded-xl bg-[#FF4B55] text-white font-bold text-sm shadow-md cursor-pointer"
                    >
                      Apply for Your Certificate (€34.99)
                    </button>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* ─── Comparison Matrix: "Online with us, next to a standard GP route" (Screenshot 3ede28a3.jpg) ─── */}
            <section className="py-16 sm:py-20 bg-slate-50/70 border-b border-slate-200">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
                <div className="text-center max-w-3xl mx-auto space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#4F1787]">
                    Comparison
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-black text-slate-600 tracking-tight">
                    Online with us, next to a standard GP route
                  </h2>
                  <p className="text-base sm:text-lg text-slate-500">
                    Why thousands of patients across Europe choose GetMedicalCertificate over sitting in crowded clinic waiting rooms.
                  </p>
                </div>

                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-purple-950 text-white font-bold">
                          <th className="py-4 px-6 w-1/4">What matters</th>
                          <th className="py-4 px-6 w-1/4 bg-[#4F1787] text-purple-100">
                            GetMedicalCertificate
                          </th>
                          <th className="py-4 px-6 w-1/4">Standard GP Clinic</th>
                          <th className="py-4 px-6 w-1/4">Other Online Services</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {[
                          {
                            feature: 'Total Cost',
                            gmc: 'Flat €34.99 all-inclusive',
                            gp: '€60–€95 + travel/lost hours',
                            other: '€39–€55 + €15 express add-on',
                          },
                          {
                            feature: 'Turnaround Time',
                            gmc: 'Usually within 30 minutes',
                            gp: '3 to 14 days appointment wait',
                            other: '2 to 4 hours or next day',
                          },
                          {
                            feature: 'Doctor Review',
                            gmc: 'Registered EU/EEA doctor',
                            gp: 'Local GP in person',
                            other: 'Often unverified or overseas',
                          },
                          {
                            feature: '100% Refund Guarantee',
                            gmc: 'Automatic refund if declined',
                            gp: 'No refund (consultation charged)',
                            other: 'Store credit or non-refundable',
                          },
                          {
                            feature: 'Verification Reference',
                            gmc: 'Instant QR code & web check URL',
                            gp: 'Physical paper stamp only',
                            other: 'Often manual password check',
                          },
                          {
                            feature: 'Availability',
                            gmc: '24/7/365 from anywhere',
                            gp: 'Limited weekday clinic hours',
                            other: 'Business hours only',
                          },
                        ].map((row) => (
                          <tr key={row.feature} className="hover:bg-purple-50/30 transition-colors">
                            <td className="py-4 px-6 font-bold text-slate-700">{row.feature}</td>
                            <td className="py-4 px-6 font-bold text-[#4F1787] bg-purple-50/40">
                              <div className="flex items-center gap-1.5">
                                <Check className="h-4 w-4 text-emerald-600 shrink-0" />
                                <span>{row.gmc}</span>
                              </div>
                            </td>
                            <td className="py-4 px-6 text-slate-500">{row.gp}</td>
                            <td className="py-4 px-6 text-slate-500">{row.other}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>

            {/* ─── Reviews: "People who skipped the waiting room" (Screenshot df7c1313.jpg) ─── */}
            <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
                <div className="text-center max-w-2xl mx-auto space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#4F1787]">
                    Patient Experiences
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-black text-slate-600 tracking-tight">
                    People who skipped the waiting room
                  </h2>
                  <p className="text-base sm:text-lg text-slate-500">
                    Verified feedback from patients across Europe who needed urgent medical documentation without the hassle.
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                  {[
                    {
                      name: 'Hannah Schmidt',
                      location: 'Berlin, Germany',
                      stars: 5,
                      text: 'I came down with severe flu on a Monday morning. Booking a local Hausarzt was impossible with a 2-hour queue in the rain. Completed the intake in 5 minutes, doctor approved it within 20 minutes. My employer accepted the AU without question.',
                      flag: 'Germany',
                    },
                    {
                      name: 'Miguel Costa',
                      location: 'Lisbon / Dublin',
                      stars: 5,
                      text: 'Needed a fit-to-return clearance note after a sports injury for my university league. Smooth, quick and professional European doctor signature. Saved me an entire afternoon.',
                      flag: 'Ireland',
                    },
                    {
                      name: 'Eva Jansen',
                      location: 'Amsterdam, Netherlands',
                      stars: 5,
                      text: 'Transparent pricing (€34.99) with no hidden add-ons. Doctor reached out via secure email for one follow-up symptom clarification and issued the note immediately.',
                      flag: 'Netherlands',
                    },
                  ].map((rev) => (
                    <div
                      key={rev.name}
                      className="p-7 rounded-3xl bg-slate-50/60 border border-slate-200 hover:border-purple-300 hover:shadow-lg transition-all space-y-4 flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center gap-1 text-amber-400">
                          {[...Array(rev.stars)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-amber-400" />
                          ))}
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed italic font-normal">
                          &ldquo;{rev.text}&rdquo;
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs">
                        <div>
                          <div className="font-bold text-slate-800">{rev.name}</div>
                          <div className="text-slate-400">{rev.location}</div>
                        </div>
                        <GenericEuroFlag country={rev.flag} className="w-5 h-5 shrink-0" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ─── Free Tools: "Quick calculators, no sign-up" (Screenshot df7c1313.jpg) ─── */}
            <section className="py-16 sm:py-20 bg-slate-50/60 border-b border-slate-200">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
                <div className="text-center max-w-2xl mx-auto space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#4F1787]">
                    Free Patient Tools
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-black text-slate-600 tracking-tight">
                    Quick calculators, no sign-up
                  </h2>
                  <p className="text-base sm:text-lg text-slate-500">
                    Check local European statutory sick pay guidelines and medical leave rules before you apply.
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    {
                      title: 'Do I need a doctor’s note yet?',
                      desc: 'Check self-certification limits by country (UK 7 days, Ireland 3 days, Germany 3 days).',
                      action: 'Check rules →',
                      icon: Calculator,
                    },
                    {
                      title: 'Statutory sick pay calculator',
                      desc: 'Estimate sickness leave compensation under European labor codes and statutory guidelines.',
                      action: 'Calculate pay →',
                      icon: Calculator,
                    },
                    {
                      title: 'Sick leave rules by country',
                      desc: 'Compare telemedicine laws, acceptance rates, and required credentials across 40+ countries.',
                      action: 'Compare countries →',
                      icon: Globe,
                    },
                    {
                      title: 'Medical certificate generator',
                      desc: 'Preview what an official European doctor-signed PDF certificate looks like with reference code.',
                      action: 'Preview format →',
                      icon: FileText,
                      onClick: () => setCertModalOpen(true),
                    },
                  ].map((tool) => {
                    const Icon = tool.icon || Calculator;
                    return (
                      <div
                        key={tool.title}
                        onClick={tool.onClick ? tool.onClick : () => handleSelectService('Sick Leave Certificate')}
                        className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs hover:border-[#4F1787] hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between group"
                      >
                        <div className="space-y-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-[#4F1787] group-hover:bg-[#4F1787] group-hover:text-white transition-colors">
                            <Icon className="h-5 w-5" />
                          </div>
                          <h3 className="font-bold text-base text-slate-700 leading-snug group-hover:text-[#4F1787] transition-colors">
                            {tool.title}
                          </h3>
                          <p className="text-xs text-slate-500 leading-relaxed font-normal">
                            {tool.desc}
                          </p>
                        </div>
                        <div className="pt-4 text-xs font-bold text-[#4F1787] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                          <span>{tool.action}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* ─── 11. FAQ Accordion ─── */}
            <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
              <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
                <div className="text-center space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#4F1787]">FAQ</div>
                  <h2 className="text-2xl sm:text-4xl font-black text-slate-600 tracking-tight">
                    Good questions, straight answers
                  </h2>
                </div>

                <div className="space-y-3">
                  {faqs.map((faq, idx) => (
                    <div
                      key={faq.q}
                      className="rounded-2xl border border-slate-200 overflow-hidden transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveFAQ(activeFAQ === idx ? null : idx)}
                        className="w-full p-5 text-left font-bold text-sm sm:text-base text-slate-600 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-slate-500 transition-transform ${
                            activeFAQ === idx ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {activeFAQ === idx && (
                        <div className="p-5 pt-0 text-sm sm:text-base text-slate-500 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ─── 12. Bottom CTA Banner ─── */}
            <section className="py-12 bg-gradient-to-r from-[#4F1787] to-[#2D0A4E] text-white">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
                <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
                  Feeling unwell? A doctor is one tap away.
                </h2>
                <p className="text-sm sm:text-base text-purple-200 max-w-xl mx-auto">
                  Skip the clinic waiting room. Fill in a 5-minute online form and receive your official doctor-signed certificate today for €34.99.
                </p>
                <div>
                  <button
                    type="button"
                    onClick={onApply}
                    className="rounded-full bg-[#FF4B55] hover:bg-[#E5434C] text-white font-bold text-sm sm:text-base px-8 py-3.5 shadow-xl transition-all cursor-pointer"
                  >
                    Get a certificate now
                  </button>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* ─── 13. European Mega Footer with Dial 112 Notice ─── */}
      <footer className="bg-[#2D0A4E] text-purple-200 text-xs py-12 border-t border-purple-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-500/30 text-rose-200 flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-rose-400 shrink-0" />
            <span>
              <strong>Medical Emergency:</strong> If you are experiencing a life-threatening medical emergency, please dial 112 immediately or visit your nearest emergency department. GetMedicalCertificate is intended for non-emergency medical consultations only.
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="space-y-3">
              <div className="text-sm font-bold text-white">GetMedicalCertificate</div>
              <p className="text-purple-300 leading-relaxed text-[11px]">
                Cross-border European telemedicine connecting patients with registered doctors for verified medical certificates.
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-sm font-bold text-white">Certificates</div>
              <ul className="space-y-1.5 text-[11px]">
                <li>
                  <button
                    type="button"
                    onClick={() => handleSelectService('Sick Leave Certificate')}
                    className="hover:text-white cursor-pointer"
                  >
                    Sick Leave Certificate
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleSelectService('Fitness Certificate')}
                    className="hover:text-white cursor-pointer"
                  >
                    Fitness Certificate
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleSelectService('Sports Fitness Certificate')}
                    className="hover:text-white cursor-pointer"
                  >
                    Sports Fitness Certificate
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleSelectService('Work From Home')}
                    className="hover:text-white cursor-pointer"
                  >
                    Work From Home Certificate
                  </button>
                </li>
              </ul>
            </div>
            <div className="space-y-2">
              <div className="text-sm font-bold text-white">Top Countries</div>
              <ul className="space-y-1.5 text-[11px]">
                <li>
                  <button
                    type="button"
                    onClick={() => handleSelectCountry('Ireland')}
                    className="hover:text-white cursor-pointer"
                  >
                    Ireland
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleSelectCountry('Germany')}
                    className="hover:text-white cursor-pointer"
                  >
                    Germany
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleSelectCountry('France')}
                    className="hover:text-white cursor-pointer"
                  >
                    France
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleSelectCountry('Netherlands')}
                    className="hover:text-white cursor-pointer"
                  >
                    Netherlands
                  </button>
                </li>
              </ul>
            </div>
            <div className="space-y-2">
              <div className="text-sm font-bold text-white">Company</div>
              <ul className="space-y-1.5 text-[11px]">
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigate('blog')}
                    className="hover:text-white cursor-pointer"
                  >
                    Blogs & Guides
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigate('about')}
                    className="hover:text-white cursor-pointer"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigate('contact')}
                    className="hover:text-white cursor-pointer"
                  >
                    Contact Us
                  </button>
                </li>
                <li><span className="text-purple-300">GDPR Compliant</span></li>
                <li><span className="text-purple-300">ISO 27001 Security</span></li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-purple-800/60 flex flex-wrap items-center justify-between gap-4 text-[11px] text-purple-400">
            <div>© {new Date().getFullYear()} GetMedicalCertificate. All rights reserved.</div>
            <div>HealthVenture OÜ · Narva mnt 5, Tallinn, Estonia · Flat €34.99</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
