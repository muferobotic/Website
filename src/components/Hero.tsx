import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Cpu, Radio, ShieldCheck } from 'lucide-react';
import { COPY, Lang } from '../data/content';
import { HudBrackets } from './HudBrackets';

interface HeroProps {
  lang: Lang;
}

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// Target: Dec 14, 2026 10:00:00+03:00 (Marmara Robot Olympics & Fall Recruitment)
const TARGET_TIMESTAMP = new Date('2026-12-14T10:00:00+03:00').getTime();

function computeTimeLeft(): CountdownState {
  const now = Date.now();
  let diff = TARGET_TIMESTAMP - now;
  if (diff <= 0) {
    const cycle = 18 * 24 * 60 * 60 * 1000;
    diff = cycle - (Math.abs(diff) % cycle);
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

const pad = (n: number) => String(n).padStart(2, '0');

export const Hero: React.FC<HeroProps> = ({ lang }) => {
  const [timeLeft, setTimeLeft] = useState<CountdownState>(() => computeTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { value: pad(timeLeft.days), label: COPY.hero.countdownUnits.days[lang], highlight: 'cyan' },
    { value: pad(timeLeft.hours), label: COPY.hero.countdownUnits.hours[lang], highlight: 'white' },
    { value: pad(timeLeft.minutes), label: COPY.hero.countdownUnits.minutes[lang], highlight: 'cyan' },
    { value: pad(timeLeft.seconds), label: COPY.hero.countdownUnits.seconds[lang], highlight: 'white' },
  ] as const;

  const progressPct = Math.max(12, Math.min(96, Math.round(100 - (timeLeft.days / 30) * 100)));

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#1E3252] bg-[#070D19] bg-blueprint-grid"
    >
      {/* Ambient Deep Cobalt & Cyan Telemetry Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-[28rem] w-[28rem] rounded-full bg-[#2563EB]/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#0EA5E9]/12 blur-[130px]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
        {/* Left Column (7 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7"
        >
          {/* Telemetry Status Badge */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded border border-[#1E3252] bg-[#0F1A2E] px-3.5 py-1.5 font-mono text-xs font-medium tracking-wider text-[#38BDF8] shadow-[0_0_20px_rgba(14,165,233,0.1)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38BDF8] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38BDF8]" />
            </span>
            {COPY.hero.badge[lang]}
          </div>

          {/* Industrial Display Headline */}
          <h1 className="font-display text-4xl leading-[1.06] font-bold tracking-tight text-[#F1F5F9] uppercase sm:text-5xl lg:text-[3.5rem]">
            {lang === 'en' ? (
              <>
                Engineering{' '}
                <span className="bg-gradient-to-r from-[#38BDF8] via-[#0EA5E9] to-[#2563EB] bg-clip-text text-transparent">
                  Autonomous
                </span>{' '}
                Systems &amp; Next-Gen Robotics
              </>
            ) : (
              <>
                <span className="bg-gradient-to-r from-[#38BDF8] via-[#0EA5E9] to-[#2563EB] bg-clip-text text-transparent">
                  Otonom
                </span>{' '}
                Sistemler &amp; Yeni Nesil Robotik Mühendisliği
              </>
            )}
          </h1>

          {/* Subheadline */}
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            {COPY.hero.subheadline[lang]}
          </p>

          {/* Live Hardware Telemetry Countdown Widget */}
          <div className="mt-8 max-w-xl rounded-lg border border-[#1E3252] bg-[#0F1A2E]/95 p-5 shadow-[0_14px_42px_rgba(0,0,0,0.45),0_0_24px_rgba(14,165,233,0.08)] sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#1E3252] pb-3">
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-[#F1F5F9] sm:text-sm">
                <Radio className="h-4 w-4 text-[#0EA5E9]" />
                {COPY.hero.countdownLabel[lang]}
              </div>
              <span className="inline-flex items-center gap-1.5 rounded border border-[#2563EB]/40 bg-[#2563EB]/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#38BDF8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
                {COPY.hero.countdownStatus[lang]}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2.5 sm:gap-3.5">
              {units.map((u) => (
                <div
                  key={u.label}
                  className="flex flex-col items-center justify-center rounded border border-[#1E3252] bg-[#070D19] py-3.5"
                >
                  <span
                    className={`font-mono text-3xl font-bold tracking-tight sm:text-4xl ${
                      u.highlight === 'cyan' ? 'text-[#38BDF8]' : 'text-[#F1F5F9]'
                    }`}
                  >
                    {u.value}
                  </span>
                  <span className="mt-1.5 font-mono text-[11px] font-medium tracking-[0.18em] text-[#94A3B8] sm:text-xs">
                    {u.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Cobalt Telemetry Progress Bar */}
            <div className="mt-4 flex items-center gap-3">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#070D19]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#0EA5E9] to-[#38BDF8]"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="font-mono text-[11px] font-medium text-[#38BDF8]">T-MINUS SYNC</span>
            </div>
          </div>

          {/* Dual CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#join"
              className="btn-cobalt inline-flex items-center gap-2 rounded px-6 py-3.5 font-display text-sm font-bold tracking-wider uppercase"
            >
              {COPY.hero.ctaPrimary[lang]}
              <ArrowRight className="h-4 w-4 stroke-[2.5]" />
            </a>
            <a
              href="#events"
              className="inline-flex items-center gap-2 rounded border border-[#38BDF8]/60 bg-[#0F1A2E]/70 px-6 py-3.5 font-display text-sm font-semibold tracking-wider text-[#38BDF8] uppercase transition-all hover:border-[#38BDF8] hover:bg-[#0EA5E9]/15 hover:text-[#F1F5F9]"
            >
              <Calendar className="h-4 w-4 text-[#38BDF8]" />
              {COPY.hero.ctaSecondary[lang]}
            </a>
          </div>
        </motion.div>

        {/* Right Column (5 cols): Asymmetric 3-Tile Robotics Photo Collage */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="relative lg:col-span-5"
        >
          <div className="grid grid-cols-12 gap-3.5">
            {/* Tile 1: Tall Primary Robotics Hardware */}
            <div className="group relative col-span-7 row-span-2 h-[320px] overflow-hidden rounded-lg border border-[#1E3252] bg-[#0F1A2E] sm:h-[380px]">
              <HudBrackets color="mixed" />
              <img
                src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80"
                alt="Autonomous robotics hardware platform"
                className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070D19]/95 via-[#070D19]/25 to-transparent" />
              <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between">
                <span className="rounded border border-[#38BDF8]/40 bg-[#070D19]/90 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#38BDF8] backdrop-blur-sm">
                  {COPY.hero.telemetryRightTop}
                </span>
              </div>
            </div>

            {/* Tile 2: Autonomous UAV / Drone */}
            <div className="group relative col-span-5 h-[152px] overflow-hidden rounded-lg border border-[#1E3252] bg-[#0F1A2E] sm:h-[183px]">
              <HudBrackets color="cyan" size="sm" />
              <img
                src="https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=700&q=80"
                alt="Autonomous UAV drone system"
                className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070D19]/90 via-transparent to-transparent" />
              <span className="absolute bottom-2.5 left-2.5 rounded border border-[#1E3252] bg-[#070D19]/90 px-2 py-0.5 font-mono text-[10px] text-[#F1F5F9]">
                UAV // PX4
              </span>
            </div>

            {/* Tile 3: Electronics Workbench / PCB */}
            <div className="group relative col-span-5 h-[154px] overflow-hidden rounded-lg border border-[#1E3252] bg-[#0F1A2E] sm:h-[183px]">
              <HudBrackets color="cobalt" size="sm" />
              <img
                src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80"
                alt="Embedded electronics and PCB workbench"
                className="h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070D19]/90 via-transparent to-transparent" />
              <span className="absolute bottom-2.5 left-2.5 rounded border border-[#0EA5E9]/45 bg-[#070D19]/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#38BDF8]">
                {COPY.hero.telemetryRightBottom[lang]}
              </span>
            </div>
          </div>

          {/* Floating Telemetry Bar beneath collage */}
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#1E3252] bg-[#0F1A2E]/95 px-4 py-2.5 font-mono text-[11px]">
            <div className="flex items-center gap-2 text-[#38BDF8]">
              <Cpu className="h-3.5 w-3.5" />
              <span>{COPY.hero.telemetryLab}</span>
            </div>
            <div className="flex items-center gap-2 text-[#94A3B8]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0EA5E9]" />
              <span>TEKNOFEST • ODTÜ • İZTECH</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
