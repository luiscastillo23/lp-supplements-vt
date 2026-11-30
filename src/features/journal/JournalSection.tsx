import React from 'react';
import { ArrowRight } from 'lucide-react';
import { JOURNAL_DATA } from '../../constants/siteData';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { PillButton } from '../../components/ui/PillButton';

export const JournalSection: React.FC = () => {
  return (
    <section id="journal" className="bg-brand-gray py-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <SectionHeader
            kicker={JOURNAL_DATA.kicker}
            headline={JOURNAL_DATA.headline}
            theme="light"
          />
          <PillButton label="Read More" variant="light-bg" />
        </div>

        {/* 3-Column Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {JOURNAL_DATA.posts.map((post) => (
            <article key={post.id} className="group cursor-pointer space-y-4">
              <div className="relative rounded-2xl overflow-hidden h-60 bg-neutral-200">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute top-3.5 left-3.5 bg-brand-lime text-brand-dark text-[11px] font-semibold px-3.5 py-1 rounded-full shadow-sm">
                  {post.category}
                </span>
              </div>

              <div className="space-y-2 pt-1">
                <span className="block text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
                  {post.date}
                </span>
                <h3 className="text-lg font-medium text-brand-dark group-hover:text-neutral-700 transition-colors">
                  {post.title}
                </h3>
                <div className="pt-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 group-hover:text-brand-dark">
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    Read More
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
