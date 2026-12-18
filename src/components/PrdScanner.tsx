import React, { useEffect, useRef } from 'react';
import { Lang } from '../data/fusionifyData';
import { sfx } from '../utils/sfx';

/**
 * PRD → Website scanner.
 * Cards drift left-to-right. Left of the scanner line a card is its PRD (plain
 * monospace text); crossing the line it is "built" pixel by pixel into the
 * finished website on the right. One rAF loop drives positions, clip-paths,
 * the counter and the canvas particles. No React re-render per frame.
 */

interface PrdScannerProps {
  lang: Lang;
  onCta: () => void;
}

type Bi = { id: string; en: string };

interface Project {
  key: string;
  type: Bi;
  days: number;
  domain: string;
  prd: Bi;
}

const PROJECTS: Project[] = [
  {
    key: 'kopi',
    type: { id: 'Toko Online', en: 'Online Store' },
    days: 14,
    domain: 'kopisenja.id',
    prd: {
      id: `# PRD — Kopi Senja
## Tujuan
Toko online kopi lokal dengan
checkout langsung ke WhatsApp.
## Target pengguna
Pecinta kopi 20–35 th, Jabodetabek.
## Halaman
  - Beranda + produk unggulan
  - Katalog 40 produk + filter
  - Keranjang → WhatsApp
## Fitur
  - Ongkir otomatis
  - Admin stok sederhana
## Gaya
Hangat, cokelat tua, foto produk besar.`,
      en: `# PRD — Kopi Senja
## Goal
Local coffee shop online, with
checkout straight to WhatsApp.
## Audience
Coffee lovers 20–35, Greater Jakarta.
## Pages
  - Home + featured products
  - Catalogue, 40 items + filters
  - Cart → WhatsApp
## Features
  - Automatic shipping cost
  - Simple stock admin
## Style
Warm, dark brown, big product shots.`,
    },
  },
  {
    key: 'klinik',
    type: { id: 'Website Profil', en: 'Company Profile' },
    days: 10,
    domain: 'klinikgigisehat.id',
    prd: {
      id: `# PRD — Klinik Gigi Sehat
## Tujuan
Pasien baru bisa booking jadwal
tanpa harus menelepon.
## Halaman
  - Beranda + layanan utama
  - Profil 12 dokter
  - Jadwal & booking WhatsApp
  - Lokasi + Google Maps
## Konten wajib
  - Rating & ulasan pasien
  - Jam buka (Sabtu buka)
## Gaya
Bersih, hijau toska, ramah keluarga.`,
      en: `# PRD — Klinik Gigi Sehat
## Goal
New patients book a slot
without making a phone call.
## Pages
  - Home + main treatments
  - Profiles of 12 dentists
  - Schedule & WhatsApp booking
  - Location + Google Maps
## Must have
  - Patient ratings & reviews
  - Opening hours (open Saturday)
## Style
Clean, teal, family-friendly.`,
    },
  },
  {
    key: 'rupa',
    type: { id: 'Portofolio', en: 'Portfolio' },
    days: 12,
    domain: 'ruangrupa.studio',
    prd: {
      id: `# PRD — Ruang Rupa Arsitek
## Tujuan
Portofolio yang menjual proyek
rumah tinggal kelas menengah atas.
## Halaman
  - Beranda: 1 proyek unggulan
  - Galeri proyek (grid)
  - Detail proyek + denah
  - Konsultasi awal
## Fitur
  - Filter: rumah / kafe / kantor
  - Formulir brief proyek
## Gaya
Gelap, tenang, tipografi serif.`,
      en: `# PRD — Ruang Rupa Architects
## Goal
A portfolio that sells upscale
residential projects.
## Pages
  - Home: one hero project
  - Project gallery (grid)
  - Project detail + floor plan
  - First consultation
## Features
  - Filter: house / cafe / office
  - Project brief form
## Style
Dark, calm, serif typography.`,
    },
  },
  {
    key: 'bimbel',
    type: { id: 'Landing Page', en: 'Landing Page' },
    days: 5,
    domain: 'bimbeljuara.id',
    prd: {
      id: `# PRD — Bimbel Juara
## Tujuan
Landing page promo pendaftaran
kelas UTBK 2027.
## Struktur
  - Hero + hitung mundur promo
  - 3 paket harga
  - Testimoni alumni PTN
  - FAQ singkat
## CTA
Daftar via WhatsApp admin.
## Metrik
Konversi pendaftar > 4%.`,
      en: `# PRD — Bimbel Juara
## Goal
Promo landing page for the
2027 entrance-exam class.
## Structure
  - Hero + promo countdown
  - 3 price plans
  - Alumni testimonials
  - Short FAQ
## CTA
Sign up via admin WhatsApp.
## Metric
Sign-up conversion > 4%.`,
    },
  },
  {
    key: 'dapur',
    type: { id: 'Website Bisnis', en: 'Business Website' },
    days: 9,
    domain: 'dapurnusantara.id',
    prd: {
      id: `# PRD — Dapur Nusantara
## Tujuan
Katering kantor & acara: tampilkan
menu dan harga per pax dengan jelas.
## Halaman
  - Beranda + paket favorit
  - Menu lengkap per kategori
  - Paket acara & minimum order
  - Pesan via WhatsApp
## Konten
  - Foto menu asli
  - Sertifikat halal
## Gaya
Merah cabai, kuning kunyit.`,
      en: `# PRD — Dapur Nusantara
## Goal
Office & event catering: show the
menu and price per person clearly.
## Pages
  - Home + favourite packages
  - Full menu by category
  - Event packages & minimum order
  - Order via WhatsApp
## Content
  - Real menu photos
  - Halal certificate
## Style
Chilli red, turmeric yellow.`,
    },
  },
  {
    key: 'griya',
    type: { id: 'Custom Website', en: 'Custom Website' },
    days: 21,
    domain: 'griyaasri.co.id',
    prd: {
      id: `# PRD — Griya Asri Properti
## Tujuan
Listing rumah dengan pencarian
dan simulasi KPR.
## Halaman
  - Pencarian: lokasi, harga, tipe
  - Detail unit + galeri
  - Simulasi KPR
  - Jadwal survei lokasi
## Fitur
  - Panel admin listing
  - Leads masuk ke WhatsApp
## Gaya
Terang, biru langit, foto luas.`,
      en: `# PRD — Griya Asri Properti
## Goal
Home listings with search and
a mortgage calculator.
## Pages
  - Search: area, price, type
  - Unit detail + gallery
  - Mortgage calculator
  - Book a site visit
## Features
  - Listing admin panel
  - Leads routed to WhatsApp
## Style
Bright, sky blue, wide photos.`,
    },
  },
];

