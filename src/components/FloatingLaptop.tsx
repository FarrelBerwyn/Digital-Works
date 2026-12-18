import React, { useEffect, useRef, useState } from 'react';
import { Lang } from '../data/fusionifyData';
import { sfx } from '../utils/sfx';
import { LaptopPixelTrail } from './LaptopPixelTrail';

interface FloatingLaptopProps {
  lang: Lang;
  onExplore: () => void;
  /** Start the lid-opening intro (e.g. once the preloader is done). */
  open?: boolean;
}

// Lid hinge pivot (viewBox) and the "closed" pose: the lid folded flat onto
// the deck, i.e. flipped below the hinge and sheared back to follow the deck.
const HINGE_Y = 258;
const CLOSED_S = -0.5;
const CLOSED_K = 0.62;
const OPEN_MS = 1500;
const lidMatrix = (sY: number, k: number) =>
  `matrix(1 0 ${k.toFixed(4)} ${sY.toFixed(4)} ${(-k * HINGE_Y).toFixed(2)} ${(HINGE_Y * (1 - sY)).toFixed(2)})`;
// ease-out with a soft overshoot, like a hinge settling
const easeOutBack = (t: number) => {
  const c1 = 1.25;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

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

export const FloatingLaptop: React.FC<FloatingLaptopProps> = ({ lang, onExplore, open = true }) => {
  const lidRef = useRef<SVGGElement>(null);
  const lidBackRef = useRef<SVGGElement>(null);
  const screenRef = useRef<SVGGElement>(null);
  const [opened, setOpened] = useState(false);

  // Lid open/close, animated from wherever it currently is (so a quick scroll
  // back mid-close reverses smoothly). Driven by rAF as one clean matrix.
  const progRef = useRef(0); // 0 = closed, 1 = open
  const firstRef = useRef(true);
  useEffect(() => {
    const lid = lidRef.current;
    const back = lidBackRef.current;
    const screen = screenRef.current;
    if (!lid || !back || !screen) return;
    const apply = (e: number) => {
      const sY = CLOSED_S + (1 - CLOSED_S) * e;
      const k = CLOSED_K * (1 - Math.min(1, e));
      const m = lidMatrix(sY, k);
      lid.setAttribute('transform', m);
      back.setAttribute('transform', m);
      lid.style.opacity = sY > 0 ? '1' : '0';
      back.style.opacity = sY > 0 ? '0' : '1';
      screen.style.opacity = String(Math.max(0, Math.min(1, (sY - 0.35) / 0.55)));
    };
    const target = open ? 1 : 0;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      progRef.current = target;
      apply(target);
      setOpened(open);
      return;
    }
    const from = progRef.current;
    apply(open ? easeOutBack(from) : from);
    if (from === target) return;
    const isIntro = firstRef.current && open;
    firstRef.current = false;
    if (!open) setOpened(false);
    const dur = (open ? OPEN_MS : 700) * Math.abs(target - from);
    let raf = 0;
    let start = 0;
    const delay = window.setTimeout(() => {
      sfx.play(open ? 'lidOpen' : 'lidClose');
      const tick = (now: number) => {
        if (!start) start = now;
        const t = Math.min(1, (now - start) / Math.max(1, dur));
        const p = from + (target - from) * t;
        progRef.current = p;
        apply(open ? easeOutBack(p) : p * p * (3 - 2 * p));
        if (t < 1) raf = requestAnimationFrame(tick);
        else if (open) setOpened(true);
      };
      raf = requestAnimationFrame(tick);
    }, isIntro ? 450 : 0);
    return () => {
      window.clearTimeout(delay);
      cancelAnimationFrame(raf);
    };
  }, [open]);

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
      className={`laptop-float ${bouncing ? 'squish' : ''} ${opened ? 'is-open' : 'is-closed'}`}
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
        <LaptopPixelTrail />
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
            <linearGradient id="scrHero" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0a1f45" />
              <stop offset="60%" stopColor="#0d4fa8" />
              <stop offset="100%" stopColor="#1b7ce4" />
            </linearGradient>
            <linearGradient id="scrGlow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7cc4ff" />
              <stop offset="100%" stopColor="#d6ecff" />
            </linearGradient>
            <linearGradient id="scrBar" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#2a85e6" />
              <stop offset="100%" stopColor="#8cc2f5" />
            </linearGradient>
            <linearGradient id="lidBack" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f3f6fa" />
              <stop offset="55%" stopColor="#dbe2eb" />
              <stop offset="100%" stopColor="#b9c3d0" />
            </linearGradient>
            <clipPath id="laptopScreenClip">
              <polygon points="174,69 482,80 474,255 166,244" />
            </clipPath>
          </defs>

          {/* Soft Ground Drop Shadow */}
          <ellipse className="laptop-shadow" cx="252" cy="402" rx="184" ry="23" fill="url(#laptopFloorShadow)" />

          {/* ===== Lid (front face) — animated open from the closed pose ===== */}
          <g ref={lidRef} className="laptop-lid">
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
          <g clipPath="url(#laptopScreenClip)" ref={screenRef} className="laptop-screen">
            <g transform="matrix(1.18462, 0.04231, -0.04571, 1.00000, 174, 69)">
              <rect x="0" y="0" width="260" height="175" fill="url(#scrHero)" />
              {/* soft light blobs */}
              <circle cx="222" cy="40" r="46" fill="#2a85e6" opacity="0.35" />
              <circle cx="190" cy="150" r="38" fill="#539de9" opacity="0.18" />

              {/* Browser bar */}
              <rect x="0" y="0" width="260" height="16" fill="#071634" opacity="0.85" />
              <circle cx="10" cy="8" r="2.4" fill="#ff6b6b" />
              <circle cx="18" cy="8" r="2.4" fill="#ffd166" />
              <circle cx="26" cy="8" r="2.4" fill="#5ee0a0" />
              <rect x="64" y="4" width="132" height="8" rx="4" fill="#ffffff" opacity="0.12" />
              <text x="130" y="10.4" textAnchor="middle" fill="#cfe6ff" fontFamily="'Sansation', sans-serif" fontSize="5.4">
                usahaanda.id
              </text>

              {/* Site nav */}
              <rect x="14" y="23" width="9" height="9" rx="2.5" fill="#7cc4ff" />
              <text x="27" y="30.4" fill="#ffffff" fontFamily="'Afacad Flux', sans-serif" fontWeight="800" fontSize="7.4">
                Usaha Anda
              </text>
              {(lang === 'en' ? ['Products', 'About', 'Contact'] : ['Produk', 'Tentang', 'Kontak']).map((m, i) => (
                <text key={m} x={150 + i * 30} y="30" fill="#cfe6ff" fontFamily="'Sansation', sans-serif" fontSize="5.6">
                  {m}
                </text>
              ))}

              {/* Kicker pill */}
              <rect x="14" y="42" width="84" height="11" rx="5.5" fill="#ffffff" opacity="0.14" />
              <circle cx="21" cy="47.5" r="2" fill="#5ee0a0" />
              <text x="26" y="49.6" fill="#d6ecff" fontFamily="'Exo 2', sans-serif" fontWeight="800" fontSize="5.2" letterSpacing="0.6">
                {lang === 'en' ? 'NOW ONLINE 24/7' : 'ONLINE 24 JAM'}
              </text>

              {/* Headline */}
              <text x="14" y="69" fill="#ffffff" fontFamily="'Afacad Flux', sans-serif" fontWeight="800" fontSize="15">
                {lang === 'en' ? 'Your business,' : 'Bisnis Anda,'}
              </text>
              <text x="14" y="85" fill="url(#scrGlow)" fontFamily="'Afacad Flux', sans-serif" fontWeight="800" fontSize="15">
                {lang === 'en' ? 'easy to find.' : 'mudah ditemukan.'}
              </text>
              <text x="14" y="97" fill="#b9d6f5" fontFamily="'Sansation', sans-serif" fontSize="6">
                {lang === 'en' ? 'Profile, products & orders in one site.' : 'Profil, produk & pesanan, satu website.'}
              </text>

              {/* Interactive CTA Button inside Screen */}
              <g className="cursor-pointer" onClick={handleScreenCta}>
                <rect x="14" y="105" width="70" height="17" rx="8.5" fill="#ffffff" />
                <text x="49" y="116" textAnchor="middle" fill="#0d4fa8" fontFamily="'Sansation', sans-serif" fontWeight="700" fontSize="6.4">
                  {lang === 'en' ? 'Explore Works →' : 'Lihat Karya →'}
                </text>
              </g>
              <rect x="89" y="105" width="54" height="17" rx="8.5" fill="none" stroke="#cfe6ff" strokeOpacity="0.6" />
              <text x="116" y="116" textAnchor="middle" fill="#d6ecff" fontFamily="'Sansation', sans-serif" fontSize="6.2">
                WhatsApp
              </text>

              {/* Stats chips */}
              {[
                ['4.9★', lang === 'en' ? 'rating' : 'ulasan'],
                ['+128%', lang === 'en' ? 'visitors' : 'pengunjung'],
              ].map(([v, l], i) => (
                <g key={l} transform={`translate(${14 + i * 62} 132)`}>
                  <rect width="56" height="30" rx="6" fill="#ffffff" opacity="0.1" />
                  <text x="7" y="14" fill="#ffffff" fontFamily="'Exo 2', sans-serif" fontWeight="800" fontSize="9">
                    {v}
                  </text>
                  <text x="7" y="24" fill="#a9cdf2" fontFamily="'Sansation', sans-serif" fontSize="5.4">
                    {l}
                  </text>
                </g>
              ))}

              {/* Floating dashboard card */}
              <g transform="translate(160 44)">
                <rect width="86" height="118" rx="8" fill="#ffffff" />
                <text x="8" y="14" fill="#0b0f1a" fontFamily="'Afacad Flux', sans-serif" fontWeight="800" fontSize="7">
                  {lang === 'en' ? 'Orders this week' : 'Pesanan minggu ini'}
                </text>
                <text x="8" y="30" fill="#0d6cd7" fontFamily="'Exo 2', sans-serif" fontWeight="800" fontSize="13">
                  312
                </text>
                <rect x="44" y="21" width="28" height="10" rx="5" fill="#e3f6e9" />
                <text x="58" y="28.2" textAnchor="middle" fill="#157f3b" fontFamily="'Exo 2', sans-serif" fontWeight="800" fontSize="5.4">
                  +24%
                </text>
                {[18, 26, 22, 34, 30, 44, 52].map((hgt, i) => (
                  <rect key={i} x={8 + i * 10.4} y={88 - hgt} width="7" height={hgt} rx="2" fill="url(#scrBar)" opacity={i === 6 ? 1 : 0.55} />
                ))}
                <line x1="8" y1="89" x2="78" y2="89" stroke="#e0e7f1" />
                <rect x="8" y="96" width="70" height="14" rx="4" fill="#eef5fc" />
                <circle cx="16" cy="103" r="3.4" fill="#ffd166" />
                <text x="23" y="105" fill="#3a4458" fontFamily="'Sansation', sans-serif" fontSize="5.2">
                  {lang === 'en' ? 'New order · 2 min' : 'Pesanan baru · 2 mnt'}
                </text>
              </g>
            </g>

            {/* Glass Screen Sheen */}
            <polygon points="174,69 482,80 474,255 166,244" fill="url(#screenSheen)" pointerEvents="none" />
          </g>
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

          {/* ===== Lid (back face) — visible only while the laptop is closed ===== */}
          <g ref={lidBackRef} className="laptop-lid-back" pointerEvents="none">
            <polygon points="162,54 493,66 483,264 156,252" fill="url(#lidBack)" stroke="#aab4c2" strokeWidth="1.2" strokeLinejoin="round" />
            <polygon points="170,62 485,73 476,256 164,245" fill="none" stroke="#ffffff" strokeOpacity="0.35" />
            {/* DW mark on the lid */}
            <g transform="translate(322 160)">
              <circle r="22" fill="#ffffff" opacity="0.45" />
              <text
                textAnchor="middle"
                y="7"
                fill="#0d6cd7"
                fontFamily="'Afacad Flux', sans-serif"
                fontWeight="800"
                fontStyle="italic"
                fontSize="20"
              >
                DW
              </text>
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
};
