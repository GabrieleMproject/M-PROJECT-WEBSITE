import React, { useId } from 'react';

// Official M Project S.r.l. double-peak monogram geometry (exact paths from logo.svg)
const MONOGRAM_LEFT =
  'M 8.09 591.50 L 309.18 70.00 A 76.00 76.00 0 0 1 440.82 70.00 L 535.50 234.00 L 488.16 316.00 L 385.39 142.00 A 12.00 12.00 0 0 0 364.61 142.00 L 159.43 512.00 L 218.93 512.00 L 371.35 248.00 L 416.38 326.00 L 263.09 591.50 Z';

const MONOGRAM_RIGHT =
  'M 441.54 492.00 L 685.18 70.00 A 76.00 76.00 0 0 1 816.82 70.00 L 1117.91 591.50 L 862.91 591.50 L 709.62 326.00 L 754.65 248.00 L 907.07 512.00 L 966.57 512.00 L 761.39 142.00 A 12.00 12.00 0 0 0 740.61 142.00 L 538.54 492.00 Z';

export default function BrandVisual({ variant = 'hero', className = '' }) {
  const uid = useId().replace(/:/g, '');

  if (variant === 'watermark') {
    return (
      <svg
        viewBox="0 0 1200 660"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <defs>
          <linearGradient id={`${uid}-wm-fill`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.11" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.045" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.01" />
          </linearGradient>
          <linearGradient id={`${uid}-wm-facet`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <polygon points="360,0 1200,0 1200,520 680,660" fill={`url(#${uid}-wm-facet)`} />
        <line x1="360" y1="0" x2="680" y2="660" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1.2" />
        <line x1="780" y1="0" x2="1200" y2="390" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />

        <g transform="translate(88, 44) scale(0.92)">
          <path d={MONOGRAM_LEFT} fill={`url(#${uid}-wm-fill)`} />
          <path d={MONOGRAM_RIGHT} fill={`url(#${uid}-wm-fill)`} />
        </g>
      </svg>
    );
  }

  if (variant === 'backdrop') {
    return (
      <svg
        viewBox="0 0 1440 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <defs>
          <linearGradient id={`${uid}-bd-plane`} x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#16375A" stopOpacity="0.045" />
            <stop offset="100%" stopColor="#16375A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`${uid}-bd-mark`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#16375A" stopOpacity="0.065" />
            <stop offset="100%" stopColor="#16375A" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        <polygon points="740,0 1440,0 1440,520 980,520" fill={`url(#${uid}-bd-plane)`} />
        <line x1="740" y1="0" x2="980" y2="520" stroke="#16375A" strokeOpacity="0.07" strokeWidth="1" />
        <line x1="1060" y1="0" x2="1440" y2="290" stroke="#16375A" strokeOpacity="0.05" strokeWidth="1" />

        <g transform="translate(830, 38) scale(0.56)">
          <path d={MONOGRAM_LEFT} fill={`url(#${uid}-bd-mark)`} />
          <path d={MONOGRAM_RIGHT} fill={`url(#${uid}-bd-mark)`} />
        </g>
      </svg>
    );
  }

  // Default: bespoke architectural sculptural composition for Hero
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden rounded-3xl border border-[#DCE4EE] bg-white shadow-[0_24px_70px_-32px_rgba(22,55,90,0.22)] ${className}`}
    >
      <svg
        viewBox="0 0 640 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full h-auto"
      >
        <defs>
          {/* Architectural porcelain canvas */}
          <linearGradient id={`${uid}-canvas`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="52%" stopColor="#F5F8FC" />
            <stop offset="100%" stopColor="#E9F0F8" />
          </linearGradient>

          {/* Soft ambient halo behind peaks */}
          <radialGradient id={`${uid}-halo`} cx="54%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#16375A" stopOpacity="0.11" />
            <stop offset="58%" stopColor="#16375A" stopOpacity="0.035" />
            <stop offset="100%" stopColor="#16375A" stopOpacity="0" />
          </radialGradient>

          {/* Crystalline light facets inspired by M Project abstract architecture */}
          <linearGradient id={`${uid}-facet-a`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#16375A" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#16375A" stopOpacity="0.01" />
          </linearGradient>

          <linearGradient id={`${uid}-facet-b`} x1="100%" y1="0%" x2="10%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#DCE7F3" stopOpacity="0.18" />
          </linearGradient>

          <linearGradient id={`${uid}-facet-c`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0E243D" stopOpacity="0.075" />
            <stop offset="100%" stopColor="#16375A" stopOpacity="0" />
          </linearGradient>

          {/* Primary sculptural monogram material */}
          <linearGradient id={`${uid}-peak-left`} x1="12%" y1="4%" x2="88%" y2="96%">
            <stop offset="0%" stopColor="#255485" />
            <stop offset="48%" stopColor="#16375A" />
            <stop offset="100%" stopColor="#0D2239" />
          </linearGradient>

          <linearGradient id={`${uid}-peak-right`} x1="8%" y1="0%" x2="94%" y2="100%">
            <stop offset="0%" stopColor="#1D4772" />
            <stop offset="55%" stopColor="#16375A" />
            <stop offset="100%" stopColor="#0B1D33" />
          </linearGradient>

          {/* Frosted glass back echo layer */}
          <linearGradient id={`${uid}-echo`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#16375A" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#16375A" stopOpacity="0.03" />
          </linearGradient>

          {/* Soft ground reflection */}
          <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0E243D" stopOpacity="0.16" />
            <stop offset="65%" stopColor="#0E243D" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#0E243D" stopOpacity="0" />
          </radialGradient>

          <clipPath id={`${uid}-frame-clip`}>
            <rect x="0" y="0" width="640" height="520" rx="24" />
          </clipPath>
        </defs>

        <g clipPath={`url(#${uid}-frame-clip)`}>
          {/* Base porcelain field */}
          <rect x="0" y="0" width="640" height="520" fill={`url(#${uid}-canvas)`} />

          {/* Architectural crystalline light planes */}
          <polygon points="0,0 388,0 186,520 0,520" fill={`url(#${uid}-facet-a)`} />
          <polygon points="388,0 640,0 640,356 264,230" fill={`url(#${uid}-facet-b)`} />
          <polygon points="264,230 640,356 640,520 186,520" fill={`url(#${uid}-facet-c)`} />

          {/* Luminous ambient focal halo */}
          <ellipse cx="332" cy="252" rx="260" ry="200" fill={`url(#${uid}-halo)`} />

          {/* Precision geometric light lines (pure architectural construction) */}
          <line x1="388" y1="0" x2="186" y2="520" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.2" />
          <line x1="264" y1="230" x2="640" y2="356" stroke="#16375A" strokeOpacity="0.09" strokeWidth="1" />
          <line x1="0" y1="398" x2="640" y2="122" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="1" />

          {/* Subtle architectural horizon circle */}
          <circle
            cx="320"
            cy="262"
            r="196"
            stroke="#16375A"
            strokeOpacity="0.07"
            strokeWidth="1"
          />
          <circle
            cx="320"
            cy="262"
            r="148"
            stroke="#FFFFFF"
            strokeOpacity="0.8"
            strokeWidth="1"
          />

          {/* Ground contact shadow under sculptural monogram */}
          <ellipse cx="322" cy="396" rx="190" ry="18" fill={`url(#${uid}-shadow)`} />

          {/* Depth Layer 1: translucent architectural echo */}
          <g transform="translate(132, 134) scale(0.375)">
            <path d={MONOGRAM_LEFT} fill={`url(#${uid}-echo)`} />
            <path d={MONOGRAM_RIGHT} fill={`url(#${uid}-echo)`} />
          </g>

          {/* Depth Layer 2: crisp inner porcelain halo plane */}
          <g transform="translate(115, 148) scale(0.375)">
            <path
              d={MONOGRAM_LEFT}
              fill="#FFFFFF"
              fillOpacity="0.72"
              stroke="#FFFFFF"
              strokeWidth="4"
            />
            <path
              d={MONOGRAM_RIGHT}
              fill="#FFFFFF"
              fillOpacity="0.72"
              stroke="#FFFFFF"
              strokeWidth="4"
            />
          </g>

          {/* Primary Layer: Sculptural M Project Monogram in exact #16375A navy */}
          <g transform="translate(106, 140) scale(0.375)">
            <path
              d={MONOGRAM_LEFT}
              fill={`url(#${uid}-peak-left)`}
              stroke="#FFFFFF"
              strokeOpacity="0.22"
              strokeWidth="3"
            />
            <path
              d={MONOGRAM_RIGHT}
              fill={`url(#${uid}-peak-right)`}
              stroke="#FFFFFF"
              strokeOpacity="0.22"
              strokeWidth="3"
            />
          </g>

          {/* Fine inner rim border for glass-plaque finish */}
          <rect
            x="16"
            y="16"
            width="608"
            height="488"
            rx="16"
            stroke="#FFFFFF"
            strokeOpacity="0.7"
            strokeWidth="1"
          />
        </g>
      </svg>
    </div>
  );
}
