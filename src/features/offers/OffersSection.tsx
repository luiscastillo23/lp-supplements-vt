import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { OFFERS_DATA } from '../../constants/siteData';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { InteractiveModal } from '../../components/ui/InteractiveModal';
import { MossDivider } from './MossDivider';
import { OfferCardItem } from '../../types';

interface OffersSectionProps {
  onOpenContact: () => void;
}

export const OffersSection: React.FC<OffersSectionProps> = ({ onOpenContact }) => {
  const [selectedOffer, setSelectedOffer] = useState<OfferCardItem | null>(null);

  return (
    <section id="offers" className="bg-brand-gray pt-24 md:pt-28 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <SectionHeader
          kicker={OFFERS_DATA.kicker}
          headline={OFFERS_DATA.headline}
          theme="light"
          className="mb-12 md:mb-14"
        />

        {/* 3-Card Offer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {OFFERS_DATA.cards.map((card) => {
            const isDark = card.theme === 'dark';
            return (
              <button
                key={card.number}
                type="button"
                onClick={() => setSelectedOffer(card)}
                className={`group text-left relative rounded-xl overflow-hidden pt-7 px-7 flex flex-col justify-between min-h-[340px] md:min-h-[370px] transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark ${
                  isDark
                    ? 'bg-brand-dark text-brand-white'
                    : 'bg-brand-card-light text-brand-dark border border-neutral-400/70'
                }`}
              >
                {/* Top Card Copy */}
                <div className="relative z-10">
                  <span
                    className={`block text-[10px] font-medium mb-3 tabular-nums ${
                      isDark ? 'text-brand-lime/90' : 'text-neutral-500'
                    }`}
                  >
                    {card.number}
                  </span>
                  <h3 className="text-[20px] md:text-[22px] font-medium leading-[1.2] tracking-[-0.02em] whitespace-pre-line mb-4">
                    {card.title}
                  </h3>
                  <ArrowRight
                    className={`w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1 ${
                      isDark ? 'text-white/80' : 'text-brand-dark'
                    }`}
                  />
                </div>

                {/* Bottom-Right Photorealistic Supplement Bottle */}
                <div className="relative -mx-7 mt-4 flex justify-end items-end overflow-hidden">
                  <img
                    src={card.image}
                    alt={`${card.title.replace('\n', ' ')} supplement bottle`}
                    referrerPolicy="no-referrer"
                    className="w-[78%] max-w-[240px] h-auto object-contain object-bottom block transition-transform duration-300 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer Note */}
        <p className="text-center text-[11.5px] text-neutral-600 mt-10">
          {OFFERS_DATA.footerNote}
          <a
            href="#services"
            className="font-medium text-neutral-700 underline underline-offset-4 hover:text-brand-dark transition-colors"
          >
            {OFFERS_DATA.footerLinkText}
          </a>
        </p>
      </div>

      {/* Sculpted Mossy Branch Cutout Sitting Flush Against Services */}
      <MossDivider />

      {/* Offer Details Modal */}
      <InteractiveModal
        isOpen={Boolean(selectedOffer)}
        onClose={() => setSelectedOffer(null)}
        kicker={selectedOffer ? `OFFER ${selectedOffer.number}` : undefined}
        title={selectedOffer ? selectedOffer.title.replace('\n', ' ') : ''}
      >
        {selectedOffer && (
          <div className="space-y-5">
            <p className="text-sm text-white/80 leading-relaxed">{selectedOffer.summary}</p>
            <ul className="space-y-2.5">
              {selectedOffer.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs text-white/85">
                  <span className="w-5 h-5 rounded-full bg-brand-lime/15 text-brand-lime flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setSelectedOffer(null);
                  onOpenContact();
                }}
                className="bg-brand-lime text-brand-dark text-xs font-medium px-5 py-2.5 rounded-full hover:brightness-95 transition-all"
              >
                Request Specification Sheet
              </button>
            </div>
          </div>
        )}
      </InteractiveModal>
    </section>
  );
};
