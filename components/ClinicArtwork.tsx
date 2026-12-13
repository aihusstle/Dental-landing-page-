'use client';

import React from 'react';

export function BrandToothEmblem({
  variant = 'light',
  size = 40,
}: {
  variant?: 'light' | 'dark';
  size?: number;
}) {
  const uid = variant === 'light' ? 'brand-light' : 'brand-dark';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0 drop-shadow-[0_4px_10px_rgba(0,102,204,0.28)]"
    >
      <defs>
        <linearGradient id={`${uid}-ring`} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={variant === 'light' ? '#F2F8FF' : '#2D599E'} />
          <stop offset="100%" stopColor={variant === 'light' ? '#9CC9FA' : '#0B2046'} />
        </linearGradient>
        <linearGradient id={`${uid}-tooth`} x1="18" y1="14" x2="46" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={variant === 'light' ? '#58AEFF' : '#FFFFFF'} />
          <stop offset="52%" stopColor={variant === 'light' ? '#0C6FE6' : '#DCEEFF'} />
          <stop offset="100%" stopColor={variant === 'light' ? '#0042A3' : '#8EBDF2'} />
        </linearGradient>
        <linearGradient id={`${uid}-gloss`} x1="21" y1="16" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="29.5" fill={`url(#${uid}-ring)`} stroke="#FFFFFF" strokeWidth="2.5" />
      <circle
        cx="32"
        cy="32"
        r="24.5"
        fill={variant === 'light' ? '#FFFFFF' : '#071B3E'}
        fillOpacity={variant === 'light' ? '0.94' : '0.9'}
      />
      <path
        d="M23.5 19C19.6 19 16.8 22.2 16.8 26.4C16.8 31 19.5 34.4 20.6 39.2C21.3 42.8 22.3 46.5 24.5 46.5C26.5 46.5 27.2 42.3 28.5 39.4C29.4 37.5 30.6 36.5 32 36.5C33.4 36.5 34.6 37.5 35.5 39.4C36.8 42.3 37.5 46.5 39.5 46.5C41.7 46.5 42.7 42.8 43.4 39.2C44.5 34.4 47.2 31 47.2 26.4C47.2 22.2 44.4 19 40.5 19C37.6 19 35.4 20.7 32 20.7C28.6 20.7 26.4 19 23.5 19Z"
        fill={`url(#${uid}-tooth)`}
      />
      <path
        d="M22.5 21.5C20.4 22.3 19.3 24.4 19.5 27.3C19.6 29.6 21 32.1 21.9 34.6C22.4 31.3 22.8 26.5 25.6 24C26.8 22.9 25 20.7 22.5 21.5Z"
        fill={`url(#${uid}-gloss)`}
      />
    </svg>
  );
}

export function AwaitsCalligraphy() {
  return (
    <span className="inline-block relative align-baseline ml-1.5">
      <span className="sr-only">Awaits!</span>
      <svg
        viewBox="0 0 154 52"
        className="inline-block h-[42px] w-auto -mt-2 drop-shadow-[0_2px_6px_rgba(11,102,228,0.18)]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="awaits-grad" x1="0" y1="8" x2="144" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1D88FF" />
            <stop offset="55%" stopColor="#0962D8" />
            <stop offset="100%" stopColor="#0647AD" />
          </linearGradient>
        </defs>
        <text
          x="4"
          y="40"
          fill="url(#awaits-grad)"
          fontFamily="var(--font-display), Georgia, serif"
          fontStyle="italic"
          fontWeight="700"
          fontSize="41"
          letterSpacing="-0.8"
        >
          Awaits!
        </text>
      </svg>
    </span>
  );
}

