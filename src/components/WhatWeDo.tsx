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
      className="relative border-b border-[#2E2E34] bg-[#121212] py-20 lg:py-24"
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
            const isOrange = pillar.accent === 'orange';

            return (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`tech-card relative flex flex-col justify-between overflow-hidden rounded-lg p-6 ${
                  !isOrange ? 'tech-card-blue' : ''
                }`}
              >
                {/* Top Accent Bar */}
                <div
                  className={`absolute top-0 right-0 left-0 h-1 ${
                    isOrange ? 'bg-[#FF5722]' : 'bg-[#38BDF8]'
                  }`}
                />

                <div>
                  {/* Code + Icon Header */}
                  <div className="mb-5 flex items-center justify-between">
                    <span className="font-mono text-[11px] font-medium tracking-widest text-[#9CA3AF]">
                      {pillar.code}
                    </span>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded border ${
                        isOrange
                          ? 'border-[#FF5722]/30 bg-[#FF5722]/10 text-[#FF5722]'
                          : 'border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-display text-xl font-bold tracking-tight text-[#EDEDED]">
                    {pillar.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                    {pillar.subtitle[lang]}
                  </p>

                  {/* Structured Technical Bullets */}
                  <ul className="mt-5 space-y-2.5 border-t border-[#2E2E34] pt-5">
                    {pillar.bullets[lang].map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-snug text-[#EDEDED]/90"
                      >
                        <ChevronRight
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isOrange ? 'text-[#FF5722]' : 'text-[#38BDF8]'
                          }`}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Telemetry Metric */}
                <div className="mt-6 flex items-baseline justify-between border-t border-[#2E2E34] pt-4">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#9CA3AF]">
                    {pillar.stat.label[lang]}
                  </span>
                  <span
                    className={`font-mono text-2xl font-bold ${
                      isOrange ? 'text-[#FF5722]' : 'text-[#38BDF8]'
                    }`}
                  >
                    {pillar.stat.value}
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
