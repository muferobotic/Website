import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin } from 'lucide-react';
import { COPY, Lang, TEAM_MEMBERS, TeamMember } from '../data/content';
import { HudBrackets, SectionHeader } from './HudBrackets';

interface TeamSectionProps {
  lang: Lang;
}

const MemberCard: React.FC<{
  member: TeamMember;
  lang: Lang;
  delay: number;
  className?: string;
}> = ({ member, lang, delay, className = '' }) => {
  const isCobalt = member.accent === 'cobalt';

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay }}
      className={`tech-card group flex flex-col justify-between rounded-lg p-4 sm:p-5 ${
        !isCobalt ? 'tech-card-cyan' : ''
      } ${className}`}
    >
      <div>
        {/* HUD-Framed Member Portrait */}
        <div className="relative mb-4 aspect-square w-full overflow-hidden rounded border border-[#1E3252] bg-[#070D19] ring-1 ring-[#0EA5E9]/30 transition-all duration-300 group-hover:ring-[#0EA5E9]/70">
          <HudBrackets color={member.accent} size="sm" />
          <img
            src={member.photo}
            alt={member.name}
            loading="lazy"
            style={{ objectPosition: member.photoPosition ?? 'center' }}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#070D19]/90 via-[#070D19]/30 to-transparent" />
          <span className="absolute bottom-2 left-2.5 rounded border border-[#1E3252] bg-[#070D19]/85 px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#94A3B8] backdrop-blur-sm">
            {member.callsign}
          </span>
        </div>

        {/* Role Badge in #38BDF8 */}
        <span className="inline-block rounded border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#38BDF8]">
          {member.role[lang]}
        </span>

        {/* Name */}
        <h3 className="mt-2.5 font-display text-lg leading-snug font-bold text-[#F1F5F9]">
          {member.name}
        </h3>
      </div>

      {/* Interactive GitHub & LinkedIn Links */}
      <div className="mt-4 flex items-center justify-between border-t border-[#1E3252] pt-3.5">
        <span className="font-mono text-[10px] tracking-wider text-[#94A3B8]">
          MUFE ROBOTICS
        </span>
        <div className="flex items-center gap-2">
          <a
            href={member.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`${member.name} GitHub`}
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#1E3252] bg-[#070D19] text-[#94A3B8] transition-colors hover:border-[#0EA5E9] hover:text-[#38BDF8]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={member.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label={`${member.name} LinkedIn`}
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#1E3252] bg-[#070D19] text-[#94A3B8] transition-colors hover:border-[#0EA5E9] hover:text-[#38BDF8]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.article>
  );
};

export const TeamSection: React.FC<TeamSectionProps> = ({ lang }) => {
  const tier1 = TEAM_MEMBERS.filter((m) => m.tier === 1);
  const tier2 = TEAM_MEMBERS.filter((m) => m.tier === 2);
  const tier3 = TEAM_MEMBERS.filter((m) => m.tier === 3);
  const tier4 = TEAM_MEMBERS.filter((m) => m.tier === 4);
  const tier5 = TEAM_MEMBERS.filter((m) => m.tier === 5);

  return (
    <section
      id="team"
      className="relative border-b border-[#1E3252] bg-[#070D19] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={COPY.team.eyebrow[lang]}
          title={COPY.team.title[lang]}
          subtitle={COPY.team.subtitle[lang]}
        />

        {/* Pyramid Hierarchy: 1 -> 2 -> 4 -> 4 (11 Members) */}
        <div className="flex flex-col">
          {/* Row 1: 1 Person (Kulüp Başkanı — Centered Apex) */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-8">
            {tier1.map((member) => (
              <MemberCard
                key={member.id}
                member={member}
                lang={lang}
                delay={0}
                className="sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-sm lg:col-span-2 lg:col-start-4 lg:max-w-none"
              />
            ))}
          </div>

          {/* Cobalt Telemetry Connector (1 -> 2) */}
          <div
            aria-hidden="true"
            className="hidden lg:flex lg:flex-col lg:items-center"
          >
            <div className="h-6 w-px bg-[#0EA5E9]/50" />
            <div className="h-px w-[25%] bg-[#1E3252]" />
            <div className="flex w-[25%] justify-between">
              <div className="h-5 w-px bg-[#0EA5E9]/50" />
              <div className="h-5 w-px bg-[#0EA5E9]/50" />
            </div>
          </div>

          {/* Row 2: 2 People (Başkan Yardımcısı & Genel Sekreter) */}
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-0 lg:grid-cols-8">
            {tier2.map((member, idx) => (
              <MemberCard
                key={member.id}
                member={member}
                lang={lang}
                delay={0.08 + idx * 0.06}
                className={
                  idx === 0
                    ? 'lg:col-span-2 lg:col-start-3'
                    : 'lg:col-span-2 lg:col-start-5'
                }
              />
            ))}
          </div>

          {/* Cobalt Telemetry Connector (2 -> 4) */}
          <div
            aria-hidden="true"
            className="hidden lg:flex lg:flex-col lg:items-center"
          >
            <div className="flex w-[25%] justify-between">
              <div className="h-5 w-px bg-[#0EA5E9]/50" />
              <div className="h-5 w-px bg-[#0EA5E9]/50" />
            </div>
            <div className="h-px w-[75%] bg-[#1E3252]" />
            <div className="grid w-full grid-cols-4 gap-6">
              <div className="flex justify-center">
                <div className="h-5 w-px bg-[#0EA5E9]/50" />
              </div>
              <div className="flex justify-center">
                <div className="h-5 w-px bg-[#0EA5E9]/50" />
              </div>
              <div className="flex justify-center">
                <div className="h-5 w-px bg-[#0EA5E9]/50" />
              </div>
              <div className="flex justify-center">
                <div className="h-5 w-px bg-[#0EA5E9]/50" />
              </div>
            </div>
          </div>

          {/* Row 3: 4 People */}
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-0 lg:grid-cols-4">
            {tier3.map((member, idx) => (
              <MemberCard
                key={member.id}
                member={member}
                lang={lang}
                delay={0.14 + idx * 0.05}
              />
            ))}
          </div>

          {/* Row 4: 4 People */}
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tier4.map((member, idx) => (
              <MemberCard
                key={member.id}
                member={member}
                lang={lang}
                delay={0.22 + idx * 0.05}
              />
            ))}
          </div>

          {/* Row 5: 4 People (Sponsorluk & Sosyal Medya) */}
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tier5.map((member, idx) => (
              <MemberCard
                key={member.id}
                member={member}
                lang={lang}
                delay={0.28 + idx * 0.05}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
