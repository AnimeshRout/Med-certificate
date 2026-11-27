import { BrandConfig } from './types';
import { drCertificateConfig } from './brands/drcertificate';
import { getMedicalCertificateConfig } from './brands/getmedicalcertificate';

const brands: Record<string, BrandConfig> = {
  dr: drCertificateConfig,
  gmc: getMedicalCertificateConfig,
};

/**
 * Cascading Brand Resolver
 * Priority: 1. Query param (?brand=dr|gmc)
 *           2. Hostname detection (dr.* → dr, gmc.* or getmedical* → gmc)
 *           3. Default fallback → dr
 */
export function getBrandConfig(searchParams?: { brand?: string }, hostname?: string): BrandConfig {
  // 1. Query parameter (highest priority)
  const brandParam = searchParams?.brand?.toLowerCase();
  if (brandParam && brands[brandParam]) {
    return brands[brandParam];
  }

  // 2. Hostname detection
  if (hostname) {
    const h = hostname.toLowerCase();
    if (h.includes('getmedicalcertificate') || h.startsWith('gmc')) {
      return brands.gmc;
    }
    if (h.includes('drcertificate') || h.startsWith('dr')) {
      return brands.dr;
    }
  }

  // 3. Fallback
  return brands.dr;
}

export function getOtherBrand(currentId: string): { id: string; name: string } {
  if (currentId === 'dr') {
    return { id: 'gmc', name: 'GetMedicalCertificate' };
  }
  return { id: 'dr', name: 'DrCertificate' };
}

export { brands };