export function ToothTrustSolidIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="trust-tooth" x1="6" y1="4" x2="26" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#268BFF" />
          <stop offset="100%" stopColor="#0553C2" />
        </linearGradient>
      </defs>
      <path
        d="M10.8 4.5C7.8 4.5 5.5 7 5.5 10.5C5.5 14.2 7.6 17 8.5 21C9.1 23.9 9.9 27.5 11.7 27.5C13.3 27.5 13.8 24 14.8 21.5C15.3 20.2 15.6 19.6 16 19.6C16.4 19.6 16.7 20.2 17.2 21.5C18.2 24 18.7 27.5 20.3 27.5C22.1 27.5 22.9 23.9 23.5 21C24.4 17 26.5 14.2 26.5 10.5C26.5 7 24.2 4.5 21.2 4.5C19 4.5 17.4 5.8 16 5.8C14.6 5.8 13 4.5 10.8 4.5Z"
        fill="url(#trust-tooth)"
      />
      <path d="M9.6 7.4C8.1 8 7.5 9.8 7.8 11.8" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export function ClinicianTrustSolidIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="doc-solid" x1="6" y1="4" x2="26" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#268BFF" />
          <stop offset="100%" stopColor="#0553C2" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="9.5" r="4.5" fill="url(#doc-solid)" />
      <path
        d="M7 26.5C7 21.2 11 17.5 16 17.5C21 17.5 25 21.2 25 26.5C25 27.3 24.3 28 23.5 28H8.5C7.7 28 7 27.3 7 26.5Z"
        fill="url(#doc-solid)"
      />
      {/* Stethoscope collar detail */}
      <path
        d="M12.2 18.4V21.5C12.2 23.4 13.8 24.8 16 24.8C18.2 24.8 19.8 23.4 19.8 21.5V18.4"
        stroke="#FFFFFF"
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="19.8" cy="22.8" r="1.4" fill="#FFFFFF" />
    </svg>
  );
}

export function ExperienceLaurelBadge() {
  return (
    <div className="relative flex flex-col items-center justify-center w-[134px] h-[130px]">
      <svg viewBox="0 0 136 132" className="w-full h-full drop-shadow-[0_10px_22px_rgba(165,122,28,0.22)]" aria-hidden="true">
        <defs>
          <linearGradient id="seal-bg" x1="20" y1="12" x2="116" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="65%" stopColor="#FCF8EC" />
            <stop offset="100%" stopColor="#F2E4BE" />
          </linearGradient>
          <linearGradient id="lr-gold2" x1="16" y1="12" x2="120" y2="118" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFE89E" />
            <stop offset="48%" stopColor="#D49B2A" />
            <stop offset="100%" stopColor="#8C5E0C" />
          </linearGradient>
        </defs>
        {/* Rounded scalloped seal cushion */}
        <path
          d="M68 8C83 8 92 14 103 23C114 32 124 44 124 64C124 84 114 98 103 107C92 116 83 122 68 122C53 122 44 116 33 107C22 98 12 84 12 64C12 44 22 32 33 23C44 14 53 8 68 8Z"
          fill="url(#seal-bg)"
          stroke="#EAD69E"
          strokeWidth="1.5"
        />
        {/* Left & right curved laurel branches */}
        <path
          d="M46 104C22 94 12 70 17 45C21 26 33 15 48 11"
          stroke="url(#lr-gold2)"
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M90 104C114 94 124 70 119 45C115 26 103 15 88 11"
          stroke="url(#lr-gold2)"
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />
        {[
          'M23 81C15 78 14 70 20 66C24 70 26 77 23 81Z',
          'M17 63C9 59 9 52 17 49C21 54 21 59 17 63Z',
          'M19 44C13 39 15 32 22 30C25 36 23 41 19 44Z',
          'M28 28C24 22 28 16 35 16C36 22 32 26 28 28Z',
          'M113 81C121 78 122 70 116 66C112 70 110 77 113 81Z',
          'M119 63C127 59 127 52 119 49C115 54 115 59 119 63Z',
          'M117 44C123 39 121 32 114 30C111 36 113 41 117 44Z',
          'M108 28C112 22 108 16 101 16C100 22 104 26 108 28Z',
        ].map((d, i) => (
          <path key={i} d={d} fill="url(#lr-gold2)" />
        ))}
        {/* Gold ribbon crossover */}
        <path
          d="M42 101C54 109 82 109 94 101L88 111C77 116 59 116 48 111L42 101Z"
          fill="url(#lr-gold2)"
        />
        <path d="M68 6L70.4 11.4L76.4 12L71.8 16L73.2 21.8L68 18.6L62.8 21.8L64.2 16L59.6 12L65.6 11.4L68 6Z" fill="url(#lr-gold2)" />
      </svg>
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center pb-1">
        <div className="font-display text-[30px] font-bold leading-none text-[#122645] tabular-nums">15+</div>
        <div className="text-[11.5px] font-bold text-[#122645] leading-tight mt-0.5">Years</div>
        <div className="text-[9.5px] font-semibold text-[#6F5B32] leading-tight">of Experience</div>
      </div>
    </div>
  );
}

