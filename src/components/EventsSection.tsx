import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  Cpu,
  Ticket,
} from 'lucide-react';
import {
  COPY,
  EventCategory,
  INITIAL_EVENTS,
  Lang,
} from '../data/content';
import { SectionHeader } from './HudBrackets';

interface EventsSectionProps {
  lang: Lang;
}

const CATEGORIES: EventCategory[] = ['all', 'workshops', 'competitions', 'seminars'];

export const EventsSection: React.FC<EventsSectionProps> = ({ lang }) => {
  const [activeCategory, setActiveCategory] = useState<EventCategory>('all');

  const filteredEvents =
    activeCategory === 'all'
      ? INITIAL_EVENTS
      : INITIAL_EVENTS.filter((ev) => ev.category === activeCategory);

  return (
    <section
      id="events"
      className="relative border-b border-[#1E3252] bg-[#070D19] bg-blueprint-fine py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={COPY.events.eyebrow[lang]}
            title={COPY.events.title[lang]}
            subtitle={COPY.events.subtitle[lang]}
          />

          {/* Category Filter Pills (Active in #0EA5E9 with smooth sliding indicator) */}
          <div
            className="mb-12 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Event category filters"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative overflow-hidden rounded border px-4 py-2 font-mono text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#0EA5E9] text-[#070D19] shadow-[0_0_18px_rgba(14,165,233,0.4)]'
                      : 'border-[#1E3252] bg-[#0F1A2E] text-[#94A3B8] hover:border-[#38BDF8]/60 hover:text-[#F1F5F9]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="events-active-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-[#0EA5E9]"
                    />
                  )}
                  <span className="relative z-10">{COPY.events.filters[cat][lang]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Events Grid with Reliable Category Transition */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredEvents.length === 0 ? (
              <div className="col-span-full rounded-lg border border-[#1E3252] bg-[#0F1A2E]/80 px-6 py-10 text-center">
                <p className="font-mono text-sm text-[#94A3B8]">
                  {COPY.events.emptyCategory[lang]}
                </p>
              </div>
            ) : (
              filteredEvents.map((ev, index) => (
                <motion.article
                  key={ev.id}
                  initial={{ opacity: 0, y: 16, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.28,
                    delay: index * 0.045,
                    ease: 'easeOut',
                  }}
                  className="tech-card flex flex-col justify-between rounded-lg p-5"
                >
                  <div>
                    {/* Telemetry Date Row */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#38BDF8]">
                        <Calendar className="h-3 w-3" />
                        {ev.dateBadge[lang]}
                      </span>
                    </div>

                    {/* Skill & Hardware Tags */}
                    <div className="mt-3.5 flex flex-wrap items-center gap-2">
                      <span className="rounded border border-[#2563EB]/45 bg-[#2563EB]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#F1F5F9] uppercase">
                        {ev.skillLevel[lang]}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded border border-[#1E3252] bg-[#070D19] px-2.5 py-0.5 font-mono text-[10px] text-[#94A3B8]">
                        <Cpu className="h-3 w-3 text-[#0EA5E9]" />
                        {ev.hardwareTag}
                      </span>
                    </div>

                    {/* Event Title & Description */}
                    <h3 className="mt-4 font-display text-lg leading-snug font-bold text-[#F1F5F9]">
                      {ev.title[lang]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                      {ev.description[lang]}
                    </p>
                  </div>

                  {/* Footer: Full Deadline + External Form CTA */}
                  <div className="mt-6 flex flex-col gap-3 border-t border-[#1E3252] pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <span className="font-mono text-[11px] leading-snug text-[#94A3B8]">
                      {ev.instructor[lang]}
                    </span>

                    <a
                      href={ev.registrationUrl ?? '#join'}
                      target={ev.registrationUrl ? '_blank' : undefined}
                      rel={ev.registrationUrl ? 'noopener noreferrer' : undefined}
                      className="btn-cobalt inline-flex shrink-0 items-center justify-center gap-1.5 rounded px-3.5 py-2 font-mono text-xs font-semibold tracking-wide uppercase"
                    >
                      <Ticket className="h-3.5 w-3.5" />
                      {COPY.events.reserveBtn[lang]}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.article>
              ))
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
