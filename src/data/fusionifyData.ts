export type Lang = 'id' | 'en';

export type ChipTone = 'go' | 'beta' | 'wip' | 'plan' | 'eos';

export type MascotMood =
  | 'happy'
  | 'wink'
  | 'shy'
  | 'angry'
  | 'tired'
  | 'confused'
  | 'cry'
  | 'glasses'
  | 'smile';

export interface BrandNodeData {
  id: string;
  name: string;
  title: string;
  cat: Record<Lang, string>;
  summary: Record<Lang, string>;
  tone: ChipTone;
  status: Record<Lang, string>;
  url: string;
  href: string;
  mood: MascotMood;
  angleDeg: number;
}

export interface OrbitNodeItem {
  id: string;
  name: string;
  title: Record<Lang, string>;
  cat: Record<Lang, string>;
  summary: Record<Lang, string>;
  points: Record<Lang, string[]>;
  ctaLabel: Record<Lang, string>;
  href: string;
  angleDeg: number;
}

export type WorkCategory = 'ai' | 'web' | 'brand';

export interface ProjectCaseStudy {
  slug: string;
  num?: string;
  title: string;
  tagline?: Record<Lang, string>;
  cat: Record<Lang, string>;
  categoryKey?: WorkCategory;
  categoryLabel?: Record<Lang, string>;
  tone: ChipTone;
  status: Record<Lang, string>;
  year: string;
  role: Record<Lang, string>;
  stack: string[];
  url?: string;
  image?: string;
  ctaLabel?: Record<Lang, string>;
  isIllustration?: boolean;
  summary: Record<Lang, string>;
  story: Record<Lang, { heading: string; body: string }[]>;
  metrics: { value: string; label: Record<Lang, string> }[];
}

export interface TimelineMoment {
  d: number;
  dateStr: Record<Lang, string>;
  title: Record<Lang, string>;
  fact: Record<Lang, string>;
}

export interface TimelineChapter {
  yr: string;
  title: Record<Lang, string>;
  org: Record<Lang, string>;
  body: Record<Lang, string>;
  tags: Record<Lang, string[]>;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  hairColor: string;
  shirtColor: string;
  glasses?: boolean;
  hijab?: boolean;
  smileStyle: 'bright' | 'calm' | 'warm' | 'confident';
}

export interface PartnerItem {
  name: string;
  note: Record<Lang, string>;
  url?: string;
  /** 16:10 website screenshot for the project reel */
  image?: string;
}

export interface FaqItem {
  q: Record<Lang, string>;
  a: Record<Lang, string>;
}

export interface ProcessStep {
  num: string;
  key: string;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  desc: Record<Lang, string>;
}

export interface ServiceDeliverableItem {
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
}

export interface ServiceDetailSpec {
  badge: Record<Lang, string>;
  seoTitle: Record<Lang, string>;
  seoDescription: Record<Lang, string>;
  facts: {
    category: Record<Lang, string>;
    audience: Record<Lang, string>;
    focus: Record<Lang, string>;
    support: Record<Lang, string>;
  };
  section1: {
    title: Record<Lang, string>;
    callout: Record<Lang, string>;
    paragraphs: Record<Lang, string[]>;
  };
  section2: {
    title: Record<Lang, string>;
    intro: Record<Lang, string>;
    items: ServiceDeliverableItem[];
  };
  section3: {
    title: Record<Lang, string>;
    body: Record<Lang, string>;
    tagsLabel: Record<Lang, string>;
    tags: Record<Lang, string[]>;
  };
  ctaPrimary: Record<Lang, string>;
  ctaSecondary?: {
    label: Record<Lang, string>;
    href: string;
  };
  waMessage: Record<Lang, string>;
  relatedSlugs: [string, string];
}

export interface ServiceCatalogItem {
  id: string;
  image: string;
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
  detail: ServiceDetailSpec;
}

export interface KabarPost {
  slug: string;
  date: Record<Lang, string>;
  tag: Record<Lang, string>;
  title: Record<Lang, string>;
  excerpt: Record<Lang, string>;
  body: Record<Lang, string[]>;
}

