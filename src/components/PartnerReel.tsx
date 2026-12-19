import React, { useEffect, useRef } from 'react';
import { Lang, PARTNERS } from '../data/fusionifyData';
import { sfx } from '../utils/sfx';

/**
 * Curved, draggable reel of landscape project cards (inside of a cylinder).
 * Every card is a rounded quad recomputed per frame from its distance to the
 * centre. Only transforms and clip-paths change, so there is no layout work.
 * Cards with a website are links; a drag never counts as a click.
 */

interface PartnerReelProps {
  lang: Lang;
  onCta: () => void;
}

const COPY = {
  id: {
    badge: 'Project & partner kami',
    h1: 'Bukan sekadar konsep.',
    h2: 'Kunjungi karyanya.',
    p: 'Geser untuk melihat project dan partner kami, lalu klik kartu bertanda panah untuk membuka websitenya.',
    note1: 'Klik kartunya,',
    note2: 'langsung buka!',
    cta: 'Mulai Project',
    free: 'Konsultasi gratis',
    visit: 'Buka website',
  },
  en: {
    badge: 'Our projects & partners',
    h1: 'More than a concept.',
    h2: 'Visit the real thing.',
    p: 'Drag to browse our projects and partners, then click a card with an arrow to open its website.',
    note1: 'Click a card,',
    note2: 'see it live!',
    cta: 'Start a Project',
    free: 'Free consultation',
    visit: 'Open website',
  },
};

// Geometry in design units (1440-wide frame, scaled to the section width)
const CARD_W = 300;
const CARD_H = 188;
const GROW_W = 70;
const GROW_H = 64;
const PITCH = 326;
const PUSH = 0.072;
const MAX_D = 1.45;
// Fixed element box: large enough for the biggest visible quad
const BOX_W = 450;
const BOX_H = 360;
const SPEED = 46;

// Alternate screenshots and name plates so two plates never sit side by side
const shots = PARTNERS.filter((p) => p.image);
const plates = PARTNERS.filter((p) => !p.image);
const CARDS = shots.flatMap((p, i) => (plates[i] ? [p, plates[i]] : [p]));

const mod = (a: number, n: number) => ((a % n) + n) % n;

