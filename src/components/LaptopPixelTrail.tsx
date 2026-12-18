import React, { useEffect, useRef } from 'react';

/**
 * Pixel exhaust under the floating laptop: a dithered stream pours from the
 * underside (front lip + right edge) down and back, dissolving like the
 * scanner, so the laptop reads as flying on pixels. Lives inside
 * .laptop-body, so it bobs with the laptop.
 */

const VB_W = 540;
// Emitter edges in the laptop SVG viewBox (bottom lip, then right edge).
const EDGES: [number, number, number, number][] = [
  [48, 352, 366, 387],
  [366, 387, 482, 272],
];
// Stream direction (down and a little back-left), viewBox units.
const DIR = (() => {
  const x = -0.42;
  const y = 1;
  const l = Math.hypot(x, y);
  return [x / l, y / l] as const;
})();
const PALETTE = ['#0d6cd7', '#1b7ce4', '#2a85e6', '#539de9', '#8cc2f5', '#cfe6ff'];

const hash = (a: number, b: number, c: number) => {
  let h = (Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(c, 2147483647)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  s: number;
  c: string;
  life: number;
  max: number;
}

export const LaptopPixelTrail: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let W = 0;
    let H = 0;
    let k = 1; // px per viewBox unit
    let dpr = 1;
    const resize = () => {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      k = W / VB_W;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    };
    let visible = false;
    resize();
    // keep only a 1×1 bitmap until the effect is about to be seen
    canvas.width = 1;
    canvas.height = 1;
    const ro = new ResizeObserver(() => {
      if (visible) resize();
    });
    ro.observe(canvas);

    const sparks: Spark[] = [];
    let raf = 0;
    let prev = performance.now();
    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was) resize();
      else if (!visible && was) {
        canvas.width = 1;
        canvas.height = 1;
      }
      if (visible && !was) {
        prev = performance.now();
        raf = requestAnimationFrame(frame);
      }
    }, { rootMargin: '200px 0px' });
    io.observe(canvas);

    const frame = (now: number) => {
      if (!visible) return;
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      const t = reduce ? 0 : now / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const cell = 3; // px
      const reachPx = 120 * k;
      const rows = Math.ceil(reachPx / cell);
      const flow = Math.floor(t * 16); // pattern slides down the stream
      const tw = Math.floor(t * 9) + 97;
      const dx = DIR[0];
      const dy = DIR[1];

      let idx = 0;
      for (const [x0, y0, x1, y1] of EDGES) {
        const len = Math.hypot(x1 - x0, y1 - y0) * k;
        const n = Math.floor(len / cell);
        for (let i = 0; i < n; i++, idx++) {
          const u = i / n;
          const ex = (x0 + (x1 - x0) * u) * k;
          const ey = (y0 + (y1 - y0) * u) * k;
          // fuller in the middle of the laptop, thinner at the corners
          const edgeFade = 0.4 + 0.6 * Math.sin(Math.PI * u);
          for (let r = 0; r < rows; r++) {
            const d = r / rows;
            const p = Math.pow(1 - d, 1.5) * 0.85 * edgeFade;
            if (hash(idx, r - flow, 3) >= p) continue;
            if (!reduce && hash(idx, r, tw) < 0.2) continue;
            const h2 = hash(r - flow, idx, 29);
            const ci = Math.min(PALETTE.length - 1, Math.floor(d * PALETTE.length * 0.8 + h2 * 2));
            const sz = 1.1 + h2 * 1.6;
            const jx = (hash(idx, r, 7) - 0.5) * 2;
            ctx.globalAlpha = 1 - d * 0.65;
            ctx.fillStyle = PALETTE[ci];
            ctx.fillRect(ex + dx * r * cell + jx, ey + dy * r * cell, sz, sz);
          }
          if (!reduce && Math.random() < 0.02 && sparks.length < 160) {
            const sp = 40 + Math.random() * 60;
            sparks.push({
              x: ex,
              y: ey,
              vx: dx * sp + (Math.random() - 0.5) * 18,
              vy: dy * sp,
              s: 1 + Math.random() * 1.8,
              c: PALETTE[Math.floor(Math.random() * PALETTE.length)],
              life: 0,
              max: 0.6 + Math.random() * 1.1,
            });
          }
        }
      }

      for (let j = sparks.length - 1; j >= 0; j--) {
        const sp = sparks[j];
        sp.life += dt;
        if (sp.life >= sp.max) {
          sparks.splice(j, 1);
          continue;
        }
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        ctx.globalAlpha = Math.min(1, (sp.max - sp.life) * 1.8) * 0.9;
        ctx.fillStyle = sp.c;
        ctx.fillRect(sp.x, sp.y, sp.s, sp.s);
      }
      ctx.globalAlpha = 1;
    };

    return () => {
      visible = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="laptop-trail" aria-hidden="true" />;
};
