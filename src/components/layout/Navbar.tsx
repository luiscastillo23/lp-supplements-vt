import React from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { NAV_LINKS } from '../../constants/siteData';
import { PillButton } from '../ui/PillButton';

export const Navbar: React.FC = () => {
  return (
    <header className="fixed top-5 left-0 right-0 z-50 px-4 md:px-8">
      <nav className="bg-brand-dark/95 backdrop-blur-md text-brand-white rounded-full px-6 py-3 max-w-6xl mx-auto flex items-center justify-between shadow-lg border border-white/10">
        {/* Brand Logo */}
        <a href="#home" className="text-xl font-bold tracking-tight text-white">
          Alvéra
        </a>

        {/* Center Navigation Links */}
        <ul className="hidden lg:flex items-center gap-7 text-xs font-medium text-white/85">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="inline-flex items-center gap-1 hover:text-brand-lime transition-colors"
              >
                <span>{item.label}</span>
                {item.hasDropdown && <ChevronDown className="w-3 h-3 opacity-70" />}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Search + CTA */}
        <div className="flex items-center gap-4">
          <button
            aria-label="Search"
            className="p-2 text-white/80 hover:text-brand-lime transition-colors"
          >
            <Search className="w-4 h-4" />
          </button>
          <PillButton label="Get in Touch" variant="simple-lime" />
        </div>
      </nav>
    </header>
  );
};
