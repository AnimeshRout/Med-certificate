'use client';

import React from 'react';

// Crisp, pixel-perfect circular SVG flags for all 10 countries
// Guaranteed to render vibrantly on Windows, Mac, mobile, without emoji fallback issues.

export function SingaporeFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      {/* Top red half */}
      <path d="M16 0 A16 16 0 0 1 32 16 L0 16 A16 16 0 0 1 16 0 Z" fill="#ED2939" />
      {/* Bottom white half */}
      <path d="M0 16 L32 16 A16 16 0 0 1 16 32 A16 16 0 0 1 0 16 Z" fill="#FFFFFF" />
      {/* White crescent */}
      <path d="M10 8 A6 6 0 1 0 10 14 A5 5 0 1 1 10 8 Z" fill="#FFFFFF" />
      {/* 5 Stars */}
      <circle cx="12" cy="9" r="0.8" fill="#FFFFFF" />
      <circle cx="13.5" cy="10.2" r="0.8" fill="#FFFFFF" />
      <circle cx="13" cy="12" r="0.8" fill="#FFFFFF" />
      <circle cx="11" cy="12" r="0.8" fill="#FFFFFF" />
      <circle cx="10.5" cy="10.2" r="0.8" fill="#FFFFFF" />
    </svg>
  );
}

export function IndonesiaFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      {/* Top red */}
      <path d="M16 0 A16 16 0 0 1 32 16 L0 16 A16 16 0 0 1 16 0 Z" fill="#CE1126" />
      {/* Bottom white */}
      <path d="M0 16 L32 16 A16 16 0 0 1 16 32 A16 16 0 0 1 0 16 Z" fill="#FFFFFF" />
    </svg>
  );
}

export function PhilippinesFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      {/* Top blue */}
      <path d="M16 0 A16 16 0 0 1 32 16 L0 16 A16 16 0 0 1 16 0 Z" fill="#0038A8" />
      {/* Bottom red */}
      <path d="M0 16 L32 16 A16 16 0 0 1 16 32 A16 16 0 0 1 0 16 Z" fill="#CE1126" />
      {/* Left white triangle */}
      <polygon points="0,0 0,32 14,16" fill="#FFFFFF" />
      {/* Golden Sun & 3 stars */}
      <circle cx="5" cy="16" r="2.2" fill="#FCD116" />
      <circle cx="2.5" cy="5" r="0.8" fill="#FCD116" />
      <circle cx="2.5" cy="27" r="0.8" fill="#FCD116" />
      <circle cx="11" cy="16" r="0.8" fill="#FCD116" />
    </svg>
  );
}

export function ThailandFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="32" fill="#A51931" />
      <rect y="5.3" width="32" height="21.4" fill="#F4F5F8" />
      <rect y="10.6" width="32" height="10.8" fill="#2D2A4A" />
    </svg>
  );
}

export function VietnamFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="32" fill="#DA251D" />
      {/* Yellow central star */}
      <polygon
        points="16,8 18.5,14 24.5,14 19.5,18 21.5,24 16,20 10.5,24 12.5,18 7.5,14 13.5,14"
        fill="#FFFF00"
      />
    </svg>
  );
}

export function MalaysiaFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      {/* 14 Red and white stripes */}
      <rect width="32" height="32" fill="#CC0001" />
      {[2.3, 6.9, 11.5, 16.1, 20.7, 25.3, 29.9].map((y, i) => (
        <rect key={i} y={y} width="32" height="2.3" fill="#FFFFFF" />
      ))}
      {/* Blue canton top left */}
      <rect width="16" height="17" fill="#010066" />
      {/* Yellow crescent and 14-point star */}
      <circle cx="8" cy="8.5" r="4.2" fill="#FFCC00" />
      <circle cx="9.2" cy="8.5" r="3.6" fill="#010066" />
      <circle cx="11.5" cy="8.5" r="2.2" fill="#FFCC00" />
    </svg>
  );
}