const COPY = {
  id: {
    eyebrow: 'Kawal sampai Jadi',
    h1: 'Ditulis sebagai brief.',
    h2: 'Tampil sebagai website.',
    p: 'Setiap proyek dimulai dari PRD: tujuan, halaman, dan fitur yang Anda butuhkan. Tim kami mengubahnya menjadi website yang siap dipakai pelanggan Anda.',
    cta: 'Mulai brief Anda',
    label: 'Dari brief ke website',
    days: 'hari',
    built: 'jadi',
    hint: 'Geser untuk melihat prosesnya',
  },
  en: {
    eyebrow: 'Guided until it’s live',
    h1: 'Written as a brief.',
    h2: 'Shipped as a website.',
    p: 'Every project starts with a PRD: the goals, pages and features you need. Our team turns it into a website your customers can use.',
    cta: 'Start your brief',
    label: 'From brief to website',
    days: 'days',
    built: 'built',
    hint: 'Drag to scrub the process',
  },
};

/* ---------- Website faces (sized in cqw so each card is a scaled mini site) ---------- */

const Nav: React.FC<{ name: string; items: string[]; active?: number }> = ({ name, items, active }) => (
  <div className="w-nav">
    <span className="w-logo">
      <i />
      {name}
    </span>
    <span className="w-menu">
      {items.map((it, i) => (
        <em key={it} className={i === active ? 'on' : undefined}>
          {it}
        </em>
      ))}
    </span>
  </div>
);

