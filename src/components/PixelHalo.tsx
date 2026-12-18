import React, { useEffect, useRef } from 'react';

/**
 * Scanner-style pixels orbiting the edge of its parent element.
 * Drop it inside any positioned element: the canvas covers the parent plus
 * `pad` px on every side and traces the parent's outline (a rounded rect
 * using the parent's border-radius, or a circle). Two "comet" heads travel
 * around the outline, dense at the edge and dissolving outwards.
 */

interface PixelHaloProps {
  palette: string[];
  shape?: 'rect' | 'circle';
  /** Extra canvas room around the element, px. */
  pad?: number;
  /** How far the pixels reach out from the edge, px. */
  reach?: number;
  /** Laps per second. */
  speed?: number;
  /** Always-on density (0..1) between the comet heads. */
  base?: number;
  className?: string;
}

const hash = (a: number, b: number, c: number) => {
  let h = (Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(c, 2147483647)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

export const PixelHalo: React.FC<PixelHaloProps> = ({
  palette,
  shape = 'rect',
  pad = 26,
  reach = 18,
  speed = 0.22,
  base = 0.18,
  className,
}) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !host || !ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0;
    let h = 0;
    let r = 0;
    let dpr = 1;
    const resize = () => {
      w = host.offsetWidth;
      h = host.offsetHeight;
      const br = parseFloat(getComputedStyle(host).borderTopLeftRadius) || 0;
      r = shape === 'circle' ? Math.min(w, h) / 2 : Math.min(br, w / 2, h / 2);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round((w + pad * 2) * dpr);
      canvas.height = Math.round((h + pad * 2) * dpr);
      canvas.style.width = `${w + pad * 2}px`;
      canvas.style.height = `${h + pad * 2}px`;
    };
    let visible = false;
    resize();
    // keep only a 1×1 bitmap until the effect is about to be seen
    canvas.width = 1;
    canvas.height = 1;
    const ro = new ResizeObserver(() => {
      if (visible) resize();
    });
    ro.observe(host);

    // Point + outward normal at arc length s along a rounded-rect outline.
    const outline = (s: number): [number, number, number, number] => {
      const sw = w - 2 * r;
      const sh = h - 2 * r;
      const arc = (Math.PI / 2) * r;
      const segs = [sw, arc, sh, arc, sw, arc, sh, arc];
      let d = s;
      let i = 0;
      while (i < 8 && d > segs[i]) {
        d -= segs[i];
        i++;
      }
      const a = r > 0 ? d / r : 0;
      switch (i) {
        case 0: return [r + d, 0, 0, -1];
        case 1: return [w - r + Math.sin(a) * r, r - Math.cos(a) * r, Math.sin(a), -Math.cos(a)];
        case 2: return [w, r + d, 1, 0];
        case 3: return [w - r + Math.cos(a) * r, h - r + Math.sin(a) * r, Math.cos(a), Math.sin(a)];
        case 4: return [w - r - d, h, 0, 1];
        case 5: return [r - Math.sin(a) * r, h - r + Math.cos(a) * r, -Math.sin(a), Math.cos(a)];
        case 6: return [0, h - r - d, -1, 0];
        default: return [r - Math.cos(a) * r, r - Math.sin(a) * r, -Math.cos(a), -Math.sin(a)];
      }
    };

    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was) resize();
      else if (!visible && was) {
        canvas.width = 1;
        canvas.height = 1;
      }
      if (visible && !was) raf = requestAnimationFrame(frame);
    }, { rootMargin: '200px 0px' });
    io.observe(canvas);

    const cell = 3;
    const frame = (now: number) => {
      if (!visible) return;
      raf = requestAnimationFrame(frame);
      const t = reduce ? 0 : now / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, pad * dpr, pad * dpr);
      ctx.clearRect(-pad, -pad, w + pad * 2, h + pad * 2);
      const per = 2 * (w + h - 4 * r) + 2 * Math.PI * r;
      if (per <= 0) return;
      const n = Math.floor(per / cell);
      const rows = Math.ceil(reach / cell);
      const tw = Math.floor(t * 9) + 97;
      const head = (t * speed) % 1;
      for (let i = 0; i < n; i++) {
        const u = i / n;
        // two comet heads, half a lap apart, with tails trailing behind
        let c = 0;
        for (const off of [0, 0.5]) {
          const dd = (((head + off - u) % 1) + 1) % 1; // distance behind the head
          c = Math.max(c, Math.pow(1 - Math.min(1, dd / 0.35), 2.2));
        }
        const dens = base + (1 - base) * c;
        const [x, y, nx, ny] = outline(u * per);
        for (let k = 0; k < rows; k++) {
          const p = Math.pow(1 - k / rows, 1.6) * dens * 0.95;
          if (hash(i, k, 5) >= p) continue;
          if (!reduce && hash(i, k, tw) < 0.22) continue;
          const h2 = hash(k, i, 13);
          const ci = Math.min(palette.length - 1, Math.floor((k / rows) * palette.length * 0.6 + h2 * 2.2));
          const sz = 1 + h2 * 1.6;
          const jx = (hash(i, k, 17) - 0.5) * 1.8;
          const jy = (hash(k, i, 19) - 0.5) * 1.8;
          ctx.fillStyle = palette[ci];
          ctx.fillRect(x + nx * (k * cell + 2) + jx - sz / 2, y + ny * (k * cell + 2) + jy - sz / 2, sz, sz);
        }
      }
    };

    return () => {
      visible = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [palette, shape, pad, reach, speed, base]);

  return (
    <canvas
      ref={ref}
      className={`pixel-halo${className ? ` ${className}` : ''}`}
      style={{ position: 'absolute', left: -pad, top: -pad, pointerEvents: 'none' }}
      aria-hidden="true"
    />
  );
};
