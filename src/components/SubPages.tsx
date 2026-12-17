import React, { useState } from 'react';
import {
  ECOSYSTEM_PROJECTS,
  KABAR_POSTS,
  Lang,
  MEDIA_KIT_COLORS,
  PROJECTS,
  UI_COPY,
} from '../data/fusionifyData';
import { sfx } from '../utils/sfx';
import { ProjectCoverSvg } from './ArtworkSvg';
import { MascotFull } from './MascotSvg';
import {
  BrandMark,
  BrandWordmark,
  IkonArrowRight,
  IkonExternal,
  SEAL_PATH,
} from './SealDefs';

interface SubPageProps {
  lang: Lang;
  onNavigate: (path: string, hash?: string) => void;
  onToast: (msg: string) => void;
}

export const ProjectCaseStudyPage: React.FC<SubPageProps & { slug: string }> = ({
  lang,
  slug,
  onNavigate,
}) => {
  const allProjects = [...PROJECTS, ...ECOSYSTEM_PROJECTS];
  const projectIdx = Math.max(
    0,
    allProjects.findIndex((p) => p.slug === slug)
  );
  const project = allProjects[projectIdx] || PROJECTS[0];
  const nextPool = PROJECTS.some((p) => p.slug === project.slug) ? PROJECTS : ECOSYSTEM_PROJECTS;
  const poolIdx = Math.max(0, nextPool.findIndex((p) => p.slug === project.slug));
  const nextProject = nextPool[(poolIdx + 1) % nextPool.length];
  const homePath = lang === 'en' ? '/en/' : '/';
  const t = UI_COPY[lang];

  const go = (e: React.MouseEvent, path: string, hash?: string) => {
    e.preventDefault();
    sfx.play('plop');
    onNavigate(path, hash);
  };

  return (
    <article>
      <section className="page-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href={homePath} onClick={(e) => go(e, homePath)}>
              {lang === 'en' ? 'Home' : 'Beranda'}
            </a>
            <span aria-hidden="true">/</span>
            <a href={`${homePath}#karya`} onClick={(e) => go(e, homePath, '#karya')}>
              {t.works.kicker}
            </a>
            <span aria-hidden="true">/</span>
            <span>{project.title}</span>
          </nav>

          <div style={{ marginTop: '24px' }} data-reveal="kicker">
            <span className={`chip t-${project.tone}`}>{project.status[lang]}</span>
          </div>
          <h1 data-reveal="headline">{project.title}</h1>
          <p className="lead" data-reveal="desc">{project.summary[lang]}</p>
        </div>
      </section>

      <div className="wrap">
        <div className="case-cover" data-reveal="visual">
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} — ${project.tagline?.[lang] ?? project.cat[lang]}`}
              referrerPolicy="no-referrer"
            />
          ) : (
            <ProjectCoverSvg slug={project.slug} />
          )}
          {project.isIllustration && (
            <span className="cover-note">{t.works.illustrationBadge}</span>
          )}
        </div>

        <div className="case-grid">
          <dl className="case-facts" data-reveal="section">
            <div>
              <dt>{lang === 'en' ? 'Category' : 'Kategori'}</dt>
              <dd>{project.cat[lang]}</dd>
            </div>
            <div>
              <dt>{lang === 'en' ? 'Timeline' : 'Tahun'}</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt>{lang === 'en' ? 'Role' : 'Peran'}</dt>
              <dd>{project.role[lang]}</dd>
            </div>
            <div>
              <dt>{lang === 'en' ? 'Status' : 'Status'}</dt>
              <dd>{project.status[lang]}</dd>
            </div>
            <div>
              <dt>{lang === 'en' ? 'Tech stack' : 'Teknologi'}</dt>
              <dd>{project.stack.join(' · ')}</dd>
            </div>
            {project.url && (
              <div>
                <dt>{lang === 'en' ? 'Live site' : 'Tautan'}</dt>
                <dd>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--blue-deep)' }}
                  >
                    {project.url.replace(/^https?:\/\//, '')}
                  </a>
                </dd>
              </div>
            )}
          </dl>

          <div className="case-body">
            <div className="metrics" data-reveal="section">
              {project.metrics.map((m) => (
                <div key={m.label.id}>
                  <b>{m.value}</b>
                  <span>{m.label[lang]}</span>
                </div>
              ))}
            </div>

            {project.story[lang].map((sec) => (
              <section key={sec.heading} data-reveal="section">
                <h2>{sec.heading}</h2>
                <p>{sec.body}</p>
              </section>
            ))}

            {project.url && (
              <div data-reveal="cta">
                <a
                  className="btn"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.eco.visitSite}
                  <IkonExternal />
                </a>
              </div>
            )}
          </div>
        </div>

        <a
          className="next-case"
          data-reveal="cta"
          href={`/projects/${nextProject.slug}/`}
          onClick={(e) => go(e, `/projects/${nextProject.slug}/`)}
        >
          <div>
            <span className="kicker">
              {lang === 'en' ? 'Next project' : 'Karya berikutnya'}
            </span>
            <b>{nextProject.title}</b>
          </div>
          <span className="btn ghost">
            {t.works.cursorLabel}
            <IkonArrowRight />
          </span>
        </a>
      </div>
    </article>
  );
};

export const KabarPage: React.FC<SubPageProps & { initialSlug?: string }> = ({
  lang,
  initialSlug,
  onNavigate,
}) => {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(initialSlug || null);
  const homePath = lang === 'en' ? '/en/' : '/';
  const t = UI_COPY[lang];
  const activePost = KABAR_POSTS.find((p) => p.slug === selectedSlug) || null;

  const goHome = (e: React.MouseEvent) => {
    e.preventDefault();
    sfx.play('plop');
    onNavigate(homePath);
  };

  if (activePost) {
    return (
      <article>
        <section className="page-hero">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <a href={homePath} onClick={goHome}>
                {lang === 'en' ? 'Home' : 'Beranda'}
              </a>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => {
                  sfx.play('tick');
                  setSelectedSlug(null);
                  window.history.pushState({}, '', '/kabar/');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                {t.nav.news}
              </button>
              <span aria-hidden="true">/</span>
              <span>{activePost.date[lang]}</span>
            </nav>

            <div style={{ marginTop: '24px' }} data-reveal="kicker">
              <span className="chip t-go">{activePost.tag[lang]}</span>
            </div>
            <h1 style={{ fontSize: 'clamp(36px, 5.4vw, 72px)' }} data-reveal="headline">
              {activePost.title[lang]}
            </h1>
            <p className="lead" data-reveal="desc">{activePost.date[lang]} · FUSIONIFY</p>
          </div>
        </section>

        <div className="wrap" style={{ paddingBottom: '90px' }}>
          <div className="prose" data-reveal="section">
            {activePost.body[lang].map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
          <div style={{ marginTop: '36px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                sfx.play('tick');
                setSelectedSlug(null);
                window.history.pushState({}, '', '/kabar/');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              {lang === 'en' ? 'Back to all updates' : 'Kembali ke semua kabar'}
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => onNavigate(homePath, '#kontak')}
            >
              {t.nav.cta}
              <IkonArrowRight />
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <section>
      <section className="page-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href={homePath} onClick={goHome}>
              {lang === 'en' ? 'Home' : 'Beranda'}
            </a>
            <span aria-hidden="true">/</span>
            <span>{t.nav.news}</span>
          </nav>

          <h1 data-reveal="headline">{lang === 'en' ? 'News & Release Notes.' : 'Kabar & Catatan Rilis.'}</h1>
          <p className="lead" data-reveal="desc">
            {lang === 'en'
              ? 'Product milestones, platform launches, and honest updates straight from FUSIONIFY.'
              : 'Catatan perjalanan, rilis produk baru, dan pembaruan jujur langsung dari dapur FUSIONIFY.'}
          </p>
        </div>
      </section>

      <div className="wrap">
        <div className="posts">
          {KABAR_POSTS.map((post, idx) => (
            <button
              key={post.slug}
              type="button"
              className="post-card"
              data-reveal="card"
              style={{ '--i': idx } as React.CSSProperties}
              onClick={() => {
                sfx.play('plop');
                setSelectedSlug(post.slug);
                window.history.pushState({}, '', `/kabar/${post.slug}/`);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', width: '100%' }}>
                <time>{post.date[lang]}</time>
                <span className="chip">{post.tag[lang]}</span>
              </div>
              <h2>{post.title[lang]}</h2>
              <p>{post.excerpt[lang]}</p>
              <span
                style={{
                  color: 'var(--blue-deep)',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  marginTop: '6px',
                }}
              >
                {lang === 'en' ? 'Read article' : 'Baca selengkapnya'}
                <IkonArrowRight />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export const MediaKitPage: React.FC<SubPageProps> = ({ lang, onNavigate, onToast }) => {
  const homePath = lang === 'en' ? '/en/' : '/';
  const t = UI_COPY[lang];

  const downloadSvgAsset = (kind: 'mark' | 'wordmark', mode: 'blue' | 'white' | 'dark') => {
    let svgContent = '';
    if (kind === 'mark') {
      const bg = mode === 'white' ? '#ffffff' : '#0d6cd7';
      const fg = mode === 'white' ? '#0d6cd7' : '#ffffff';
      const dot = mode === 'white' ? '#539de9' : '#9ed0ff';
      svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="${SEAL_PATH}" fill="${bg}"/><path d="M34 30h26v10H45v7h12v9H45v15H34V30z" fill="${fg}"/><rect x="61" y="45" width="9.5" height="26" rx="4.5" fill="${fg}"/><circle cx="65.7" cy="35" r="5.5" fill="${dot}"/></svg>`;
    } else {
      const textColor = mode === 'dark' ? '#0b0f1a' : mode === 'white' ? '#ffffff' : '#0d6cd7';
      const dotColor = '#539de9';
      svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 264 42"><text x="0" y="33" fill="${textColor}" font-family="'Afacad Flux', system-ui, sans-serif" font-weight="900" font-size="38" letter-spacing="0.02em">FUSIONIFY</text><circle cx="151" cy="18" r="4.8" fill="${dotColor}"/></svg>`;
    }

    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fusionify-${kind}-${mode}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    sfx.play('plop');
    onToast(
      lang === 'en'
        ? `Downloaded fusionify-${kind}-${mode}.svg`
        : `Berhasil unduh fusionify-${kind}-${mode}.svg`
    );
  };

  const copyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // ignore clipboard fallback issues
    }
    sfx.play('tick');
    onToast(lang === 'en' ? `Copied ${hex}` : `Warna ${hex} disalin!`);
  };

  return (
    <section>
      <section className="page-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a
              href={homePath}
              onClick={(e) => {
                e.preventDefault();
                sfx.play('plop');
                onNavigate(homePath);
              }}
            >
              {lang === 'en' ? 'Home' : 'Beranda'}
            </a>
            <span aria-hidden="true">/</span>
            <span>{t.footer.mediaKit}</span>
          </nav>

          <h1 data-reveal="headline">Media Kit</h1>
          <p className="lead" data-reveal="desc">
            {lang === 'en'
              ? 'Official logos, color tokens, typography specimens, and company boilerplate for PT FUSIONIFY DIGITAL STORE.'
              : 'Logo resmi, palet warna, tipografi, dan profil ringkas resmi PT FUSIONIFY DIGITAL STORE.'}
          </p>
        </div>
      </section>

      <div className="wrap mk">
        <div className="mk-sec" data-reveal="section">
          <h2>{lang === 'en' ? 'Logo & Brand Mark' : 'Logo & Lambang'}</h2>
          <p className="mk-sub">
            {lang === 'en'
              ? 'Download crisp vector SVG marks and wordmarks directly.'
              : 'Klik tombol di bawah kartu untuk mengunduh file SVG vektor langsung.'}
          </p>
          <div className="mk-logos">
            <div className="mk-card" data-reveal="card" style={{ '--i': 0 } as React.CSSProperties}>
              <div className="mk-prev light">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <BrandMark className="brand-mark" />
                  <BrandWordmark className="brand-word" />
                </div>
              </div>
              <div className="mk-meta">
                <div>
                  <h3>{lang === 'en' ? 'Light Canvas' : 'Latar Terang'}</h3>
                  <p>#0D6CD7 + #0B0F1A</p>
                </div>
                <div className="mk-dl">
                  <button type="button" onClick={() => downloadSvgAsset('mark', 'blue')}>
                    SVG Mark
                  </button>
                  <button type="button" onClick={() => downloadSvgAsset('wordmark', 'blue')}>
                    SVG Word
                  </button>
                </div>
              </div>
            </div>

            <div className="mk-card" data-reveal="card" style={{ '--i': 1 } as React.CSSProperties}>
              <div className="mk-prev dark">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <BrandMark className="brand-mark" />
                  <BrandWordmark className="brand-word" color="#ffffff" />
                </div>
              </div>
              <div className="mk-meta">
                <div>
                  <h3>{lang === 'en' ? 'Bogor Night' : 'Latar Gelap'}</h3>
                  <p>#FFFFFF on #071022</p>
                </div>
                <div className="mk-dl">
                  <button type="button" onClick={() => downloadSvgAsset('mark', 'blue')}>
                    SVG Mark
                  </button>
                  <button type="button" onClick={() => downloadSvgAsset('wordmark', 'white')}>
                    SVG Word
                  </button>
                </div>
              </div>
            </div>

            <div className="mk-card" data-reveal="card" style={{ '--i': 2 } as React.CSSProperties}>
              <div className="mk-prev blue">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <BrandMark className="brand-mark" variant="white" />
                  <BrandWordmark className="brand-word" color="#ffffff" accent="#9ed0ff" />
                </div>
              </div>
              <div className="mk-meta">
                <div>
                  <h3>{lang === 'en' ? 'Brand Blue' : 'Biru Utama'}</h3>
                  <p>#FFFFFF on #0D6CD7</p>
                </div>
                <div className="mk-dl">
                  <button type="button" onClick={() => downloadSvgAsset('mark', 'white')}>
                    SVG Mark
                  </button>
                  <button type="button" onClick={() => downloadSvgAsset('wordmark', 'white')}>
                    SVG Word
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mk-sec" data-reveal="section">
          <h2>{lang === 'en' ? 'Color Palette' : 'Palet Warna'}</h2>
          <p className="mk-sub">
            {lang === 'en' ? 'Click any swatch to copy its HEX code.' : 'Klik warna mana saja untuk menyalin kode HEX.'}
          </p>
          <div className="mk-colors">
            {MEDIA_KIT_COLORS.map((c) => (
              <button
                key={c.hex}
                type="button"
                className="mk-color"
                style={
                  {
                    '--c': c.hex,
                    color: c.darkText ? '#0b0f1a' : '#ffffff',
                  } as React.CSSProperties
                }
                onClick={() => copyHex(c.hex)}
              >
                <b>{c.name}</b>
                <code>{c.hex}</code>
                <small style={{ opacity: 0.78 }}>{c.role}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="mk-sec">
          <h2>{lang === 'en' ? 'Typography' : 'Tipografi'}</h2>
          <div className="mk-fonts">
            <div className="mk-font">
              <div>
                <b>Afacad Flux</b>
                <small>Headlines &amp; Display (800–900)</small>
              </div>
              <p style={{ fontFamily: 'var(--f-head)', fontWeight: 900 }}>Fuse ideas. Build progress.</p>
            </div>
            <div className="mk-font">
              <div>
                <b>Sansation</b>
                <small>Body &amp; UI Copy (400 / 700)</small>
              </div>
              <p style={{ fontFamily: 'var(--f-body)' }}>Membangun produk digital sejak 2022.</p>
            </div>
            <div className="mk-font">
              <div>
                <b>Caveat</b>
                <small>Mascot Bubbles &amp; Hand Notes</small>
              </div>
              <p style={{ fontFamily: 'var(--f-hand)', fontWeight: 700 }}>Makasih udah mampir!</p>
            </div>
            <div className="mk-font">
              <div>
                <b>Exo 2</b>
                <small>Kickers, Dates &amp; Numerals</small>
              </div>
              <p style={{ fontFamily: 'var(--f-num)', fontWeight: 800 }}>14 MEI 2022 · PT FUSIONIFY</p>
            </div>
          </div>
        </div>

        <div className="mk-two">
          <div className="mk-sec">
            <h2>{lang === 'en' ? 'Company Facts' : 'Fakta Perusahaan'}</h2>
            <dl className="mk-facts">
              <div>
                <dt>{lang === 'en' ? 'Legal Name' : 'Badan Hukum'}</dt>
                <dd>PT FUSIONIFY DIGITAL STORE</dd>
              </div>
              <div>
                <dt>{lang === 'en' ? 'Brand' : 'Nama Brand'}</dt>
                <dd>FUSIONIFY</dd>
              </div>
              <div>
                <dt>{lang === 'en' ? 'Headquarters' : 'Domisili'}</dt>
                <dd>Bogor, Jawa Barat, Indonesia</dd>
              </div>
              <div>
                <dt>{lang === 'en' ? 'Founded' : 'Mulai Proyek'}</dt>
                <dd>14 Mei 2022 (Tempest Tunnel)</dd>
              </div>
              <div>
                <dt>{lang === 'en' ? 'Incorporated' : 'Berdiri PT'}</dt>
                <dd>18 Agustus 2024</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>hello@fusionify.id</dd>
              </div>
            </dl>
          </div>

          <div className="mk-sec">
            <h2>{lang === 'en' ? 'Boilerplate' : 'Profil Singkat'}</h2>
            <p className="mk-boiler">
              {lang === 'en'
                ? 'FUSIONIFY (PT FUSIONIFY DIGITAL STORE) is an Indonesian software and technology company based in Bogor, West Java. Starting as a technology project in May 2022 and incorporating in August 2024, FUSIONIFY builds digital commerce platforms, automation bots, community apps, and practical AI integrations.'
                : 'FUSIONIFY (PT FUSIONIFY DIGITAL STORE) adalah perusahaan software dan teknologi asal Indonesia yang berbasis di Bogor, Jawa Barat. Bermula sebagai proyek teknologi pada Mei 2022 dan resmi berbadan hukum pada Agustus 2024, FUSIONIFY membangun platform digital, otomasi bot, aplikasi komunitas, serta integrasi AI praktis.'}
            </p>
          </div>
        </div>

        <div className="mk-two">
          <div className="mk-rule do">
            <h3 style={{ marginBottom: '12px' }}>
              {lang === 'en' ? 'Please Do' : 'Yang Dianjurkan'}
            </h3>
            <ul>
              <li>
                <svg className="ikon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 13l4 4L19 7" />
                </svg>
                {lang === 'en'
                  ? 'Write FUSIONIFY in uppercase when referring to the main brand.'
                  : 'Tulis FUSIONIFY dengan huruf kapital saat merujuk pada brand utama.'}
              </li>
              <li>
                <svg className="ikon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 13l4 4L19 7" />
                </svg>
                {lang === 'en'
                  ? 'Keep clear space around the scalloped seal mark.'
                  : 'Beri ruang kosong yang cukup di sekeliling segel bergerigi.'}
              </li>
              <li>
                <svg className="ikon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 13l4 4L19 7" />
                </svg>
                {lang === 'en'
                  ? 'State each product status accurately (active, beta, in development, or retired).'
                  : 'Cantumkan status tiap produk dengan jujur sesuai tahap berjalannya.'}
              </li>
            </ul>
          </div>

          <div className="mk-rule dont">
            <h3 style={{ marginBottom: '12px' }}>
              {lang === 'en' ? 'Please Don’t' : 'Yang Dihindari'}
            </h3>
            <ul>
              <li>
                <svg className="ikon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
                {lang === 'en'
                  ? 'Do not stretch, skew, or recolor the official wordmark outside approved brand blues.'
                  : 'Jangan menarik, memiringkan, atau mengubah warna logo di luar palet resmi.'}
              </li>
              <li>
                <svg className="ikon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
                {lang === 'en'
                  ? 'Do not represent FTVPay as an already-licensed public payment gateway.'
                  : 'Jangan menyebut FTVPay sebagai payment gateway berizin publik sebelum rilis resmi.'}
              </li>
              <li>
                <svg className="ikon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
                {lang === 'en'
                  ? 'Do not place dark text logos on dark or low-contrast backgrounds.'
                  : 'Jangan memasang logo teks gelap di atas latar gelap atau kontras rendah.'}
              </li>
            </ul>
          </div>
        </div>

        <div className="mk-ask">
          <svg className="bg-seal" viewBox="0 0 100 100" aria-hidden="true">
            <path d={SEAL_PATH} fill="currentColor" />
          </svg>
          <div style={{ maxWidth: '170px' }}>
            <MascotFull pose="happy" />
          </div>
          <div>
            <h2>{lang === 'en' ? 'Need custom press assets?' : 'Butuh aset khusus atau wawancara?'}</h2>
            <p>
              {lang === 'en'
                ? 'Reach our Bogor team directly for interviews, partnership decks, or high-res media files.'
                : 'Hubungi tim kami di Bogor untuk kebutuhan liputan, kerja sama resmi, atau aset resolusi tinggi.'}
            </p>
            <button
              type="button"
              className="btn"
              onClick={() => onNavigate(homePath, '#kontak')}
            >
              {t.nav.cta}
              <IkonArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export const LegalPage: React.FC<
  SubPageProps & { type: 'privasi' | 'syarat-ketentuan' }
> = ({ lang, type, onNavigate }) => {
  const homePath = lang === 'en' ? '/en/' : '/';
  const isPrivacy = type === 'privasi';

  return (
    <section>
      <section className="page-hero">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a
              href={homePath}
              onClick={(e) => {
                e.preventDefault();
                sfx.play('plop');
                onNavigate(homePath);
              }}
            >
              {lang === 'en' ? 'Home' : 'Beranda'}
            </a>
            <span aria-hidden="true">/</span>
            <span>
              {isPrivacy
                ? UI_COPY[lang].footer.privacy
                : UI_COPY[lang].footer.terms}
            </span>
          </nav>

          <h1 data-reveal="headline">
            {isPrivacy
              ? UI_COPY[lang].footer.privacy
              : UI_COPY[lang].footer.terms}
          </h1>
          <p className="lead" data-reveal="desc">
            PT FUSIONIFY DIGITAL STORE · Bogor, Jawa Barat ·{' '}
            {lang === 'en' ? 'Updated July 2026' : 'Diperbarui Juli 2026'}
          </p>
        </div>
      </section>

      <div className="wrap" style={{ paddingBottom: '100px' }}>
        <div className="prose" data-reveal="section">
          {isPrivacy ? (
            lang === 'en' ? (
              <>
                <h2>1. Information We Collect</h2>
                <p>
                  FUSIONIFY (operated by PT FUSIONIFY DIGITAL STORE) keeps data collection minimal.
                  When you browse fusionify.id, we store only local browser preferences such as your
                  chosen language (`ID` / `EN`) and sound toggle state.
                </p>
                <h2>2. Contact &amp; Assistant Interactions</h2>
                <p>
                  Messages composed in our interactive contact assistant are compiled locally in your
                  browser and handed off only when you choose to open WhatsApp or your email client to
                  send them to hello@fusionify.id or +62 831-1138-0628.
                </p>
                <h2>3. Ecosystem Services</h2>
                <p>
                  Sub-platforms such as StudyDate.id (beta), Premiumify, FUSIONIFY BOT, and
                  Fusionify Solutions apply dedicated operational safeguards appropriate to each
                  service. Fusion VPN Ecosystem formally retired on June 4, 2026 and no longer
                  processes active VPN sessions.
                </p>
                <h2>4. Contact for Privacy Requests</h2>
                <p>
                  For questions or deletion requests, reach us at{' '}
                  <a href="mailto:hello@fusionify.id">hello@fusionify.id</a>.
                </p>
              </>
            ) : (
              <>
                <h2>1. Data yang Kami Kumpulkan</h2>
                <p>
                  FUSIONIFY (dikelola oleh PT FUSIONIFY DIGITAL STORE) mengumpulkan data seminimal
                  mungkin. Saat mengunjungi fusionify.id, hanya preferensi antarmuka seperti pilihan
                  bahasa (`ID` / `EN`) dan status suara yang disimpan secara lokal di browser Anda.
                </p>
                <h2>2. Interaksi Kontak &amp; Asisten Bot</h2>
                <p>
                  Pesan yang Anda susun melalui bot kontak di halaman utama diproses di browser Anda
                  sendiri dan baru diteruskan ketika Anda memilih mengirimnya lewat WhatsApp atau
                  aplikasi email menuju hello@fusionify.id atau +62 831-1138-0628.
                </p>
                <h2>3. Layanan dalam Ekosistem</h2>
                <p>
                  Produk terpisah seperti StudyDate.id (beta), Premiumify, FUSIONIFY BOT, dan
                  Fusionify Solutions menerapkan aturan privasi teknis sesuai fungsi masing-masing.
                  Fusion VPN Ecosystem telah resmi berakhir pada 4 Juni 2026.
                </p>
                <h2>4. Hubungi Kami</h2>
                <p>
                  Untuk pertanyaan terkait privasi atau penghapusan data, silakan email ke{' '}
                  <a href="mailto:hello@fusionify.id">hello@fusionify.id</a>.
                </p>
              </>
            )
          ) : lang === 'en' ? (
            <>
              <h2>1. Scope of Services</h2>
              <p>
                This website documents the brands, software services, and experimental projects
                developed by PT FUSIONIFY DIGITAL STORE in Bogor, West Java, Indonesia.
              </p>
              <h2>2. Honest Product Status</h2>
              <p>
                Each item in our ecosystem states its current lifecycle stage clearly: active
                (Fusionify Solutions, Premiumify, FUSIONIFY BOT), beta (StudyDate.id), in
                development (FTVPay), planned (TMail), or retired (Fusion Tempest VPN / Fusion VPN
                Ecosystem as of June 4, 2026).
              </p>
              <h2>3. Intellectual Property</h2>
              <p>
                All brand marks, mascot illustrations, and editorial materials belong to PT FUSIONIFY
                DIGITAL STORE unless explicitly licensed under our Media Kit guidelines.
              </p>
              <h2>4. Governing Law</h2>
              <p>
                These terms are governed by the laws of the Republic of Indonesia. Questions may be
                directed to <a href="mailto:hello@fusionify.id">hello@fusionify.id</a>.
              </p>
            </>
          ) : (
            <>
              <h2>1. Ruang Lingkup</h2>
              <p>
                Situs web ini memuat profil resmi brand, layanan teknologi, dan proyek yang
                dikembangkan oleh PT FUSIONIFY DIGITAL STORE di Bogor, Jawa Barat, Indonesia.
              </p>
              <h2>2. Status Produk Apa Adanya</h2>
              <p>
                Setiap produk dan eksperimen dicantumkan sesuai kondisi nyatanya: aktif (Fusionify
                Solutions, Premiumify, FUSIONIFY BOT), beta (StudyDate.id), dalam pengembangan
                (FTVPay), direncanakan (TMail), atau telah berakhir (Fusion Tempest VPN per 4 Juni
                2026).
              </p>
              <h2>3. Hak Kekayaan Intelektual</h2>
              <p>
                Seluruh merek dagang, ilustrasi maskot, dan materi teks dimiliki oleh PT FUSIONIFY
                DIGITAL STORE, kecuali penggunaan aset resmi sesuai panduan Media Kit.
              </p>
              <h2>4. Hukum yang Berlaku</h2>
              <p>
                Ketentuan ini tunduk pada hukum Republik Indonesia. Pertanyaan resmi dapat dikirimkan
                ke <a href="mailto:hello@fusionify.id">hello@fusionify.id</a>.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
