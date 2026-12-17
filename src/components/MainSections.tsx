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
import { HeroPose, MascotFull } from './MascotSvg';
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
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const processRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const sec = processRef.current;
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top < vh * 0.72 && rect.bottom > vh * 0.25) {
        const progress = Math.max(
          0,
          Math.min(0.99, (vh * 0.68 - rect.top) / Math.max(1, rect.height + vh * 0.15))
        );
        const stepIdx = Math.min(PROCESS_STEPS.length - 1, Math.floor(progress * PROCESS_STEPS.length));
        setActiveProcess(stepIdx);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
            <div className="process-track" aria-hidden="true">
              <div
                className="process-track-fill"
                style={{ width: `${((activeProcess + 1) / PROCESS_STEPS.length) * 100}%` }}
              />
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
                        sfx.play('tick');
                        setActiveProcess(idx);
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
              <div className="faq-mascot-svg">
                <MascotFull pose={activeFaqPose} />
              </div>
              <p className="note">{t.faq.note}</p>
            </div>
          </div>

          <div className="faq-col">
            <div className="faq">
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

