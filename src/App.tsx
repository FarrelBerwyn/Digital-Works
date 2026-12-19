import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useSectionSettle } from './utils/useSectionSettle';
import { ContactJarSection } from './components/ContactJarSection';
import { CustomCursor } from './components/CustomCursor';
import { DuskFooter } from './components/DuskFooter';
import { HeroSection } from './components/HeroSection';
import { MainSections } from './components/MainSections';
import { SolutionsSection } from './components/SolutionsSection';
import { Navbar } from './components/Navbar';
import { BrandMark, IkonArrowRight, SEAL_PATH, SealDefs } from './components/SealDefs';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import {
  KabarPage,
  LegalPage,
  MediaKitPage,
  ProjectCaseStudyPage,
} from './components/SubPages';
import {
  ECOSYSTEM_PROJECTS,
  Lang,
  PROJECTS,
  UI_COPY,
  WEBSITE_SERVICES,
} from './data/fusionifyData';
import { useGlobalScrollReveal } from './utils/scrollReveal';
import { sfx } from './utils/sfx';

type ActiveView =
  | { type: 'home' }
  | { type: 'service'; slug: string }
  | { type: 'project'; slug: string }
  | { type: 'kabar'; slug?: string }
  | { type: 'media-kit' }
  | { type: 'privasi' }
  | { type: 'syarat-ketentuan' };

function normalizePath(raw: string): string {
  if (!raw) return '/';
  const cleaned = raw.split('?')[0].split('#')[0];
  if (cleaned === '/') return '/';
  return cleaned.endsWith('/') ? cleaned : `${cleaned}/`;
}