const Face: React.FC<{ k: string }> = ({ k }) => {
  switch (k) {
    case 'kopi':
      return (
        <div className="w w-kopi">
          <Nav name="Kopi Senja" items={['Produk', 'Cerita', 'Keranjang']} active={0} />
          <div className="kopi-hero">
            <h3>
              Kopi lokal,
              <br />
              <em>diseduh pelan.</em>
            </h3>
            <span className="w-btn">Belanja sekarang</span>
          </div>
          <div className="kopi-row">
            {[
              ['Gayo Wine', '68.000'],
              ['Toraja Sapan', '74.000'],
              ['Kintamani', '62.000'],
            ].map(([n, p], i) => (
              <div key={n} className="kopi-item">
                <div className={`kopi-bag b${i}`} />
                <b>{n}</b>
                <span>Rp {p}</span>
              </div>
            ))}
          </div>
        </div>
      );
    case 'klinik':
      return (
        <div className="w w-klinik">
          <Nav name="Gigi Sehat" items={['Layanan', 'Dokter', 'Booking']} active={2} />
          <div className="kl-hero">
            <div>
              <h3>Senyum sehat untuk seluruh keluarga.</h3>
              <span className="w-btn">Booking via WhatsApp</span>
            </div>
            <div className="kl-card">
              <b>Jadwal hari ini</b>
              {['09.00 · drg. Sari', '11.30 · drg. Bima', '14.00 · drg. Lia'].map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
          <div className="kl-stats">
            {[
              ['12', 'dokter gigi'],
              ['4.9★', 'ulasan pasien'],
              ['Sabtu', 'tetap buka'],
            ].map(([a, b]) => (
              <div key={b}>
                <strong>{a}</strong>
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>
      );
    case 'rupa':
      return (
        <div className="w w-rupa">
          <Nav name="Ruang Rupa" items={['Proyek', 'Studio', 'Kontak']} active={0} />
          <div className="rupa-tiles">
            <div className="t t1" />
            <div className="t t2" />
            <p>
              Rumah Teras Bogor:
              <em> ruang yang tumbuh bersama penghuninya.</em>
            </p>
          </div>
          <div className="rupa-foot">
            <span>Rumah tinggal · 2026</span>
            <span>Lihat proyek →</span>
          </div>
        </div>
      );
    case 'bimbel':
      return (
        <div className="w w-bimbel">
          <Nav name="Bimbel Juara" items={['Program', 'Paket', 'Daftar']} active={1} />
          <div className="bm-hero">
            <span className="bm-kick">PROMO UTBK 2027 · SISA 3 HARI</span>
            <h3>Lolos PTN impian, mulai hari ini.</h3>
          </div>
          <div className="bm-plans">
            {[
              ['Reguler', '1,2 jt'],
              ['Intensif', '2,4 jt'],
              ['Privat', '4,8 jt'],
            ].map(([n, p], i) => (
              <div key={n} className={i === 1 ? 'hot' : undefined}>
                <span>{n}</span>
                <strong>Rp {p}</strong>
              </div>
            ))}
          </div>
        </div>
      );
    case 'dapur':
      return (
        <div className="w w-dapur">
          <Nav name="Dapur Nusantara" items={['Menu', 'Paket', 'Pesan']} active={0} />
          <div className="dp-body">
            <h3>
              Rasa rumah,
              <br />
              <em>untuk 50 pax.</em>
            </h3>
            <ul>
              {[
                ['Nasi Liwet Komplit', '38.000'],
                ['Rendang & Sayur Daun', '45.000'],
                ['Ayam Bakar Taliwang', '42.000'],
                ['Tumpeng Mini', '55.000'],
              ].map(([n, p]) => (
                <li key={n}>
                  <span>{n}</span>
                  <b>Rp {p}</b>
                </li>
              ))}
            </ul>
          </div>
          <span className="w-btn dp-btn">Pesan via WhatsApp</span>
        </div>
      );
    default:
      return (
        <div className="w w-griya">
          <Nav name="Griya Asri" items={['Cari', 'KPR', 'Survei']} active={0} />
          <div className="gr-search">
            <span>Bogor</span>
            <span>Rp 800 jt – 1,5 M</span>
            <span>2+ kamar</span>
            <b>Cari rumah</b>
          </div>
          <div className="gr-list">
            {[
              ['Cluster Kenari', 'Rp 1,2 M'],
              ['Asri Hills', 'Rp 980 jt'],
              ['Taman Salak', 'Rp 1,45 M'],
            ].map(([n, p], i) => (
              <div key={n}>
                <div className={`gr-img g${i}`} />
                <b>{n}</b>
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>
      );
  }
};

/* ---------- engine helpers ---------- */

const PALETTE = ['#0249a8', '#0261cd', '#0d6cd7', '#2a85e6', '#539de9', '#a8d2fa', '#eef7ff'];

const hash = (a: number, b: number, c: number) => {
  let h = (Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(c, 2147483647)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

const mod = (a: number, n: number) => ((a % n) + n) % n;

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  s: number;
  c: string;
  life: number;
}

export const PrdScanner: React.FC<PrdScannerProps> = ({ lang, onCta }) => {
  const t = COPY[lang];
  const rootRef = useRef<HTMLElement>(null);
  const beltRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const codeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const numRef = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLSpanElement>(null);
  const doneRef = useRef<HTMLSpanElement>(null);
  const langRef = useRef(lang);
  langRef.current = lang;

  useEffect(() => {
    const root = rootRef.current;
    const belt = beltRef.current;
    const canvas = canvasRef.current;
    if (!root || !belt || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const N = PROJECTS.length;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let W = 0;
    let H = 0;
    let cw = 0;
    let ch = 0;
    let gap = 0;
    let Lx = 0;
    let dpr = 1;
    let radius = 0;
    const PAD = 70;

    const measure = () => {
      const br = belt.getBoundingClientRect();
      W = br.width;
      H = br.height;
      const c0 = cardRefs.current[0];
      if (c0) {
        cw = c0.offsetWidth;
        ch = c0.offsetHeight;
      }
      gap = window.innerWidth * (window.innerWidth <= 767 ? 0.07 : 0.0475);
      radius = parseFloat(getComputedStyle(c0 ?? root).borderTopLeftRadius) || 20;
      Lx = W / 2;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
    };
    measure();

    // Start with the first card ~12% built (just past the line).
    let off = W / 2 - 0.88 * cw;
    let vel = 0;
    let hover = 0;
    let hovering = false;
    let dragging = false;
    let lastX = 0;
    let lastT = 0;
    let dragVel = 0;
    let shown = 0;
    let activeIdx = -1;
    const sparks: Spark[] = [];

    const autoSpeed = () => (reduce ? 0 : 0.075 * window.innerWidth);

    const fmtSub = (p: Project) => `${p.days} ${COPY[langRef.current].days}`;

    const onEnter = () => (hovering = true);
    const onLeave = () => (hovering = false);
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastT = performance.now();
      dragVel = 0;
      belt.setPointerCapture(e.pointerId);
      belt.classList.add('drag');
      sfx.play('tick');
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const dx = e.clientX - lastX;
      off += dx;
      dragVel = (dx / Math.max(8, now - lastT)) * 1000 * 0.8 + dragVel * 0.2;
      lastX = e.clientX;
      lastT = now;
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      vel = dragVel;
      belt.classList.remove('drag');
      sfx.play('bounce');
      if (belt.hasPointerCapture(e.pointerId)) belt.releasePointerCapture(e.pointerId);
    };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) vel += e.deltaX * 6;
    };

    belt.addEventListener('pointerenter', onEnter);
    belt.addEventListener('pointerleave', onLeave);
    belt.addEventListener('pointerdown', onDown);
    belt.addEventListener('pointermove', onMove);
    belt.addEventListener('pointerup', onUp);
    belt.addEventListener('pointercancel', onUp);
    belt.addEventListener('wheel', onWheel, { passive: true });

    const ro = new ResizeObserver(measure);
    ro.observe(belt);

    // Only animate while on screen.
    let visible = false;
    const io = new IntersectionObserver(([en]) => {
      const was = visible;
      visible = en.isIntersecting;
      if (!visible) sfx.scanHum(0);
      if (visible && !was) {
        prev = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(root);

    const drawFx = (x: number, i: number, time: number) => {
      const top = PAD;
      const right = x + cw;
      // 1. Haze on the website side
      const hw = Math.min(150, right - Lx);
      if (hw > 0) {
        const g = ctx.createLinearGradient(Lx, 0, Lx + 150, 0);
        g.addColorStop(0, 'rgba(13,108,215,.34)');
        g.addColorStop(1, 'rgba(13,108,215,0)');
        ctx.fillStyle = g;
        ctx.fillRect(Lx, top, hw, ch);
      }
      // 2. Dithered particles fixed to the card surface
      const cell = 3;
      const R = 0.3 * cw;
      const rows = Math.ceil(ch / cell);
      const gx0 = Math.max(0, Math.floor((Lx - x) / cell));
      const gx1 = Math.min(Math.ceil(cw / cell), Math.ceil((Lx + R - x) / cell));
      const tw = Math.floor(time * 9) + 97;
      for (let gx = gx0; gx < gx1; gx++) {
        const sx = x + gx * cell;
        const d = sx - Lx;
        if (d < 0) continue;
        const p = Math.pow(1 - d / R, 1.7);
        for (let row = -5; row < rows + 5; row++) {
          const inside = row >= 0 && row < rows;
          let thr = p * 0.92;
          if (!inside) {
            const dist = row < 0 ? -row : row - rows + 1;
            thr = p * 0.16 * (1 - dist / 6);
          }
          if (hash(gx, row, i) >= thr) continue;
          if (!reduce && hash(gx, row, tw) < 0.22) continue;
          const h2 = hash(row, gx, i + 31);
          const ci = d < 10 ? 4 + Math.floor(h2 * 3) : Math.floor(h2 * h2 * 7);
          const s = 1.1 + h2 * 1.7;
          const jx = reduce ? 0 : (hash(gx, row, i + 7) - 0.5) * 1.6;
          const jy = reduce ? 0 : (hash(row, gx, i + 11) - 0.5) * 1.6;
          ctx.fillStyle = PALETTE[ci];
          ctx.fillRect(sx + jx, top + row * cell + jy, s, s);
        }
      }
      // 3. Spawn free sparks
      if (!reduce) {
        for (let k = 0; k < 3; k++) {
          if (Math.random() > 0.7) continue;
          sparks.push({
            x: Lx + Math.random() * 30,
            y: top - 10 + Math.random() * (ch + 20),
            vx: -30 + Math.random() * 70 + vel * 0.6,
            vy: (Math.random() - 0.5) * 50,
            s: 0.8 + Math.random() * 1.8,
            c: PALETTE[Math.floor(Math.random() * PALETTE.length)],
            life: 0.3 + Math.random() * 0.8,
          });
        }
      }
    };

    let lastStep = 0;
    let builtPlayed = false;
    let doneTimer = 0;
    let holdUntil = 0;
    let raf = 0;
    let prev = performance.now();
    const frame = (now: number) => {
      if (!visible) return;
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      const time = now / 1000;

      hover += ((hovering ? 1 : 0) - hover) * Math.min(1, dt * 4);
      if (!dragging) {
        const target = autoSpeed() * (1 - 0.65 * hover);
        vel += (target - vel) * (1 - Math.exp(-2.2 * dt));
        off += vel * dt;
      } else {
        vel = dragVel;
      }

      const span = cw + gap;
      const period = span * N;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      let crossing = -1;
      let progress = 0;
      for (let i = 0; i < N; i++) {
        // Rightward drift: card i+1 trails card i on the left.
        const x = mod(off - i * span + span, period) - span;
        // L = how much of the card is still left of the line (still PRD).
        const L = Math.max(0, Math.min(cw, Lx - x));
        const card = cardRefs.current[i];
        const code = codeRefs.current[i];
        if (card) {
          card.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
          if (L >= cw) {
            card.style.visibility = 'hidden';
          } else {
            card.style.visibility = 'visible';
            if (L > 0) {
              card.style.clipPath = `inset(0 0 0 ${L.toFixed(1)}px round 0 ${radius}px ${radius}px 0)`;
              const m = `linear-gradient(90deg, transparent ${L.toFixed(1)}px, #000 ${(L + 26).toFixed(1)}px)`;
              card.style.maskImage = m;
              card.style.webkitMaskImage = m;
            } else {
              card.style.clipPath = '';
              card.style.maskImage = '';
              card.style.webkitMaskImage = '';
            }
          }
        }
        if (code) {
          code.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
          if (L <= 0) {
            code.style.visibility = 'hidden';
          } else {
            code.style.visibility = 'visible';
            code.style.clipPath = `inset(0 ${(cw - L).toFixed(1)}px 0 0)`;
          }
        }
        if (L > 0 && L < cw) {
          crossing = i;
          progress = 1 - L / cw;
          drawFx(x, i, time);
        }
      }

      // Sparks
      for (let s = sparks.length - 1; s >= 0; s--) {
        const sp = sparks[s];
        sp.life -= dt;
        if (sp.life <= 0) {
          sparks.splice(s, 1);
          continue;
        }
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        ctx.globalAlpha = Math.min(1, sp.life * 2.2);
        ctx.fillStyle = sp.c;
        ctx.fillRect(sp.x, sp.y, sp.s, sp.s);
      }
      ctx.globalAlpha = 1;

      // Counter: % built of the card crossing the line, plus build time.
      if (crossing >= 0) {
        const targetPct = Math.round(progress * 100);
        if (crossing !== activeIdx) {
          if (activeIdx !== -1) sfx.play('pixel');
          activeIdx = crossing;
          shown = targetPct;
          if (subRef.current) subRef.current.textContent = fmtSub(PROJECTS[crossing]);
          lastStep = Math.floor(targetPct / 12);
          builtPlayed = false;
        } else {
          shown += (targetPct - shown) * Math.min(1, dt * 14);
          // soft data blips while building, one confirm when the card is done
          const step = Math.floor(targetPct / 12);
          if (step > lastStep && targetPct < 97) sfx.play('scan');
          lastStep = step;
          if (targetPct >= 97 && !builtPlayed) {
            builtPlayed = true;
            sfx.play('built');
            // pop the check and hold it briefly, independent of the next card
            const el = doneRef.current;
            if (el) {
              el.classList.remove('on');
              void el.offsetWidth;
              el.classList.add('on');
              window.clearTimeout(doneTimer);
              holdUntil = performance.now() + 1100;
              doneTimer = window.setTimeout(() => {
                el.classList.remove('on');
                el.classList.add('off');
                window.setTimeout(() => el.classList.remove('off'), 450);
              }, 1100);
            }
          } else if (targetPct < 90 && builtPlayed) {
            builtPlayed = false;
          }
        }
        // soft scanning hiss while the line is actually building something
        sfx.scanHum(targetPct > 1 && targetPct < 97 ? 1 : 0);
        // 100% while the check is up, then back to 0% for the next build
        const holding = performance.now() < holdUntil;
        const pctLabel = holding ? 100 : builtPlayed ? 0 : Math.min(99, Math.round(shown));
        if (numRef.current) numRef.current.textContent = `${pctLabel}% ${COPY[langRef.current].built}`;
      } else {
        sfx.scanHum(0);
        if (numRef.current && performance.now() >= holdUntil) numRef.current.textContent = `0% ${COPY[langRef.current].built}`;
      }

      raf = requestAnimationFrame(frame);
    };

    return () => {
      window.clearTimeout(doneTimer);
      sfx.scanHum(0);
      visible = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      belt.removeEventListener('pointerenter', onEnter);
      belt.removeEventListener('pointerleave', onLeave);
      belt.removeEventListener('pointerdown', onDown);
      belt.removeEventListener('pointermove', onMove);
      belt.removeEventListener('pointerup', onUp);
      belt.removeEventListener('pointercancel', onUp);
      belt.removeEventListener('wheel', onWheel);
    };
  }, []);

  return (
    <section className="prs" ref={rootRef} aria-label={`${t.h1} ${t.h2}`}>
      <div className="prs-head">
        <div>
          <span className="prs-eyebrow">{t.eyebrow}</span>
          <h2>
            {t.h1}
            <br />
            <em>{t.h2}</em>
          </h2>
        </div>
        <div>
          <p>{t.p}</p>
          <button
            type="button"
            className="prs-cta"
            onClick={() => {
              sfx.play('plop');
              onCta();
            }}
          >
            {t.cta}
          </button>
        </div>
      </div>

      <div className="prs-belt" ref={beltRef}>
        <div className="prs-codes" aria-hidden="true">
          {PROJECTS.map((p, i) => (
            <div
              key={p.key}
              className="prs-code"
              ref={(el) => {
                codeRefs.current[i] = el;
              }}
            >
              <pre className="prd">{p.prd[lang]}</pre>
              <pre className="meta">{`// ${p.type[lang]}\n// ${p.days} ${t.days}\n// ${p.domain}`}</pre>
            </div>
          ))}
        </div>
        <div className="prs-cards">
          {PROJECTS.map((p, i) => (
            <div
              key={p.key}
              className="prs-card"
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
            >
              <Face k={p.key} />
            </div>
          ))}
        </div>
        <canvas className="prs-fx" ref={canvasRef} aria-hidden="true" />
      </div>

      <span className="prs-done" ref={doneRef} aria-hidden="true">
        <svg viewBox="0 0 64 64" width="64" height="64">
          <path
            d="M59.00 32.00A4.80 4.80 0 0 1 56.33 43.71A4.80 4.80 0 0 1 48.83 53.11A4.80 4.80 0 0 1 38.01 58.32A4.80 4.80 0 0 1 25.99 58.32A4.80 4.80 0 0 1 15.17 53.11A4.80 4.80 0 0 1 7.67 43.71A4.80 4.80 0 0 1 5.00 32.00A4.80 4.80 0 0 1 7.67 20.29A4.80 4.80 0 0 1 15.17 10.89A4.80 4.80 0 0 1 25.99 5.68A4.80 4.80 0 0 1 38.01 5.68A4.80 4.80 0 0 1 48.83 10.89A4.80 4.80 0 0 1 56.33 20.29A4.80 4.80 0 0 1 59.00 32.00Z"
            fill="#1fb36b"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path className="tick" d="M21.5 32.5l7 7 14-14.5" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <div className="prs-scan" aria-hidden="true">
        <i />
        <b />
      </div>
      <div className="prs-badge" aria-hidden="true">
        <span className="lbl">{t.label}</span>
        <span className="pill">
          <span className="num" ref={numRef}>
            0% {t.built}
          </span>
          <span className="sub" ref={subRef}>
            {PROJECTS[0].days} {t.days}
          </span>
        </span>
      </div>
      <span className="prs-hint">{t.hint}</span>
    </section>
  );
};