export const WEBSITE_SERVICES: ServiceCatalogItem[] = [
  {
    id: 'website-profil-perusahaan',
    image: '/assets/images/services/website-company-profile.svg',
    title: {
      id: 'Website Profil Perusahaan',
      en: 'Company Profile Website',
    },
    desc: {
      id: 'Perkenalkan bisnis, layanan, keunggulan, dan informasi perusahaan melalui website profesional yang membangun kepercayaan pelanggan.',
      en: 'Showcase your company profile, core services, strengths, and key business details through a professional website that builds client trust.',
    },
    detail: {
      badge: {
        id: 'CORPORATE WEBSITE · BUSINESS IDENTITY',
        en: 'CORPORATE WEBSITE · BUSINESS IDENTITY',
      },
      seoTitle: {
        id: 'Website Profil Perusahaan · DigitalWork Studio (Digital Works)',
        en: 'Company Profile Website · DigitalWork Studio (Digital Works)',
      },
      seoDescription: {
        id: 'Jasa pembuatan Website Profil Perusahaan profesional untuk memperkuat kredibilitas, menampilkan layanan, portofolio, dan kontak resmi bisnis Anda.',
        en: 'Professional company profile website development designed to establish corporate credibility, showcase capabilities, and convert prospective partners.',
      },
      facts: {
        category: { id: 'Website Korporasi', en: 'Corporate Website' },
        audience: { id: 'Perusahaan, B2B, Agensi & Konsultan', en: 'Corporates, B2B, Agencies & Consulting' },
        focus: { id: 'Kredibilitas & Struktur Resmi', en: 'Credibility & Clear Architecture' },
        support: { id: 'Responsif Desktop & Mobile', en: 'Desktop & Mobile Responsive' },
      },
      section1: {
        title: {
          id: 'Mengapa Perusahaan Membutuhkan Website Profil Resmi?',
          en: 'Why Businesses Need a Dedicated Company Profile Website',
        },
        callout: {
          id: 'Kesan pertama menentukan seberapa cepat calon klien atau mitra mempercayai kapabilitas perusahaan Anda.',
          en: 'First impressions determine how quickly prospective clients and partners trust your organization.',
        },
        paragraphs: {
          id: [
            'Saat mitra bisnis, klien korporat, atau instansi melakukan evaluasi sebelum bekerja sama, website profil perusahaan menjadi rujukan utama untuk menilai keseriusan dan profesionalitas usaha Anda.',
            'Dibandingkan hanya mengandalkan dokumen PDF atau profil media sosial yang tersebar, website resmi menyajikan identitas brand, rekam jejak, struktur layanan, portofolio, serta jalur kontak dalam satu rumah digital yang terstruktur rapi.',
          ],
          en: [
            'Before signing an agreement, prospective B2B clients and institutional partners check your official website to assess legitimacy and capability.',
            'Instead of scattering decks and static PDFs, a dedicated corporate site unifies brand identity, service structure, client proof, and inquiry channels in one authoritative destination.',
          ],
        },
      },
      section2: {
        title: {
          id: 'Struktur & Elemen yang Kami Bangun',
          en: 'Architecture & Elements We Build',
        },
        intro: {
          id: 'Setiap halaman dirancang untuk memudahkan pengunjung memahami nilai inti perusahaan dan mengambil langkah kontak.',
          en: 'Every section is structured so decision-makers understand your capabilities within seconds and initiate contact effortlessly.',
        },
        items: [
          {
            title: { id: 'Arsitektur Beranda Berorientasi Kepercayaan', en: 'Trust-First Homepage Architecture' },
            desc: {
              id: 'Headline yang tegas, proposisi nilai korporat, dan navigasi ringkas agar pengunjung langsung menangkap posisi perusahaan Anda.',
              en: 'Clear headline framing, corporate positioning, and intuitive navigation that communicate value immediately.',
            },
          },
          {
            title: { id: 'Halaman Profil, Visi & Struktur Perusahaan', en: 'About Company & Corporate Governance' },
            desc: {
              id: 'Penyajian sejarah singkat, nilai kerja, keunggulan kompetitif, hingga legalitas atau standar operasional perusahaan.',
              en: 'Clean presentation of company history, operational strengths, standards, and organizational profile.',
            },
          },
          {
            title: { id: 'Etalase Layanan & Solusi Terstruktur', en: 'Structured Services & Capabilities Showcase' },
            desc: {
              id: 'Penjelasan layanan utama dan lingkup pengerjaan yang mudah dipindai oleh calon klien maupun tim pengadaan.',
              en: 'Scannable breakdowns of service lines and delivery scopes tailored for procurement and executive buyers.',
            },
          },
          {
            title: { id: 'Portofolio Proyek & Bukti Kredibilitas Klien', en: 'Portfolio & Client Proof Highlights' },
            desc: {
              id: 'Menampilkan studi kasus, proyek terpilih, sertifikasi, dan mitra yang pernah bekerja sama secara meyakinkan.',
              en: 'Curated project case studies, credentials, and partner proof reinforcing delivery track record.',
            },
          },
          {
            title: { id: 'Jalur Kontak Resmi & Responsif di Semua Layar', en: 'Official Inquiry Flow & Responsive Layout' },
            desc: {
              id: 'Formulir permintaan penawaran, tombol WhatsApp bisnis, dan tampilan yang tetap nyaman diakses dari desktop maupun ponsel.',
              en: 'Direct consultation routing, WhatsApp/email inquiries, and crisp layout fidelity across desktop and mobile.',
            },
          },
        ],
      },
      section3: {
        title: {
          id: 'Dirancang untuk Pertumbuhan & Standar Profesional',
          en: 'Ideal Organizations & Sectors',
        },
        body: {
          id: 'Website Profil Perusahaan memberikan fondasi komunikasi resmi yang konsisten bagi bisnis yang ingin tampil setara dengan standar industri nasional maupun global.',
          en: 'Designed for established organizations and growing companies seeking a credible, structured, and easy-to-navigate corporate presence.',
        },
        tagsLabel: { id: 'Cocok untuk sektor', en: 'Ideal for' },
        tags: {
          id: ['Perusahaan Korporat', 'Agensi & Studio', 'Firma Konsultan', 'Kontraktor & Teknik', 'Organisasi B2B', 'Brand yang Sedang Berkembang'],
          en: ['Corporate Enterprises', 'Agencies & Studios', 'Consulting Firms', 'Contractors & Engineering', 'B2B Organizations', 'Growing Brands'],
        },
      },
      ctaPrimary: {
        id: 'Konsultasi Website Profil Perusahaan',
        en: 'Consult Company Profile Website',
      },
      waMessage: {
        id: 'Halo DigitalWork Studio, saya ingin berkonsultasi mengenai pembuatan Website Profil Perusahaan untuk bisnis kami.',
        en: 'Hello DigitalWork Studio, I would like to consult on building a Company Profile Website for our organization.',
      },
      relatedSlugs: ['website-bisnis', 'website-revamp-maintenance'],
    },
  },
  {
    id: 'website-bisnis',
    image: '/assets/images/services/website-business.svg',
    title: {
      id: 'Website Bisnis',
      en: 'Business Website',
    },
    desc: {
      id: 'Bangun kehadiran digital bisnis Anda dengan website informatif untuk memperkenalkan usaha, layanan, produk, dan informasi kontak.',
      en: 'Establish a strong digital presence with an informative website presenting your business, services, products, and contact channels.',
    },
    detail: {
      badge: {
        id: 'BUSINESS PRESENCE · DIGITAL FRONTDOOR',
        en: 'BUSINESS PRESENCE · DIGITAL FRONTDOOR',
      },
      seoTitle: {
        id: 'Website Bisnis · DigitalWork Studio (Digital Works)',
        en: 'Business Website · DigitalWork Studio (Digital Works)',
      },
      seoDescription: {
        id: 'Bangun Website Bisnis informatif yang memudahkan pelanggan menemukan usaha, memahami layanan, melihat jam operasional, dan menghubungi tim Anda.',
        en: 'Launch an informative Business Website that helps customers discover your services, operating hours, location, and reach your team fast.',
      },
      facts: {
        category: { id: 'Kehadiran Digital Usaha', en: 'Business Digital Presence' },
        audience: { id: 'UMKM, Bisnis Jasa, Vendor & Lokal', en: 'SMBs, Service Businesses & Vendors' },
        focus: { id: 'Kejelasan Layanan & Akses Kontak', en: 'Service Clarity & Direct Contact' },
        support: { id: 'Integrasi WhatsApp & Lokasi', en: 'WhatsApp & Location Ready' },
      },
      section1: {
        title: {
          id: 'Tantangan Bisnis di Era Pencarian Digital',
          en: 'The Business Challenge When Customers Search Online',
        },
        callout: {
          id: 'Pelanggan hampir selalu mencari nama usaha Anda secara online sebelum menghubungi tim sales atau datang langsung.',
          en: 'Customers almost always search your business online before reaching out or visiting your location.',
        },
        paragraphs: {
          id: [
            'Mengandalkan media sosial saja sering kali membuat informasi penting tenggelam di antara unggahan lama—mulai dari daftar layanan lengkap, harga awal, jam operasional, hingga alamat resmi usaha.',
            'Website Bisnis bekerja sebagai pintu depan digital yang selalu siap 24 jam menjawab pertanyaan dasar calon pelanggan dengan struktur jelas dan lebih mudah ditemukan di mesin pencari.',
          ],
          en: [
            'Relying solely on social feeds often buries critical customer answers—such as your full service menu, operating schedule, address, and direct booking channel.',
            'A dedicated Business Website acts as a 24/7 digital front door with clear organization and stronger search visibility.',
          ],
        },
      },
      section2: {
        title: {
          id: 'Komponen Utama Website Bisnis',
          en: 'Key Deliverables Included',
        },
        intro: {
          id: 'Disusun ringkas dan praktis agar calon pelanggan langsung memahami apa yang Anda tawarkan dan cara memesannya.',
          en: 'Structured cleanly so prospective customers understand your offerings and reach your team with zero friction.',
        },
        items: [
          {
            title: { id: 'Ringkasan Usaha & Proposisi Nilai yang Jelas', en: 'Clear Business Overview & Positioning' },
            desc: {
              id: 'Penjelasan langsung mengenai bidang usaha, keunggulan utama, serta siapa yang paling terbantu dengan layanan Anda.',
              en: 'Direct explanation of what your business does, key advantages, and who you serve best.',
            },
          },
          {
            title: { id: 'Katalog Layanan atau Produk Terorganisir', en: 'Organized Service & Product Catalog' },
            desc: {
              id: 'Daftar paket, spesifikasi, atau lini produk yang disajikan rapi agar pelanggan tidak perlu bertanya berulang kali.',
              en: 'Structured service cards and product highlights that answer buyer questions upfront.',
            },
          },
          {
            title: { id: 'Lokasi Usaha, Peta & Jam Operasional', en: 'Business Location & Operating Hours' },
            desc: {
              id: 'Informasi alamat lengkap, tautan peta, dan jadwal layanan yang mudah dibaca kapan pun pelanggan membutuhkan.',
              en: 'Verified address, map reference, and daily operating schedule prominently accessible.',
            },
          },
          {
            title: { id: 'Integrasi WhatsApp & Permintaan Penawaran', en: 'WhatsApp & Inquiry Integration' },
            desc: {
              id: 'Tombol ajakan bertindak yang langsung mengarahkan calon pembeli ke WhatsApp atau formulir kontak resmi usaha Anda.',
              en: 'Frictionless inquiry buttons routing interested visitors directly to your sales WhatsApp or contact form.',
            },
          },
          {
            title: { id: 'Tata Letak Siap Mobile & Ringan Diakses', en: 'Mobile-Ready & Fast-Loading Layout' },
            desc: {
              id: 'Dioptimalkan untuk pengguna ponsel yang mayoritas mengakses informasi bisnis saat sedang mencari solusi cepat.',
              en: 'Tailored for mobile visitors looking up local services and business info on the go.',
            },
          },
        ],
      },
      section3: {
        title: {
          id: 'Dampak Nyata bagi Operasional Usaha',
          en: 'Tangible Business Impact',
        },
        body: {
          id: 'Pelanggan menemukan informasi usaha dengan lebih mudah, kepercayaan terhadap brand meningkat sejak kunjungan pertama, dan komunikasi penawaran bersama tim Anda menjadi jauh lebih efisien.',
          en: 'Customers find your offerings effortlessly, trust your brand from the first click, and initiate clearer conversations with your sales team.',
        },
        tagsLabel: { id: 'Manfaat utama', en: 'Core outcomes' },
        tags: {
          id: ['Mudah Ditemukan Online', 'Kepercayaan Pelanggan Lebih Kuat', 'Komunikasi Layanan Lebih Jelas', 'Siap Terhubung ke WhatsApp'],
          en: ['Easier Customer Discovery', 'Stronger First-Impression Trust', 'Clearer Service Communication', 'Direct Inquiry Routing'],
        },
      },
      ctaPrimary: {
        id: 'Bangun Website Bisnis Anda',
        en: 'Build Your Business Website',
      },
      waMessage: {
        id: 'Halo DigitalWork Studio, saya ingin berdiskusi tentang pembuatan Website Bisnis untuk usaha kami.',
        en: 'Hello DigitalWork Studio, I would like to discuss building a Business Website for my business.',
      },
      relatedSlugs: ['website-profil-perusahaan', 'landing-page'],
    },
  },
  {
    id: 'landing-page',
    image: '/assets/images/services/landing-page.svg',
    title: {
      id: 'Landing Page',
      en: 'Landing Page',
    },
    desc: {
      id: 'Halaman khusus untuk mempromosikan produk, layanan, atau kampanye pemasaran dengan fokus pada peningkatan konversi.',
      en: 'A dedicated campaign or product page engineered to highlight key value propositions and maximize visitor conversion.',
    },
    detail: {
      badge: {
        id: 'CAMPAIGN PAGE · CONVERSION FOCUSED',
        en: 'CAMPAIGN PAGE · CONVERSION FOCUSED',
      },
      seoTitle: {
        id: 'Landing Page · DigitalWork Studio (Digital Works)',
        en: 'Landing Page · DigitalWork Studio (Digital Works)',
      },
      seoDescription: {
        id: 'Desain dan bangun Landing Page terarah untuk peluncuran produk, iklan berbayar, dan kampanye pemasaran dengan fokus konversi.',
        en: 'High-converting Landing Page design and engineering for product launches, ad campaigns, event signups, and lead capture.',
      },
      facts: {
        category: { id: 'Halaman Kampanye', en: 'Campaign Landing Page' },
        audience: { id: 'Tim Marketing, Peluncuran Produk & Event', en: 'Marketing Teams, Launches & Events' },
        focus: { id: 'Konversi & Satu Tujuan Utama', en: 'Conversion & Single Goal Focus' },
        support: { id: 'Siap Traffic Iklan & Analitik', en: 'Ad-Traffic & Analytics Ready' },
      },
      section1: {
        title: {
          id: 'Mengapa Landing Page Khusus Lebih Efektif Mengonversi?',
          en: 'Why Dedicated Landing Pages Convert Better',
        },
        callout: {
          id: 'Satu halaman, satu pesan yang tajam, dan satu tujuan tindakan tanpa gangguan menu navigasi yang memecah perhatian.',
          en: 'One focused page, one sharp value promise, and one clear call to action without distracting navigation menus.',
        },
        paragraphs: {
          id: [
            'Ketika menjalankan kampanye promosi atau iklan berbayar, mengarahkan pengunjung ke beranda website umum sering membuat calon pembeli tersesat melihat terlalu banyak tautan.',
            'Landing Page dirancang dengan alur baca terarah dari atas ke bawah—menangkap perhatian di detik pertama, menjawab keraguan utama, lalu mendorong pengunjung mengambil tindakan nyata.',
          ],
          en: [
            'Sending paid ad clicks to a crowded general homepage scatters visitor attention across unrelated links and lowers campaign ROI.',
            'A purpose-built landing page guides prospects linearly from an unmistakable opening hook through proof points right to the conversion action.',
          ],
        },
      },
      section2: {
        title: {
          id: 'Arsitektur Halaman Berbasis Konversi',
          en: 'Conversion Architecture We Engineer',
        },
        intro: {
          id: 'Setiap blok visual dan copy disusun strategis agar selaras dengan sudut pandang calon pembeli Anda.',
          en: 'Every visual block and headline section is sequenced deliberately around buyer psychology.',
        },
        items: [
          {
            title: { id: 'Hero Hook yang Tajam & Relevan dengan Iklan', en: 'Sharp Hero Hook Matched to Ad Intent' },
            desc: {
              id: 'Headline kuat dan subheadline konkret yang langsung menyambung dengan janji promosi atau kampanye Anda.',
              en: 'Immediate message match between your ad campaign and above-the-fold headline.',
            },
          },
          {
            title: { id: 'Blok Proposisi Nilai & Sorotan Produk Visual', en: 'Value Proposition & Product Spotlight' },
            desc: {
              id: 'Menjelaskan manfaat utama produk secara ringkas, didampingi tampilan antarmuka atau visual produk yang meyakinkan.',
              en: 'Concrete benefit blocks paired with crisp product previews that clarify how your offer solves a problem.',
            },
          },
          {
            title: { id: 'Social Proof, Testimoni & Bukti Kepercayaan', en: 'Social Proof & Credibility Signals' },
            desc: {
              id: 'Menampilkan respons pengguna, mitra, atau angka pendukung di dekat titik pengambilan keputusan.',
              en: 'Relevant customer quotes, partner logos, and grounded metrics placed right before key decision points.',
            },
          },
          {
            title: { id: 'Penanganan Keberatan & FAQ Ringkas', en: 'Clear Objection Handling' },
            desc: {
              id: 'Menjawab pertanyaan umum seputar harga, cara kerja, atau garansi sebelum pengunjung ragu menutup halaman.',
              en: 'Concise answers to common pricing, timeline, and fit questions that remove hesitation.',
            },
          },
          {
            title: { id: 'Penempatan CTA Strategis & Respons Cepat', en: 'Strategic CTA Placement & Fast Load' },
            desc: {
              id: 'Tombol pendaftaran, pemesanan, atau konsultasi WhatsApp ditempatkan di alur alami dengan kecepatan muat optimal.',
              en: 'Consistent primary actions routed to lead forms, checkout, or WhatsApp with instant mobile load times.',
            },
          },
        ],
      },
      section3: {
        title: {
          id: 'Skenario Penggunaan Terbaik',
          en: 'Best Use Cases',
        },
        body: {
          id: 'Cocok digunakan kapan pun Anda membutuhkan halaman berkecepatan tinggi yang fokus mengukur hasil dari kampanye spesifik.',
          en: 'Ideal whenever a focused campaign needs measurable signups, demo requests, or direct product conversions.',
        },
        tagsLabel: { id: 'Skenario populer', en: 'Best suited for' },
        tags: {
          id: ['Peluncuran Produk Baru', 'Kampanye Meta & Google Ads', 'Registrasi Event & Webinar', 'Lead Magnet & Konsultasi', 'Penawaran Promo Terbatas'],
          en: ['Product Launches', 'Meta & Google Ads Campaigns', 'Event Registrations', 'Lead Magnets & Demos', 'Promotional Offers'],
        },
      },
      ctaPrimary: {
        id: 'Buat Landing Page Konversi Tinggi',
        en: 'Create a High-Converting Landing Page',
      },
      waMessage: {
        id: 'Halo DigitalWork Studio, saya ingin membuat Landing Page untuk kampanye/produk kami.',
        en: 'Hello DigitalWork Studio, I want to build a dedicated Landing Page for our upcoming campaign/product.',
      },
      relatedSlugs: ['website-bisnis', 'online-store-ecommerce'],
    },
  },
  {
    id: 'online-store-ecommerce',
    image: '/assets/images/services/ecommerce-store.svg',
    title: {
      id: 'Online Store & E-Commerce',
      en: 'Online Store & E-Commerce',
    },
    desc: {
      id: 'Bangun toko online milik sendiri untuk menjual produk secara langsung, mengelola pesanan, dan menjangkau pelanggan tanpa sepenuhnya bergantung pada marketplace pihak ketiga.',
      en: 'Launch your own online storefront to sell directly, manage orders smoothly, and reach customers independently without relying solely on third-party marketplaces.',
    },
    detail: {
      badge: {
        id: 'DIGITAL COMMERCE · DIRECT STOREFRONT',
        en: 'DIGITAL COMMERCE · DIRECT STOREFRONT',
      },
      seoTitle: {
        id: 'Online Store & E-Commerce · DigitalWork Studio (Digital Works)',
        en: 'Online Store & E-Commerce · DigitalWork Studio (Digital Works)',
      },
      seoDescription: {
        id: 'Bangun website Online Store & E-Commerce milik sendiri untuk menjual produk langsung, mengelola katalog dan pesanan, serta memperkuat kepemilikan brand.',
        en: 'Build your own Online Store & E-Commerce storefront to sell direct-to-consumer, manage product catalogs, and own the customer experience.',
      },
      facts: {
        category: { id: 'Toko Online & Commerce', en: 'Online Store & E-Commerce' },
        audience: { id: 'Brand Retail, D2C & Produk Digital', en: 'Retail Brands, D2C & Digital Goods' },
        focus: { id: 'Kepemilikan Brand & Alur Belanja', en: 'Brand Ownership & Buying Flow' },
        support: { id: 'Cakupan Fitur Sesuai Ruang Lingkup', en: 'Scoped Integrations & Support' },
      },
      section1: {
        title: {
          id: 'Mengapa Brand Membangun Toko Online Milik Sendiri?',
          en: 'Why Brands Build Their Own Online Storefront',
        },
        callout: {
          id: 'Di marketplace pihak ketiga, pelanggan sering lebih mengingat platformnya daripada nama brand Anda sendiri.',
          en: 'On third-party marketplaces, buyers often remember the platform more than your brand identity.',
        },
        paragraphs: {
          id: [
            'Menjual langsung melalui website e-commerce sendiri memberi brand kendali penuh atas tampilan etalase, cara penyajian produk, mekanisme promo, hingga pengalaman pelanggan dari kunjungan pertama sampai pesanan diterima.',
            'Anda tetap dapat memanfaatkan marketplace sebagai salah satu kanal distribusi, sekaligus memiliki rumah dagang mandiri untuk membangun hubungan langsung dengan pelanggan dan mengurangi ketergantungan pada satu platform pihak ketiga saja.',
          ],
          en: [
            'Running your own storefront gives your brand complete control over presentation, merchandising, promotional rules, and direct customer communication from discovery to order delivery.',
            'You can keep marketplaces as a discovery channel while building a sovereign direct-to-consumer home that strengthens repeat engagement.',
          ],
        },
      },
      section2: {
        title: {
          id: 'Kapabilitas Inti yang Dapat Dikembangkan',
          en: 'Core Capabilities We Can Develop',
        },
        intro: {
          id: 'Seluruh fitur toko dan integrasi pembayaran maupun pengiriman disesuaikan secara transparan berdasarkan ruang lingkup proyek serta kesepakatan kerja sama.',
          en: 'All storefront modules as well as shipping or payment gateway integrations are tailored cleanly according to agreed project scope and requirements.',
        },
        items: [
          {
            title: { id: 'Katalog Produk, Kategori & Variasi', en: 'Product Catalog, Categories & Variants' },
            desc: {
              id: 'Pengelolaan daftar produk terstruktur lengkap dengan foto, harga, varian ukuran atau warna, deskripsi, dan pencarian cepat.',
              en: 'Organized product browsing with category filters, variant selection, pricing, and clear product details.',
            },
          },
          {
            title: { id: 'Keranjang Belanja & Alur Checkout Rapi', en: 'Shopping Cart & Clean Checkout Flow' },
            desc: {
              id: 'Proses memilih barang, menerapkan voucher promo, meninjau ringkasan pesanan, hingga konfirmasi transaksi yang mudah dipahami.',
              en: 'Intuitive cart drawer, order summary review, promo code application, and straightforward checkout steps.',
            },
          },
          {
            title: { id: 'Dashboard Pengelolaan Pesanan & Stok', en: 'Order & Inventory Management Panel' },
            desc: {
              id: 'Panel admin untuk memantau pesanan masuk, memperbarui status pengiriman, serta mengatur ketersediaan produk.',
              en: 'Admin dashboard for tracking incoming orders, updating fulfillment stages, and managing stock counts.',
            },
          },
          {
            title: { id: 'Opsi Integrasi Pengiriman & Pembayaran', en: 'Flexible Shipping & Payment Integrations' },
            desc: {
              id: 'Dapat disesuaikan dengan kebutuhan operasional—mulai dari konfirmasi manual hingga integrasi payment gateway atau kurir sesuai ruang lingkup proyek dan kesepakatan.',
              en: 'Configurable to your operations—from direct confirmation to payment gateway or courier APIs depending on project scope and agreement.',
            },
          },
          {
            title: { id: 'Pengalaman Belanja Nyaman di Ponsel', en: 'Mobile-First Shopping Experience' },
            desc: {
              id: 'Desain responsif dengan navigasi ibu jari yang nyaman agar pelanggan dapat berbelanja lancar dari smartphone.',
              en: 'Thumb-friendly mobile storefront layouts engineered for fast browsing and smooth checkout on phones.',
            },
          },
        ],
      },
      section3: {
        title: {
          id: 'Fondasi Retail Digital yang Siap Tumbuh',
          en: 'Outcomes & Retail Foundation',
        },
        body: {
          id: 'Toko online milik sendiri memperkuat posisi brand Anda, menghadirkan proses belanja langsung yang lebih personal, serta menjadi fondasi bisnis retail digital yang dapat berkembang mengikuti skala penjualan.',
          en: 'Your own storefront strengthens brand equity, delivers a cohesive direct shopping experience, and creates a scalable foundation as catalog and order volume expand.',
        },
        tagsLabel: { id: 'Hasil yang dicapai', en: 'Storefront outcomes' },
        tags: {
          id: ['Kepemilikan Brand Lebih Kuat', 'Pengalaman Belanja Langsung Rapi', 'Fleksibel Sesuai Ruang Lingkup', 'Fondasi Retail Skalabel'],
          en: ['Stronger Brand Ownership', 'Seamless Direct Buying Flow', 'Scope-Matched Integrations', 'Scalable Retail Foundation'],
        },
      },
      ctaPrimary: {
        id: 'Konsultasikan Toko Online Anda',
        en: 'Consult Your Online Store',
      },
      ctaSecondary: {
        label: {
          id: 'Bandingkan dengan Custom Marketplace',
          en: 'Compare with Custom Marketplace',
        },
        href: '/custom-website-marketplace/',
      },
      waMessage: {
        id: 'Halo DigitalWork Studio, saya ingin berkonsultasi mengenai pembuatan Online Store & E-Commerce untuk brand kami.',
        en: 'Hello DigitalWork Studio, I would like to consult on building an Online Store & E-Commerce platform for our brand.',
      },
      relatedSlugs: ['custom-website-marketplace', 'landing-page'],
    },
  },
  {
    id: 'custom-website-marketplace',
    image: '/assets/images/services/custom-marketplace.svg',
    title: {
      id: 'Custom Website & Marketplace',
      en: 'Custom Website & Marketplace',
    },
    desc: {
      id: 'Kembangkan platform digital sesuai kebutuhan bisnis, mulai dari sistem multi-vendor, marketplace, dashboard, hingga fitur khusus.',
      en: 'Build tailored digital platforms shaped around your operations—from multi-vendor marketplaces and custom dashboards to specialized workflows.',
    },
    detail: {
      badge: {
        id: 'CUSTOM PLATFORM · TAILORED ARCHITECTURE',
        en: 'CUSTOM PLATFORM · TAILORED ARCHITECTURE',
      },
      seoTitle: {
        id: 'Custom Website & Marketplace · DigitalWork Studio (Digital Works)',
        en: 'Custom Website & Marketplace · DigitalWork Studio (Digital Works)',
      },
      seoDescription: {
        id: 'Pengembangan Custom Website, Dashboard Operasional, dan Sistem Marketplace Multi-Vendor yang dibangun khusus mengikuti alur bisnis Anda.',
        en: 'Tailored web platform engineering, role-based dashboards, and multi-vendor marketplace systems built around unique business workflows.',
      },
      facts: {
        category: { id: 'Platform & Sistem Khusus', en: 'Custom Web & Marketplace' },
        audience: { id: 'Startup, Ekosistem Multi-Vendor & Enterprise', en: 'Startups, Multi-Vendor Platforms & Ops Teams' },
        focus: { id: 'Arsitektur Bisnis & Multi-Role', en: 'Custom Logic & Multi-Role Architecture' },
        support: { id: 'Struktur Modular Siap Tumbuh', en: 'Modular Growth Readiness' },
      },
      section1: {
        title: {
          id: 'Ketika Template Standar Tidak Lagi Mencukupi',
          en: 'When Standard Templates Are No Longer Enough',
        },
        callout: {
          id: 'Model bisnis yang unik membutuhkan arsitektur sistem yang mengikuti cara kerja tim Anda—bukan sebaliknya.',
          en: 'Unique business operations deserve software built around their actual rules—not rigid off-the-shelf templates.',
        },
        paragraphs: {
          id: [
            'Banyak perusahaan dan startup berkembang sampai di titik di mana plugin siap pakai atau template standar justru membatasi alur transaksi, pembagian peran pengguna, serta pelaporan operasional.',
            'Melalui pengembangan custom, kami merancang logika bisnis khusus, hak akses multi-role, mekanisme komisi atau transaksi marketplace, hingga dashboard internal yang benar-benar sesuai kebutuhan operasional Anda.',
          ],
          en: [
            'Growing platforms eventually outgrow generic templates—especially when dealing with multi-party permissions, tailored transaction splits, or custom operational workflows.',
            'We architect custom web applications and multi-vendor platforms from the data model up so every role, filter, and integration aligns with your exact workflow.',
          ],
        },
      },
      section2: {
        title: {
          id: 'Sistem & Fitur yang Dapat Dibangun Khusus',
          en: 'What Can Be Custom Built',
        },
        intro: {
          id: 'Dirancang secara modular agar setiap komponen platform bekerja selaras antar peran pengguna.',
          en: 'Modular platform engineering ensuring buyer interfaces, vendor portals, and admin controls stay synchronized.',
        },
        items: [
          {
            title: { id: 'Sistem Marketplace Multi-Vendor', en: 'Multi-Vendor Marketplace Engine' },
            desc: {
              id: 'Mendukung pendaftaran mitra seller, etalase masing-masing vendor, pembagian pesanan lintas toko, hingga rekap komisi platform.',
              en: 'Vendor onboarding, individual seller storefronts, split-order routing, and platform commission tracking.',
            },
          },
          {
            title: { id: 'Dashboard Berbasis Peran (Admin, Vendor & Pembeli)', en: 'Role-Based Dashboards (Admin, Vendor, Buyer)' },
            desc: {
              id: 'Antarmuka kerja khusus bagi setiap jenis pengguna dengan hak akses terpisah dan ringkasan data yang relevan.',
              en: 'Dedicated workspaces for platform operators, sellers, and customers with strict permission boundaries.',
            },
          },
          {
            title: { id: 'Pencarian, Filter & Aturan Bisnis Spesifik', en: 'Custom Search, Filtering & Business Rules' },
            desc: {
              id: 'Mekanisme pencarian atribut kompleks, kalkulasi harga dinamis, atau aturan pemesanan khusus sesuai industri Anda.',
              en: 'Attribute-driven discovery, custom pricing calculations, and domain-specific booking or ordering logic.',
            },
          },
          {
            title: { id: 'Otomasi Alur Kerja & Integrasi API', en: 'Workflow Automation & System Integrations' },
            desc: {
              id: 'Menghubungkan platform dengan layanan eksternal, notifikasi bot, webhook, atau sistem internal sesuai kebutuhan proyek.',
              en: 'API connections, automated notifications, webhook pipelines, and internal service integrations matched to project scope.',
            },
          },
        ],
      },
      section3: {
        title: {
          id: 'Pendekatan Engineering yang Terstruktur',
          en: 'Our Engineering Approach',
        },
        body: {
          id: 'Setiap proyek custom dimulai dari fase pemetaan alur kerja dan arsitektur data, dilanjutkan pembangunan frontend & backend yang rapi serta struktur modular agar platform mudah dikembangkan pada fase berikutnya.',
          en: 'We begin with workflow discovery and schema planning, followed by clean frontend and backend implementation built modularly for future expansion.',
        },
        tagsLabel: { id: 'Tahapan & prinsip arsitektur', en: 'Architecture pillars' },
        tags: {
          id: ['Discovery & Pemetaan Alur', 'Arsitektur Frontend & Backend Skalabel', 'Kontrol Akses Multi-Role', 'Kesiapan Pertumbuhan Modular'],
          en: ['Discovery & Architecture Planning', 'Scalable Frontend & Backend', 'Multi-Role Access Control', 'Modular Growth Readiness'],
        },
      },
      ctaPrimary: {
        id: 'Diskusikan Sistem Custom Anda',
        en: 'Discuss Your Custom System',
      },
      waMessage: {
        id: 'Halo DigitalWork Studio, saya ingin mendiskusikan pembuatan Custom Website / Sistem Marketplace untuk kebutuhan bisnis kami.',
        en: 'Hello DigitalWork Studio, I would like to discuss building a Custom Website or Marketplace system.',
      },
      relatedSlugs: ['online-store-ecommerce', 'website-revamp-maintenance'],
    },
  },
  {
    id: 'website-revamp-maintenance',
    image: '/assets/images/services/website-revamp.svg',
    title: {
      id: 'Website Revamp & Maintenance',
      en: 'Website Revamp & Maintenance',
    },
    desc: {
      id: 'Perbarui tampilan, tingkatkan performa, perbaiki struktur, dan optimalkan website yang sudah dimiliki agar tetap modern dan berfungsi optimal.',
      en: 'Refresh the visual design, boost loading speed, clean up site structure, and maintain your existing website so it stays modern and reliable.',
    },
    detail: {
      badge: {
        id: 'OPTIMIZATION · REDESIGN & SUPPORT',
        en: 'OPTIMIZATION · REDESIGN & SUPPORT',
      },
      seoTitle: {
        id: 'Website Revamp & Maintenance · DigitalWork Studio (Digital Works)',
        en: 'Website Revamp & Maintenance · DigitalWork Studio (Digital Works)',
      },
      seoDescription: {
        id: 'Layanan Website Revamp & Maintenance untuk memodernisasi tampilan UI/UX, mempercepat performa muat, merapikan struktur, dan menjaga website tetap optimal.',
        en: 'Modernize outdated websites, fix mobile responsiveness, boost performance scores, and maintain long-term technical reliability.',
      },
      facts: {
        category: { id: 'Pembaruan & Pemeliharaan', en: 'Revamp & Maintenance' },
        audience: { id: 'Bisnis dengan Website Lama / Lambat', en: 'Businesses Upgrading Existing Sites' },
        focus: { id: 'UI/UX Modern, Speed & Struktur SEO', en: 'Modern UI, Speed & Clean Structure' },
        support: { id: 'Audit Teknis & Perawatan Rutin', en: 'Technical Audit & Routine Care' },
      },
      section1: {
        title: {
          id: 'Tanda Website Anda Membutuhkan Pembaruan',
          en: 'Signs Your Existing Website Needs a Revamp',
        },
        callout: {
          id: 'Website yang lambat, berantakan di ponsel, atau terlihat usang diam-diam menurunkan kepercayaan calon pelanggan sebelum mereka sempat menghubungi Anda.',
          en: 'A slow, cluttered, or dated website quietly erodes visitor trust before prospects ever reach your contact form.',
        },
        paragraphs: {
          id: [
            'Banyak perusahaan sudah memiliki domain dan konten yang baik, namun tampilannya terasa ketinggalan zaman, waktu muatnya berat, atau tata letaknya terpotong saat dibuka dari smartphone.',
            'Melalui Website Revamp & Maintenance, kami membantu menyegarkan tampilan sekaligus merapikan fondasi teknisnya tanpa harus membuang identitas brand dan aset informasi yang sudah Anda bangun.',
          ],
          en: [
            'Many established brands already own strong domains and content, yet suffer from legacy layouts, sluggish load times, and broken mobile views.',
            'Our revamp workflow modernizes your visual presentation and cleans up technical debt while preserving your existing brand equity and core content.',
          ],
        },
      },
      section2: {
        title: {
          id: 'Aspek yang Kami Tingkatkan & Jaga',
          en: 'What We Improve & Maintain',
        },
        intro: {
          id: 'Pembaruan menyeluruh yang menggabungkan estetika antarmuka modern dengan kerapian struktur kode dan performa.',
          en: 'A comprehensive upgrade balancing modern UI craft with technical hygiene, speed, and ongoing stability.',
        },
        items: [
          {
            title: { id: 'Modernisasi Tampilan UI/UX & Tipografi', en: 'UI/UX Modernization & Visual Hierarchy' },
            desc: {
              id: 'Menata ulang komposisi visual, palet warna, tombol aksi, dan jarak antar elemen agar terasa bersih, profesional, serta relevan.',
              en: 'Refreshing typography, layout rhythm, spacing, and visual hierarchy so the brand feels contemporary and trustworthy.',
            },
          },
          {
            title: { id: 'Optimasi Kecepatan & Performa Halaman', en: 'Performance & Loading Speed Optimization' },
            desc: {
              id: 'Mengurangi aset berat dan skrip penghambat agar halaman terbuka lebih cepat dan mendapat skor performa lebih sehat.',
              en: 'Trimming bloated assets and render bottlenecks for crisp response times and higher Core Web Vitals.',
            },
          },
          {
            title: { id: 'Perbaikan Tata Letak Responsif (Mobile & Tablet)', en: 'Responsive Mobile & Tablet Fixes' },
            desc: {
              id: 'Memastikan setiap tabel, teks, gambar, dan menu navigasi tampil presisi di berbagai ukuran layar pengunjung.',
              en: 'Fixing cramped layouts and horizontal overflow so mobile and tablet visitors browse comfortably.',
            },
          },
          {
            title: { id: 'Restrukturisasi Navigasi, Alur Konten & SEO Dasar', en: 'Information Restructuring & SEO Cleanup' },
            desc: {
              id: 'Merapikan susunan heading, metadata halaman, dan alur pembacaan agar pengunjung maupun mesin pencari lebih mudah memahaminya.',
              en: 'Cleaning heading hierarchy, page metadata, and content flow to sharpen both user clarity and search crawlability.',
            },
          },
          {
            title: { id: 'Pembersihan Teknis & Pemeliharaan Berkala', en: 'Technical Cleanup & Routine Maintenance' },
            desc: {
              id: 'Pengecekan tautan rusak, pembaruan konten rutin, backup berkala, dan pemantauan stabilitas agar website tetap andal jangka panjang.',
              en: 'Broken-link fixes, periodic content updates, backups, and stability checks to keep operations trouble-free.',
            },
          },
        ],
      },
      section3: {
        title: {
          id: 'Menjaga Aset Digital Tetap Bernilai Tinggi',
          en: 'Value for Existing Businesses',
        },
        body: {
          id: 'Anda mempertahankan eksistensi brand dan domain yang sudah dikenal pelanggan sambil meningkatkan kualitas visual, kecepatan akses, kemudahan penggunaan, dan keandalan jangka panjang.',
          en: 'Preserve your established domain and brand footprint while upgrading visual quality, loading speed, usability, and long-term reliability.',
        },
        tagsLabel: { id: 'Fokus peningkatan', en: 'Upgrade highlights' },
        tags: {
          id: ['Kualitas Visual Modern', 'Akses Lebih Cepat', 'Struktur Mobile Rapi', 'Keandalan Jangka Panjang'],
          en: ['Upgraded Visual Quality', 'Faster Page Speed', 'Clean Mobile Usability', 'Long-Term Reliability'],
        },
      },
      ctaPrimary: {
        id: 'Audit & Perbarui Website Anda',
        en: 'Audit & Revamp Your Website',
      },
      waMessage: {
        id: 'Halo DigitalWork Studio, saya ingin mengaudit dan memperbarui website yang sudah kami miliki.',
        en: 'Hello DigitalWork Studio, I would like to audit and revamp our existing website.',
      },
      relatedSlugs: ['website-profil-perusahaan', 'custom-website-marketplace'],
    },
  },
];


