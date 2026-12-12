import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// Official M Project S.r.l. double-peak monogram geometry (exact paths from logo.svg)
const MONOGRAM_LEFT =
  'M 8.09 591.50 L 309.18 70.00 A 76.00 76.00 0 0 1 440.82 70.00 L 535.50 234.00 L 488.16 316.00 L 385.39 142.00 A 12.00 12.00 0 0 0 364.61 142.00 L 159.43 512.00 L 218.93 512.00 L 371.35 248.00 L 416.38 326.00 L 263.09 591.50 Z';

const MONOGRAM_RIGHT =
  'M 441.54 492.00 L 685.18 70.00 A 76.00 76.00 0 0 1 816.82 70.00 L 1117.91 591.50 L 862.91 591.50 L 709.62 326.00 L 754.65 248.00 L 907.07 512.00 L 966.57 512.00 L 761.39 142.00 A 12.00 12.00 0 0 0 740.61 142.00 L 538.54 492.00 Z';

// 20 real Z-depth extrusion slices (-38px..0px, sub-pixel step -> solid anodized 3D metal block)
// Distinct directional lighting across side walls: deep obsidian back -> brushed steel-navy chamfer edge
const EXTRUSION_SLICES = [
  { z: -38.0, fill: '#06111E' },
  { z: -36.0, fill: '#071423' },
  { z: -34.0, fill: '#091829' },
  { z: -32.0, fill: '#0B1C30' },
  { z: -30.0, fill: '#0D2138' },
  { z: -28.0, fill: '#102741' },
  { z: -26.0, fill: '#132D4B' },
  { z: -24.0, fill: '#163456' },
  { z: -22.0, fill: '#1A3B61' },
  { z: -20.0, fill: '#1E436D' },
  { z: -18.0, fill: '#234C7A' },
  { z: -16.0, fill: '#285587' },
  { z: -14.0, fill: '#2E5F94' },
  { z: -12.0, fill: '#3569A1' },
  { z: -10.0, fill: '#3C74AE' },
  { z: -8.0, fill: '#457FB9' },
  { z: -6.0, fill: '#528BC3' },
  { z: -4.2, fill: '#649BCE' },
  { z: -2.4, fill: '#4A7FB3' },
  { z: -1.0, fill: '#234C78' },
];

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Computes sculptural 3D pose strictly from normalized scroll progress [0..1]
 * and viewport geometry. Zero mouse/pointer tilt — solid and calm at scroll = 0.
 */
function computeScrollPose(p, isDesktop, anchorOffset, viewport) {
  const vw = viewport.w;
  const vh = viewport.h;

  const tHeroOut = smoothstep(0.0, 0.16, p);
  const tMid = smoothstep(0.12, 0.56, p);
  const tFaqTaper = smoothstep(0.56, 0.74, p);
  const tLower = smoothstep(0.56, 0.88, p);
  const tFadeEnd = smoothstep(0.78, 0.9, p);

  if (isDesktop) {
    const startX = anchorOffset ? anchorOffset.x : Math.min(320, vw * 0.235);
    const startY = anchorOffset ? anchorOffset.y : -vh * 0.12;

    const driftX =
      lerp(startX, vw * 0.1, tHeroOut) +
      lerp(0, -vw * 0.14, tMid) +
      lerp(0, vw * 0.09, tLower);

    const driftY =
      lerp(startY, vh * 0.02, tHeroOut) +
      lerp(0, vh * 0.05, tMid) +
      lerp(0, vh * 0.04, tLower);

    const rotateY =
      lerp(-22, 4, tHeroOut) +
      lerp(0, 24, tMid) +
      lerp(0, -14, tLower);

    const rotateX =
      lerp(10, -2, tHeroOut) +
      lerp(0, -7, tMid) +
      lerp(0, 5, tLower);

    const rotateZ =
      lerp(-2, 0.8, tHeroOut) +
      lerp(0, 1.7, tMid) +
      lerp(0, -1.5, tLower);

    const scale =
      lerp(1.0, 1.09, tHeroOut) +
      lerp(0, 0.07, tMid) +
      lerp(0, -0.09, tLower);

    // Hero (1.0) -> Services/Brands (0.14) -> FAQ taper (0.065) -> 0 cleanly before Footer
    const ambientOpacity = lerp(0.14, 0.065, tFaqTaper);
    const opacity = lerp(1.0, ambientOpacity, tHeroOut) * (1 - tFadeEnd);

    return {
      x: driftX,
      y: driftY,
      startX,
      startY,
      rotateX,
      rotateY,
      rotateZ,
      scale,
      opacity,
    };
  }

  // Mobile (< 1024px): anchored seamlessly below Hero CTAs (zero box), clean fade over FAQ
  const startX = 0;
  const startY = anchorOffset ? anchorOffset.y : vh * 0.24;

  const driftX = lerp(startX, vw * 0.06, tMid) + lerp(0, -vw * 0.06, tLower);
  const driftY = lerp(startY, 0, tHeroOut) + lerp(0, vh * 0.04, tLower);

  const rotateY = lerp(-20, 20, tMid) + lerp(0, -8, tLower);
  const rotateX = lerp(10, -6, tMid) + lerp(0, 4, tLower);
  const rotateZ = lerp(-1.5, 1.5, tMid) + lerp(0, -1, tLower);
  const scale = lerp(1.0, 1.08, tHeroOut) * lerp(1.0, 0.96, tLower);

  const mobileAmbient = lerp(0.09, 0.045, tFaqTaper);
  const opacity = lerp(0.96, mobileAmbient, tHeroOut) * (1 - tFadeEnd);

  return {
    x: driftX,
    y: driftY,
    startX,
    startY,
    rotateX,
    rotateY,
    rotateZ,
    scale,
    opacity,
  };
}

