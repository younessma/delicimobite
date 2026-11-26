import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export function BrandLogo({ variant = 'light', size = 'md' }: BrandLogoProps) {
  const textColor = variant === 'dark' ? 'text-[#FFF8F0]' : 'text-[#171717]';
  const accentText = 'text-[#FF6B35]';
  const iconBox = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span
        className={`${iconBox} relative flex items-center justify-center rounded-xl bg-[#171717] text-[#FFF8F0] border border-[#FF6B35]/30 shadow-sm shrink-0`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6"
        >
          {/* Smartphone frame silhouette */}
          <rect
            x="7"
            y="4"
            width="22"
            height="28"
            rx="5.5"
            stroke="#FFF8F0"
            strokeWidth="2"
          />
          {/* Top speaker notch */}
          <path
            d="M15 7.2H21"
            stroke="#FFC857"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Culinary cloche dome inside screen */}
          <path
            d="M11.5 21.5C11.5 17.9101 14.4101 15 18 15C21.5899 15 24.5 17.9101 24.5 21.5H11.5Z"
            fill="#FF6B35"
          />
          {/* Cloche handle & serving plate */}
          <circle cx="18" cy="13.2" r="1.4" fill="#FFC857" />
          <path
            d="M10.5 24.2H25.5"
            stroke="#FFF8F0"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span
        className={`font-display font-bold tracking-tight ${
          size === 'sm' ? 'text-lg' : 'text-xl'
        } ${textColor}`}
      >
        Delici<span className={accentText}>Mobite</span>
      </span>
    </span>
  );
}