export const BRAND_NODES: BrandNodeData[] = [
  {
    id: 'fusion-tempest-vpn',
    name: 'Fusion Tempest VPN',
    title: 'Fusion Tempest VPN',
    cat: { id: 'Ekosistem VPN · legacy', en: 'VPN ecosystem · legacy' },
    summary: {
      id: 'Titik awal semuanya. Lini VPN yang tumbuh dari proyek tunnel kecil menjadi aplikasi Android dengan lebih dari sepuluh ribu unduhan, lalu ditutup dengan rapi pada Juni 2026.',
      en: 'Where everything began. A VPN line that grew from a small tunnel project into an Android app with over ten thousand downloads, then retired cleanly in June 2026.',
    },
    tone: 'eos',
    status: { id: 'Layanan berakhir', en: 'End of service' },
    url: '',
    href: '/projects/fusion-tempest-vpn/',
    mood: 'cry',
    angleDeg: -90,
  },
  {
    id: 'fusionify-solutions',
    name: 'Digital Works Solutions',
    title: 'Digital Works Solutions',
    cat: { id: 'Layanan teknologi', en: 'Technology services' },
    summary: {
      id: 'Sisi kerja langsung Digital Works. Proyek klien, pengembangan custom, otomasi, pendampingan belajar, dan sejak 2025 juga integrasi AI serta AI workflow.',
      en: 'Digital Works’s hands-on services arm. Client projects, custom engineering, automation, study mentoring, and since 2025, AI integration and workflows.',
    },
    tone: 'go',
    status: { id: 'Aktif', en: 'Active' },
    url: 'https://solutions.digitalworks.id',
    href: '/projects/fusionify-solutions/',
    mood: 'glasses',
    angleDeg: -38.57,
  },
  {
    id: 'premiumify',
    name: 'Premiumify',
    title: 'Premiumify',
    cat: { id: 'Produk digital & commerce', en: 'Digital products & commerce' },
    summary: {
      id: 'Brand digital commerce Digital Works untuk produk premium dan digital. Lahir dari bot pada November 2025, sekarang punya toko sendiri di web.',
      en: 'Digital Works’s digital commerce brand for premium and digital products. Born inside a bot in November 2025, now running its own storefront on the web.',
    },
    tone: 'go',
    status: { id: 'Aktif', en: 'Active' },
    url: 'https://premiumify.my.id',
    href: '/projects/premiumify/',
    mood: 'happy',
    angleDeg: 12.86,
  },
  {
    id: 'fusionify-bot',
    name: 'Digital Works Assistant',
    title: 'Digital Works Assistant',
    cat: { id: 'Otomasi commerce', en: 'Commerce automation' },
    summary: {
      id: 'Otomasi commerce multi-channel untuk toko digital. Auto order di Telegram, store list di WhatsApp, dan toko yang tetap jualan saat pemiliknya tidur.',
      en: 'Multi-channel commerce automation for digital storefronts. Auto-order on Telegram, store lists on WhatsApp, keeping shops selling overnight.',
    },
    tone: 'go',
    status: { id: 'Aktif', en: 'Active' },
    url: 'https://bot.digitalworks.id',
    href: '/projects/fusionify-bot/',
    mood: 'wink',
    angleDeg: 64.28,
  },
  {
    id: 'ftvpay',
    name: 'FTVPay',
    title: 'FTVPay',
    cat: { id: 'Pembayaran QRIS · dalam pengembangan', en: 'QRIS payments · in development' },
    summary: {
      id: 'Proyek pembayaran Digital Works yang berfokus pada QRIS. Masih dalam tahap pengembangan dan belum dirilis ke publik.',
      en: 'Digital Works’s QRIS-focused payment project. Currently under active development and not yet released to the public.',
    },
    tone: 'wip',
    status: { id: 'Dalam pengembangan', en: 'In development' },
    url: '',
    href: '/projects/ftvpay/',
    mood: 'confused',
    angleDeg: 115.71,
  },
  {
    id: 'studydate',
    name: 'StudyDate.id',
    title: 'StudyDate.id',
    cat: { id: 'Komunitas & networking mahasiswa', en: 'Student community & networking' },
    summary: {
      id: 'Platform komunitas untuk mahasiswa dan alumni Indonesia. Cari teman lewat minat yang sama, gabung circle belajar, ikut acara kampus, dan kenalan dulu sebelum identitas dibuka.',
      en: 'A community platform for Indonesian university students and alumni. Connect via shared interests, join study circles, browse campus events, and chat before revealing identity.',
    },
    tone: 'beta',
    status: { id: 'Beta', en: 'Beta' },
    url: 'https://studydate.id',
    href: '/projects/studydate/',
    mood: 'shy',
    angleDeg: 167.14,
  },
  {
    id: 'tmail',
    name: 'TMail',
    title: 'TMail (nama sementara)',
    cat: { id: 'Email sementara · direncanakan', en: 'Temporary email · planned' },
    summary: {
      id: 'Layanan email sementara yang sedang disiapkan. Nama final dan jadwal rilisnya belum ditentukan.',
      en: 'A disposable temporary email service in planning. Final name and launch timeline are not yet locked.',
    },
    tone: 'plan',
    status: { id: 'Direncanakan', en: 'Planned' },
    url: '',
    href: '/projects/tmail/',
    mood: 'tired',
    angleDeg: 218.57,
  },
];

export const DIGITAL_SOLUTION_NODES: OrbitNodeItem[] = [
  {
    id: 'company-profile',
    name: 'Company Profile',
    title: { id: 'Company Profile', en: 'Company Profile' },
    cat: { id: 'Solusi Digital · 01', en: 'Digital Solution · 01' },
    summary: {
      id: 'Website yang memperkenalkan bisnis Anda secara profesional, meningkatkan kepercayaan pelanggan, dan menjadi pusat informasi brand.',
      en: 'A corporate website that introduces your business professionally, builds client trust, and anchors your brand identity.',
    },
    points: {
      id: [
        'Profil perusahaan & visi bisnis',
        'Layanan dan keunggulan utama',
        'Portfolio dan rekam jejak proyek',
        'Formulir kontak & konsultasi cepat',
        'Struktur SEO dasar siap indeks',
      ],
      en: [
        'Company profile & brand narrative',
        'Core services & key differentiators',
        'Portfolio & delivery track record',
        'Direct inquiry & contact form',
        'Search-ready foundational SEO',
      ],
    },
    ctaLabel: { id: 'Jelajahi Solusi', en: 'Explore Solution' },
    href: '/website-profil-perusahaan/',
    angleDeg: -90,
  },
  {
    id: 'landing-page',
    name: 'Landing Page',
    title: { id: 'Landing Page', en: 'Landing Page' },
    cat: { id: 'Solusi Digital · 02', en: 'Digital Solution · 02' },
    summary: {
      id: 'Halaman promosi terarah yang dirancang khusus untuk menarik perhatian audiens, menyampaikan penawaran utama, dan meningkatkan konversi.',
      en: 'A focused promotional page engineered to capture attention, clarify your core offer, and maximize visitor conversions.',
    },
    points: {
      id: [
        'Hero copy & proposisi nilai tajam',
        'CTA strategis dengan alur konversi jelas',
        'Bagian bukti sosial & testimoni',
        'Siap untuk campaign iklan & peluncuran produk',
        'Kecepatan muat ringan di mobile & desktop',
      ],
      en: [
        'Sharp hero copy & value proposition',
        'High-intent CTA & conversion flow',
        'Social proof & testimonial sections',
        'Ready for ad campaigns & launches',
        'Fast loading across mobile & desktop',
      ],
    },
    ctaLabel: { id: 'Jelajahi Solusi', en: 'Explore Solution' },
    href: '/landing-page/',
    angleDeg: -38.57,
  },
  {
    id: 'e-commerce',
    name: 'E-Commerce',
    title: { id: 'E-Commerce', en: 'E-Commerce' },
    cat: { id: 'Solusi Digital · 03', en: 'Digital Solution · 03' },
    summary: {
      id: 'Website toko online milik sendiri untuk menjual produk secara langsung, mengelola pesanan, dan memberikan pengalaman belanja yang praktis.',
      en: 'A dedicated online storefront built for direct product sales, order management, and a smooth checkout journey.',
    },
    points: {
      id: [
        'Keranjang belanja & alur checkout ringkas',
        'Dukungan pembayaran & konfirmasi otomatis',
        'Manajemen varian produk dan stok',
        'Halaman promo & bundling penjualan',
        'Bebas membangun brand tanpa ketergantungan penuh marketplace',
      ],
      en: [
        'Shopping cart & streamlined checkout',
        'Integrated payment & order confirmation',
        'Product variant & inventory handling',
        'Promotion & bundle campaign support',
        'Full brand ownership beyond marketplaces',
      ],
    },
    ctaLabel: { id: 'Jelajahi Solusi', en: 'Explore Solution' },
    href: '/online-store-ecommerce/',
    angleDeg: 12.86,
  },
  {
    id: 'product-catalog',
    name: 'Product Catalog',
    title: { id: 'Product Catalog', en: 'Product Catalog' },
    cat: { id: 'Solusi Digital · 04', en: 'Digital Solution · 04' },
    summary: {
      id: 'Katalog digital interaktif untuk menampilkan variasi produk dan layanan secara rapi sehingga calon pembeli mudah mencari dan membandingkan.',
      en: 'An interactive digital showcase organizing your products and services cleanly so buyers can browse and compare with ease.',
    },
    points: {
      id: [
        'Tampilan grid katalog rapi & terstruktur',
        'Filter kategori & pencarian produk cepat',
        'Halaman spesifikasi, foto, dan detail harga',
        'Tombol tanya stok atau penawaran langsung via WhatsApp',
        'Mudah diperbarui saat produk baru dirilis',
      ],
      en: [
        'Clean & structured product grid layout',
        'Fast category filtering & search',
        'Specs, gallery & pricing detail view',
        'One-click WhatsApp quote & inquiry',
        'Easy updates for new product releases',
      ],
    },
    ctaLabel: { id: 'Jelajahi Solusi', en: 'Explore Solution' },
    href: '/website-bisnis/',
    angleDeg: 64.28,
  },
  {
    id: 'business-website',
    name: 'Business Website',
    title: { id: 'Business Website', en: 'Business Website' },
    cat: { id: 'Solusi Digital · 05', en: 'Digital Solution · 05' },
    summary: {
      id: 'Website terintegrasi untuk mendukung operasional bisnis sehari-hari, mulai dari informasi layanan, reservasi, hingga dashboard pemantauan.',
      en: 'An integrated business website supporting daily operations, service presentation, lead capture, and live activity monitoring.',
    },
    points: {
      id: [
        'Arsitektur halaman layanan & operasional lengkap',
        'Formulir permintaan layanan atau booking',
        'Integrasi WhatsApp, peta lokasi & email bisnis',
        'Panel ringkasan data & informasi terpadu',
        'Tampilan konsisten dan profesional di semua perangkat',
      ],
      en: [
        'Comprehensive service & operations architecture',
        'Booking & service request workflows',
        'WhatsApp, map location & business email integration',
        'Unified business metrics & content clarity',
        'Consistent presentation on every screen',
      ],
    },
    ctaLabel: { id: 'Jelajahi Solusi', en: 'Explore Solution' },
    href: '/website-bisnis/',
    angleDeg: 115.71,
  },
  {
    id: 'custom-development',
    name: 'Custom Development',
    title: { id: 'Custom Development', en: 'Custom Development' },
    cat: { id: 'Solusi Digital · 06', en: 'Digital Solution · 06' },
    summary: {
      id: 'Sistem website dan aplikasi web dengan fitur khusus yang dikembangkan sesuai alur kerja, integrasi API, dan kebutuhan unik bisnis Anda.',
      en: 'Tailor-made web systems and custom applications built around your exact workflows, API integrations, and business logic.',
    },
    points: {
      id: [
        'Arsitektur fitur custom sesuai proses bisnis',
        'Integrasi API, payment gateway & otomasi',
        'Portal multi-role, admin & dashboard internal',
        'Kode terstruktur, aman, dan mudah dikembangkan',
        'Dokumentasi teknis serta pendampingan implementasi',
      ],
      en: [
        'Custom architecture tailored to workflows',
        'API, payment & automation integrations',
        'Multi-role portals & internal dashboards',
        'Clean, secure, maintainable codebase',
        'Technical documentation & rollout support',
      ],
    },
    ctaLabel: { id: 'Jelajahi Solusi', en: 'Explore Solution' },
    href: '/custom-website-marketplace/',
    angleDeg: 167.14,
  },
  {
    id: 'website-redesign',
    name: 'Website Redesign',
    title: { id: 'Website Redesign', en: 'Website Redesign' },
    cat: { id: 'Solusi Digital · 07', en: 'Digital Solution · 07' },
    summary: {
      id: 'Memperbarui tampilan visual, struktur navigasi, pengalaman pengguna, dan performa website lama agar kembali modern serta kompetitif.',
      en: 'Modernize visual design, information hierarchy, user experience, and Core Web Vitals for an existing website ready to scale.',
    },
    points: {
      id: [
        'Audit UI/UX dan struktur konten website lama',
        'Penyegaran desain modern sesuai karakter brand',
        'Optimasi kecepatan halaman & responsivitas mobile',
        'Perbaikan alur CTA dan pengalaman pengunjung',
        'Pemeliharaan berkala agar tetap stabil & aman',
      ],
      en: [
        'UX & content hierarchy audit',
        'Modern visual refresh matching your brand',
        'Page speed & mobile responsiveness optimization',
        'Improved CTA clarity & user journeys',
        'Ongoing maintenance & technical stability',
      ],
    },
    ctaLabel: { id: 'Jelajahi Solusi', en: 'Explore Solution' },
    href: '/website-revamp-maintenance/',
    angleDeg: 218.57,
  },
];

