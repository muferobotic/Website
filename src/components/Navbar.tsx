import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { COPY, Lang, NAV_LINKS } from '../data/content';

interface NavbarProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

export const MufeEmblem: React.FC<{ className?: string }> = ({ className = 'h-9 w-9' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Precision Hexagonal Chassis */}
    <path
      d="M20 2.5L35.15 11.25V28.75L20 37.5L4.85 28.75V11.25L20 2.5Z"
      fill="#1F1F23"
      stroke="#2E2E34"
      strokeWidth="1.5"
    />
    {/* Inner Industrial Frame */}
    <path
      d="M20 6.5L31.7 13.25V26.75L20 33.5L8.3 26.75V13.25L20 6.5Z"
      stroke="#FF5722"
      strokeWidth="1.5"
      strokeLinejoin="miter"
    />
    {/* Geometric M / Actuator Core */}
    <path
      d="M13 25V15L20 21L27 15V25"
      stroke="#EDEDED"
      strokeWidth="2.4"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
    {/* Ice-Blue Telemetry Node */}
    <circle cx="20" cy="11.5" r="2" fill="#38BDF8" />
    <rect x="18.5" y="26.5" width="3" height="2" fill="#FF5722" />
  </svg>
);

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#2E2E34]/80 bg-[#121212]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Emblem + Wordmark */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="MUFE Robotics Home"
        >
          <MufeEmblem className="h-9 w-9 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-tight text-[#EDEDED]">
              MUFE <span className="text-[#FF5722]">ROBOTICS</span>
            </span>
            <span className="mt-0.5 font-mono text-[10px] tracking-[0.2em] text-[#9CA3AF]">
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
              className="font-sans text-sm font-medium text-[#9CA3AF] transition-colors hover:text-[#EDEDED]"
            >
              {link.label[lang]}
            </a>
          ))}
        </nav>

        {/* Right: TR/EN Toggle + CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <div
            className="flex items-center rounded border border-[#2E2E34] bg-[#1F1F23] p-0.5 font-mono text-xs"
            role="group"
            aria-label="Language toggle"
          >
            <button
              type="button"
              onClick={() => setLang('tr')}
              className={`rounded-sm px-2.5 py-1 font-semibold transition-colors cursor-pointer ${
                lang === 'tr'
                  ? 'bg-[#FF5722] text-[#121212]'
                  : 'text-[#9CA3AF] hover:text-[#EDEDED]'
              }`}
            >
              TR
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-sm px-2.5 py-1 font-semibold transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#FF5722] text-[#121212]'
                  : 'text-[#9CA3AF] hover:text-[#EDEDED]'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#join"
            className="inline-flex items-center gap-1.5 rounded bg-[#FF5722] px-4 py-2 font-display text-sm font-semibold tracking-wide text-[#121212] uppercase transition-all hover:bg-[#ff6d40] hover:shadow-[0_0_20px_rgba(255,87,34,0.45)]"
          >
            {COPY.navbar.cta[lang]}
            <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'tr' : 'en')}
            className="rounded border border-[#2E2E34] bg-[#1F1F23] px-2.5 py-1.5 font-mono text-xs font-semibold text-[#38BDF8]"
          >
            {lang.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded border border-[#2E2E34] bg-[#1F1F23] p-2 text-[#EDEDED] hover:border-[#FF5722]"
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
            className="overflow-hidden border-t border-[#2E2E34] bg-[#121212]/95 backdrop-blur-lg md:hidden"
          >
            <div className="flex flex-col space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded px-3 py-2.5 font-display text-sm font-medium text-[#EDEDED] hover:bg-[#1F1F23] hover:text-[#FF5722]"
                >
                  {link.label[lang]}
                </a>
              ))}
              <a
                href="#join"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-1.5 rounded bg-[#FF5722] px-4 py-2.5 font-display text-sm font-bold tracking-wide text-[#121212] uppercase"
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
