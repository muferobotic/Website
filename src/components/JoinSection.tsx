import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Cpu,
  Github,
  Instagram,
  Send,
  Sparkles,
  Wrench,
  Youtube,
  Compass,
  Users,
} from 'lucide-react';
import { COPY, INTEREST_TRACKS, Lang } from '../data/content';
import { SectionHeader } from './HudBrackets';

interface JoinSectionProps {
  lang: Lang;
}

const PERK_ICONS = [Wrench, Cpu, Compass, Users];

export const JoinSection: React.FC<JoinSectionProps> = ({ lang }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('Mechatronics Engineering');
  const [classYear, setClassYear] = useState('2nd Year');
  const [selectedTracks, setSelectedTracks] = useState<string[]>(['embedded', 'software']);
  const [trackError, setTrackError] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const toggleTrack = (id: string) => {
    setTrackError(false);
    setSelectedTracks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedTracks.length === 0) {
      setTrackError(true);
      return;
    }
    const refCode = `MUFE-26-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refCode);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setFullName('');
    setEmail('');
  };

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

          {/* Right Column: Interactive Dark Navy Form Card (#0F1A2E) */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-lg border border-[#1E3252] bg-[#0F1A2E] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45),0_0_28px_rgba(14,165,233,0.08)] sm:p-8">
              <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#0EA5E9] to-[#38BDF8]" />

              <div className="mb-6 flex items-center justify-between border-b border-[#1E3252] pb-4">
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#38BDF8]">
                    RECRUITMENT // FALL-2026
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#F1F5F9]">
                    {COPY.join.formTitle[lang]}
                  </h3>
                </div>
                <Sparkles className="h-5 w-5 text-[#38BDF8]" />
              </div>

              {submittedRef ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-lg border border-[#38BDF8]/45 bg-[#070D19] p-6 shadow-[0_0_24px_rgba(56,189,248,0.12)]"
                >
                  <div className="flex items-center gap-3 text-[#38BDF8]">
                    <CheckCircle2 className="h-6 w-6 shrink-0" />
                    <span className="font-mono text-xs font-bold tracking-wider">
                      {COPY.join.successBannerTitle[lang]}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#F1F5F9]">
                    {COPY.join.successBannerText[lang]}
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-2 rounded border border-[#1E3252] bg-[#0F1A2E] p-3.5 font-mono text-xs sm:grid-cols-2">
                    <div>
                      <span className="text-[#94A3B8]">REF ID: </span>
                      <span className="font-bold text-[#38BDF8]">{submittedRef}</span>
                    </div>
                    <div>
                      <span className="text-[#94A3B8]">APPLICANT: </span>
                      <span className="text-[#F1F5F9]">{fullName}</span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-[#94A3B8]">TRACKS: </span>
                      <span className="text-[#0EA5E9]">
                        {selectedTracks
                          .map(
                            (id) =>
                              INTEREST_TRACKS.find((t) => t.id === id)?.label[lang],
                          )
                          .join(' • ')}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-5 rounded border border-[#1E3252] bg-[#0F1A2E] px-4 py-2 font-mono text-xs font-semibold text-[#F1F5F9] transition-colors hover:border-[#0EA5E9] hover:text-[#38BDF8] cursor-pointer"
                  >
                    {COPY.join.resetFormBtn[lang]}
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-1.5 block font-mono text-[11px] text-[#94A3B8] uppercase"
                      >
                        {COPY.join.fullName[lang]} *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={lang === 'en' ? 'e.g. Deniz Arslan' : 'Örn. Deniz Arslan'}
                        className="w-full rounded border border-[#1E3252] bg-[#070D19] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder-[#94A3B8]/50 focus:border-[#0EA5E9] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="univEmail"
                        className="mb-1.5 block font-mono text-[11px] text-[#94A3B8] uppercase"
                      >
                        {COPY.join.email[lang]} *
                      </label>
                      <input
                        id="univEmail"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="deniz.arslan@marun.edu.tr"
                        className="w-full rounded border border-[#1E3252] bg-[#070D19] px-3.5 py-2.5 text-sm text-[#F1F5F9] placeholder-[#94A3B8]/50 focus:border-[#0EA5E9] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="department"
                        className="mb-1.5 block font-mono text-[11px] text-[#94A3B8] uppercase"
                      >
                        {COPY.join.department[lang]}
                      </label>
                      <select
                        id="department"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="w-full rounded border border-[#1E3252] bg-[#070D19] px-3.5 py-2.5 text-sm text-[#F1F5F9] focus:border-[#0EA5E9] focus:outline-none"
                      >
                        <option value="Mechatronics Engineering">
                          {lang === 'en' ? 'Mechatronics Engineering' : 'Mekatronik Mühendisliği'}
                        </option>
                        <option value="Electrical & Electronics Engineering">
                          {lang === 'en'
                            ? 'Electrical & Electronics Engineering'
                            : 'Elektrik-Elektronik Mühendisliği'}
                        </option>
                        <option value="Computer Engineering">
                          {lang === 'en' ? 'Computer Engineering' : 'Bilgisayar Mühendisliği'}
                        </option>
                        <option value="Mechanical Engineering">
                          {lang === 'en' ? 'Mechanical Engineering' : 'Makine Mühendisliği'}
                        </option>
                        <option value="Industrial Engineering">
                          {lang === 'en' ? 'Industrial Engineering' : 'Endüstri Mühendisliği'}
                        </option>
                        <option value="Other Engineering">
                          {lang === 'en' ? 'Other Engineering Dept.' : 'Diğer Mühendislik Bölümleri'}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="classYear"
                        className="mb-1.5 block font-mono text-[11px] text-[#94A3B8] uppercase"
                      >
                        {COPY.join.classYear[lang]}
                      </label>
                      <select
                        id="classYear"
                        value={classYear}
                        onChange={(e) => setClassYear(e.target.value)}
                        className="w-full rounded border border-[#1E3252] bg-[#070D19] px-3.5 py-2.5 text-sm text-[#F1F5F9] focus:border-[#0EA5E9] focus:outline-none"
                      >
                        <option value="Prep">{lang === 'en' ? 'Prep Year' : 'Hazırlık'}</option>
                        <option value="1st Year">{lang === 'en' ? '1st Year' : '1. Sınıf'}</option>
                        <option value="2nd Year">{lang === 'en' ? '2nd Year' : '2. Sınıf'}</option>
                        <option value="3rd Year">{lang === 'en' ? '3rd Year' : '3. Sınıf'}</option>
                        <option value="4th Year">{lang === 'en' ? '4th Year' : '4. Sınıf'}</option>
                        <option value="Graduate">
                          {lang === 'en' ? 'MSc / PhD' : 'Yüksek Lisans / Doktora'}
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Interactive Multi-Select Track Pills (Highlight in #0EA5E9) */}
                  <div>
                    <span className="mb-2.5 block font-mono text-[11px] text-[#94A3B8] uppercase">
                      {COPY.join.tracksLabel[lang]}
                    </span>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {INTEREST_TRACKS.map((track) => {
                        const active = selectedTracks.includes(track.id);
                        return (
                          <button
                            key={track.id}
                            type="button"
                            onClick={() => toggleTrack(track.id)}
                            aria-pressed={active}
                            className={`flex items-center justify-between rounded border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                              active
                                ? 'border-[#0EA5E9] bg-[#0EA5E9] text-[#070D19] shadow-[0_0_18px_rgba(14,165,233,0.35)]'
                                : 'border-[#1E3252] bg-[#070D19] text-[#94A3B8] hover:border-[#38BDF8]/60 hover:text-[#F1F5F9]'
                            }`}
                          >
                            <span className="text-sm font-semibold">{track.label[lang]}</span>
                            <span
                              className={`font-mono text-[10px] font-bold ${
                                active ? 'text-[#070D19]/85' : 'text-[#38BDF8]/80'
                              }`}
                            >
                              {track.tag}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {trackError && (
                      <p className="mt-2 font-mono text-xs text-[#38BDF8]">
                        {COPY.join.validationTrack[lang]}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn-cobalt inline-flex w-full items-center justify-center gap-2 rounded px-6 py-3.5 font-display text-sm font-bold tracking-wider uppercase cursor-pointer"
                  >
                    <Send className="h-4 w-4 stroke-[2.5]" />
                    {COPY.join.submitBtn[lang]}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
