import { useEffect } from 'react';
import { sfx } from './sfx';

const REVEAL_SELECTOR = '[data-reveal]';
const isRevealed = (el: HTMLElement) => el.getAttribute('data-revealed') === 'true';
const markRevealed = (el: HTMLElement) => {
  if (!isRevealed(el)) {
    el.setAttribute('data-revealed', 'true');
    // faint shimmer when a section headline arrives (throttled in sfx)
    if (el.getAttribute('data-reveal') === 'headline' && el.getBoundingClientRect().top > 0) sfx.play('reveal');
  }
};

/**
 * Progressive, once-only IntersectionObserver scroll reveal controller.
 * - Content remains visible by default if JS fails or reduced motion is preferred.
 * - Adds `reveal-ready` on <html> only while active, marks initially visible elements
 *   immediately via `data-revealed="true"` (immune to React className reconciliation),
 *   and reveals elements once on ~16-20% viewport intersection.
 */
export function useGlobalScrollReveal(dependencyKey: string, enabled = true): void {
  useEffect(() => {
    const root = document.documentElement;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !enabled || typeof IntersectionObserver === 'undefined') {
      root.classList.remove('reveal-ready');
      nodes.forEach((node) => markRevealed(node));
      return;
    }

    root.classList.add('reveal-ready');

    const vh = window.innerHeight || document.documentElement.clientHeight || 800;

    // Immediately reveal elements already within/above the initial viewport
    const pending: HTMLElement[] = [];
    nodes.forEach((node) => {
      if (isRevealed(node)) return;
      const rect = node.getBoundingClientRect();
      // Reveal immediately if element is already in view (top above 90% of viewport) or passed above
      if (rect.top <= vh * 0.9) {
        markRevealed(node);
      } else {
        pending.push(node);
      }
    });


    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.88) {
            markRevealed(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: [0.05, 0.18],
        rootMargin: '0px 0px -6% 0px',
      }
    );

    pending.forEach((el) => observer.observe(el));

    // Lightweight fast-jump / scroll safety check without heavy per-frame work
    let checkTimer: number | null = null;
    const checkScrolledPast = () => {
      if (checkTimer !== null) window.clearTimeout(checkTimer);
      checkTimer = window.setTimeout(() => {
        const curVh = window.innerHeight || 800;
        // Query fresh every time: components can remount (hot reload, view swaps)
        // with new nodes the observer never saw.
        document.querySelectorAll<HTMLElement>(`${REVEAL_SELECTOR}:not([data-revealed="true"])`).forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top <= curVh * 0.92) {
            markRevealed(el);
            observer.unobserve(el);
          }
        });
      }, 90);
    };

    window.addEventListener('scroll', checkScrolledPast, { passive: true });
    checkScrolledPast();
    window.addEventListener('resize', checkScrolledPast, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', checkScrolledPast);
      window.removeEventListener('resize', checkScrolledPast);
      if (checkTimer !== null) window.clearTimeout(checkTimer);
    };
  }, [dependencyKey, enabled]);
}
