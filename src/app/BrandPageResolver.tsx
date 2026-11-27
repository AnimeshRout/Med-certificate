'use client';

import { useSearchParams } from 'next/navigation';
import { getBrandConfig } from '@/config/getBrand';
import BrandPage from '@/components/BrandPage';

export default function BrandPageResolver() {
  const searchParams = useSearchParams();
  const brandParam = searchParams.get('brand') || undefined;
  const brand = getBrandConfig({ brand: brandParam });

  return <BrandPage brand={brand} />;
}
