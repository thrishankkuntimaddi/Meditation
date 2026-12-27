import React from 'react';

/** The app logo: a ring with a four-point star, drawn in the current text colour. */
export const Logo: React.FC<{ size?: number; className?: string }> = ({ size = 28, className }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
    <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.6" />
    <path d="M16 9.6c.5 3.2 2.1 4.8 5.3 5.3-3.2.5-4.8 2.1-5.3 5.3-.5-3.2-2.1-4.8-5.3-5.3 3.2-.5 4.8-2.1 5.3-5.3z" fill="currentColor" />
  </svg>
);

/**
 * "Meditation" with "Powered by Poelys" underneath.
 *  - inline: small, for screen headers
 *  - stacked: large and centred, for onboarding and About
 */
const BrandMark: React.FC<{ variant?: 'inline' | 'stacked'; className?: string }> = ({ variant = 'inline', className = '' }) => {
  if (variant === 'stacked') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        <span className="w-[72px] h-[72px] rounded-[24px] bg-surface border border-line/15 flex items-center justify-center text-muted">
          <Logo size={40} />
        </span>
        <p className="mt-4 text-2xl font-light tracking-wide text-ink2">Meditation</p>
        <p className="mt-1 text-xs text-faint tracking-[0.08em]">Powered by <span className="font-medium text-muted">Poelys</span></p>
      </div>
    );
  }
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Logo size={22} className="text-muted flex-shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="text-[11px] font-medium uppercase tracking-eyebrow text-faint">Meditation</span>
        <span className="mt-1 text-[10px] tracking-[0.06em] text-faint">Powered by <span className="font-medium text-muted">Poelys</span></span>
      </span>
    </div>
  );
};

export default BrandMark;