export function CambodiaFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="32" fill="#032EA6" />
      <rect y="8" width="32" height="16" fill="#ED1B24" />
      {/* Angkor Wat silhouette in white */}
      <path
        d="M11 20 L11 16 L13 14 L15 16 L16 12 L17 16 L19 14 L21 16 L21 20 Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function LaosFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="32" fill="#CE1126" />
      <rect y="8" width="32" height="16" fill="#002868" />
      {/* White circle moon */}
      <circle cx="16" cy="16" r="5" fill="#FFFFFF" />
    </svg>
  );
}

export function MyanmarFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      {/* Yellow, Green, Red horizontal stripes */}
      <rect width="32" height="10.7" fill="#FECB00" />
      <rect y="10.7" width="32" height="10.7" fill="#34B233" />
      <rect y="21.4" width="32" height="10.7" fill="#EA2839" />
      {/* White Star */}
      <polygon
        points="16,8 18.5,14 24.5,14 19.5,18 21.5,24 16,20 10.5,24 12.5,18 7.5,14 13.5,14"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function BruneiFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="32" fill="#F7E017" />
      {/* Diagonal black and white stripes */}
      <polygon points="0,5 32,21 32,26 0,10" fill="#FFFFFF" />
      <polygon points="0,10 32,26 32,30 0,14" fill="#000000" />
      {/* Red Crest Center */}
      <circle cx="16" cy="16" r="3.5" fill="#DA251D" />
    </svg>
  );
}

export function UKFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="32" fill="#012169" />
      <polygon points="0,0 32,32 32,28 4,0" fill="#FFFFFF" />
      <polygon points="32,0 0,32 0,28 28,0" fill="#FFFFFF" />
      <polygon points="0,0 14,14 12,14 0,2" fill="#C8102E" />
      <polygon points="32,32 18,18 20,18 32,30" fill="#C8102E" />
      <polygon points="32,0 18,14 20,14 32,2" fill="#C8102E" />
      <polygon points="0,32 14,18 12,18 0,30" fill="#C8102E" />
      <rect x="12" width="8" height="32" fill="#FFFFFF" />
      <rect y="12" width="32" height="8" fill="#FFFFFF" />
      <rect x="13.5" width="5" height="32" fill="#C8102E" />
      <rect y="13.5" width="32" height="5" fill="#C8102E" />
    </svg>
  );
}

export function IrelandFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="10.7" height="32" fill="#169B62" />
      <rect x="10.7" width="10.7" height="32" fill="#FFFFFF" />
      <rect x="21.3" width="10.7" height="32" fill="#FF883E" />
    </svg>
  );
}

export function GermanyFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="10.7" fill="#000000" />
      <rect y="10.7" width="32" height="10.7" fill="#DD0000" />
      <rect y="21.4" width="32" height="10.7" fill="#FFCC00" />
    </svg>
  );
}

export function FranceFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="10.7" height="32" fill="#002395" />
      <rect x="10.7" width="10.7" height="32" fill="#FFFFFF" />
      <rect x="21.3" width="10.7" height="32" fill="#ED2939" />
    </svg>
  );
}

export function NetherlandsFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="10.7" fill="#AE1C28" />
      <rect y="10.7" width="32" height="10.7" fill="#FFFFFF" />
      <rect y="21.4" width="32" height="10.7" fill="#21468B" />
    </svg>
  );
}

export function BelgiumFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="10.7" height="32" fill="#000000" />
      <rect x="10.7" width="10.7" height="32" fill="#FDDA24" />
      <rect x="21.3" width="10.7" height="32" fill="#EF3340" />
    </svg>
  );
}

export function SpainFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="8" fill="#AA151B" />
      <rect y="8" width="32" height="16" fill="#F1BF00" />
      <rect y="24" width="32" height="8" fill="#AA151B" />
    </svg>
  );
}

export function ItalyFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="10.7" height="32" fill="#008C45" />
      <rect x="10.7" width="10.7" height="32" fill="#F4F5F0" />
      <rect x="21.3" width="10.7" height="32" fill="#CD212A" />
    </svg>
  );
}

export function PolandFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="16" fill="#FFFFFF" />
      <rect y="16" width="32" height="16" fill="#DC143C" />
    </svg>
  );
}

export function AustriaFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="10.7" fill="#ED2939" />
      <rect y="10.7" width="32" height="10.7" fill="#FFFFFF" />
      <rect y="21.4" width="32" height="10.7" fill="#ED2939" />
    </svg>
  );
}

