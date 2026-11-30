import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { SERVICES_DATA } from '../../constants/siteData';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { InteractiveModal } from '../../components/ui/InteractiveModal';
import { ServiceItem } from '../../types';

interface ServicesSectionProps {
  onOpenContact: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenContact }) => {
  const [activeIndex, setActiveIndex] = useState<number>(2); // Default (03) Lab Testing active matching video
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="bg-brand-dark text-brand-white py-20 md:py-28 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        {/* Header Indented to Align Vertically with Giant Service Titles */}
        <div className="md:pl-[17%] mb-12 md:mb-14">
          <SectionHeader
            kicker={SERVICES_DATA.kicker}
            headline={SERVICES_DATA.headline}
            theme="dark"
            size="compact"
          />
        </div>

        {/* Interactive Baseline-Kissing Service List */}
        <div className="border-t border-white/10">
          {SERVICES_DATA.items.map((service, index) => {
            const isActive = activeIndex === index;
            return (
              <div
                key={service.number}
                onMouseEnter={() => setActiveIndex(index)}
                className="group relative border-b border-white/10 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveIndex(index);
                    setSelectedService(service);
                  }}
                  aria-label={`${service.title} — Read more`}
                  className="w-full text-left flex items-start pt-5 md:pt-7 pb-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-lime"
                >
                  {/* Left Index Column */}
                  <span
                    className={`w-[17%] min-w-[52px] text-[10px] font-medium tabular-nums pt-1 transition-colors ${
                      isActive ? 'text-brand-lime' : 'text-brand-lime/70'
                    }`}
                  >
                    {service.number}
                  </span>

                  {/* Giant Tight Editorial Service Title */}
                  <div className="flex-1 flex items-end justify-between pr-2 md:pr-8 overflow-visible">
                    <h3
                      className={`text-4xl sm:text-5xl md:text-6xl lg:text-[76px] font-normal tracking-[-0.03em] leading-[0.88] transition-colors duration-200 ${
                        isActive
                          ? 'text-brand-lime pb-5 md:pb-6'
                          : 'text-brand-white group-hover:text-brand-lime pb-1'
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>
                </button>

                {/* Floating Circular Lime Read More Badge on Active Row */}
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  tabIndex={isActive ? 0 : -1}
                  aria-label={`Read more about ${service.title}`}
                  className={`absolute right-4 sm:right-12 md:right-[16%] -bottom-6 md:-bottom-8 z-20 w-20 h-20 md:w-24 md:h-24 rounded-full bg-brand-lime text-brand-dark text-[11px] font-medium flex items-center justify-center text-center shadow-xl transition-all duration-200 hover:scale-105 ${
                    isActive
                      ? 'opacity-100 scale-100 pointer-events-auto'
                      : 'opacity-0 scale-75 pointer-events-none'
                  }`}
                >
                  Read More
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      <InteractiveModal
        isOpen={Boolean(selectedService)}
        onClose={() => setSelectedService(null)}
        kicker={selectedService ? `SERVICE ${selectedService.number}` : undefined}
        title={selectedService ? selectedService.title : ''}
      >
        {selectedService && (
          <div className="space-y-5">
            <p className="text-sm text-white/80 leading-relaxed">{selectedService.description}</p>
            <div className="space-y-2.5">
              <span className="block text-[10px] uppercase tracking-[0.18em] text-white/50">
                Key Deliverables
              </span>
              <ul className="space-y-2.5">
                {selectedService.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs text-white/85">
                    <span className="w-5 h-5 rounded-full bg-brand-lime/15 text-brand-lime flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-3 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setSelectedService(null);
                  onOpenContact();
                }}
                className="bg-brand-lime text-brand-dark text-xs font-medium px-5 py-2.5 rounded-full hover:brightness-95 transition-all"
              >
                Discuss This Service
              </button>
            </div>
          </div>
        )}
      </InteractiveModal>
    </section>
  );
};
