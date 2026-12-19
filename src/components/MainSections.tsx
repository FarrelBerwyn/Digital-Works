import React, { useEffect, useRef, useState } from 'react';
import {
  FAQS,
  Lang,
  PARTNERS,
  PROCESS_STEPS,
  UI_COPY,
  WEBSITE_SERVICES,
} from '../data/fusionifyData';
import { sfx } from '../utils/sfx';
import { EcosystemSection } from './EcosystemSection';
import { PrdScanner } from './PrdScanner';
import { PartnerReel } from './PartnerReel';
import { PixelHalo } from './PixelHalo';

const HEAD_PIXELS = ['#0d6cd7', '#2a85e6', '#539de9', '#8cc2f5', '#cfe6ff'];
import { HeroPose } from './MascotSvg';
import { IkonArrowRight, SEAL_PATH } from './SealDefs';

interface MainSectionsProps {
  lang: Lang;
  onNavigate: (path: string) => void;
}

const SHOW_VISION_SECTION = false;

const FAQ_MASCOT_POSES: HeroPose[] = ['confused', 'happy', 'wink', 'shy', 'sign'];

const useInViewOnce = <T extends HTMLElement>(threshold = 0.16) => {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSeen(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, seen };
};

export const MainSections: React.FC<MainSectionsProps> = ({ lang, onNavigate }) => {
  const t = UI_COPY[lang];
  const missionsView = useInViewOnce<HTMLOListElement>(0.12);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeProcess, setActiveProcess] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [faqAll, setFaqAll] = useState(false); // phones start with the first six
  const processRef = useRef<HTMLElement>(null);

  // The line fills while its track travels from 58% to 14% of the viewport.
  // Dragging, clicking a step or the arrow keys only move the line, never the
  // page; the next page scroll hands control back to the scroll position.
  const trackRef = useRef<HTMLDivElement>(null);
  const [fill, setFill] = useState(0);
  const SYNC_START = 0.58;
  const SYNC_END = 0.14;
  const fillFromScroll = () => {
    const el = trackRef.current;
    if (!el) return null;
    const vh = window.innerHeight;
    const top = el.getBoundingClientRect().top;
    return Math.max(0, Math.min(1, (vh * SYNC_START - top) / (vh * (SYNC_START - SYNC_END))));
  };
  const isMobileRef = useRef(
    typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  );
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const on = () => {
      isMobileRef.current = mq.matches;
    };
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  const dragRef = useRef(false);
  const manualRef = useRef(false);
  const railRef = useRef<HTMLDivElement>(null);
  const glideTimer = useRef(0);
  // ease the line to its next position instead of jumping
  const glide = () => {
    railRef.current?.classList.add('glide');
    window.clearTimeout(glideTimer.current);
    glideTimer.current = window.setTimeout(() => railRef.current?.classList.remove('glide'), 380);
  };
  const moveTo = (f: number) => {
    manualRef.current = true;
    glide();
    setFill(f);
  };

  useEffect(() => {
    if (isMobileRef.current) {
      setFill(0);
      setActiveProcess(0);
      return;
    }
    const onScroll = () => {
      if (dragRef.current) return;
      const f = fillFromScroll();
      if (f === null) return;
      if (manualRef.current) {
        manualRef.current = false;
        glide();
      }
      setFill(f);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const idx = Math.min(PROCESS_STEPS.length - 1, Math.floor(fill * PROCESS_STEPS.length * 0.999));
    setActiveProcess((prev) => {
      if (prev !== idx) sfx.play('step');
      return idx;
    });
  }, [fill]);

  const fillAtPointer = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    return Math.max(0, Math.min(1, (clientX - r.left) / Math.max(1, r.width)));
  };
  const onRailDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.classList.add('dragging');
    manualRef.current = true;
    setFill(fillAtPointer(e.clientX));
  };
  const onRailMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    manualRef.current = true;
    setFill(fillAtPointer(e.clientX));
  };
  const onRailUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    dragRef.current = false;
    e.currentTarget.classList.remove('dragging');
  };

  const activeFaqPose: HeroPose =
    openFaqIndex === null
      ? 'confused'
      : FAQ_MASCOT_POSES[openFaqIndex % FAQ_MASCOT_POSES.length];

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    sfx.play('plop');
    const el = document.getElementById('kontak');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* SECTION 3: LAYANAN KAMI (Website Solutions 3-Column Grid - 6 Categories) */}
      <section className="sec service-catalog-sec" id="karya">
        <div className="wrap">
          <div className="sec-head service-catalog-head">
            <span className="kicker" data-reveal="kicker">{t.serviceCatalog.kicker}</span>
            <h2 className="h-sec" data-reveal="headline">{t.serviceCatalog.title}</h2>
            <p className="lead" data-reveal="desc">{t.serviceCatalog.lead}</p>
          </div>

          <div className="services-grid">
            {WEBSITE_SERVICES.map((service, idx) => {
              const hasFailed = Boolean(failedImages[service.id]);
              return (
                <a
                  key={service.id}
                  href={`/${service.id}/`}
                  className="service-card"
                  data-reveal="card"
                  style={{ '--i': idx } as React.CSSProperties}
                  data-cursor="view"
                  data-cursor-label={lang === 'en' ? 'view' : 'lihat'}
                  onClick={(e) => {
                    e.preventDefault();
                    sfx.play('plop');
                    onNavigate(`/${service.id}/`);
                  }}
                >
                  <div className="service-card-media">
                    {!hasFailed ? (
                      <img
                        src={service.image}
                        alt={service.title[lang]}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [service.id]: true }))
                        }
                      />
                    ) : (
                      <div className="cover-fallback">
                        <strong>{service.title[lang]}</strong>
                      </div>
                    )}
                  </div>

                  <div className="service-card-body">
                    <h3>{service.title[lang]}</h3>
                    <p>{service.desc[lang]}</p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: PARTNER MARQUEE */}
      <section className="sec-marquee" id="partner" aria-label={t.partner.kicker} data-reveal="section">
        <div className="marquee">
          <div className="row">
            {[0, 1].map((dup) =>
              PARTNERS.map((partner, idx) => (
                <div
                  key={`${dup}-${partner.name}-${idx}`}
                  className="item"
                  aria-hidden={dup === 1}
                >
                  <svg className="marquee-seal" viewBox="0 0 100 100" aria-hidden="true">
                    <use href="#seal" />
                  </svg>
                  {partner.url && dup === 0 ? (
                    <a
                      href={partner.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="partner-link"
                      onClick={() => sfx.play('tick')}
                    >
                      {partner.name}
                    </a>
                  ) : (
                    <span>{partner.name}</span>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* PRD → Website scanner */}
      <PrdScanner
        lang={lang}
        onCta={() => document.getElementById('kontak')?.scrollIntoView({ behavior: 'smooth' })}
      />

      {/* Curved reel of project / partner websites */}
      <PartnerReel
        lang={lang}
        onCta={() => document.getElementById('kontak')?.scrollIntoView({ behavior: 'smooth' })}
      />

      {/* SECTION 5: KEUNGGULAN KAMI VISIBLE; SOLUSI DIGITAL ORBIT PRESERVED BUT HIDDEN */}
      <EcosystemSection lang={lang} showSolutionsOrbit={false} onNavigate={onNavigate} />

      {/* SECTION 6: PROSES KERJA (4-Step Interactive Agency Timeline) */}
      <section className="sec process-sec" id="proses-kerja" ref={processRef}>
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker" data-reveal="kicker">{t.process.kicker}</span>
            <h2 className="h-sec" data-reveal="headline">{t.process.title}</h2>
            <p className="lead" data-reveal="desc">{t.process.lead}</p>
          </div>

          <div className="process-timeline">
            <div
              className="process-rail"
              ref={railRef}
              role="slider"
              tabIndex={0}
              aria-label={t.process.kicker}
              aria-valuemin={1}
              aria-valuemax={PROCESS_STEPS.length}
              aria-valuenow={activeProcess + 1}
              data-cursor="drag"
              onPointerDown={onRailDown}
              onPointerMove={onRailMove}
              onPointerUp={onRailUp}
              onPointerCancel={onRailUp}
              onKeyDown={(e) => {
                const step = 1 / PROCESS_STEPS.length;
                if (e.key === 'ArrowRight') moveTo(Math.min(1, fill + step));
                if (e.key === 'ArrowLeft') moveTo(Math.max(0, fill - step));
              }}
            >
              <div className="process-track" ref={trackRef}>
                <div className="process-track-fill" style={{ width: `${(fill * 100).toFixed(2)}%` }} />
              </div>
              <span className="process-head" style={{ left: `${(fill * 100).toFixed(2)}%` }}>
                <PixelHalo palette={HEAD_PIXELS} shape="circle" pad={26} reach={16} speed={0.35} base={0.25} />
              </span>
            </div>

            <ol className="process-grid">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeProcess;
                const isDone = idx < activeProcess;
                return (
                  <li
                    key={step.key}
                    className={`process-step ${isActive ? 'active' : ''} ${isDone ? 'passed' : ''}`}
                    data-reveal="card"
                    style={{ '--i': idx } as React.CSSProperties}
                  >
                    <button
                      type="button"
                      className="process-step-btn"
                      aria-current={isActive ? 'step' : undefined}
                      onClick={() => {
                        moveTo((idx + 0.5) / PROCESS_STEPS.length);
                      }}
                    >
                      <div className="process-num-row">
                        <span className="process-num">{step.num}</span>
                        <span className="process-sub">{step.subtitle[lang]}</span>
                      </div>
                      <h3>{step.title[lang]}</h3>
                      <p>{step.desc[lang]}</p>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* SECTION 7: VISI & MISI (Preserved in codebase, hidden from display) */}
      {SHOW_VISION_SECTION && (
        <section className="sec visi-white" id="visi-misi">
          <div className="wrap">
            <div className="sec-head">
              <span className="kicker">{t.vision.kicker}</span>
              <h2 className="h-sec">{t.vision.title}</h2>
            </div>

            <div className="purpose">
              <div className="vision">
                <span className="purpose-lab">{t.vision.visionLabel}</span>
                <p>{t.vision.visionText}</p>
              </div>
              <span className="purpose-lab">{t.vision.missionLabel}</span>
              <ol className="missions" ref={missionsView.ref}>
                {t.vision.missions.map((mission, idx) => (
                  <li
                    key={idx}
                    className="mission"
                    style={{
                      opacity: missionsView.seen ? 1 : 0,
                      transform: missionsView.seen
                        ? 'none'
                        : `translateY(${60 + idx * 14}px) rotate(${idx % 2 === 0 ? -4 : 4}deg)`,
                      transitionDelay: `${idx * 65}ms`,
                    }}
                  >
                    <span className="num" aria-hidden="true">
                      <svg viewBox="0 0 100 100">
                        <path d={SEAL_PATH} fill="currentColor" />
                      </svg>
                      <b>{idx + 1}</b>
                    </span>
                    <p>{mission}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 8: TANYA JAWAB (12-Item Interactive FAQ Accordion) */}
      <section className="sec" id="faq">
        <div className="wrap faq-grid">
          <div className="faq-side" data-reveal="section">
            <span className="kicker" data-reveal="kicker">{t.faq.kicker}</span>
            <h2 className="h-sec" data-reveal="headline">{t.faq.title}</h2>
            <p className="faq-sublead" data-reveal="desc">{t.faq.subheadline}</p>
            <div className="faq-mascot" data-reveal="visual">
              <p className="note">{t.faq.note}</p>
            </div>
          </div>

          <div className="faq-col">
            <div className={`faq ${faqAll ? 'all' : ''}`}>
              {FAQS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.q.id}
                    className={`faq-item ${isOpen ? 'open' : ''}`}
                    data-reveal="card"
                    style={{ '--i': Math.min(idx, 5) } as React.CSSProperties}
                  >
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      onClick={() => {
                        sfx.play('tick');
                        setOpenFaqIndex(isOpen ? null : idx);
                      }}
                    >
                      <span>{item.q[lang]}</span>
                      <span className="pm" aria-hidden="true" />
                    </button>
                    <div
                      id={`faq-panel-${idx}`}
                      className="faq-ans-wrap"
                      aria-hidden={!isOpen}
                    >
                      <div className="faq-ans-inner">
                        <p className="ans">{item.a[lang]}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {!faqAll && (
              <button type="button" className="faq-more" onClick={() => setFaqAll(true)}>
                {lang === 'en' ? 'Show all questions' : 'Lihat semua pertanyaan'}
              </button>
            )}
            <div className="faq-cta-wrap" data-reveal="cta">
              <a href="#kontak" className="faq-cta" onClick={scrollToContact}>
                <span>{t.faq.cta}</span>
                <IkonArrowRight />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

