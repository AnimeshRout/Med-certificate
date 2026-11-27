import { Suspense } from 'react';
import BrandPageResolver from './BrandPageResolver';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Medical Certificates Online — Reviewed by Certified Doctors',
  description:
    'Get a medical certificate online from registered doctors. Sick leave, fitness, sports fitness, and more. Delivered same-day to your email.',
};

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white" role="status" aria-label="Loading">
          <div className="flex items-end gap-1 h-8">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-1.5 h-full rounded-full bg-slate-400"
                style={{ animation: `equalizerPulse 1.2s ease-in-out ${i * 0.15}s infinite` }}
              />
            ))}
          </div>
        </div>
      }
    >
      <BrandPageResolver />
    </Suspense>
  );
}
