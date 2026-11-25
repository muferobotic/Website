import React from 'react';

interface HudBracketsProps {
  color?: 'cobalt' | 'cyan' | 'mixed';
  size?: 'sm' | 'md';
}

export const HudBrackets: React.FC<HudBracketsProps> = ({
  color = 'cyan',
  size = 'md',
}) => {
  const dim = size === 'sm' ? 'h-3 w-3' : 'h-4 w-4';
  const primaryColor =
    color === 'cobalt' ? 'border-[#0EA5E9]' : 'border-[#38BDF8]';
  const secondaryColor =
    color === 'mixed' ? 'border-[#0EA5E9]' : primaryColor;

  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2 left-2 ${dim} z-10 border-t-2 border-l-2 ${primaryColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2 right-2 ${dim} z-10 border-t-2 border-r-2 ${secondaryColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2 left-2 ${dim} z-10 border-b-2 border-l-2 ${secondaryColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2 right-2 ${dim} z-10 border-b-2 border-r-2 ${primaryColor}`}
      />
    </>
  );
};

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
}) => (
  <div className="mb-12 max-w-3xl">
    <div className="mb-3 inline-flex items-center gap-2 rounded border border-[#1E3252] bg-[#0F1A2E]/90 px-3 py-1 font-mono text-xs font-medium tracking-wider text-[#38BDF8]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
      {eyebrow}
    </div>
    <h2 className="font-display text-3xl font-bold tracking-tight text-[#F1F5F9] uppercase sm:text-4xl">
      {title}
    </h2>
    <p className="mt-3 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
      {subtitle}
    </p>
  </div>
);
