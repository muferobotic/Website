import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Cpu,
  Ticket,
  Users,
  X,
} from 'lucide-react';
import {
  COPY,
  EventCategory,
  EventItem,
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
  const [events, setEvents] = useState<EventItem[]>(INITIAL_EVENTS);
  const [reservedIds, setReservedIds] = useState<string[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpEmail, setRsvpEmail] = useState('');
  const [rsvpConfirmed, setRsvpConfirmed] = useState(false);

  const filteredEvents =
    activeCategory === 'all'
      ? events
      : events.filter((ev) => ev.category === activeCategory);

  const openRsvp = (event: EventItem) => {
    setSelectedEvent(event);
    setRsvpConfirmed(false);
    setRsvpName('');
    setRsvpEmail('');
  };

  const closeRsvp = () => {
    setSelectedEvent(null);
    setRsvpConfirmed(false);
  };

  const handleConfirmRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent) return;

    if (!reservedIds.includes(selectedEvent.id)) {
      setReservedIds((prev) => [...prev, selectedEvent.id]);
      setEvents((prev) =>
        prev.map((ev) =>
          ev.id === selectedEvent.id
            ? { ...ev, seatsLeft: Math.max(0, ev.seatsLeft - 1) }
            : ev,
        ),
      );
    }
    setRsvpConfirmed(true);
  };

  return (
    <section
      id="events"
      className="relative border-b border-[#2E2E34] bg-[#121212] bg-blueprint-fine py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={COPY.events.eyebrow[lang]}
            title={COPY.events.title[lang]}
            subtitle={COPY.events.subtitle[lang]}
          />

          {/* Category Filter Pills */}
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
                  className={`relative rounded border px-4 py-2 font-mono text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                    isActive
                      ? 'border-[#FF5722] bg-[#FF5722] text-[#121212] shadow-[0_0_16px_rgba(255,87,34,0.35)]'
                      : 'border-[#2E2E34] bg-[#1F1F23] text-[#9CA3AF] hover:border-[#38BDF8]/60 hover:text-[#EDEDED]'
                  }`}
                >
                  {COPY.events.filters[cat][lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Events Grid */}
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((ev) => {
              const isReserved = reservedIds.includes(ev.id);

              return (
                <motion.article
                  key={ev.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="tech-card flex flex-col justify-between rounded-lg p-5"
                >
                  <div>
                    {/* Telemetry Date & Seats Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#38BDF8]">
                        <Calendar className="h-3 w-3" />
                        {ev.dateBadge[lang]}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#38BDF8]">
                        <Users className="h-3 w-3" />
                        {ev.seatsLeft} {COPY.events.seatsSuffix[lang]}
                      </span>
                    </div>

                    {/* Skill & Hardware Tags */}
                    <div className="mt-3.5 flex flex-wrap items-center gap-2">
                      <span className="rounded border border-[#2E2E34] bg-[#121212] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#EDEDED] uppercase">
                        {ev.skillLevel[lang]}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded border border-[#2E2E34] bg-[#121212] px-2.5 py-0.5 font-mono text-[10px] text-[#9CA3AF]">
                        <Cpu className="h-3 w-3 text-[#FF5722]" />
                        {ev.hardwareTag}
                      </span>
                    </div>

                    {/* Event Title & Description */}
                    <h3 className="mt-4 font-display text-lg leading-snug font-bold text-[#EDEDED]">
                      {ev.title[lang]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                      {ev.description[lang]}
                    </p>
                  </div>

                  {/* Footer: Instructor + Reserve Button */}
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#2E2E34] pt-4">
                    <span className="truncate font-mono text-[11px] text-[#9CA3AF]">
                      {ev.instructor[lang]}
                    </span>

                    <button
                      type="button"
                      onClick={() => openRsvp(ev)}
                      disabled={isReserved}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded px-3.5 py-2 font-mono text-xs font-semibold tracking-wide uppercase transition-all ${
                        isReserved
                          ? 'border border-[#38BDF8]/40 bg-[#38BDF8]/15 text-[#38BDF8] cursor-default'
                          : 'bg-[#FF5722] text-[#121212] hover:bg-[#ff6d40] hover:shadow-[0_0_16px_rgba(255,87,34,0.35)] cursor-pointer'
                      }`}
                    >
                      {isReserved ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {COPY.events.reservedBtn[lang]}
                        </>
                      ) : (
                        <>
                          <Ticket className="h-3.5 w-3.5" />
                          {COPY.events.reserveBtn[lang]}
                        </>
                      )}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Quick RSVP Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={closeRsvp}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-lg border border-[#2E2E34] bg-[#1F1F23] p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={closeRsvp}
                className="absolute top-4 right-4 rounded p-1 text-[#9CA3AF] hover:bg-[#2E2E34] hover:text-[#EDEDED] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>

              {!rsvpConfirmed ? (
                <>
                  <div className="font-mono text-[11px] font-semibold tracking-wider text-[#38BDF8] uppercase">
                    {COPY.events.rsvpModalTitle[lang]}
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#EDEDED]">
                    {selectedEvent.title[lang]}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#9CA3AF]">
                    {selectedEvent.dateBadge[lang]}
                  </p>

                  <form onSubmit={handleConfirmRsvp} className="mt-5 space-y-4">
                    <div>
                      <label className="mb-1.5 block font-mono text-[11px] text-[#9CA3AF] uppercase">
                        {COPY.join.fullName[lang]}
                      </label>
                      <input
                        type="text"
                        required
                        value={rsvpName}
                        onChange={(e) => setRsvpName(e.target.value)}
                        placeholder={COPY.events.rsvpNamePlaceholder[lang]}
                        className="w-full rounded border border-[#2E2E34] bg-[#121212] px-3.5 py-2.5 text-sm text-[#EDEDED] placeholder-[#9CA3AF]/60 focus:border-[#38BDF8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block font-mono text-[11px] text-[#9CA3AF] uppercase">
                        {COPY.join.email[lang]}
                      </label>
                      <input
                        type="email"
                        required
                        value={rsvpEmail}
                        onChange={(e) => setRsvpEmail(e.target.value)}
                        placeholder={COPY.events.rsvpEmailPlaceholder[lang]}
                        className="w-full rounded border border-[#2E2E34] bg-[#121212] px-3.5 py-2.5 text-sm text-[#EDEDED] placeholder-[#9CA3AF]/60 focus:border-[#38BDF8] focus:outline-none"
                      />
                    </div>
                    <div className="flex items-center justify-end gap-3 pt-2">
                      <button
                        type="button"
                        onClick={closeRsvp}
                        className="rounded border border-[#2E2E34] px-4 py-2 font-mono text-xs text-[#9CA3AF] hover:text-[#EDEDED] cursor-pointer"
                      >
                        {COPY.events.rsvpCancel[lang]}
                      </button>
                      <button
                        type="submit"
                        className="rounded bg-[#FF5722] px-4 py-2 font-mono text-xs font-bold text-[#121212] uppercase hover:bg-[#ff6d40] cursor-pointer"
                      >
                        {COPY.events.rsvpConfirm[lang]}
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="py-4 text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/15 text-[#38BDF8]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div className="font-mono text-xs font-bold tracking-wider text-[#38BDF8]">
                    {COPY.events.rsvpSuccessTitle[lang]}
                  </div>
                  <h4 className="mt-1.5 font-display text-lg font-bold text-[#EDEDED]">
                    {selectedEvent.title[lang]}
                  </h4>
                  <p className="mt-2 text-sm text-[#9CA3AF]">
                    {COPY.events.rsvpSuccessBody[lang]}
                  </p>
                  <div className="mt-4 rounded border border-[#2E2E34] bg-[#121212] px-3 py-2 font-mono text-xs text-[#EDEDED]">
                    PASS ID: MUFE-{selectedEvent.id.slice(-4).toUpperCase()}-26
                  </div>
                  <button
                    type="button"
                    onClick={closeRsvp}
                    className="mt-5 w-full rounded bg-[#FF5722] py-2.5 font-mono text-xs font-bold text-[#121212] uppercase hover:bg-[#ff6d40] cursor-pointer"
                  >
                    OK
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
