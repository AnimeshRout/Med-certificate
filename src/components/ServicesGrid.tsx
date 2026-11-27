'use client';

import React from 'react';
import { useBrand } from '@/config/BrandContext';
import {
  FileText,
  Activity,
  Plane,
  ClipboardList,
  ArrowRight,
  ShieldCheck,
  Clock,
  Coins,
  CheckCircle2,
  Calendar,
  AlertTriangle,
  UserCheck,
  BedSingle,
  Check,
} from 'lucide-react';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  bed: BedSingle,
  activity: Activity,
  plane: Plane,
  'clipboard-list': ClipboardList,
};

interface ServicesGridProps {
  onApply?: () => void;
  onSelectService?: (serviceName: string) => void;
}

export default function ServicesGrid({ onApply, onSelectService }: ServicesGridProps) {
  const brand = useBrand();

  const beforeYouApply = [
    {
      title: 'Price',
      desc: 'It is dynamic and depends on your country, for example 25 SGD in Singapore, 399 pesos in the Philippines or 30 MYR in Malaysia. Check the price at the bottom of your form.',
      icon: Coins,
    },
    {
      title: 'Time',
      desc: 'About 30 minutes after getting all details.',
      icon: Clock,
    },
    {
      title: 'Who reviews it',
      desc: 'A certified doctor (MBBS, MD or MS). All doctors on the platform are registered medical council doctors.',
      icon: ShieldCheck,
    },
    {
      title: 'Will it be accepted?',
      desc: 'Please check with the place of submission that online medical notes are accepted before you apply.',
      icon: CheckCircle2,
    },
    {
      title: 'If the doctor declines',
      desc: 'Doctors’ approval rate is more than 98% of all requests. Rejection happens usually when details do not match or symptoms are inconsistent.',
      icon: AlertTriangle,
    },
    {
      title: 'How long a note covers',
      desc: 'In most South East Asian countries, sick leave and work from home notes go up to 7 days for generic symptoms, and fitness notes are generally valid for 30 days. The doctor decides.',
      icon: Calendar,
    },
  ];

  return (
    <section id="services" className="pt-0 pb-16 sm:pb-20 bg-white border-b border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        
        {/* ─── "What is DrCertificate?" Banner (Snug under 4 Hero cards) ─── */}
        <div className="mt-2 sm:mt-3 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs border-l-4 border-l-emerald-500">
          <h2 className="text-xl sm:text-2xl font-black text-slate-700 mb-2.5">
            What is {brand.name}?
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-slate-600 font-normal">
            {brand.name} is an online platform that connects people aged 16 and over in 10 South East Asian countries with independent certified doctors. You fill in an online form, pay through Stripe, and a doctor reviews your request. Approved certificates arrive by email as a PDF.
          </p>
        </div>

        {/* ─── "Before you apply" Grid (Large readable typography matching screenshot) ─── */}
        <div>
          <div className="mb-6">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-700 tracking-tight">
              Before you apply
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {beforeYouApply.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs hover:border-emerald-400 hover:shadow-md transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <Icon className="h-5 w-5 text-emerald-600 shrink-0" />
                    <h4 className="text-base sm:text-lg font-black text-slate-700">{item.title}</h4>
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600 font-normal">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Medical Reviewer Callout */}
          <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 flex items-center justify-between flex-wrap gap-4 shadow-xs">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-black text-sm">
                UA
              </div>
              <div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Medical reviewer</div>
                <div className="text-base sm:text-lg font-black text-slate-700">Dr Urooj Arshad, M.B.B.S, General Medicine, IMC | GMC 430548</div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-emerald-700 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>Verified Medical Council Doctor</span>
            </div>
          </div>
        </div>

        {/* ─── "Choose the certificate you need" Grid ─── */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">
                — Services
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-700 tracking-tight">
                Choose the certificate you need
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md">
              Four types of medical certificate, each issued only after a certified doctor has reviewed your request. Check what your employer, college or airline asks for before you apply.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {brand.services.map((service) => {
              const Icon = iconMap[service.icon] || FileText;
              return (
                <div
                  key={service.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-xs hover:border-emerald-400 hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-500 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
                        Doctor-reviewed
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-slate-800 mb-1.5 group-hover:text-emerald-700 transition-colors">
                      {service.title}
                    </h4>

                    <p className="text-xs sm:text-sm leading-relaxed text-slate-600 mb-4">
                      {service.description}
                    </p>

                    {service.altTitle && (
                      <div className="rounded-xl bg-slate-50 p-3.5 mb-6 border border-slate-100 space-y-2">
                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          Often requested for:
                        </div>
                        <div className="space-y-1">
                          {service.altTitle.split(',').map((req) => (
                            <div key={req} className="flex items-center gap-1.5 text-xs text-slate-700 font-medium">
                              <Check className="h-3 w-3 text-emerald-600 shrink-0" />
                              <span>{req.trim()}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={onApply}
                      className="px-5 py-2.5 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition-colors shadow-xs cursor-pointer"
                    >
                      Apply now
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectService && onSelectService(service.title)}
                      className="text-xs font-semibold text-slate-600 hover:text-blue-600 flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>View details</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Under-grid disclaimer */}
          <div className="mt-4 p-4 rounded-xl bg-blue-50/60 border border-blue-200/60 text-xs text-slate-600 flex items-start gap-2.5">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-blue-200 text-blue-800 text-[10px] font-bold mt-0.5 shrink-0">
              i
            </span>
            <span>
              Every request is assessed individually. Issuing a certificate, its content and its duration are at the reviewing doctor&apos;s discretion. All documents are addressed to the organisation they are submitted to and are valid for single use only. Acceptance depends on the organisation you submit it to.
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
