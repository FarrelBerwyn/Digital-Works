import React, { useEffect, useState } from 'react';
import { Lang, UI_COPY } from '../data/fusionifyData';
import { sfx } from '../utils/sfx';
import { BrandMark, BrandWordmark, IkonExternal } from './SealDefs';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  onNavigate: (path: string, hash?: string) => void;
  currentPath: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  soundOn,
  onToggleSound,
  onNavigate,
  currentPath,
}) => {
  const t = UI_COPY[lang];
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y > 220 && y > lastY + 8 && !drawerOpen) {
        setHidden(true);
      } else if (y < lastY - 4 || y <= 140) {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [drawerOpen]);

  useEffect(() => {
    document.documentElement.classList.toggle('scroll-lock', drawerOpen);
    return () => document.documentElement.classList.remove('scroll-lock');
  }, [drawerOpen]);

  const goSection = (e: React.MouseEvent, hash: string) => {
    e.preventDefault();
    sfx.play('tick');
    setDrawerOpen(false);
    onNavigate(lang === 'en' ? '/en/' : '/', hash);
  };

  const goRoute = (e: React.MouseEvent, route: string) => {
    e.preventDefault();
    sfx.play('plop');
    setDrawerOpen(false);
    onNavigate(route);
  };

  const waHref = `https://wa.me/6282199004882?text=${encodeURIComponent(
    lang === 'en'
      ? "Hello DIGITALWORKS, I'd like to consult about building a website via WhatsApp."
      : 'Halo DIGITALWORKS, saya ingin konsultasi mengenai pembuatan website melalui WhatsApp.'
  )}`;

  return (
    <>
      <header className={`nav ${scrolled ? 'scrolled' : ''} ${hidden ? 'hide' : ''}`}>
        <a
          className="brand"
          href={lang === 'en' ? '/en/' : '/'}
          onClick={(e) => goRoute(e, lang === 'en' ? '/en/' : '/')}
          aria-label="DIGITALWORKS"
        >
          <BrandMark className="brand-mark" />
          <BrandWordmark className="brand-word" />
        </a>

        <nav aria-label="Main navigation">
          <ul className="nav-links">
            <li>
              <a href="#solusi" onClick={(e) => goSection(e, '#solusi')}>
                {t.nav.ecosystem}
              </a>
            </li>
            <li>
              <a href="#karya" onClick={(e) => goSection(e, '#karya')}>
                {t.nav.works}
              </a>
            </li>
            <li>
              <a href="#proses-kerja" onClick={(e) => goSection(e, '#proses-kerja')}>
                {t.nav.journey}
              </a>
            </li>
            <li>
              <a href="#keunggulan" onClick={(e) => goSection(e, '#keunggulan')}>
                {t.nav.vision}
              </a>
            </li>
            <li>
              <a
                href="#karya"
                onClick={(e) => goSection(e, '#karya')}
              >
                Portofolio
              </a>
            </li>
          </ul>
        </nav>

        <div className="nav-tools">
          <button
            className="icon-btn sound-btn"
            type="button"
            aria-pressed={soundOn}
            onClick={onToggleSound}
            aria-label={t.nav.soundLabel}
            title={t.nav.soundLabel}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 10v4h3l5 4V6L7 10H4z" fill="currentColor" strokeWidth="1.6" />
              <path className="w1" d="M15.5 9.5a3.5 3.5 0 0 1 0 5" />
              <path className="w2" d="M18 7a7 7 0 0 1 0 10" />
              <path className="x" d="M16 9.5l5 5M21 9.5l-5 5" />
            </svg>
          </button>

          <button
            type="button"
            className="lang"
            onClick={() => {
              sfx.play('tick');
              onToggleLang();
            }}
            aria-label={t.nav.langSwitchLabel}
          >
            <b className={lang === 'id' ? 'on' : ''}>ID</b>
            <i aria-hidden="true">/</i>
            <b className={lang === 'en' ? 'on' : ''}>EN</b>
          </button>

          <a
            className="btn"
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            title={t.nav.ctaTitle}
            aria-label={`${t.nav.cta} · ${t.nav.ctaTitle}`}
            onClick={() => sfx.play('plop')}
          >
            {t.nav.cta}
            <IkonExternal />
          </a>

          <button
            className="icon-btn menu-btn"
            type="button"
            aria-expanded={drawerOpen}
            aria-controls="drawer"
            onClick={() => {
              sfx.play('tick');
              setDrawerOpen((v) => !v);
            }}
            aria-label="Menu"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path className="l1" d="M4 8h16" />
              <path className="l2" d="M4 16h10" />
            </svg>
          </button>
        </div>
      </header>

      <div
        className={`drawer ${drawerOpen ? 'open' : ''}`}
        id="drawer"
        aria-hidden={!drawerOpen}
      >
        <ul>
          <li>
            <a href="#solusi" onClick={(e) => goSection(e, '#solusi')}>
              {t.nav.ecosystem}
            </a>
          </li>
          <li>
            <a href="#karya" onClick={(e) => goSection(e, '#karya')}>
              {t.nav.works}
            </a>
          </li>
          <li>
            <a href="#proses-kerja" onClick={(e) => goSection(e, '#proses-kerja')}>
              {t.nav.journey}
            </a>
          </li>
          <li>
            <a href="#keunggulan" onClick={(e) => goSection(e, '#keunggulan')}>
              {t.nav.vision}
            </a>
          </li>
          <li>
            <a href="#karya" onClick={(e) => goSection(e, '#karya')}>
              Portofolio
            </a>
          </li>
          <li>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                sfx.play('plop');
                setDrawerOpen(false);
              }}
            >
              {t.nav.cta} ↗
            </a>
          </li>
        </ul>
        <div className="drawer-tools">
          <button
            type="button"
            className={`drawer-chip${soundOn ? ' on' : ''}`}
            aria-pressed={soundOn}
            onClick={onToggleSound}
          >
            {soundOn ? (lang === 'en' ? 'Sound on' : 'Suara aktif') : lang === 'en' ? 'Sound off' : 'Suara mati'}
          </button>
          <button
            type="button"
            className="drawer-chip"
            onClick={() => {
              sfx.play('tick');
              onToggleLang();
            }}
            aria-label={t.nav.langSwitchLabel}
          >
            <b className={lang === 'id' ? 'on' : ''}>ID</b> / <b className={lang === 'en' ? 'on' : ''}>EN</b>
          </button>
        </div>
      </div>
    </>
  );
};
