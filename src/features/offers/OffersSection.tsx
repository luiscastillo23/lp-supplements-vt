import React from 'react';
import { ArrowRight } from 'lucide-react';
import { OFFERS_DATA } from '../../constants/siteData';
import { SectionHeader } from '../../components/ui/SectionHeader';

export const OffersSection: React.FC = () => {
  return (
    <section id="offers" className="bg-brand-gray pt-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <SectionHeader
          kicker={OFFERS_DATA.kicker}
          headline={OFFERS_DATA.headline}
          theme="light"
          className="mb-14"
        />

        {/* 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {OFFERS_DATA.cards.map((card) => {
            const isDark = card.theme === 'dark';
            return (
              <div
                key={card.number}
                className={`group rounded-2xl overflow-hidden pt-8 px-8 flex flex-col justify-between min-h-[400px] transition-transform duration-300 hover:-translate-y-1 ${
                  isDark
                    ? 'bg-brand-dark text-brand-white'
                    : 'bg-brand-card-light text-brand-dark'
                }`}
              >
                {/* Top Card Copy */}
                <div>
                  <span
                    className={`block text-[11px] font-medium mb-2 ${
                      isDark ? 'text-white/60' : 'text-neutral-500'
                    }`}
                  >
                    {card.number}
                  </span>
                  <h3 className="text-xl md:text-2xl font-medium leading-snug whitespace-pre-line mb-4">
                    {card.title}
                  </h3>
                  <ArrowRight
                    className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${
                      isDark ? 'text-white/80' : 'text-brand-dark'
                    }`}
                  />
                </div>

                {/* Bottom-Aligned Supplement Jar Render */}
                <div className="relative mt-6 flex justify-center items-end pt-4">
                  <div className="w-48 h-48 flex flex-col items-center justify-end">
                    {/* Bottle Cap */}
                    <div className="w-36 h-9 rounded-t-lg bg-gradient-to-r from-[#141613] via-[#2d312c] to-[#141613] shadow-md border-b border-black/40" />
                    {/* Bottle Neck */}
                    <div className="w-32 h-2 bg-neutral-800" />
                    {/* Bottle Body */}
                    <div
                      className={`w-44 h-36 rounded-t-2xl shadow-xl border border-white/15 relative overflow-hidden flex items-center justify-center ${
                        card.jarTone === 'green'
                          ? 'bg-gradient-to-b from-[#2f4722] via-[#1f3116] to-[#111b0c]'
                          : card.jarTone === 'black'
                          ? 'bg-gradient-to-b from-[#2c302c] via-[#171917] to-[#0b0c0b]'
                          : 'bg-gradient-to-b from-white/80 via-neutral-100/90 to-neutral-200/90'
                      }`}
                    >
                      <div className="absolute inset-y-0 left-4 w-6 bg-white/15 blur-sm" />
                      {card.jarTone === 'clear' && (
                        <div className="grid grid-cols-3 gap-1.5 p-4 opacity-90">
                          {Array.from({ length: 9 }).map((_, idx) => (
                            <span
                              key={idx}
                              className="w-8 h-3.5 rounded-full bg-white shadow-inner border border-neutral-200"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <p className="text-center text-xs text-neutral-600 mt-10">
          {OFFERS_DATA.footerNote}
          <a
            href="#services"
            className="font-semibold text-brand-dark underline underline-offset-4 hover:text-neutral-700"
          >
            {OFFERS_DATA.footerLinkText}
          </a>
        </p>
      </div>

      {/* Bottom Divider Visual: Mossy Branch Cutout */}
      <div className="max-w-5xl mx-auto px-4 mt-12">
        <div className="h-44 md:h-60 w-full rounded-t-3xl overflow-hidden relative">
          <img
            src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1600&q=85"
            alt="Mossy branch resting on bottom border"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
};