export const ADVANTAGE_NODES: OrbitNodeItem[] = [
  {
    id: 'custom-design',
    name: 'Custom Design',
    title: { id: 'Custom Design', en: 'Custom Design' },
    cat: { id: 'Keunggulan · 01', en: 'Advantage · 01' },
    summary: {
      id: 'Desain dirancang khusus mengikuti karakter, tone warna, dan identitas brand Anda—bukan sekadar template generik yang seragam.',
      en: 'Bespoke visual systems crafted around your brand character, color language, and positioning—never cookie-cutter templates.',
    },
    points: {
      id: [
        'Identitas visual unik sesuai positioning bisnis',
        'Hierarki tipografi & tata letak yang rapi',
        'Komponen interaktif yang memperkuat karakter brand',
        'Konsisten dari halaman utama hingga halaman detail',
      ],
      en: [
        'Unique visual identity aligned to positioning',
        'Clean typography & intentional layout rhythm',
        'Interactive touches reinforcing brand personality',
        'Consistent polish across landing & detail pages',
      ],
    },
    ctaLabel: { id: 'Konsultasi Sekarang', en: 'Consult Now' },
    href: '#kontak',
    angleDeg: -90,
  },
  {
    id: 'mobile-responsive',
    name: 'Mobile Responsive',
    title: { id: 'Mobile Responsive', en: 'Mobile Responsive' },
    cat: { id: 'Keunggulan · 02', en: 'Advantage · 02' },
    summary: {
      id: 'Website tampil presisi dan nyaman diakses di smartphone, tablet, maupun desktop tanpa teks terpotong atau tata letak berantakan.',
      en: 'Engineered to look crisp and feel effortless across smartphones, tablets, and desktops with zero broken grids or clipping.',
    },
    points: {
      id: [
        'Adaptif di berbagai ukuran layar smartphone & desktop',
        'Navigasi ramah sentuhan pada perangkat mobile',
        'Tombol CTA tetap mudah dijangkau jari',
        'Bebas horizontal overflow dan pergeseran elemen',
      ],
      en: [
        'Fluid grid adaptation from mobile to desktop',
        'Touch-friendly mobile navigation & controls',
        'Thumb-accessible action buttons',
        'Zero horizontal overflow or layout breaks',
      ],
    },
    ctaLabel: { id: 'Konsultasi Sekarang', en: 'Consult Now' },
    href: '#kontak',
    angleDeg: -38.57,
  },
  {
    id: 'seo-friendly',
    name: 'SEO Friendly',
    title: { id: 'SEO Friendly', en: 'SEO Friendly' },
    cat: { id: 'Keunggulan · 03', en: 'Advantage · 03' },
    summary: {
      id: 'Struktur heading, metadata, dan arsitektur halaman disusun bersih agar lebih mudah dipahami mesin pencari serta membantu visibilitas bisnis.',
      en: 'Semantic HTML structure, metadata hierarchy, and clean routing built so search engines index your business clearly.',
    },
    points: {
      id: [
        'Struktur heading semantik (H1–H3) teratur',
        'Meta title, description & OpenGraph siap bagikan',
        'URL ramah mesin pencari & mudah dibaca',
        'Pondasi teknis kuat untuk konten & kampanye organik',
      ],
      en: [
        'Clean semantic heading hierarchy (H1–H3)',
        'Search & social OpenGraph metadata ready',
        'Human-readable, search-friendly route URLs',
        'Solid technical foundation for organic growth',
      ],
    },
    ctaLabel: { id: 'Konsultasi Sekarang', en: 'Consult Now' },
    href: '#kontak',
    angleDeg: 12.86,
  },
  {
    id: 'fast-performance',
    name: 'Fast Performance',
    title: { id: 'Fast Performance', en: 'Fast Performance' },
    cat: { id: 'Keunggulan · 04', en: 'Advantage · 04' },
    summary: {
      id: 'Fokus pada waktu muat cepat, aset ringan, dan transisi responsif agar pengunjung betah menjelajah tanpa menunggu lama.',
      en: 'Built for rapid load times, lean assets, and smooth transitions so visitors engage immediately without friction.',
    },
    points: {
      id: [
        'Optimalisasi aset visual & SVG ringan',
        'Kode frontend modern dengan bundle efisien',
        'Animasi GPU-friendly tanpa membebani scroll',
        'Pengalaman klik & navigasi terasa instan',
      ],
      en: [
        'Lightweight visual assets & crisp SVGs',
        'Lean, modern frontend bundle delivery',
        'Smooth animations without scroll jank',
        'Snappy navigation and tactile interactions',
      ],
    },
    ctaLabel: { id: 'Konsultasi Sekarang', en: 'Consult Now' },
    href: '#kontak',
    angleDeg: 64.28,
  },
  {
    id: 'easy-to-manage',
    name: 'Easy to Manage',
    title: { id: 'Easy to Manage', en: 'Easy to Manage' },
    cat: { id: 'Keunggulan · 05', en: 'Advantage · 05' },
    summary: {
      id: 'Konten, katalog produk, dan pembaruan informasi dapat dikelola dengan mudah sehingga tim Anda tidak kesulitan saat bisnis berkembang.',
      en: 'Content sections, catalog items, and business updates are organized cleanly so your team stays agile as your business evolves.',
    },
    points: {
      id: [
        'Struktur konten modular yang mudah disesuaikan',
        'Pembaruan layanan, promo & harga lebih praktis',
        'Panduan penggunaan jelas untuk tim internal',
        'Dukungan teknis siap membantu kapan dibutuhkan',
      ],
      en: [
        'Modular content structure built for easy edits',
        'Practical updates for services, promos & pricing',
        'Clear handover guidelines for your team',
        'Reliable ongoing technical support',
      ],
    },
    ctaLabel: { id: 'Konsultasi Sekarang', en: 'Consult Now' },
    href: '#kontak',
    angleDeg: 115.71,
  },
  {
    id: 'scalable-solution',
    name: 'Scalable Solution',
    title: { id: 'Scalable Solution', en: 'Scalable Solution' },
    cat: { id: 'Keunggulan · 06', en: 'Advantage · 06' },
    summary: {
      id: 'Website dibangun dengan fondasi yang siap berkembang—mulai dari profil ringkas hingga bertambah katalog, pembayaran, maupun sistem custom.',
      en: 'Architected to grow seamlessly with your roadmap—from a lean brand site to full catalogs, payments, and custom systems.',
    },
    points: {
      id: [
        'Arsitektur komponen siap tambah halaman & fitur',
        'Mudah diintegrasikan dengan API & otomasi baru',
        'Tidak perlu bongkar ulang dari nol saat ekspansi',
        'Cocok untuk bisnis rintisan hingga skala bertumbuh',
      ],
      en: [
        'Component architecture ready for new features',
        'Easy integration with APIs & automation',
        'Expand capabilities without rebuilding from scratch',
        'Fits agile startups through scaling businesses',
      ],
    },
    ctaLabel: { id: 'Konsultasi Sekarang', en: 'Consult Now' },
    href: '#kontak',
    angleDeg: 167.14,
  },
  {
    id: 'business-focused',
    name: 'Business Focused',
    title: { id: 'Business Focused', en: 'Business Focused' },
    cat: { id: 'Keunggulan · 07', en: 'Advantage · 07' },
    summary: {
      id: 'Setiap elemen—dari copywriting hingga posisi tombol—dirancang berdasarkan tujuan nyata bisnis, bukan sekadar estetika visual semata.',
      en: 'Every layout decision—from messaging to CTA placement—is engineered around measurable business goals, not surface aesthetics alone.',
    },
    points: {
      id: [
        'Fokus meningkatkan kepercayaan & peluang closing',
        'Alur informasi menjawab pertanyaan calon klien',
        'CTA mengarahkan pengunjung ke aksi nyata',
        'Solusi disesuaikan dengan model bisnis Anda',
      ],
      en: [
        'Designed to elevate trust & inquiry rates',
        'Copy structured around buyer decision questions',
        'Clear CTAs guiding visitors to convert',
        'Tailored to your real commercial objectives',
      ],
    },
    ctaLabel: { id: 'Konsultasi Sekarang', en: 'Consult Now' },
    href: '#kontak',
    angleDeg: 218.57,
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'dataktif-learn',
    num: '01',
    title: 'Dataktif Learn',
    tagline: { id: 'Modern Local Video Course', en: 'Modern Local Video Course' },
    cat: { id: 'Web & Mobile Platforms', en: 'Web & Mobile Platforms' },
    categoryKey: 'web',
    categoryLabel: { id: 'Web & Mobile Platforms', en: 'Web & Mobile Platforms' },
    tone: 'go',
    status: { id: 'Live Web', en: 'Live Web' },
    year: '2025',
    role: { id: 'Platform Learning Management System', en: 'Learning Management System Platform' },
    stack: ['Modern Web', 'Local Video LMS', 'Progress Tracking', 'Responsive UI'],
    url: 'https://farrelberwyn.github.io/Dataktif-Learn/',
    image: '/assets/portfolio/dataktif-learn.jpg',
    ctaLabel: { id: 'View Details', en: 'View Details' },
    summary: {
      id: 'Platform pembelajaran berbasis video lokal untuk pengalaman belajar digital.',
      en: 'A local-video learning platform designed for a structured and focused digital course experience.',
    },
    metrics: [
      { value: 'Live', label: { id: 'Tayang di web', en: 'Live on the web' } },
      { value: 'LMS', label: { id: 'Video lokal terstruktur', en: 'Structured local video' } },
      { value: 'Fast', label: { id: 'Pemutaran tanpa latensi', en: 'Zero-latency playback' } },
    ],
    story: {
      id: [
        {
          heading: 'Belajar dari arsip video lokal serapi platform modern',
          body: 'Dataktif Learn mengubah kumpulan materi video kursus lokal menjadi antarmuka LMS yang terstruktur dengan navigasi modul, pelacakan progres belajar, dan tampilan bersih tanpa distraksi.',
        },
        {
          heading: 'Dirancang untuk fokus dan kenyamanan belajar',
          body: 'Mendukung pemutaran cepat langsung di browser sehingga materi kursus berukuran besar tetap mudah diikuti kapan saja.',
        },
      ],
      en: [
        {
          heading: 'Turning local course folders into a structured LMS',
          body: 'Dataktif Learn transforms local course video folders into a polished learning portal with structured module navigation, progress tracking, and a distraction-free workspace.',
        },
        {
          heading: 'Built for smooth focus and study speed',
          body: 'Instant local playback in the browser keeps multi-module courses effortless to navigate anytime.',
        },
      ],
    },
  },
  {
    slug: 'senyuman-kids',
    num: '02',
    title: 'Senyuman Kids',
    tagline: { id: 'Fashion Kids Brand & Digital Commerce', en: 'Fashion Kids Brand & Digital Commerce' },
    cat: { id: 'Brand & Creative Tech', en: 'Brand & Creative Tech' },
    categoryKey: 'brand',
    categoryLabel: { id: 'Brand & Creative Tech', en: 'Brand & Creative Tech' },
    tone: 'go',
    status: { id: 'Live Web', en: 'Live Web' },
    year: '2025',
    role: { id: 'Identitas Brand & Katalog Digital', en: 'Brand Identity & Digital Storefront' },
    stack: ['Brand Design', 'Digital Commerce', 'Interactive Catalog', 'Web UI'],
    url: 'https://farrelberwyn.github.io/Senyuman/',
    image: '/assets/portfolio/senyuman-kids.jpg',
    ctaLabel: { id: 'View Details', en: 'View Details' },
    summary: {
      id: 'Brand fashion anak dengan identitas visual dan pengalaman digital commerce.',
      en: 'A contemporary children’s fashion brand combining warm visual storytelling with digital commerce.',
    },
    metrics: [
      { value: 'Live', label: { id: 'Storefront aktif', en: 'Live storefront' } },
      { value: 'Brand', label: { id: 'Identitas visual playful', en: 'Playful visual identity' } },
      { value: 'Mobile', label: { id: 'Belanja ramah ponsel', en: 'Mobile-friendly browsing' } },
    ],
    story: {
      id: [
        {
          heading: 'Menyatukan karakter brand hangat dengan etalase digital',
          body: 'Senyuman Kids dibangun untuk menghadirkan pengalaman menjelajah koleksi pakaian anak yang ceria, mudah dipahami orang tua, dan tetap cepat diakses di perangkat seluler.',
        },
      ],
      en: [
        {
          heading: 'Pairing playful brand identity with digital commerce',
          body: 'Senyuman Kids delivers an inviting storefront for children’s apparel with clean collection discovery and smooth mobile browsing.',
        },
      ],
    },
  },
  {
    slug: 'blurmatix',
    num: '03',
    title: 'Blurmatix',
    tagline: { id: 'Digital Photobooth & Event Software', en: 'Digital Photobooth & Event Software' },
    cat: { id: 'Brand & Creative Tech', en: 'Brand & Creative Tech' },
    categoryKey: 'brand',
    categoryLabel: { id: 'Brand & Creative Tech', en: 'Brand & Creative Tech' },
    tone: 'go',
    status: { id: 'Live Web', en: 'Live Web' },
    year: '2025',
    role: { id: 'Software Photobooth Interaktif', en: 'Interactive Photobooth Software' },
    stack: ['Interactive Camera UI', 'Custom Frame Overlay', 'QR Instant Share', 'Event Tech'],
    url: 'https://farrelberwyn.github.io/Blurmatix/',
    image: '/assets/portfolio/blurmatix.jpg',
    ctaLabel: { id: 'View Details', en: 'View Details' },
    summary: {
      id: 'Solusi teknologi photobooth digital dan software interaktif untuk kebutuhan event.',
      en: 'Interactive digital photobooth software built for live events, custom framing, and instant sharing.',
    },
    metrics: [
      { value: 'Live', label: { id: 'Produk siap pakai', en: 'Live showcase' } },
      { value: 'QR', label: { id: 'Unduh foto instan', en: 'Instant photo sharing' } },
      { value: 'Event', label: { id: 'Alur booth otomatis', en: 'Automated booth workflow' } },
    ],
    story: {
      id: [
        {
          heading: 'Pengalaman photobooth cepat dari jepret hingga bagikan',
          body: 'Blurmatix menyederhanakan alur booth acara: pemilihan template bingkai kustom, hitungan mundur kamera interaktif, cetak otomatis, dan berbagi instan lewat QR code.',
        },
      ],
      en: [
        {
          heading: 'Seamless event photobooth from capture to share',
          body: 'Blurmatix streamlines live event booths with custom frame templates, interactive capture timers, automated print layouts, and instant QR download links.',
        },
      ],
    },
  },
  {
    slug: 'pavement-pinn',
    num: '04',
    title: 'Pavement Pinn',
    tagline: { id: 'Web & AI Road Defect Detection', en: 'Web & AI Road Defect Detection' },
    cat: { id: 'AI & Machine Learning', en: 'AI & Machine Learning' },
    categoryKey: 'ai',
    categoryLabel: { id: 'AI & Machine Learning', en: 'AI & Machine Learning' },
    tone: 'go',
    status: { id: 'Live Web', en: 'Live Web' },
    year: '2025',
    role: { id: 'Platform Deteksi Kerusakan Jalan AI', en: 'AI Road Inspection Platform' },
    stack: ['Computer Vision', 'AI Defect Detection', 'Web Mapping', 'Interactive Dashboard'],
    url: 'https://farrelberwyn.github.io/PavementPinn/',
    image: '/assets/portfolio/pavement-pinn.jpg',
    ctaLabel: { id: 'View Details', en: 'View Details' },
    summary: {
      id: 'Platform berbasis AI dan computer vision untuk mendeteksi serta menganalisis kerusakan jalan.',
      en: 'An AI and computer vision web platform for detecting, mapping, and analyzing road surface defects.',
    },
    metrics: [
      { value: 'AI/CV', label: { id: 'Deteksi citra otomatis', en: 'Automated vision scan' } },
      { value: 'Live', label: { id: 'Web app interaktif', en: 'Interactive web app' } },
      { value: 'Map', label: { id: 'Pemetaan titik rusak', en: 'Geo-mapped defect pins' } },
    ],
    story: {
      id: [
        {
          heading: 'Inspeksi kondisi jalan lebih cepat lewat Computer Vision',
          body: 'Pavement Pinn memanfaatkan model AI computer vision untuk mengenali retak dan lubang jalan secara otomatis lalu menampilkannya dalam peta analitik yang siap ditindaklanjuti.',
        },
      ],
      en: [
        {
          heading: 'Accelerating road inspection with Computer Vision',
          body: 'Pavement Pinn applies computer vision models to detect cracks and potholes automatically, surfacing actionable geo-tagged road condition insights on the web.',
        },
      ],
    },
  },
  {
    slug: 'techniqto',
    num: '05',
    title: 'Techniqto',
    tagline: { id: 'Technology Community & Hub Platform', en: 'Technology Community & Hub Platform' },
    cat: { id: 'Web & Mobile Platforms', en: 'Web & Mobile Platforms' },
    categoryKey: 'web',
    categoryLabel: { id: 'Web & Mobile Platforms', en: 'Web & Mobile Platforms' },
    tone: 'go',
    status: { id: 'Live Web', en: 'Live Web' },
    year: '2025',
    role: { id: 'Platform Hub Komunitas Teknologi', en: 'Technology Community Platform' },
    stack: ['Web Platform', 'Community Hub', 'Workshop Ecosystem', 'Modern UI'],
    url: 'https://web-portofolio-techniqto.vercel.app/',
    image: '/assets/portfolio/techniqto.jpg',
    ctaLabel: { id: 'View Details', en: 'View Details' },
    summary: {
      id: 'Platform komunitas teknologi untuk menghubungkan pengguna melalui ekosistem digital.',
      en: 'A technology community hub built to connect builders, workshops, and collaborative digital initiatives.',
    },
    metrics: [
      { value: 'Live', label: { id: 'Terpublikasi di Vercel', en: 'Deployed live' } },
      { value: 'Hub', label: { id: 'Ekosistem komunitas', en: 'Community ecosystem' } },
      { value: 'Collab', label: { id: 'Kolaborasi talenta tech', en: 'Builder collaboration' } },
    ],
    story: {
      id: [
        {
          heading: 'Rumah kolaborasi bagi pengembang dan desainer muda',
          body: 'Techniqto mempertemukan komunitas teknologi dalam satu hub terpusat untuk berbagi karya, workshop kolaboratif, dan inisiatif produk digital.',
        },
      ],
      en: [
        {
          heading: 'A collaborative home for emerging builders and designers',
          body: 'Techniqto brings tech community members together in a focused digital hub for showcases, workshops, and collaborative product builds.',
        },
      ],
    },
  },
  {
    slug: 'siaga',
    num: '06',
    title: 'SIAGA',
    tagline: { id: 'AI & Reinforcement Learning', en: 'AI & Reinforcement Learning' },
    cat: { id: 'AI & Machine Learning', en: 'AI & Machine Learning' },
    categoryKey: 'ai',
    categoryLabel: { id: 'AI & Machine Learning', en: 'AI & Machine Learning' },
    tone: 'beta',
    status: { id: 'Research / Case Study', en: 'Research / Case Study' },
    year: '2026',
    role: { id: 'Riset Kecerdasan Buatan · OPSI 2026', en: 'AI Research · OPSI 2026' },
    stack: ['Reinforcement Learning', 'AI Navigation', 'Simulation', 'Research OPSI 2026'],
    image: '/assets/portfolio/siaga.jpg',
    ctaLabel: { id: 'Explore Research', en: 'Explore Research' },
    summary: {
      id: 'Proyek riset kecerdasan buatan dengan pendekatan reinforcement learning, ditampilkan dalam portfolio OPSI 2026.',
      en: 'An artificial intelligence research project powered by reinforcement learning, featured in OPSI 2026.',
    },
    metrics: [
      { value: 'RL', label: { id: 'Reinforcement Learning', en: 'Reinforcement Learning' } },
      { value: 'OPSI', label: { id: 'Riset kompetisi 2026', en: 'OPSI 2026 showcase' } },
      { value: 'Nav', label: { id: 'Navigasi darurat cerdas', en: 'Smart emergency routing' } },
    ],
    story: {
      id: [
        {
          heading: 'Navigasi tanggap darurat berbasis Reinforcement Learning',
          body: 'SIAGA mengeksplorasi bagaimana agen reinforcement learning dapat mempelajari rute evakuasi dan pengambilan keputusan adaptif dalam skenario darurat dinamis untuk riset OPSI 2026.',
        },
      ],
      en: [
        {
          heading: 'Emergency navigation powered by Reinforcement Learning',
          body: 'SIAGA investigates how reinforcement learning agents adapt emergency routing and decision policies across dynamic hazard scenarios for OPSI 2026.',
        },
      ],
    },
  },
  {
    slug: 'ican-ssc',
    num: '07',
    title: 'I CAN!',
    tagline: { id: 'Apple Swift Student Challenge 2025', en: 'Apple Swift Student Challenge 2025' },
    cat: { id: 'Web & Mobile Platforms', en: 'Web & Mobile Platforms' },
    categoryKey: 'web',
    categoryLabel: { id: 'Web & Mobile Platforms', en: 'Web & Mobile Platforms' },
    tone: 'go',
    status: { id: 'Award Winner', en: 'Award Winner' },
    year: '2025',
    role: { id: 'Aplikasi iOS · Swift Playground Winner', en: 'iOS App · Swift Playground Winner' },
    stack: ['Swift', 'SwiftUI', 'Swift Playground', 'Speech & Interactive Audio'],
    image: '/assets/portfolio/ican-ssc.jpg',
    ctaLabel: { id: 'Explore iOS App', en: 'Explore iOS App' },
    summary: {
      id: 'Aplikasi interaktif berbasis Swift Playground yang membantu pengguna membangun kepercayaan diri dalam public speaking.',
      en: 'An interactive Swift Playground app designed to help users overcome anxiety and build public speaking confidence.',
    },
    metrics: [
      { value: 'Winner', label: { id: 'Apple Swift Student Challenge', en: 'Apple Swift Student Challenge' } },
      { value: '2025', label: { id: 'Penghargaan global Apple', en: 'Apple global recognition' } },
      { value: 'iOS', label: { id: 'Dibangun dengan Swift', en: 'Built with SwiftUI' } },
    ],
    story: {
      id: [
        {
          heading: 'Melatih keberanian berbicara di depan umum secara interaktif',
          body: 'I CAN! menghadirkan simulasi latihan public speaking yang ramah dan bertahap di Swift Playground—meraih penghargaan Apple Swift Student Challenge 2025.',
        },
      ],
      en: [
        {
          heading: 'Building public speaking confidence step by step',
          body: 'I CAN! turns stage-fright practice into an encouraging interactive game inside Swift Playground—winning the Apple Swift Student Challenge 2025.',
        },
      ],
    },
  },
  {
    slug: 'pelni-digital',
    num: '08',
    title: 'PELNI Digital',
    tagline: { id: 'Smart National Maritime Ticketing', en: 'Smart National Maritime Ticketing' },
    cat: { id: 'Web & Mobile Platforms', en: 'Web & Mobile Platforms' },
    categoryKey: 'web',
    categoryLabel: { id: 'Web & Mobile Platforms', en: 'Web & Mobile Platforms' },
    tone: 'plan',
    status: { id: 'Case Study', en: 'Case Study' },
    year: '2025',
    role: { id: 'Konsep Platform Tiket Maritim Nasional', en: 'National Maritime Ticketing Concept' },
    stack: ['UX Architecture', 'Mobile & Web App', 'Smart Ticketing Flow', 'Design System'],
    image: '/assets/portfolio/pelni-digital.jpg',
    ctaLabel: { id: 'Explore Maritime Platform', en: 'Explore Maritime Platform' },
    summary: {
      id: 'Konsep platform digital untuk pengalaman sistem tiket transportasi maritim nasional.',
      en: 'A digital platform concept modernizing national maritime passenger ticketing and journey services.',
    },
    metrics: [
      { value: 'UX', label: { id: 'Alur pesan tiket terpadu', en: 'Unified booking flow' } },
      { value: 'Case', label: { id: 'Studi desain produk lengkap', en: 'End-to-end case study' } },
      { value: 'Ship', label: { id: 'Transportasi laut nasional', en: 'National sea transit' } },
    ],
    story: {
      id: [
        {
          heading: 'Menyederhanakan perjalanan laut antarpulau Indonesia',
          body: 'PELNI Digital merancang ulang pencarian jadwal kapal, pemesanan tiket, boarding pass digital, serta informasi pelabuhan dalam satu pengalaman aplikasi maritim yang jelas dan ramah penumpang.',
        },
      ],
      en: [
        {
          heading: 'Simplifying inter-island maritime travel across Indonesia',
          body: 'PELNI Digital reimagines schedule lookup, ticket reservation, digital boarding passes, and port guidance in one clear passenger-first maritime platform.',
        },
      ],
    },
  },
  {
    slug: 'jasamall',
    num: '09',
    title: 'Jasamall',
    tagline: { id: 'Intelligent Ecosystem', en: 'Intelligent Ecosystem' },
    cat: { id: 'AI & Machine Learning', en: 'AI & Machine Learning' },
    categoryKey: 'ai',
    categoryLabel: { id: 'AI & Machine Learning', en: 'AI & Machine Learning' },
    tone: 'wip',
    status: { id: 'AI Ecosystem', en: 'AI Ecosystem' },
    year: '2026',
    role: { id: 'Arsitektur Multi-Agent & Layanan AI', en: 'Multi-Agent Architecture & AI Services' },
    stack: ['AI Agents', 'Multi-Agent Orchestration', 'Tool Routing', 'Intelligent Hub'],
    image: '/assets/portfolio/jasamall.jpg',
    ctaLabel: { id: 'Explore AI Agents', en: 'Explore AI Agents' },
    summary: {
      id: 'Ekosistem teknologi berbasis AI Agents dan multi-agent architecture.',
      en: 'An intelligent technology ecosystem powered by autonomous AI Agents and multi-agent orchestration.',
    },
    metrics: [
      { value: 'Multi', label: { id: 'Orkestrasi AI Agents', en: 'Multi-agent orchestration' } },
      { value: 'Hub', label: { id: 'Layanan AI terpusat', en: 'One-stop AI services' } },
      { value: 'Auto', label: { id: 'Eksekusi tugas adaptif', en: 'Adaptive task execution' } },
    ],
    story: {
      id: [
        {
          heading: 'Menghubungkan agen AI spesialis dalam satu ekosistem layanan',
          body: 'Jasamall merancang arsitektur multi-agent di mana tiap agen AI menangani peran spesifik dan berkolaborasi menyelesaikan kebutuhan pengguna secara terstruktur dalam satu platform.',
        },
      ],
      en: [
        {
          heading: 'Coordinating specialized AI agents inside one unified hub',
          body: 'Jasamall architects a multi-agent system where specialized AI agents collaborate to route, reason, and complete complex service workflows seamlessly.',
        },
      ],
    },
  },
];

