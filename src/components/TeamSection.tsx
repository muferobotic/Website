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
      className={`tech-card flex flex-col justify-between rounded-lg p-5 ${
        !isCobalt ? 'tech-card-cyan' : ''
      } ${className}`}
    >
      <div>
        {/* Stylized Telemetry Avatar Frame with #0EA5E9 Ring */}
        <div className="relative mb-5 flex h-32 items-center justify-center overflow-hidden rounded border border-[#1E3252] bg-[#070D19] bg-blueprint-fine">
          <HudBrackets color={member.accent} size="sm" />
          <span className="absolute top-2.5 left-3 font-mono text-[10px] tracking-wider text-[#94A3B8]">
            {member.callsign}
          </span>

          {/* Cobalt Ring Monogram Avatar */}
          <div className="relative flex h-18 w-18 items-center justify-center rounded-full border-2 border-[#0EA5E9] bg-[#0F1A2E] shadow-[0_0_24px_rgba(14,165,233,0.28)]">
            <span className="font-display text-xl font-bold tracking-tight text-[#F1F5F9]">
              {member.initials}
            </span>
            <span
              className={`absolute -right-0.5 -bottom-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#070D19] ${
                isCobalt ? 'bg-[#0EA5E9]' : 'bg-[#38BDF8]'
              }`}
            />
          </div>
        </div>

        {/* Role Badge in #38BDF8 */}
        <span className="inline-block rounded border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#38BDF8]">
          {member.role[lang]}
        </span>

        {/* Name & Department */}
        <h3 className="mt-3 font-display text-lg font-bold text-[#F1F5F9]">
          {member.name}
        </h3>
        <p className="mt-0.5 font-mono text-xs text-[#94A3B8]">
          {member.department[lang]}
        </p>

        <p className="mt-2.5 text-xs leading-relaxed text-[#94A3B8]">
          {member.focus[lang]}
        </p>
      </div>

      {/* Interactive GitHub & LinkedIn Links */}
      <div className="mt-5 flex items-center gap-2.5 border-t border-[#1E3252] pt-4">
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
    </motion.article>
  );
};

export const TeamSection: React.FC<TeamSectionProps> = ({ lang }) => {
  const tier1 = TEAM_MEMBERS.filter((m) => m.tier === 1);
  const tier2 = TEAM_MEMBERS.filter((m) => m.tier === 2);
  const tier3 = TEAM_MEMBERS.filter((m) => m.tier === 3);
  const tier4 = TEAM_MEMBERS.filter((m) => m.tier === 4);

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
          {/* Row 1: 1 Person (Centered Apex) */}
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

          {/* Row 2: 2 People (Centered Executive Row) */}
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

          {/* Row 3: 4 People (Technical Division Leads) */}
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

          {/* Row 4: 4 People (Team Captains & Club Operations) */}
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
        </div>
      </div>
    </section>
  );
};
