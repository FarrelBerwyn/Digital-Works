import React, { useEffect, useRef, useState } from 'react';
import { Lang, SOCIAL_LINKS, UI_COPY, WEBSITE_SERVICES } from '../data/fusionifyData';
import { sfx } from '../utils/sfx';
import { FooterGlow } from './FooterGlow';
import { BrandMark, BrandWordmark, IkonArrowUp } from './SealDefs';

interface DuskFooterProps {
  lang: Lang;
  showDusk?: boolean;
  /** Section rendered as a pinned layer over the dusk sky (e.g. contact). */
  layer?: React.ReactNode;
  onNavigate: (path: string, hash?: string) => void;
}

const STAR_COORDS = [
  { x: 6, y: 12, d: 0 },
  { x: 14, y: 24, d: 0.7 },
  { x: 22, y: 9, d: 1.4 },
  { x: 31, y: 20, d: 2.1 },
  { x: 39, y: 14, d: 0.4 },
  { x: 46, y: 28, d: 1.8 },
  { x: 54, y: 10, d: 2.4 },
  { x: 62, y: 22, d: 0.9 },
  { x: 70, y: 15, d: 1.5 },
  { x: 78, y: 26, d: 0.2 },
  { x: 86, y: 12, d: 2.0 },
  { x: 93, y: 20, d: 1.1 },
  { x: 18, y: 34, d: 2.5 },
  { x: 35, y: 36, d: 0.6 },
  { x: 58, y: 34, d: 1.7 },
  { x: 74, y: 38, d: 0.3 },
  { x: 89, y: 33, d: 2.2 },
  { x: 11, y: 42, d: 1.2 },
  { x: 49, y: 40, d: 2.7 },
  { x: 67, y: 44, d: 0.8 },
];

const SPARK_COORDS = [
  { x: 19, y: 18, d: 0 },
  { x: 43, y: 12, d: 1.1 },
  { x: 65, y: 19, d: 2.2 },
  { x: 82, y: 14, d: 0.6 },
  { x: 29, y: 29, d: 1.7 },
  { x: 74, y: 31, d: 2.8 },
];

const FIREFLY_COORDS = [
  { x: 12, y: 68, dur: 6, del: 0 },
  { x: 21, y: 74, dur: 5.5, del: -1.4 },
  { x: 28, y: 64, dur: 7, del: -2.8 },
  { x: 37, y: 71, dur: 6.2, del: -0.9 },
  { x: 45, y: 66, dur: 5.8, del: -3.1 },
  { x: 53, y: 76, dur: 6.6, del: -1.8 },
  { x: 61, y: 65, dur: 7.4, del: -2.2 },
  { x: 69, y: 72, dur: 5.4, del: -0.4 },
  { x: 77, y: 67, dur: 6.8, del: -3.5 },
  { x: 85, y: 73, dur: 6.1, del: -1.1 },
  { x: 91, y: 69, dur: 7.2, del: -2.5 },
  { x: 17, y: 80, dur: 5.9, del: -0.7 },
];

const SocialIcon: React.FC<{ name: string }> = ({ name }) => {
  switch (name) {
    case 'Instagram':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9Zm9.75 1.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
        </svg>
      );
    case 'TikTok':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
        </svg>
      );
    case 'YouTube':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21.6 7.2a2.75 2.75 0 0 0-1.94-1.95C17.95 4.8 12 4.8 12 4.8s-5.95 0-7.66.45A2.75 2.75 0 0 0 2.4 7.2C2 8.92 2 12 2 12s0 3.08.4 4.8a2.75 2.75 0 0 0 1.94 1.95c1.71.45 7.66.45 7.66.45s5.95 0 7.66-.45a2.75 2.75 0 0 0 1.94-1.95c.4-1.72.4-4.8.4-4.8s0-3.08-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
        </svg>
      );
    case 'X':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
        </svg>
      );
    case 'Threads':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.59 12c.025 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221Z" />
        </svg>
      );
    case 'Facebook':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13.5 21v-7.5H16l.5-3h-3V8.75c0-.87.25-1.5 1.5-1.5H16.6V4.6c-.3-.04-1.3-.12-2.4-.12-2.4 0-4 1.46-4 4.14V10.5H7.5v3h2.7V21h3.3Z" />
        </svg>
      );
    case 'Telegram':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.665 3.717 2.935 10.554c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434Z" />
        </svg>
      );
    case 'LinkedIn':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z" />
        </svg>
      );
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm3.95 14.3a4.35 4.35 0 0 1-3.45 1.7 4.5 4.5 0 1 1 3.45-7.3l-1.4 1.2a2.65 2.65 0 1 0 0 3.2l1.4 1.2Z" />
        </svg>
      );
  }
};

