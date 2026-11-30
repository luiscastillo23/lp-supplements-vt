import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { ASSETS, HERO_DATA } from '../../constants/siteData';
import { InteractiveModal } from '../../components/ui/InteractiveModal';

export const HeroSection: React.FC = () => {
  const [storyOpen, setStoryOpen] = useState(false);

  return (
    <section
      id="home"
      className="relative w-full min-h-[560px] md:min-h-[630px] lg:min-h-[680px] bg-brand-sage overflow-hidden flex items-center"
    >
      {/* Full-Bleed Studio Mossy Branch & Frosted Olive Bottle Backdrop */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <img
          src={ASSETS.heroBackdrop}
          alt="Frosted dark olive glass supplement jar resting on a moss-covered botanical branch"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-[1.03]"
        />
        {/* Subtle left-side editorial legibility scrim preserving the clean studio gray */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      {/* Foreground Typography & Controls */}
      <div className="relative z-10 max-w-5xl mx-auto w-full px-6 md:px-12 pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="max-w-2xl">
          <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-white/90 mb-4 drop-shadow-sm">
            {HERO_DATA.kicker}
          </span>

          <h1 className="text-5xl sm:text-6xl md:text-[74px] lg:text-[84px] font-medium text-brand-white tracking-[-0.03em] leading-[1.01] whitespace-pre-line drop-shadow-[0_2px_18px_rgba(0,0,0,0.22)]">
            {HERO_DATA.headline}
          </h1>

          {/* Bottom Inline Row: Watch Our Story + Vertical Divider + Subtitle */}
          <div className="mt-10 md:mt-14 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">
            <button
              type="button"
              onClick={() => setStoryOpen(true)}
              className="group inline-flex items-center gap-3.5 text-white text-xs font-medium whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime rounded-full pr-2"
            >
              <span className="w-11 h-11 rounded-full bg-brand-lime text-brand-dark flex items-center justify-center shadow-md transition-transform duration-200 group-hover:scale-105">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </span>
              <span className="text-[12px] font-normal text-white/95 group-hover:text-brand-lime transition-colors drop-shadow-sm">
                {HERO_DATA.videoLabel}
              </span>
            </button>

            <p className="sm:border-l sm:border-white/30 sm:pl-7 text-[12px] md:text-[13px] text-white/90 max-w-[340px] leading-[1.55] font-normal drop-shadow-[0_1px_8px_rgba(0,0,0,0.3)]">
              {HERO_DATA.description}
            </p>
          </div>
        </div>
      </div>

      {/* Watch Our Story Modal */}
      <InteractiveModal
        isOpen={storyOpen}
        onClose={() => setStoryOpen(false)}
        kicker="ALVÉRA FORMULATION FILM"
        title="From Wild Botanicals to Clinical Precision"
      >
        <div className="space-y-4">
          <div className="relative rounded-xl overflow-hidden bg-black aspect-video border border-white/10">
            <img
              src={ASSETS.heroBackdrop}
              alt="Alvéra botanical extraction and frosted glass vessel"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex flex-col justify-end p-5">
              <span className="text-[11px] uppercase tracking-[0.18em] text-brand-lime">
                02:14 · Botanical Traceability Overview
              </span>
              <p className="text-sm text-white/90 mt-1">
                Every Alvéra capsule is standardized for active compound density, verified by ISO-17025 independent laboratories, and sealed in UV-filtering glass.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center pt-1">
            <div className="rounded-xl bg-white/5 border border-white/10 p-3">
              <div className="text-lg font-medium text-brand-lime tabular-nums">100%</div>
              <div className="text-[11px] text-white/65 mt-0.5">Batch Traceable</div>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-3">
              <div className="text-lg font-medium text-brand-lime tabular-nums">ISO-17025</div>
              <div className="text-[11px] text-white/65 mt-0.5">Lab Accredited</div>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-3">
              <div className="text-lg font-medium text-brand-lime tabular-nums">0%</div>
              <div className="text-[11px] text-white/65 mt-0.5">Synthetic Fillers</div>
            </div>
          </div>
        </div>
      </InteractiveModal>
    </section>
  );
};
