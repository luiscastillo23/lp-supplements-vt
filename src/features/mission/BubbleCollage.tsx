import React from 'react';
import { BUBBLE_COLLAGE_ITEMS, MISSION_DATA } from '../../constants/siteData';

export const BubbleCollage: React.FC = () => {
  return (
    <div className="relative w-full pt-16 overflow-hidden select-none">
      {/* Giant Low-Contrast Background Watermark */}
      <div className="pointer-events-none w-full overflow-hidden">
        <p className="text-[9vw] font-medium text-white/[0.08] whitespace-nowrap leading-none tracking-tight">
          {MISSION_DATA.watermark}
        </p>
      </div>

      {/* Foreground Packed Cluster of 9 Circular & Semi-Circular Masked Images */}
      <div className="relative z-10 max-w-7xl mx-auto px-2 -mt-6 md:-mt-12 flex flex-wrap items-end justify-center gap-2 md:gap-3">
        {BUBBLE_COLLAGE_ITEMS.map((item) => (
          <div
            key={item.id}
            className={`overflow-hidden bg-neutral-800 shrink-0 shadow-lg border border-white/10 transition-transform duration-300 hover:-translate-y-1 ${
              item.shape === 'circle' ? 'rounded-full' : ''
            } ${item.className}`}
          >
            <img
              src={item.src}
              alt={item.alt}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
