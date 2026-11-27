'use client';

import React from 'react';
import { useBrand } from '@/config/BrandContext';
import {
  ArrowRight,
  Stethoscope,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Activity,
  Plane,
  Smartphone,
  Mail,
  UserCheck,
  BedSingle,
  Check,
  ChevronRight,
  Lock,
} from 'lucide-react';

export interface CustomViewData {
  breadcrumb?: string;
  title: string;
  subtitle?: string;
  description?: string;
  priceNote?: string;
  certTag?: string;
  certNumber?: string;
  detailRows?: Array<{ label1: string; val1: string; label2: string; val2: string }>;
  assessmentText?: string;
}

interface HeroSectionProps {
  customView?: CustomViewData | null;
  onApply?: () => void;
  onSelectService?: (serviceName: string) => void;
  onResetView?: () => void;
}

export default function HeroSection({
  customView,
  onApply,
  onSelectService,
  onResetView,
}: HeroSectionProps) {
  const brand = useBrand();
  const { hero } = brand;

  const quickNeeds = [
    { label: 'Sick leave', icon: BedSingle, service: 'Sick leave certificate' },
    { label: 'Medical fitness', icon: Activity, service: 'Medical fitness certificate' },
    { label: 'Unfit to fly', icon: Plane, service: 'Unfit to fly certificate' },
    { label: 'General medical', icon: FileText, service: 'General medical certificate' },
  ];

  const isCustom = !!customView;
  const certNumber = customView?.certNumber || 'DRC-SAMPLE-0001';
  const certTag = customView?.certTag || 'Sick leave';
  const assessmentText =
    customView?.assessmentText ||
    'This is to certify that the above-named applicant was assessed through a medical review.';
  const detailRows = customView?.detailRows || [
    { label1: 'PATIENT NAME', val1: 'Sample Applicant', label2: 'AGE', val2: '28 years' },
    { label1: 'DATE OF ISSUE', val1: 'DD MMM YYYY', label2: 'REST ADVISED', val2: 'As decided by the doctor' },
  ];

  return (
    <section className="relative overflow-hidden bg-white pb-2 sm:pb-3">
      {/* 21st.dev style subtle background mesh & grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[450px] h-[450px] bg-blue-100/35 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-emerald-100/30 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 pt-8 pb-4 sm:px-6 sm:pt-12 sm:pb-6 lg:px-8 lg:pt-14 lg:pb-6">
        {/* Main 2-Column Grid */}
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          
          {/* Left Column (7 cols): Headline, CTA, Trust Points, and "What do you need?" Cards */}
          <div className="lg:col-span-7 space-y-6">
            {isCustom ? (
              /* Custom Subpage Hero Content */
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                  <button
                    type="button"
                    onClick={onResetView}
                    className="hover:text-blue-600 transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                  <ChevronRight className="h-3 w-3 text-slate-400" />
                  <span className="text-slate-900 line-clamp-1">{customView.title}</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.12] tracking-tight text-slate-950 pt-1">
                  {customView.title}
                </h1>

                {customView.subtitle && (
                  <p className="text-base sm:text-lg font-bold text-slate-800">
                    {customView.subtitle}
                  </p>
                )}

                {customView.description && (
                  <p className="text-sm sm:text-base leading-relaxed text-slate-700 font-medium">
                    {customView.description}
                  </p>
                )}

                {customView.priceNote && (
                  <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                    {customView.priceNote}
                  </p>
                )}

                <div className="pt-2 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onApply}
                    className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm sm:text-base font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/30 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <span>Apply now</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onResetView}
                    className="text-xs font-bold text-slate-700 hover:text-blue-600 px-4 py-2 cursor-pointer"
                  >
                    ← Back to all certificates
                  </button>
                </div>
              </div>
            ) : (
              /* Default Homepage Content */
              <div className="space-y-6">
                {/* Pill Badge */}
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-3.5 py-1.5 text-xs font-bold text-blue-800 shadow-xs">
                  <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{hero.pill}</span>
                </div>

                {/* Headline: Softened clinical navy/slate typography */}
                <h1 className="text-3xl sm:text-5xl lg:text-[48px] font-black leading-[1.12] tracking-tight text-slate-600">
                  {hero.headline}{' '}
                  <span className="text-blue-700">
                    {hero.highlightedText}
                  </span>
                </h1>

                {/* Subtitle */}
                <p className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-600 font-normal">
                  {hero.subline}
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={onApply}
                    className="group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm sm:text-base font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                  >
                    <span>{hero.ctaPrimaryText}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>

                  <a
                    href="#services"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm sm:text-base font-bold text-slate-800 hover:bg-slate-50 hover:border-slate-400 shadow-xs hover:-translate-y-0.5 transition-all"
                  >
                    <span>{hero.ctaSecondaryText}</span>
                  </a>
                </div>

                {/* Credential highlight box */}
                <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-xs sm:text-sm text-slate-800 font-medium max-w-lg">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold text-xs shrink-0">
                    i
                  </span>
                  <span>A certified doctor (MBBS, MD or MS) issues the certificate.</span>
                </div>

                {/* Three key trust bullet points */}
                <div className="flex flex-wrap gap-4 sm:gap-6 text-xs sm:text-sm font-bold text-slate-800">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>Certified doctor review</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>Emailed if approved</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>Apply from your phone</span>
                  </div>
                </div>

                {/* ─── "WHAT DO YOU NEED?" 4 Cards (Larger, readable typography) ─── */}
                <div className="pt-4 border-t border-slate-200/70">
                  <div className="text-xs sm:text-sm font-black text-slate-500 uppercase tracking-wider mb-3">
                    What do you need?
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5">
                    {quickNeeds.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => onSelectService && onSelectService(item.service)}
                          className="flex items-center justify-between p-3.5 sm:p-4 rounded-2xl border border-slate-200 bg-white hover:border-blue-500 hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all group text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
                              <Icon className="h-5 w-5" />
                            </div>
                            <span className="text-sm sm:text-base font-bold text-slate-700 group-hover:text-blue-600 transition-colors">
                              {item.label}
                            </span>
                          </div>
                          <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column (5 cols): 3D Stacked Certificate Preview Card */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center pt-2">
            <div
              className="relative w-full max-w-[420px] group cursor-pointer"
              onClick={onApply}
            >
              
              {/* 
                THE SHADOW PAGE (Matching screenshot 7aa09539 & e47c7c1d):
                - Sits statically behind the white card, offset right and bottom (+14px).
                - Continuous emerald green (#00B87C) matching the official site.
                - Flush at top-right with no awkward notch.
              */}
              <div className="absolute -right-3.5 -bottom-3.5 top-2.5 left-2.5 rounded-[26px] bg-[#00B87C] -z-10 shadow-lg group-hover:bg-[#00A870] group-hover:shadow-[0_14px_30px_rgba(0,184,124,0.45)] transition-all duration-200 pointer-events-none" />

              {/* MAIN FRONT CERTIFICATE CARD */}
              <div className="relative rounded-[26px] border border-slate-200 border-t-4 border-t-[#0F2B5C] bg-white p-6 sm:p-7 shadow-xl transition-all duration-300 group-hover:shadow-2xl overflow-hidden">

                {/* Watermark "SAMPLE" */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none">
                  <span className="text-7xl sm:text-8xl font-black text-slate-900/[0.04] rotate-[-25deg] tracking-widest">
                    SAMPLE
                  </span>
                </div>

                {/* Card Header */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 mb-3.5 pt-1">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
                      <Stethoscope className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-black text-base text-slate-800 tracking-tight">DrCertificate</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Certificate no.</div>
                    <div className="font-mono text-xs font-bold text-slate-700">{certNumber}</div>
                  </div>
                </div>

                {/* Certificate Title & Tag */}
                <div className="flex items-center justify-between mb-3.5">
                  <h3 className="text-xl font-black text-slate-800 tracking-tight">
                    Medical Certificate
                  </h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-bold text-blue-700">
                    <BedSingle className="h-3.5 w-3.5" />
                    {certTag}
                  </span>
                </div>

                {/* Patient & Assessment Details Grid */}
                <div className="space-y-2.5 rounded-2xl bg-slate-50/90 border border-slate-200/80 p-4 mb-3.5">
                  {detailRows.map((row, idx) => (
                    <div
                      key={idx}
                      className={`grid grid-cols-2 gap-3 ${idx > 0 ? 'pt-2.5 border-t border-slate-200/70' : ''}`}
                    >
                      <div>
                        <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">{row.label1}</div>
                        <div className="text-xs sm:text-sm font-extrabold text-slate-800">{row.val1}</div>
                      </div>
                      <div>
                        <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">{row.label2}</div>
                        <div className="text-xs sm:text-sm font-extrabold text-slate-800">{row.val2}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Doctor's Assessment Statement */}
                <div className="mb-4">
                  <div className="text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1">
                    DOCTOR&apos;S ASSESSMENT
                  </div>
                  <p className="text-xs leading-relaxed text-slate-700 font-medium">
                    {assessmentText}
                  </p>
                  {/* Visual Document Placeholder Lines */}
                  <div className="mt-2 space-y-1.5">
                    <div className="h-1.5 w-4/5 bg-slate-200/80 rounded-full" />
                    <div className="h-1.5 w-3/5 bg-slate-100 rounded-full" />
                  </div>
                </div>

                {/* Footer of Certificate: Signature + Verified Stamp */}
                <div className="flex items-end justify-between border-t border-dashed border-slate-200 pt-3">
                  <div>
                    {/* Simulated hand-signature wave */}
                    <svg className="w-24 h-6 text-slate-800 mb-1" viewBox="0 0 100 25" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                      <path d="M 5,16 Q 25,2 45,18 T 85,9 T 98,14" />
                    </svg>
                    <div className="text-[11px] font-bold text-slate-800">Certified doctor</div>
                    <div className="text-[10px] font-mono font-bold text-slate-500">Reg. no. ••••••</div>
                  </div>

                  {/* Circular Official Seal: "DOCTOR REVIEWED" */}
                  <div className="relative flex items-center justify-center h-16 w-16 rounded-full border-2 border-emerald-600 bg-emerald-50 text-emerald-700 shadow-xs transition-transform duration-300 group-hover:rotate-6">
                    <div className="absolute inset-1 rounded-full border border-dashed border-emerald-400 pointer-events-none" />
                    <div className="text-center z-10">
                      <Check className="h-4 w-4 mx-auto text-emerald-600 stroke-[3]" />
                      <div className="text-[7.5px] font-black uppercase tracking-tight leading-tight text-emerald-700">
                        DOCTOR<br />REVIEWED
                      </div>
                    </div>
                  </div>
                </div>

                {/* Verification Notice under signature */}
                <div className="mt-3 flex items-center gap-1.5 text-[10px] font-medium text-slate-600 border-t border-slate-100 pt-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                  <span>Organisations can verify certificates through official channels</span>
                </div>
              </div>

              {/* Caption under card */}
              <p className="text-center text-[11px] text-slate-500 mt-3 font-semibold">
                Sample certificate with placeholder details, for illustration only.
              </p>
            </div>
          </div>

        </div>

        {/* ─── 4 Value Proposition Cards (Snug under Hero with minimal gap) ─── */}
        {!isCustom && (
          <div className="mt-5 sm:mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            <div className="flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 hover:shadow-md transition-all">
              <UserCheck className="h-6 w-6 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <div className="text-sm sm:text-base font-black text-slate-600">Certified doctor review</div>
                <div className="text-xs sm:text-sm text-slate-600 font-medium mt-1 leading-snug">Every request is assessed individually</div>
              </div>
            </div>
            <div className="flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 hover:shadow-md transition-all">
              <Smartphone className="h-6 w-6 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <div className="text-sm sm:text-base font-black text-slate-600">100% online application</div>
                <div className="text-xs sm:text-sm text-slate-600 font-medium mt-1 leading-snug">Apply from your phone or laptop</div>
              </div>
            </div>
            <div className="flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 hover:shadow-md transition-all">
              <Mail className="h-6 w-6 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <div className="text-sm sm:text-base font-black text-slate-600">Email delivery if approved</div>
                <div className="text-xs sm:text-sm text-slate-600 font-medium mt-1 leading-snug">Sent to the address you provide</div>
              </div>
            </div>
            <div className="flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 hover:shadow-md transition-all">
              <Lock className="h-6 w-6 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <div className="text-sm sm:text-base font-black text-slate-600">Payments processed by Stripe</div>
                <div className="text-xs sm:text-sm text-slate-600 font-medium mt-1 leading-snug">Secure online payment</div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
