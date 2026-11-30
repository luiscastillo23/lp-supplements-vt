import React, { useState } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { ASSETS, TESTIMONIALS_DATA } from '../../constants/siteData';
import { getNextIndex, getPrevIndex } from '../../utils/siteLogic';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const activeSlide = TESTIMONIALS_DATA[currentIndex];
  const nextSlide = TESTIMONIALS_DATA[getNextIndex(currentIndex, TESTIMONIALS_DATA.length)];

  const handlePrev = () => {
    setCurrentIndex((prev) => getPrevIndex(prev, TESTIMONIALS_DATA.length));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => getNextIndex(prev, TESTIMONIALS_DATA.length));
  };

  return (
    <section id="testimonials" className="bg-brand-white py-20 md:py-24 px-6 md:px-12 overflow-hidden">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        {/* Left Column: Active Quote, Author & Faded Preview */}
        <div className="lg:col-span-5 space-y-8">
          <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-400">
            TESTIMONIALS
          </span>

          <div className="space-y-6">
            <blockquote className="text-[24px] sm:text-[28px] md:text-[31px] font-medium text-brand-dark tracking-[-0.025em] leading-[1.2]">
              {activeSlide.quote}
            </blockquote>

            <div className="flex items-center gap-3.5 pt-1">
              <img
                src={activeSlide.avatar}
                alt={activeSlide.author}
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-full object-cover"
              />
              <div>
                <div className="text-xs font-semibold text-brand-dark">
                  {activeSlide.author}
                </div>
                <div className="text-[9.5px] tracking-[0.14em] uppercase text-neutral-400 mt-0.5">
                  {activeSlide.role}
                </div>
              </div>
            </div>
          </div>

          {/* Faded Next Slide Preview (Clean Whitespace, No Horizontal Divider Line) */}
          <div className="pt-4">
            <p className="text-[22px] sm:text-[26px] md:text-[28px] font-normal text-neutral-300 tracking-[-0.02em] leading-[1.22] select-none">
              {nextSlide.quote}
            </p>
          </div>
        </div>

        {/* Center Column: Up / Down Circular Controls */}
        <div className="lg:col-span-1 flex lg:flex-col items-center justify-start lg:justify-center gap-2.5 lg:-mt-24">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="w-9 h-9 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-500 hover:border-brand-dark hover:text-brand-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark"
          >
            <ArrowUp className="w-3.5 h-3.5 stroke-[1.75]" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="w-9 h-9 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-500 hover:border-brand-dark hover:text-brand-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark"
          >
            <ArrowDown className="w-3.5 h-3.5 stroke-[1.75]" />
          </button>
        </div>

        {/* Right Column: Seamless Open Metallic Green Capsule Spilling Granules */}
        <div className="lg:col-span-6 flex items-center justify-center lg:justify-end">
          <img
            src={ASSETS.testimonialCapsule}
            alt="Open metallic olive-green capsule spilling botanical micro-granules"
            referrerPolicy="no-referrer"
            className="w-full max-w-[490px] h-auto object-contain block"
          />
        </div>
      </div>
    </section>
  );
};