export const ECOSYSTEM_PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'fusion-tempest-vpn',
    title: 'Fusion Tempest VPN',
    cat: { id: 'Ekosistem VPN · legacy', en: 'VPN ecosystem · legacy' },
    tone: 'eos',
    status: { id: 'Layanan berakhir', en: 'End of service' },
    year: '2022 – 2026',
    role: { id: 'Produk awal & infrastruktur', en: 'Founding product & infrastructure' },
    stack: ['Android', 'SSH Tunneling', 'Multi-Server Routing'],
    isIllustration: true,
    summary: {
      id: 'Titik awal Digital Works. Berawal dari Tempest Tunnel pada 14 Mei 2022, berkembang menjadi aplikasi VPN Android dengan 10.000+ unduhan di Google Play, sebelum resmi pensiun pada 4 Juni 2026.',
      en: 'The origin of Digital Works. Started as Tempest Tunnel on May 14, 2022, scaled to an Android VPN app with 10,000+ Google Play installs, and retired cleanly on June 4, 2026.',
    },
    metrics: [
      { value: '10K+', label: { id: 'Unduhan Google Play', en: 'Google Play installs' } },
      { value: '1.482', label: { id: 'Hari beroperasi penuh', en: 'Days in operation' } },
      { value: '2026', label: { id: 'Pensiun resmi Juni', en: 'Retired June 2026' } },
    ],
    story: {
      id: [
        {
          heading: 'Dari eksperimen kecil ke ribuan pengguna',
          body: 'Tempest Tunnel diluncurkan pada 14 Mei 2022 sebagai proyek koneksi tunnel ringan. Bersama partner awal seperti GRETONGERS.id dan PT Raja Server Premium, proyek ini berkembang menjadi Fusion Tempest VPN yang melayani lebih dari sepuluh ribu pengguna Android.',
        },
        {
          heading: 'Menutup satu bab dengan rapi',
          body: 'Pada 4 Juni 2026, Fusion VPN Ecosystem resmi diakhiri agar tim dapat berfokus penuh pada pengembangan software, platform komunitas, otomasi bot, dan integrasi AI.',
        },
      ],
      en: [
        {
          heading: 'From a small experiment to thousands of users',
          body: 'Tempest Tunnel launched on May 14, 2022 as a lightweight tunneling project. Alongside early partners GRETONGERS.id and PT Raja Server Premium, it evolved into Fusion Tempest VPN serving over ten thousand Android users.',
        },
        {
          heading: 'Closing a chapter cleanly',
          body: 'On June 4, 2026, the Fusion VPN Ecosystem officially ended so the team could concentrate fully on software platforms, commerce automation, and AI integrations.',
        },
      ],
    },
  },
  {
    slug: 'fusionify-solutions',
    title: 'Digital Works Solutions',
    cat: { id: 'Layanan teknologi', en: 'Technology services' },
    tone: 'go',
    status: { id: 'Aktif', en: 'Active' },
    year: '2022 – sekarang',
    role: { id: 'Pengembangan custom & integrasi AI', en: 'Custom engineering & AI integration' },
    stack: ['TypeScript', 'React / Next.js', 'Node.js', 'AI Workflows', 'Bot APIs'],
    url: 'https://solutions.digitalworks.id',
    summary: {
      id: 'Lini jasa teknologi sejak 22 Desember 2022. Mengerjakan website, aplikasi web, bot, otomasi bisnis, pendampingan belajar, hingga integrasi AI sejak 2025.',
      en: 'Technology services division since December 22, 2022. Delivering custom websites, web apps, bots, workflow automation, mentoring, and AI integration since 2025.',
    },
    metrics: [
      { value: '2022', label: { id: 'Dibuka sejak Desember', en: 'Opened Dec 2022' } },
      { value: '2025', label: { id: 'Lini layanan AI aktif', en: 'AI services added' } },
      { value: '100%', label: { id: 'Disesuaikan kebutuhan', en: 'Tailored to scope' } },
    ],
    story: {
      id: [
        {
          heading: 'Teknologi sesuai kebutuhan, bukan ikut tren',
          body: 'Setiap proyek klien di Digital Works Solutions dimulai dari membedah masalah nyatanya—entah itu company profile sekolah, sistem katalog, atau otomasi alur kerja internal.',
        },
      ],
      en: [
        {
          heading: 'Right-sized technology, never buzzword-driven',
          body: 'Every client engagement begins by unpacking the real operational bottleneck—whether a school portal, catalog system, or automated internal tooling.',
        },
      ],
    },
  },
  {
    slug: 'premiumify',
    title: 'Premiumify',
    cat: { id: 'Produk digital & commerce', en: 'Digital products & commerce' },
    tone: 'go',
    status: { id: 'Aktif', en: 'Active' },
    year: '2025 – sekarang',
    role: { id: 'Platform digital commerce & PWA', en: 'Digital commerce platform & PWA' },
    stack: ['Web Storefront', 'PWA', 'QRIS Instant', 'Bot Sync'],
    url: 'https://premiumify.my.id',
    summary: {
      id: 'Brand digital commerce yang berdiri pada 7 November 2025. Lahir dari bot Telegram bersama partner Syamxuanify dan kini memiliki toko web instalabel (PWA).',
      en: 'Digital commerce brand founded November 7, 2025. Originated in Telegram bots alongside partner Syamxuanify and now runs an installable web storefront.',
    },
    metrics: [
      { value: '24/7', label: { id: 'Pengiriman instan otomatis', en: 'Automated instant delivery' } },
      { value: 'Nov 2025', label: { id: 'Tanggal peluncuran', en: 'Launch date' } },
      { value: 'PWA', label: { id: 'Dapat dipasang di ponsel', en: 'Installable web app' } },
    ],
    story: {
      id: [
        {
          heading: 'Berawal dari bot, meluas ke storefront web',
          body: 'Premiumify lahir dari kebutuhan transaksi produk digital yang cepat tanpa menunggu balasan manual admin.',
        },
      ],
      en: [
        {
          heading: 'Born in a bot, scaled to a full web storefront',
          body: 'Premiumify grew out of the need for instant digital product delivery without manual admin delays.',
        },
      ],
    },
  },
  {
    slug: 'fusionify-bot',
    title: 'Digital Works Assistant',
    cat: { id: 'Otomasi commerce', en: 'Commerce automation' },
    tone: 'go',
    status: { id: 'Aktif', en: 'Active' },
    year: '2025 – sekarang',
    role: { id: 'Mesin bot commerce multi-channel', en: 'Multi-channel commerce bot engine' },
    stack: ['Telegram Bot API', 'WhatsApp Engine', 'QRIS Webhook', 'Voucher System'],
    url: 'https://bot.digitalworks.id',
    summary: {
      id: 'Sistem otomasi toko digital yang berjalan di WhatsApp (store list) dan Telegram (auto order sejak 26 November 2025).',
      en: 'Digital storefront automation running on WhatsApp (store list) and Telegram (auto order since November 26, 2025).',
    },
    metrics: [
      { value: '2', label: { id: 'Channel aktif (WA & TG)', en: 'Active channels (WA & TG)' } },
      { value: '24/7', label: { id: 'Auto order tanpa jeda', en: 'Non-stop auto order' } },
      { value: 'Discord', label: { id: 'Channel berikutnya', en: 'Next channel planned' } },
    ],
    story: {
      id: [
        {
          heading: 'Dua channel utama, satu alur transaksi rapi',
          body: 'Mendukung katalog stok, voucher diskon, pembatalan otomatis, dan verifikasi pembayaran QRIS real-time.',
        },
      ],
      en: [
        {
          heading: 'Two live channels, one unified order pipeline',
          body: 'Handles live stock, discount vouchers, auto-refunds, and real-time QRIS payment verification.',
        },
      ],
    },
  },
  {
    slug: 'ftvpay',
    title: 'FTVPay',
    cat: { id: 'Pembayaran QRIS · dalam pengembangan', en: 'QRIS payments · in development' },
    tone: 'wip',
    status: { id: 'Dalam pengembangan', en: 'In development' },
    year: '2026',
    role: { id: 'Proyek infrastruktur pembayaran QRIS', en: 'QRIS payment infrastructure project' },
    stack: ['QRIS', 'Webhook Dispatch', 'Merchant Ledger'],
    isIllustration: true,
    summary: {
      id: 'Proyek pembayaran yang berfokus pada alur QRIS. Saat ini masih berada di tahap pengembangan internal.',
      en: 'Payment project centered around QRIS checkout flows. Currently in internal development.',
    },
    metrics: [
      { value: 'QRIS', label: { id: 'Fokus metode pembayaran', en: 'Core payment focus' } },
      { value: 'WIP', label: { id: 'Status pengembangan', en: 'Development stage' } },
      { value: 'Internal', label: { id: 'Belum rilis ke publik', en: 'Not yet public' } },
    ],
    story: {
      id: [
        {
          heading: 'Kejujuran status sebelum rilis publik',
          body: 'FTVPay masih dalam tahap pengembangan internal dan belum berstatus payment gateway komersial berizin.',
        },
      ],
      en: [
        {
          heading: 'Transparent status prior to public release',
          body: 'FTVPay remains in active development and is not yet a licensed commercial payment gateway.',
        },
      ],
    },
  },
  {
    slug: 'studydate',
    title: 'StudyDate.id',
    cat: { id: 'Komunitas & networking mahasiswa', en: 'Student community & networking' },
    tone: 'beta',
    status: { id: 'Beta', en: 'Beta' },
    year: '2026',
    role: { id: 'Platform komunitas kampus', en: 'Campus community platform' },
    stack: ['Web Platform', 'Privacy Reveal Flow', 'Event Directory'],
    url: 'https://studydate.id',
    summary: {
      id: 'Ruang temu mahasiswa dan alumni Indonesia berbasis minat belajar dengan pembukaan identitas atas persetujuan bersama.',
      en: 'A networking space for Indonesian students and alumni centered around study interests with mutual consent identity reveal.',
    },
    metrics: [
      { value: 'Beta', label: { id: 'Status akses publik', en: 'Public access stage' } },
      { value: '8', label: { id: 'Kategori acara kampus', en: 'Campus event categories' } },
      { value: 'Consent', label: { id: 'Privasi identitas terjaga', en: 'Consent-first identity' } },
    ],
    story: {
      id: [
        {
          heading: 'Kenalan lewat minat dulu, identitas belakangan',
          body: 'Membantu mahasiswa mencari teman diskusi, rekan lomba, atau circle belajar tanpa tekanan sosial.',
        },
      ],
      en: [
        {
          heading: 'Connect on shared interests first, reveal identity later',
          body: 'Helps students and alumni find study partners, hackathon teammates, and campus circles.',
        },
      ],
    },
  },
  {
    slug: 'tmail',
    title: 'TMail (nama sementara)',
    cat: { id: 'Email sementara · direncanakan', en: 'Temporary email · planned' },
    tone: 'plan',
    status: { id: 'Direncanakan', en: 'Planned' },
    year: '2026+',
    role: { id: 'Layanan email sekali pakai', en: 'Disposable inbox service' },
    stack: ['SMTP/Inbound Relay', 'QR Sharing', 'Developer API'],
    isIllustration: true,
    summary: {
      id: 'Konsep layanan alamat email sementara untuk menjaga kotak masuk utama tetap bersih.',
      en: 'Planned disposable email utility designed to keep primary inboxes spam-free.',
    },
    metrics: [
      { value: 'Plan', label: { id: 'Status roadmap', en: 'Roadmap stage' } },
      { value: 'API', label: { id: 'Konsep integrasi dev', en: 'Planned dev API' } },
      { value: 'QR', label: { id: 'Berbagi alamat cepat', en: 'Quick address sharing' } },
    ],
    story: {
      id: [
        {
          heading: 'Masih di meja gambar dengan ruang eksplorasi',
          body: 'Fokus prototipenya mencakup pembuatan alamat instan, inbox real-time, forwarding selektif, dan QR sharing.',
        },
      ],
      en: [
        {
          heading: 'Still on the drawing board',
          body: 'Early concepts include instant disposable addresses, live inbox streaming, selective forwarding, and QR sharing.',
        },
      ],
    },
  },
];

