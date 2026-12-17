import React from 'react';
import { MascotMood } from '../data/fusionifyData';

export type HeroPose = 'sign' | 'shy' | 'wink' | 'happy' | 'angry' | 'tired' | 'confused';

interface MascotHeadProps {
  mood?: MascotMood;
  className?: string;
}

const ChibiHairBackAndFace: React.FC<{
  mood: MascotMood;
  blushIntensity?: number;
}> = ({ mood, blushIntensity = 1 }) => {
  const isCry = mood === 'cry';
  const isAngry = mood === 'angry';
  const isShy = mood === 'shy';
  const isWink = mood === 'wink';
  const isHappy = mood === 'happy' || mood === 'smile';
  const isTired = mood === 'tired';
  const isConfused = mood === 'confused';
  const isGlasses = mood === 'glasses';

  return (
    <g>
      {/* Back Hair Silhouette */}
      <path
        d="M65 112c-16 8-22 28-14 48 6 15 19 20 30 22l150 0c11-2 24-7 30-22 8-20 2-40-14-48z"
        fill="#dceeff"
        stroke="#0b0f1a"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />

      {/* Left & Right Ears */}
      <path
        d="M52 135c-11-3-18 8-14 20 3 10 11 14 19 11"
        fill="#ffe8dd"
        stroke="#0b0f1a"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M258 135c11-3 18 8 14 20-3 10-11 14-19 11"
        fill="#ffe8dd"
        stroke="#0b0f1a"
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* Chibi Head Base */}
      <path
        d="M57 128c0-48 44-76 98-76s98 28 98 76c0 45-36 74-98 74s-98-29-98-74z"
        fill="#fff1e9"
        stroke="#0b0f1a"
        strokeWidth="4.8"
      />
      {/* Chin subtle shade */}
      <path
        d="M72 152c14 28 45 43 83 43s69-15 83-43c-16 21-46 34-83 34s-67-13-83-34z"
        fill="#fbd9cc"
        opacity="0.7"
      />

      {/* Rosy Blush */}
      <g opacity={isShy ? 0.95 : 0.65 * blushIntensity}>
        <ellipse cx="90" cy="155" rx="18" ry="9" fill="#ffb8b8" />
        <ellipse cx="220" cy="155" rx="18" ry="9" fill="#ffb8b8" />
        {isShy && (
          <g stroke="#f07e87" strokeWidth="2.2" strokeLinecap="round">
            <path d="M80 157l5-6M88 158l5-6M96 157l5-6" />
            <path d="M210 157l5-6M218 158l5-6M226 157l5-6" />
          </g>
        )}
      </g>

      {/* Eyes by Mood */}
      {isHappy ? (
        <g>
          {/* Cheerful curved eyes */}
          <path
            d="M84 139c8-14 26-14 34 0"
            fill="none"
            stroke="#0b0f1a"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M192 139c8-14 26-14 34 0"
            fill="none"
            stroke="#0b0f1a"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          {/* Open happy mouth */}
          <path
            d="M138 162c8 2 26 2 34 0-1 14-9 21-17 21s-16-7-17-21z"
            fill="#e56c69"
            stroke="#0b0f1a"
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          <path d="M144 176c5-4 17-4 22 0-4 5-18 5-22 0z" fill="#ff9e9d" />
        </g>
      ) : isWink ? (
        <g>
          {/* Left eye open glossy */}
          <rect x="81" y="119" width="38" height="36" rx="12" fill="#3a2f2e" stroke="#0b0f1a" strokeWidth="3.5" />
          <rect x="87" y="140" width="26" height="11" rx="5" fill="#72605d" opacity="0.65" />
          <circle cx="94" cy="129" r="5" fill="#ffffff" />
          <circle cx="109" cy="144" r="2.6" fill="#ffffff" />
          {/* Right eye playful wink */}
          <path
            d="M192 138c9-12 25-12 34 0"
            fill="none"
            stroke="#0b0f1a"
            strokeWidth="5.2"
            strokeLinecap="round"
          />
          <path
            d="M141 163c7 11 21 11 28 0"
            fill="#e56c69"
            stroke="#0b0f1a"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        </g>
      ) : isAngry ? (
        <g>
          <path d="M80 116l40 12M230 116l-40 12" stroke="#0b0f1a" strokeWidth="5.2" strokeLinecap="round" />
          <rect x="82" y="124" width="35" height="29" rx="10" fill="#3a2f2e" stroke="#0b0f1a" strokeWidth="3.5" />
          <circle cx="94" cy="133" r="4.2" fill="#ffffff" />
          <rect x="193" y="124" width="35" height="29" rx="10" fill="#3a2f2e" stroke="#0b0f1a" strokeWidth="3.5" />
          <circle cx="205" cy="133" r="4.2" fill="#ffffff" />
          {/* Pouty angry zig mouth */}
          <path
            d="M142 169c5-7 10-7 13 0 3-7 8-7 13 0"
            fill="none"
            stroke="#0b0f1a"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Angry anime vein mark */}
          <path
            d="M222 86c5 6 5 10 0 16M236 86c-5 6-5 10 0 16M221 93c6-5 10-5 16 0M221 103c6 5 10 5 16 0"
            fill="none"
            stroke="#e04848"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>
      ) : isTired ? (
        <g>
          {/* Sleepy half-lidded lines */}
          <path d="M82 135h36M192 135h36" stroke="#0b0f1a" strokeWidth="5" strokeLinecap="round" />
          <path d="M86 142c6 6 22 6 28 0" fill="none" stroke="#0b0f1a" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M196 142c6 6 22 6 28 0" fill="none" stroke="#0b0f1a" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="155" cy="168" rx="7" ry="9" fill="#e56c69" stroke="#0b0f1a" strokeWidth="3.5" />
          <text x="236" y="102" fill="#0d6cd7" fontFamily="'Caveat', cursive" fontWeight="700" fontSize="28">
            z
          </text>
          <text x="252" y="84" fill="#539de9" fontFamily="'Caveat', cursive" fontWeight="700" fontSize="22">
            z
          </text>
        </g>
      ) : isCry ? (
        <g>
          <path
            d="M84 128c10 7 24 7 34 0"
            fill="none"
            stroke="#0b0f1a"
            strokeWidth="4.8"
            strokeLinecap="round"
          />
          <path
            d="M192 128c10 7 24 7 34 0"
            fill="none"
            stroke="#0b0f1a"
            strokeWidth="4.8"
            strokeLinecap="round"
          />
          {/* Waterfall chibi tears */}
          <path d="M90 135v42M108 135v45M200 135v45M218 135v42" stroke="#539de9" strokeWidth="7" strokeLinecap="round" opacity="0.7" />
          <path
            d="M140 172c8-8 22-8 30 0"
            fill="none"
            stroke="#0b0f1a"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
        </g>
      ) : isConfused ? (
        <g>
          {/* Asymmetrical curious eyes */}
          <rect x="81" y="120" width="36" height="33" rx="11" fill="#3a2f2e" stroke="#0b0f1a" strokeWidth="3.5" />
          <circle cx="94" cy="130" r="4.5" fill="#ffffff" />
          <rect x="193" y="126" width="34" height="25" rx="9" fill="#3a2f2e" stroke="#0b0f1a" strokeWidth="3.5" />
          <circle cx="204" cy="134" r="3.8" fill="#ffffff" />
          <path d="M143 168c7-4 17 4 24-2" fill="none" stroke="#0b0f1a" strokeWidth="4" strokeLinecap="round" />
          <text x="242" y="96" fill="#0d6cd7" fontFamily="'Caveat', cursive" fontWeight="700" fontSize="38">
            ?
          </text>
        </g>
      ) : (
        /* Default / Shy / Glasses glossy chibi eyes */
        <g>
          <rect x="81" y="119" width="38" height="36" rx="12" fill="#3a2f2e" stroke="#0b0f1a" strokeWidth="3.5" />
          <rect x="87" y="140" width="26" height="11" rx="5" fill="#72605d" opacity="0.7" />
          <circle cx="94" cy="129" r="5" fill="#ffffff" />
          <circle cx="109" cy="144" r="2.6" fill="#ffffff" />

          <rect x="191" y="119" width="38" height="36" rx="12" fill="#3a2f2e" stroke="#0b0f1a" strokeWidth="3.5" />
          <rect x="197" y="140" width="26" height="11" rx="5" fill="#72605d" opacity="0.7" />
          <circle cx="204" cy="129" r="5" fill="#ffffff" />
          <circle cx="219" cy="144" r="2.6" fill="#ffffff" />

          {isGlasses && (
            <g>
              <rect
                x="74"
                y="114"
                width="52"
                height="44"
                rx="14"
                fill="#539de9"
                fillOpacity="0.22"
                stroke="#0b0f1a"
                strokeWidth="4.2"
              />
              <rect
                x="184"
                y="114"
                width="52"
                height="44"
                rx="14"
                fill="#539de9"
                fillOpacity="0.22"
                stroke="#0b0f1a"
                strokeWidth="4.2"
              />
              <path d="M126 132h58" stroke="#0b0f1a" strokeWidth="4.2" />
              <path d="M84 123l14 22" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
              <path d="M194 123l14 22" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
            </g>
          )}

          {isShy ? (
            <path d="M146 167c5 4 13 4 18 0" fill="none" stroke="#0b0f1a" strokeWidth="3.8" strokeLinecap="round" />
          ) : (
            <g>
              <path
                d="M139 161c7 2 25 2 32 0-2 13-9 19-16 19s-14-6-16-19z"
                fill="#e56c69"
                stroke="#0b0f1a"
                strokeWidth="3.6"
                strokeLinejoin="round"
              />
              <path d="M145 174c5-3 15-3 20 0-4 4-16 4-20 0z" fill="#ff9e9d" />
            </g>
          )}
        </g>
      )}

      {/* Fluffy White & Sky-Blue Front Hair + Signature Ahoge */}
      <path
        d="M153 45c-15-24-6-42 18-41-10 10-8 25 5 39 38 1 73 21 86 58 5 15 5 30 0 43-8-14-14-24-21-31-3 14-10 26-22 33 1-14-2-27-10-37-11 16-24 27-43 31 3-13 2-26-3-36-13 18-29 29-48 33 2-12 0-25-6-35-14 14-27 22-41 25-6-13-11-26-14-39-9 10-15 21-19 35-5-16-5-34 2-50 15-33 50-54 88-54l28 27z"
        fill="#ffffff"
        stroke="#0b0f1a"
        strokeWidth="4.6"
        strokeLinejoin="round"
      />
      {/* Sky-blue anime hair shadows matching screenshot */}
      <path
        d="M64 114c4-14 11-26 20-35-3 14 2 28 10 38-11-4-21-2-30-3zm52 24c17-6 31-17 41-34 5 11 7 23 4 36-15-3-30-1-45-2zm92-12c9-10 14-22 15-36 12 10 21 24 25 40-12-9-26-10-40-4z"
        fill="#93c7ff"
      />
      <path
        d="M148 45c-8-14-5-28 11-36-5 10-3 22 6 35z"
        fill="#b8dcff"
      />
    </g>
  );
};

