import React, { useEffect, useRef, useState } from 'react';
import { Lang } from '../data/fusionifyData';
import { SEAL_PATH } from './SealDefs';

export const CustomCursor: React.FC<{ lang: Lang }> = ({ lang }) => {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [isLink, setIsLink] = useState(false);
  const [isDown, setIsDown] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [labelText, setLabelText] = useState('');

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;

    document.documentElement.classList.add('has-cursor');
    let tx = -200;
    let ty = -200;
    let rx = -200;
    let ry = -200;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!ready) setReady(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        const cursorEl = target.closest<HTMLElement>('[data-cursor]');
        const interactive = target.closest('a, button, summary, [data-cursor]');
        setIsLink(Boolean(interactive));

        const cursorKind = cursorEl?.dataset.cursor || '';
        const explicitLabel = cursorEl?.dataset.cursorLabel || '';
        if (explicitLabel) {
          setLabelText(explicitLabel);
        } else if (cursorKind === 'poke') {
          setLabelText(lang === 'en' ? 'poke!' : 'colek!');
        } else if (cursorKind === 'drag') {
          setLabelText(lang === 'en' ? 'drag!' : 'tarik!');
        } else if (cursorKind === 'view') {
          setLabelText(lang === 'en' ? 'view' : 'lihat');
        } else {
          setLabelText('');
        }

        const darkParent = target.closest('.sec.blue, .dusk, .footer, .loader, .drawer.open, .mk-ask');
        setIsDark(Boolean(darkParent));
      }
    };

    const onDown = () => setIsDown(true);
    const onUp = () => setIsDown(false);
    const onLeave = () => setReady(false);

    const tick = () => {
      rx += (tx - rx) * 0.18;
      ry += (ty - ry) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.translate = `${rx.toFixed(1)}px ${ry.toFixed(1)}px`;
      }
      if (labelRef.current) {
        labelRef.current.style.translate = `${(rx + 18).toFixed(1)}px ${(ry + 16).toFixed(1)}px`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [lang, ready]);

  return (
    <div
      className={`cursor ${ready ? 'ready' : ''} ${isLink ? 'link' : ''} ${isDown ? 'down' : ''} ${
        isDark ? 'dark' : ''
      } ${labelText ? 'labelled' : ''}`}
      aria-hidden="true"
    >
      <div className="cursor-ring" ref={ringRef}>
        <svg viewBox="0 0 100 100">
          <path d={SEAL_PATH} />
        </svg>
      </div>
      <div className="dot" ref={dotRef} />
      <div className="label" ref={labelRef}>
        {labelText}
      </div>
    </div>
  );
};