export const TIMELINE_MOMENTS: TimelineMoment[] = [
  {
    d: 0,
    dateStr: { id: '14 Mei 2022', en: '14 May 2022' },
    title: { id: 'Tempest Tunnel muncul', en: 'Tempest Tunnel appears' },
    fact: {
      id: 'Baris pertama dari apa yang kini menjadi Digital Works. Hari pertama dari semua yang ada di bawah.',
      en: 'The first line of what is now Digital Works. Day one of everything that followed.',
    },
  },
  {
    d: 222,
    dateStr: { id: '22 Des 2022', en: '22 Dec 2022' },
    title: { id: 'Digital Works Solutions dibuka', en: 'Digital Works Solutions opens' },
    fact: {
      id: 'Lini jasa mulai menerima pekerjaan, masih sebagai proyek, belum perusahaan.',
      en: 'The services arm begins taking client work, still operating as a project before incorporation.',
    },
  },
  {
    d: 827,
    dateStr: { id: '18 Agu 2024', en: '18 Aug 2024' },
    title: { id: 'Digital Works Studio resmi berdiri', en: 'Digital Works Studio incorporated' },
    fact: {
      id: 'Badan hukum di Bogor, Jawa Barat. Sejak titik ini Digital Works resmi jadi perusahaan.',
      en: 'Legal entity incorporated in Bogor, West Java. From this point on, Digital Works is officially a company.',
    },
  },
  {
    d: 1067,
    dateStr: { id: '15 Apr 2025', en: '15 Apr 2025' },
    title: { id: 'Syamxuanify jadi partner', en: 'Syamxuanify joins as partner' },
    fact: {
      id: 'Produk digital dan akun premium. Kelak ikut menjalankan Premiumify.',
      en: 'Digital products and premium accounts. Later co-operates Premiumify.',
    },
  },
  {
    d: 1273,
    dateStr: { id: '7 Nov 2025', en: '7 Nov 2025' },
    title: { id: 'Premiumify berdiri', en: 'Premiumify launches' },
    fact: {
      id: 'Produk digital dan commerce, kini salah satu brand yang aktif.',
      en: 'Digital products & commerce brand, now one of our active pillars.',
    },
  },
  {
    d: 1292,
    dateStr: { id: '26 Nov 2025', en: '26 Nov 2025' },
    title: { id: 'Lini auto order Telegram Digital Works Assistant dimulai', en: 'Digital Works Assistant Telegram auto-order starts' },
    fact: {
      id: 'Menyusul bot store list WhatsApp. Sekarang bot berjalan di dua channel.',
      en: 'Following the WhatsApp store-list bot. Now running across both channels.',
    },
  },
  {
    d: 1482,
    dateStr: { id: '4 Jun 2026', en: '4 Jun 2026' },
    title: { id: 'Fusion VPN Ecosystem berakhir', en: 'Fusion VPN Ecosystem ends' },
    fact: {
      id: 'Layanan produk yang memulai semuanya resmi berakhir. Digital Works tetap jalan.',
      en: 'The founding VPN line formally retires. Digital Works continues moving forward.',
    },
  },
  {
    d: 1495,
    dateStr: { id: '17 Jun 2026', en: '17 Jun 2026' },
    title: { id: 'Hadyva Interior jadi partner', en: 'Hadyva Interior becomes a partner' },
    fact: { id: 'PT Hadyva Karya Sejahtera.', en: 'PT Hadyva Karya Sejahtera.' },
  },
  {
    d: 1524,
    dateStr: { id: '16 Jul 2026', en: '16 Jul 2026' },
    title: { id: 'TRUSTARY STORE jadi partner', en: 'TRUSTARY STORE becomes a partner' },
    fact: {
      id: 'Momen bertanggal paling baru di linimasa ini.',
      en: 'The latest dated milestone in this timeline.',
    },
  },
];

export const TIMELINE_CHAPTERS: TimelineChapter[] = [
  {
    yr: '2022',
    title: { id: 'Awalnya sebuah proyek', en: 'Started as a project' },
    org: { id: 'Dari Tempest Tunnel ke Fusion Tempest', en: 'From Tempest Tunnel to Fusion Tempest' },
    body: {
      id: 'Tempest Tunnel muncul pada 14 Mei 2022 lalu berkembang menjadi Tempest VPN, kemudian Fusion Tempest. Aktivitas usaha tercatat pada September, dan Digital Works Solutions dibuka pada 22 Desember 2022.',
      en: 'Tempest Tunnel appeared on May 14, 2022 and grew into Tempest VPN, then Fusion Tempest. Commercial activity picked up in September, and Digital Works Solutions opened on December 22, 2022.',
    },
    tags: {
      id: ['Tempest Tunnel', 'Fusion Tempest', 'Digital Works Solutions'],
      en: ['Tempest Tunnel', 'Fusion Tempest', 'Digital Works Solutions'],
    },
  },
  {
    yr: '2024',
    title: { id: 'Resmi menjadi perusahaan', en: 'Officially a company' },
    org: { id: 'Digital Works Studio', en: 'Digital Works Studio' },
    body: {
      id: 'Pada 18 Agustus 2024, Digital Works Studio resmi berdiri sebagai badan hukum di Bogor, Jawa Barat, menjadi perusahaan di balik brand Digital Works.',
      en: 'On August 18, 2024, Digital Works Studio was officially incorporated in Bogor, West Java as the legal company behind Digital Works.',
    },
    tags: { id: ['Bogor', 'Badan hukum'], en: ['Bogor', 'Legal entity'] },
  },
  {
    yr: '2025',
    title: { id: 'Melangkah lebih jauh dari VPN', en: 'Stepping beyond VPN' },
    org: { id: 'Commerce & otomasi', en: 'Commerce & automation' },
    body: {
      id: 'Digital Works Solutions mulai menangani integrasi AI dan AI workflow. Premiumify berdiri pada 7 November 2025, lalu Digital Works Assistant menyusul di akhir bulan, diawali bot store list WhatsApp sebelum lini auto order Telegram dimulai pada 26 November.',
      en: 'Digital Works Solutions began handling AI integration and workflows. Premiumify launched on November 7, 2025, followed by Digital Works Assistant later that month across WhatsApp and Telegram auto-order on November 26.',
    },
    tags: {
      id: ['Premiumify', 'Digital Works Assistant', 'Layanan AI'],
      en: ['Premiumify', 'Digital Works Assistant', 'AI Services'],
    },
  },
  {
    yr: '2026',
    title: { id: 'Membangun babak berikutnya', en: 'Building the next chapter' },
    org: { id: 'Platform, pembayaran, AI', en: 'Platforms, payments, AI' },
    body: {
      id: 'Fusion VPN Ecosystem resmi berakhir pada 4 Juni 2026. Digital Works terus jalan: StudyDate.id membuka beta, FTVPay masuk tahap pengembangan, TMail mulai dieksplorasi, dan partner baru bergabung di bulan Juni dan Juli.',
      en: 'Fusion VPN Ecosystem formally retired on June 4, 2026. Digital Works keeps shipping: StudyDate.id enters public beta, FTVPay enters development, TMail is explored, and new partners join in June and July.',
    },
    tags: {
      id: ['StudyDate.id', 'FTVPay', 'TMail', 'VPN berakhir'],
      en: ['StudyDate.id', 'FTVPay', 'TMail', 'VPN sunset'],
    },
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'jundy',
    name: 'Muhammad Jundy Rabbani, S.Kom.',
    role: 'Founder & CEO',
    hairColor: '#1a2234',
    shirtColor: '#0d6cd7',
    smileStyle: 'confident',
  },
  {
    id: 'arya',
    name: 'Arya Isnaidi, S.Kom.',
    role: 'Co-Founder & Co-CEO',
    hairColor: '#1f293d',
    shirtColor: '#1b3a6e',
    glasses: true,
    smileStyle: 'bright',
  },
  {
    id: 'dini',
    name: 'Dini Mufidah',
    role: 'CFO',
    hairColor: '#1f293d',
    shirtColor: '#2d76d8',
    hijab: true,
    smileStyle: 'warm',
  },
  {
    id: 'syamil',
    name: 'Faturrahman Syamil',
    role: 'CMO',
    hairColor: '#272f42',
    shirtColor: '#0f2247',
    smileStyle: 'bright',
  },
  {
    id: 'faisal',
    name: 'Muhamad Faisal',
    role: 'Creative Media Associate',
    hairColor: '#1c2436',
    shirtColor: '#3a7ce0',
    smileStyle: 'calm',
  },
  {
    id: 'fauzi',
    name: 'Muhammad Fauzi',
    role: 'Business Development Associate',
    hairColor: '#232c40',
    shirtColor: '#154488',
    smileStyle: 'warm',
  },
  {
    id: 'winahyu',
    name: 'Winahyu Fajar Pamungkas',
    role: 'Financial Support Partner',
    hairColor: '#1c2230',
    shirtColor: '#2b5ea8',
    glasses: true,
    smileStyle: 'calm',
  },
];

export const PARTNERS: PartnerItem[] = [
  {
    name: 'Dataktif',
    url: 'https://farrelberwyn.github.io/Dataktif-Learn/',
    image: '/assets/partners/dataktif.webp',
    note: { id: 'Partner ekosistem digital', en: 'Digital ecosystem partner' },
  },
  {
    name: 'Jasamall',
    image: '/assets/partners/jasamall.webp',
    note: { id: 'Partner ekosistem digital', en: 'Digital ecosystem partner' },
  },
  {
    name: 'Faster Indo Asia',
    note: { id: 'Partner ekosistem digital', en: 'Digital ecosystem partner' },
  },
  {
    name: 'BikinVideo',
    url: 'https://bikinvideo.com/',
    image: '/assets/partners/bikinvideo.webp',
    note: { id: 'Partner ekosistem digital', en: 'Digital ecosystem partner' },
  },
  {
    name: 'Zanzirangi House',
    url: 'https://zanzirangi-house.vercel.app/',
    image: '/assets/partners/zanzirangi.webp',
    note: { id: 'Partner ekosistem digital', en: 'Digital ecosystem partner' },
  },
  {
    name: 'Senyuman',
    url: 'https://farrelberwyn.github.io/Senyuman/',
    image: '/assets/partners/senyuman.webp',
    note: { id: 'Partner ekosistem digital', en: 'Digital ecosystem partner' },
  },
  {
    name: 'Elegan Makmur Suksestama',
    note: { id: 'Partner ekosistem digital', en: 'Digital ecosystem partner' },
  },
  {
    name: 'Darel Energi Indonesia',
    note: { id: 'Partner ekosistem digital', en: 'Digital ecosystem partner' },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    key: 'discovery',
    title: { id: 'Discovery', en: 'Discovery' },
    subtitle: { id: 'Riset & Kebutuhan', en: 'Scope & Strategy' },
    desc: {
      id: 'Memahami tujuan bisnis, karakter audiens, struktur konten, serta ruang lingkup fitur website yang paling berdampak.',
      en: 'Understanding your business goals, target audience, content structure, and the website scope that creates real impact.',
    },
  },
  {
    num: '02',
    key: 'design',
    title: { id: 'Design', en: 'Design' },
    subtitle: { id: 'UI/UX & Identitas', en: 'UI/UX & Identity' },
    desc: {
      id: 'Menyusun wireframe dan desain antarmuka modern yang sesuai identitas brand agar pengunjung langsung percaya.',
      en: 'Crafting wireframes and modern visual interfaces tailored to your brand identity to build immediate trust.',
    },
  },
  {
    num: '03',
    key: 'development',
    title: { id: 'Development', en: 'Development' },
    subtitle: { id: 'Build & Optimasi', en: 'Engineering & QA' },
    desc: {
      id: 'Membangun halaman dengan kode yang bersih, cepat diakses, responsif di seluruh perangkat, SEO-ready, dan teruji.',
      en: 'Building with clean code, fast loading performance, cross-device responsiveness, SEO readiness, and thorough QA.',
    },
  },
  {
    num: '04',
    key: 'launch',
    title: { id: 'Launch', en: 'Launch' },
    subtitle: { id: 'Rilis & Dukungan', en: 'Go Live & Support' },
    desc: {
      id: 'Publikasi ke domain utama, serah terima panduan pengelolaan, serta dukungan maintenance dan pengembangan lanjutan.',
      en: 'Deploying to your primary domain, handover training, and ongoing maintenance plus future feature support.',
    },
  },
];

