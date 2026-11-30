import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { ASSETS, WHY_ALVERA_DATA } from '../../constants/siteData';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { PillButton } from '../../components/ui/PillButton';
import { FeatureItem } from '../../types';

interface WhyAlveraSectionProps {
  onOpenContact: () => void;
}

const renderFeatureIcon = (type: FeatureItem['iconType']) => {
  if (type === 'clean') {
    return (
      <svg
        viewBox="0 0 36 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-9 h-9 text-neutral-700 mb-5"
        aria-hidden="true"
      >
        <polygon points="18,9 24,12.5 24,19.5 18,23 12,19.5 12,12.5" />
        <circle cx="18" cy="5.5" r="2" />
        <circle cx="27.5" cy="11" r="2" />
        <circle cx="27.5" cy="21" r="2" />
        <circle cx="18" cy="26.5" r="2" />
        <circle cx="8.5" cy="21" r="2" />
        <circle cx="8.5" cy="11" r="2" />
        <line x1="18" y1="7.5" x2="18" y2="9" />
        <line x1="25.8" y1="12" x2="24" y2="12.5" />
        <line x1="25.8" y1="20" x2="24" y2="19.5" />
        <line x1="18" y1="24.5" x2="18" y2="23" />
        <line x1="10.2" y1="20" x2="12" y2="19.5" />
        <line x1="10.2" y1="12" x2="12" y2="12.5" />
      </svg>
    );
  }

  if (type === 'human') {
    return (
      <svg
        viewBox="0 0 36 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-9 h-9 text-neutral-700 mb-5"
        aria-hidden="true"
      >
        <rect x="8" y="6" width="10" height="3.5" rx="1" />
        <path d="M9.5 9.5v2.5c-2 .8-3 2.5-3 4.8v10.2a2.5 2.5 0 0 0 2.5 2.5h8a2.5 2.5 0 0 0 2.5-2.5v-3.5" />
        <path d="M16.5 9.5v2.5c1.6.7 2.5 2 2.8 3.6" />
        <rect x="9.5" y="16" width="7" height="7" rx="1" />
        <rect
          x="21.5"
          y="19"
          width="9"
          height="5"
          rx="2.5"
          transform="rotate(-35 26 21.5)"
        />
        <line x1="24.5" y1="19.5" x2="27.5" y2="23.5" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-9 h-9 text-neutral-700 mb-5"
      aria-hidden="true"
    >
      <path d="M15.5 20.5 11 25a4 4 0 0 1-5.6-5.6l4.5-4.5 5.6 5.6Z" />
      <path d="M20.5 15.5 25 11a4 4 0 0 1 5.6 5.6l-4.5 4.5-5.6-5.6Z" />
      <circle cx="18" cy="11" r="1.2" />
      <circle cx="24" cy="24.5" r="1.4" />
      <circle cx="19.5" cy="25.5" r="1" />
      <circle cx="12" cy="10.5" r="1" />
    </svg>
  );
};

export const WhyAlveraSection: React.FC<WhyAlveraSectionProps> = ({ onOpenContact }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="why-alvera" className="bg-brand-white py-24 md:py-28 px-6 md:px-12">
      <div className="max-w-5xl mx-auto space-y-16 md:space-y-20">
        {/* Top 2-Column Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-8">
            <SectionHeader
              kicker={WHY_ALVERA_DATA.kicker}
              headline={WHY_ALVERA_DATA.headline}
              theme="light"
            />
            <PillButton
              label="Get in Touch"
              variant="light-bg"
              onClick={onOpenContact}
            />
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden bg-[#E6E5E2] aspect-[16/10] shadow-sm">
              <img
                src={ASSETS.whyAlveraCapsules}
                alt="Floating metallic olive-green and clear micro-granule botanical capsules"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Bottom 3-Column Feature Grid (Clean Whitespace, No Vertical Dividers) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {WHY_ALVERA_DATA.features.map((feature) => {
            const isExpanded = expandedId === feature.id;
            return (
              <div
                key={feature.id}
                className="group flex flex-col justify-between space-y-6"
              >
                <div>
                  {renderFeatureIcon(feature.iconType)}
                  <h3 className="text-[19px] font-medium text-brand-dark tracking-[-0.015em] mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-[12.5px] text-neutral-500 leading-[1.65]">
                    {feature.description}
                  </p>
                  {isExpanded && (
                    <p className="mt-3 pt-3 border-t border-neutral-200 text-[12px] text-brand-dark font-medium leading-relaxed">
                      {feature.proofNote}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : feature.id)}
                    aria-expanded={isExpanded}
                    aria-label={`${isExpanded ? 'Collapse' : 'Expand'} details for ${feature.title}`}
                    className={`rounded-full inline-flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-2 ${
                      isExpanded
                        ? 'w-11 h-11 bg-brand-dark text-brand-lime'
                        : 'w-8 h-8 bg-brand-dark text-white group-hover:w-11 group-hover:h-11 hover:scale-105'
                    }`}
                  >
                    {isExpanded ? (
                      <Minus className="w-3.5 h-3.5 stroke-[2]" />
                    ) : (
                      <Plus className="w-3.5 h-3.5 stroke-[2]" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
