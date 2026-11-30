import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './features/hero/HeroSection';
import { MissionSection } from './features/mission/MissionSection';
import { WhyAlveraSection } from './features/why-alvera/WhyAlveraSection';
import { OffersSection } from './features/offers/OffersSection';
import { ServicesSection } from './features/services/ServicesSection';
import { TestimonialsSection } from './features/testimonials/TestimonialsSection';
import { JournalSection } from './features/journal/JournalSection';
import { Footer } from './components/layout/Footer';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-brand-white text-brand-dark">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <MissionSection />
        <WhyAlveraSection />
        <OffersSection />
        <ServicesSection />
        <TestimonialsSection />
        <JournalSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
