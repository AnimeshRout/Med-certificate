'use client';

import React, { useState, useEffect } from 'react';
import { useBrand } from '@/config/BrandContext';
import { getOtherBrand } from '@/config/getBrand';
import { Stethoscope, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BrandSwitcher() {
  const brand = useBrand();
  const other = getOtherBrand(brand.id);
  const [isExpanded, setIsExpanded] = useState(true);

  // Auto-collapse smoothly after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExpanded(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const isSwitchingToDr = other.id === 'dr';
  const OtherIcon = isSwitchingToDr ? Stethoscope : ShieldCheck;
  const bgColor = isSwitchingToDr ? '#0F2B5C' : '#4F1787';

  return (
    <div className="fixed bottom-[92px] right-6 z-40 flex items-center justify-end pointer-events-none">
      <motion.a
        href={`?brand=${other.id}`}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
        layout
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className="pointer-events-auto flex items-center h-14 rounded-full text-white shadow-xl border border-white/20 hover:scale-105 active:scale-95 cursor-pointer group overflow-hidden"
        style={{
          backgroundColor: bgColor,
        }}
        title={`Switch to ${other.name}`}
        aria-label={`Switch to ${other.name}`}
      >
        <div className="flex h-14 w-14 items-center justify-center shrink-0">
          <OtherIcon
            className={`h-7 w-7 transition-transform duration-200 group-hover:rotate-6 ${
              isSwitchingToDr ? 'text-[#00D084]' : 'text-purple-200'
            }`}
            strokeWidth={2.2}
          />
        </div>

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, width: 0, paddingRight: 0 }}
              animate={{ opacity: 1, width: 'auto', paddingRight: 16 }}
              exit={{ opacity: 0, width: 0, paddingRight: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="flex items-center gap-1.5 whitespace-nowrap text-xs font-bold overflow-hidden"
            >
              <span>Switch to</span>
              <span className="font-black underline decoration-emerald-400 underline-offset-2">
                {other.name}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.a>
    </div>
  );
}