/** Rounded quad: left edge height hl, right edge height hr, centred on (cx, cy). */
const quadPath = (cx: number, cy: number, w: number, hl: number, hr: number, r: number) => {
  const p = [
    [cx - w / 2, cy - hl / 2],
    [cx + w / 2, cy - hr / 2],
    [cx + w / 2, cy + hr / 2],
    [cx - w / 2, cy + hl / 2],
  ];
  let d = '';
  for (let i = 0; i < 4; i++) {
    const [x, y] = p[i];
    const [ax, ay] = p[(i + 3) % 4];
    const [bx, by] = p[(i + 1) % 4];
    const la = Math.hypot(ax - x, ay - y);
    const lb = Math.hypot(bx - x, by - y);
    const sx = x + ((ax - x) / la) * r;
    const sy = y + ((ay - y) / la) * r;
    const ex = x + ((bx - x) / lb) * r;
    const ey = y + ((by - y) / lb) * r;
    d += `${i ? 'L' : 'M'}${sx.toFixed(1)} ${sy.toFixed(1)}Q${x.toFixed(1)} ${y.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  }
  return `path("${d}Z")`;
};

export const PartnerReel: React.FC<PartnerReelProps> = ({ lang, onCta }) => {
  const t = COPY[lang];
  const rootRef = useRef<HTMLElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    const band = bandRef.current;
    if (!root || !band) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const N = CARDS.length;
    const period = N * PITCH;

    let W = 0;
    let H = 0;
    let u = 1;
    let half = 706;
    let off = 0; // design units
    let vel = reduce ? 0 : -SPEED;
    let goal: number | null = null;
    let hovering = false;
    let focused = false;
    let visible = false;
    let raf = 0;
    let prev = 0;
    let down = false;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let lastX = 0;
    let lastT = 0;

    const layout = () => {
      for (let i = 0; i < N; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const s = mod(i * PITCH + off + period / 2, period) - period / 2;
        const x = s * (1 + PUSH * Math.min(MAX_D, Math.abs(s) / half) ** 2);
        const d = Math.min(MAX_D, Math.abs(x) / half);
        const w = CARD_W + GROW_W * d * d;
        if (Math.abs(x) - w / 2 > W / u / 2 + 10) {
          el.style.visibility = 'hidden';
          continue;
        }
        const edge = (ex: number) => CARD_H + GROW_H * Math.min(MAX_D, Math.abs(ex) / half) ** 2.6;
        const hl = edge(x - w / 2);
        const hr = edge(x + w / 2);
        el.style.visibility = 'visible';
        el.style.transform = `translate3d(${(W / 2 + (x - BOX_W / 2) * u).toFixed(2)}px,${(H / 2 - (BOX_H / 2) * u).toFixed(2)}px,0)`;
        el.style.clipPath = quadPath((BOX_W / 2) * u, (BOX_H / 2) * u, w * u, hl * u, hr * u, 16 * u);
        // cover-fit the 16:10 picture to the quad
        const scale = Math.max(w / CARD_W, Math.max(hl, hr) / CARD_H);
        const media = el.firstElementChild as HTMLElement;
        media.style.transform = `translate(-50%,-50%) scale(${scale.toFixed(4)})`;
        const cap = el.lastElementChild as HTMLElement;
        cap.style.transform = `translate3d(${((BOX_W - w) / 2) * u}px,${((-BOX_H + Math.min(hl, hr)) / 2) * u}px,0)`;
        cap.style.width = `${(w * u).toFixed(1)}px`;
      }
    };

    const measure = () => {
      W = band.clientWidth;
      const phone = W <= 767;
      u = phone ? W / 430 : Math.min(1.3, W / 1440);
      half = phone ? 480 : (W / u / 2) * 0.98;
      band.style.setProperty('--ru', `${u}px`);
      H = band.clientHeight;
      layout();
    };

    const frame = (now: number) => {
      if (!visible) return;
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      if (!dragging) {
        if (goal !== null) {
          off += (goal - off) * (1 - Math.exp(-7 * dt));
          vel = 0;
        } else {
          // fling coasts, then the slow drift takes over again
          const cruise = reduce || focused ? 0 : hovering ? -SPEED * 0.3 : -SPEED;
          vel += (cruise - vel) * (1 - Math.exp(-2.4 * dt));
          off += vel * dt;
        }
      }
      layout();
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      down = true;
      moved = false;
      startX = lastX = e.clientX;
      lastT = performance.now();
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      if (!dragging) {
        if (Math.abs(e.clientX - startX) < 6) return;
        dragging = true;
        moved = true;
        goal = null;
        vel = 0;
        lastX = e.clientX;
        // capture only once it is a real drag, so plain clicks still reach the link
        band.setPointerCapture(e.pointerId);
        band.classList.add('drag');
        return;
      }
      const now = performance.now();
      const dx = (e.clientX - lastX) / u;
      off += dx;
      vel = (dx / Math.max(8, now - lastT)) * 1000 * 0.7 + vel * 0.3;
      lastX = e.clientX;
      lastT = now;
    };
    const onUp = () => {
      down = false;
      if (!dragging) return;
      dragging = false;
      if (performance.now() - lastT > 90) vel = 0;
      vel = Math.max(-2600, Math.min(2600, vel));
      band.classList.remove('drag');
      sfx.play('bounce');
    };
    const onClick = (e: MouseEvent) => {
      if (!moved) return;
      e.preventDefault();
      e.stopPropagation();
      moved = false;
    };
    const onEnter = () => (hovering = true);
    const onLeave = () => {
      hovering = false;
      if (!dragging) down = false;
    };
    // keyboard: bring the focused card to the centre and hold still
    const onFocus = (e: FocusEvent) => {
      const el = e.target as HTMLElement;
      const i = cardRefs.current.indexOf(el);
      if (i < 0 || !el.matches(':focus-visible')) return;
      focused = true;
      goal = off - (mod(i * PITCH + off + period / 2, period) - period / 2);
    };
    const onBlur = () => {
      focused = false;
      goal = null;
    };

    band.addEventListener('pointerdown', onDown);
    band.addEventListener('pointermove', onMove);
    band.addEventListener('pointerup', onUp);
    band.addEventListener('pointercancel', onUp);
    band.addEventListener('pointerenter', onEnter);
    band.addEventListener('pointerleave', onLeave);
    band.addEventListener('click', onClick, true);
    band.addEventListener('focusin', onFocus);
    band.addEventListener('focusout', onBlur);

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(band);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting === visible) return;
      visible = e.isIntersecting;
      if (visible) {
        prev = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(band);
    // entrance plays once, when the section is properly in view
    const enter = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        root.classList.add('in');
        enter.disconnect();
      },
      { threshold: 0.2 }
    );
    enter.observe(root);

    return () => {
      visible = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      enter.disconnect();
      band.removeEventListener('pointerdown', onDown);
      band.removeEventListener('pointermove', onMove);
      band.removeEventListener('pointerup', onUp);
      band.removeEventListener('pointercancel', onUp);
      band.removeEventListener('pointerenter', onEnter);
      band.removeEventListener('pointerleave', onLeave);
      band.removeEventListener('click', onClick, true);
      band.removeEventListener('focusin', onFocus);
      band.removeEventListener('focusout', onBlur);
    };
  }, []);

  return (
    <section className="reel" id="project-partner" ref={rootRef} aria-labelledby="reel-title">
      <div className="reel-copy">
        <span className="reel-badge">{t.badge}</span>
        <h2 id="reel-title">
          <span>{t.h1}</span>
          <span>{t.h2}</span>
        </h2>
        <p>{t.p}</p>
        <svg className="reel-ticks" viewBox="0 0 34 40" aria-hidden="true">
          <path pathLength={1} d="M14 4C11 14 7 25 3 35" />
          <path pathLength={1} d="M30 6C27 16 23 27 19 37" />
        </svg>
        <div className="reel-note" aria-hidden="true">
          <span>
            {t.note1}
            <br />
            {t.note2}
          </span>
          <svg viewBox="0 0 130 84">
            <path pathLength={1} d="M4 12C48 4 112 8 116 38C118 54 106 66 92 74" />
            <path pathLength={1} d="M104 78L90 75L95 61" />
          </svg>
        </div>
      </div>

      <div className="reel-band" ref={bandRef}>
        {CARDS.map((p, i) => {
          const inner = (
            <>
              <span className="reel-media">
                {p.image ? (
                  <img src={p.image} alt="" width={960} height={600} loading="lazy" decoding="async" draggable={false} />
                ) : (
                  <span className="reel-plate">
                    <svg viewBox="0 0 100 100" aria-hidden="true">
                      <use href="#seal" />
                    </svg>
                    <b>{p.name}</b>
                  </span>
                )}
              </span>
              <span className="reel-cap">
                {p.url && (
                  <i aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M7 17L17 7M9 7h8v8" />
                    </svg>
                  </i>
                )}
                {p.image && <em>{p.name}</em>}
              </span>
            </>
          );
          const set = (el: HTMLElement | null) => {
            cardRefs.current[i] = el;
          };
          return p.url ? (
            <a
              key={p.name}
              ref={set}
              className="reel-card"
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              draggable={false}
              aria-label={`${p.name}: ${t.visit}`}
              onClick={() => sfx.play('plop')}
            >
              {inner}
            </a>
          ) : (
            <div key={p.name} ref={set} className="reel-card">
              {inner}
            </div>
          );
        })}
      </div>

      <div className="reel-foot">
        <div className="reel-free" aria-hidden="true">
          <svg viewBox="0 0 60 34">
            <path pathLength={1} d="M4 4C10 20 28 27 54 23" />
            <path pathLength={1} d="M45 14L55 23L44 31" />
          </svg>
          <span>{t.free}</span>
        </div>
        <span className="reel-ring">
          <button
            type="button"
            onClick={() => {
              sfx.play('plop');
              onCta();
            }}
          >
            {t.cta}
          </button>
        </span>
      </div>
    </section>
  );
};
