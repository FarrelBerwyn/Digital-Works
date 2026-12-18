import React, { useEffect, useRef, useState } from 'react';
import { Lang, UI_COPY } from '../data/fusionifyData';
import { sfx } from '../utils/sfx';
import { IkonArrowRight } from './SealDefs';
import { PixelFoam } from './PixelFoam';

const FOAM_LIGHT = ['#ffffff', '#f7fbff', '#e6f2ff', '#cfe6ff', '#a8d2fa', '#7fb9f2'];
const FOAM_BLUE = ['#0d6cd7', '#2a85e6', '#539de9'];
const waveEdgeOnly = (_x: number, y: number) => y < 100;

interface SolutionsSectionProps {
  lang: Lang;
  onSelectSolution?: (title: string) => void;
}

// Exact cubic Bezier segments of .wave-front over one 1440-unit horizontal period (viewBox height = 112)
const WAVE_FRONT_SEGMENTS: ReadonlyArray<
  readonly [number, number, number, number, number, number, number, number]
> = [
  [0, 60, 95, 60, 130, 22, 230, 22],
  [230, 22, 330, 22, 375, 78, 480, 78],
  [480, 78, 565, 78, 610, 38, 705, 38],
  [705, 38, 800, 38, 855, 68, 945, 68],
  [945, 68, 1030, 68, 1080, 28, 1185, 28],
  [1185, 28, 1285, 28, 1345, 60, 1440, 60],
];

// Evaluate exact Y and dy/dx slope on .wave-front SVG path at horizontal coordinate x in [0..1440]
function sampleWaveFront(svgX: number): { y: number; slope: number } {
  const xNorm = ((svgX % 1440) + 1440) % 1440;
  let seg = WAVE_FRONT_SEGMENTS[0];
  for (let i = 0; i < WAVE_FRONT_SEGMENTS.length; i += 1) {
    if (xNorm >= WAVE_FRONT_SEGMENTS[i][0] && xNorm <= WAVE_FRONT_SEGMENTS[i][6]) {
      seg = WAVE_FRONT_SEGMENTS[i];
      break;
    }
  }
  const [x0, y0, cx1, cy1, cx2, cy2, x3, y3] = seg;

  // Binary search for parameter t in [0, 1] matching x(t) = xNorm (strictly monotonic)
  let lo = 0;
  let hi = 1;
  let t = 0.5;
  for (let i = 0; i < 10; i += 1) {
    t = 0.5 * (lo + hi);
    const mt = 1 - t;
    const xt =
      mt * mt * mt * x0 +
      3 * mt * mt * t * cx1 +
      3 * mt * t * t * cx2 +
      t * t * t * x3;
    if (xt < xNorm) lo = t;
    else hi = t;
  }

  const mt = 1 - t;
  const y =
    mt * mt * mt * y0 +
    3 * mt * mt * t * cy1 +
    3 * mt * t * t * cy2 +
    t * t * t * y3;

  const dxdt =
    3 * mt * mt * (cx1 - x0) +
    6 * mt * t * (cx2 - cx1) +
    3 * t * t * (x3 - cx2);
  const dydt =
    3 * mt * mt * (cy1 - y0) +
    6 * mt * t * (cy2 - cy1) +
    3 * t * t * (y3 - cy2);

  return { y, slope: dxdt > 0.001 ? dydt / dxdt : 0 };
}

