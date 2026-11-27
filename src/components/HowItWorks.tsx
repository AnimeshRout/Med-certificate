'use client';

import React from 'react';
import { useBrand } from '@/config/BrandContext';
import {
  FileEdit,
  UserCheck,
  MailCheck,
  ArrowRight,
  Laptop,
  CheckCircle2,
  Clock,
  AlertTriangle,
} from 'lucide-react';

export default function HowItWorks({ onApply }: { onApply?: () => void }) {
  const brand = useBrand();

  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-white border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div>
          <div className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">
            — How it works
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-600 tracking-tight">
            Three simple steps, with a doctor checking every request
          </h2>
        </div>

        {/* 2-Column Split: Official Sanity Image on left + 3 Steps on right */}
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          
          {/* Left Column: Visual Card with Official Sanity Image */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-slate-900 group">
              <img
                src="https://cdn.sanity.io/images/k2eii26n/production/9d23ba845523830619a666cd63112368e89721d5-3220x2478.jpg?w=1080&q=90&fit=max&auto=format"
                alt="Apply from home, on your phone or laptop"
                className="w-full h-full min-h-[380px] sm:min-h-[440px] object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F254B]/95 via-[#0F254B]/40 to-transparent p-7 sm:p-8 flex flex-col justify-end text-white">
                <div className="space-y-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md border border-white/20">
                    <Laptop className="h-6 w-6 text-blue-200" />
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-black leading-snug text-white">
                    Apply from home, on your phone or laptop
                  </h3>
                  
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-sm">
                    No clinic waiting rooms, no physical paperwork. Submit your details through our secure digital portal in under 5 minutes.
                  </p>

                  <div className="pt-1 flex items-center gap-2 text-xs text-blue-200 font-semibold">
                    <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Doctors currently active online</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 3 Steps */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex gap-4 sm:gap-5 items-start">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white font-black text-sm shadow-md shadow-blue-500/25">
                1
              </div>
              <div className="pt-1">
                <h4 className="text-base sm:text-lg font-bold text-slate-600">
                  Fill in the online application
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  Add your details and the reason for your request. You may be asked to share vitals or other measurements through a secure link sent by email.
                </p>
              </div>
            </div>

            <div className="flex gap-4 sm:gap-5 items-start">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white font-black text-sm shadow-md shadow-blue-500/25">
                2
              </div>
              <div className="pt-1">
                <h4 className="text-base sm:text-lg font-bold text-slate-600">
                  A certified doctor reviews your request
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  The doctor assesses the information you provide and decides whether a certificate is medically appropriate. They may decline a request.
                </p>
              </div>
            </div>

            <div className="flex gap-4 sm:gap-5 items-start">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white font-black text-sm shadow-md shadow-blue-500/25">
                3
              </div>
              <div className="pt-1">
                <h4 className="text-base sm:text-lg font-bold text-slate-800">
                  Get your certificate by email, if approved
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  Approved certificates are sent electronically to the email address you provide.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* ─── "Before you start" and "After you apply" Checklists ─── */}
        <div className="grid gap-6 md:grid-cols-2">
          
          {/* Before you start */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2 font-bold text-slate-800 text-sm sm:text-base">
              <CheckCircle2 className="h-5 w-5 text-blue-600" />
              <span>Before you start</span>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">✓</span>
                <span>Your full name, age and contact details</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">✓</span>
                <span>An email address you can access — that&apos;s where your certificate goes</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">✓</span>
                <span>The certificate type, and the dates or purpose it is for</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">✓</span>
                <span>Accurate information about your symptoms or health</span>
              </li>
            </ul>
          </div>

          {/* After you apply */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2 font-bold text-slate-900 text-sm sm:text-base">
              <Clock className="h-5 w-5 text-blue-600" />
              <span>After you apply</span>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">✓</span>
                <span>A certified doctor reviews your details.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">✓</span>
                <span>You may be asked for more information, such as vitals, through a secure link sent by email.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">✓</span>
                <span>If approved, your certificate is emailed to you.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">✓</span>
                <span>If a certificate isn&apos;t appropriate, the doctor may decline the request and advise an in-person visit.</span>
              </li>
            </ul>
            <p className="text-[11px] text-slate-400 pt-1 border-t border-slate-200">
              Payments are non-refundable, including when a request is declined.
            </p>
          </div>

        </div>

        {/* Start Application Action Bar */}
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
          <button
            onClick={onApply}
            className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-600/25 transition-all"
          >
            <span>Start your application</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <span className="text-xs text-slate-500">
            You&apos;ll continue on the secure DrCertificate application form.
          </span>
        </div>

        {/* ─── Blue Warning Notice: "Is DrCertificate right for you?" ─── */}
        <div className="rounded-2xl border border-blue-200 bg-blue-50/80 p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2.5 text-blue-900 font-bold text-base sm:text-lg">
            <AlertTriangle className="h-5 w-5 text-blue-700" />
            <span>Is DrCertificate right for you? What our certificates cannot be used for</span>
          </div>
          <div className="text-xs sm:text-sm leading-relaxed text-blue-950/80 space-y-2">
            <p>
              DrCertificate is right for you if you are 16 or older, live in one of the 10 countries served and need a certificate for a non emergency situation. If you have chest pain, trouble breathing, heavy bleeding or other urgent symptoms, go to the nearest emergency department or call local emergency services.
            </p>
            <p className="font-semibold">
              Our certificates cannot be used for submission in India, for legal purposes or for insurance.
            </p>
            <p>
              The doctors on DrCertificate do not diagnose, treat or prescribe. Consultations happen by digital chat only, with no video or in person visits.
            </p>
            <p>
              A doctor can decline a request. Before you pay, ask your employer, school or airline whether they accept an online medical certificate, because each organisation sets its own rules and the payment is non refundable whatever the outcome.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
