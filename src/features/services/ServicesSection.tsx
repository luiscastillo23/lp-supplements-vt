import React, { useState } from 'react';
import { SERVICES_DATA } from '../../constants/siteData';
import { SectionHeader } from '../../components/ui/SectionHeader';

export const ServicesSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(2); // Default (03) Lab Testing active

  return (
    <section id="services" className="bg-brand-dark text-brand-white py-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          kicker={SERVICES_DATA.kicker}
          headline={SERVICES_DATA.headline}
          theme="dark"
          className="mb-16"
        />

        {/* Interactive Service List */}
        <div className="border-t border-white/10">
          {SERVICES_DATA.items.map((service, index) => {
            const isActive = activeIndex === index;
            return (
              <div
                key={service.number}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                className="group relative border-b border-white/10 py-7 md:py-9 flex items-center justify-between cursor-pointer transition-colors"
              >
                <div className="flex items-start md:items-baseline gap-8 md:gap-28">
                  <span className="text-xs font-mono text-white/50">{service.number}</span>
                  <h3
                    className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight transition-colors duration-200 ${
                      isActive ? 'text-brand-lime' : 'text-brand-white group-hover:text-brand-lime'
                    }`}
                  >
                    {service.title}
                  </h3>
                </div>

                {/* Floating Circular Lime Badge on Active Row */}
                <div
                  className={`transition-all duration-300 ${
                    isActive
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-75 pointer-events-none'
                  }`}
                >
                  <span className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-brand-lime text-brand-dark text-[11px] font-semibold flex items-center justify-center text-center shadow-lg hover:scale-105 transition-transform">
                    Read More
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
