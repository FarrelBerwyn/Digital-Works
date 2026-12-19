import React, { useEffect, useRef, useState } from 'react';
import { Lang, UI_COPY } from '../data/fusionifyData';
import { sfx } from '../utils/sfx';
import { FloatingLaptop } from './FloatingLaptop';
import { PixelFoam } from './PixelFoam';

const SHORE_LIGHT = ['#5fb5fa', '#7fc4fb', '#9cd8ff', '#bfe6ff', '#d8f2ff', '#eef9ff'];
const SHORE_DEEP = ['#0d6cd7', '#1b7ce4', '#2a85e6', '#58aff8'];
// Rotating hero phrase: fixed lead-in word, then phrases that loop slowly enough to read.
const HERO_ROTATE = {
  id: { lead: 'untuk', phrases: ['Bisnis Bertumbuh.', 'Brand Terpercaya.', 'Pasar Lebih Luas.', 'Omzet Meningkat.'] },
  en: { lead: 'to', phrases: ['Grow Your Business.', 'Reach New Customers.', 'Earn Lasting Trust.', 'Boost Your Sales.'] },
}
const ROTATE_HOLD_MS = 3800;

const shoreEdgeOnly = (_x: number, y: number) => y < 640;
import { IkonArrowDown, IkonExternal, SEAL_PATH } from './SealDefs';

interface HeroSectionProps {
  lang: Lang;
  ready?: boolean;
  onScrollTo: (hash: string) => void;
}

const FOAM_COAST_PATH =
  'M-1400 500 C-1320 435 -1230 442 -1170 495 C-1125 536 -1085 524 -1050 470 C-1010 408 -910 398 -855 468 C-810 524 -765 540 -705 492 C-648 446 -585 452 -540 508 C-496 562 -440 538 -396 474 C-342 396 -236 410 -182 478 C-136 534 -80 532 -32 476 C22 414 114 422 172 486 C214 534 268 530 318 466 C378 390 480 406 538 474 C584 528 638 542 692 490 C754 430 838 438 890 498 C938 552 990 532 1038 468 C1092 396 1196 408 1252 476 C1298 532 1354 536 1408 480 C1468 418 1564 424 1622 492 C1668 546 1722 536 1774 474 C1834 404 1938 416 1998 484 C2050 542 2110 534 2168 476 C2226 418 2320 426 2400 492 V2600 H-1400 Z';

const SURF_COAST_PATH =
  'M-1400 518 C-1305 462 -1210 474 -1150 520 C-1095 562 -1032 544 -982 488 C-922 422 -828 436 -770 498 C-718 554 -656 544 -602 488 C-544 428 -454 438 -400 504 C-352 562 -292 552 -238 492 C-178 424 -80 434 -22 500 C30 558 92 550 148 488 C208 420 304 434 364 498 C416 554 476 544 530 486 C588 422 686 436 742 502 C792 560 854 552 908 492 C968 426 1064 438 1122 502 C1172 558 1236 548 1290 486 C1352 416 1448 430 1506 498 C1558 558 1618 548 1674 488 C1734 422 1830 436 1888 500 C1940 558 2002 548 2058 488 C2118 424 2218 436 2278 502 C2332 560 2368 544 2400 512 V2600 H-1400 Z';