export function ClinicMapArtwork() {
  return (
    <svg viewBox="0 0 380 148" className="w-full h-full object-cover" aria-hidden="true">
      <rect width="380" height="148" fill="#F2F5F9" />
      <path d="M-5 8L68 -4L92 48L18 70Z" fill="#DFECD7" />
      <path d="M276 94L385 72V152H260Z" fill="#DFECD7" />
      <rect x="204" y="10" width="56" height="34" rx="6" fill="#E6F0E1" />
      <rect x="98" y="12" width="64" height="46" rx="4" fill="#E6EBF3" />
      <rect x="270" y="8" width="84" height="50" rx="4" fill="#E6EBF3" />
      <rect x="28" y="82" width="82" height="48" rx="4" fill="#E6EBF3" />
      <rect x="142" y="88" width="96" height="48" rx="4" fill="#E6EBF3" />
      <rect x="168" y="18" width="28" height="32" rx="3" fill="#EAEEF5" />
      {/* Roads */}
      <path d="M-12 77L392 50" stroke="#FFFFFF" strokeWidth="12" />
      <path d="M-12 77L392 50" stroke="#F8E196" strokeWidth="4.5" opacity="0.72" />
      <path d="M114 -10L154 160" stroke="#FFFFFF" strokeWidth="10" />
      <path d="M250 -10L226 160" stroke="#FFFFFF" strokeWidth="9" />
      <path d="M26 0L60 156" stroke="#FFFFFF" strokeWidth="6.5" />
      <path d="M-5 126L385 112" stroke="#FFFFFF" strokeWidth="6.5" />
      <text x="54" y="70" fill="#7D8C9F" fontSize="6.5" fontWeight="700" letterSpacing="0.5" transform="rotate(-4 54 70)">
        WELLNESS AVE
      </text>
      <text x="150" y="112" fill="#7D8C9F" fontSize="6" fontWeight="700" letterSpacing="0.4" transform="rotate(75 150 112)">
        MADISON ST
      </text>
      <text x="275" y="55" fill="#8B99AC" fontSize="5.8" fontWeight="600" transform="rotate(-4 275 55)">
        PARK PLAZA
      </text>
    </svg>
  );
}

export function LeafAccent({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 54 54"
      className={`w-10 h-10 pointer-events-none select-none drop-shadow-[0_4px_6px_rgba(45,105,22,0.22)] ${
        flip ? '-scale-x-100' : ''
      }`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="lf3d-main2" x1="8" y1="8" x2="46" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ADE87C" />
          <stop offset="55%" stopColor="#6BB83D" />
          <stop offset="100%" stopColor="#357416" />
        </linearGradient>
        <linearGradient id="lf3d-sub2" x1="4" y1="12" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9CE06A" />
          <stop offset="100%" stopColor="#468923" />
        </linearGradient>
      </defs>
      <path d="M10 44C11 23 26 9 47 8C45 29 31 43 10 44Z" fill="url(#lf3d-main2)" />
      <path d="M10 44C22 32 33 22 45 10" stroke="#E0F9CA" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M4 28C8 17 17 12 28 13C24 22 15 28 4 28Z" fill="url(#lf3d-sub2)" opacity="0.96" />
    </svg>
  );
}
