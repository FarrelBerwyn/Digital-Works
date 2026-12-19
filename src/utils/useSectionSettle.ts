import { useEffect } from 'react';

const SECTIONS =
  '.hero-pin-wrap, #solusi, #karya, .prs, .reel, #keunggulan, #proses-kerja, #faq, .dusk, .footer';

/**
 * Phones only; on larger screens scrolling is left alone.
 * Once scrolling has stopped, glide on to the next section edge in the direction
 * the visitor was moving. It never pulls back to where they came from and any
 * new input cancels it, so scrolling itself stays completely native.
 */
export function useSectionSettle(active: boolean) {
  useEffect(() => {
    if (!active || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const phone = window.matchMedia('(max-width: 767px)');
    let timer = 0;
    let rest = window.scrollY;
    let held = false;
    let gliding = false;

    const settle = () => {
      const y = window.scrollY;
      if (gliding) {
        gliding = false;
        rest = y;
        return;
      }
      const move = y - rest;
      rest = y;
      if (!phone.matches || held || Math.abs(move) < 24) return;
      if (document.documentElement.classList.contains('scroll-lock')) return;
      if (document.activeElement?.matches('input, textarea, select')) return;

      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      const points = [...document.querySelectorAll<HTMLElement>(SECTIONS)].map((el) =>
        Math.min(max, Math.round(el.getBoundingClientRect().top + y))
      );
      points.push(max);
      points.sort((a, b) => a - b);
      if (points.some((p) => Math.abs(p - y) < 3)) return;

      let before = 0;
      let after = max;
      for (const p of points) {
        if (p < y) before = p;
        else {
          after = p;
          break;
        }
      }
      // Sections that fit the screen go edge to edge; inside a taller one only
      // the last stretch is pulled in, so its content can be read freely.
      const reach = vh * (after - before <= vh * 1.12 ? 0.92 : 0.3);
      const target = move > 0 ? after : before;
      if (Math.abs(target - y) > reach) return;
      gliding = true;
      window.scrollTo({ top: target, behavior: 'smooth' });
    };

    const queue = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 150);
    };
    const cancel = () => {
      if (gliding) rest = window.scrollY;
      gliding = false;
    };
    const hold = () => {
      held = true;
      cancel();
    };
    const release = (e: Event) => {
      if (e instanceof TouchEvent && e.touches.length) return;
      held = false;
      queue();
    };

    const opt = { passive: true } as const;
    window.addEventListener('scroll', queue, opt);
    window.addEventListener('wheel', cancel, opt);
    window.addEventListener('keydown', cancel);
    window.addEventListener('touchstart', hold, opt);
    window.addEventListener('touchend', release, opt);
    window.addEventListener('touchcancel', release, opt);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('wheel', cancel);
      window.removeEventListener('keydown', cancel);
      window.removeEventListener('touchstart', hold);
      window.removeEventListener('touchend', release);
      window.removeEventListener('touchcancel', release);
    };
  }, [active]);
}