export const DuskFooter: React.FC<DuskFooterProps> = ({
  lang,
  showDusk = true,
  layer,
  onNavigate,
}) => {
  const t = UI_COPY[lang];
  const duskRef = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const layerRef = useRef<HTMLDivElement>(null);

  // Shrink the pinned layer's content so it always fits one viewport.
  useEffect(() => {
    const host = layerRef.current;
    const wrap = host?.querySelector<HTMLElement>(':scope > .sec > .wrap');
    if (!host || !wrap) return;
    const fit = () => {
      const avail = host.clientHeight - 110;
      const s = Math.min(1, avail / Math.max(1, wrap.offsetHeight));
      wrap.style.setProperty('--fit', s.toFixed(3));
    };
    const ro = new ResizeObserver(fit);
    ro.observe(host);
    ro.observe(wrap);
    fit();
    return () => ro.disconnect();
  }, [layer, showDusk]);

  useEffect(() => {
    if (!showDusk) return;
    const onScroll = () => {
      const el = duskRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const passed = Math.min(total, Math.max(0, -rect.top));
      setP(passed / total);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [showDusk]);

  const homePath = lang === 'en' ? '/en/' : '/';
  const isNight = p > 0.6;
  const nightRef = useRef(false);
  useEffect(() => {
    if (isNight && !nightRef.current) sfx.play('night');
    nightRef.current = isNight;
  }, [isNight]);
  const goRoute = (e: React.MouseEvent, route: string, hash?: string) => {
    e.preventDefault();
    sfx.play('plop');
    onNavigate(route, hash);
  };

  // Interpolated dusk-to-night values
  const twilightOp = Math.sin(Math.min(1, p * 1.3) * Math.PI) * 0.92;
  const nightOp = Math.max(0, Math.min(1, (p - 0.34) / 0.52));
  const glowOp = Math.max(0, 1 - p * 1.35);
  const starsOp = Math.max(0, Math.min(1, (p - 0.28) / 0.48));
  const moonLift = 110 - p * 145;
  const ridgeY = (1 - p) * 24;
  const salakY = (1 - p) * 16;
  const mistOp = Math.sin(Math.min(1, p * 1.15) * Math.PI) * 0.85;
  const fliesOp = Math.max(0, Math.min(1, (p - 0.42) / 0.4));

  return (
    <>
      {showDusk && (
        <section className="dusk" ref={duskRef} aria-label={t.dusk.caption}>
          <div className="scene" data-cursor-dark="true">
            <div className="twilight" style={{ opacity: twilightOp }} />
            <div className="night" style={{ opacity: nightOp }} />
            <div className="glow" style={{ opacity: glowOp }} />

            <div className="stars" style={{ opacity: starsOp }}>
              <div className="tw">
                {STAR_COORDS.slice(0, 10).map((s, idx) => (
                  <i
                    key={idx}
                    style={{
                      left: `${s.x}%`,
                      top: `${s.y}%`,
                      animationDelay: `${s.d}s`,
                    }}
                  />
                ))}
              </div>
              <div className="tw" style={{ animationDelay: '-1.5s' }}>
                {STAR_COORDS.slice(10).map((s, idx) => (
                  <i
                    key={idx}
                    style={{
                      left: `${s.x}%`,
                      top: `${s.y}%`,
                      animationDelay: `${s.d}s`,
                    }}
                  />
                ))}
              </div>
              {SPARK_COORDS.map((sp, idx) => (
                <div
                  key={idx}
                  className="spark"
                  style={{ left: `${sp.x}%`, top: `${sp.y}%`, animationDelay: `${sp.d}s` }}
                />
              ))}
              <div className="shoot" />
            </div>

            <div
              className="halo"
              style={{
                opacity: nightOp * 0.9,
                transform: `translate3d(0, ${moonLift.toFixed(1)}px, 0)`,
              }}
            />

            <svg
              className="moon"
              viewBox="0 0 200 200"
              style={{
                opacity: Math.max(0.15, nightOp),
                transform: `translate3d(0, ${moonLift.toFixed(1)}px, 0)`,
              }}
              aria-hidden="true"
            >
              <circle cx="100" cy="100" r="68" fill="#eef6ff" />
              <circle cx="76" cy="82" r="11" fill="#d9e9ff" />
              <circle cx="122" cy="116" r="16" fill="#d9e9ff" />
              <circle cx="94" cy="132" r="7" fill="#d9e9ff" />
            </svg>

            {/* Distant Ridge */}
            <svg
              className="layer ridge"
              viewBox="0 0 1200 300"
              preserveAspectRatio="none"
              style={{ transform: `translate3d(0, ${ridgeY.toFixed(1)}px, 0)` }}
              aria-hidden="true"
            >
              <path
                d="M0 175 Q140 120 290 165 T610 140 T940 160 T1200 130 V300 H0 Z"
                fill="currentColor"
              />
            </svg>

            {/* Mount Salak */}
            <svg
              className="layer salak"
              viewBox="0 0 1200 320"
              preserveAspectRatio="none"
              style={{ transform: `translate3d(0, ${salakY.toFixed(1)}px, 0)` }}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="salakShade" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="currentColor" />
                  <stop offset="100%" stopColor="#09152c" />
                </linearGradient>
              </defs>
              <path
                d="M0 245 Q120 200 230 220 L380 120 L455 152 L535 76 L625 148 L740 112 L880 198 Q1030 218 1200 185 V320 H0 Z"
                fill="url(#salakShade)"
              />
            </svg>

            <div className="mist" style={{ opacity: mistOp }} />

            {/* Near Hills */}
            <svg
              className="layer hills"
              viewBox="0 0 1200 240"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 140 Q180 85 370 125 T780 110 T1200 120 V240 H0 Z"
                fill="currentColor"
              />
            </svg>

            {/* Fireflies */}
            <div className="flies" style={{ opacity: fliesOp }}>
              {FIREFLY_COORDS.map((f, idx) => (
                <i
                  key={idx}
                  style={{
                    left: `${f.x}%`,
                    top: `${f.y}%`,
                    animationDuration: `${f.dur}s, ${(f.dur * 0.6).toFixed(1)}s`,
                    animationDelay: `${f.del}s`,
                  }}
                />
              ))}
            </div>

            {/* Bogor Night Skyline + Tugu Kujang */}
            <svg
              className="layer city"
              viewBox="0 0 1200 260"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 260V168h58v-28h46v28h34v-46h52v46h28v-22h42v22h40v-58h56v58h36v-36h48v36h44v-74h60v74h52v-42h46v42h78v-64h54v64h44v-30h58v30h48v-54h62v54h54v-34h52v34h40v92Z"
                fill="currentColor"
              />
              {/* Tugu Kujang Landmark Silhouette */}
              <path
                d="M846 196l10-64h16l10 64zm13-64c-10-28-4-62 5-82 4 22 2 44 10 56-4-16-1-34 4-46 5 18 2 46-7 72z"
                fill="currentColor"
              />
              {/* Warm Lit Windows */}
              <g style={{ opacity: Math.max(0.25, nightOp) }}>
                <rect className="w0" x="150" y="138" width="9" height="12" rx="1.5" />
                <rect className="w1" x="166" y="138" width="9" height="12" rx="1.5" />
                <rect className="w2" x="150" y="158" width="9" height="12" rx="1.5" />
                <rect className="w0 blink b1" x="314" y="128" width="10" height="14" rx="1.5" />
                <rect className="w3" x="332" y="128" width="10" height="14" rx="1.5" />
                <rect className="w1" x="314" y="150" width="10" height="14" rx="1.5" />
                <rect className="w0" x="498" y="114" width="11" height="14" rx="1.5" />
                <rect className="w2 blink b2" x="518" y="114" width="11" height="14" rx="1.5" />
                <rect className="w1" x="498" y="138" width="11" height="14" rx="1.5" />
                <rect className="w0" x="518" y="138" width="11" height="14" rx="1.5" />
                <rect className="w3" x="720" y="122" width="10" height="14" rx="1.5" />
                <rect className="w1" x="738" y="122" width="10" height="14" rx="1.5" />
                <rect className="w0 blink b1" x="974" y="132" width="10" height="14" rx="1.5" />
                <rect className="w2" x="994" y="132" width="10" height="14" rx="1.5" />
              </g>
            </svg>

            <div className="caption" style={{ opacity: Math.max(0.2, nightOp) }}>
              {t.dusk.caption}
            </div>

            {/* Pinned content layer: stays until the footer scrolls in */}
            {layer && (
              <div
                ref={layerRef}
                className={`prs-layer${nightOp > 0.45 ? ' is-night' : ''}`}
                style={{ transform: `translate3d(0, ${((0.5 - p) * 14).toFixed(2)}vh, 0)` }}
              >
                {layer}
              </div>
            )}
          </div>
        </section>
      )}


      <footer className="footer" data-cursor-dark="true">
        <div className="wrap">
          <div className="fcols">
            <div className="fbrand" data-reveal="card" style={{ '--i': 0 } as React.CSSProperties}>
              <a
                className="brand"
                href={homePath}
                aria-label="DIGITALWORKS"
                onClick={(e) => goRoute(e, homePath)}
              >
                <BrandMark className="brand-mark" variant="white" />
                <BrandWordmark className="brand-word" color="#ffffff" accent="#ffffff" />
              </a>
              <p>{t.footer.desc}</p>
              <p className="fsub">{t.footer.subDesc}</p>
              <div className="fsocial">
                <ul aria-label={t.footer.follow}>
                  {SOCIAL_LINKS.filter((s) =>
                    ['Instagram', 'LinkedIn', 'TikTok'].includes(s.name)
                  ).map((soc) => (
                    <li key={soc.name}>
                      <a
                        href={soc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${soc.name} (${soc.handle})`}
                        title={`${soc.name} · ${soc.handle}`}
                      >
                        <SocialIcon name={soc.name} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div data-reveal="card" style={{ '--i': 1 } as React.CSSProperties}>
              <div className="fh">{t.footer.colEcosystem}</div>
              <ul>
                {WEBSITE_SERVICES.map((service) => (
                  <li key={service.id}>
                    <a
                      href={`/${service.id}/`}
                      onClick={(e) => goRoute(e, `/${service.id}/`)}
                    >
                      {service.title[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div data-reveal="card" style={{ '--i': 2 } as React.CSSProperties}>
              <div className="fh">{t.footer.colCompany}</div>
              <ul>
                <li>
                  <a href={`${homePath}#solusi`} onClick={(e) => goRoute(e, homePath, '#solusi')}>
                    {t.nav.ecosystem}
                  </a>
                </li>
                <li>
                  <a href={`${homePath}#karya`} onClick={(e) => goRoute(e, homePath, '#karya')}>
                    {lang === 'en' ? 'Portfolio' : 'Portfolio'}
                  </a>
                </li>
                <li>
                  <a
                    href={`${homePath}#proses-kerja`}
                    onClick={(e) => goRoute(e, homePath, '#proses-kerja')}
                  >
                    {t.process.kicker}
                  </a>
                </li>
                <li>
                  <a
                    href={`${homePath}#keunggulan`}
                    onClick={(e) => goRoute(e, homePath, '#keunggulan')}
                  >
                    {lang === 'en' ? 'About Us' : 'Tentang Kami'}
                  </a>
                </li>
                <li>
                  <a href={`${homePath}#faq`} onClick={(e) => goRoute(e, homePath, '#faq')}>
                    {lang === 'en' ? 'FAQ' : 'FAQ'}
                  </a>
                </li>
                <li>
                  <a href={`${homePath}#kontak`} onClick={(e) => goRoute(e, homePath, '#kontak')}>
                    {lang === 'en' ? 'Contact Us' : 'Hubungi Kami'}
                  </a>
                </li>
              </ul>
            </div>

            <div data-reveal="card" style={{ '--i': 3 } as React.CSSProperties}>
              <div className="fh">{t.footer.colContact}</div>
              <ul>
                <li>
                  <a
                    href="https://wa.me/6282199004882"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp (+62 821-9900-4882)
                  </a>
                </li>
                <li>
                  <a href="mailto:hello@digitalworks.id">hello@digitalworks.id</a>
                </li>
                <li>
                  <a href={`${homePath}#kontak`} onClick={(e) => goRoute(e, homePath, '#kontak')}>
                    {t.nav.cta}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Giant wordmark dissolving into the brand glow */}
        <div className="fstage" aria-hidden="true">
          <FooterGlow />
          <div className="big">
            <BrandWordmark color="var(--night)" viewBox="0.5 9 237 25" />
          </div>
        </div>

        <div className="wrap">
          <div className="fbar" data-reveal="section">
            <span>{t.footer.copyright}</span>
            <span className="flegal">
              <a href="/privasi/" onClick={(e) => goRoute(e, '/privasi/')}>
                {t.footer.privacy}
              </a>
              {' · '}
              <a href="/syarat-ketentuan/" onClick={(e) => goRoute(e, '/syarat-ketentuan/')}>
                {t.footer.terms}
              </a>
            </span>
            <button
              type="button"
              className="to-top"
              onClick={() => {
                sfx.play('plop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              {t.footer.toTop}
              <IkonArrowUp />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
