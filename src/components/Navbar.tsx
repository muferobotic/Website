import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { COPY, Lang, MEMBERSHIP_URL, NAV_LINKS } from '../data/content';

interface NavbarProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

export const MufeEmblem: React.FC<{ className?: string }> = ({ className = 'h-10 w-10' }) => (
  <div
    className={`flex shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#38BDF8]/40 bg-[#F8FAFC] p-1 shadow-[0_0_16px_rgba(14,165,233,0.18)] transition-all duration-300 group-hover:border-[#0EA5E9] group-hover:shadow-[0_0_22px_rgba(14,165,233,0.35)] ${className}`}
  >
    <img
      src="/mufe-logo.jpg"
      alt="MUFE Robotics Team Logo"
      className="h-full w-full object-contain"
    />
  </div>
);

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b border-[#1E3252]/90 backdrop-blur-md"
      style={{ backgroundColor: 'rgba(7, 13, 25, 0.85)' }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Framed Club Logo + Wordmark */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="MUFE Robotics Home"
        >
          <MufeEmblem className="h-11 w-11" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-tight text-[#F1F5F9]">
              MUFE <span className="text-[#38BDF8]">ROBOTICS</span>
            </span>
            <span className="mt-0.5 font-mono text-[10px] tracking-[0.2em] text-[#94A3B8]">
              MARMARA ENG // EST. 2010
            </span>
          </div>
        </a>

        {/* Center: Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
            >
              {link.label[lang]}
            </a>
          ))}
        </nav>

        {/* Right: TR/EN Toggle Pill + Cobalt CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <div
            className="flex items-center rounded-full border border-[#1E3252] bg-[#0F1A2E] p-0.5 font-mono text-xs"
            role="group"
            aria-label="Language toggle"
          >
            <button
              type="button"
              onClick={() => setLang('tr')}
              className={`rounded-full px-2.5 py-1 font-semibold transition-all cursor-pointer ${
                lang === 'tr'
                  ? 'bg-[#0EA5E9] text-[#070D19] shadow-[0_0_12px_rgba(14,165,233,0.4)]'
                  : 'text-[#94A3B8] hover:text-[#F1F5F9]'
              }`}
            >
              TR
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-full px-2.5 py-1 font-semibold transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#0EA5E9] text-[#070D19] shadow-[0_0_12px_rgba(14,165,233,0.4)]'
                  : 'text-[#94A3B8] hover:text-[#F1F5F9]'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href={MEMBERSHIP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cobalt inline-flex items-center gap-1.5 rounded px-4 py-2 font-display text-sm font-semibold tracking-wide uppercase"
          >
            {COPY.navbar.cta[lang]}
            <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
          </a>
        </div>

        {/* Mobile Menu Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'tr' : 'en')}
            className="rounded-full border border-[#1E3252] bg-[#0F1A2E] px-3 py-1.5 font-mono text-xs font-semibold text-[#38BDF8]"
          >
            {lang.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded border border-[#1E3252] bg-[#0F1A2E] p-2 text-[#F1F5F9] hover:border-[#0EA5E9]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[#1E3252] bg-[#070D19]/95 backdrop-blur-lg md:hidden"
          >
            <div className="flex flex-col space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded px-3 py-2.5 font-display text-sm font-medium text-[#F1F5F9] hover:bg-[#0F1A2E] hover:text-[#38BDF8]"
                >
                  {link.label[lang]}
                </a>
              ))}
              <a
                href={MEMBERSHIP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="btn-cobalt mt-2 inline-flex items-center justify-center gap-1.5 rounded px-4 py-2.5 font-display text-sm font-bold tracking-wide uppercase"
              >
                {COPY.navbar.cta[lang]}
                <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
