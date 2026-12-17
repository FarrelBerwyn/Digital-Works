import React from 'react';
import { TeamMember } from '../data/fusionifyData';

export const TeamAvatarSvg: React.FC<{ member: TeamMember }> = ({ member }) => {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id={`bg-${member.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#eaf4ff" />
          <stop offset="100%" stopColor="#cfe5ff" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#bg-${member.id})`} />
      {/* Soft radial glow */}
      <circle cx="100" cy="95" r="76" fill="#ffffff" opacity="0.55" />

      {/* Shoulders */}
      <path
        d="M35 200c5-38 28-56 65-56s60 18 65 56z"
        fill={member.shirtColor}
        stroke="#0b0f1a"
        strokeWidth="4"
      />
      <path d="M84 144l16 18 16-18" fill="#ffffff" stroke="#0b0f1a" strokeWidth="3" strokeLinejoin="round" />

      {/* Neck */}
      <rect x="86" y="122" width="28" height="26" rx="10" fill="#fde2d4" stroke="#0b0f1a" strokeWidth="3.5" />

      {/* Hijab Back if applicable */}
      {member.hijab && (
        <path
          d="M44 108c0-42 24-66 56-66s56 24 56 66c0 24-8 44-20 56H64c-12-12-20-32-20-56z"
          fill="#2d76d8"
          stroke="#0b0f1a"
          strokeWidth="4"
        />
      )}

      {/* Ears */}
      {!member.hijab && (
        <g fill="#fde2d4" stroke="#0b0f1a" strokeWidth="3.5">
          <circle cx="55" cy="98" r="9" />
          <circle cx="145" cy="98" r="9" />
        </g>
      )}

      {/* Head */}
      <rect
        x="57"
        y="52"
        width="86"
        height="82"
        rx="38"
        fill="#ffece1"
        stroke="#0b0f1a"
        strokeWidth="4"
      />

      {/* Blush */}
      <ellipse cx="75" cy="108" rx="8" ry="4" fill="#ffb6b6" opacity="0.7" />
      <ellipse cx="125" cy="108" rx="8" ry="4" fill="#ffb6b6" opacity="0.7" />

      {/* Eyes */}
      <circle cx="81" cy="95" r="5.5" fill="#0b0f1a" />
      <circle cx="79" cy="93" r="1.8" fill="#ffffff" />
      <circle cx="119" cy="95" r="5.5" fill="#0b0f1a" />
      <circle cx="117" cy="93" r="1.8" fill="#ffffff" />

      {/* Glasses */}
      {member.glasses && (
        <g fill="none" stroke="#0b0f1a" strokeWidth="3.2">
          <rect x="66" y="83" width="28" height="22" rx="6" fill="#0d6cd7" fillOpacity="0.1" />
          <rect x="106" y="83" width="28" height="22" rx="6" fill="#0d6cd7" fillOpacity="0.1" />
          <path d="M94 93h12" />
        </g>
      )}

      {/* Smile */}
      {member.smileStyle === 'bright' ? (
        <path
          d="M88 112c6 10 18 10 24 0z"
          fill="#e67171"
          stroke="#0b0f1a"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M89 113c6 7 16 7 22 0"
          fill="none"
          stroke="#0b0f1a"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      )}

      {/* Hair or Hijab Front */}
      {member.hijab ? (
        <path
          d="M52 96c2-32 22-50 48-50s46 18 48 50c-14-14-30-22-48-22s-34 8-48 22z"
          fill="#539de9"
          stroke="#0b0f1a"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M52 90c-2-32 20-52 48-52s50 20 48 52c-6-16-14-24-24-26-8 8-18 11-28 11-12 0-22-4-29-11-7 4-12 12-15 26z"
          fill={member.hairColor}
          stroke="#0b0f1a"
          strokeWidth="3.8"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
};

export const ProjectCoverSvg: React.FC<{ slug: string }> = ({ slug }) => {
  switch (slug) {
    case 'fusion-tempest-vpn':
      return (
        <svg viewBox="0 0 800 424" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="vpn-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#071022" />
              <stop offset="100%" stopColor="#132e63" />
            </linearGradient>
          </defs>
          <rect width="800" height="424" fill="url(#vpn-bg)" />
          <circle cx="620" cy="212" r="240" fill="#0d6cd7" opacity="0.16" />
          <path d="M0 320Q200 250 400 310T800 280V424H0Z" fill="#0d6cd7" opacity="0.22" />
          {/* Phone UI mockup */}
          <rect x="275" y="42" width="250" height="360" rx="34" fill="#0b1836" stroke="#539de9" strokeWidth="4" />
          <circle cx="400" cy="185" r="68" fill="#0d6cd7" stroke="#9ed0ff" strokeWidth="4" />
          <path d="M400 142l32 16v26c0 22-14 38-32 45-18-7-32-23-32-45v-26l32-16z" fill="#ffffff" />
          <rect x="332" y="280" width="136" height="28" rx="14" fill="#1d3668" />
          <text x="400" y="299" textAnchor="middle" fill="#9ed0ff" fontFamily="'Exo 2', sans-serif" fontWeight="700" fontSize="14">
            10K+ INSTALLS · 2022–2026
          </text>
          <circle cx="145" cy="140" r="18" fill="#539de9" opacity="0.4" />
          <circle cx="660" cy="120" r="24" fill="#539de9" opacity="0.3" />
          <path d="M163 140l112 45M525 185l115-55" stroke="#539de9" strokeDasharray="6 6" strokeWidth="2.5" opacity="0.6" />
        </svg>
      );

    case 'fusionify-solutions':
      return (
        <svg viewBox="0 0 800 424" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="800" height="424" fill="#eaf4ff" />
          <rect x="64" y="46" width="672" height="332" rx="24" fill="#ffffff" stroke="#0b0f1a" strokeWidth="4" />
          <rect x="64" y="46" width="672" height="46" rx="24" fill="#0d6cd7" />
          <rect x="64" y="72" width="672" height="20" fill="#0d6cd7" />
          <circle cx="96" cy="69" r="7" fill="#ffffff" opacity="0.9" />
          <circle cx="120" cy="69" r="7" fill="#9ed0ff" />
          <circle cx="144" cy="69" r="7" fill="#7cf2a6" />
          <rect x="98" y="122" width="270" height="218" rx="16" fill="#f7fbff" stroke="#0b0f1a" strokeWidth="3" />
          <rect x="122" y="148" width="120" height="14" rx="7" fill="#0d6cd7" />
          <rect x="122" y="176" width="210" height="12" rx="6" fill="#b9d7f7" />
          <rect x="122" y="198" width="180" height="12" rx="6" fill="#b9d7f7" />
          <rect x="122" y="238" width="140" height="42" rx="21" fill="#0d6cd7" stroke="#0b0f1a" strokeWidth="3" />
          <text x="192" y="264" textAnchor="middle" fill="#ffffff" fontFamily="'Afacad Flux', sans-serif" fontWeight="800" fontSize="17">
            AI + Custom Web
          </text>
          {/* Workflow nodes */}
          <rect x="404" y="124" width="136" height="66" rx="14" fill="#ffe9a8" stroke="#0b0f1a" strokeWidth="3" />
          <text x="472" y="162" textAnchor="middle" fill="#0b0f1a" fontFamily="'Exo 2', sans-serif" fontWeight="800" fontSize="16">
            Web &amp; Bot
          </text>
          <rect x="572" y="196" width="134" height="66" rx="14" fill="#e3f6e9" stroke="#0b0f1a" strokeWidth="3" />
          <text x="639" y="234" textAnchor="middle" fill="#157f3b" fontFamily="'Exo 2', sans-serif" fontWeight="800" fontSize="16">
            AI Workflow
          </text>
          <rect x="404" y="268" width="136" height="66" rx="14" fill="#eaf4ff" stroke="#0b0f1a" strokeWidth="3" />
          <text x="472" y="306" textAnchor="middle" fill="#0261cd" fontFamily="'Exo 2', sans-serif" fontWeight="800" fontSize="16">
            Automation
          </text>
          <path d="M540 157h32v39M540 301h32v-39" fill="none" stroke="#0b0f1a" strokeWidth="3" strokeDasharray="5 5" />
        </svg>
      );

    case 'premiumify':
      return (
        <svg viewBox="0 0 800 424" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="800" height="424" fill="#0d6cd7" />
          <circle cx="140" cy="80" r="140" fill="#539de9" opacity="0.3" />
          <rect x="110" y="64" width="580" height="304" rx="24" fill="#ffffff" stroke="#0b0f1a" strokeWidth="4" />
          <text x="150" y="114" fill="#0d6cd7" fontFamily="'Afacad Flux', sans-serif" fontWeight="900" fontSize="34">
            Premiumify
          </text>
          <rect x="520" y="88" width="136" height="32" rx="16" fill="#e3f6e9" />
          <text x="588" y="109" textAnchor="middle" fill="#157f3b" fontFamily="'Exo 2', sans-serif" fontWeight="700" fontSize="14">
            STOREFRONT PWA
          </text>
          {/* Product Cards */}
          <rect x="150" y="146" width="156" height="184" rx="16" fill="#eaf4ff" stroke="#0b0f1a" strokeWidth="3" />
          <rect x="172" y="168" width="112" height="72" rx="10" fill="#0d6cd7" />
          <rect x="172" y="256" width="90" height="12" rx="6" fill="#0b0f1a" />
          <rect x="172" y="280" width="64" height="24" rx="12" fill="#ffe9a8" stroke="#0b0f1a" strokeWidth="2.5" />

          <rect x="322" y="146" width="156" height="184" rx="16" fill="#eaf4ff" stroke="#0b0f1a" strokeWidth="3" />
          <rect x="344" y="168" width="112" height="72" rx="10" fill="#539de9" />
          <rect x="344" y="256" width="96" height="12" rx="6" fill="#0b0f1a" />
          <rect x="344" y="280" width="64" height="24" rx="12" fill="#e3f6e9" stroke="#0b0f1a" strokeWidth="2.5" />

          <rect x="494" y="146" width="156" height="184" rx="16" fill="#eaf4ff" stroke="#0b0f1a" strokeWidth="3" />
          <rect x="516" y="168" width="112" height="72" rx="10" fill="#071022" />
          <rect x="516" y="256" width="84" height="12" rx="6" fill="#0b0f1a" />
          <rect x="516" y="280" width="64" height="24" rx="12" fill="#ffffff" stroke="#0b0f1a" strokeWidth="2.5" />
        </svg>
      );

    case 'fusionify-bot':
      return (
        <svg viewBox="0 0 800 424" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="800" height="424" fill="#f7fbff" />
          <rect x="120" y="54" width="260" height="316" rx="24" fill="#ffffff" stroke="#0b0f1a" strokeWidth="4" />
          <rect x="120" y="54" width="260" height="54" rx="24" fill="#0d6cd7" />
          <rect x="120" y="88" width="260" height="20" fill="#0d6cd7" />
          <text x="250" y="88" textAnchor="middle" fill="#ffffff" fontFamily="'Exo 2', sans-serif" fontWeight="700" fontSize="16">
            TELEGRAM AUTO-ORDER
          </text>
          <rect x="144" y="128" width="170" height="38" rx="14" fill="#eaf4ff" stroke="#0b0f1a" strokeWidth="2.5" />
          <text x="160" y="152" fill="#0b0f1a" fontFamily="'Sansation', sans-serif" fontSize="15">/order premium-1m</text>
          <rect x="180" y="180" width="176" height="52" rx="14" fill="#0d6cd7" />
          <text x="196" y="203" fill="#ffffff" fontFamily="'Sansation', sans-serif" fontSize="14">QRIS terbit! Scan &amp;</text>
          <text x="196" y="222" fill="#bfe0ff" fontFamily="'Sansation', sans-serif" fontSize="14">otomatis kirim...</text>
          <rect x="144" y="250" width="188" height="42" rx="14" fill="#e3f6e9" stroke="#157f3b" strokeWidth="2.5" />
          <text x="160" y="276" fill="#157f3b" fontFamily="'Exo 2', sans-serif" fontWeight="700" fontSize="14">
            LUNAS · Produk Terkirim!
          </text>

          <rect x="420" y="54" width="260" height="316" rx="24" fill="#ffffff" stroke="#0b0f1a" strokeWidth="4" />
          <rect x="420" y="54" width="260" height="54" rx="24" fill="#128c4a" />
          <rect x="420" y="88" width="260" height="20" fill="#128c4a" />
          <text x="550" y="88" textAnchor="middle" fill="#ffffff" fontFamily="'Exo 2', sans-serif" fontWeight="700" fontSize="16">
            WHATSAPP STORE LIST
          </text>
          <rect x="444" y="132" width="212" height="44" rx="12" fill="#eaf4ff" stroke="#0b0f1a" strokeWidth="2.5" />
          <rect x="444" y="188" width="212" height="44" rx="12" fill="#fff2d8" stroke="#0b0f1a" strokeWidth="2.5" />
          <rect x="444" y="244" width="212" height="44" rx="12" fill="#e3f6e9" stroke="#0b0f1a" strokeWidth="2.5" />
          <text x="462" y="159" fill="#0b0f1a" fontFamily="'Exo 2', sans-serif" fontWeight="700" fontSize="15">01. Katalog Lengkap</text>
          <text x="462" y="215" fill="#9a5b00" fontFamily="'Exo 2', sans-serif" fontWeight="700" fontSize="15">02. Cek Stok Otomatis</text>
          <text x="462" y="271" fill="#157f3b" fontFamily="'Exo 2', sans-serif" fontWeight="700" fontSize="15">03. Toko Buka 24 Jam</text>
        </svg>
      );

    case 'ftvpay':
      return (
        <svg viewBox="0 0 800 424" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="800" height="424" fill="#ffe9d6" />
          <rect x="210" y="54" width="380" height="316" rx="28" fill="#ffffff" stroke="#0b0f1a" strokeWidth="4" />
          <text x="400" y="106" textAnchor="middle" fill="#0b0f1a" fontFamily="'Afacad Flux', sans-serif" fontWeight="900" fontSize="34">
            FTVPay · QRIS
          </text>
          {/* Stylized QR Grid */}
          <rect x="315" y="132" width="170" height="170" rx="16" fill="#f7fbff" stroke="#0b0f1a" strokeWidth="3.5" />
          <rect x="335" y="152" width="44" height="44" rx="6" fill="none" stroke="#0b0f1a" strokeWidth="8" />
          <rect x="349" y="166" width="16" height="16" fill="#0d6cd7" />
          <rect x="421" y="152" width="44" height="44" rx="6" fill="none" stroke="#0b0f1a" strokeWidth="8" />
          <rect x="435" y="166" width="16" height="16" fill="#0d6cd7" />
          <rect x="335" y="238" width="44" height="44" rx="6" fill="none" stroke="#0b0f1a" strokeWidth="8" />
          <rect x="349" y="252" width="16" height="16" fill="#0d6cd7" />
          <rect x="394" y="206" width="22" height="22" rx="4" fill="#0d6cd7" />
          <rect x="426" y="238" width="38" height="38" rx="6" fill="#0b0f1a" />
          <rect x="295" y="318" width="210" height="28" rx="14" fill="#ffe9d6" />
          <text x="400" y="337" textAnchor="middle" fill="#8a4a00" fontFamily="'Exo 2', sans-serif" fontWeight="700" fontSize="14">
            DALAM PENGEMBANGAN
          </text>
        </svg>
      );

    case 'studydate':
      return (
        <svg viewBox="0 0 800 424" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="800" height="424" fill="#fff2d8" />
          <circle cx="170" cy="120" r="95" fill="#ffe0a3" />
          <circle cx="650" cy="310" r="110" fill="#ffe0a3" />
          <rect x="130" y="64" width="540" height="296" rx="28" fill="#ffffff" stroke="#0b0f1a" strokeWidth="4" />
          <text x="170" y="114" fill="#0b0f1a" fontFamily="'Afacad Flux', sans-serif" fontWeight="900" fontSize="34">
            StudyDate.id
          </text>
          <rect x="546" y="88" width="90" height="30" rx="15" fill="#fff2d8" stroke="#9a5b00" strokeWidth="2" />
          <text x="591" y="108" textAnchor="middle" fill="#9a5b00" fontFamily="'Exo 2', sans-serif" fontWeight="700" fontSize="14">
            BETA
          </text>
          {/* Circle Cards */}
          <rect x="170" y="148" width="220" height="172" rx="18" fill="#eaf4ff" stroke="#0b0f1a" strokeWidth="3" />
          <circle cx="220" cy="196" r="24" fill="#0d6cd7" />
          <circle cx="256" cy="196" r="24" fill="#539de9" stroke="#ffffff" strokeWidth="3" />
          <text x="190" y="254" fill="#0b0f1a" fontFamily="'Afacad Flux', sans-serif" fontWeight="800" fontSize="22">
            Circle Belajar
          </text>
          <text x="190" y="280" fill="#3a4458" fontFamily="'Sansation', sans-serif" fontSize="14">
            Minat sama · privasi terjaga
          </text>

          <rect x="410" y="148" width="226" height="172" rx="18" fill="#f7fbff" stroke="#0b0f1a" strokeWidth="3" />
          <text x="432" y="186" fill="#0261cd" fontFamily="'Exo 2', sans-serif" fontWeight="700" fontSize="15">
            8 KATEGORI ACARA KAMPUS
          </text>
          <rect x="432" y="206" width="84" height="28" rx="14" fill="#ffe9a8" stroke="#0b0f1a" strokeWidth="2" />
          <text x="474" y="225" textAnchor="middle" fill="#0b0f1a" fontFamily="'Sansation', sans-serif" fontWeight="700" fontSize="13">Seminar</text>
          <rect x="526" y="206" width="84" height="28" rx="14" fill="#e3f6e9" stroke="#0b0f1a" strokeWidth="2" />
          <text x="568" y="225" textAnchor="middle" fill="#157f3b" fontFamily="'Sansation', sans-serif" fontWeight="700" fontSize="13">Lomba</text>
          <rect x="432" y="246" width="178" height="28" rx="14" fill="#eaf4ff" stroke="#0b0f1a" strokeWidth="2" />
          <text x="521" y="265" textAnchor="middle" fill="#0261cd" fontFamily="'Sansation', sans-serif" fontWeight="700" fontSize="13">Ngobrol dulu, kenalan nanti</text>
        </svg>
      );

    case 'tmail':
      return (
        <svg viewBox="0 0 800 424" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="800" height="424" fill="#eef7ff" />
          <rect x="160" y="72" width="480" height="280" rx="26" fill="#ffffff" stroke="#0b0f1a" strokeWidth="4" />
          <path d="M164 110l236 146L636 110" fill="none" stroke="#0d6cd7" strokeWidth="5" strokeLinejoin="round" />
          <rect x="230" y="114" width="340" height="44" rx="22" fill="#eaf4ff" stroke="#0b0f1a" strokeWidth="3" />
          <text x="400" y="142" textAnchor="middle" fill="#0261cd" fontFamily="'Exo 2', sans-serif" fontWeight="700" fontSize="18">
            temp-84a2@tmail.id
          </text>
          <rect x="305" y="280" width="190" height="32" rx="16" fill="#eef7ff" stroke="#0261cd" strokeWidth="2" />
          <text x="400" y="301" textAnchor="middle" fill="#0261cd" fontFamily="'Exo 2', sans-serif" fontWeight="700" fontSize="14">
            DISPOSABLE · PLANNED
          </text>
        </svg>
      );

    case 'smk-pionir':
      return (
        <svg viewBox="0 0 800 424" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="800" height="424" fill="#dcecff" />
          <rect x="90" y="48" width="620" height="328" rx="22" fill="#ffffff" stroke="#0b0f1a" strokeWidth="4" />
          <rect x="90" y="48" width="620" height="58" rx="22" fill="#0b0f1a" />
          <rect x="90" y="84" width="620" height="22" fill="#0b0f1a" />
          <text x="128" y="84" fill="#ffffff" fontFamily="'Afacad Flux', sans-serif" fontWeight="800" fontSize="24">
            SMK PIONIR BOJONGGEDE
          </text>
          <rect x="570" y="64" width="110" height="28" rx="14" fill="#157f3b" />
          <text x="625" y="83" textAnchor="middle" fill="#ffffff" fontFamily="'Exo 2', sans-serif" fontWeight="700" fontSize="13">
            LIVE · PPDB
          </text>
          <rect x="128" y="136" width="320" height="196" rx="16" fill="#eaf4ff" stroke="#0b0f1a" strokeWidth="3" />
          {/* School building vector */}
          <path d="M180 288V200l108-38 108 38v88z" fill="#0d6cd7" stroke="#0b0f1a" strokeWidth="3" />
          <rect x="268" y="232" width="40" height="56" fill="#ffe9a8" stroke="#0b0f1a" strokeWidth="3" />
          <rect x="206" y="218" width="34" height="30" rx="4" fill="#ffffff" />
          <rect x="336" y="218" width="34" height="30" rx="4" fill="#ffffff" />
          <rect x="474" y="136" width="200" height="56" rx="14" fill="#e3f6e9" stroke="#0b0f1a" strokeWidth="3" />
          <text x="574" y="169" textAnchor="middle" fill="#157f3b" fontFamily="'Exo 2', sans-serif" fontWeight="800" fontSize="16">
            Portal PPDB Mandiri
          </text>
          <rect x="474" y="208" width="200" height="56" rx="14" fill="#ffffff" stroke="#0b0f1a" strokeWidth="3" />
          <text x="574" y="241" textAnchor="middle" fill="#0b0f1a" fontFamily="'Exo 2', sans-serif" fontWeight="800" fontSize="16">
            Profil &amp; Jurusan
          </text>
          <rect x="474" y="280" width="200" height="52" rx="14" fill="#ffe9a8" stroke="#0b0f1a" strokeWidth="3" />
          <text x="574" y="311" textAnchor="middle" fill="#0b0f1a" fontFamily="'Exo 2', sans-serif" fontWeight="800" fontSize="16">
            Galeri Kegiatan
          </text>
        </svg>
      );

    case 'lumbung':
    default:
      return (
        <svg viewBox="0 0 800 424" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect width="800" height="424" fill="#071022" />
          {/* Isometric 3D Warehouse Floor Grid */}
          <g stroke="#1d3a6e" strokeWidth="2">
            <path d="M400 70L710 212 400 354 90 212Z" fill="#0d1e40" stroke="#539de9" strokeWidth="3" />
            <path d="M245 141L555 283M555 141L245 283M322 106L632 248M168 176L478 318" opacity="0.55" />
          </g>
          {/* Isometric Storage Racks */}
          <g stroke="#0b0f1a" strokeWidth="2.5">
            <polygon points="270,175 340,142 380,160 310,193" fill="#539de9" />
            <polygon points="270,175 310,193 310,235 270,217" fill="#0d6cd7" />
            <polygon points="310,193 380,160 380,202 310,235" fill="#0261cd" />

            <polygon points="410,175 480,142 520,160 450,193" fill="#ffe9a8" />
            <polygon points="410,175 450,193 450,235 410,217" fill="#ffc857" />
            <polygon points="450,193 520,160 520,202 450,235" fill="#d99b26" />
          </g>
          {/* AGV / Forklift dot */}
          <circle cx="400" cy="264" r="12" fill="#7cf2a6" stroke="#0b0f1a" strokeWidth="3" />
          <rect x="44" y="34" width="210" height="34" rx="17" fill="#13284f" stroke="#539de9" strokeWidth="2" />
          <text x="149" y="56" textAnchor="middle" fill="#9ed0ff" fontFamily="'Exo 2', sans-serif" fontWeight="700" fontSize="14">
            3D WAREHOUSE · LABS
          </text>
        </svg>
      );
  }
};
