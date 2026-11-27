'use client';

import React from 'react';
import { useBrand } from '@/config/BrandContext';
import { FileText, Clock, Globe, Activity, Users } from 'lucide-react';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  'file-text': FileText,
  clock: Clock,
  globe: Globe,
  activity: Activity,
  users: Users,
};

export default function StatsBar() {
  const brand = useBrand();

  return (
    <section className="border-b border-brand/10 bg-brand-bg-alt">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {brand.stats.map((stat, i) => {
            const Icon = iconMap[stat.icon] || Activity;
            return (
              <div key={i} className="flex flex-col items-center text-center sm:flex-row sm:text-left gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10">
                  <Icon className="h-5 w-5 text-brand" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-brand-text">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-brand-muted">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
