import React, { useEffect, useRef } from 'react';

/**
 * Scanner-style pixel foam along the edge of a live SVG path.
 *
 * The path's outline is sampled once (in its own coordinates, with the outward
 * normal), then mapped through the path's current screen matrix every frame.
 * So the pixels ride every CSS/SVG transform the wave already has: drift
 * animations, scroll sweeps, parallax. Dense at the edge, thinning outwards
 * like the scanner dissolve; loose spray drifts with the wave and bursts on
 * scroll.
 */

interface PixelFoamProps {
  /** Path whose edge gets the foam. */
  pathRef: React.RefObject<SVGPathElement | null>;
  /** Only sample outline points where this returns true (path-local coords). */
  edgeFilter?: (x: number, y: number) => boolean;
  /** Outward spray palette, densest first (closest to the edge). */
  palette: string[];
  /** Pixels just inside the fill (into the shape), sparser. */
  innerPalette?: string[];
  /** How far the dither reaches outwards, px. */
  reach?: number;
  /** How far it reaches into the shape, px. */
  innerReach?: number;
  /** Horizontal drift of loose spray, px/s (negative = left). */
  drift?: number;
  className?: string;
}

const hash = (a: number, b: number, c: number) => {
  let h = (Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(c, 2147483647)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

interface Sample {
  x: number;
  y: number;
  nx: number; // outward normal, local coords
  ny: number;
}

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

export const PixelFoam: React.FC<PixelFoamProps> = ({
  pathRef,
  edgeFilter,
  palette,
  innerPalette,
  reach = 46,
  innerReach = 14,
  drift = 0,
  className,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ edgeFilter, palette, innerPalette, reach, innerReach, drift });
  opts.current = { edgeFilter, palette, innerPalette, reach, innerReach, drift };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let samples: Sample[] = [];
    let sampledFor: SVGPathElement | null = null;
    let W = 0;
    let H = 0;
    let dpr = 1;
    const sparks: Spark[] = [];
    let lastScroll = window.scrollY;
    let scrollVel = 0;

    const sample = (path: SVGPathElement) => {
      // getPointAtLength is O(path) per call, so keep the count modest and
      // derive tangents from neighbouring samples instead of extra lookups.
      const L = path.getTotalLength();
      const n = Math.min(720, Math.max(80, Math.round(L / 6)));
      const { edgeFilter: f } = opts.current;
      const pts: { x: number; y: number }[] = [];
      for (let i = 0; i <= n; i++) {
        const p = path.getPointAtLength((i / n) * L);
        pts.push({ x: p.x, y: p.y });
      }
      const out: Sample[] = [];
      let flip = 1;
      for (let i = 0; i < n; i++) {
        const p = pts[i];
        if (f && !f(p.x, p.y)) continue;
        const q = pts[i + 1];
        const tl = Math.hypot(q.x - p.x, q.y - p.y) || 1;
        let nx = -(q.y - p.y) / tl;
        let ny = (q.x - p.x) / tl;
        // which side is outside only changes slowly: probe the fill every few samples
        if (i % 8 === 0) {
          try {
            flip = path.isPointInFill(new DOMPoint(p.x + nx * 3, p.y + ny * 3)) ? -1 : 1;
          } catch {
            flip = 1;
          }
        }
        nx *= flip;
        ny *= flip;
        out.push({ x: p.x, y: p.y, nx, ny });
      }
      samples = out;
      sampledFor = path;
    };

    // Sample the path while the browser is idle, long before the wave scrolls
    // into view, so the first visible frame never pays for it.
    type IdleWin = Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const w = window as IdleWin;
    const idleSample = () => {
      const path = pathRef.current;
      if (path && sampledFor !== path) sample(path);
    };
    let idleId = 0;
    const scheduleSample = () => {
      if (idleId) return;
      idleId = w.requestIdleCallback
        ? w.requestIdleCallback(idleSample, { timeout: 400 })
        : window.setTimeout(idleSample, 50);
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width;
      H = r.height;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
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

    const onScroll = () => {
      const y = window.scrollY;
      scrollVel += y - lastScroll;
      lastScroll = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    let raf = 0;
    let prev = performance.now();
    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was) {
        resize();
        scheduleSample();
      }
      else if (!visible && was) {
        canvas.width = 1;
        canvas.height = 1;
      }
      if (visible && !was) {
        prev = performance.now();
        raf = requestAnimationFrame(frame);
      }
    }, { rootMargin: '700px 0px' });
    io.observe(canvas);

    const frame = (now: number) => {
      if (!visible) return;
      raf = requestAnimationFrame(frame);
      const path = pathRef.current;
      if (!path) return;
      if (sampledFor !== path) sample(path);

      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      const t = now / 1000;
      const o = opts.current;

      const ctm = path.getScreenCTM();
      if (!ctm) return;
      const cr = canvas.getBoundingClientRect();
      const m = new DOMMatrix([ctm.a, ctm.b, ctm.c, ctm.d, ctm.e - cr.left, ctm.f - cr.top]);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const cell = 3;
      const outRows = Math.ceil(o.reach / cell);
      const inRows = Math.ceil(o.innerReach / cell);
      const tw = Math.floor(t * 9) + 97;
      const sv = scrollVel;
      scrollVel *= Math.exp(-dt * 8);
      const burst = Math.min(1, Math.abs(sv) / 40);
      // Thin out samples on screen to ~1 per cell width.
      let lastX = -1e9;
      let lastY = -1e9;

      for (let i = 0; i < samples.length; i++) {
        const s = samples[i];
        const sx = m.a * s.x + m.c * s.y + m.e;
        const sy = m.b * s.x + m.d * s.y + m.f;
        if (sx < -o.reach || sx > W + o.reach || sy < -o.reach || sy > H + o.reach) continue;
        if (Math.abs(sx - lastX) + Math.abs(sy - lastY) < cell * 0.9) continue;
        lastX = sx;
        lastY = sy;
        // normal in screen space
        let nx = m.a * s.nx + m.c * s.ny;
        let ny = m.b * s.nx + m.d * s.ny;
        const nl = Math.hypot(nx, ny) || 1;
        nx /= nl;
        ny /= nl;

        // outward spray (dense at the edge, thinning out)
        for (let k = 0; k < outRows; k++) {
          const d = k / outRows;
          const p = Math.pow(1 - d, 1.7) * 0.9;
          if (hash(i, k, 3) >= p) continue;
          if (!reduce && hash(i, k, tw) < 0.22) continue;
          const h2 = hash(k, i, 31);
          const ci = Math.min(o.palette.length - 1, Math.floor(d * o.palette.length * 0.7 + h2 * 2));
          const jx = (hash(i, k, 7) - 0.5) * 2.4;
          const jy = (hash(k, i, 11) - 0.5) * 2.4;
          const sz = 1.1 + h2 * 1.7;
          ctx.fillStyle = o.palette[ci];
          ctx.fillRect(sx + nx * k * cell + jx, sy + ny * k * cell + jy, sz, sz);
        }
        // a few pixels eaten into the fill
        const ip = o.innerPalette;
        if (ip && ip.length) {
          for (let k = 1; k <= inRows; k++) {
            const d = k / (inRows + 1);
            if (hash(i, k, 53) >= Math.pow(1 - d, 2) * 0.55) continue;
            if (!reduce && hash(i, k, tw + 5) < 0.25) continue;
            const h2 = hash(k, i, 59);
            ctx.fillStyle = ip[Math.floor(h2 * ip.length)];
            const sz = 1 + h2 * 1.4;
            ctx.fillRect(sx - nx * k * cell, sy - ny * k * cell, sz, sz);
          }
        }

        // loose spray: a trickle always, more while scrolling
        if (!reduce && Math.random() < 0.012 + burst * 0.06 && sparks.length < 260) {
          const sp = 20 + Math.random() * 50 + burst * 90;
          sparks.push({
            x: sx + nx * 4,
            y: sy + ny * 4,
            vx: nx * sp + o.drift * (0.6 + Math.random() * 0.6) + (Math.random() - 0.5) * 20,
            vy: ny * sp - Math.sign(sv) * burst * 40 + (Math.random() - 0.5) * 20,
            s: 0.9 + Math.random() * 1.8,
            c: o.palette[Math.floor(Math.random() * o.palette.length)],
            life: 0,
            max: 0.4 + Math.random() * 0.9,
          });
        }
      }

      for (let j = sparks.length - 1; j >= 0; j--) {
        const sp = sparks[j];
        sp.life += dt;
        if (sp.life >= sp.max) {
          sparks.splice(j, 1);
          continue;
        }
        sp.vx *= 1 - dt * 1.5;
        sp.vy = sp.vy * (1 - dt * 1.5) + 30 * dt; // a little gravity, like water
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        ctx.globalAlpha = Math.min(1, (sp.max - sp.life) * 2.2);
        ctx.fillStyle = sp.c;
        ctx.fillRect(sp.x, sp.y, sp.s, sp.s);
      }
      ctx.globalAlpha = 1;
    };

    return () => {
      if (w.cancelIdleCallback) w.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
      visible = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathRef]);

  return <canvas ref={canvasRef} className={`pixel-foam${className ? ` ${className}` : ''}`} aria-hidden="true" />;
};