const DEEP_COAST_PATH =
  'M-1400 500 C-1280 468 -1180 524 -1070 492 C-960 460 -860 524 -750 490 C-640 456 -530 524 -420 492 C-310 460 -200 522 -90 490 C20 458 130 524 240 492 C350 460 460 524 570 492 C680 460 790 522 900 490 C1010 458 1120 524 1230 492 C1340 460 1450 524 1560 492 C1670 460 1780 524 1890 492 C2000 460 2110 522 2220 490 C2310 464 2360 506 2400 498 V2600 H-1400 Z';

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, ready = true, onScrollTo }) => {
  const t = UI_COPY[lang];
  const wrapRef = useRef<HTMLDivElement>(null);
  const foamPathRef = useRef<SVGPathElement>(null);
  const deepPathRef = useRef<SVGPathElement>(null);
  const [wipeProgress, setWipeProgress] = useState(0);
  const [cursorShift, setCursorShift] = useState({ x: 0, y: 0 });
  const [entered, setEntered] = useState(false);
  const [phraseIdx, setPhraseIdx] = useState(0);

  useEffect(() => {
    if (!entered) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      // pause while the tab is hidden so it doesn't race ahead
      if (document.hidden) return;
      setPhraseIdx((i) => (i + 1) % HERO_ROTATE.id.phrases.length);
    }, ROTATE_HOLD_MS);
    return () => window.clearInterval(id);
  }, [entered]);

  useEffect(() => {
    if (!ready) return;
    const raf = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(raf);
  }, [ready]);

  // Live writing/typing animation state when "Yuk, kenalan sama solusi kami" first appears
  const [typedCount, setTypedCount] = useState(0);
  const [writingActive, setWritingActive] = useState(false);

  // Hero scroll wipe progress
  useEffect(() => {
    const onScroll = () => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const passed = Math.min(total, Math.max(0, -rect.top));
      setWipeProgress(passed / total);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Let #solusi slide over the hero only once the wave has covered it.
  useEffect(() => {
    const wiped = wipeProgress > 0.42;
    const root = document.documentElement;
    if (wiped !== root.classList.contains('hero-wiped') && wipeProgress > 0.02) sfx.play('whoosh');
    root.classList.toggle('hero-wiped', wiped);
  }, [wipeProgress]);
  useEffect(() => () => document.documentElement.classList.remove('hero-wiped'), []);

  // Subtle cursor reactive wave tilt while scrolling
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      setCursorShift({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // Trigger writing animation once Sea Shore fills the screen; reset cleanly when scrolled back to top
  useEffect(() => {
    if (wipeProgress >= 0.28 && !writingActive) {
      setWritingActive(true);
      setTypedCount(0);
    } else if (wipeProgress < 0.08 && writingActive) {
      setWritingActive(false);
      setTypedCount(0);
    }
  }, [wipeProgress, writingActive]);

  useEffect(() => {
    if (!writingActive) return;
    const fullText = t.hero.wipeSay;
    if (typedCount >= fullText.length) return;
    const timer = window.setTimeout(() => {
      setTypedCount((c) => Math.min(fullText.length, c + 1));
    }, 28);
    return () => window.clearTimeout(timer);
  }, [writingActive, typedCount, t.hero.wipeSay]);

  // Keep full string if language toggles mid-hold after writing completed
  useEffect(() => {
    if (writingActive && typedCount > 0) {
      setTypedCount(t.hero.wipeSay.length);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  // Scroll-scrubbed Sea Shore diagonal wave sweep (bottom-right -> top-left)
  const shoreRaw = wipeProgress <= 0.01 ? 0 : Math.min(1, (wipeProgress - 0.01) / 0.44);
  const shoreEase = 1 - Math.pow(1 - shoreRaw, 1.75);
  const vSweep = 960 - shoreEase * 2040;

  const uFoam = Math.sin(wipeProgress * Math.PI * 2.2) * 140 + cursorShift.x * 28;
  const vFoam = vSweep - Math.sin(wipeProgress * Math.PI * 3.0) * 24 + cursorShift.y * 12;

  const uSurf = -Math.sin(wipeProgress * Math.PI * 1.9 + 0.5) * 120 - cursorShift.x * 20;
  const vSurf = vSweep + 34 + Math.cos(wipeProgress * Math.PI * 2.8) * 16 + cursorShift.y * 8;

  const uDeep = Math.sin(wipeProgress * Math.PI * 1.6 + 1.0) * 85 + cursorShift.x * 10;
  const vDeep = vSweep + 88;

  // Reveal writing caption as soon as wave enters solid blue, fade smoothly into centered #solusi
  const wipeSayIn = wipeProgress < 0.28 ? 0 : Math.min(1, (wipeProgress - 0.28) / 0.14);
  // Keep the caption visible; it glides up so #solusi can tuck in right below it.
  const wipeSayOut = 1;
  const wipeSayLift = Math.max(0, Math.min(1, (wipeProgress - 0.45) / 0.5));
  const wipeSayOpacity = wipeSayIn * wipeSayOut;
  const wipeSayScale = 0.92 + wipeSayOpacity * 0.08;

  const fullText = t.hero.wipeSay;
  const displayedText = fullText.slice(0, typedCount);
  const isTyping = writingActive && typedCount < fullText.length;

  return (
    <div className="hero-pin-wrap" ref={wrapRef}>
      <section className={`hero ${entered ? 'hero-entered' : ''} ${wipeProgress > 0.05 ? 'wiping' : ''}`} id="top">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1>
              <span className="l1">{t.hero.line1}</span>
              <span className="l2">
                <span className="sr-only">{t.hero.line2}</span>
                <span aria-hidden="true">
                  <span className="hero-lead-word">{HERO_ROTATE[lang].lead}</span>{' '}
                  <span className="hero-rot">
                    {HERO_ROTATE[lang].phrases.map((ph, i) => (
                      <span
                        key={`${lang}-${i}`}
                        className={`hero-rot-item${i === phraseIdx ? ' on' : ''}${
                          i === (phraseIdx - 1 + HERO_ROTATE[lang].phrases.length) % HERO_ROTATE[lang].phrases.length
                            ? ' out'
                            : ''
                        }`}
                      >
                        {ph.split(' ').map((w, wi) => (
                          <span key={wi} className="w" style={{ '--wi': wi } as React.CSSProperties}>
                            {w}
                          </span>
                        ))}
                      </span>
                    ))}
                  </span>
                </span>
              </span>
            </h1>
            <p className="lead">{t.hero.lead}</p>
            <div className="hero-cta">
              <a
                className="btn"
                href="#kontak"
                onClick={(e) => {
                  e.preventDefault();
                  sfx.play('plop');
                  onScrollTo('#kontak');
                }}
              >
                {t.hero.ctaPrimary}
                <IkonExternal />
              </a>
              <a
                className="btn ghost"
                href="#karya"
                onClick={(e) => {
                  e.preventDefault();
                  sfx.play('plop');
                  onScrollTo('#karya');
                }}
              >
                {t.hero.ctaSecondary}
                <IkonExternal />
              </a>
            </div>
            <p className="hero-tagline">
              <span className="hero-tagline-dot" aria-hidden="true" />
              {t.hero.kicker}
            </p>
          </div>

          <div className="stage laptop-stage">
            <svg className="seal-bg" viewBox="0 0 100 100" aria-hidden="true">
              <path d={SEAL_PATH} fill="currentColor" />
            </svg>
            <svg className="seal-ring" viewBox="0 0 100 100" aria-hidden="true">
              <path d={SEAL_PATH} fill="none" strokeWidth="0.4" strokeDasharray="1.5 2.5" />
            </svg>

            <FloatingLaptop lang={lang} open={entered && wipeProgress < 0.08} onExplore={() => onScrollTo('#karya')} />
          </div>
        </div>

        <div
          className="scroll-hint"
          aria-hidden="true"
          style={{ opacity: Math.max(0, 1 - wipeProgress * 6) }}
        >
          <i />
          {t.hero.scrollHint}
        </div>

        <div className="wipe" aria-hidden="true">
          <svg
            className="shore-svg"
            viewBox="0 0 1000 1000"
            preserveAspectRatio="none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="shoreFoamGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d8f2ff" />
                <stop offset="45%" stopColor="#9cd8ff" />
                <stop offset="100%" stopColor="#5fb5fa" />
              </linearGradient>
              <linearGradient id="shoreSurfGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#58aff8" />
                <stop offset="100%" stopColor="#1b7ce4" />
              </linearGradient>
            </defs>

            <g transform="rotate(-38 500 500)">
              <g transform={`translate(${uFoam.toFixed(1)} ${vFoam.toFixed(1)})`}>
                <path
                  ref={foamPathRef}
                  d={FOAM_COAST_PATH}
                  fill="url(#shoreFoamGrad)"
                  stroke="#eef9ff"
                  strokeWidth="6"
                />
                <circle cx="-210" cy="402" r="14" fill="#d9f2ff" opacity="0.85" />
                <circle cx="110" cy="410" r="11" fill="#e5f7ff" opacity="0.9" />
                <ellipse cx="420" cy="398" rx="22" ry="12" fill="#d4f0ff" opacity="0.85" />
                <circle cx="770" cy="412" r="13" fill="#e1f5ff" opacity="0.85" />
                <ellipse cx="1140" cy="400" rx="18" ry="11" fill="#d8f2ff" opacity="0.8" />
              </g>

              <g transform={`translate(${uSurf.toFixed(1)} ${vSurf.toFixed(1)})`}>
                <path
                  d={SURF_COAST_PATH}
                  fill="url(#shoreSurfGrad)"
                  stroke="rgba(205, 237, 255, 0.55)"
                  strokeWidth="4"
                />
              </g>

              <g transform={`translate(${uDeep.toFixed(1)} ${vDeep.toFixed(1)})`}>
                <path
                  ref={deepPathRef}
                  d={DEEP_COAST_PATH}
                  fill="#0d6cd7"
                  stroke="rgba(148, 205, 255, 0.45)"
                  strokeWidth="3"
                />
              </g>
            </g>
          </svg>

          <PixelFoam pathRef={foamPathRef} edgeFilter={shoreEdgeOnly} palette={SHORE_LIGHT} reach={52} />
          <PixelFoam
            pathRef={deepPathRef}
            edgeFilter={shoreEdgeOnly}
            palette={SHORE_DEEP}
            reach={34}
            className="foam-deep"
          />

          <div
            className="wipe-say"
            style={{
              opacity: wipeSayOpacity,
              transform: `translateY(calc(${((1 - wipeSayOpacity) * 16).toFixed(1)}px - ${(wipeSayLift * 30).toFixed(2)}svh)) scale(${wipeSayScale.toFixed(3)})`,
            }}
          >
            <p className="wipe-write">
              <span>{displayedText}</span>
              {writingActive && (
                <span className={`write-caret ${isTyping ? 'typing' : 'done'}`} aria-hidden="true" />
              )}
            </p>
            <span className="wipe-arrow">
              <IkonArrowDown />
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
