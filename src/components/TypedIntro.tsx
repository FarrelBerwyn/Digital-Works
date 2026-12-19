import React, { useEffect, useRef, useState } from 'react';

/**
 * Handwritten line that opens the Solusi section. It is written by the scroll
 * position, not a timer, so it is always complete by the time the section has
 * settled, however fast the page gets there.
 */
export const TypedIntro: React.FC<{ text: string }> = ({ text }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const [part, setPart] = useState(0);

  useEffect(() => {
    const section = ref.current?.closest('section');
    if (!section) return;
    const update = () => {
      const vh = window.innerHeight || 1;
      const risen = 1 - section.getBoundingClientRect().top / vh;
      // Starts once the line is well on screen, done while the page still moves
      setPart(Math.max(0, Math.min(1, (risen - 0.32) / 0.5)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const n = Math.round(part * text.length);
  return (
    <p className="sol-intro" ref={ref} aria-label={text}>
      <span aria-hidden="true">
        {text.slice(0, n)}
        <i className={n > 0 && n < text.length ? 'on' : ''} />
        <span className="rest">{text.slice(n)}</span>
      </span>
    </p>
  );
};