export const FAQS: FaqItem[] = [
  {
    q: {
      id: 'Apa itu Digital Works Studio?',
      en: 'What is Digital Works Studio?',
    },
    a: {
      id: 'Digital Works Studio adalah studio pengembangan website dan solusi digital profesional yang membantu bisnis membangun kehadiran online yang modern, kredibel, cepat diakses, dan berorientasi pada pertumbuhan nyata.',
      en: 'Digital Works Studio is a web development and digital solutions agency helping businesses establish a modern, credible, fast, and growth-focused online presence.',
    },
  },
  {
    q: {
      id: 'Layanan website apa saja yang tersedia?',
      en: 'What website services do you offer?',
    },
    a: {
      id: 'Kami menyediakan pembuatan Website Profil Perusahaan, Website Bisnis, Landing Page promosi, Toko Online / E-Commerce, Pengembangan Website Custom & Marketplace, serta Layanan Pembaruan (Revamp) & Maintenance Website.',
      en: 'We build Company Profile Websites, Business Websites, high-converting Landing Pages, Online Stores / E-Commerce, Custom Websites & Marketplaces, plus Website Revamp & Maintenance.',
    },
  },
  {
    q: {
      id: 'Berapa biaya pembuatan website?',
      en: 'How much does a website cost?',
    },
    a: {
      id: 'Biaya menyesuaikan ruang lingkup, kompleksitas desain, serta fitur yang dibutuhkan bisnis Anda. Setelah konsultasi singkat mengenai kebutuhan proyek, kami menyusun estimasi biaya yang transparan tanpa biaya tersembunyi.',
      en: 'Pricing depends on project scope, design complexity, and required features. After a brief consultation, we provide a transparent cost breakdown with no hidden fees.',
    },
  },
  {
    q: {
      id: 'Berapa lama proses pembuatan website?',
      en: 'How long does it take to build a website?',
    },
    a: {
      id: 'Untuk Landing Page atau Website Profil standar biasanya selesai dalam 7–14 hari kerja setelah materi siap. Website Bisnis atau fitur custom umumnya membutuhkan 2–5 minggu tergantung kompleksitas modulnya.',
      en: 'Standard Landing Pages or Company Profile websites typically take 7–14 business days once content is ready. Business Websites or custom platforms usually take 2–5 weeks depending on complexity.',
    },
  },
  {
    q: {
      id: 'Apakah desain website bisa disesuaikan dengan brand saya?',
      en: 'Can the website design be tailored to my brand?',
    },
    a: {
      id: 'Tentu. Seluruh desain disusun menyesuaikan identitas visual brand Anda—mulai dari palet warna, tipografi, gaya tata letak, hingga komponen interaktif—bukan sekadar template generik yang sama dengan kompetitor.',
      en: 'Yes. Every layout, color palette, typographic hierarchy, and interactive component is tailored to your brand identity rather than using a generic cookie-cutter template.',
    },
  },
  {
    q: {
      id: 'Apakah website bisa saya edit sendiri setelah selesai?',
      en: 'Can I edit the website content myself after launch?',
    },
    a: {
      id: 'Bisa. Kami dapat menyertakan panel manajemen konten (CMS) atau panduan pengelolaan yang praktis sehingga tim Anda dapat memperbarui teks, gambar, produk, maupun artikel secara mandiri dengan mudah.',
      en: 'Yes. We can integrate a user-friendly CMS and provide clear handover guidance so your team can update copy, images, products, or articles independently.',
    },
  },
  {
    q: {
      id: 'Apakah website sudah mobile-friendly dan SEO-ready?',
      en: 'Are your websites mobile-friendly and SEO-ready?',
    },
    a: {
      id: 'Ya. Setiap website dibangun dengan pendekatan responsive-first agar tampil rapi di ponsel, tablet, maupun desktop, disertai struktur heading semantik, meta tag SEO, performa cepat, dan indeksasi yang bersih.',
      en: 'Yes. Every build is responsive across mobile, tablet, and desktop, backed by semantic HTML headings, clean metadata, fast asset loading, and search-friendly architecture.',
    },
  },
  {
    q: {
      id: 'Apakah Digital Works menerima maintenance dan pengembangan lanjutan?',
      en: 'Do you provide ongoing maintenance and feature updates?',
    },
    a: {
      id: 'Ya. Kami menyediakan layanan pemeliharaan rutin, pembaruan keamanan, optimasi kecepatan, pencadangan data, serta penambahan halaman atau fitur baru seiring perkembangan bisnis Anda.',
      en: 'Yes. We offer ongoing maintenance, security updates, speed optimization, backups, and iterative feature expansions as your business scales.',
    },
  },
  {
    q: {
      id: 'Apakah saya bisa menggunakan domain dan hosting sendiri?',
      en: 'Can I use my own domain and hosting?',
    },
    a: {
      id: 'Bisa. Jika Anda sudah memiliki domain atau server hosting sendiri, tim kami siap melakukan deploy langsung ke infrastruktur Anda—atau membantu menyiapkan domain dan hosting baru atas nama bisnis Anda.',
      en: 'Absolutely. We can deploy directly to your existing domain and hosting/server, or assist with setting up a dedicated domain and hosting registered under your business name.',
    },
  },
  {
    q: {
      id: 'Bagaimana cara memulai kerja sama atau konsultasi?',
      en: 'How do I start a consultation or project?',
    },
    a: {
      id: 'Anda cukup memilih topik kebutuhan melalui Digital Works Assistant di bagian Kontak, atau langsung menghubungi kami via WhatsApp dan email. Kami akan menjadwalkan diskusi singkat untuk memetakan solusi terbaik.',
      en: 'Simply pick your project type in the Digital Works Assistant below or reach us directly via WhatsApp or email. We will map out the right scope and timeline together.',
    },
  },
  {
    q: {
      id: 'Apakah tersedia garansi atau dukungan revisi setelah website jadi?',
      en: 'Do you include revisions and a post-launch warranty?',
    },
    a: {
      id: 'Setiap proyek mencakup sesi revisi desain terstruktur selama proses pengerjaan serta masa garansi teknis setelah rilis untuk memastikan seluruh fungsi dan tampilan berjalan tanpa kendala.',
      en: 'Every project includes structured design revision rounds during delivery and a post-launch technical warranty to ensure every page and feature runs smoothly.',
    },
  },
  {
    q: {
      id: 'Bagaimana sistem pembayaran untuk proyek website?',
      en: 'How does the payment schedule work?',
    },
    a: {
      id: 'Pembayaran dilakukan secara bertahap dan aman: uang muka (DP) di awal saat ruang lingkup disepakati, serta pelunasan setelah website selesai diuji dan siap dipublikasikan ke domain utama Anda.',
      en: 'Payments are structured cleanly in milestones: an initial down payment once scope is agreed, followed by final settlement after full testing and launch readiness.',
    },
  },
];

export const KABAR_POSTS: KabarPost[] = [
  {
    slug: 'tutup-era-vpn-fokus-software',
    date: { id: '4 Juni 2026', en: '4 June 2026' },
    tag: { id: 'Pengumuman', en: 'Announcement' },
    title: {
      id: 'Menutup Fusion VPN Ecosystem dengan rapi, dan bab baru Digital Works',
      en: 'Closing Fusion VPN Ecosystem cleanly, and Digital Works’s next chapter',
    },
    excerpt: {
      id: 'Setelah lebih dari empat tahun sejak Tempest Tunnel lahir di Mei 2022, lini VPN resmi pensiun agar fokus penuh beralih ke platform, bot, dan AI.',
      en: 'Over four years after Tempest Tunnel began in May 2022, our VPN line retires so we can focus fully on platforms, bots, and AI.',
    },
    body: {
      id: [
        'Pada 4 Juni 2026, seluruh layanan di bawah Fusion VPN Ecosystem—termasuk Fusion Tempest VPN—resmi dihentikan. Keputusan ini bukan langkah mundur, melainkan penyederhanaan fokus perusahaan.',
        'Selama empat tahun perjalanannya, aplikasi tersebut melewati lebih dari 10.000 unduhan di Google Play dan menjadi fondasi lahirnya Digital Works Studio.',
        'Kini seluruh energi rekayasa kami dicurahkan untuk Digital Works Solutions, Premiumify, Digital Works Assistant, beta StudyDate.id, serta proyek-proyek baru seperti FTVPay dan Lumbung.',
      ],
      en: [
        'On June 4, 2026, all services under Fusion VPN Ecosystem—including Fusion Tempest VPN—officially shut down. This is a deliberate focus shift rather than a step back.',
        'Over four years, the Android app passed 10,000+ Google Play installs and laid the groundwork for incorporating Digital Works Studio.',
        'Our engineering focus is now centered on Digital Works Solutions, Premiumify, Digital Works Assistant, StudyDate.id beta, and upcoming builds like FTVPay and Lumbung.',
      ],
    },
  },
  {
    slug: 'studydate-beta-komunitas-mahasiswa',
    date: { id: '12 Mei 2026', en: '12 May 2026' },
    tag: { id: 'Produk · Beta', en: 'Product · Beta' },
    title: {
      id: 'StudyDate.id membuka beta untuk mahasiswa dan alumni Indonesia',
      en: 'StudyDate.id opens public beta for Indonesian students and alumni',
    },
    excerpt: {
      id: 'Kenalan lewat minat belajar, circle kampus, dan agenda acara dulu—identitas asli tetap terjaga sampai kedua pihak sepakat.',
      en: 'Match through study interests, campus circles, and events first—real identities stay protected until mutual consent.',
    },
    body: {
      id: [
        'Kami meluncurkan StudyDate.id dalam status beta terbuka untuk membantu mahasiswa mencari teman belajar, partner lomba, dan komunitas kampus lintas jurusan.',
        'Berbeda dari media sosial terbuka, profil awal berfokus pada minat akademik, hobi, serta delapan kategori acara kampus tanpa langsung memajang identitas pribadi.',
      ],
      en: [
        'We launched StudyDate.id in open beta to help university students discover study buddies, competition teammates, and campus circles across majors.',
        'Instead of putting personal details upfront, profiles center on academic interests and eight campus event categories until both parties choose to connect.',
      ],
    },
  },
  {
    slug: 'premiumify-dan-otomasi-bot-dua-channel',
    date: { id: '26 November 2025', en: '26 November 2025' },
    tag: { id: 'Commerce & Bot', en: 'Commerce & Bot' },
    title: {
      id: 'Premiumify dan Digital Works Assistant kini aktif di Telegram dan WhatsApp',
      en: 'Premiumify and Digital Works Assistant now live across Telegram and WhatsApp',
    },
    excerpt: {
      id: 'Dari toko digital yang bisa dipesan otomatis tengah malam hingga katalog web PWA yang berjalan sinkron.',
      en: 'From automated late-night digital orders to a synchronized installable web storefront.',
    },
    body: {
      id: [
        'Setelah Premiumify meluncur pada 7 November 2025 bersama partner Syamxuanify, lini auto-order Telegram Digital Works Assistant resmi aktif pada 26 November 2025 melengkapi bot store list WhatsApp.',
        'Kombinasi ini memungkinkan pemilik toko digital memproses katalog, voucher, dan pembayaran QRIS secara otomatis 24 jam penuh.',
      ],
      en: [
        'Following Premiumify’s launch on November 7, 2025 with partner Syamxuanify, Digital Works Assistant’s Telegram auto-order line went live on November 26, complementing our WhatsApp store-list bot.',
        'Together they keep digital storefronts processing catalogs, vouchers, and QRIS checkouts automatically 24/7.',
      ],
    },
  },
];

export const MASCOT_LINES: Record<string, Record<Lang, string>> = {
  idle: { id: 'Colek aku kalau berani', en: 'Poke me if you dare' },
  hover: { id: 'Eh, ketahuan…', en: 'Oh, you found me…' },
  poke1: { id: 'Hehe, halo!', en: 'Hehe, hi!' },
  poke2: { id: 'Iya iya, aku di sini', en: "Yes yes, I'm here" },
  angry: { id: 'Udah dong, geli!', en: 'Okay, that tickles!' },
  tired: { id: 'zzz… scroll dong', en: 'zzz… try scrolling' },
  back: { id: 'Eh, udah balik!', en: "Oh, you're back!" },
};

export const SIGN_PHRASES: Record<Lang, string[]> = {
  id: ['Halo!', 'Butuh web?', 'Butuh bot?', 'Integrasi AI?', 'Yuk ngobrol'],
  en: ['Hello!', 'Need a web?', 'Need a bot?', 'AI workflow?', "Let's chat"],
};

export const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    handle: '@farrelberwyn',
    url: 'https://www.instagram.com/farrelberwyn/',
  },
  {
    name: 'TikTok',
    handle: '@farrelberwyn',
    url: 'https://www.tiktok.com/@farrelberwyn',
  },
  {
    name: 'YouTube',
    handle: '@tempestvpnofficial',
    url: 'https://www.youtube.com/@tempestvpnofficial',
  },
  {
    name: 'X',
    handle: '@Digital WorksVPN',
    url: 'https://x.com/Digital WorksVPN',
  },
  {
    name: 'Threads',
    handle: '@fusionifytempestore',
    url: 'https://www.threads.com/@fusionifytempestore',
  },
  {
    name: 'Facebook',
    handle: 'FusionTempestVPN',
    url: 'https://www.facebook.com/FusionTempestVPN/',
  },
  {
    name: 'Telegram',
    handle: '@federasitempest',
    url: 'https://t.me/federasitempest',
  },
  {
    name: 'LinkedIn',
    handle: 'Farrel Berwyn',
    url: 'https://www.linkedin.com/in/farrelberwyn/',
  },
  {
    name: 'GitHub',
    handle: '@Digital Works-ID',
    url: 'https://github.com/Digital Works-ID',
  },
  {
    name: 'Crunchbase',
    handle: 'Digital Works',
    url: 'https://www.crunchbase.com/organization/fusionify',
  },
];

export const MEDIA_KIT_COLORS = [
  { name: 'Fusion Cobalt', hex: '#0D6CD7', role: 'Primary / Brand Blue', darkText: false },
  { name: 'Deep Cobalt', hex: '#0261CD', role: 'Hover / Link Accent', darkText: false },
  { name: 'Sky Light', hex: '#539DE9', role: 'Dot / Highlights', darkText: true },
  { name: 'Ink Black', hex: '#0B0F1A', role: 'Borders / Headings', darkText: false },
  { name: 'Ice Surface', hex: '#EAF4FF', role: 'Surface / Tint', darkText: true },
  { name: 'Bogor Night', hex: '#071022', role: 'Dark / Footer Canvas', darkText: false },
];

