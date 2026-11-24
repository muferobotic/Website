import React from 'react';

interface HudBracketsProps {
  color?: 'orange' | 'blue' | 'mixed';
  size?: 'sm' | 'md';
}

export const HudBrackets: React.FC<HudBracketsProps> = ({
  color = 'mixed',
  size = 'md',
}) => {
  const dim = size === 'sm' ? 'h-3 w-3' : 'h-4 w-4';
  const topColor =
    color === 'blue' ? 'border-[#38BDF8]' : 'border-[#FF5722]';
  const bottomColor =
    color === 'orange' ? 'border-[#FF5722]' : 'border-[#38BDF8]';

  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2 left-2 ${dim} border-t-2 border-l-2 ${topColor} z-10`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2 right-2 ${dim} border-t-2 border-r-2 ${bottomColor} z-10`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2 left-2 ${dim} border-b-2 border-l-2 ${bottomColor} z-10`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2 right-2 ${dim} border-b-2 border-r-2 ${topColor} z-10`}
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
    <div className="mb-3 inline-flex items-center gap-2 rounded border border-[#2E2E34] bg-[#1F1F23]/90 px-3 py-1 font-mono text-xs font-medium tracking-wider text-[#38BDF8]">
      <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
      {eyebrow}
    </div>
    <h2 className="font-display text-3xl font-bold tracking-tight text-[#EDEDED] uppercase sm:text-4xl">
      {title}
    </h2>
    <p className="mt-3 text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
      {subtitle}
    </p>
  </div>
);
