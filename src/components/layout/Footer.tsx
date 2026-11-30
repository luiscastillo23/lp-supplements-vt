import React, { useState } from 'react';
import { Mail, ArrowUp, Check } from 'lucide-react';
import { ASSETS, FOOTER_DATA } from '../../constants/siteData';
import { useScrollToTop } from '../../hooks/useScrollToTop';
import { validateEmail } from '../../utils/siteLogic';

export const Footer: React.FC = () => {
  const scrollToTop = useScrollToTop();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateEmail(email);
    if (!check.valid) {
      setError(check.error ?? 'Please enter a valid email.');
      setSubscribed(false);
      return;
    }
    setError(null);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      id="footer"
      className="relative bg-brand-dark text-brand-white pt-14 md:pt-20 pb-10 px-6 md:px-12 overflow-hidden"
    >
      {/* Full-Bleed Moody Mossy Driftwood Backdrop */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <img
          src={ASSETS.footerBackdrop}
          alt="Moody mossy driftwood botanical backdrop"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark via-transparent to-black/45" />
      </div>

      {/* Giant Centered Alvéra Wordmark Tucked Partially Behind Frosted Card */}
      <div className="relative z-10 text-center select-none pointer-events-none -mb-3 sm:-mb-5 md:-mb-7 lg:-mb-9">
        <span className="block text-[20vw] sm:text-[17vw] md:text-[14.5vw] lg:text-[172px] font-medium text-brand-white leading-[0.86] tracking-[-0.04em]">
          Alvéra
        </span>
      </div>

      {/* Frosted Glassmorphic Footer Container */}
      <div className="relative z-20 max-w-5xl mx-auto bg-[#1b1c1a]/55 backdrop-blur-xl rounded-2xl p-8 sm:p-10 md:p-12 border border-white/[0.12] shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Column 1: Brand Contact & Socials */}
          <div className="md:col-span-5 md:pr-8 md:border-r md:border-white/10 flex flex-col justify-between space-y-7">
            <div className="space-y-6">
              <p className="text-[12.5px] text-white/85 whitespace-pre-line leading-[1.6]">
                {FOOTER_DATA.tagline}
              </p>

              <div className="space-y-1">
                <a
                  href={`mailto:${FOOTER_DATA.email}`}
                  className="block text-xl md:text-[23px] font-normal text-brand-lime tracking-[-0.02em] hover:opacity-85 transition-opacity"
                >
                  {FOOTER_DATA.email}
                </a>
                <a
                  href={`tel:${FOOTER_DATA.phone.replace(/\s+/g, '')}`}
                  className="block text-xl md:text-[23px] font-normal text-brand-lime tracking-[-0.02em] hover:opacity-85 transition-opacity"
                >
                  {FOOTER_DATA.phone}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {FOOTER_DATA.socials.map((social, idx) => (
                <a
                  key={social}
                  href="#footer"
                  className={`text-[10.5px] font-medium px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    idx === 0
                      ? 'bg-brand-lime text-brand-dark'
                      : 'bg-white/[0.06] border border-white/15 text-white/80 hover:border-brand-lime hover:text-brand-lime'
                  }`}
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Right 7 Columns: Useful Links + Subscribe + Bottom Copyright */}
          <div className="md:col-span-7 md:pl-4 flex flex-col justify-between space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8">
              {/* Column 2: Useful Links */}
              <div className="sm:col-span-5 space-y-4">
                <h4 className="text-sm font-medium text-white">Useful Links</h4>
                <ul className="space-y-2.5 text-[11.5px]">
                  {FOOTER_DATA.usefulLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className={`transition-colors ${
                          link.highlighted
                            ? 'text-brand-lime hover:opacity-80'
                            : 'text-white/75 hover:text-brand-lime'
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: Newsletter Subscribe */}
              <div className="sm:col-span-7 space-y-4">
                <h4 className="text-sm font-medium text-white">Subscribe</h4>
                <form onSubmit={handleSubscribe} noValidate className="space-y-2">
                  <div className="relative flex items-center border-b border-white/20 pb-2.5 focus-within:border-brand-lime transition-colors">
                    <label htmlFor="footer-newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                        if (subscribed) setSubscribed(false);
                      }}
                      placeholder="Get news & updates"
                      className="w-full bg-transparent text-xs text-white placeholder:text-white/60 focus:outline-none pr-3"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to newsletter"
                      className="text-brand-lime hover:opacity-80 transition-opacity shrink-0"
                    >
                      <Mail className="w-4 h-4 fill-brand-lime text-brand-dark" />
                    </button>
                  </div>
                  {error && (
                    <p role="alert" className="text-[11px] text-amber-300">
                      {error}
                    </p>
                  )}
                  {subscribed && (
                    <p className="inline-flex items-center gap-1.5 text-[11px] text-brand-lime">
                      <Check className="w-3.5 h-3.5" />
                      You are subscribed to Alvéra research notes.
                    </p>
                  )}
                </form>

                <p className="text-[10.5px] text-white/60 leading-[1.6]">
                  {FOOTER_DATA.subscribeText}
                </p>
              </div>
            </div>

            <p className="text-[10.5px] text-white/55">
              {FOOTER_DATA.copyright}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom-Right Scroll-to-Top Button Anchored in Footer */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="absolute bottom-5 right-5 z-30 w-10 h-10 rounded-full bg-brand-lime text-brand-dark shadow-lg flex items-center justify-center hover:scale-105 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <ArrowUp className="w-4 h-4 stroke-[2]" />
      </button>
    </footer>
  );
};