export const UI_COPY = {
  id: {
    skip: 'Lewati ke konten',
    nav: {
      ecosystem: 'Solusi',
      works: 'Karya',
      journey: 'Proses',
      vision: 'Tentang',
      team: 'Tim',
      news: 'News',
      cta: "Let's Talk",
      ctaTitle: 'Konsultasi melalui WhatsApp',
      soundLabel: 'Suara',
      langSwitchLabel: 'Ganti ke bahasa Inggris (English)',
    },
    hero: {
      kicker: 'Ide bisnis Anda layak tampil lebih percaya diri.',
      line1: 'Website Profesional',
      line2: 'untuk Mengembangkan Bisnis Anda.',
      lead: 'Kami membantu bisnis membangun kehadiran digital melalui website modern, profesional, cepat, dan dirancang untuk menghasilkan peluang bisnis.',
      ctaPrimary: 'Konsultasi Gratis',
      ctaSecondary: 'Lihat Portfolio',
      meta: [
        { val: '2022', label: 'mulai sebagai proyek' },
        { val: '7', label: 'brand dan produk' },
        { val: '10K+', label: 'unduhan era VPN' },
      ],
      scrollHint: 'Gulir pelan-pelan',
      wipeSay: 'Yuk, kenalan sama solusi kami',
    },
    eco: {
      kicker: 'Solusi Digital',
      title: 'Satu bisnis, banyak solusi digital.',
      lead: 'Setiap bisnis punya kebutuhan berbeda. Kami menghadirkan solusi website yang dirancang sesuai tujuan bisnis Anda, mulai dari membangun brand, meningkatkan penjualan, hingga mengembangkan sistem digital yang lebih efisien.',
      readStory: 'Jelajahi Solusi',
      visitSite: 'Konsultasi',
      dragHint: 'geser!',
    },
    advantages: {
      kicker: 'Keunggulan Kami',
      title: 'Bukan sekadar website. Ini investasi untuk bisnis Anda.',
      lead: 'Kami membangun website yang tidak hanya menarik secara visual, tetapi juga dirancang untuk mendukung pertumbuhan bisnis, memperkuat brand, dan memberikan pengalaman terbaik bagi pelanggan.',
    },
    solutions: {
      kicker: 'Solusi',
      title: 'Kami menghadirkan solusi digital yang efektif',
      items: [
        {
          id: 'ui-ux',
          title: 'UI/UX Design',
          desc: 'Merancang antarmuka modern dan pengalaman pengguna (UX) yang intuitif untuk meningkatkan kenyamanan serta daya tarik produk digital.',
        },
        {
          id: 'graphic',
          title: 'Graphic Design',
          desc: 'Membuat elemen visual seperti logo, materi branding, tata letak halaman, serta aset pemasaran yang kuat dan konsisten.',
        },
        {
          id: 'web',
          title: 'Web Design',
          desc: 'Merancang dan mengembangkan website bisnis yang modern, responsif, cepat diakses, dan fungsional untuk menghasilkan peluang nyata.',
        },
        {
          id: 'motion',
          title: 'Motion & Interactive',
          desc: 'Menghadirkan animasi antarmuka interaktif, grafis bergerak, serta alur visual dinamis agar produk dan layanan tampil menonjol.',
        },
      ],
    },
    stats: {
      kicker: 'Angka',
      title: 'Angka yang bisa kami buktikan.',
      items: [
        {
          lab: 'Awal mula',
          val: 2022,
          suffix: '',
          title: 'Berawal dari proyek',
          desc: 'Tempest Tunnel, 14 Mei 2022. Baris pertama dari apa yang kini menjadi Digital Works.',
        },
        {
          lab: 'Legacy',
          val: 10,
          suffix: 'K+',
          title: 'Unduhan di Google Play',
          desc: 'Fusion Tempest VPN, sebelum era VPN ditutup pada Juni 2026.',
        },
        {
          lab: 'Kronologi brand',
          val: 7,
          suffix: '',
          title: 'Brand dan produk',
          desc: 'Dari Fusion Tempest VPN sampai TMail, masing-masing dengan status yang jujur.',
        },
        {
          lab: 'Otomasi',
          val: 2,
          suffix: '',
          title: 'Channel bot aktif',
          desc: 'Digital Works Assistant berjalan di WhatsApp dan Telegram. Discord menyusul.',
        },
        {
          lab: 'Kemitraan',
          val: 6,
          suffix: '',
          title: 'Partner aktif',
          desc: 'Dari server dan pembayaran sampai commerce digital: GRETONGERS.id, PT Raja Server Premium, Syamxuanify, Hadyva Interior, TRUSTARY STORE, dan AutoGoPay.',
        },
        {
          lab: 'AI',
          val: 2025,
          suffix: '',
          title: 'Layanan AI sejak',
          desc: 'Integrasi, asisten, dan workflow berbasis AI lewat Digital Works Solutions.',
        },
        {
          lab: 'Pendanaan',
          val: 0,
          suffix: '',
          title: 'Investor luar formal',
          desc: 'Bootstrapped dan didanai sendiri, dibangun satu proyek demi satu proyek.',
        },
      ],
    },
    serviceCatalog: {
      kicker: 'LAYANAN KAMI',
      title: 'Solusi Website untuk Berbagai Kebutuhan Usaha.',
      lead: 'Pilih layanan yang sesuai dengan kebutuhan bisnis Anda.',
    },
    works: {
      kicker: 'OUR WORKS',
      title: 'Produk, teknologi, dan inovasi yang kami bangun.',
      lead: 'Berbagai ide diwujudkan menjadi produk digital, platform web, aplikasi, sistem kecerdasan buatan, dan pengalaman teknologi interaktif.',
      illustrationBadge: 'Ilustrasi',
      cursorLabel: 'lihat',
      visitLive: 'Visit Live Site',
      filters: [
        { key: 'all', label: 'Semua Karya (9)' },
        { key: 'ai', label: 'AI & Machine Learning (3)' },
        { key: 'web', label: 'Web & Mobile Platforms (4)' },
        { key: 'brand', label: 'Brand & Creative Tech (2)' },
      ],
      cta: {
        kicker: 'HAVE A PROJECT IN MIND?',
        title: 'Punya ide yang ingin diwujudkan?',
        desc: 'Mari bangun sesuatu yang berdampak. Dari website profesional hingga sistem AI dan platform digital yang kompleks.',
        primary: "Let's Collaborate",
        secondary: 'Start Your Project',
      },
    },
    journey: {
      kicker: 'Perjalanan',
      title: 'Dari proyek kecil sampai jadi perusahaan.',
      hudLabel: 'Linimasa nyata',
      moment: 'Momen',
      of: 'dari',
      dayPrefix: 'Hari ke-',
      statusProject: 'Masih proyek',
      statusCompany: 'Sudah jadi PT',
      replay: 'Putar ulang',
      source:
        'Semua tanggal berasal dari catatan Digital Works sendiri, sama dengan yang tertulis di Perjalanan dan Tanya jawab. Hari ke- dihitung sejak Tempest Tunnel muncul pada 14 Mei 2022. Tidak ada angka perkiraan di sini.',
    },
    vision: {
      kicker: 'Visi & misi',
      title: 'Arah yang kami pegang.',
      visionLabel: 'Visi',
      visionText:
        'Menjadi perusahaan teknologi Indonesia yang tepercaya dalam mengubah ide menjadi produk dan solusi digital yang memberi nilai nyata bagi pengguna dan bisnis.',
      missionLabel: 'Misi',
      missions: [
        'Mengembangkan produk dan solusi digital yang berangkat dari kebutuhan pengguna dan permasalahan yang nyata.',
        'Memilih teknologi, pendekatan, dan skala pengembangan berdasarkan kebutuhan, bukan sekadar mengikuti tren.',
        'Membangun ekosistem produk dan layanan yang dapat tumbuh secara mandiri sekaligus saling memperkuat.',
        'Menerapkan inovasi, termasuk otomasi dan kecerdasan buatan (AI), secara bertanggung jawab dengan mengutamakan kemudahan penggunaan, keandalan, privasi, dan kemudahan pemeliharaan.',
      ],
    },
    team: {
      kicker: 'Tim',
      title: 'Orang-orang di balik Digital Works.',
    },
    partner: {
      kicker: 'Partner',
      title: 'Jalan bareng partner yang kami percaya.',
    },
    process: {
      kicker: 'Proses Kerja',
      title: 'Alur kerja yang terstruktur dan transparan.',
      lead: 'Empat tahapan jelas untuk memastikan website Anda selesai tepat waktu, rapi, dan sesuai tujuan bisnis.',
    },
    faq: {
      kicker: 'Tanya jawab',
      title: 'Yang sering ditanyakan.',
      subheadline: 'Hal-hal yang perlu Anda ketahui sebelum memulai proyek website bersama Digital Works Studio.',
      note: 'Masih bingung? Tanya langsung aja.',
      cta: 'Masih punya pertanyaan? Hubungi kami',
    },
    contact: {
      kicker: 'MARI BEKERJA SAMA',
      title: 'Siap Membuat Bisnis Anda Tampil Lebih Profesional?',
      lead: 'Ceritakan kebutuhan usaha Anda. Kami siap membantu mendiskusikan solusi website yang tepat, mulai dari profil usaha hingga halaman promosi.',
      orDirect: 'Kontak Resmi:',
      copy: 'Salin',
      copiedToast: 'Email disalin. Tinggal tempel ya!',
      locationLabel: 'Lokasi',
      locationValue: 'Indonesia',
      hoursLabel: 'Jam Layanan',
      hoursValue: 'Sesuai jadwal layanan',
      clockPrefix: 'Waktu layanan WIB',
      botTitle: 'Digital Works Assistant',
      botStatus: 'siap bantu susun brief proyek Anda',
      bot: {
        greet1: 'Halo! Saya Digeeks.',
        greet2: 'Website seperti apa yang sedang Anda butuhkan?',
        chips: ['Website Profil', 'Website Bisnis', 'Landing Page', 'Toko Online / E-Commerce', 'Custom / Revamp'],
        askName: 'Baik! Boleh tahu nama atau nama usaha Anda?',
        askMsg: 'Ceritakan singkat kebutuhan atau target website Anda.',
        namePh: 'Nama / nama usaha Anda',
        msgPh: 'Ceritakan singkat kebutuhan proyek…',
        send: 'Kirim',
        ready: 'Ringkasan konsultasi sudah siap. Pilih jalur pengiriman di bawah ini:',
        viaWa: 'Kirim via WhatsApp',
        viaMail: 'Kirim via email',
        done: 'Sudah dibuka di tab baru. Tim kami akan segera merespons!',
        restart: 'Mulai lagi',
        hello: 'Halo Digital Works Studio, saya',
        need: 'Kebutuhan',
      },
      jarHint: 'Sambil menunggu respons tim kami, lempar stiker di bawah ini. Klik untuk lempar, tarik untuk melempar ulang.',
      jarAdd: 'Tambah stiker',
    },
    dusk: {
      peekBubble: 'Makasih udah mampir!',
      caption: 'Indonesia, malam ini.',
    },
    footer: {
      desc: 'Website profesional untuk mengembangkan bisnis Anda.',
      subDesc: 'Solusi website modern, responsif, dan dirancang untuk pertumbuhan bisnis Anda.',
      colEcosystem: 'Layanan',
      colCompany: 'Perusahaan',
      colContact: 'Kontak',
      follow: 'Ikuti Digital Works',
      copyright: '© 2026 Digital Works Studio. Hak cipta dilindungi.',
      privacy: 'Kebijakan Privasi',
      terms: 'Syarat & Ketentuan',
      mediaKit: 'Media kit',
      toTop: 'Naik ke atas',
    },
  },
  en: {
    skip: 'Skip to content',
    nav: {
      ecosystem: 'Solutions',
      works: 'Works',
      journey: 'Process',
      vision: 'About',
      team: 'Team',
      news: 'News',
      cta: "Let's Talk",
      ctaTitle: 'Consult via WhatsApp',
      soundLabel: 'Sound',
      langSwitchLabel: 'Switch to Indonesian (Bahasa Indonesia)',
    },
    hero: {
      kicker: 'Your business idea deserves to show up with confidence.',
      line1: 'Professional Websites',
      line2: 'to Grow Your Business.',
      lead: 'We help businesses build a strong digital presence through modern, fast, conversion-focused websites.',
      ctaPrimary: 'Free Consultation',
      ctaSecondary: 'View Portfolio',
      meta: [
        { val: '2022', label: 'started as a project' },
        { val: '7', label: 'brands and products' },
        { val: '10K+', label: 'VPN era downloads' },
      ],
      scrollHint: 'Scroll slowly',
      wipeSay: 'Come meet our solutions',
    },
    eco: {
      kicker: 'Digital Solutions',
      title: 'One business, multiple digital solutions.',
      lead: 'Every business has distinct goals. We craft websites tailored to your objectives—from strengthening brand credibility and boosting sales to building efficient digital systems.',
      readStory: 'Explore Solution',
      visitSite: 'Consult',
      dragHint: 'drag!',
    },
    advantages: {
      kicker: 'Why Choose Us',
      title: 'More than a website. An investment for your business.',
      lead: 'We build websites that do more than look sharp—engineered to support business growth, elevate your brand, and deliver seamless customer experiences.',
    },
    solutions: {
      kicker: 'Solutions',
      title: 'We provide effective design solutions',
      items: [
        {
          id: 'ui-ux',
          title: 'UI/UX Design',
          desc: 'Focusing on user interface (UI) and user experience (UX) design to enhance the usability and accessibility of digital products & apps.',
        },
        {
          id: 'graphic',
          title: 'Graphic Design',
          desc: 'Creating visual elements such as logos, branding materials, page layout systems, & cohesive marketing collateral.',
        },
        {
          id: 'web',
          title: 'Web Design',
          desc: 'Designing and developing websites to ensure they look appealing, user-friendly, fast, and conversion-focused for your business.',
        },
        {
          id: 'motion',
          title: 'Motion & Interactive',
          desc: 'Creating animated graphics and lively interactive experiences for products & brands to stand out and convert better.',
        },
      ],
    },
    stats: {
      kicker: 'Numbers',
      title: 'Numbers we can stand behind.',
      items: [
        {
          lab: 'Origin',
          val: 2022,
          suffix: '',
          title: 'Started as a project',
          desc: 'Tempest Tunnel, May 14, 2022. The very first line of what became Digital Works.',
        },
        {
          lab: 'Legacy',
          val: 10,
          suffix: 'K+',
          title: 'Google Play installs',
          desc: 'Fusion Tempest VPN, prior to the VPN sunset in June 2026.',
        },
        {
          lab: 'Brand chronology',
          val: 7,
          suffix: '',
          title: 'Brands and products',
          desc: 'From Fusion Tempest VPN to TMail, each labeled with an honest status.',
        },
        {
          lab: 'Automation',
          val: 2,
          suffix: '',
          title: 'Active bot channels',
          desc: 'Digital Works Assistant runs on WhatsApp and Telegram. Discord up next.',
        },
        {
          lab: 'Partnerships',
          val: 6,
          suffix: '',
          title: 'Active partners',
          desc: 'From servers and payments to digital commerce: GRETONGERS.id, PT Raja Server Premium, Syamxuanify, Hadyva Interior, TRUSTARY STORE, and AutoGoPay.',
        },
        {
          lab: 'AI',
          val: 2025,
          suffix: '',
          title: 'AI services since',
          desc: 'Integrations, assistants, and AI-powered workflows via Digital Works Solutions.',
        },
        {
          lab: 'Funding',
          val: 0,
          suffix: '',
          title: 'Formal outside investors',
          desc: 'Bootstrapped and self-funded, built one project at a time.',
        },
      ],
    },
    serviceCatalog: {
      kicker: 'OUR SERVICES',
      title: 'Website Solutions for Every Business Need.',
      lead: 'Choose the service that best matches your business goals.',
    },
    works: {
      kicker: 'OUR WORKS',
      title: 'Products, technology, and innovations we build.',
      lead: 'Ideas transformed into digital products, web platforms, mobile apps, AI systems, and interactive technology experiences.',
      illustrationBadge: 'Illustration',
      cursorLabel: 'view',
      visitLive: 'Visit Live Site',
      filters: [
        { key: 'all', label: 'All Works (9)' },
        { key: 'ai', label: 'AI & Machine Learning (3)' },
        { key: 'web', label: 'Web & Mobile Platforms (4)' },
        { key: 'brand', label: 'Brand & Creative Tech (2)' },
      ],
      cta: {
        kicker: 'HAVE A PROJECT IN MIND?',
        title: 'Have an idea you want to build?',
        desc: 'Let us build something impactful—from professional websites to AI systems and complex digital platforms.',
        primary: "Let's Collaborate",
        secondary: 'Start Your Project',
      },
    },
    journey: {
      kicker: 'Journey',
      title: 'From a small project into a real company.',
      hudLabel: 'Real timeline',
      moment: 'Moment',
      of: 'of',
      dayPrefix: 'Day ',
      statusProject: 'Still a project',
      statusCompany: 'Incorporated PT',
      replay: 'Replay',
      source:
        'Every date comes from Digital Works’s own records, matching Journey and FAQ. Day count starts from Tempest Tunnel on 14 May 2022. Zero estimates.',
    },
    vision: {
      kicker: 'Vision & mission',
      title: 'The direction we hold.',
      visionLabel: 'Vision',
      visionText:
        'To become a trusted Indonesian technology company turning ideas into digital products and solutions that deliver real value for users and businesses.',
      missionLabel: 'Mission',
      missions: [
        'Develop digital products and solutions grounded in real user needs and concrete problems.',
        'Choose technology, architecture, and build scale based on actual needs rather than passing hype.',
        'Grow an ecosystem of products and services that stand strong independently while reinforcing one another.',
        'Apply innovation—including automation and AI—responsibly with usability, reliability, privacy, and maintainability first.',
      ],
    },
    team: {
      kicker: 'Team',
      title: 'The people behind Digital Works.',
    },
    partner: {
      kicker: 'Partners',
      title: 'Walking alongside partners we trust.',
    },
    process: {
      kicker: 'Work Process',
      title: 'A structured, transparent workflow.',
      lead: 'Four clear stages to ensure your website launches on schedule, refined, and aligned with business goals.',
    },
    faq: {
      kicker: 'FAQ',
      title: 'Frequently asked questions.',
      subheadline: 'Everything you need to know before starting a website project with Digital Works Studio.',
      note: 'Still curious? Ask us directly.',
      cta: 'Still have questions? Contact us',
    },
    contact: {
      kicker: "LET'S WORK TOGETHER",
      title: 'Ready to Make Your Business Look More Professional?',
      lead: 'Tell us about your business needs. We are ready to help discuss the right website solution, from company profile to promotional landing pages.',
      orDirect: 'Official Contacts:',
      copy: 'Copy',
      copiedToast: 'Email copied. Ready to paste!',
      locationLabel: 'Location',
      locationValue: 'Indonesia',
      hoursLabel: 'Service Hours',
      hoursValue: 'During service hours',
      clockPrefix: 'Local time (WIB)',
      botTitle: 'Digital Works Assistant',
      botStatus: 'ready to help structure your brief',
      bot: {
        greet1: "Hi! I'm Digeeks.",
        greet2: 'What kind of website are you looking to build?',
        chips: ['Company Profile', 'Business Website', 'Landing Page', 'E-Commerce Store', 'Custom / Revamp'],
        askName: 'Got it! What is your name or company name?',
        askMsg: 'Share a brief overview of your website goals.',
        namePh: 'Your name / company',
        msgPh: 'Briefly describe your project…',
        send: 'Send',
        ready: 'Your project brief is ready. Choose where to send it:',
        viaWa: 'Send via WhatsApp',
        viaMail: 'Send via email',
        done: "Opened in a new tab. We'll respond shortly!",
        restart: 'Start over',
        hello: "Hello Digital Works Studio, I'm",
        need: 'Project Need',
      },
      jarHint: 'While waiting for a reply, play with stickers below. Click to toss, drag to fling.',
      jarAdd: 'Add sticker',
    },
    dusk: {
      peekBubble: 'Thanks for dropping by!',
      caption: 'Indonesia, tonight.',
    },
    footer: {
      desc: 'Professional websites to grow your business.',
      subDesc: 'Modern, responsive web solutions crafted for sustainable business growth.',
      colEcosystem: 'Services',
      colCompany: 'Company',
      colContact: 'Contact',
      follow: 'Follow Digital Works',
      copyright: '© 2026 Digital Works Studio. All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      mediaKit: 'Media kit',
      toTop: 'Back to top',
    },
  },
} as const;
