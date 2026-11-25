import React from 'react';
import { Github, Instagram, MapPin, Youtube } from 'lucide-react';
import { COPY, Lang, NAV_LINKS } from '../data/content';
import { MufeEmblem } from './Navbar';

interface FooterProps {
  lang: Lang;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  return (
    <footer className="bg-[#070D19] pt-14 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#1E3252] pb-10 md:grid-cols-12">
          {/* Brand & Campus Location */}
          <div className="md:col-span-6">
            <div className="flex items-center gap-3">
              <MufeEmblem className="h-12 w-12" />
              <div>
                <div className="font-display text-lg font-bold tracking-tight text-[#F1F5F9]">
                  MUFE <span className="text-[#38BDF8]">ROBOTICS</span>
                </div>
                <div className="font-mono text-[10px] tracking-[0.18em] text-[#94A3B8]">
                  MARMARA ÜNİVERSİTESİ MÜHENDİSLİK FAKÜLTESİ ROBOT KULÜBÜ
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-start gap-2.5 text-sm text-[#94A3B8]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
              <div>
                <div className="font-mono text-[10px] tracking-widest text-[#38BDF8]">
                  {COPY.footer.addressTitle[lang]}
                </div>
                <p className="mt-1 text-[#F1F5F9]/90">{COPY.footer.addressLine1[lang]}</p>
                <p className="text-[#94A3B8]">{COPY.footer.addressLine2[lang]}</p>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-xs font-semibold tracking-widest text-[#F1F5F9]">
              {COPY.footer.navTitle[lang]}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
                  >
                    {link.label[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Channels */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-xs font-semibold tracking-widest text-[#F1F5F9]">
              {COPY.footer.connectTitle[lang]}
            </h4>
            <div className="mt-4 flex flex-col space-y-2.5">
              <a
                href="https://instagram.com/muferobotics"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
              >
                <Instagram className="h-4 w-4 text-[#0EA5E9]" />
                instagram.com/muferobotics
              </a>
              <a
                href="https://github.com/muferobotics"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
              >
                <Github className="h-4 w-4 text-[#38BDF8]" />
                github.com/muferobotics
              </a>
              <a
                href="https://youtube.com/@muferobotics"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
              >
                <Youtube className="h-4 w-4 text-[#0EA5E9]" />
                youtube.com/@muferobotics
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal / Telemetry Bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-[#94A3B8] sm:flex-row">
          <p>{COPY.footer.rights[lang]}</p>
          <p className="font-mono text-[11px] text-[#38BDF8]">
            SYS.STATUS: NOMINAL // MALTEPE, IST
          </p>
        </div>
      </div>
    </footer>
  );
};
