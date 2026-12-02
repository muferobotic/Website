import React from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Cpu,
  ExternalLink,
  Github,
  Instagram,
  ShieldCheck,
  Users,
  Wrench,
  Youtube,
} from 'lucide-react';
import { COPY, Lang, MEMBERSHIP_URL } from '../data/content';
import { SectionHeader } from './HudBrackets';

interface JoinSectionProps {
  lang: Lang;
}

const PERK_ICONS = [Wrench, Cpu, Compass, Users];

export const JoinSection: React.FC<JoinSectionProps> = ({ lang }) => {
  return (
    <section
      id="join"
      className="relative border-b border-[#1E3252] bg-[#070D19] bg-blueprint-grid py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={COPY.join.eyebrow[lang]}
          title={COPY.join.title[lang]}
          subtitle={COPY.join.subtitle[lang]}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Why Join + Social Channels */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-xl font-bold tracking-tight text-[#F1F5F9] uppercase">
              {COPY.join.perksTitle[lang]}
            </h3>

            <div className="mt-5 space-y-4">
              {COPY.join.perks[lang].map((perk, index) => {
                const Icon = PERK_ICONS[index % PERK_ICONS.length];
                return (
                  <div
                    key={perk.title}
                    className="flex items-start gap-4 rounded-lg border border-[#1E3252] bg-[#0F1A2E]/90 p-4 transition-colors hover:border-[#0EA5E9]/45"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[#0EA5E9]/35 bg-[#0EA5E9]/12 text-[#38BDF8]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-bold text-[#F1F5F9]">
                        {perk.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                        {perk.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Direct Social Links */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://instagram.com/muferobotics"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded border border-[#1E3252] bg-[#0F1A2E] px-3.5 py-2 font-mono text-xs text-[#F1F5F9] transition-colors hover:border-[#0EA5E9] hover:text-[#38BDF8]"
              >
                <Instagram className="h-4 w-4 text-[#38BDF8]" />
                @muferobotics
              </a>
              <a
                href="https://github.com/muferobotics"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded border border-[#1E3252] bg-[#0F1A2E] px-3.5 py-2 font-mono text-xs text-[#F1F5F9] transition-colors hover:border-[#0EA5E9] hover:text-[#38BDF8]"
              >
                <Github className="h-4 w-4 text-[#38BDF8]" />
                GitHub
              </a>
              <a
                href="https://youtube.com/@muferobotics"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded border border-[#1E3252] bg-[#0F1A2E] px-3.5 py-2 font-mono text-xs text-[#F1F5F9] transition-colors hover:border-[#0EA5E9] hover:text-[#38BDF8]"
              >
                <Youtube className="h-4 w-4 text-[#38BDF8]" />
                YouTube
              </a>
            </div>
          </div>

          {/* Right Column: Official Marmara ESKS Membership Redirect Card */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-lg border border-[#1E3252] bg-[#0F1A2E] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45),0_0_28px_rgba(14,165,233,0.1)] sm:p-8">
              <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#0EA5E9] to-[#38BDF8]" />

              <div className="mb-6 flex items-center justify-between border-b border-[#1E3252] pb-4">
                <div>
                  <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#38BDF8]">
                    {COPY.join.esksTag[lang]}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#F1F5F9]">
                    {COPY.join.esksTitle[lang]}
                  </h3>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#0EA5E9]/35 bg-[#0EA5E9]/12 text-[#38BDF8]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                {COPY.join.esksDesc[lang]}
              </p>

              {/* Step-by-Step ESKS Guide */}
              <div className="mt-6 space-y-3 rounded-lg border border-[#1E3252] bg-[#070D19] p-5">
                {COPY.join.esksSteps[lang].map((step, i) => (
                  <div key={step} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#0EA5E9]/50 bg-[#0EA5E9]/15 font-mono text-[11px] font-bold text-[#38BDF8]">
                      {i + 1}
                    </span>
                    <p className="text-sm leading-snug text-[#F1F5F9]/90">{step}</p>
                  </div>
                ))}
              </div>

              {/* Primary ESKS Redirect Button */}
              <div className="mt-7">
                <a
                  href={MEMBERSHIP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cobalt inline-flex w-full items-center justify-center gap-2.5 rounded px-6 py-4 font-display text-base font-bold tracking-wider uppercase"
                >
                  {COPY.join.esksBtn[lang]}
                  <ArrowUpRight className="h-5 w-5 stroke-[2.5]" />
                </a>
                <div className="mt-3 flex items-center justify-center gap-1.5 font-mono text-xs text-[#94A3B8]">
                  <ExternalLink className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>{COPY.join.esksNote[lang]}</span>
                </div>
              </div>

              {/* Subtle status footer */}
              <div className="mt-6 flex items-center justify-between border-t border-[#1E3252] pt-4 font-mono text-[11px] text-[#94A3B8]">
                <span className="inline-flex items-center gap-1.5 text-[#38BDF8]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  ESKS.MARMARA.EDU.TR
                </span>
                <span>MUFE ROBOTICS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
