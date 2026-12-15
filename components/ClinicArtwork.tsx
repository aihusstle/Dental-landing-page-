'use client';

import React from 'react';

export function DentalCareLogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="dc-tooth-outline" x1="14" y1="10" x2="50" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E88FF" />
          <stop offset="100%" stopColor="#0848B2" />
        </linearGradient>
        <linearGradient id="dc-swoosh" x1="10" y1="36" x2="54" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0B66E4" />
          <stop offset="60%" stopColor="#2AA0FF" />
          <stop offset="100%" stopColor="#72C9FF" />
        </linearGradient>
      </defs>
      {/* Stylized Tooth Outline */}
      <path
        d="M21.5 14C16.2 14 12.5 18.2 12.5 24C12.5 30.2 16 34.8 17.6 41.2C18.6 45.6 19.9 50.5 22.8 50.5C25.4 50.5 26.3 45.2 28 41.6C29.1 39.2 30.4 37.8 32 37.8C33.6 37.8 34.9 39.2 36 41.6C37.7 45.2 38.6 50.5 41.2 50.5C44.1 50.5 45.4 45.6 46.4 41.2C48 34.8 51.5 30.2 51.5 24C51.5 18.2 47.8 14 42.5 14C38.6 14 35.8 16.4 32 16.4C28.2 16.4 25.4 14 21.5 14Z"
        stroke="url(#dc-tooth-outline)"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#FFFFFF"
      />
      {/* Dynamic Care Swoosh Ribbon */}
      <path
        d="M11 33.5C18 42.5 32.5 43.5 44.5 32.5C48.5 28.8 52 24.5 54 21"
        stroke="url(#dc-swoosh)"
        strokeWidth="4.2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Subtle Shine Spark */}
      <circle cx="21.5" cy="22.5" r="2.2" fill="#5DB6FF" />
    </svg>
  );
}

export function OurPriorityScript() {
  return (
    <span className="block -mt-1">
      <span className="sr-only">Our Priority</span>
      <svg
        viewBox="0 0 218 48"
        className="h-[38px] w-auto overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="priority-grad" x1="0" y1="8" x2="205" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1B86FB" />
            <stop offset="55%" stopColor="#0D62D6" />
            <stop offset="100%" stopColor="#0744A6" />
          </linearGradient>
        </defs>
        <text
          x="2"
          y="36"
          fill="url(#priority-grad)"
          fontFamily="var(--font-display), Georgia, serif"
          fontStyle="italic"
          fontWeight="700"
          fontSize="33"
          letterSpacing="-0.5"
        >
          Our Priority
        </text>
      </svg>
    </span>
  );
}

export function ClinicMapArtwork() {
  return (
    <svg viewBox="0 0 380 128" className="w-full h-full object-cover" aria-hidden="true">
      <rect width="380" height="128" fill="#EEF3F9" />
      {/* Park greens */}
      <path d="M-5 8L68 -4L92 42L18 62Z" fill="#DCEBD4" />
      <path d="M276 82L385 64V134H260Z" fill="#DCEBD4" />
      <rect x="204" y="8" width="56" height="30" rx="6" fill="#E3EEDE" />
      {/* City blocks */}
      <rect x="98" y="10" width="64" height="40" rx="4" fill="#E1E8F2" />
      <rect x="270" y="8" width="84" height="42" rx="4" fill="#E1E8F2" />
      <rect x="28" y="72" width="82" height="42" rx="4" fill="#E1E8F2" />
      <rect x="142" y="76" width="96" height="42" rx="4" fill="#E1E8F2" />
      {/* Roads */}
      <path d="M-12 68L392 44" stroke="#FFFFFF" strokeWidth="11" />
      <path d="M-12 68L392 44" stroke="#F8E196" strokeWidth="4" opacity="0.72" />
      <path d="M114 -10L154 140" stroke="#FFFFFF" strokeWidth="9" />
      <path d="M250 -10L226 140" stroke="#FFFFFF" strokeWidth="8.5" />
      <path d="M26 0L60 136" stroke="#FFFFFF" strokeWidth="6" />
      <path d="M-5 112L385 98" stroke="#FFFFFF" strokeWidth="6" />
      {/* Labels */}
      <text x="48" y="61" fill="#73849A" fontSize="6.5" fontWeight="700" letterSpacing="0.5" transform="rotate(-4 48 61)">
        HEALTH STREET
      </text>
      <text x="148" y="96" fill="#73849A" fontSize="5.8" fontWeight="700" letterSpacing="0.4" transform="rotate(75 148 96)">
        MADISON AVE
      </text>
    </svg>
  );
}

export function LeafAccent({ flip = false, className = '' }: { flip?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 54 54"
      className={`w-9 h-9 pointer-events-none select-none drop-shadow-[0_3px_5px_rgba(45,105,22,0.18)] ${
        flip ? '-scale-x-100' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="dc-leaf-main" x1="8" y1="8" x2="46" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ADE87C" />
          <stop offset="55%" stopColor="#6BB83D" />
          <stop offset="100%" stopColor="#357416" />
        </linearGradient>
        <linearGradient id="dc-leaf-sub" x1="4" y1="12" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9CE06A" />
          <stop offset="100%" stopColor="#468923" />
        </linearGradient>
      </defs>
      <path d="M10 44C11 23 26 9 47 8C45 29 31 43 10 44Z" fill="url(#dc-leaf-main)" />
      <path d="M10 44C22 32 33 22 45 10" stroke="#E0F9CA" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M4 28C8 17 17 12 28 13C24 22 15 28 4 28Z" fill="url(#dc-leaf-sub)" opacity="0.96" />
    </svg>
  );
}
