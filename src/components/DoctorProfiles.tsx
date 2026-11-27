'use client';

import React from 'react';
import { useBrand } from '@/config/BrandContext';
import { ShieldCheck, UserCheck, Stethoscope, Lock, Clock, Mail, ArrowRight } from 'lucide-react';
import { CountryFlag } from './Flags';

export default function DoctorProfiles({ onApply }: { onApply?: () => void }) {
  const brand = useBrand();

  const whyDrCert = [
    {
      title: 'Fully online',
      desc: 'Apply from your phone or laptop, without waiting in a clinic queue.',
      icon: Clock,
    },
    {
      title: 'Certified doctor review',
      desc: 'Every request is assessed individually by a certified doctor.',
      icon: UserCheck,
    },
    {
      title: 'Sent to your email',
      desc: 'Approved certificates are delivered electronically. The service runs 365 days a year.',
      icon: Mail,
    },
    {
      title: 'Careful with your data',
      desc: 'Per our Privacy Policy, data is stored on encrypted servers, generally deleted or anonymised 15 days after transaction, and never sold or rented.',
      icon: Lock,
    },
    {
      title: 'Verification for organisations',
      desc: 'Employers and institutions can request verification of a certificate through official channels.',
      icon: ShieldCheck,
    },
    {
      title: 'Help by email',
      desc: 'Questions before or after you apply? Write to care@drcertificate.com.',
      icon: Stethoscope,
    },
  ];

  return (
    <div className="space-y-16 py-16 sm:py-20 bg-white border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* ─── "Who issues your medical certificate?" ─── */}
        <div>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-600 tracking-tight mb-8">
            Who issues your medical certificate?
          </h3>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Card 1 */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 space-y-2.5 hover:border-slate-300 hover:shadow-xs transition-all">
              <div className="flex items-center gap-2.5 text-blue-600 font-bold text-sm">
                <UserCheck className="h-4.5 w-4.5" />
                <span>Certified doctors</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Each request goes to a doctor with an MBBS, MD or MS qualification. All doctors on the platform are registered medical council doctors.
              </p>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 space-y-2.5 hover:border-slate-300 hover:shadow-xs transition-all">
              <div className="flex items-center gap-2.5 text-blue-600 font-bold text-sm">
                <ShieldCheck className="h-4.5 w-4.5" />
                <span>The doctor decides</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                DrCertificate is a platform. The doctor alone decides whether to issue a certificate, and doctors decline about 2% of requests, usually when details do not match or symptoms are inconsistent.
              </p>
            </div>

            {/* Card 3: Medical Reviewer */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 space-y-2.5 sm:col-span-2 lg:col-span-1 hover:border-slate-300 hover:shadow-xs transition-all">
              <div className="flex items-center gap-2.5 text-blue-600 font-bold text-sm">
                <Stethoscope className="h-4.5 w-4.5" />
                <span>Medical reviewer</span>
              </div>
              <div className="text-xs sm:text-sm text-slate-800 font-bold">
                Dr Urooj Arshad, M.B.B.S, General Medicine, IMC | GMC 430548
              </div>
              <p className="text-[11px] text-slate-500">
                Registered with the Irish Medical Council and General Medical Council.
              </p>
            </div>
          </div>
        </div>

        {/* ─── "What does an online medical certificate cost?" ─── */}
        <div className="rounded-3xl border border-slate-200 bg-slate-50/50 p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                What does an online medical certificate cost?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                An online medical certificate from DrCertificate costs 25 SGD in Singapore, 399 pesos in the Philippines and 30 MYR in Malaysia. The price depends on your country, and you pay once through Stripe when you submit the form.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                The fee pays for an independent doctor to review your request. Paying does not guarantee a certificate.
              </p>
              <p className="text-[11px] text-slate-500 pt-1">
                Payments are non refundable, and a declined request is not refunded. The one exception is a verified technical fault reported within 24 hours.
              </p>
            </div>

            {/* Right Table */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
              <div className="grid grid-cols-2 text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-2">
                <div>Country</div>
                <div className="text-right">Price per certificate</div>
              </div>

              <div className="divide-y divide-slate-100 text-xs sm:text-sm">
                <div className="flex items-center justify-between py-2.5 font-medium text-slate-700">
                  <span className="flex items-center gap-2.5">
                    <CountryFlag country="Singapore" className="w-5 h-5" />
                    <span>Singapore</span>
                  </span>
                  <span className="font-bold text-blue-600">25 SGD</span>
                </div>
                <div className="flex items-center justify-between py-2.5 font-medium text-slate-700">
                  <span className="flex items-center gap-2.5">
                    <CountryFlag country="Philippines" className="w-5 h-5" />
                    <span>Philippines</span>
                  </span>
                  <span className="font-bold text-blue-600">399 pesos</span>
                </div>
                <div className="flex items-center justify-between py-2.5 font-medium text-slate-700">
                  <span className="flex items-center gap-2.5">
                    <CountryFlag country="Malaysia" className="w-5 h-5" />
                    <span>Malaysia</span>
                  </span>
                  <span className="font-bold text-blue-600">30 MYR</span>
                </div>
                <div className="flex items-center justify-between py-2.5 font-medium text-slate-700">
                  <span className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-[10px] text-slate-600 font-bold">
                      🌐
                    </div>
                    <span>Other served countries</span>
                  </span>
                  <span className="text-xs text-slate-500">Depends on country</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onApply}
                className="w-full py-3 rounded-full bg-blue-600 text-white font-bold text-xs sm:text-sm hover:bg-blue-700 shadow-md shadow-blue-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Apply now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <div className="text-center text-[10px] text-slate-400">
                You&apos;ll continue on the secure DrCertificate application form.
              </div>
            </div>

          </div>
        </div>

        {/* ─── "How long does it take to get your certificate?" ─── */}
        <div className="grid gap-6 md:grid-cols-12 items-start border-t border-slate-100 pt-10">
          <div className="md:col-span-5">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
              How long does it take to get your certificate?
            </h3>
          </div>
          <div className="md:col-span-7 space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <p>
              A DrCertificate request takes about 30 minutes from payment to decision. The time depends on doctor availability and on whether the doctor needs to ask follow-up questions in chat.
            </p>
            <p>
              For fitness cases, doctors are available 9 am to 9 pm IST from Monday to Saturday, and 10 am to 8 pm IST on Sunday.
            </p>
            <p className="text-slate-500 text-xs">
              Email not there yet? Check your spam or junk folder first. If it is still missing, write to{' '}
              <a href="mailto:care@drcertificate.com" className="text-blue-600 underline font-semibold">
                care@drcertificate.com
              </a>{' '}
              with the name and email address you used on the form.
            </p>
          </div>
        </div>

        {/* ─── "Why DrCertificate" (6 Cards: Dynamic hover with NO stuck borders) ─── */}
        <div>
          <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">
            — Why DrCertificate
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-2">
            A simple online service, with a doctor behind every decision
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mb-8 max-w-2xl">
            No waiting room and no paperwork to carry. You apply online, a certified doctor reviews, and you hear back by email.
          </p>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyDrCert.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 space-y-2 hover:border-emerald-500 hover:shadow-lg transition-all duration-200 group cursor-default"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 pt-1 group-hover:text-emerald-700 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Dark Blue Banner: "The doctor decides" */}
          <div className="mt-8 rounded-2xl bg-[#0F254B] text-white p-6 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
            <div className="space-y-1 text-center sm:text-left">
              <div className="text-sm font-bold text-sky-300">The doctor decides.</div>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                Nothing is approved automatically. A certified doctor reviews every request and decides whether to issue a certificate, what it says and how long it covers.
              </p>
            </div>
            <button
              type="button"
              onClick={onApply}
              className="shrink-0 px-6 py-2.5 rounded-full bg-white text-blue-950 font-bold text-xs sm:text-sm hover:bg-slate-100 transition-all shadow-md cursor-pointer"
            >
              Apply now
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
