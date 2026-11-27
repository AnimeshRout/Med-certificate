'use client';

import React, { useState } from 'react';
import { BrandProvider } from '@/config/BrandContext';
import { BrandConfig } from '@/config/types';
import Navbar from '@/components/Navbar';
import HeroSection, { CustomViewData } from '@/components/HeroSection';
import ServicesGrid from '@/components/ServicesGrid';
import HowItWorks from '@/components/HowItWorks';
import DoctorProfiles from '@/components/DoctorProfiles';
import CountriesGrid from '@/components/CountriesGrid';
import FAQSection from '@/components/FAQSection';
import CTABanner from '@/components/CTABanner';
import Footer from '@/components/Footer';
import BrandSwitcher from '@/components/BrandSwitcher';
import ApplyModal from '@/components/ApplyModal';
import ServiceDetailModal from '@/components/ServiceDetailModal';
import ChatAssistant from '@/components/ChatAssistant';
import GMCPage from '@/components/GMCPage';

export default function BrandPage({ brand }: { brand: BrandConfig }) {
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Medical Certificate for Cold and Cough Online');
  const [customView, setCustomView] = useState<CustomViewData | null>(null);

  const handleOpenApply = () => setApplyModalOpen(true);

  // When clicking a service, update the page view dynamically with fixed certificate
  const handleSelectService = (serviceName: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    if (serviceName.toLowerCase().includes('it') || serviceName.toLowerCase().includes('employee')) {
      setCustomView({
        title: 'Sick Leave Certificate for IT Employees Online from a Certified Doctor',
        subtitle: 'For developers, support engineers and tech staff across South East Asia',
        description:
          'DrCertificate offers a sick leave certificate for IT employees, developers, support engineers and other tech staff in South East Asia. A certified doctor with an MBBS, MD or MS degree reviews each request after a chat consultation and decides whether to issue it.',
        priceNote:
          'The fee is 25 SGD in Singapore, 399 pesos in the Philippines and 30 MYR in Malaysia. Approved certificates usually arrive by email as a PDF in about 30 minutes.',
        certTag: 'General medical',
        certNumber: 'DRC-SAMPLE-0005',
        detailRows: [
          { label1: 'PATIENT NAME', val1: 'Sample Applicant', label2: 'CONSULTATION DATE', val2: 'DD MMM YYYY' },
          { label1: 'PURPOSE', val1: 'Proof of consultation', label2: 'REST ADVISED', val2: 'If applicable' },
        ],
        assessmentText:
          'This is to certify that the above-named applicant was assessed through a medical review on the date stated.',
      });
    } else {
      setCustomView({
        title: `${serviceName} from a Certified Doctor`,
        subtitle: 'Reviewed online by certified doctors (MBBS, MD or MS)',
        description: `Apply online for a verified ${serviceName.toLowerCase()}. Submit your medical questionnaire from your phone or laptop. A certified doctor reviews your symptoms individually.`,
        priceNote:
          'Dynamic local pricing applies at checkout. Approved certificates arrive by email as a PDF in approximately 30 minutes.',
        certTag: serviceName.includes('fitness') ? 'Medical fitness' : serviceName.includes('fly') ? 'Unfit to fly' : 'Sick leave',
        certNumber: 'DRC-SAMPLE-0002',
        detailRows: [
          { label1: 'PATIENT NAME', val1: 'Sample Applicant', label2: 'AGE', val2: '28 years' },
          { label1: 'DATE OF ISSUE', val1: 'DD MMM YYYY', label2: 'REST ADVISED', val2: 'As decided by the doctor' },
        ],
        assessmentText:
          `This is to certify that the above-named applicant was assessed through a medical review for ${serviceName.toLowerCase()}.`,
      });
    }
  };

  // When clicking a country, update hero with that country
  const handleSelectCountry = (countryName: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCustomView({
      title: `Online Medical Certificates in ${countryName}`,
      subtitle: `Doctor-reviewed medical certificates for residents and travellers in ${countryName}`,
      description: `Doctor-reviewed medical certificates for residents and travellers in ${countryName}. Fill in a short online form from your phone or laptop. A certified doctor checks your details. When approved, your certificate is sent to your email.`,
      priceNote:
        'Official doctor-reviewed certificates accepted by employers, colleges, and airlines.',
      certTag: 'Sick leave',
      certNumber: 'DRC-SAMPLE-0001',
      detailRows: [
        { label1: 'PATIENT NAME', val1: 'Sample Applicant', label2: 'LOCATION', val2: countryName },
        { label1: 'DATE OF ISSUE', val1: 'DD MMM YYYY', label2: 'REST ADVISED', val2: 'As decided by the doctor' },
      ],
      assessmentText:
        'This is to certify that the above-named applicant was assessed through a medical review.',
    });
  };

  // When clicking a guide
  const handleSelectGuide = (guideName: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCustomView({
      title: `${guideName} — Online Medical Certificate`,
      subtitle: 'Complete clinical guidance and official doctor certification',
      description: `Learn how ${guideName.toLowerCase()} medical certificates are issued by registered doctors online, what documentation is required, and how fast you receive your PDF certificate.`,
      priceNote: 'Standard doctor review fee applies. Non-emergency cases only.',
      certTag: 'General medical',
      certNumber: 'DRC-SAMPLE-0003',
      detailRows: [
        { label1: 'PATIENT NAME', val1: 'Sample Applicant', label2: 'REASON', val2: guideName },
        { label1: 'DATE OF ISSUE', val1: 'DD MMM YYYY', label2: 'REST ADVISED', val2: 'As decided by the doctor' },
      ],
      assessmentText:
        `Applicant underwent clinical evaluation for ${guideName.toLowerCase()} and is issued this document accordingly.`,
    });
  };

  const handleResetHome = () => {
    setCustomView(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <BrandProvider brand={brand}>
      <div className="flex min-h-screen flex-col bg-white text-slate-900 font-sans selection:bg-purple-100 selection:text-purple-900">
        {brand.id === 'gmc' ? (
          /* ─── European GetMedicalCertificate Full Brand Page ─── */
          <GMCPage onApply={handleOpenApply} />
        ) : (
          /* ─── South East Asian DrCertificate Full Brand Page ─── */
          <>
            {/* Navigation with Glassmorphism and Exactly Aligned Dropdowns */}
            <Navbar
              onApply={handleOpenApply}
              onSelectService={handleSelectService}
              onSelectCountry={handleSelectCountry}
              onSelectGuide={handleSelectGuide}
              onHomeClick={handleResetHome}
            />

            {/* Main Content */}
            <main className="flex-1" id="main-content" role="main">
              {/* Hero with FIXED Certificate Modal & Custom Content */}
              <HeroSection
                customView={customView}
                onApply={handleOpenApply}
                onSelectService={handleSelectService}
                onResetView={handleResetHome}
              />

              {/* "What is DrCertificate", "Before you apply", 4 Services */}
              <ServicesGrid
                onApply={handleOpenApply}
                onSelectService={handleSelectService}
              />

              {/* "Three simple steps", "Before you start", "After you apply", Warning notice */}
              <HowItWorks onApply={handleOpenApply} />

              {/* "Who issues your cert", "What does it cost" table, "Why DrCertificate" 6 cards */}
              <DoctorProfiles onApply={handleOpenApply} />

              {/* "Where the service is available" 10 countries with SVG flags */}
              <CountriesGrid onSelectCountry={handleSelectCountry} />

              {/* Common questions FAQ accordion: Aligned cleanly to left edge */}
              <FAQSection />

              {/* Floating CTA Banner */}
              <CTABanner onApply={handleOpenApply} />
            </main>

            {/* Comprehensive Dark Navy Footer */}
            <Footer onSelectService={handleSelectService} />
          </>
        )}

        {/* Interactive Chat Assistant (Lyra on GMC, Clinical assistant on DrCertificate) */}
        <ChatAssistant onApply={handleOpenApply} />

        {/* Floating Brand Switcher Pill */}
        <BrandSwitcher />

        {/* Interactive Apply Form Modal */}
        <ApplyModal
          isOpen={applyModalOpen}
          onClose={() => setApplyModalOpen(false)}
          brandName={brand.name}
        />

        {/* Detail Modal */}
        <ServiceDetailModal
          isOpen={detailModalOpen}
          onClose={() => setDetailModalOpen(false)}
          serviceTitle={selectedService}
          onApply={() => {
            setDetailModalOpen(false);
            setApplyModalOpen(true);
          }}
        />
      </div>
    </BrandProvider>
  );
}