const SailboatSvg: React.FC = () => (
  <svg
    viewBox="0 0 96 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="sailboat-svg"
    aria-hidden="true"
  >
    {/* Mast */}
    <rect x="49.5" y="10" width="2.4" height="48" rx="1.2" fill="#0B2850" />

    {/* Left Main Sail (larger triangular sail pointing into travel direction) */}
    <path
      d="M47 9.5C47 8.4 45.6 7.9 44.8 8.7C35.8 18.2 25.5 34.4 20.4 49.4C19.9 50.8 20.9 52.2 22.4 52.2H45.2C46.2 52.2 47 51.4 47 50.4V9.5Z"
      fill="#FFFFFF"
    />
    {/* Subtle Inner Sail Fold Accent */}
    <path
      d="M45 14.5C38.5 23.2 31.4 35.8 26.8 49.2H45V14.5Z"
      fill="#EAF3FF"
    />

    {/* Right Secondary Sail */}
    <path
      d="M54.2 15.8C54.2 14.7 55.6 14.2 56.4 15.1C64.4 24.4 72.2 37.8 77.6 50.2C78.2 51.6 77.2 53.2 75.7 53.2H56C55 53.2 54.2 52.4 54.2 51.4V15.8Z"
      fill="#DCEBFF"
    />
    <path
      d="M56.2 20.4C62.4 28.4 68.4 39.2 72.4 50.4H56.2V20.4Z"
      fill="#FFFFFF"
      opacity="0.72"
    />

    {/* Sailboat Hull (Navy with crisp Light-Blue sheer accent stripe) */}
    <path
      d="M12.5 57.6C11.4 57.6 10.7 58.8 11.3 59.8L20.4 72.4C21.5 73.9 23.2 74.8 25.1 74.8H75.2C77.4 74.8 79.3 73.4 79.9 71.3L83.3 60.4C83.7 59.1 82.8 57.8 81.4 57.8L12.5 57.6Z"
      fill="#0B2850"
    />
    <path
      d="M14.8 60.4L80.2 60.6"
      stroke="#48B8F2"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

const SolutionIcon: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'ui-ux':
      return (
        <svg
          className="sol-svg sol-svg-ux"
          viewBox="0 0 44 44"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Ruler bar */}
          <path className="ux-ruler" d="M8 15l5-5 21 21-5 5L8 15z" fill="#e6f2ff" />
          <path className="ux-ruler" d="M13 16l2-2m3 5l2-2m3 5l2-2" opacity="0.65" />
          {/* Sketching pencil */}
          <g className="ux-pencil">
            <path d="M13 27l15-15a3 3 0 0 1 4.2 4.2L17.2 31.2 10.5 33 13 27z" fill="#ffffff" />
            <path d="M25 15l4.2 4.2" />
          </g>
          <path d="M9 35h16" opacity="0.55" />
        </svg>
      );
    case 'graphic':
      return (
        <svg
          className="sol-svg sol-svg-graphic"
          viewBox="0 0 44 44"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Fanned color swatch behind */}
          <g className="gr-fan">
            <rect x="20" y="9" width="14" height="20" rx="2.5" fill="#d8ecff" />
            <path d="M24 15h6M24 20h4" />
          </g>
          {/* Main vertical palette card */}
          <g className="gr-card">
            <rect x="8" y="8" width="13" height="27" rx="2.5" fill="#ffffff" />
            <path d="M8 17h13M8 26h13" />
            <circle cx="14.5" cy="30.5" r="1.7" fill="#0d6cd7" stroke="none" />
          </g>
        </svg>
      );
    case 'web':
      return (
        <svg
          className="sol-svg sol-svg-web"
          viewBox="0 0 44 44"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="6" y="8" width="30" height="22" rx="3.2" fill="#ffffff" />
          <path d="M6 15h30" />
          <circle cx="10.5" cy="11.5" r="1.1" fill="#0d6cd7" stroke="none" />
          <circle cx="14.5" cy="11.5" r="1.1" fill="#539de9" stroke="none" />
          <rect x="10.5" y="19" width="10" height="7" rx="1.2" fill="#e6f2ff" />
          <path d="M24 20h8M24 24.5h6" />
          {/* Animated tapping pointer */}
          <g className="web-cursor">
            <path d="M26 24l10 6.2-4.2 1.4-1.8 4.4L26 24z" fill="#0d6cd7" stroke="#0b0f1a" strokeWidth="1.8" />
          </g>
        </svg>
      );
    case 'motion':
    default:
      return (
        <svg
          className="sol-svg sol-svg-motion"
          viewBox="0 0 44 44"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Glow halo */}
          <circle className="mo-glow" cx="20" cy="17" r="11" fill="#ffe694" stroke="none" opacity="0" />
          {/* Bulb */}
          <g className="mo-bulb">
            <path
              d="M15.5 25.5c-2.8-2-4.5-5.1-4.5-8.7a9 9 0 0 1 18 0c0 3.6-1.7 6.7-4.5 8.7V29h-9v-3.5z"
              fill="#ffffff"
            />
            <path d="M16.5 33h7M20 17v8M17 18.5c1.3 1.6 4.7 1.6 6 0" />
          </g>
          {/* Shooting motion arrow */}
          <g className="mo-arrow">
            <path d="M31 14l4.5-4.5m0 0H31.5m4 0V13.5" stroke="#0d6cd7" strokeWidth="2.2" />
            <circle cx="32.5" cy="27.5" r="2.4" fill="#539de9" />
          </g>
        </svg>
      );
  }
};

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({ lang, onSelectSolution }) => {
  const t = UI_COPY[lang];
  const [clickedId, setClickedId] = useState<string | null>(null);
  const solSectionRef = useRef<HTMLElement>(null);
  const [solSeen, setSolSeen] = useState(false);

  // Trigger sequential downward entrance reveal the first time #solusi enters viewport
  useEffect(() => {
    const el = solSectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSolSeen(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSolSeen(true);
          obs.disconnect();
        }
      },
      { threshold: 0.14 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Scroll-driven Sailboat animation synced to .wave-front contour
  const waveRef = useRef<HTMLDivElement>(null);
  const waveFrontRef = useRef<SVGSVGElement>(null);
  const waveFrontPathRef = useRef<SVGPathElement>(null);
  const boatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let targetProgress = 0;
    let smoothProgress = 0;
    let initialized = false;

    const computeScrollProgress = (): number => {
      const waveEl = waveRef.current;
      if (!waveEl) return 0;
      const rect = waveEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Normalize progress [0 -> 1] as the wave section travels from entering bottom of screen toward top
      const raw = (vh - rect.top) / Math.max(1, vh + rect.height * 0.45);
      return Math.min(1, Math.max(0, raw));
    };

    const onScroll = () => {
      targetProgress = computeScrollProgress();
    };

    const renderFrame = (now: number) => {
      const waveEl = waveRef.current;
      const frontEl = waveFrontRef.current;
      const boatEl = boatRef.current;

      if (waveEl && boatEl) {
        const waveRect = waveEl.getBoundingClientRect();
        const waveW = waveRect.width || window.innerWidth || 1200;
        const waveH = waveRect.height || 104;
        const boatW = boatEl.offsetWidth || 78;
        const boatH = boatEl.offsetHeight || 65;

        if (!initialized) {
          targetProgress = computeScrollProgress();
          smoothProgress = targetProgress;
          initialized = true;
        } else if (reduced) {
          smoothProgress = targetProgress;
        } else {
          smoothProgress += (targetProgress - smoothProgress) * 0.16;
        }

        // Scroll down (0 -> 1) sails RIGHT -> LEFT cleanly within the wave bounds
        const edgePad = Math.max(14, Math.min(56, waveW * 0.04));
        const xRight = Math.max(edgePad, waveW - boatW - edgePad);
        const xLeft = edgePad;
        const boatX = xRight - smoothProgress * (xRight - xLeft);
        const boatCenterX = boatX + boatW * 0.5;

        // Read live horizontal phase offset of .wave-front so boat rides the moving wave surface accurately
        let frontShiftPx = 0;
        if (frontEl) {
          frontShiftPx = frontEl.getBoundingClientRect().left - waveRect.left;
        }
        const relX = (((boatCenterX - frontShiftPx) % waveW) + waveW) % waveW;
        const svgX = (relX / waveW) * 1440;
        const { y: svgY, slope } = sampleWaveFront(svgX);

        // Convert SVG wave surface height & slope back into pixel coordinates
        const surfaceYpx = (svgY / 112) * waveH;
        const pxPerSvgX = waveW / 1440;
        const pxPerSvgY = waveH / 112;
        const pixelSlope = slope * (pxPerSvgY / pxPerSvgX);
        const waveSlopeDeg = (Math.atan(pixelSlope) * 180) / Math.PI;

        // Subtle secondary heave & rock (strictly within ±2.8 deg, disabled on reduced motion)
        const seaHeave = reduced ? 0 : Math.sin(now * 0.0022 + smoothProgress * 3) * 1.4;
        const seaRock = reduced ? 0 : Math.cos(now * 0.0018) * 0.65;
        const targetDeg = reduced
          ? 0
          : Math.max(-2.8, Math.min(2.8, waveSlopeDeg * 0.45 + seaRock));

        // Position hull waterline directly on wave crest without sinking or floating
        const boatTopY = surfaceYpx - boatH * 0.91 + seaHeave;

        boatEl.style.transform = `translate3d(${boatX.toFixed(2)}px, ${boatTopY.toFixed(
          2
        )}px, 0) rotate(${targetDeg.toFixed(2)}deg)`;
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    targetProgress = computeScrollProgress();
    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <section
        ref={solSectionRef}
        className={`sec blue sol-section ${solSeen ? 'sol-seen' : ''}`}
        id="solusi"
      >
        <div className="wrap sol-wrap">
          <div className="sol-head">
            <span className="purpose-lab">{t.solutions.kicker}</span>
            <h2 className="h-sec sol-title">
              {t.solutions.title}
              <svg className="sol-spark" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <path
                  d="M18 3v30M3 18h30M7.4 7.4l21.2 21.2M28.6 7.4L7.4 28.6"
                  stroke="#9fd4ff"
                  strokeWidth="4.4"
                  strokeLinecap="round"
                />
              </svg>
            </h2>
          </div>

          <div className="sol-grid">
            {t.solutions.items.map((item) => {
              const isClicked = clickedId === item.id;
              return (
                <article
                  key={item.id}
                  className={`sol-card ${isClicked ? 'popping' : ''}`}
                  data-cursor="view"
                  data-cursor-label={lang === 'en' ? 'select' : 'pilih'}
                  onClick={() => {
                    sfx.play('plop');
                    setClickedId(item.id);
                    window.setTimeout(() => {
                      setClickedId((curr) => (curr === item.id ? null : curr));
                    }, 520);
                    onSelectSolution?.(item.title);
                  }}
                >
                  <div className="sol-icon">
                    <SolutionIcon id={item.id} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <span className="sol-arrow" aria-hidden="true">
                    <IkonArrowRight />
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <div className="wave turn" aria-hidden="true" ref={waveRef}>
        <div className="wave-clip">
          {/* Background organic ocean swell layer for subtle depth */}
          <svg
            className="wave-track wave-back"
            viewBox="0 0 2880 112"
            preserveAspectRatio="none"
          >
            <path
              d="M0 44C110 44 175 72 285 72C395 72 465 18 590 18C715 18 790 64 910 64C1020 64 1110 26 1230 26C1330 26 1370 44 1440 44C1550 44 1615 72 1725 72C1835 72 1905 18 2030 18C2155 18 2230 64 2350 64C2460 64 2550 26 2670 26C2770 26 2810 44 2880 44L2880 118L0 118Z"
              fill="currentColor"
              stroke="none"
            />
          </svg>

          {/* Foreground primary paper wave flowing seamlessly right-to-left */}
          <svg
            ref={waveFrontRef}
            className="wave-track wave-front"
            viewBox="0 0 2880 112"
            preserveAspectRatio="none"
          >
            <path
              ref={waveFrontPathRef}
              d="M0 60C95 60 130 22 230 22C330 22 375 78 480 78C565 78 610 38 705 38C800 38 855 68 945 68C1030 68 1080 28 1185 28C1285 28 1345 60 1440 60C1535 60 1570 22 1670 22C1770 22 1815 78 1920 78C2005 78 2050 38 2145 38C2240 38 2295 68 2385 68C2470 68 2520 28 2625 28C2725 28 2785 60 2880 60L2880 118L0 118Z"
              fill="currentColor"
              stroke="none"
            />
          </svg>
        </div>

        <PixelFoam
          pathRef={waveFrontPathRef}
          edgeFilter={waveEdgeOnly}
          palette={FOAM_LIGHT}
          innerPalette={FOAM_BLUE}
          reach={40}
          innerReach={12}
          drift={-45}
          className="wave-foam"
        />

        <div className="sail-boat" ref={boatRef}>
          <SailboatSvg />
        </div>
      </div>
    </>
  );
};