export const MascotHead: React.FC<MascotHeadProps> = ({ mood = 'happy', className = '' }) => (
  <svg
    className={className}
    viewBox="0 0 310 230"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <ChibiHairBackAndFace mood={mood} />
  </svg>
);

export const MascotFull: React.FC<{ pose: HeroPose; className?: string }> = ({
  pose,
  className = '',
}) => {
  const moodMap: Record<HeroPose, MascotMood> = {
    sign: 'smile',
    shy: 'shy',
    wink: 'wink',
    happy: 'happy',
    angry: 'angry',
    tired: 'tired',
    confused: 'confused',
  };

  const isSign = pose === 'sign';

  return (
    <svg
      className={className}
      viewBox="0 0 320 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Torso / Hoodie */}
      <path
        d="M90 212c-16 14-26 42-28 84l196 0c-2-42-12-70-28-84-20-16-45-20-70-20s-50 4-70 20z"
        fill="#535966"
        stroke="#0b0f1a"
        strokeWidth="4.8"
        strokeLinejoin="round"
      />
      {/* Inner Shirt & Hoodie Collar */}
      <path
        d="M116 196l44 36 44-36c-12-4-28-6-44-6s-32 2-44 6z"
        fill="#e9f3ff"
        stroke="#0b0f1a"
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
      <path
        d="M104 202c10 18 28 30 56 30s46-12 56-30"
        fill="none"
        stroke="#0b0f1a"
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* Head */}
      <g transform="translate(5, 8)">
        <ChibiHairBackAndFace mood={moodMap[pose]} />
      </g>

      {/* Signboard vs Posing Hands */}
      {isSign ? (
        <g>
          {/* White Signboard held in front */}
          <rect
            x="55"
            y="264"
            width="210"
            height="92"
            rx="12"
            fill="#ffffff"
            stroke="#0b0f1a"
            strokeWidth="4.6"
          />
          <rect x="61" y="270" width="198" height="80" rx="8" fill="#fafdff" />
          {/* Left Chibi Fingers gripping sign */}
          <g fill="#ffe9de" stroke="#0b0f1a" strokeWidth="3.8">
            <rect x="38" y="286" width="24" height="14" rx="7" />
            <rect x="36" y="302" width="26" height="14" rx="7" />
            <rect x="40" y="318" width="22" height="14" rx="7" />
          </g>
          {/* Right Chibi Fingers gripping sign */}
          <g fill="#ffe9de" stroke="#0b0f1a" strokeWidth="3.8">
            <rect x="258" y="286" width="24" height="14" rx="7" />
            <rect x="258" y="302" width="26" height="14" rx="7" />
            <rect x="258" y="318" width="22" height="14" rx="7" />
          </g>
        </g>
      ) : pose === 'happy' || pose === 'wink' ? (
        <g>
          {/* Waving hand */}
          <circle cx="58" cy="242" r="20" fill="#ffe9de" stroke="#0b0f1a" strokeWidth="4.2" />
          <path d="M50 232v-14M58 228v-16M66 232v-12" stroke="#0b0f1a" strokeWidth="3.8" strokeLinecap="round" />
          <circle cx="262" cy="272" r="18" fill="#ffe9de" stroke="#0b0f1a" strokeWidth="4.2" />
        </g>
      ) : pose === 'shy' ? (
        <g>
          {/* Hands tucked near cheeks */}
          <ellipse cx="108" cy="242" rx="18" ry="16" fill="#ffe9de" stroke="#0b0f1a" strokeWidth="4.2" />
          <ellipse cx="212" cy="242" rx="18" ry="16" fill="#ffe9de" stroke="#0b0f1a" strokeWidth="4.2" />
        </g>
      ) : (
        <g>
          {/* Crossed / resting arms */}
          <rect
            x="92"
            y="256"
            width="136"
            height="34"
            rx="16"
            fill="#666e7d"
            stroke="#0b0f1a"
            strokeWidth="4.2"
          />
          <circle cx="94" cy="273" r="14" fill="#ffe9de" stroke="#0b0f1a" strokeWidth="3.8" />
          <circle cx="226" cy="273" r="14" fill="#ffe9de" stroke="#0b0f1a" strokeWidth="3.8" />
        </g>
      )}
    </svg>
  );
};
