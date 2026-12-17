import React from 'react';

export const OrbitCenterIcon: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    /* ==================== SOLUSI DIGITAL (7 ICONS) ==================== */
    case 'company-profile':
      return (
        <svg className="oi-svg oi-bp" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          {/* Browser Frame */}
          <rect x="14" y="22" width="92" height="76" rx="10" fill="#ffffff" stroke="#0b0f1a" strokeWidth="2.8" />
          <path d="M14 40h92" stroke="#0b0f1a" strokeWidth="2.4" />
          <circle cx="25" cy="31" r="2.6" fill="#0d6cd7" />
          <circle cx="34" cy="31" r="2.6" fill="#539de9" />
          <circle cx="43" cy="31" r="2.6" fill="#cfe4ff" />
          {/* Staggered UI elements inside browser */}
          <g className="oi-bp-hero">
            <rect x="24" y="49" width="44" height="10" rx="4" fill="#0d6cd7" />
            <rect x="24" y="64" width="34" height="6" rx="3" fill="#9fc8f7" />
            <rect x="24" y="74" width="26" height="6" rx="3" fill="#cfe4ff" />
          </g>
          <rect className="oi-bp-card" x="72" y="49" width="24" height="39" rx="6" fill="#eaf4ff" stroke="#0d6cd7" strokeWidth="2.2" />
          <circle className="oi-bp-dot" cx="84" cy="64" r="5.5" fill="#0d6cd7" />
          <rect className="oi-bp-bar" x="77" y="75" width="14" height="4" rx="2" fill="#539de9" />
        </svg>
      );

    case 'landing-page':
      return (
        <svg className="oi-svg oi-lp" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <rect x="16" y="18" width="88" height="84" rx="10" fill="#ffffff" stroke="#0b0f1a" strokeWidth="2.8" />
          {/* Top Accent Pill */}
          <rect x="38" y="29" width="44" height="6" rx="3" fill="#cfe4ff" />
          {/* Bold Hero Title Lines */}
          <rect className="oi-lp-line1" x="26" y="41" width="68" height="9" rx="4.5" fill="#0b0f1a" />
          <rect className="oi-lp-line2" x="34" y="54" width="52" height="6" rx="3" fill="#89b8f3" />
          {/* Animated CTA Button */}
          <g className="oi-lp-cta">
            <rect x="34" y="68" width="52" height="18" rx="9" fill="#0d6cd7" stroke="#0b0f1a" strokeWidth="2.2" />
            <rect x="46" y="75" width="28" height="4.5" rx="2.25" fill="#ffffff" />
          </g>
          {/* Floating Cursor Tap */}
          <g className="oi-lp-cursor">
            <path
              d="M78 79l16 9-6.8 2.1-2.5 6.8L78 79z"
              fill="#ffe9a8"
              stroke="#0b0f1a"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    case 'e-commerce':
      return (
        <svg className="oi-svg oi-ec" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          {/* Speed motion lines */}
          <line className="oi-ec-trail" x1="16" y1="62" x2="28" y2="62" stroke="#539de9" strokeWidth="3" strokeLinecap="round" />
          <line className="oi-ec-trail" x1="12" y1="72" x2="24" y2="72" stroke="#9fc8f7" strokeWidth="3" strokeLinecap="round" />
          {/* Product Package Dropping In */}
          <g className="oi-ec-box">
            <rect x="50" y="23" width="26" height="24" rx="5" fill="#ffe9a8" stroke="#0b0f1a" strokeWidth="2.5" />
            <path d="M58 23v10l5-3 5 3V23" fill="#0d6cd7" stroke="#0b0f1a" strokeWidth="1.8" strokeLinejoin="round" />
          </g>
          {/* Smooth Rolling Cart */}
          <g className="oi-ec-cart">
            <path
              d="M24 44h11l9 38h44l9-28H40"
              fill="#eaf4ff"
              stroke="#0b0f1a"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M40 54h55l-7 24H44" fill="#0d6cd7" opacity="0.2" />
            <circle cx="51" cy="92" r="6" fill="#0d6cd7" stroke="#0b0f1a" strokeWidth="2.5" />
            <circle cx="82" cy="92" r="6" fill="#0d6cd7" stroke="#0b0f1a" strokeWidth="2.5" />
          </g>
        </svg>
      );

    case 'product-catalog':
      return (
        <svg className="oi-svg oi-pc" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          {/* Category Filter Header */}
          <rect x="20" y="18" width="24" height="8" rx="4" fill="#0d6cd7" />
          <rect x="48" y="18" width="24" height="8" rx="4" fill="#dcecff" />
          <rect x="76" y="18" width="24" height="8" rx="4" fill="#dcecff" />
          {/* 2x2 Catalog Cards Popping Sequentially */}
          <g className="oi-pc-t1">
            <rect x="20" y="34" width="37" height="32" rx="7" fill="#ffffff" stroke="#0b0f1a" strokeWidth="2.5" />
            <rect x="26" y="40" width="25" height="12" rx="3.5" fill="#cfe4ff" />
            <rect x="26" y="56" width="17" height="4.5" rx="2" fill="#0d6cd7" />
          </g>
          <g className="oi-pc-t2">
            <rect x="63" y="34" width="37" height="32" rx="7" fill="#ffffff" stroke="#0b0f1a" strokeWidth="2.5" />
            <rect x="69" y="40" width="25" height="12" rx="3.5" fill="#ffe9a8" />
            <rect x="69" y="56" width="19" height="4.5" rx="2" fill="#0b0f1a" />
          </g>
          <g className="oi-pc-t3">
            <rect x="20" y="72" width="37" height="32" rx="7" fill="#ffffff" stroke="#0b0f1a" strokeWidth="2.5" />
            <rect x="26" y="78" width="25" height="12" rx="3.5" fill="#eaf4ff" />
            <rect x="26" y="94" width="18" height="4.5" rx="2" fill="#539de9" />
          </g>
          <g className="oi-pc-t4">
            <rect x="63" y="72" width="37" height="32" rx="7" fill="#ffffff" stroke="#0b0f1a" strokeWidth="2.5" />
            <rect x="69" y="78" width="25" height="12" rx="3.5" fill="#0d6cd7" />
            <rect x="69" y="94" width="16" height="4.5" rx="2" fill="#0b0f1a" />
          </g>
        </svg>
      );

    case 'business-website':
      return (
        <svg className="oi-svg oi-bw" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <rect x="16" y="22" width="88" height="76" rx="10" fill="#ffffff" stroke="#0b0f1a" strokeWidth="2.8" />
          {/* Top KPI Chips */}
          <rect x="25" y="32" width="32" height="14" rx="5" fill="#eaf4ff" stroke="#0d6cd7" strokeWidth="1.8" />
          <circle cx="33" cy="39" r="3" fill="#157f3b" />
          <rect x="39" y="37" width="13" height="4" rx="2" fill="#0d6cd7" />
          <rect x="63" y="32" width="32" height="14" rx="5" fill="#ffe9a8" stroke="#0b0f1a" strokeWidth="1.8" />
          <rect x="70" y="37" width="18" height="4" rx="2" fill="#0b0f1a" />
          {/* Animated Analytics Bars */}
          <rect className="oi-bw-b1" x="29" y="68" width="12" height="20" rx="3" fill="#9fc8f7" />
          <rect className="oi-bw-b2" x="47" y="58" width="12" height="30" rx="3" fill="#539de9" />
          <rect className="oi-bw-b3" x="65" y="52" width="12" height="36" rx="3" fill="#0d6cd7" />
          <rect className="oi-bw-b4" x="83" y="60" width="12" height="28" rx="3" fill="#0b0f1a" />
          {/* Smooth Trend Path */}
          <path
            className="oi-bw-line"
            d="M28 66L50 53L71 46L91 52"
            stroke="#0d6cd7"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'custom-development':
      return (
        <svg className="oi-svg oi-cd" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <rect x="16" y="22" width="88" height="76" rx="10" fill="#0b0f1a" stroke="#0b0f1a" strokeWidth="2.5" />
          {/* Top Terminal Bar */}
          <path d="M16 38h88" stroke="#24314a" strokeWidth="2" />
          <circle cx="27" cy="30" r="2.6" fill="#539de9" />
          <circle cx="36" cy="30" r="2.6" fill="#ffe9a8" />
          <circle cx="45" cy="30" r="2.6" fill="#7cf2a6" />
          {/* Brackets */}
          <path d="M35 55l-9 9 9 9" stroke="#539de9" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M85 55l9 9-9 9" stroke="#539de9" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          {/* Typing Code Lines */}
          <rect className="oi-cd-l1" x="43" y="51" width="32" height="5.5" rx="2.75" fill="#7cf2a6" />
          <rect className="oi-cd-l2" x="43" y="61" width="24" height="5.5" rx="2.75" fill="#ffffff" />
          <rect className="oi-cd-l3" x="43" y="71" width="34" height="5.5" rx="2.75" fill="#ffe9a8" />
          {/* Blinking Terminal Cursor */}
          <rect className="oi-cd-caret" x="70" y="60.5" width="3.2" height="7" rx="1.4" fill="#539de9" />
        </svg>
      );

    case 'website-redesign':
      return (
        <svg className="oi-svg oi-wr" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          {/* Outer Canvas */}
          <rect x="16" y="20" width="88" height="80" rx="10" fill="#ffffff" stroke="#0b0f1a" strokeWidth="2.8" />
          {/* Shifting Layout Modules */}
          <rect className="oi-wr-a" x="25" y="30" width="70" height="14" rx="5" fill="#0d6cd7" />
          <rect className="oi-wr-b" x="25" y="51" width="32" height="38" rx="6" fill="#eaf4ff" stroke="#0d6cd7" strokeWidth="2" />
          <rect className="oi-wr-c" x="63" y="51" width="32" height="17" rx="5" fill="#ffe9a8" stroke="#0b0f1a" strokeWidth="2" />
          <rect className="oi-wr-d" x="63" y="73" width="32" height="16" rx="5" fill="#cfe4ff" />
          {/* Sparkle Polish */}
          <path
            className="oi-wr-spark"
            d="M95 16l2.4 6.6L104 25l-6.6 2.4L95 34l-2.4-6.6L86 25l6.6-2.4L95 16z"
            fill="#0d6cd7"
            stroke="#ffffff"
            strokeWidth="1.4"
          />
        </svg>
      );

    /* ==================== KEUNGGULAN KAMI (7 ICONS) ==================== */
    case 'custom-design':
      return (
        <svg className="oi-svg oi-adv-design" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <rect x="20" y="22" width="80" height="76" rx="10" fill="#eaf4ff" stroke="#0b0f1a" strokeWidth="2.6" />
          {/* Bezier Curve & Anchor Handles */}
          <path className="oi-curve-path" d="M32 76C42 38 78 82 88 42" stroke="#0d6cd7" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="32" y1="76" x2="46" y2="42" stroke="#539de9" strokeWidth="1.8" strokeDasharray="3 3" />
          <circle cx="32" cy="76" r="4.5" fill="#ffffff" stroke="#0b0f1a" strokeWidth="2.2" />
          <circle cx="88" cy="42" r="4.5" fill="#ffe9a8" stroke="#0b0f1a" strokeWidth="2.2" />
          <g className="oi-pen-nib">
            <path d="M58 46l16-14 8 8-14 16-13 3 3-13z" fill="#0d6cd7" stroke="#0b0f1a" strokeWidth="2.2" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case 'mobile-responsive':
      return (
        <svg className="oi-svg oi-adv-resp" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          {/* Desktop Frame */}
          <rect x="14" y="24" width="70" height="54" rx="7" fill="#ffffff" stroke="#0b0f1a" strokeWidth="2.6" />
          <rect x="22" y="34" width="54" height="10" rx="3" fill="#0d6cd7" />
          <rect x="22" y="49" width="24" height="20" rx="4" fill="#cfe4ff" />
          <rect x="50" y="49" width="26" height="8" rx="3" fill="#eaf4ff" />
          {/* Sliding Synced Phone */}
          <g className="oi-resp-phone">
            <rect x="66" y="42" width="38" height="60" rx="8" fill="#ffffff" stroke="#0b0f1a" strokeWidth="2.8" />
            <rect x="78" y="47" width="14" height="3" rx="1.5" fill="#0b0f1a" />
            <rect x="73" y="55" width="24" height="11" rx="3" fill="#0d6cd7" />
            <rect x="73" y="70" width="24" height="14" rx="3.5" fill="#ffe9a8" />
            <rect x="73" y="88" width="16" height="4" rx="2" fill="#539de9" />
          </g>
        </svg>
      );

    case 'seo-friendly':
      return (
        <svg className="oi-svg oi-adv-seo" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <rect x="18" y="24" width="84" height="20" rx="10" fill="#ffffff" stroke="#0b0f1a" strokeWidth="2.6" />
          <rect x="28" y="31" width="40" height="6" rx="3" fill="#cfe4ff" />
          {/* Rising #1 Rank Card */}
          <g className="oi-seo-rise">
            <rect x="20" y="54" width="66" height="42" rx="8" fill="#eaf4ff" stroke="#0d6cd7" strokeWidth="2.2" />
            <rect x="29" y="64" width="36" height="6.5" rx="3" fill="#0d6cd7" />
            <rect x="29" y="75" width="48" height="5" rx="2.5" fill="#539de9" />
            <rect x="29" y="84" width="30" height="5" rx="2.5" fill="#9fc8f7" />
          </g>
          {/* Floating Lens */}
          <g className="oi-seo-lens">
            <circle cx="84" cy="70" r="15" fill="#ffe9a8" stroke="#0b0f1a" strokeWidth="2.8" />
            <path d="M95 81l11 11" stroke="#0b0f1a" strokeWidth="3.8" strokeLinecap="round" />
            <path d="M78 70l4 4 8-8" stroke="#0d6cd7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case 'fast-performance':
      return (
        <svg className="oi-svg oi-adv-fast" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          {/* Speedometer Gauge */}
          <path
            d="M22 76a38 38 0 0 1 76 0"
            stroke="#cfe4ff"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            className="oi-fast-arc"
            d="M22 76a38 38 0 0 1 70-20"
            stroke="#0d6cd7"
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Needle */}
          <g className="oi-fast-needle">
            <path d="M60 76l23-24" stroke="#0b0f1a" strokeWidth="3.4" strokeLinecap="round" />
            <circle cx="60" cy="76" r="6" fill="#ffe9a8" stroke="#0b0f1a" strokeWidth="2.5" />
          </g>
          {/* Lightning */}
          <path
            className="oi-fast-bolt"
            d="M62 84l-6 12h7l-4 11 12-15h-7l4-8h-6z"
            fill="#0d6cd7"
            stroke="#0b0f1a"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'easy-to-manage':
      return (
        <svg className="oi-svg oi-adv-manage" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <rect x="18" y="22" width="84" height="76" rx="10" fill="#ffffff" stroke="#0b0f1a" strokeWidth="2.8" />
          {/* Toggle Row 1 */}
          <rect x="28" y="34" width="32" height="6" rx="3" fill="#0b0f1a" />
          <rect x="68" y="30" width="24" height="14" rx="7" fill="#0d6cd7" />
          <circle className="oi-mgr-k1" cx="85" cy="37" r="4.5" fill="#ffffff" />
          {/* Toggle Row 2 */}
          <rect x="28" y="57" width="28" height="6" rx="3" fill="#539de9" />
          <rect x="68" y="53" width="24" height="14" rx="7" fill="#ffe9a8" stroke="#0b0f1a" strokeWidth="1.8" />
          <circle className="oi-mgr-k2" cx="75" cy="60" r="4" fill="#0b0f1a" />
          {/* Editable Content Card */}
          <rect x="28" y="74" width="64" height="14" rx="5" fill="#eaf4ff" stroke="#0d6cd7" strokeWidth="1.8" />
          <rect x="35" y="79" width="34" height="4" rx="2" fill="#0d6cd7" />
        </svg>
      );

    case 'scalable-solution':
      return (
        <svg className="oi-svg oi-adv-scale" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          {/* Modular Stacking Blocks */}
          <rect className="oi-sc-b1" x="22" y="70" width="26" height="24" rx="5" fill="#cfe4ff" stroke="#0b0f1a" strokeWidth="2.4" />
          <rect className="oi-sc-b2" x="47" y="50" width="26" height="44" rx="5" fill="#539de9" stroke="#0b0f1a" strokeWidth="2.4" />
          <rect className="oi-sc-b3" x="72" y="30" width="26" height="64" rx="5" fill="#0d6cd7" stroke="#0b0f1a" strokeWidth="2.4" />
          {/* Growth Arrow */}
          <path
            className="oi-sc-arrow"
            d="M24 54l22-18 14 8 28-23m0 0H76m12 0v12"
            stroke="#0b0f1a"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'business-focused':
    default:
      return (
        <svg className="oi-svg oi-adv-biz" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <circle cx="56" cy="64" r="34" fill="#eaf4ff" stroke="#0b0f1a" strokeWidth="2.6" />
          <circle cx="56" cy="64" r="22" fill="#ffffff" stroke="#0d6cd7" strokeWidth="2.6" />
          <circle className="oi-biz-core" cx="56" cy="64" r="10" fill="#0d6cd7" />
          {/* Target Dart hitting bullseye */}
          <g className="oi-biz-dart">
            <path d="M56 64L92 28" stroke="#0b0f1a" strokeWidth="3.4" strokeLinecap="round" />
            <path d="M84 26l12-2-2 12-6-4-4-6z" fill="#ffe9a8" stroke="#0b0f1a" strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="56" cy="64" r="4" fill="#ffe9a8" stroke="#0b0f1a" strokeWidth="1.8" />
          </g>
        </svg>
      );
  }
};
