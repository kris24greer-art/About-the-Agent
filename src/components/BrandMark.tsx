import React from 'react';

interface BrandMarkProps {
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="1"
      y="1"
      width="30"
      height="30"
      rx="7"
      fill="#0A0D12"
      stroke="rgba(255,255,255,0.22)"
      strokeWidth="1.5"
    />
    <path
      d="M11 9.5V22.5M11 16L19.5 9.5M14.8 13.2L20.8 22.5"
      stroke="#FFFFFF"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="22.5" cy="9.5" r="2.2" fill="#C25E2C" />
  </svg>
);

interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
  accent?: 'copper' | 'alpine';
}

export const Eyebrow: React.FC<EyebrowProps> = ({
  children,
  className = '',
  accent = 'copper',
}) => {
  const dotClass =
    accent === 'alpine'
      ? 'bg-[#38BDF8] shadow-[0_0_8px_rgba(56,189,248,0.7)]'
      : 'bg-[#C25E2C] shadow-[0_0_8px_rgba(194,94,44,0.7)]';
  const textClass = accent === 'alpine' ? 'text-[#38BDF8]' : 'text-[#E07A48]';

  return (
    <div
      className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] ${textClass} ${className}`}
    >
      <span className={`inline-block h-1.5 w-1.5 rounded-full ${dotClass}`} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
};