function computeFloorShadowOpacity(scrollY) {
  if (scrollY >= 90) return 0;
  const linear = clamp(1 - scrollY / 90, 0, 1);
  const eased = linear * linear * (3 - 2 * linear);
  return eased < 0.01 ? 0 : eased;
}

/**
 * Physically accurate neutral-grey upright M-shaped ground shadow projected flat onto the floor plane.
 * Lives strictly OUTSIDE .brand-3d-stage / preserve-3d so SVG blur filters NEVER flatten 3D depth in Chrome!
 * Pure achromatic charcoal/neutral grey (#1E1E20 / #2A2A2D / #363638) — ZERO blue tint.
 */
function GroundFloorShadow({ uid }) {
  // Upright positive-Y floor projection matching front-top-left studio key light and -22deg/10deg 3D perspective:
  // bottom feet anchor beneath the M's feet while upright peaks recede gently backward-right on the matte floor
  const floorProjection =
    'translate(595, 240) rotate(-3.5) skewX(-18) scale(0.94, 0.34) translate(-563, -591.5)';

  return (
    <svg
      viewBox="-140 -40 1480 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="block w-full h-full overflow-visible"
    >
      <defs>
        {/* Multi-stage studio diffusion filters (strictly flat sibling SVG, never on preserve-3d) */}
        <filter id={`${uid}-ao-blur`} x="-25%" y="-40%" width="150%" height="220%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <filter id={`${uid}-penumbra-blur`} x="-30%" y="-45%" width="160%" height="240%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <filter id={`${uid}-ambient-blur`} x="-35%" y="-50%" width="170%" height="260%">
          <feGaussianBlur stdDeviation="38" />
        </filter>

        {/* Tight contact occlusion mask strongest directly beneath the bottom feet (y=100% -> fades upward) */}
        <linearGradient id={`${uid}-ao-grad`} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="22%" stopColor="#FFFFFF" stopOpacity="0.88" />
          <stop offset="42%" stopColor="#FFFFFF" stopOpacity="0.16" />
          <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <mask id={`${uid}-ao-mask`}>
          <rect x="-140" y="-40" width="1480" height="340" fill={`url(#${uid}-ao-grad)`} />
        </mask>

        {/* Soft receding upright cast shadow mask strongest near the feet, diffusing softly toward upper peaks */}
        <linearGradient id={`${uid}-cast-grad`} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="32%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="72%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.08" />
        </linearGradient>
        <mask id={`${uid}-cast-mask`}>
          <rect x="-140" y="-40" width="1480" height="340" fill={`url(#${uid}-cast-grad)`} />
        </mask>
      </defs>

      {/* Layer 3: Wide ambient matte floor diffusion (neutral grey, zero blue cast) */}
      <g mask={`url(#${uid}-cast-mask)`} opacity="0.14">
        <g transform={floorProjection} filter={`url(#${uid}-ambient-blur)`}>
          <path d={MONOGRAM_LEFT} fill="#363638" />
          <path d={MONOGRAM_RIGHT} fill="#363638" />
        </g>
      </g>

      {/* Layer 2: Softened upright M-shaped studio penumbra receding onto the matte floor */}
      <g mask={`url(#${uid}-cast-mask)`} opacity="0.2">
        <g transform={floorProjection} filter={`url(#${uid}-penumbra-blur)`}>
          <path d={MONOGRAM_LEFT} fill="#2A2A2D" />
          <path d={MONOGRAM_RIGHT} fill="#2A2A2D" />
        </g>
      </g>

      {/* Layer 1: Tighter neutral-grey contact ambient occlusion directly beneath the M feet */}
      <g mask={`url(#${uid}-ao-mask)`} opacity="0.28">
        <g transform={floorProjection} filter={`url(#${uid}-ao-blur)`}>
          <path d={MONOGRAM_LEFT} fill="#1E1E20" />
          <path d={MONOGRAM_RIGHT} fill="#1E1E20" />
        </g>
      </g>
    </svg>
  );
}