function parseRoute(pathname: string): { view: ActiveView; routeLang?: Lang } {
  const path = normalizePath(pathname);
  if (path === '/en/') {
    return { view: { type: 'home' }, routeLang: 'en' };
  }
  const matchedService = WEBSITE_SERVICES.find((s) => `/${s.id}/` === path);
  if (matchedService) {
    return { view: { type: 'service', slug: matchedService.id } };
  }
  if (path.startsWith('/projects/')) {
    const slug = path.replace(/^\/projects\//, '').replace(/\/$/, '');
    const allProjects = [...PROJECTS, ...ECOSYSTEM_PROJECTS];
    const exists = allProjects.some((p) => p.slug === slug);
    return { view: { type: 'project', slug: exists ? slug : PROJECTS[0].slug } };
  }
  if (path.startsWith('/kabar/')) {
    const slug = path.replace(/^\/kabar\//, '').replace(/\/$/, '');
    return { view: { type: 'kabar', slug: slug || undefined } };
  }
  if (path === '/media-kit/') {
    return { view: { type: 'media-kit' } };
  }
  if (path === '/privasi/') {
    return { view: { type: 'privasi' } };
  }
  if (path === '/syarat-ketentuan/') {
    return { view: { type: 'syarat-ketentuan' } };
  }
  return { view: { type: 'home' }, routeLang: path === '/' ? 'id' : undefined };
}

export default function App() {
  const initialRoute = parseRoute(window.location.pathname);

  const [lang, setLang] = useState<Lang>(() => {
    if (initialRoute.routeLang) return initialRoute.routeLang;
    const saved = window.localStorage.getItem('lang');
    if (saved === 'en' || saved === 'id') return saved;
    return 'id';
  });

  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [soundOn, setSoundOn] = useState(false);

  // First-visit scalloped-seal loader
  const [loaderPct, setLoaderPct] = useState(0);
  const [loaderDone, setLoaderDone] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // Scalloped blob route transition veil
  const [veilActive, setVeilActive] = useState(false);

  // Toast state
  const [toastMsg, setToastMsg] = useState('');
  const [toastShow, setToastShow] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  // Subtle floating lang hint pill
  const [hintDismissed, setHintDismissed] = useState(
    () => window.localStorage.getItem('langHintDismissed') === '1'
  );

  // Language hint: peeks in for a few seconds, hides, and comes back later.
  const [hintPeek, setHintPeek] = useState(false);
  useEffect(() => {
    if (hintDismissed) return;
    const SHOW_MS = 6000;
    const GAP_MS = 45000;
    const timers: number[] = [];
    const cycle = (delay: number) => {
      timers.push(
        window.setTimeout(() => {
          setHintPeek(true);
          timers.push(
            window.setTimeout(() => {
              setHintPeek(false);
              cycle(GAP_MS);
            }, SHOW_MS)
          );
        }, delay)
      );
    };
    cycle(3500);
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [hintDismissed]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastShow(true);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastShow(false), 2600);
  }, []);

  // Run first-visit loader animation cleanly
  useEffect(() => {
    if (loaderDone) return;
    const start = performance.now();
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      const k = Math.min(1, Math.max(0, (now - start) / 950));
      setLoaderPct(Math.round(100 * (k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2)));
      if (k < 1) raf = requestAnimationFrame(tick);
      else last = window.setTimeout(() => setLoaderDone(true), 180);
    };
    raf = requestAnimationFrame(tick);
    // Background tabs get no frames: never leave the loader up
    const guard = window.setTimeout(() => setLoaderDone(true), 3000);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(last);
      window.clearTimeout(guard);
    };
  }, [loaderDone]);

  // Sync <html lang>, document title, and SEO meta tags per route
  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem('lang', lang);

    const parsedView = parseRoute(currentPath).view;
    const defaultTitle = 'Digital Works';
    const defaultDesc =
      lang === 'en'
        ? 'FUSIONIFY (PT FUSIONIFY DIGITAL STORE) is a software and technology company from Bogor building digital products, web platforms, bots, automation, and AI integrations.'
        : 'FUSIONIFY (PT FUSIONIFY DIGITAL STORE) adalah perusahaan software dan teknologi asal Bogor yang membangun produk digital, platform, bot, otomasi, dan integrasi AI.';

    let nextTitle = defaultTitle;
    let nextDesc = defaultDesc;

    if (parsedView.type === 'service') {
      const svc = WEBSITE_SERVICES.find((s) => s.id === parsedView.slug);
      if (svc) {
        nextTitle = svc.detail.seoTitle[lang];
        nextDesc = svc.detail.seoDescription[lang];
      }
    }

    document.title = nextTitle;
    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', nextDesc);
    setMeta('meta[property="og:title"]', nextTitle);
    setMeta('meta[property="og:description"]', nextDesc);
  }, [lang, currentPath]);

  // Listen for browser back/forward navigation
  useEffect(() => {
    const onPop = () => {
      const nextPath = normalizePath(window.location.pathname);
      setCurrentPath(nextPath);
      const parsed = parseRoute(nextPath);
      if (parsed.routeLang) {
        setLang(parsed.routeLang);
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const scrollToHash = useCallback((hash: string) => {
    window.setTimeout(() => {
      const id = hash.replace(/^#/, '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 90);
  }, []);

  const handleNavigate = useCallback(
    (path: string, hash?: string) => {
      const targetPath = normalizePath(path);
      const samePage = targetPath === currentPath;

      if (samePage) {
        if (hash) {
          scrollToHash(hash);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const commitNav = () => {
        window.history.pushState({}, '', hash ? `${targetPath}${hash}` : targetPath);
        setCurrentPath(targetPath);
        const parsed = parseRoute(targetPath);
        if (parsed.routeLang) {
          setLang(parsed.routeLang);
        }
        if (hash) {
          scrollToHash(hash);
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        }
      };

      if (reduced) {
        commitNav();
        return;
      }

      setVeilActive(true);
      window.setTimeout(() => {
        commitNav();
        window.setTimeout(() => setVeilActive(false), 320);
      }, 240);
    },
    [currentPath, scrollToHash]
  );

  const handleToggleLang = () => {
    const next: Lang = lang === 'id' ? 'en' : 'id';
    setLang(next);
    if (currentPath === '/' || currentPath === '/en/') {
      const nextUrl = next === 'en' ? '/en/' : '/';
      window.history.replaceState({}, '', nextUrl);
      setCurrentPath(nextUrl);
    }
    showToast(next === 'en' ? 'Switched to English' : 'Bahasa Indonesia aktif');
  };

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    sfx.setEnabled(next);
    if (next) {
      sfx.play('chime');
      showToast(lang === 'en' ? 'Sound effects on' : 'Efek suara aktif');
    } else {
      showToast(lang === 'en' ? 'Sound effects muted' : 'Efek suara dimatikan');
    }
  };

  const { view } = parseRoute(currentPath);
  const t = UI_COPY[lang];

  useGlobalScrollReveal(`${currentPath}-${lang}-${view.type}`);

  useSectionSettle(view.type === 'home');

  return (
    <>
      <SealDefs />
      <CustomCursor lang={lang} />

      <a className="skip" href="#main">
        {t.skip}
      </a>

      {/* Scalloped Seal Preloader */}
      <div className={`loader ${loaderDone ? 'done' : ''}`} aria-hidden={loaderDone}>
        <div className="lw">
          <div className="seal-wrap">
            <svg className="seal-spin" viewBox="0 0 100 100" style={{ color: '#ffffff24' }}>
              <path d={SEAL_PATH} fill="currentColor" />
              <path
                className="seal-progress"
                d={SEAL_PATH}
                pathLength={100}
                style={{ strokeDashoffset: 100 - loaderPct, opacity: loaderPct ? 1 : 0 }}
              />
            </svg>
            <BrandMark variant="white" className="w-[76px] h-auto relative z-10" />
          </div>
          <div className="count">{loaderPct}%</div>
        </div>
      </div>

      {/* Blue Scalloped Route Transition Veil */}
      <div
        className="veil"
        style={{
          visibility: veilActive ? 'visible' : 'hidden',
        }}
        aria-hidden="true"
      >
        <svg
          className="blob"
          viewBox="0 0 100 100"
          style={{
            transform: veilActive ? 'scale(1.15)' : 'scale(0)',
          }}
        >
          <path d={SEAL_PATH} />
        </svg>
        <div
          className="veil-mascot"
          style={{
            opacity: veilActive ? 1 : 0,
            transform: veilActive ? 'scale(1)' : 'scale(0.6)',
          }}
        >
          <div className="seal-wrap">
            <svg className="seal-spin" viewBox="0 0 100 100" style={{ color: '#ffffff24' }}>
              <path d={SEAL_PATH} fill="currentColor" />
            </svg>
            <BrandMark variant="white" className="w-[76px] h-auto relative z-10" />
          </div>
        </div>
      </div>

      <Navbar
        lang={lang}
        onToggleLang={handleToggleLang}
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
        onNavigate={handleNavigate}
        currentPath={currentPath}
      />

      <main id="main">
        {view.type === 'home' && (
          <>
            <HeroSection lang={lang} ready={loaderDone} onScrollTo={scrollToHash} />
            <SolutionsSection lang={lang} onSelectSolution={() => scrollToHash('#kontak')} />
            <MainSections lang={lang} onNavigate={(p) => handleNavigate(p)} />
          </>
        )}

        {view.type === 'service' && (
          <ServiceDetailPage
            lang={lang}
            slug={view.slug}
            onNavigate={handleNavigate}
          />
        )}

        {view.type === 'project' && (
          <ProjectCaseStudyPage
            lang={lang}
            slug={view.slug}
            onNavigate={handleNavigate}
            onToast={showToast}
          />
        )}

        {view.type === 'kabar' && (
          <KabarPage
            lang={lang}
            initialSlug={view.slug}
            onNavigate={handleNavigate}
            onToast={showToast}
          />
        )}

        {view.type === 'media-kit' && (
          <MediaKitPage
            lang={lang}
            onNavigate={handleNavigate}
            onToast={showToast}
          />
        )}

        {(view.type === 'privasi' || view.type === 'syarat-ketentuan') && (
          <LegalPage
            lang={lang}
            type={view.type}
            onNavigate={handleNavigate}
            onToast={showToast}
          />
        )}
      </main>

      <DuskFooter
        lang={lang}
        showDusk={view.type === 'home'}
        layer={view.type === 'home' ? <ContactJarSection lang={lang} onToast={showToast} /> : undefined}
        onNavigate={handleNavigate}
      />

      {/* Toast Banner */}
      <div className={`toast ${toastShow ? 'show' : ''}`} role="status" aria-live="polite">
        <span className="toast-dot" aria-hidden="true" />
        <span>{toastMsg}</span>
      </div>

      {/* Language Switch Hint Pill */}
      {!hintDismissed && view.type === 'home' && (
        <div className={`lang-hint${hintPeek ? ' peek' : ''}`} aria-hidden={!hintPeek}>
          <button
            type="button"
            className="switch-btn"
            onClick={() => {
              sfx.play('tick');
              handleToggleLang();
              setHintDismissed(true);
              window.localStorage.setItem('langHintDismissed', '1');
            }}
          >
            <span>{lang === 'id' ? 'Prefer English?' : 'Pakai Bahasa Indonesia?'}</span>
            <b>
              {lang === 'id' ? 'EN' : 'ID'}
              <IkonArrowRight />
            </b>
          </button>
          <button
            type="button"
            className="close-btn"
            aria-label="Close"
            onClick={() => {
              sfx.play('tick');
              setHintDismissed(true);
              window.localStorage.setItem('langHintDismissed', '1');
            }}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
