import React from 'react';
import { MISSION_DATA } from '../../constants/siteData';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { PillButton } from '../../components/ui/PillButton';
import { BubbleCollage } from './BubbleCollage';

interface MissionSectionProps {
  onOpenContact: () => void;
}

export const MissionSection: React.FC<MissionSectionProps> = ({ onOpenContact }) => {
  return (
    <section id="mission" className="bg-brand-dark text-brand-white pt-24 md:pt-28 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Mission Header */}
          <div className="lg:col-span-6">
            <SectionHeader
              kicker={MISSION_DATA.kicker}
              headline={MISSION_DATA.headline}
              theme="dark"
            />
          </div>

          {/* Right Column: Mission Copy & Unified Pill CTA */}
          <div className="lg:col-span-5 lg:col-start-8 space-y-7 lg:pt-6">
            <p className="text-[13px] md:text-[14px] text-white/75 leading-[1.68] font-normal">
              {MISSION_DATA.copy}
            </p>
            <PillButton
              label="Get in Touch"
              variant="dark-bg"
              onClick={onOpenContact}
            />
          </div>
        </div>
      </div>

      {/* Bottom Bubble Collage sitting flush against bottom white boundary */}
      <BubbleCollage />
    </section>
  );
};
