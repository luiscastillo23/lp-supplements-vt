import React, { useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { InteractiveModal } from '../ui/InteractiveModal';
import { SEARCHABLE_ENTRIES } from '../../constants/siteData';
import { filterSearchEntries } from '../../utils/siteLogic';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const results = filterSearchEntries(SEARCHABLE_ENTRIES, query);

  const handleNavigate = (href: string) => {
    setQuery('');
    onClose();
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <InteractiveModal
      isOpen={isOpen}
      onClose={onClose}
      kicker="EXPLORE ALVÉRA"
      title="Search Formulas, Services & Journal"
    >
      <div className="space-y-4">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-white/45 absolute left-3.5 pointer-events-none" />
          <label htmlFor="site-search-input" className="sr-only">
            Search Alvéra
          </label>
          <input
            id="site-search-input"
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lab testing, dosing, daily essentials..."
            className="w-full rounded-xl bg-white/5 border border-white/15 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-brand-lime"
          />
        </div>

        <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
          {results.length === 0 ? (
            <p className="text-xs text-white/55 py-6 text-center">
              No matching entries for “{query}”. Try searching for “Lab”, “Formula”, or “Dosing”.
            </p>
          ) : (
            results.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => handleNavigate(entry.href)}
                className="w-full text-left rounded-xl p-3 hover:bg-white/[0.06] border border-transparent hover:border-white/10 transition-colors flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <span className="block text-[10px] uppercase tracking-[0.14em] text-brand-lime/90">
                    {entry.category}
                  </span>
                  <div className="text-sm font-medium text-white truncate mt-0.5">
                    {entry.title}
                  </div>
                  <p className="text-xs text-white/60 truncate mt-0.5">{entry.description}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-white/45 shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </InteractiveModal>
  );
};
