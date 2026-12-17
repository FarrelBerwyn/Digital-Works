import React, { useEffect, useRef, useState } from 'react';
import { Lang } from '../data/fusionifyData';
import { sfx } from '../utils/sfx';

interface FloatingLaptopProps {
  lang: Lang;
  onExplore: () => void;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Bilinear perspective mapping across the aluminum unibody deck quad
// TL=(158,250)  TR=(483,262)
// BL=(36,342)   BR=(366,376)
const deckPt = (u: number, v: number): [number, number] => {
  const topX = lerp(158, 483, u);
  const topY = lerp(250, 262, u);
  const botX = lerp(36, 366, u);
  const botY = lerp(342, 376, u);
  return [lerp(topX, botX, v), lerp(topY, botY, v)];
};

const quad = (u0: number, v0: number, u1: number, v1: number): string => {
  const [x1, y1] = deckPt(u0, v0);
  const [x2, y2] = deckPt(u1, v0);
  const [x3, y3] = deckPt(u1, v1);
  const [x4, y4] = deckPt(u0, v1);
  return `${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)} ${x3.toFixed(1)},${y3.toFixed(1)} ${x4.toFixed(1)},${y4.toFixed(1)}`;
};

const makeRowQuads = (
  weights: number[],
  uStart: number,
  uEnd: number,
  v0: number,
  v1: number,
  gapRatio = 0.008
): string[] => {
  const totalWeight = weights.reduce((s, w) => s + w, 0);
  const totalSpan = uEnd - uStart;
  const totalGaps = gapRatio * (weights.length - 1);
  const usable = totalSpan - totalGaps;
  let cursor = uStart;
  return weights.map((w) => {
    const width = (w / totalWeight) * usable;
    const poly = quad(cursor, v0, cursor + width, v1);
    cursor += width + gapRatio;
    return poly;
  });
};

const KEY_ROWS = [
  makeRowQuads(Array(14).fill(1), 0.102, 0.898, 0.100, 0.156, 0.0075),
  makeRowQuads([1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.6], 0.102, 0.898, 0.172, 0.244, 0.0075),
  makeRowQuads([1.45, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.15], 0.102, 0.898, 0.260, 0.332, 0.0075),
  makeRowQuads([1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.85], 0.102, 0.898, 0.348, 0.420, 0.0075),
  makeRowQuads([1.15, 1.1, 1.1, 1.35, 5.2, 1.35, 1.1, 1, 1, 1], 0.102, 0.898, 0.436, 0.522, 0.0075),
];

export const FloatingLaptop: React.FC<FloatingLaptopProps> = ({ lang, onExplore }) => {
  const [bouncing, setBouncing] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const triggerBoingAndGo = () => {
    sfx.play('plop');
    setBouncing(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setBouncing(false);
      onExplore();
    }, 440);
  };

  const handleScreenCta = (e: React.MouseEvent) => {
    e.stopPropagation();
    triggerBoingAndGo();
  };

