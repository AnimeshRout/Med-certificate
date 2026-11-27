'use client';

import React, { useState } from 'react';
import { X, Check, ShieldCheck, Upload, AlertCircle } from 'lucide-react';
import EqualizerLoader from './EqualizerLoader';

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  brandName: string;
}

export default function ApplyModal({ isOpen, onClose, brandName }: ApplyModalProps) {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [certType, setCertType] = useState('Sick Leave Certificate');
  const [days, setDays] = useState('1');
  const [reason, setReason] = useState('Fever');
  const [symptoms, setSymptoms] = useState('');
  const [agree, setAgree] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 cursor-pointer"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-slate-200 cursor-default"
      >
        
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-bold">
              ✓
            </div>
            <div>
              <div className="font-extrabold text-slate-900 text-sm">{brandName} Application Form</div>
              <div className="text-[11px] text-slate-500">Secure 256-bit encrypted medical questionnaire</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
            aria-label="Close form"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {loading ? (
          <div className="py-24 text-center">
            <EqualizerLoader />
            <p className="mt-4 text-sm font-semibold text-slate-600">Connecting to secure intake server...</p>
          </div>
        ) : submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <Check className="h-8 w-8 stroke-[3]" />
            </div>
            <h3 className="text-xl font-black text-slate-900">Application Submitted!</h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Your questionnaire has been routed to a licensed practitioner for clinical review. Your certificate PDF will be emailed to your inbox upon approval.
            </p>
            <div className="pt-4">
              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-full bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            
            {/* Certificate Type Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Select the type of certificate you want *
              </label>
              <div className="space-y-2">
                {[
                  'Sick Leave Certificate',
                  'Medical Certificate - Work From Home',
                  'Medical Fitness Certificate (Employee/Student Fitness, Good Health)',
                  'Unfit to fly certificate',
                ].map((type) => (
                  <label
                    key={type}
                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                      certType === type
                        ? 'border-blue-600 bg-blue-50/50 text-blue-900 font-semibold'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="certType"
                      value={type}
                      checked={certType === type}
                      onChange={(e) => setCertType(e.target.value)}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-xs sm:text-sm">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* When do you want it from & Days */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                  When do you want the certificate from? *
                </label>
                <input
                  type="date"
                  defaultValue={new Date().toISOString().split('T')[0]}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-blue-600 focus:outline-none"
                  required
                />
                <span className="text-[10px] text-slate-400 mt-1 block">Future date certificates cannot be issued.</span>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                  How many days&apos; leave do you want? *
                </label>
                <select
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-blue-600 focus:outline-none bg-white"
                >
                  <option value="1">1 Day</option>
                  <option value="2">2 Days</option>
                  <option value="3">3 Days</option>
                  <option value="4">4 Days</option>
                  <option value="5">5 Days</option>
                  <option value="7">Up to 7 Days (Doctor review required)</option>
                </select>
              </div>
            </div>

            {/* Main Reason */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                The main reason for the certificate is/was *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  'Headache',
                  'Pain in Abdomen',
                  'Fever',
                  'Cold and cough',
                  'Back Pain',
                  'Mental Wellness Issue',
                  'Dental issues',
                  'Dizziness / Head reeling',
                  'Ear Problem',
                ].map((r) => (
                  <button
                    type="button"
                    key={r}
                    onClick={() => setReason(r)}
                    className={`p-2.5 text-left text-xs rounded-xl border transition-all ${
                      reason === r
                        ? 'border-blue-600 bg-blue-50 text-blue-800 font-bold'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Symptoms timeline */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                Give a detailed written timeline of your symptoms *
              </label>
              <textarea
                rows={3}
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="Describe when symptoms started, severity, and any medications taken..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-blue-600 focus:outline-none"
                required
              />
              <span className="text-[10px] text-slate-400">What you type in here won&apos;t be added onto the certificate.</span>
            </div>

            {/* Upload Document / ID */}
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                Photo Proof of Identification (Passport, Driver&apos;s Licence, etc.) *
              </label>
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-4 text-center hover:bg-slate-50 transition-colors cursor-pointer">
                <Upload className="h-6 w-6 text-slate-400 mx-auto mb-1" />
                <span className="text-xs font-semibold text-blue-600">Click to upload photo ID</span>
                <span className="text-[10px] text-slate-400 block mt-0.5">JPG, PNG or PDF up to 10MB</span>
              </div>
            </div>

            {/* Fee & Agreement */}
            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/80 space-y-3">
              <div className="flex items-center justify-between text-sm font-bold text-slate-800">
                <span>Application Fee</span>
                <span className="text-base text-blue-600 font-extrabold">$35.00 / 25 SGD</span>
              </div>
              <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agree}
                  onChange={(e) => setAgree(e.target.checked)}
                  className="mt-0.5 text-blue-600 rounded focus:ring-blue-500"
                  required
                />
                <span>
                  I agree that the diagnosis will be based on the Doctor&apos;s discretion cannot be changed nor the format of the medical certificate.
                </span>
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={!agree}
              className="w-full py-3.5 rounded-full bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-blue-600/25 transition-all"
            >
              Submit Application
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
