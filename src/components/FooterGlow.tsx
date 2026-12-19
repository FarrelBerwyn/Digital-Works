import React, { useEffect, useRef } from 'react';

/** Home box in % of the glow area, colour, and the opacity range it breathes in. */
const BLOBS = [
  { x: 46, y: 56, w: 92, h: 104, rgb: '20 78 196', lo: 0.62, hi: 0.85 }, // cobalt bed
  { x: 13, y: 62, w: 50, h: 84, rgb: '38 132 232', lo: 0.45, hi: 0.85 },
  { x: 86, y: 58, w: 56, h: 88, rgb: '30 128 240', lo: 0.5, hi: 0.9 },
  { x: 46, y: 52, w: 50, h: 100, rgb: '48 84 255', lo: 0.8, hi: 1 }, // electric core
  { x: 66, y: 60, w: 40, h: 80, rgb: '28 120 255', lo: 0.45, hi: 0.95 },
  { x: 26, y: 70, w: 30, h: 56, rgb: '84 196 255', lo: 0.15, hi: 0.55 }, // cyan highlights
  { x: 92, y: 56, w: 32, h: 60, rgb: '84 204 255', lo: 0.2, hi: 0.6 },
  { x: 84, y: 106, w: 54, h: 52, rgb: '7 16 34', lo: 0.4, hi: 0.85 }, // night pooling in the corners
  { x: 6, y: 106, w: 46, h: 50, rgb: '7 16 34', lo: 0.4, hi: 0.8 },
];

/** Bell-shaped falloff: no visible rim, unlike a two-stop gradient. */
const soft = (rgb: string) =>
  `radial-gradient(closest-side, ${[1, 0.96, 0.85, 0.7, 0.53, 0.36, 0.21, 0.1, 0.03, 0]
    .map((a, i) => `rgb(${rgb} / ${a}) ${Math.round((i * 100) / 9)}%`)
    .join(', ')})`;

const TAU = Math.PI * 2;
const between = (a: number, b: number) => a + Math.random() * (b - a);

/** Two slow sines with unrelated random periods: smooth, always moving, never repeating. */
const wander = () => {
  const p1 = between(9, 14);
  const p2 = between(15, 21);
  const o1 = Math.random() * TAU;
  const o2 = Math.random() * TAU;
  return (t: number) => 0.6 * Math.sin((t / p1) * TAU + o1) + 0.4 * Math.sin((t / p2) * TAU + o2);
};

/**
 * Ambient light behind the footer wordmark. Position, shape and strength of every
 * blob wander on their own random clocks (about 10-20 s a swing). Only transform
 * and opacity change, and nothing runs while the footer is off screen.
 */
export const FooterGlow: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    // Gentler, not frozen, for visitors who ask for less motion
    const amp = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.3 : 1;
    const blobs = ([...root.children] as HTMLElement[]).map((el, i) => ({
      el,
      b: BLOBS[i],
      x: wander(),
      y: wander(),
      sx: wander(),
      sy: wander(),
      r: wander(),
      o: wander(),
    }));
    let raf = 0;

    const frame = (now: number) => {
      const t = now / 1000;
      for (const { el, b, x, y, sx, sy, r, o } of blobs) {
        el.style.transform =
          `translate3d(${(x(t) * 38 * amp).toFixed(2)}%, ${(y(t) * 13 * amp).toFixed(2)}%, 0) ` +
          `rotate(${(r(t) * 9 * amp).toFixed(2)}deg) ` +
          `scale(${(1.06 + sx(t) * 0.24 * amp).toFixed(3)}, ${(1.02 + sy(t) * 0.18 * amp).toFixed(3)})`;
        el.style.opacity = ((b.lo + b.hi) / 2 + (o(t) * (b.hi - b.lo)) / 2).toFixed(3);
      }
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame(frame);
    });
    io.observe(root);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="fglow" ref={ref}>
      {BLOBS.map((b, i) => (
        <i
          key={i}
          style={{
            left: `${b.x - b.w / 2}%`,
            top: `${b.y - b.h / 2}%`,
            width: `${b.w}%`,
            height: `${b.h}%`,
            background: soft(b.rgb),
            opacity: (b.lo + b.hi) / 2,
          }}
        />
      ))}
    </div>
  );
};
