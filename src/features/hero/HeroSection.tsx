import React from 'react';
import { Play } from 'lucide-react';
import { HERO_DATA } from '../../constants/siteData';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] w-full bg-hero-sage overflow-hidden flex flex-col justify-between pt-32 pb-14 px-6 md:px-16"
    >
      {/* Mossy Branch & Matte Black Supplement Jar Visual Backdrop */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
        {/* Diagonal Moss Branch Image */}
        <img
          src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=2000&q=85"
          alt="Moss covered botanical branch"
          className="absolute w-[135%] max-w-none h-[85%] object-cover object-center opacity-85 mix-blend-multiply rotate-[-8deg] scale-105"
        />

        {/* Matte Black Supplement Bottle Centerpiece */}
        <div className="relative z-10 translate-x-4 md:translate-x-10 -translate-y-2 flex flex-col items-center">
          {/* Jar Cap */}
          <div className="w-36 md:w-52 h-11 md:h-14 rounded-t-xl bg-gradient-to-r from-[#181B18] via-[#2F352F] to-[#121412] shadow-xl border-b border-black/60 flex justify-between px-2 py-1">
            {Array.from({ length: 18 }).map((_, i) => (
              <span key={i} className="w-0.5 h-full bg-white/5 rounded-full" />
            ))}
          </div>
          {/* Jar Neck */}
          <div className="w-32 md:w-48 h-3 bg-[#121412]" />
          {/* Jar Body */}
          <div className="w-44 md:w-64 h-56 md:h-72 rounded-3xl bg-gradient-to-br from-[#2B302B] via-[#181B18] to-[#0D0F0D] shadow-[0_35px_60px_-15px_rgba(0,0,0,0.7)] border border-white/10 relative overflow-hidden">
            <div className="absolute inset-y-0 left-6 w-10 bg-gradient-to-r from-white/10 to-transparent blur-sm" />
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-20 max-w-6xl mx-auto w-full my-auto pt-12">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90 mb-4">
          {HERO_DATA.kicker}
        </span>
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[82px] font-medium text-brand-white tracking-tight leading-[1.03] whitespace-pre-line max-w-3xl drop-shadow-sm">
          {HERO_DATA.headline}
        </h1>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 max-w-6xl mx-auto w-full pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        {/* Left Watch Story Button */}
        <button className="group inline-flex items-center gap-3.5 text-white text-xs font-medium">
          <span className="w-11 h-11 rounded-full bg-brand-lime text-brand-dark flex items-center justify-center shadow-md transition-transform group-hover:scale-110">
            <Play className="w-4 h-4 fill-current ml-0.5" />
          </span>
          <span className="tracking-wide text-white/90 group-hover:text-white">
            {HERO_DATA.videoLabel}
          </span>
        </button>

        {/* Center/Right Description */}
        <p className="text-xs md:text-sm text-white/90 max-w-md leading-relaxed font-normal">
          {HERO_DATA.description}
        </p>
      </div>
    </section>
  );
};
