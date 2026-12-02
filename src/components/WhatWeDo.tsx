import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Terminal, Trophy, ChevronRight } from 'lucide-react';
import { COPY, Lang, PILLARS, PillarItem } from '../data/content';
import { SectionHeader } from './HudBrackets';

interface WhatWeDoProps {
  lang: Lang;
}

const iconMap: Record<PillarItem['icon'], React.FC<{ className?: string }>> = {
  cpu: Cpu,
  terminal: Terminal,
  trophy: Trophy,
};

export const WhatWeDo: React.FC<WhatWeDoProps> = ({ lang }) => {
  return (
    <section
      id="what-we-do"
      className="relative border-b border-[#1E3252] bg-[#070D19] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={COPY.whatWeDo.eyebrow[lang]}
          title={COPY.whatWeDo.title[lang]}
          subtitle={COPY.whatWeDo.subtitle[lang]}
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PILLARS.map((pillar, idx) => {
            const Icon = iconMap[pillar.icon];
            const isCobalt = pillar.accent === 'cobalt';

            return (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`tech-card relative flex flex-col justify-between overflow-hidden rounded-lg p-6 ${
                  !isCobalt ? 'tech-card-cyan' : ''
                }`}
              >
                {/* Top Accent Bar (#0EA5E9 or #38BDF8) */}
                <div
                  className={`absolute top-0 right-0 left-0 h-1 ${
                    isCobalt
                      ? 'bg-gradient-to-r from-[#2563EB] to-[#0EA5E9]'
                      : 'bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8]'
                  }`}
                />

                <div>
                  {/* Code + Blue-Tinted Icon Box */}
                  <div className="mb-5 flex items-center justify-between">
                    <span className="font-mono text-[11px] font-medium tracking-widest text-[#94A3B8]">
                      {pillar.code[lang]}
                    </span>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded border ${
                        isCobalt
                          ? 'border-[#0EA5E9]/35 bg-[#0EA5E9]/12 text-[#0EA5E9]'
                          : 'border-[#38BDF8]/35 bg-[#38BDF8]/12 text-[#38BDF8]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-display text-xl font-bold tracking-tight text-[#F1F5F9]">
                    {pillar.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {pillar.subtitle[lang]}
                  </p>

                  {/* Structured Technical Bullets */}
                  <ul className="mt-5 space-y-2.5 border-t border-[#1E3252] pt-5">
                    {pillar.bullets[lang].map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-snug text-[#F1F5F9]/90"
                      >
                        <ChevronRight
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isCobalt ? 'text-[#0EA5E9]' : 'text-[#38BDF8]'
                          }`}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Telemetry Metric */}
                <div className="mt-6 flex items-baseline justify-between gap-3 border-t border-[#1E3252] pt-4">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#94A3B8]">
                    {pillar.stat.label[lang]}
                  </span>
                  <span
                    className={`shrink-0 font-mono text-xl font-bold whitespace-nowrap ${
                      isCobalt ? 'text-[#0EA5E9]' : 'text-[#38BDF8]'
                    }`}
                  >
                    {pillar.stat.value[lang]}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
