import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { EmblemSection } from './components/EmblemSection';
import { InterventionZoneSection } from './components/InterventionZoneSection';
import { ReviewsAndGallerySection } from './components/ReviewsAndGallerySection';
import { ContactSection } from './components/ContactSection';
import { FloatingMobileBar } from './components/FloatingMobileBar';
import { FloatingCallButton } from './components/FloatingCallButton';
import { DevisModal } from './components/DevisModal';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { Footer } from './components/Footer';
import { ServiceItem } from './types';

export default function App() {
  const [isDevisModalOpen, setIsDevisModalOpen] = useState(false);
  const [selectedServiceForDevis, setSelectedServiceForDevis] = useState<string | undefined>(undefined);
  const [activeServiceDetail, setActiveServiceDetail] = useState<ServiceItem | null>(null);

  const handleOpenDevisModal = (serviceTitle?: string) => {
    setSelectedServiceForDevis(serviceTitle);
    setIsDevisModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B] font-sans selection:bg-[#F59E0B] selection:text-[#1E293B]">
      
      {/* Sticky Header & Top Bar */}
      <Header onOpenDevisModal={handleOpenDevisModal} />

      {/* Main Content Sections */}
      <main>
        {/* Section 1: ACCUEIL / HERO */}
        <HeroSection onOpenDevisModal={handleOpenDevisModal} />

        {/* Section 2: NOS SERVICES */}
        <ServicesSection
          onSelectService={(service) => setActiveServiceDetail(service)}
          onOpenDevisModal={handleOpenDevisModal}
        />

        {/* Section 3: NOTRE EMBLÈME & ENGAGEMENT */}
        <EmblemSection onOpenDevisModal={() => handleOpenDevisModal()} />

        {/* Section 4: ZONE D'INTERVENTION */}
        <InterventionZoneSection />

        {/* Section 5: AVIS CLIENTS & RÉALISATIONS */}
        <ReviewsAndGallerySection />

        {/* Section 6: CONTACT & DEMANDE DE DEVIS */}
        <ContactSection initialServiceType={selectedServiceForDevis} />
      </main>

      {/* Footer */}
      <Footer onOpenDevisModal={() => handleOpenDevisModal()} />

      {/* Floating Bottom Bar & Call Button for Mobile Ergonomics */}
      <FloatingMobileBar onOpenDevisModal={() => handleOpenDevisModal()} />
      <FloatingCallButton />

      {/* Modals */}
      <DevisModal
        isOpen={isDevisModalOpen}
        onClose={() => setIsDevisModalOpen(false)}
        preselectedService={selectedServiceForDevis}
      />

      <ServiceDetailModal
        service={activeServiceDetail}
        onClose={() => setActiveServiceDetail(null)}
        onOpenDevis={(title) => handleOpenDevisModal(title)}
      />

    </div>
  );
}
