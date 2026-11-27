'use client';

import React from 'react';
import { X, ArrowRight, Stethoscope, ShieldCheck, CheckCircle2, AlertTriangle, FileText } from 'lucide-react';

interface ServiceDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceTitle: string;
  onApply: () => void;
}

export default function ServiceDetailModal({
  isOpen,
  onClose,
  serviceTitle,
  onApply,
}: ServiceDetailModalProps) {
  if (!isOpen) return null;

  const title = serviceTitle || 'Medical Certificate for Cold and Cough Online';

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 cursor-pointer"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-slate-200 cursor-default"
      >
        
        {/* Header Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-100 bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div className="text-xs font-semibold text-slate-500">
            Home &gt; Services &gt; <span className="text-blue-600 font-bold">{title}</span>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Hero Section of Service */}
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-bold text-blue-700">
                <Stethoscope className="h-3.5 w-3.5" />
                <span>Doctor Reviewed · Same-day delivery</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight">
                {title.includes('Online') ? title : `${title} Online`}
              </h2>

              <p className="text-sm font-semibold text-blue-600">
                A doctor reviewed request, started from your phone
              </p>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Request a medical certificate online without leaving your bed. You fill in a short form, and a certified doctor reviews your request through a digital consultation before deciding whether to issue a certificate.
              </p>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1">
                <p>The service is for non emergency situations only.</p>
                <p>DrCertificate serves ten countries across South East Asia, from Singapore and Malaysia to the Philippines and Vietnam.</p>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onApply();
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 shadow-lg shadow-blue-500/25 transition-all"
                >
                  <span>Apply now</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Card: Sample Certificate */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                  <div className="font-extrabold text-xs text-slate-800">DrCertificate</div>
                  <div className="text-[10px] font-mono text-slate-400">DRC-SAMPLE-0005</div>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-bold text-blue-900">Medical Certificate</span>
                  <span className="text-[10px] font-bold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full">
                    {title}
                  </span>
                </div>
                <div className="text-[11px] space-y-1 text-slate-600 bg-slate-50 p-3 rounded-lg mb-3">
                  <div><strong>PATIENT NAME:</strong> Sample Applicant</div>
                  <div><strong>PURPOSE:</strong> Proof of consultation</div>
                  <div><strong>REST ADVISED:</strong> If applicable</div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <span className="text-[10px] text-slate-400 font-mono">Verified signature</span>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    DOCTOR REVIEWED
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Explainer Box */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-2">
            <h3 className="text-base font-bold text-slate-900">
              Could you obtain a note from a doctor online?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Yes, online through DrCertificate you are able to obtain a medical certificate for mild illness. A certified MBBS, MD or MS doctor reviews your request in a digital chat consultation and decides whether to issue one. Approved certificates arrive as a PDF by email. The service is for non emergency cases and not for use in India, legal matters or insurance.
            </p>
          </div>

          {/* Which certificate should you choose? Table */}
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-3">
              Which certificate should you choose?
            </h3>
            <div className="rounded-2xl border border-slate-200 overflow-hidden text-xs">
              <div className="grid grid-cols-3 gap-2 bg-slate-100/80 p-3 font-bold text-slate-700">
                <div>Form option</div>
                <div>When it suits</div>
                <div>Typical length</div>
              </div>
              <div className="divide-y divide-slate-100">
                <div className="grid grid-cols-3 gap-2 p-3 text-slate-600">
                  <div className="font-semibold text-slate-800">Sick Leave, for university or work</div>
                  <div>You feel too unwell to attend work or classes</div>
                  <div>Up to 7 days for generic symptoms</div>
                </div>
                <div className="grid grid-cols-3 gap-2 p-3 text-slate-600">
                  <div className="font-semibold text-slate-800">Work From Home</div>
                  <div>You can still work but should stay home to rest</div>
                  <div>Up to 7 days as decided by doctor</div>
                </div>
                <div className="grid grid-cols-3 gap-2 p-3 text-slate-600">
                  <div className="font-semibold text-slate-800">Unfit to Travel</div>
                  <div>Your illness makes a planned trip unwise</div>
                  <div>Set by the doctor</div>
                </div>
                <div className="grid grid-cols-3 gap-2 p-3 text-slate-600">
                  <div className="font-semibold text-slate-800">Medical Fitness Certificate</div>
                  <div>You need a fit to work, fit to fly or sports fitness note</div>
                  <div>Generally valid for 30 days</div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button onClick={onClose} className="text-xs font-semibold text-slate-500 hover:text-slate-800">
              Close details
            </button>
            <button
              onClick={() => {
                onClose();
                onApply();
              }}
              className="px-6 py-2.5 rounded-full bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition-colors shadow-sm"
            >
              Start Online Application
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