function ExtrudedMonogramGeometry({ uid }) {
  return (
    <div className="relative w-full aspect-[1126/620]" style={{ transformStyle: 'preserve-3d' }}>
      {/* 20 Real Z-Depth Extrusion Slices */}
      {EXTRUSION_SLICES.map((slice) => (
        <div
          key={slice.z}
          aria-hidden="true"
          className="brand-3d-slice absolute inset-0"
          style={{ transform: `translateZ(${slice.z}px)` }}
        >
          <svg
            viewBox="0 0 1126 620"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="block w-full h-full overflow-visible"
          >
            <path d={MONOGRAM_LEFT} fill={slice.fill} />
            <path d={MONOGRAM_RIGHT} fill={slice.fill} />
          </svg>
        </div>
      ))}

      {/* Sculpted Front Face with Satin Architectural Navy Finish & Crisp Specular Bevel */}
      <div
        aria-hidden="true"
        className="brand-3d-slice absolute inset-0"
        style={{ transform: 'translateZ(0.4px)' }}
      >
        <svg
          viewBox="0 0 1126 620"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full h-full overflow-visible"
        >
          <defs>
            <linearGradient id={`${uid}-front-left`} x1="10%" y1="2%" x2="88%" y2="96%">
              <stop offset="0%" stopColor="#26588C" />
              <stop offset="44%" stopColor="#16375A" />
              <stop offset="100%" stopColor="#0C2036" />
            </linearGradient>

            <linearGradient id={`${uid}-front-right`} x1="8%" y1="0%" x2="94%" y2="100%">
              <stop offset="0%" stopColor="#1F4D7B" />
              <stop offset="50%" stopColor="#16375A" />
              <stop offset="100%" stopColor="#0A1B2E" />
            </linearGradient>

            <linearGradient id={`${uid}-bevel`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.62" />
              <stop offset="38%" stopColor="#A9CBEB" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#081626" stopOpacity="0.35" />
            </linearGradient>

            <linearGradient id={`${uid}-sheen`} x1="12%" y1="0%" x2="80%" y2="85%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.24" />
              <stop offset="34%" stopColor="#FFFFFF" stopOpacity="0.04" />
              <stop offset="66%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="100%" stopColor="#9BC2E8" stopOpacity="0.09" />
            </linearGradient>
          </defs>

          <path
            d={MONOGRAM_LEFT}
            fill={`url(#${uid}-front-left)`}
            stroke={`url(#${uid}-bevel)`}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d={MONOGRAM_RIGHT}
            fill={`url(#${uid}-front-right)`}
            stroke={`url(#${uid}-bevel)`}
            strokeWidth="4"
            strokeLinejoin="round"
          />

          <path d={MONOGRAM_LEFT} fill={`url(#${uid}-sheen)`} />
          <path d={MONOGRAM_RIGHT} fill={`url(#${uid}-sheen)`} />
        </svg>
      </div>
    </div>
  );
}

function ScrollMonogram3D({ uid, heroAnchorRef }) {
  const rootRef = useRef(null);
  const floorShadowLayerRef = useRef(null);
  const floorShadowPosRef = useRef(null);
  const stageOpacityRef = useRef(null);
  const assemblyRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(motionQuery.matches);
    syncMotion();
    motionQuery.addEventListener?.('change', syncMotion);

    return () => {
      motionQuery.removeEventListener?.('change', syncMotion);
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const rootEl = rootRef.current;
    const floorShadowLayer = floorShadowLayerRef.current;
    const floorShadowPos = floorShadowPosRef.current;
    const stageOpacity = stageOpacityRef.current;
    const assembly = assemblyRef.current;
    if (!rootEl || !stageOpacity || !assembly) return undefined;

    let viewport = { w: window.innerWidth, h: window.innerHeight };
    let isDesktop = viewport.w >= 1024;
    let anchorOffset = null;
    let hasValidAnchor = false;
    let isRevealed = rootEl.style.opacity === '1' && rootEl.style.visibility === 'visible';

    const measureAnchor = () => {
      const stageRect = rootEl.getBoundingClientRect();
      const stageW =
        stageRect.width > 0
          ? stageRect.width
          : document.documentElement.clientWidth || window.innerWidth;
      const stageH = stageRect.height > 0 ? stageRect.height : window.innerHeight;
      viewport = { w: stageW, h: stageH };
      isDesktop = window.innerWidth >= 1024;

      const anchorEl = heroAnchorRef?.current;
      if (anchorEl) {
        const rect = anchorEl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const docCenterX = rect.left + rect.width / 2;
          const docCenterY = rect.top + window.scrollY + rect.height / 2;
          anchorOffset = {
            x: docCenterX - (stageRect.left + stageW / 2),
            y: docCenterY - (stageRect.top + stageH / 2),
          };
          hasValidAnchor = true;
          return true;
        }
        hasValidAnchor = false;
        return false;
      }

      anchorOffset = null;
      hasValidAnchor = true;
      return true;
    };

    const getScrollProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      return clamp(window.scrollY / maxScroll, 0, 1);
    };

    const revealIfReady = () => {
      if (!hasValidAnchor || isRevealed) return;
      isRevealed = true;
      rootEl.style.visibility = 'visible';
      rootEl.style.opacity = '1';
    };

    // Opacity & SVG floor shadow stay strictly OUTSIDE .brand-3d-stage so Chromium NEVER flattens preserve-3d
    const applyPose = (pose, shadowOpacity) => {
      assembly.style.transform =
        `translate3d(${pose.x.toFixed(2)}px, ${pose.y.toFixed(2)}px, 0px) ` +
        `rotateX(${pose.rotateX.toFixed(2)}deg) ` +
        `rotateY(${pose.rotateY.toFixed(2)}deg) ` +
        `rotateZ(${pose.rotateZ.toFixed(2)}deg) ` +
        `scale3d(${pose.scale.toFixed(4)}, ${pose.scale.toFixed(4)}, ${pose.scale.toFixed(4)})`;
      stageOpacity.style.opacity = pose.opacity.toFixed(4);

      if (floorShadowLayer && floorShadowPos) {
        const scrollShiftY = -window.scrollY * 0.45;
        floorShadowPos.style.transform = `translate3d(${pose.startX.toFixed(2)}px, ${(pose.startY + scrollShiftY).toFixed(2)}px, 0px)`;
        floorShadowLayer.style.opacity = shadowOpacity === 0 ? '0' : shadowOpacity.toFixed(4);
      }

      revealIfReady();
    };

    const anchorEl = heroAnchorRef?.current;
    let syncRafId = 0;

    if (reducedMotion) {
      const updateStatic = () => {
        if (!hasValidAnchor) return;
        const p = getScrollProgress();
        const staticPose = computeScrollPose(0, isDesktop, anchorOffset, viewport);
        const fade = smoothstep(0.02, 0.16, p);
        const faqTaper = smoothstep(0.56, 0.74, p);
        const targetAmbient = isDesktop ? lerp(0.1, 0.05, faqTaper) : lerp(0.06, 0.03, faqTaper);
        applyPose(
          {
            ...staticPose,
            opacity:
              lerp(staticPose.opacity, targetAmbient, fade) *
              (1 - smoothstep(0.78, 0.9, p)),
          },
          computeFloorShadowOpacity(window.scrollY)
        );
      };
      const syncStaticLayout = () => {
        if (measureAnchor()) {
          updateStatic();
        }
      };

      syncStaticLayout();
      syncRafId = window.requestAnimationFrame(syncStaticLayout);

      const resizeObserver =
        typeof ResizeObserver !== 'undefined'
          ? new ResizeObserver(syncStaticLayout)
          : null;
      if (resizeObserver) {
        if (anchorEl) resizeObserver.observe(anchorEl);
        resizeObserver.observe(rootEl);
      }

      window.addEventListener('scroll', updateStatic, { passive: true });
      window.addEventListener('resize', syncStaticLayout, { passive: true });
      window.addEventListener('load', syncStaticLayout, { passive: true });
      window.addEventListener('pageshow', syncStaticLayout, { passive: true });
      return () => {
        if (syncRafId) window.cancelAnimationFrame(syncRafId);
        resizeObserver?.disconnect();
        window.removeEventListener('scroll', updateStatic);
        window.removeEventListener('resize', syncStaticLayout);
        window.removeEventListener('load', syncStaticLayout);
        window.removeEventListener('pageshow', syncStaticLayout);
      };
    }

    // Pure scroll-driven damped 60fps choreography (zero mouse/pointer tilt!)
    // Floor shadow fades cleanly to strict 0 within the first 90px of scroll
    const initialP = getScrollProgress();
    let targetP = initialP;
    let currentP = initialP;
    let targetShadow = computeFloorShadowOpacity(window.scrollY);
    let currentShadow = targetShadow;
    let rafId = 0;

    const renderPose = () => {
      if (!hasValidAnchor) return;
      const pose = computeScrollPose(currentP, isDesktop, anchorOffset, viewport);
      applyPose(pose, currentShadow);
    };

    const syncImmediate = () => {
      if (!measureAnchor()) return;
      targetP = getScrollProgress();
      currentP = targetP;
      targetShadow = computeFloorShadowOpacity(window.scrollY);
      currentShadow = targetShadow;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      renderPose();
    };

    syncImmediate();
    syncRafId = window.requestAnimationFrame(syncImmediate);

    const tick = () => {
      currentP = lerp(currentP, targetP, 0.11);
      currentShadow = lerp(currentShadow, targetShadow, 0.25);

      if (Math.abs(currentP - targetP) < 0.00035) {
        currentP = targetP;
      }
      if (Math.abs(currentShadow - targetShadow) < 0.01 || (targetShadow === 0 && currentShadow < 0.01)) {
        currentShadow = targetShadow;
      }

      const settled = currentP === targetP && currentShadow === targetShadow;
      renderPose();

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleScroll = () => {
      if (!hasValidAnchor && !measureAnchor()) return;
      targetP = getScrollProgress();
      targetShadow = computeFloorShadowOpacity(window.scrollY);
      scheduleTick();
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(syncImmediate)
        : null;
    if (resizeObserver) {
      if (anchorEl) resizeObserver.observe(anchorEl);
      resizeObserver.observe(rootEl);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', syncImmediate, { passive: true });
    window.addEventListener('load', syncImmediate, { passive: true });
    window.addEventListener('pageshow', syncImmediate, { passive: true });

    return () => {
      if (syncRafId) window.cancelAnimationFrame(syncRafId);
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', syncImmediate);
      window.removeEventListener('load', syncImmediate);
      window.removeEventListener('pageshow', syncImmediate);
    };
  }, [heroAnchorRef, reducedMotion]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden opacity-0 invisible transition-opacity duration-150 ease-out"
    >
      {/* Flat sibling Neutral-Grey M-Shaped Ground Floor Shadow (strictly outside preserve-3d!) */}
      <div
        ref={floorShadowLayerRef}
        data-brand-floor-shadow="neutral-grey-m"
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ willChange: 'opacity' }}
      >
        <div
          ref={floorShadowPosRef}
          className="relative w-[258px] sm:w-[310px] lg:w-[395px] xl:w-[435px] aspect-[1126/620]"
          style={{ willChange: 'transform' }}
        >
          <div className="absolute inset-x-0 top-[56%] h-[56%]">
            <GroundFloorShadow uid={`${uid}-floor`} />
          </div>
        </div>
      </div>

      {/* Outer opacity wrapper strictly outside .brand-3d-stage so perspective + preserve-3d never flatten */}
      <div ref={stageOpacityRef} className="relative w-full h-full" style={{ willChange: 'opacity' }}>
        <div className="brand-3d-stage w-full h-full flex items-center justify-center">
          <div
            ref={assemblyRef}
            className="brand-3d-assembly w-[258px] sm:w-[310px] lg:w-[395px] xl:w-[435px]"
          >
            <ExtrudedMonogramGeometry uid={uid} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BrandVisual({ variant = 'hero', heroAnchorRef = null, className = '' }) {
  const uid = useId().replace(/:/g, '');

  if (variant === 'scroll3d') {
    return <ScrollMonogram3D uid={uid} heroAnchorRef={heroAnchorRef} />;
  }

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

  // Frameless static 3D sculptural monogram with isolated neutral-grey M floor shadow
  return (
    <div
      aria-hidden="true"
      className={`relative pointer-events-none select-none flex items-center justify-center ${className}`}
    >
      <div className="relative w-full max-w-[435px]">
        <div className="absolute inset-x-0 top-[56%] h-[56%]">
          <GroundFloorShadow uid={`${uid}-static-floor`} />
        </div>
        <div className="brand-3d-stage relative">
          <div
            className="brand-3d-assembly w-full"
            style={{
              transform: 'rotateX(10deg) rotateY(-22deg) rotateZ(-2deg)',
            }}
          >
            <ExtrudedMonogramGeometry uid={uid} />
          </div>
        </div>
      </div>
    </div>
  );
}
