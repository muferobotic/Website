import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin } from 'lucide-react';
import { COPY, Lang, TEAM_MEMBERS } from '../data/content';
import { HudBrackets, SectionHeader } from './HudBrackets';

interface TeamSectionProps {
  lang: Lang;
}

export const TeamSection: React.FC<TeamSectionProps> = ({ lang }) => {
  return (
    <section
      id="team"
      className="relative border-b border-[#2E2E34] bg-[#121212] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={COPY.team.eyebrow[lang]}
          title={COPY.team.title[lang]}
          subtitle={COPY.team.subtitle[lang]}
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member, idx) => {
            const isOrange = member.accent === 'orange';

            return (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="tech-card flex flex-col justify-between rounded-lg p-5"
              >
                <div>
                  {/* Stylized Telemetry Avatar Frame */}
                  <div className="relative mb-5 flex h-36 items-center justify-center overflow-hidden rounded border border-[#2E2E34] bg-[#121212] bg-blueprint-fine">
                    <HudBrackets color={member.accent} size="sm" />
                    <span className="absolute top-2.5 left-3 font-mono text-[10px] tracking-wider text-[#9CA3AF]">
                      {member.callsign}
                    </span>

                    {/* Geometric Monogram Ring */}
                    <div
                      className={`relative flex h-20 w-20 items-center justify-center rounded-full border-2 ${
                        isOrange
                          ? 'border-[#FF5722]/70 bg-[#FF5722]/10'
                          : 'border-[#38BDF8]/70 bg-[#38BDF8]/10'
                      }`}
                    >
                      <span className="font-display text-2xl font-bold tracking-tight text-[#EDEDED]">
                        {member.initials}
                      </span>
                      <span
                        className={`absolute -right-0.5 -bottom-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#121212] ${
                          isOrange ? 'bg-[#FF5722]' : 'bg-[#38BDF8]'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Role Badge in Ice Blue */}
                  <span className="inline-block rounded border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#38BDF8]">
                    {member.role[lang]}
                  </span>

                  {/* Name & Department */}
                  <h3 className="mt-3 font-display text-lg font-bold text-[#EDEDED]">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[#9CA3AF]">
                    {member.department[lang]}
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-[#9CA3AF]">
                    {member.focus[lang]}
                  </p>
                </div>

                {/* Social Links */}
                <div className="mt-5 flex items-center gap-2.5 border-t border-[#2E2E34] pt-4">
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${member.name} GitHub`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#2E2E34] bg-[#121212] text-[#9CA3AF] transition-colors hover:border-[#FF5722] hover:text-[#FF5722]"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${member.name} LinkedIn`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#2E2E34] bg-[#121212] text-[#9CA3AF] transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
