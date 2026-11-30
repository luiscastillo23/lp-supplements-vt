import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { JOURNAL_DATA } from '../../constants/siteData';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { PillButton } from '../../components/ui/PillButton';
import { InteractiveModal } from '../../components/ui/InteractiveModal';
import { JournalPostItem } from '../../types';

export const JournalSection: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<JournalPostItem | null>(null);

  return (
    <section id="journal" className="bg-brand-gray py-24 md:py-28 px-6 md:px-12">
      <div className="max-w-5xl mx-auto space-y-11 md:space-y-12">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <SectionHeader
            kicker={JOURNAL_DATA.kicker}
            headline={JOURNAL_DATA.headline}
            theme="light"
          />
          <PillButton
            label="Read More"
            variant="light-bg"
            onClick={() => setSelectedPost(JOURNAL_DATA.posts[0])}
          />
        </div>

        {/* 3-Column Journal Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
          {JOURNAL_DATA.posts.map((post) => (
            <article key={post.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => setSelectedPost(post)}
                className="text-left space-y-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark rounded-2xl"
              >
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-neutral-200">
                  <img
                    src={post.image}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 bg-brand-lime text-brand-dark text-[10.5px] font-medium px-3 py-1 rounded-md shadow-sm">
                    {post.category}
                  </span>
                </div>

                <div className="space-y-2 pt-1">
                  <span className="block text-[9.5px] font-medium uppercase tracking-[0.14em] text-neutral-400">
                    {post.date}
                  </span>
                  <h3 className="text-[17px] md:text-[18px] font-medium text-brand-dark leading-[1.3] tracking-[-0.015em] group-hover:text-neutral-700 transition-colors">
                    {post.title}
                  </h3>
                  <div className="pt-1.5">
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] font-normal text-neutral-500 group-hover:text-brand-dark transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 stroke-[1.75] transition-transform duration-200 group-hover:translate-x-1" />
                      Read More
                    </span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Journal Article Reader Modal */}
      <InteractiveModal
        isOpen={Boolean(selectedPost)}
        onClose={() => setSelectedPost(null)}
        kicker={
          selectedPost
            ? `${selectedPost.category.toUpperCase()} · ${selectedPost.date} · ${selectedPost.readTime}`
            : undefined
        }
        title={selectedPost ? selectedPost.title : ''}
      >
        {selectedPost && (
          <div className="space-y-5">
            <div className="rounded-xl overflow-hidden aspect-[16/9] bg-neutral-900">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-3.5 text-sm text-white/80 leading-relaxed">
              {selectedPost.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        )}
      </InteractiveModal>
    </section>
  );
};
