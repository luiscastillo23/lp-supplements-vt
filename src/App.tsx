import { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './features/hero/HeroSection';
import { MissionSection } from './features/mission/MissionSection';
import { WhyAlveraSection } from './features/why-alvera/WhyAlveraSection';
import { OffersSection } from './features/offers/OffersSection';
import { ServicesSection } from './features/services/ServicesSection';
import { TestimonialsSection } from './features/testimonials/TestimonialsSection';
import { JournalSection } from './features/journal/JournalSection';
import { Footer } from './components/layout/Footer';
import { ContactModal } from './components/modals/ContactModal';
import { SearchModal } from './components/modals/SearchModal';

export function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-brand-white text-brand-dark">
      <Navbar
        onOpenContact={() => setContactOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-grow">
        <HeroSection />
        <MissionSection onOpenContact={() => setContactOpen(true)} />
        <WhyAlveraSection onOpenContact={() => setContactOpen(true)} />
        <OffersSection onOpenContact={() => setContactOpen(true)} />
        <ServicesSection onOpenContact={() => setContactOpen(true)} />
        <TestimonialsSection />
        <JournalSection />
      </main>

      <Footer />

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

export default App;
