import React from 'react';
import { Sprout, Microscope, Atom } from 'lucide-react';
import { WHY_ALVERA_DATA } from '../../constants/siteData';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { PillButton } from '../../components/ui/PillButton';
import { IconButton } from '../../components/ui/IconButton';
import { FeatureItem } from '../../types';

const renderFeatureIcon = (type: FeatureItem['iconType']) => {
  const iconClass = 'w-7 h-7 stroke-[1.5] text-brand-dark relative z-10';
  return (
    <div className="relative inline-flex items-center justify-center w-12 h-12 mb-4">
      <span className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-brand-lime" />
      {type === 'clean' && <Sprout className={iconClass} />}
      {type === 'human' && <Microscope className={iconClass} />}
      {type === 'research' && <Atom className={iconClass} />}
    </div>
  );
};

export const WhyAlveraSection: React.FC = () => {
  return (
    <section className="bg-brand-white py-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Top 2-Column Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-8">
            <SectionHeader
              kicker={WHY_ALVERA_DATA.kicker}
              headline={WHY_ALVERA_DATA.headline}
              theme="light"
            />
            <PillButton label="Get in Touch" variant="light-bg" />
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden bg-brand-gray h-72 md:h-80 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1200&q=85"
                alt="Clear herbal capsules macro"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Bottom 3-Column Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0">
          {WHY_ALVERA_DATA.features.map((feature, index) => (
            <div
              key={feature.id}
              className={`flex flex-col justify-between space-y-6 ${
                index < 2 ? 'md:border-r md:border-neutral-200 md:pr-10' : ''
              } ${index > 0 ? 'md:pl-10' : ''}`}
            >
              <div>
                {renderFeatureIcon(feature.iconType)}
                <h3 className="text-xl font-medium text-brand-dark mb-2.5">
                  {feature.title}
                </h3>
                <p className="text-xs md:text-sm text-neutral-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
              <div>
                <IconButton variant="dark" aria-label={`Learn more about ${feature.title}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
