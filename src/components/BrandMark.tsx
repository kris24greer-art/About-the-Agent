import React from 'react';

interface BrandMarkProps {
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'w-6 h-6' }) => {
  return (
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
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.25"
      />
      <path
        d="M9.5 8.5V23.5M9.5 16L17.5 8.5M13.5 12.25L22.5 23.5"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="22.5" cy="9.5" r="2.4" fill="#C25E2C" />
    </svg>
  );
};

interface EyebrowProps {
  label: string;
  align?: 'left' | 'center';
  className?: string;
}

export const Eyebrow: React.FC<EyebrowProps> = ({
  label,
  align = 'left',
  className = '',
}) => {
  return (
    <div
      className={`inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#A1A1AA] ${
        align === 'center' ? 'justify-center' : 'justify-start'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className="text-[8px] leading-none text-[#C25E2C]"
      >
        ●
      </span>
      <span>{label}</span>
    </div>
  );
};
