import React, { useState } from 'react';
import { Lang, WEBSITE_SERVICES } from '../data/fusionifyData';
import { sfx } from '../utils/sfx';
import { IkonArrowRight, IkonExternal } from './SealDefs';

interface ServiceDetailPageProps {
  lang: Lang;
  slug: string;
  onNavigate: (path: string, hash?: string) => void;
}

const WHATSAPP_BASE = 'https://wa.me/6282199004882';

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  lang,
  slug,
  onNavigate,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [relatedImgFailed, setRelatedImgFailed] = useState<Record<string, boolean>>({});

  const service =
    WEBSITE_SERVICES.find((item) => item.id === slug) || WEBSITE_SERVICES[0];
  const d = service.detail;
  const homePath = lang === 'en' ? '/en/' : '/';
  const relatedServices = d.relatedSlugs
    .map((relId) => WEBSITE_SERVICES.find((item) => item.id === relId))
    .filter((item): item is (typeof WEBSITE_SERVICES)[number] => Boolean(item));

  const waHref = `${WHATSAPP_BASE}?text=${encodeURIComponent(d.waMessage[lang])}`;

  const go = (e: React.MouseEvent, path: string, hash?: string) => {
    e.preventDefault();
    sfx.play('plop');
    onNavigate(path, hash);
  };

  return (
    <article className="service-detail-page">
      <section className="page-hero service-detail-hero">
        <div className="wrap">
          <nav className="service-back-wrap" aria-label="Breadcrumb">
            <a
              className="service-back-link"
              href={`${homePath}#karya`}
              onClick={(e) => go(e, homePath, '#karya')}
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
              <span>{lang === 'en' ? 'Back to Solutions' : 'Kembali ke Solusi'}</span>
            </a>
          </nav>

          <p className="service-detail-badge" data-reveal="kicker">{d.badge[lang]}</p>
          <h1 data-reveal="headline">{service.title[lang]}</h1>
          <p className="lead" data-reveal="desc">{service.desc[lang]}</p>
        </div>
      </section>

      <div className="wrap">
        <div className="service-detail-cover" data-reveal="visual">
          {!heroImgFailed ? (
            <img
              src={service.image}
              alt={`${service.title[lang]} — Showcase`}
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
            />
          ) : (
            <div className="cover-fallback">
              <strong>{service.title[lang]}</strong>
            </div>
          )}
        </div>

        <div className="service-detail-grid">
          <aside className="service-detail-sidebar" data-reveal="section">
            <dl className="service-detail-facts">
              <div>
                <dt>{lang === 'en' ? 'Service Category' : 'Kategori Layanan'}</dt>
                <dd>{d.facts.category[lang]}</dd>
              </div>
              <div>
                <dt>{lang === 'en' ? 'Ideal For' : 'Cocok Untuk'}</dt>
                <dd>{d.facts.audience[lang]}</dd>
              </div>
              <div>
                <dt>{lang === 'en' ? 'Delivery Focus' : 'Fokus Pengerjaan'}</dt>
                <dd>{d.facts.focus[lang]}</dd>
              </div>
              <div>
                <dt>{lang === 'en' ? 'Standards' : 'Standar & Dukungan'}</dt>
                <dd>{d.facts.support[lang]}</dd>
              </div>
            </dl>
          </aside>

          <div className="service-detail-body">
            {/* Section 1: Context / Problem */}
            <section className="service-editorial-sec" data-reveal="section">
              <h2>{d.section1.title[lang]}</h2>
              <p className="service-editorial-callout">{d.section1.callout[lang]}</p>
              <div className="service-editorial-prose">
                {d.section1.paragraphs[lang].map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </section>

            {/* Section 2: Deliverables / Features */}
            <section className="service-editorial-sec" data-reveal="section">
              <h2>{d.section2.title[lang]}</h2>
              <p className="service-editorial-intro">{d.section2.intro[lang]}</p>
              <ol className="service-deliverable-list">
                {d.section2.items.map((item, idx) => (
                  <li
                    key={item.title.id}
                    className="service-deliverable-item"
                    data-reveal="card"
                    style={{ '--i': idx } as React.CSSProperties}
                  >
                    <span className="service-deliverable-num" aria-hidden="true">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3>{item.title[lang]}</h3>
                      <p>{item.desc[lang]}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Section 3: Outcomes / Suitable Use Cases */}
            <section className="service-editorial-sec" data-reveal="section">
              <h2>{d.section3.title[lang]}</h2>
              <p className="service-editorial-intro">{d.section3.body[lang]}</p>
              <div className="service-outcomes-line">
                <span className="service-outcomes-label">
                  {d.section3.tagsLabel[lang]}:
                </span>
                <span className="service-outcomes-items">
                  {d.section3.tags[lang].join(' · ')}
                </span>
              </div>
            </section>

            {/* Conversion CTA Block */}
            <section className="service-cta-box" aria-label={d.ctaPrimary[lang]} data-reveal="cta">
              <div className="service-cta-copy">
                <span className="kicker">
                  {lang === 'en' ? 'START YOUR PROJECT' : 'MULAI KONSULTASI'}
                </span>
                <h2>
                  {lang === 'en'
                    ? `Ready to plan your ${service.title.en}?`
                    : `Siap merencanakan ${service.title.id} Anda?`}
                </h2>
                <p>
                  {lang === 'en'
                    ? 'Discuss your business goals, scope, and timeline directly with the DigitalWork Studio team.'
                    : 'Ceritakan kebutuhan usaha, fitur yang diharapkan, serta target waktu Anda langsung bersama tim DigitalWork Studio.'}
                </p>
              </div>
              <div className="service-cta-actions">
                <a
                  className="service-btn-primary"
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sfx.play('plop')}
                >
                  <span>{d.ctaPrimary[lang]}</span>
                  <IkonExternal />
                </a>

                {d.ctaSecondary ? (
                  <a
                    className="service-btn-secondary"
                    href={d.ctaSecondary.href}
                    onClick={(e) => go(e, d.ctaSecondary!.href)}
                  >
                    <span>{d.ctaSecondary.label[lang]}</span>
                    <IkonArrowRight />
                  </a>
                ) : (
                  <a
                    className="service-btn-secondary"
                    href={`${homePath}#kontak`}
                    onClick={(e) => go(e, homePath, '#kontak')}
                  >
                    <span>
                      {lang === 'en' ? 'Send Project Brief' : 'Kirim Brief Proyek'}
                    </span>
                    <IkonArrowRight />
                  </a>
                )}
              </div>
            </section>
          </div>
        </div>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <section
            className="service-related-sec"
            aria-label={lang === 'en' ? 'Related services' : 'Layanan terkait'}
          >
            <div className="service-related-head">
              <span className="kicker" data-reveal="kicker">
                {lang === 'en' ? 'EXPLORE FURTHER' : 'LAYANAN TERKAIT'}
              </span>
              <h2 data-reveal="headline">
                {lang === 'en'
                  ? 'Other Website Solutions'
                  : 'Solusi Website Lainnya'}
              </h2>
            </div>

            <div className="service-related-grid">
              {relatedServices.map((rel, idx) => {
                const failed = Boolean(relatedImgFailed[rel.id]);
                return (
                  <a
                    key={rel.id}
                    href={`/${rel.id}/`}
                    className="service-card"
                    data-reveal="card"
                    style={{ '--i': idx } as React.CSSProperties}
                    data-cursor="view"
                    data-cursor-label={lang === 'en' ? 'view' : 'lihat'}
                    onClick={(e) => go(e, `/${rel.id}/`)}
                  >
                    <div className="service-card-media">
                      {!failed ? (
                        <img
                          src={rel.image}
                          alt={rel.title[lang]}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setRelatedImgFailed((prev) => ({
                              ...prev,
                              [rel.id]: true,
                            }))
                          }
                        />
                      ) : (
                        <div className="cover-fallback">
                          <strong>{rel.title[lang]}</strong>
                        </div>
                      )}
                    </div>
                    <div className="service-card-body">
                      <h3>{rel.title[lang]}</h3>
                      <p>{rel.desc[lang]}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </article>
  );
};
