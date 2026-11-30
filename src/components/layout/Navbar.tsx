import React, { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../constants/siteData';
import { PillButton } from '../ui/PillButton';

interface NavbarProps {
  onOpenContact: () => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact, onOpenSearch }) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <header ref={navRef} className="absolute top-4 left-0 right-0 z-50 px-4 md:px-7">
      <nav
        aria-label="Primary navigation"
        className="bg-brand-dark/95 backdrop-blur-md text-brand-white rounded-full pl-7 pr-2.5 py-2 max-w-[1320px] mx-auto flex items-center justify-between shadow-lg border border-white/[0.08]"
      >
        {/* Left: Brand Wordmark + Subtle Vertical Divider */}
        <div className="flex items-center">
          <a
            href="#home"
            className="text-lg font-medium tracking-[-0.02em] text-white whitespace-nowrap shrink-0 pr-7 md:border-r md:border-white/15"
          >
            Alvéra
          </a>
        </div>

        {/* Center: Navigation Links */}
        <ul className="hidden lg:flex items-center gap-7 text-[12px] font-normal text-white/85">
          {NAV_LINKS.map((item) => {
            const isOpen = openDropdown === item.label;
            return (
              <li key={item.label} className="relative">
                {item.hasDropdown && item.subItems ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1.5 hover:text-brand-lime transition-colors whitespace-nowrap shrink-0 py-1.5"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3 h-3 opacity-65 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-brand-lime' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="absolute left-0 top-full mt-3 w-44 rounded-xl bg-brand-dark border border-white/10 shadow-2xl py-2 z-50">
                        {item.subItems.map((sub) => (
                          <a
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-4 py-2 text-xs text-white/80 hover:text-brand-lime hover:bg-white/5 transition-colors"
                          >
                            {sub.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <a
                    href={item.href}
                    className="inline-flex items-center hover:text-brand-lime transition-colors whitespace-nowrap shrink-0 py-1.5"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        {/* Right: Search + Get in Touch CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search site"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-white/80 hover:text-brand-lime transition-colors"
          >
            <Search className="w-4 h-4 stroke-[1.75]" />
          </button>

          <PillButton
            label="Get in Touch"
            variant="simple-lime"
            onClick={onOpenContact}
            className="hidden sm:inline-flex"
          />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-9 h-9 rounded-full inline-flex items-center justify-center text-white/85 hover:text-brand-lime transition-colors"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 max-w-[1320px] mx-auto rounded-2xl bg-brand-dark/95 backdrop-blur-md border border-white/10 p-5 shadow-2xl">
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2.5 px-3 rounded-lg text-sm text-white/85 hover:text-brand-lime hover:bg-white/5 transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="pt-4 mt-3 border-t border-white/10">
            <PillButton
              label="Get in Touch"
              variant="simple-lime"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="w-full justify-center"
            />
          </div>
        </div>
      )}
    </header>
  );
};
