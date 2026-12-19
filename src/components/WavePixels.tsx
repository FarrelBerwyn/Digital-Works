import React, { useEffect, useRef } from 'react';

/**
 * Pixel water inside the wave: a dithered caustic net drawn on a square grid,
 * light blue inside the white wave and white inside the translucent blue swell.
 * Nothing is drawn on the solid blue above. The pattern is anchored to the
 * front wave, so it travels with the same drift.
 */

interface WavePixelsProps {
  frontRef: React.RefObject<SVGPathElement | null>;
  backRef: React.RefObject<SVGPathElement | null>;
}

const VIEW_W = 2880;
const VIEW_H = 112;
const STEP = 4; // svg units per lookup entry

const ON_WHITE = ['#dcecff', '#bcdcfb', '#8fc3f5'];
const ON_SWELL = ['#9cc8f5', '#cfe6ff', '#ffffff'];
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

/** Height of a wave's top edge for every STEP svg units, read from its cubic segments. */
const buildTable = (path: SVGPathElement) => {
  const table = new Float32Array(VIEW_W / STEP + 1).fill(VIEW_H);
  const nums = (path.getAttribute('d') ?? '').split('L')[0].match(/-?[\d.]+/g)?.map(Number) ?? [];
  let [x0, y0] = nums;
  for (let i = 2; i + 5 < nums.length; i += 6) {
    const [x1, y1, x2, y2, x3, y3] = nums.slice(i, i + 6);
    const n = Math.ceil((x3 - x0) / 2) * 2;
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      const m = 1 - t;
      const x = m * m * m * x0 + 3 * m * m * t * x1 + 3 * m * t * t * x2 + t * t * t * x3;
      const y = m * m * m * y0 + 3 * m * m * t * y1 + 3 * m * t * t * y2 + t * t * t * y3;
      table[Math.min(table.length - 1, Math.round(x / STEP))] = y;
    }
    x0 = x3;
    y0 = y3;
  }
  return table;
};

export const WavePixels: React.FC<WavePixelsProps> = ({ frontRef, backRef }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const front = frontRef.current;
    const back = backRef.current;
    const frontSvg = front?.ownerSVGElement;
    const backSvg = back?.ownerSVGElement;
    if (!canvas || !ctx || !front || !back || !frontSvg || !backSvg) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frontTable = buildTable(front);
    const backTable = buildTable(back);
    let W = 0;
    let H = 0;
    let dpr = 1;
    let visible = false;
    let raf = 0;
    let last = 0;
    let time = 0;
    let lastScroll = window.scrollY;

    const resize = () => {
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
    };

    const draw = () => {
      const cr = canvas.getBoundingClientRect();
      const fr = frontSvg.getBoundingClientRect();
      const br = backSvg.getBoundingClientRect();
      const cell = W < 768 ? 4 : 5;
      const size = cell - 1.5;
      const depth = H - (fr.top - cr.top) - fr.height * 0.2;
      const fx = VIEW_W / fr.width;
      const bx = VIEW_W / br.width;
      const buckets: number[][] = [[], [], [], [], [], []];
      // columns ride on the wave, so pixels never shimmer against its edge
      const shift = (((fr.left - cr.left) % cell) + cell) % cell;
      const col0 = Math.round((cr.left + shift - fr.left) / cell);
      const cols = Math.ceil(W / cell) + 1;
      const rows = Math.ceil(H / cell);

      for (let c = -1; c < cols; c++) {
        const x = c * cell + shift;
        const u = (c + col0) * cell;
        const fi = Math.max(0, Math.min(frontTable.length - 1, Math.round(((x + cr.left - fr.left) * fx) / STEP)));
        const bi = Math.max(0, Math.min(backTable.length - 1, Math.round(((x + cr.left - br.left) * bx) / STEP)));
        const fy = fr.top - cr.top + (frontTable[fi] / VIEW_H) * fr.height;
        const by = br.top - cr.top + (backTable[bi] / VIEW_H) * br.height;
        for (let r = Math.max(0, Math.ceil(Math.min(fy, by) / cell)); r < rows; r++) {
          const y = r * cell;
          const inWhite = y >= fy + 1;
          // keep whole pixels inside the swell, off the solid blue and the white edge
          if (!inWhite && (y < by + 1 || y + size > fy)) continue;
          const d = y - fy;
          // two warped ripples; where they cancel out we get the bright net of water
          const n =
            Math.sin(u * 0.026 + 1.7 * Math.sin(d * 0.055 + time * 0.7)) +
            Math.sin(d * 0.12 - time * 0.9 + 1.5 * Math.sin(u * 0.017 - time * 0.45));
          let v = 1 - Math.abs(n) / 0.62;
          if (inWhite) {
            const fade = 1 - d / depth;
            if (fade <= 0) break;
            // a soft crest line right under the edge, then the net fades with depth
            v = Math.max(v, 0.95 - d / 14) * Math.min(1, fade * 1.5);
          }
          if (v <= BAYER[(((c + col0) & 3) << 2) | (r & 3)] * 0.9) continue;
          const tone = v > 0.8 ? 2 : v > 0.45 ? 1 : 0;
          buckets[(inWhite ? 0 : 3) + tone].push(x, y);
        }
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      buckets.forEach((b, i) => {
        ctx.fillStyle = i < 3 ? ON_WHITE[i] : ON_SWELL[i - 3];
        for (let k = 0; k < b.length; k += 2) ctx.fillRect(b[k], b[k + 1], size, size);
      });
    };

    const frame = (now: number) => {
      if (!visible) return;
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      // scrolling stirs the water a little
      const y = window.scrollY;
      if (!reduce) time += dt + Math.min(0.06, Math.abs(y - lastScroll) * 0.0012);
      lastScroll = y;
      draw();
    };

    // 1×1 bitmap until the wave is close to the viewport
    canvas.width = 1;
    canvas.height = 1;
    const ro = new ResizeObserver(() => {
      if (visible) resize();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting === visible) return;
        visible = e.isIntersecting;
        if (visible) {
          resize();
          last = performance.now();
          lastScroll = window.scrollY;
          raf = requestAnimationFrame(frame);
        } else {
          cancelAnimationFrame(raf);
          canvas.width = 1;
          canvas.height = 1;
        }
      },
      { rootMargin: '200px 0px' }
    );
    io.observe(canvas);

    return () => {
      visible = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [frontRef, backRef]);

  return <canvas ref={canvasRef} className="wave-pixels" aria-hidden="true" />;
};