export function EUFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="32" fill="#003399" />
      <circle cx="16" cy="7" r="1.2" fill="#FFCC00" />
      <circle cx="22.4" cy="9.6" r="1.2" fill="#FFCC00" />
      <circle cx="25" cy="16" r="1.2" fill="#FFCC00" />
      <circle cx="22.4" cy="22.4" r="1.2" fill="#FFCC00" />
      <circle cx="16" cy="25" r="1.2" fill="#FFCC00" />
      <circle cx="9.6" cy="22.4" r="1.2" fill="#FFCC00" />
      <circle cx="7" cy="16" r="1.2" fill="#FFCC00" />
      <circle cx="9.6" cy="9.6" r="1.2" fill="#FFCC00" />
    </svg>
  );
}

export function CountryFlag({ country, className = 'w-6 h-6' }: { country: string; className?: string }) {
  const norm = country.toLowerCase().trim();
  // Southeast Asia
  if (norm.includes('singapore')) return <SingaporeFlag className={className} />;
  if (norm.includes('indonesia')) return <IndonesiaFlag className={className} />;
  if (norm.includes('philippine')) return <PhilippinesFlag className={className} />;
  if (norm.includes('thailand')) return <ThailandFlag className={className} />;
  if (norm.includes('vietnam')) return <VietnamFlag className={className} />;
  if (norm.includes('malaysia')) return <MalaysiaFlag className={className} />;
  if (norm.includes('cambodia')) return <CambodiaFlag className={className} />;
  if (norm.includes('laos')) return <LaosFlag className={className} />;
  if (norm.includes('myanmar')) return <MyanmarFlag className={className} />;
  if (norm.includes('brunei')) return <BruneiFlag className={className} />;
  
  // Europe
  if (norm.includes('ireland')) return <IrelandFlag className={className} />;
  if (norm.includes('germany')) return <GermanyFlag className={className} />;
  if (norm.includes('france')) return <FranceFlag className={className} />;
  if (norm.includes('netherland')) return <NetherlandsFlag className={className} />;
  if (norm.includes('belgium')) return <BelgiumFlag className={className} />;
  if (norm.includes('spain')) return <SpainFlag className={className} />;
  if (norm.includes('italy')) return <ItalyFlag className={className} />;
  if (norm.includes('poland')) return <PolandFlag className={className} />;
  if (norm.includes('austria')) return <AustriaFlag className={className} />;
  if (norm.includes('uk') || norm.includes('united kingdom')) return <UKFlag className={className} />;
  if (norm.includes('europe') || norm.includes('eu')) return <EUFlag className={className} />;
  
  return <EUFlag className={className} />;
}

export function SwedenFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="32" fill="#006AA7" />
      <rect x="9" width="4" height="32" fill="#FECC00" />
      <rect y="14" width="32" height="4" fill="#FECC00" />
    </svg>
  );
}

export function NorwayFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="32" fill="#BA0C2F" />
      <rect x="8" width="6" height="32" fill="#FFFFFF" />
      <rect y="13" width="32" height="6" fill="#FFFFFF" />
      <rect x="10" width="2.5" height="32" fill="#00205B" />
      <rect y="15" width="32" height="2.5" fill="#00205B" />
    </svg>
  );
}

export function SwitzerlandFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="32" fill="#DA291C" />
      <rect x="13.5" y="7" width="5" height="18" fill="#FFFFFF" />
      <rect x="7" y="13.5" width="18" height="5" fill="#FFFFFF" />
    </svg>
  );
}

export function PortugalFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="13" height="32" fill="#046A38" />
      <rect x="13" width="19" height="32" fill="#DA291C" />
      <circle cx="13" cy="16" r="4.5" fill="#FFCC00" />
      <circle cx="13" cy="16" r="3" fill="#FFFFFF" />
      <circle cx="13" cy="16" r="2" fill="#002B7F" />
    </svg>
  );
}

export function RomaniaFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="10.7" height="32" fill="#002B7F" />
      <rect x="10.7" width="10.7" height="32" fill="#FCD116" />
      <rect x="21.3" width="10.7" height="32" fill="#CE1126" />
    </svg>
  );
}

