import { BrandConfig } from '../types';

export const getMedicalCertificateConfig: BrandConfig = {
  // ─── Identity ──────────────────────────────────────────────────────────────
  id: 'gmc',
  name: 'GetMedicalCertificate',
  domain: 'getmedicalcertificate.com',
  logoText: 'GetMedicalCertificate',
  logoIconType: 'shield',
  tagline: 'Telemedicine & Medical Certificates',

  // ─── Theme ─────────────────────────────────────────────────────────────────
  theme: {
    primary: '#4F46E5',
    primaryDark: '#4F1787',
    secondary: '#7C3AED',
    accent: '#FF4B55',
    background: '#FAFAFA',
    backgroundAlt: '#F5F3FF',
    surface: '#FFFFFF',
    text: '#1A1A2E',
    textMuted: '#6B7280',
    heroGradientFrom: '#4F1787',
    heroGradientTo: '#2D0A4E',
    ctaBg: '#FF4B55',
    ctaText: '#FFFFFF',
    ctaHoverBg: '#E5434C',
    footerBg: '#4F1787',
    footerText: '#E2D9F3',
    badgeBg: '#F5F3FF',
    badgeText: '#4F46E5',
  },

  // ─── Navigation ────────────────────────────────────────────────────────────
  navItems: [
    {
      label: 'Services',
      href: '#services',
      children: [
        { label: 'Sick Leave Certificate', href: '#services' },
        { label: 'Fitness Certificate', href: '#services' },
        { label: 'Sports Fitness Certificate', href: '#services' },
        { label: 'Work From Home Certificate', href: '#services' },
        { label: 'Unfit to Travel Certificate', href: '#services' },
      ],
    },
    {
      label: 'Countries',
      href: '#countries',
      children: [
        { label: 'Ireland', href: '#countries' },
        { label: 'Germany', href: '#countries' },
        { label: 'France', href: '#countries' },
        { label: 'Netherlands', href: '#countries' },
        { label: 'All 40+ countries', href: '#countries' },
      ],
    },
    { label: 'About us', href: '#about' },
    { label: 'Blogs', href: '#blog' },
    { label: 'Contact Us', href: '#contact' },
  ],

  // ─── Hero ──────────────────────────────────────────────────────────────────
  hero: {
    pill: 'Telemedicine & Medical Certificates',
    headline: 'Get a medical certificate online —',
    highlightedText: 'same day from €34.99',
    subline:
      'Certificates from registered doctors, delivered the same-day as a PDF your employer or institution can verify.',
    ctaPrimaryText: 'Get a certificate now',
    ctaPrimaryHref: '#apply',
    ctaSecondaryText: 'How it works',
    ctaSecondaryHref: '#how-it-works',
    badges: [
      { icon: 'file-check', text: 'Certificate types — sick leave, unfit to travel, work from home, fitness, sports fitness, good health' },
      { icon: 'zap', text: 'Same-day delivery — usually within 30 minutes of a doctor approving your case' },
      { icon: 'shield-check', text: 'Registered doctors — every case reviewed by a registered doctor and released with their stamp and signature' },
    ],
    quickSelectors: [
      { title: 'Sick Leave', price: '€34.99', href: '#apply', icon: 'thermometer' },
      { title: 'Fitness', price: '€34.99', href: '#apply', icon: 'heart-pulse' },
      { title: 'Sports Fitness', price: '€34.99', href: '#apply', icon: 'dumbbell' },
      { title: 'Work From Home', price: '€34.99', href: '#apply', icon: 'home' },
    ],
  },

  // ─── Stats Bar ─────────────────────────────────────────────────────────────
  stats: [
    { value: '480K+', label: 'Consultations', icon: 'users' },
    { value: '~9 min', label: 'Average wait', icon: 'clock' },
    { value: '40+', label: 'Countries', icon: 'globe' },
    { value: '24/7', label: 'Doctor access', icon: 'activity' },
  ],

  // ─── Services ──────────────────────────────────────────────────────────────
  services: [
    {
      title: 'Sick Leave Certificate',
      altTitle: 'Fit Note / Sick Note',
      description:
        'A sick leave certificate — also called a fit note or sick note — is the type of medical certificate you need for work or school absence due to illness. In most countries you can self-certify for the first 7 days.',
      icon: 'thermometer',
      href: '#apply',
    },
    {
      title: 'Fitness Certificate',
      altTitle: 'General Fitness Certificate',
      description:
        'A general fitness certificate confirms you are physically fit to take part in an activity. It is the one gyms, employers, colleges and travel operators normally ask for.',
      icon: 'heart-pulse',
      href: '#apply',
    },
    {
      title: 'Sports Fitness Certificate',
      description:
        'A sports fitness certificate is specifically designed for participation in organized sports, confirming you are medically cleared for physical exertion.',
      icon: 'dumbbell',
      href: '#apply',
    },
    {
      title: 'Work From Home Certificate',
      description:
        'A work from home certificate confirms a medical recommendation for remote work due to health conditions that make commuting or office attendance impractical.',
      icon: 'home',
      href: '#apply',
    },
    {
      title: 'Unfit to Travel Certificate',
      description:
        'An unfit to travel certificate states that due to a medical condition, you are not fit to travel. Airlines and travel operators may require this for refund or rebooking.',
      icon: 'plane',
      href: '#apply',
    },
  ],

  // ─── How It Works ──────────────────────────────────────────────────────────
  steps: [
    {
      number: 1,
      title: 'Submit your case online',
      description:
        'Fill out our online medical intake form detailing your symptoms or requirements. It takes just a few minutes.',
      icon: 'edit',
    },
    {
      number: 2,
      title: 'A registered doctor reviews your case',
      description:
        'A registered medical practitioner reviews the submission. Depending on the case, they may request additional details or a brief consultation.',
      icon: 'user-check',
    },
    {
      number: 3,
      title: 'Receive your certificate by email',
      description:
        'If approved by the doctor, a signed digital certificate (PDF) is issued and sent via email, often within 30 minutes.',
      icon: 'mail',
    },
  ],

  // ─── Doctor Profiles ───────────────────────────────────────────────────────
  doctors: [
    {
      name: 'Dr. Aoife Murphy',
      title: 'General Practitioner',
      registrationBody: 'Irish Medical Council (IMC)',
      registrationId: 'IMC-XXXXX',
      country: 'Ireland',
      imageInitials: 'AM',
    },
    {
      name: 'Dr. Hans Weber',
      title: 'Allgemeinmedizin',
      registrationBody: 'Ärztekammer',
      registrationId: 'ÄK-XXXXX',
      country: 'Germany',
      imageInitials: 'HW',
    },
    {
      name: 'Dr. Claire Dubois',
      title: 'Médecin Généraliste',
      registrationBody: 'RPPS (France)',
      registrationId: 'RPPS-XXXXX',
      country: 'France',
      imageInitials: 'CD',
    },
    {
      name: 'Dr. Piotr Nowak',
      title: 'Lekarz Rodzinny',
      registrationBody: 'NIL (Poland)',
      registrationId: 'NIL-XXXXX',
      country: 'Poland',
      imageInitials: 'PN',
    },
  ],

  // ─── Countries ─────────────────────────────────────────────────────────────
  countries: [
    { name: 'Ireland', flag: '🇮🇪', href: '#apply' },
    { name: 'Germany', flag: '🇩🇪', href: '#apply' },
    { name: 'France', flag: '🇫🇷', href: '#apply' },
    { name: 'Netherlands', flag: '🇳🇱', href: '#apply' },
    { name: 'Belgium', flag: '🇧🇪', href: '#apply' },
    { name: 'Austria', flag: '🇦🇹', href: '#apply' },
    { name: 'Spain', flag: '🇪🇸', href: '#apply' },
    { name: 'Portugal', flag: '🇵🇹', href: '#apply' },
    { name: 'Italy', flag: '🇮🇹', href: '#apply' },
    { name: 'Poland', flag: '🇵🇱', href: '#apply' },
    { name: 'Sweden', flag: '🇸🇪', href: '#apply' },
    { name: 'Denmark', flag: '🇩🇰', href: '#apply' },
    { name: 'Finland', flag: '🇫🇮', href: '#apply' },
    { name: 'Norway', flag: '🇳🇴', href: '#apply' },
    { name: 'Czech Republic', flag: '🇨🇿', href: '#apply' },
    { name: 'Romania', flag: '🇷🇴', href: '#apply' },
    { name: 'Greece', flag: '🇬🇷', href: '#apply' },
    { name: 'Hungary', flag: '🇭🇺', href: '#apply' },
    { name: 'Croatia', flag: '🇭🇷', href: '#apply' },
    { name: 'Luxembourg', flag: '🇱🇺', href: '#apply' },
  ],

  // ─── Pricing ───────────────────────────────────────────────────────────────
  pricing: [
    { country: 'All European countries', flag: '🇪🇺', currency: 'EUR', price: '34.99' },
  ],

  // ─── FAQ ───────────────────────────────────────────────────────────────────
  faqs: [
    {
      question: 'How does GetMedicalCertificate work?',
      answer:
        'You fill out an online medical intake form, a registered doctor reviews your submission, and if approved, a signed digital certificate is sent to your email as a PDF — usually within 30 minutes.',
    },
    {
      question: 'Are the medical certificates legitimate?',
      answer:
        'Yes. All certificates are issued following a legitimate clinical assessment by a licensed, verified doctor registered with their national medical council.',
    },
    {
      question: 'How fast will I receive my certificate?',
      answer:
        'Most certificates are issued within 30 minutes of a doctor approving your case. Same-day delivery is standard.',
    },
    {
      question: 'Which countries do you cover?',
      answer:
        'We currently serve 40+ European and EEA countries, including Ireland, Germany, France, Netherlands, Belgium, Spain, Portugal, Italy, and many more.',
    },
    {
      question: 'What types of certificates do you offer?',
      answer:
        'We offer sick leave certificates, fitness certificates, sports fitness certificates, work from home certificates, and unfit to travel certificates. All starting from €34.99.',
    },
    {
      question: 'Will my employer accept an online medical certificate?',
      answer:
        'Online medical certificates are generally accepted by employers and educational institutions if they are issued following a legitimate clinical assessment by a licensed doctor. We recommend checking with your employer.',
    },
    {
      question: 'What if the doctor declines my request?',
      answer:
        'If a doctor determines a certificate is not medically appropriate for your situation, it will not be issued. Payment is contingent on clinical evaluation.',
    },
    {
      question: 'Is this service for emergencies?',
      answer:
        'No. This service is strictly for non-emergency situations. If you are experiencing a severe medical emergency, please seek immediate in-person medical attention or dial 112.',
    },
  ],

  // ─── Legal Disclaimers ─────────────────────────────────────────────────────
  legalDisclaimers: [
    {
      title: 'Not for emergencies',
      text: 'This service is strictly for non-emergency situations. If you are experiencing a severe medical emergency, please seek immediate in-person medical attention or call your local emergency number (112 in Europe).',
      type: 'emergency',
    },
    {
      title: 'Doctor discretion',
      text: 'All certificates are issued at the sole discretion of the reviewing registered doctor. Payment does not guarantee certificate issuance.',
      type: 'warning',
    },
    {
      title: 'Employer acceptance',
      text: 'Acceptance of online medical certificates varies by employer, school, or institution. We recommend checking your organization\'s policy regarding telehealth documentation before applying.',
      type: 'info',
    },
  ],

  // ─── Footer ────────────────────────────────────────────────────────────────
  footerColumns: [
    {
      title: 'Certificates',
      links: [
        { label: 'Sick Leave Certificate', href: '#services' },
        { label: 'Fitness Certificate', href: '#services' },
        { label: 'Sports Fitness', href: '#services' },
        { label: 'Work From Home', href: '#services' },
        { label: 'Unfit to Travel', href: '#services' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '#about' },
        { label: 'How It Works', href: '#how-it-works' },
        { label: 'Blogs', href: '#blog' },
        { label: 'Contact Us', href: '#contact' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Terms & Conditions', href: '#terms' },
        { label: 'Privacy Policy', href: '#privacy' },
        { label: 'Refund Policy', href: '#refund' },
        { label: 'Cookie Policy', href: '#cookies' },
      ],
    },
  ],
  footerEmergencyNotice: 'Not for emergencies — if you need urgent help, please dial 112.',
  footerEmail: 'support@getmedicalcertificate.com',
  footerCopyright: '© 2024 GetMedicalCertificate. All rights reserved.',
};
