import { BrandConfig } from '../types';

export const drCertificateConfig: BrandConfig = {
  // ─── Identity ──────────────────────────────────────────────────────────────
  id: 'dr',
  name: 'DrCertificate',
  domain: 'drcertificate.com',
  logoText: 'Dr. Certificate',
  logoIconType: 'caduceus',
  tagline: 'Online medical certificates · Reviewed by certified doctors',

  // ─── Theme ─────────────────────────────────────────────────────────────────
  theme: {
    primary: '#1D4ED8',
    primaryDark: '#0F2B5C',
    secondary: '#0EA5E9',
    accent: '#059669', // Emerald green from the certificate seal & shadow
    background: '#F8FAFC',
    backgroundAlt: '#F1F5F9',
    surface: '#FFFFFF',
    text: '#0F172A',
    textMuted: '#64748B',
    heroGradientFrom: '#0F2B5C',
    heroGradientTo: '#1E3A5F',
    ctaBg: '#1D4ED8',
    ctaText: '#FFFFFF',
    ctaHoverBg: '#1E40AF',
    footerBg: '#0A192F',
    footerText: '#CBD5E1',
    badgeBg: '#EFF6FF',
    badgeText: '#1D4ED8',
  },

  // ─── Navigation ────────────────────────────────────────────────────────────
  navItems: [
    { label: 'Home', href: '/' },
    {
      label: 'Services',
      href: '#services',
      children: [
        { label: 'Sick leave certificate', href: '#services' },
        { label: 'Medical fitness certificate', href: '#services' },
        { label: 'Unfit to fly certificate', href: '#services' },
        { label: 'General medical certificate', href: '#services' },
        { label: 'Explore services →', href: '#services' },
      ],
    },
    { label: 'How it works', href: '#how-it-works' },
    {
      label: 'Countries',
      href: '#countries',
      children: [
        { label: '🇸🇬 Singapore', href: '#countries' },
        { label: '🇮🇩 Indonesia', href: '#countries' },
        { label: '🇵🇭 Philippines', href: '#countries' },
        { label: '🇹🇭 Thailand', href: '#countries' },
        { label: '🇻🇳 Vietnam', href: '#countries' },
        { label: '🇲🇾 Malaysia', href: '#countries' },
        { label: '🇰🇭 Cambodia', href: '#countries' },
        { label: '🇱🇦 Laos', href: '#countries' },
        { label: '🇲🇲 Myanmar', href: '#countries' },
        { label: '🇧🇳 Brunei', href: '#countries' },
        { label: 'See all countries →', href: '#countries' },
      ],
    },
    {
      label: 'Guides',
      href: '#guides',
      children: [
        { label: 'How to get a certificate online', href: '#guides' },
        { label: 'Is an online certificate valid?', href: '#guides' },
        { label: 'What is a medical certificate?', href: '#guides' },
        { label: 'What a certificate should include', href: '#guides' },
        { label: 'Sick leave or fitness certificate?', href: '#guides' },
        { label: 'If the doctor declines your request', href: '#guides' },
        { label: 'All certificates and guides →', href: '#guides' },
      ],
    },
    { label: 'FAQs', href: '#faq' },
  ],

  // ─── Hero ──────────────────────────────────────────────────────────────────
  hero: {
    pill: 'Online medical certificates · Reviewed by certified doctors',
    headline: 'Medical certificates,',
    highlightedText: 'without the unnecessary hassle.',
    subline:
      'Fill in a short online form from your phone or laptop. A certified doctor checks your details. When approved, your certificate is sent to your email.',
    ctaPrimaryText: 'Apply now',
    ctaPrimaryHref: '#apply',
    ctaSecondaryText: 'Explore services',
    ctaSecondaryHref: '#services',
    badges: [
      { icon: 'shield-check', text: 'Certified doctor review' },
      { icon: 'mail', text: 'Emailed if approved' },
      { icon: 'smartphone', text: 'Apply from your phone' },
    ],
    certificateSample: {
      type: 'Sick leave',
      patientName: 'Sample Applicant',
      age: '28 years',
      dateOfIssue: 'DD MMM YYYY',
      restAdvised: 'As decided by the doctor',
      doctorAssessment:
        'This is to certify that the above-named applicant was assessed through a medical review.',
      certificateNo: 'DRC-SAMPLE-0001',
    },
  },

  // ─── Stats Bar (4 Value Props on DrCertificate) ────────────────────────────
  stats: [
    { value: 'Certified doctor review', label: 'Every request is assessed individually', icon: 'user-check' },
    { value: '100% online application', label: 'Apply from your phone or laptop', icon: 'smartphone' },
    { value: 'Email delivery if approved', label: 'Sent to the address you provide', icon: 'mail' },
    { value: 'Payments processed by Stripe', label: 'Secure online payment', icon: 'shield-check' },
  ],

  // ─── Services ──────────────────────────────────────────────────────────────
  services: [
    {
      title: 'Sick leave certificate',
      altTitle: 'Office leave · College or school absence',
      description:
        'Documents a period of illness for your workplace, college or school, subject to their policies.',
      icon: 'bed',
      href: '#apply',
    },
    {
      title: 'Medical fitness certificate',
      altTitle: 'Joining a new job · College admission · Sports & physical activities',
      description:
        'For jobs, university admission, travel, airlines or other purposes where a doctor\'s opinion on your fitness is asked for.',
      icon: 'activity',
      href: '#apply',
    },
    {
      title: 'Unfit to fly certificate',
      altTitle: 'Illness before a flight · Injury or recovery',
      description:
        'For when illness, injury or another health concern means you shouldn\'t travel by air.',
      icon: 'plane',
      href: '#apply',
    },
    {
      title: 'General medical certificate',
      altTitle: 'Personal records · Official or administrative requests',
      description:
        'For other personal or official needs where a doctor\'s certificate is requested.',
      icon: 'clipboard-list',
      href: '#apply',
    },
  ],

  // ─── How It Works ──────────────────────────────────────────────────────────
  steps: [
    {
      number: 1,
      title: 'Fill in the online application',
      description:
        'Add your details and the reason for your request. You may be asked to share vitals or other measurements through a secure link sent by email.',
      icon: 'edit',
    },
    {
      number: 2,
      title: 'A certified doctor reviews your request',
      description:
        'The doctor assesses the information you provide and decides whether a certificate is medically appropriate. They may decline a request.',
      icon: 'user-check',
    },
    {
      number: 3,
      title: 'Get your certificate by email, if approved',
      description:
        'Approved certificates are sent electronically to the email address you provide.',
      icon: 'mail',
    },
  ],

  // ─── Doctor Profiles (Medical Reviewer Spotlight) ──────────────────────────
  doctors: [
    {
      name: 'Dr. Urooj Arshad',
      title: 'General Medicine',
      registrationBody: 'IMC | GMC',
      registrationId: 'GMC 430548',
      country: 'General Medicine, IMC',
      imageInitials: 'UA',
    },
  ],

  // ─── Countries (All 10 SEA Countries) ──────────────────────────────────────
  countries: [
    { name: 'Singapore', flag: '🇸🇬', currency: 'SGD', price: '25', href: '#apply' },
    { name: 'Indonesia', flag: '🇮🇩', href: '#apply' },
    { name: 'Philippines', flag: '🇵🇭', currency: 'PHP', price: '399', href: '#apply' },
    { name: 'Thailand', flag: '🇹🇭', href: '#apply' },
    { name: 'Vietnam', flag: '🇻🇳', href: '#apply' },
    { name: 'Malaysia', flag: '🇲🇾', currency: 'MYR', price: '30', href: '#apply' },
    { name: 'Cambodia', flag: '🇰🇭', href: '#apply' },
    { name: 'Laos', flag: '🇱🇦', href: '#apply' },
    { name: 'Myanmar', flag: '🇲🇲', href: '#apply' },
    { name: 'Brunei', flag: '🇧🇳', href: '#apply' },
  ],

  // ─── Pricing Table ─────────────────────────────────────────────────────────
  pricing: [
    { country: 'Singapore', flag: '🇸🇬', currency: 'SGD', price: '25 SGD' },
    { country: 'Philippines', flag: '🇵🇭', currency: 'pesos', price: '399 pesos' },
    { country: 'Malaysia', flag: '🇲🇾', currency: 'MYR', price: '30 MYR' },
    { country: 'Other served countries', flag: '🌏', currency: 'Custom', price: 'Depends on country' },
  ],

  // ─── FAQ ───────────────────────────────────────────────────────────────────
  faqs: [
    {
      question: 'What is an online doctor certificate?',
      answer:
        'An online doctor certificate is a document from a doctor about your health status. It can record illness or physical fitness. With DrCertificate, a certified doctor (MBBS, MD or MS) reviews your request and decides whether to issue one. Acceptance depends on the organisation you submit it to, so check first.',
    },
    {
      question: 'When will I receive my medical certificate?',
      answer:
        'A DrCertificate request takes about 30 minutes from payment to decision. The time depends on doctor availability and on whether the doctor needs to ask follow-up questions in chat.',
    },
    {
      question: 'Which doctor can issue a medical certificate?',
      answer:
        'Each request goes to a doctor with an MBBS, MD or MS qualification. All doctors on the platform are registered medical council doctors.',
    },
    {
      question: 'Are these medical certificates genuine?',
      answer:
        'Yes. All certificates are assessed by licensed physicians. Organisations and employers can verify certificates through official channels.',
    },
    {
      question: 'Is there an upper limit of sick leaves one can get?',
      answer:
        'In most South East Asian countries, sick leave and work from home notes go up to 7 days for generic symptoms, and fitness notes are generally valid for 30 days. The doctor decides.',
    },
    {
      question: 'In which case do I need to visit a doctor physically or get an online consultation?',
      answer:
        'If you have chest pain, trouble breathing, heavy bleeding or other urgent symptoms, go to the nearest emergency department or call local emergency services immediately.',
    },
    {
      question: 'Is there a medical leave format for students?',
      answer:
        'Yes, we provide medical certificates suitable for college, school, and university absence documentation.',
    },
    {
      question: 'How long is a medical certificate valid?',
      answer:
        'Validity depends on the certificate type and doctor assessment. Generic sick notes typically cover up to 7 days, and fitness certificates are generally valid for 30 days.',
    },
  ],

  // ─── Legal Disclaimers (Exact text from DrCertificate) ─────────────────────
  legalDisclaimers: [
    {
      title: 'Is DrCertificate right for you? What our certificates cannot be used for',
      text: 'DrCertificate is right for you if you are 16 or older, live in one of the 10 countries served and need a certificate for a non emergency situation. If you have chest pain, trouble breathing, heavy bleeding or other urgent symptoms, go to the nearest emergency department or call local emergency services.\n\nOur certificates cannot be used for submission in India, for legal purposes or for insurance.\n\nThe doctors on DrCertificate do not diagnose, treat or prescribe. Consultations happen by digital chat only, with no video or in person visits.\n\nA doctor can decline a request. Before you pay, ask your employer, school or airline whether they accept an online medical certificate, because each organisation sets its own rules and the payment is non refundable whatever the outcome.',
      type: 'warning',
    },
  ],

  // ─── Footer ────────────────────────────────────────────────────────────────
  footerColumns: [
    {
      title: 'Certificates',
      links: [
        { label: 'Sick leave', href: '#services' },
        { label: 'Medical fitness', href: '#services' },
        { label: 'Unfit to fly', href: '#services' },
        { label: 'General medical', href: '#services' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '#about' },
        { label: 'Services', href: '#services' },
        { label: 'FAQs', href: '#faq' },
        { label: 'Guides', href: '#guides' },
        { label: 'Blogs', href: '#blogs' },
        { label: 'Work with us', href: '#contact' },
      ],
    },
    {
      title: 'Legal & Contact',
      links: [
        { label: 'Privacy Policy', href: '#privacy' },
        { label: 'Terms & Conditions', href: '#terms' },
        { label: 'Refund & Cancellation Policy', href: '#refund' },
        { label: 'care@drcertificate.com', href: 'mailto:care@drcertificate.com' },
      ],
    },
  ],
  footerEmail: 'care@drcertificate.com',
  footerCopyright: '© 2026 DrCertificate. All rights reserved. DrCertificate is run by Health Venture OU. Makati City, Metro Manila, Philippines.',
};
