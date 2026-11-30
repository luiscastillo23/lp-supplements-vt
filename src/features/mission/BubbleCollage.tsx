import React from 'react';
import { BUBBLE_COLLAGE_ITEMS, MISSION_DATA } from '../../constants/siteData';

export const BubbleCollage: React.FC = () => {
  return (
    <div className="relative w-full pt-14 md:pt-20 overflow-hidden select-none">
      {/* Subtle Full-Width Typographic Strip Behind Top of Collage */}
      <div className="pointer-events-none w-full overflow-hidden -mb-6 sm:-mb-10 md:-mb-14">
        <p
          aria-hidden="true"
          className="text-[7.2vw] font-normal text-white/[0.09] whitespace-nowrap leading-[0.95] tracking-[-0.02em] -ml-2"
        >
          {MISSION_DATA.watermark}
        </p>
      </div>

      {/* Organic Scattered 9-Bubble Composition Matching Video Proportions */}
      <div className="relative z-10 w-full aspect-[844/214] min-h-[180px] max-w-[1600px] mx-auto">
        {BUBBLE_COLLAGE_ITEMS.map((item) => (
          <div
            key={item.id}
            style={{
              left: item.style.left,
              top: item.style.top,
              width: item.style.width,
              height: item.style.height,
            }}
            className={`absolute overflow-hidden bg-[#181818] transition-transform duration-300 hover:scale-[1.03] ${
              item.shape === 'circle' ? 'rounded-full' : 'rounded-t-full'
            }`}
          >
            <img
              src={item.src}
              alt={item.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
