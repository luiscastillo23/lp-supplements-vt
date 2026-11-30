import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { FOOTER_DATA } from '../../constants/siteData';
import { useScrollToTop } from '../../hooks/useScrollToTop';

export const Footer: React.FC = () => {
  const scrollToTop = useScrollToTop();

  return (
    <footer
      id="footer"
      className="relative bg-brand-dark text-brand-white pt-10 pb-12 px-6 md:px-12 overflow-hidden"
    >
      {/* Forest Backdrop Image */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=2000&q=85"
          alt="Moody moss-covered forest backdrop"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent" />
      </div>

      {/* Giant Centered Alvéra Overlay Text */}
      <div className="relative z-10 text-center select-none pointer-events-none -mb-6 md:-mb-12">
        <span className="text-[16vw] font-bold text-brand-white leading-none tracking-tight">
          Alvéra
        </span>
      </div>

      {/* Glassmorphic Container */}
      <div className="relative z-20 max-w-6xl mx-auto bg-brand-dark/85 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Column 1: Brand Contact & Socials */}
          <div className="md:col-span-5 space-y-6">
            <p className="text-xs md:text-sm text-white/80 max-w-xs leading-relaxed">
              {FOOTER_DATA.tagline}
            </p>

            <div className="space-y-1 pt-2">
              <a
                href={`mailto:${FOOTER_DATA.email}`}
                className="block text-xl md:text-2xl font-medium text-white hover:text-brand-lime transition-colors"
              >
                {FOOTER_DATA.email}
              </a>
              <a
                href={`tel:${FOOTER_DATA.phone.replace(/\s+/g, '')}`}
                className="block text-xl md:text-2xl font-medium text-white hover:text-brand-lime transition-colors"
              >
                {FOOTER_DATA.phone}
              </a>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {FOOTER_DATA.socials.map((social, idx) => (
                <a
                  key={social}
                  href="#footer"
                  className={`text-[11px] font-medium px-3.5 py-1.5 rounded-full transition-colors ${
                    idx === 0
                      ? 'bg-brand-lime text-brand-dark font-semibold'
                      : 'bg-white/10 text-white/80 hover:bg-white/20'
                  }`}
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Useful Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-semibold text-white">Useful Links</h4>
            <ul className="space-y-2.5 text-xs text-white/75">
              {FOOTER_DATA.usefulLinks.map((link) => (
                <li key={link}>
                  <a href="#home" className="hover:text-brand-lime transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Newsletter Subscribe */}
          <div className="md:col-span-4 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-white">Subscribe</h4>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="relative flex items-center border-b border-white/20 pb-2.5"
              >
                <input
                  type="email"
                  placeholder="Get news & updates"
                  className="w-full bg-transparent text-xs text-white placeholder:text-white/50 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="text-white/70 hover:text-brand-lime transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </button>
              </form>
              <p className="text-[11px] text-white/55 leading-relaxed">
                {FOOTER_DATA.subscribeText}
              </p>
            </div>

            <p className="text-[11px] text-white/50 pt-6">
              {FOOTER_DATA.copyright}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom-Right Floating Scroll-to-Top Action Button */}
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full bg-brand-lime text-brand-dark shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </footer>
  );
};
