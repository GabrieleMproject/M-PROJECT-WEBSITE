import React, { useId } from 'react';

export function CondoFastIcon({ size = 48, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const idWL = `${uid}-wl`;
  const idWD = `${uid}-wd`;
  const idWH = `${uid}-wh`;
  const idSF = `${uid}-sf`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`condofast-icon ${className}`}
      style={{ overflow: 'visible' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={idWL} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>

        <linearGradient id={idWD} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1d4ed8" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>

        <linearGradient id={idWH} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>

        <linearGradient id={idSF} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#60a5fa" />
        </linearGradient>
      </defs>

      <g className="tower-left">
        <path d="M 20 55 L 35 63 L 35 85 L 20 77 Z" fill={`url(#${idWD})`} />
        <path d="M 35 63 L 50 55 L 50 77 L 35 85 Z" fill={`url(#${idWL})`} />
        <path d="M 20 55 L 35 47 L 50 55 L 35 63 Z" fill={`url(#${idWH})`} />
        <g fill="#e0f2fe" opacity="0.95">
          <path d="M 23 63 L 26 64.6 L 26 68.6 L 23 67 Z" opacity="0.9" fill="#38bdf8" />
          <path d="M 28 65.7 L 31 67.3 L 31 71.3 L 28 69.7 Z" opacity="0.5" />
        </g>
      </g>

      <g className="tower-center">
        <path d="M 38 38 L 53 46 L 53 78 L 38 70 Z" fill={`url(#${idWD})`} />
        <path d="M 53 46 L 68 38 L 68 70 L 53 78 Z" fill={`url(#${idWL})`} />
        <path d="M 38 38 L 53 30 L 68 38 L 53 46 Z" fill={`url(#${idWH})`} opacity="0.95" />
        <g fill="#e0f2fe" opacity="0.95">
          <path d="M 41 46 L 44 47.6 L 44 51.6 L 41 50 Z" opacity="0.9" />
          <path d="M 46 48.7 L 49 50.3 L 49 54.3 L 46 52.7 Z" opacity="0.45" />
          <path d="M 41 54 L 44 55.6 L 44 59.6 L 41 58 Z" opacity="0.8" fill="#38bdf8" />
          <path d="M 46 56.7 L 49 58.3 L 49 62.3 L 46 60.7 Z" opacity="0.9" />
        </g>
      </g>

      <g className="tower-right">
        <path d="M 56 25 L 71 33 L 71 68 L 56 60 Z" fill={`url(#${idWD})`} />
        <path d="M 71 33 L 86 25 L 86 60 L 71 68 Z" fill={`url(#${idWL})`} />
        <path d="M 56 25 L 71 17 L 86 25 L 71 33 Z" fill={`url(#${idWH})`} opacity="0.9" />
        <g fill="#e0f2fe" opacity="0.95">
          <path d="M 59 33 L 62 34.6 L 62 38.6 L 59 37 Z" opacity="0.9" />
          <path d="M 64 35.7 L 67 37.3 L 67 41.3 L 64 39.7 Z" opacity="0.4" />
          <path d="M 59 41 L 62 42.6 L 62 46.6 L 59 45 Z" opacity="0.8" fill="#38bdf8" />
          <path d="M 64 43.7 L 67 45.3 L 67 49.3 L 64 47.7 Z" opacity="0.9" />
          <path d="M 59 49 L 62 50.6 L 62 54.6 L 59 53 Z" opacity="0.5" />
          <path d="M 64 51.7 L 67 53.3 L 67 57.3 L 64 55.7 Z" opacity="0.85" />
        </g>
      </g>

      <path
        d="M 12 73 C 32 93, 68 93, 88 53"
        stroke={`url(#${idSF})`}
        strokeWidth="4.5"
        strokeLinecap="round"
        className="smart-flow-line"
      />

      <g className="fly-sheet sheet-1" style={{ opacity: 0 }}>
        <path d="M 36.5 52 L 42 52 L 44 54 L 44 62 L 36.5 62 Z" fill="#ffffff" stroke="#2563eb" strokeWidth="0.4" />
        <path d="M 42 52 L 42 54 L 44 54 Z" fill="#cbd5e1" stroke="#2563eb" strokeWidth="0.4" />
      </g>

      <g className="fly-sheet sheet-2" style={{ opacity: 0 }}>
        <path d="M 44 48.7 L 49.5 48.7 L 51.5 50.7 L 51.5 58.7 L 44 58.7 Z" fill="#ffffff" stroke="#06b6d4" strokeWidth="0.4" />
        <path d="M 49.5 48.7 L 49.5 50.7 L 51.5 50.7 Z" fill="#cbd5e1" stroke="#06b6d4" strokeWidth="0.4" />
      </g>

      <g className="fly-sheet sheet-3" style={{ opacity: 0 }}>
        <path d="M 54.5 33 L 60 33 L 62 35 L 62 43 L 54.5 43 Z" fill="#ffffff" stroke="#2563eb" strokeWidth="0.4" />
        <path d="M 60 33 L 60 35 L 62 35 Z" fill="#cbd5e1" stroke="#2563eb" strokeWidth="0.4" />
      </g>
    </svg>
  );
}

export default function CondoFastLogo({ size = 44, theme = 'light', showText = true, className = '' }) {
  const isDark = theme === 'dark';
  return (
    <div
      className={`condofast-logo-container inline-flex items-center gap-2.5 select-none ${className}`}
      style={{ '--logo-size': `${size}px` }}
    >
      <CondoFastIcon size={size} />
      {showText && (
        <span className="font-sans text-2xl font-extrabold tracking-tight">
          <span className={isDark ? 'text-white' : 'text-[#0F172A]'}>Condo</span>
          <span className={isDark ? 'text-[#38BDF8]' : 'text-[#2563EB]'}>FAST</span>
        </span>
      )}
    </div>
  );
}