  return (
    <div
      className={`laptop-float ${bouncing ? 'squish' : ''}`}
      data-cursor="view"
      data-cursor-label={lang === 'en' ? 'works' : 'karya'}
      role="button"
      tabIndex={0}
      aria-label={
        lang === 'en'
          ? 'Floating laptop previewing a client business website — click to jump to Works'
          : 'Laptop melayang menampilkan contoh website bisnis — klik untuk menuju ke Karya'
      }
      onClick={triggerBoingAndGo}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerBoingAndGo();
        }
      }}
    >
      <div className="laptop-body">
        <svg viewBox="0 0 540 430" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <defs>
            <radialGradient id="laptopFloorShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0b0f1a" stopOpacity="0.22" />
              <stop offset="55%" stopColor="#0b0f1a" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#0b0f1a" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="aluDeck" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f4f7fb" />
              <stop offset="55%" stopColor="#dfe5ee" />
              <stop offset="100%" stopColor="#c5cdd9" />
            </linearGradient>
            <linearGradient id="aluLip" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#b9c2cf" />
              <stop offset="65%" stopColor="#d0d7e2" />
              <stop offset="100%" stopColor="#9aa4b3" />
            </linearGradient>
            <linearGradient id="lidRim" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d7dde7" />
              <stop offset="100%" stopColor="#9ba5b4" />
            </linearGradient>
            <linearGradient id="screenSheen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
              <stop offset="48%" stopColor="#ffffff" stopOpacity="0.02" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <clipPath id="laptopScreenClip">
              <polygon points="174,69 482,80 474,255 166,244" />
            </clipPath>
          </defs>

          {/* Soft Ground Drop Shadow */}
          <ellipse className="laptop-shadow" cx="252" cy="402" rx="184" ry="23" fill="url(#laptopFloorShadow)" />

          {/* Metallic Screen Lid Shell & Bezel — seated flush into keyboard hinge */}
          <polygon points="162,54 493,66 483,264 156,252" fill="url(#lidRim)" />
          <polygon
            points="164,56 491,68 481,261 158,250"
            fill="#141923"
            stroke="#0b0f1a"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Tiny Webcam Lens Dot */}
          <circle cx="328" cy="68" r="2.2" fill="#2d3646" />
          <circle cx="328" cy="68" r="0.9" fill="#539de9" opacity="0.75" />

          {/* Perspective Mapped Website Mockup filling the entire display down to hinge bezel */}
          <g clipPath="url(#laptopScreenClip)">
            <g transform="matrix(1.18462, 0.04231, -0.04571, 1.00000, 174, 69)">
              <rect x="0" y="0" width="260" height="175" fill="#ffffff" />

              {/* Browser Top Bar */}
              <rect x="0" y="0" width="260" height="20" fill="#edf2f8" />
              <line x1="0" y1="20" x2="260" y2="20" stroke="#e0e7f1" strokeWidth="1" />
              <circle cx="13" cy="10" r="2.8" fill="#b4bfd0" />
              <circle cx="22.5" cy="10" r="2.8" fill="#b4bfd0" />
              <circle cx="32" cy="10" r="2.8" fill="#b4bfd0" />

              {/* Kicker */}
              <text
                x="17"
                y="38"
                fill="#0d6cd7"
                fontFamily="'Exo 2', sans-serif"
                fontWeight="800"
                fontSize="8"
                letterSpacing="1.05"
              >
                {lang === 'en' ? 'BUSINESS DIGITAL IDENTITY' : 'IDENTITAS DIGITAL BISNIS'}
              </text>

              {/* Headline */}
              <text
                x="17"
                y="57"
                fill="#0b0f1a"
                fontFamily="'Afacad Flux', sans-serif"
                fontWeight="800"
                fontSize="16.5"
              >
                {lang === 'en' ? 'Make your business stand out' : 'Buat usaha Anda lebih dikenal'}
              </text>
              <text
                x="17"
                y="74"
                fill="#0b0f1a"
                fontFamily="'Afacad Flux', sans-serif"
                fontWeight="800"
                fontSize="16.5"
              >
                {lang === 'en' ? 'online effortlessly.' : 'secara online.'}
              </text>

              {/* Subtitle */}
              <text
                x="17"
                y="90"
                fill="#566175"
                fontFamily="'Sansation', sans-serif"
                fontSize="7.4"
              >
                {lang === 'en'
                  ? 'Showcase profile, products, and services in one clean site'
                  : 'Tampilkan profil, produk, dan layanan dalam satu website'}
              </text>
              <text
                x="17"
                y="100"
                fill="#566175"
                fontFamily="'Sansation', sans-serif"
                fontSize="7.4"
              >
                {lang === 'en' ? 'built to convert visitors cleanly.' : 'yang rapi dan profesional.'}
              </text>

              {/* Interactive CTA Button inside Screen */}
              <g className="cursor-pointer" onClick={handleScreenCta}>
                <rect x="17" y="109" width="96" height="21" rx="5" fill="#0d6cd7" />
                <text
                  x="65"
                  y="122.5"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontFamily="'Sansation', sans-serif"
                  fontWeight="700"
                  fontSize="7.3"
                >
                  {lang === 'en' ? 'Explore Works' : 'Lihat Karya Kami'}
                </text>
              </g>

              {/* Twin Feature Preview Cards reaching down neatly to bottom bezel */}
              <rect x="17" y="137" width="110" height="31" rx="5.5" fill="#c6d6fb" />
              <rect x="134" y="137" width="110" height="31" rx="5.5" fill="#d9e7fd" />
            </g>

            {/* Glass Screen Sheen */}
            <polygon points="174,69 482,80 474,255 166,244" fill="url(#screenSheen)" pointerEvents="none" />
          </g>

          {/* Dark Recessed Hinge Strip */}
          <polygon points="158,248 483,260 482,265 158,253" fill="#232a36" />

          {/* Silver Aluminum Unibody Top Deck */}
          <polygon
            points="158,250 483,262 366,376 36,342"
            fill="url(#aluDeck)"
            stroke="#c1cad6"
            strokeWidth="1"
            strokeLinejoin="round"
          />

          {/* Unibody Front Lip & Right Side Edge Thickness */}
          <polygon points="36,342 366,376 366,386 40,351" fill="url(#aluLip)" />
          <polygon points="366,376 483,262 483,271 366,386" fill="#9ea7b5" />
          {/* Thumb opening notch */}
          <path d="M178 357l44 4.5 2 3.2-46-4.7z" fill="#8b94a3" />
          {/* Right edge ports aligned cleanly to the right deck slope */}
          <rect x="454" y="291" width="8.5" height="3.2" rx="1.4" transform="rotate(-44.3 454 291)" fill="#495262" />
          <rect x="441" y="303.5" width="8.5" height="3.2" rx="1.4" transform="rotate(-44.3 441 303.5)" fill="#495262" />

          {/* Perspective-Aligned Keyboard Well following exact deck edges */}
          <polygon
            points={quad(0.080, 0.068, 0.920, 0.562)}
            fill="#cdd4df"
            stroke="#b7c1cf"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
          <polygon
            points={quad(0.088, 0.080, 0.912, 0.548)}
            fill="#191e27"
            stroke="#10141c"
            strokeWidth="1"
            strokeLinejoin="round"
          />

          {/* True Perspective Keycaps */}
          {KEY_ROWS.map((row, rIdx) => (
            <g key={`row-${rIdx}`}>
              {row.map((poly, kIdx) => (
                <polygon
                  key={`k-${rIdx}-${kIdx}`}
                  points={poly}
                  fill="#2b3240"
                  stroke="#12161f"
                  strokeWidth="0.6"
                  strokeLinejoin="round"
                />
              ))}
            </g>
          ))}

          {/* Centered Force-Touch Glass Trackpad aligned cleanly to deck perspective */}
          <polygon
            points={quad(0.31, 0.625, 0.69, 0.915)}
            fill="#d9e0ea"
            stroke="#b8c2d0"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};
