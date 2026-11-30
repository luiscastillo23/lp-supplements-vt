import React from 'react';
import { MISSION_DATA } from '../../constants/siteData';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { PillButton } from '../../components/ui/PillButton';
import { BubbleCollage } from './BubbleCollage';

export const MissionSection: React.FC = () => {
  return (
    <section id="mission" className="bg-brand-dark text-brand-white pt-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <SectionHeader
              kicker={MISSION_DATA.kicker}
              headline={MISSION_DATA.headline}
              theme="dark"
            />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 lg:col-start-8 space-y-8 pt-2 lg:pt-7">
            <p className="text-xs md:text-sm text-white/75 leading-relaxed">
              {MISSION_DATA.copy}
            </p>
            <PillButton label="Get in Touch" variant="dark-bg" />
          </div>
        </div>
      </div>

      {/* Bottom Bubble Collage sitting flush at bottom edge */}
      <BubbleCollage />
    </section>
  );
};
