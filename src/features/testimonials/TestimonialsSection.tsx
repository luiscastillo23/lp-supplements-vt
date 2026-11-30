import React, { useState } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../../constants/siteData';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const activeSlide = TESTIMONIALS_DATA[currentIndex];
  const nextSlide = TESTIMONIALS_DATA[(currentIndex + 1) % TESTIMONIALS_DATA.length];

  const handleToggle = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  return (
    <section className="bg-brand-white py-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Quotes & Controls */}
        <div className="lg:col-span-6 space-y-10">
          <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
            TESTIMONIALS
          </span>

          {/* Active Slide */}
          <div className="flex items-start justify-between gap-6">
            <div className="space-y-6">
              <blockquote className="text-2xl md:text-4xl font-medium text-brand-dark tracking-tight leading-snug">
                {activeSlide.quote}
              </blockquote>

              <div className="flex items-center gap-3.5 pt-2">
                <img
                  src={activeSlide.avatar}
                  alt={activeSlide.author}
                  className="w-11 h-11 rounded-full object-cover"
                />
                <div>
                  <div className="text-xs font-semibold text-brand-dark">
                    {activeSlide.author}
                  </div>
                  <div className="text-[10px] tracking-widest uppercase text-neutral-400">
                    {activeSlide.role}
                  </div>
                </div>
              </div>
            </div>

            {/* Up / Down Navigation Arrows */}
            <div className="flex flex-col gap-2.5 shrink-0">
              <button
                onClick={handleToggle}
                aria-label="Previous testimonial"
                className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:border-brand-dark hover:text-brand-dark transition-colors"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                onClick={handleToggle}
                aria-label="Next testimonial"
                className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-600 hover:border-brand-dark hover:text-brand-dark transition-colors"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Faded Next Slide Preview */}
          <div className="pt-6 border-t border-neutral-200">
            <p className="text-xl md:text-3xl font-medium text-brand-dark opacity-25 tracking-tight leading-snug select-none">
              {nextSlide.quote}
            </p>
          </div>
        </div>

        {/* Right Column: Open Metallic Green Capsule Spilling Granules */}
        <div className="lg:col-span-6">
          <div className="relative rounded-3xl overflow-hidden bg-brand-white p-4 flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1000&q=85"
              alt="Open metallic green capsule spilling herbal granules"
              className="w-full max-h-96 object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
