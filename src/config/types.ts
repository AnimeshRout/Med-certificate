// ─── Brand Configuration Type System ───────────────────────────────────────
// Every brand is defined entirely by implementing this interface.
// Components never import brand-specific data directly — they receive it via props.

export interface ThemeConfig {
  primary: string;
  primaryDark: string;
  secondary: string;
  accent: string;
  background: string;
  backgroundAlt: string;
  surface: string;
  text: string;
  textMuted: string;
  heroGradientFrom: string;
  heroGradientTo: string;
  ctaBg: string;
  ctaText: string;
  ctaHoverBg: string;
  footerBg: string;
  footerText: string;
  badgeBg: string;
  badgeText: string;
}

export interface HeroConfig {
  pill: string;
  headline: string;
  highlightedText: string;
  subline: string;
  ctaPrimaryText: string;
  ctaPrimaryHref: string;
  ctaSecondaryText: string;
  ctaSecondaryHref: string;
  badges: HeroBadge[];
  certificateSample?: CertificateSample;
  quickSelectors?: QuickSelector[];
}

export interface HeroBadge {
  icon: string;
  text: string;
}

export interface CertificateSample {
  type: string;
  patientName: string;
  age: string;
  dateOfIssue: string;
  restAdvised: string;
  doctorAssessment: string;
  certificateNo: string;
}

export interface QuickSelector {
  title: string;
  price: string;
  href: string;
  icon: string;
}

export interface StatItem {
  value: string;
  label: string;
  icon: string;
}

export interface ServiceItem {
  title: string;
  altTitle?: string;
  description: string;
  icon: string;
  href: string;
}

export interface StepItem {
  number: number;
  title: string;
  description: string;
  icon: string;
}

export interface DoctorProfile {
  name: string;
  title: string;
  registrationBody: string;
  registrationId: string;
  country: string;
  imageInitials: string;
}

export interface CountryItem {
  name: string;
  flag: string;
  currency?: string;
  price?: string;
  href: string;
}

export interface PricingItem {
  country: string;
  flag: string;
  currency: string;
  price: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface LegalDisclaimer {
  title: string;
  text: string;
  type: 'warning' | 'info' | 'emergency';
}

export interface BrandConfig {
  // Identity
  id: string;
  name: string;
  domain: string;
  logoText: string;
  logoIconType: 'caduceus' | 'shield';
  tagline: string;

  // Theme
  theme: ThemeConfig;

  // Navigation
  navItems: NavItem[];

  // Hero
  hero: HeroConfig;

  // Stats Bar
  stats: StatItem[];

  // Services
  services: ServiceItem[];

  // How It Works
  steps: StepItem[];

  // Doctor Profiles
  doctors: DoctorProfile[];

  // Countries
  countries: CountryItem[];

  // Pricing
  pricing: PricingItem[];

  // FAQ
  faqs: FAQItem[];

  // Legal
  legalDisclaimers: LegalDisclaimer[];

  // Footer
  footerColumns: FooterColumn[];
  footerEmergencyNotice?: string;
  footerEmail: string;
  footerCopyright: string;
}