export function UkraineFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="16" fill="#0057B7" />
      <rect y="16" width="32" height="16" fill="#FFDD00" />
    </svg>
  );
}

export function GreeceFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="32" fill="#0D5EAF" />
      {[3.5, 10.5, 17.5, 24.5].map((y, i) => (
        <rect key={i} y={y} width="32" height="3.5" fill="#FFFFFF" />
      ))}
      <rect width="14" height="14" fill="#0D5EAF" />
      <rect x="5.5" width="3" height="14" fill="#FFFFFF" />
      <rect y="5.5" width="14" height="3" fill="#FFFFFF" />
    </svg>
  );
}

export function DenmarkFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="32" fill="#C60C30" />
      <rect x="9" width="3.5" height="32" fill="#FFFFFF" />
      <rect y="14" width="32" height="3.5" fill="#FFFFFF" />
    </svg>
  );
}

export function FinlandFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="32" fill="#FFFFFF" />
      <rect x="9" width="4.5" height="32" fill="#003580" />
      <rect y="13.5" width="32" height="4.5" fill="#003580" />
    </svg>
  );
}

export function HungaryFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="10.7" fill="#CE2939" />
      <rect y="10.7" width="32" height="10.7" fill="#FFFFFF" />
      <rect y="21.4" width="32" height="10.7" fill="#477050" />
    </svg>
  );
}

export function IcelandFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="32" fill="#02529C" />
      <rect x="8" width="6" height="32" fill="#FFFFFF" />
      <rect y="13" width="32" height="6" fill="#FFFFFF" />
      <rect x="10" width="2.5" height="32" fill="#DC1E35" />
      <rect y="15" width="32" height="2.5" fill="#DC1E35" />
    </svg>
  );
}

export function CzechiaFlag({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`rounded-full shrink-0 shadow-xs ${className}`}>
      <rect width="32" height="16" fill="#FFFFFF" />
      <rect y="16" width="32" height="16" fill="#D7141A" />
      <polygon points="0,0 0,32 16,16" fill="#11457E" />
    </svg>
  );
}

export function GenericEuroFlag({ country, className = 'w-6 h-6' }: { country: string; className?: string }) {
  const c = country.toLowerCase();
  if (c.includes('sweden')) return <SwedenFlag className={className} />;
  if (c.includes('norway')) return <NorwayFlag className={className} />;
  if (c.includes('switzer')) return <SwitzerlandFlag className={className} />;
  if (c.includes('portugal')) return <PortugalFlag className={className} />;
  if (c.includes('romania') || c.includes('moldova') || c.includes('andorra')) return <RomaniaFlag className={className} />;
  if (c.includes('ukraine')) return <UkraineFlag className={className} />;
  if (c.includes('greece') || c.includes('cyprus')) return <GreeceFlag className={className} />;
  if (c.includes('denmark')) return <DenmarkFlag className={className} />;
  if (c.includes('finland')) return <FinlandFlag className={className} />;
  if (c.includes('hungary') || c.includes('bulgaria')) return <HungaryFlag className={className} />;
  if (c.includes('iceland')) return <IcelandFlag className={className} />;
  if (c.includes('czech') || c.includes('slovakia') || c.includes('slovenia') || c.includes('serbia') || c.includes('croatia')) return <CzechiaFlag className={className} />;
  if (c.includes('ireland')) return <IrelandFlag className={className} />;
  if (c.includes('germany')) return <GermanyFlag className={className} />;
  if (c.includes('france') || c.includes('luxembourg') || c.includes('netherland')) return <FranceFlag className={className} />;
  if (c.includes('spain')) return <SpainFlag className={className} />;
  if (c.includes('italy')) return <ItalyFlag className={className} />;
  if (c.includes('poland') || c.includes('monaco') || c.includes('malta')) return <PolandFlag className={className} />;
  if (c.includes('austria') || c.includes('latvia')) return <AustriaFlag className={className} />;
  if (c.includes('belgium')) return <BelgiumFlag className={className} />;
  if (c.includes('uk') || c.includes('kingdom')) return <UKFlag className={className} />;
  return <EUFlag className={className} />;
}
