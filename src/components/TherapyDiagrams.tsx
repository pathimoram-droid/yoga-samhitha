import React from 'react';

export type DiagramKey =
  | 'chandra-bhedana'
  | 'anulom-vilom'
  | 'bhramari'
  | 'apana-vayu-mudra'
  | 'gyan-mudra'
  | 'sukhasana'
  | 'cat-cow'
  | 'balasana'
  | 'viparita-karani'
  | 'shavasana'
  | 'default-pranayama'
  | 'default-mudra'
  | 'default-asana';

interface TherapyDiagramProps {
  kind: DiagramKey;
  label?: string;
}

const FRAME =
  'w-full h-auto rounded-md border border-[#D4AF37]/35 bg-[#FAF8F2] text-[#14452F]';

export const TherapyDiagram: React.FC<TherapyDiagramProps> = ({ kind, label }) => {
  const ariaLabel = label || kind.replace(/-/g, ' ');

  switch (kind) {
    case 'chandra-bhedana':
    case 'anulom-vilom':
    case 'default-pranayama': {
      const isLeftOnly = kind === 'chandra-bhedana';
      return (
        <svg viewBox="0 0 220 150" className={FRAME} role="img" aria-label={ariaLabel}>
          <rect x="0" y="0" width="220" height="150" fill="#FAF8F2" />
          {/* Soft aura halo */}
          <circle cx="110" cy="60" r="44" fill="#D4AF37" fillOpacity="0.1" />
          {/* Breath flow arcs */}
          <path
            d="M72 52 C52 44, 52 24, 78 22"
            fill="none"
            stroke="#2E7D32"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <polygon points="78,18 86,22 78,26" fill="#2E7D32" />
          <path
            d={isLeftOnly ? 'M148 52 C168 62, 168 82, 146 86' : 'M148 52 C168 44, 168 24, 142 22'}
            fill="none"
            stroke="#D4AF37"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray={isLeftOnly ? '4 3' : undefined}
          />
          <polygon
            points={isLeftOnly ? '146,82 138,87 147,90' : '142,18 134,22 142,26'}
            fill="#D4AF37"
          />
          {/* Mat */}
          <rect x="34" y="128" width="152" height="8" rx="4" fill="#D4AF37" fillOpacity="0.45" />
          {/* Seated cross-legged modest silhouette */}
          <ellipse cx="110" cy="118" rx="44" ry="13" fill="#14452F" fillOpacity="0.88" />
          <path
            d="M84 114 C84 82, 92 70, 110 70 C128 70, 136 82, 136 114 Z"
            fill="#2E7D32"
            fillOpacity="0.85"
          />
          {/* Neck & Head */}
          <rect x="104" y="59" width="12" height="12" rx="4" fill="#F2DEC6" />
          <circle cx="110" cy="48" r="15" fill="#F2DEC6" stroke="#14452F" strokeWidth="1.6" />
          <path d="M96 46 C96 31, 124 31, 124 46 C120 39, 100 39, 96 46 Z" fill="#14452F" />
          {/* Closed calm eyes */}
          <path d="M103 48 Q106 50 108 48" fill="none" stroke="#14452F" strokeWidth="1.4" />
          <path d="M112 48 Q114 50 117 48" fill="none" stroke="#14452F" strokeWidth="1.4" />
          {/* Right hand raised softly to nose */}
          <path
            d="M126 78 C134 72, 128 54, 115 52"
            fill="none"
            stroke="#14452F"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="114" cy="52" r="3.2" fill="#F2DEC6" stroke="#14452F" strokeWidth="1" />
          {/* Left arm resting in chin mudra */}
          <path
            d="M90 80 L76 108 L86 112"
            fill="none"
            stroke="#14452F"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="87" cy="111" r="3" fill="#F2DEC6" stroke="#14452F" strokeWidth="1" />
          {/* Minimal channel labels */}
          <text x="58" y="34" fontSize="8" fill="#14452F" fontWeight="600" textAnchor="middle">
            {isLeftOnly ? 'IN (L)' : 'L'}
          </text>
          <text x="164" y="34" fontSize="8" fill="#B69228" fontWeight="600" textAnchor="middle">
            {isLeftOnly ? 'OUT (R)' : 'R'}
          </text>
        </svg>
      );
    }

    case 'bhramari':
      return (
        <svg viewBox="0 0 220 150" className={FRAME} role="img" aria-label={ariaLabel}>
          <rect x="0" y="0" width="220" height="150" fill="#FAF8F2" />
          {/* Sound vibration waves */}
          <circle cx="110" cy="48" r="28" fill="none" stroke="#D4AF37" strokeWidth="1.4" strokeOpacity="0.8" />
          <circle cx="110" cy="48" r="38" fill="none" stroke="#2E7D32" strokeWidth="1.2" strokeDasharray="3 4" strokeOpacity="0.7" />
          <circle cx="110" cy="48" r="48" fill="none" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.45" />
          {/* Mat */}
          <rect x="34" y="128" width="152" height="8" rx="4" fill="#D4AF37" fillOpacity="0.45" />
          {/* Seated modest body */}
          <ellipse cx="110" cy="118" rx="44" ry="13" fill="#14452F" fillOpacity="0.88" />
          <path d="M84 114 C84 82, 92 70, 110 70 C128 70, 136 82, 136 114 Z" fill="#2E7D32" fillOpacity="0.85" />
          <rect x="104" y="59" width="12" height="12" rx="4" fill="#F2DEC6" />
          <circle cx="110" cy="48" r="15" fill="#F2DEC6" stroke="#14452F" strokeWidth="1.6" />
          <path d="M96 46 C96 31, 124 31, 124 46 C120 39, 100 39, 96 46 Z" fill="#14452F" />
          {/* Both arms softly raised to ears/eyes */}
          <path d="M86 80 L76 58 L95 49" fill="none" stroke="#14452F" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M134 80 L144 58 L125 49" fill="none" stroke="#14452F" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="96" cy="49" r="3" fill="#F2DEC6" stroke="#14452F" strokeWidth="1" />
          <circle cx="124" cy="49" r="3" fill="#F2DEC6" stroke="#14452F" strokeWidth="1" />
          <text x="110" y="146" fontSize="8" fill="#14452F" fontWeight="600" textAnchor="middle">
            Gentle Humming Exhale
          </text>
        </svg>
      );

    case 'apana-vayu-mudra':
      return (
        <svg viewBox="0 0 220 150" className={FRAME} role="img" aria-label={ariaLabel}>
          <rect x="0" y="0" width="220" height="150" fill="#FAF8F2" />
          <circle cx="110" cy="75" r="54" fill="#D4AF37" fillOpacity="0.1" stroke="#D4AF37" strokeWidth="1.2" />
          {/* Palm base */}
          <path
            d="M84 128 L84 86 C84 78, 136 78, 136 86 L136 128 Z"
            fill="#F2DEC6"
            stroke="#14452F"
            strokeWidth="2"
          />
          {/* Little finger straight */}
          <rect x="128" y="42" width="9" height="44" rx="4.5" fill="#F2DEC6" stroke="#14452F" strokeWidth="1.8" />
          {/* Middle & Ring fingers curving to thumb */}
          <path d="M106 82 C104 52, 108 38, 114 48 C117 55, 113 68, 104 75" fill="#F2DEC6" stroke="#14452F" strokeWidth="1.8" />
          <path d="M118 82 C121 54, 123 43, 117 52 C113 58, 109 69, 104 75" fill="#F2DEC6" stroke="#14452F" strokeWidth="1.8" />
          {/* Index finger folded down to thumb base */}
          <path d="M90 82 C88 64, 96 68, 99 88" fill="#F2DEC6" stroke="#14452F" strokeWidth="2" />
          {/* Thumb tip meeting middle & ring */}
          <path d="M84 102 C78 86, 94 74, 106 75" fill="none" stroke="#14452F" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="105" cy="74" r="5" fill="#D4AF37" fillOpacity="0.6" stroke="#14452F" strokeWidth="1.5" />
          <text x="110" y="143" fontSize="8" fill="#14452F" fontWeight="600" textAnchor="middle">
            Index folded · Mid + Ring + Thumb meet
          </text>
        </svg>
      );

    case 'gyan-mudra':
    case 'default-mudra':
      return (
        <svg viewBox="0 0 220 150" className={FRAME} role="img" aria-label={ariaLabel}>
          <rect x="0" y="0" width="220" height="150" fill="#FAF8F2" />
          <circle cx="110" cy="74" r="54" fill="#D4AF37" fillOpacity="0.1" stroke="#D4AF37" strokeWidth="1.2" />
          {/* Palm */}
          <path
            d="M86 128 L86 84 C86 76, 134 76, 134 84 L134 128 Z"
            fill="#F2DEC6"
            stroke="#14452F"
            strokeWidth="2"
          />
          {/* Middle, ring, little extended straight */}
          <rect x="103" y="28" width="9" height="54" rx="4.5" fill="#F2DEC6" stroke="#14452F" strokeWidth="1.8" />
          <rect x="114" y="34" width="9" height="48" rx="4.5" fill="#F2DEC6" stroke="#14452F" strokeWidth="1.8" />
          <rect x="125" y="45" width="8.5" height="39" rx="4.2" fill="#F2DEC6" stroke="#14452F" strokeWidth="1.8" />
          {/* Thumb & Index circle */}
          <path
            d="M86 98 C72 82, 82 54, 98 62"
            fill="none"
            stroke="#14452F"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M98 84 C98 70, 99 64, 96 62"
            fill="none"
            stroke="#14452F"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="96" cy="63" r="6" fill="#D4AF37" fillOpacity="0.55" stroke="#14452F" strokeWidth="1.5" />
          <text x="110" y="143" fontSize="8" fill="#14452F" fontWeight="600" textAnchor="middle">
            Thumb &amp; Index tips gently touch
          </text>
        </svg>
      );

    case 'sukhasana':
    case 'default-asana':
      return (
        <svg viewBox="0 0 220 150" className={FRAME} role="img" aria-label={ariaLabel}>
          <rect x="0" y="0" width="220" height="150" fill="#FAF8F2" />
          <rect x="28" y="124" width="164" height="8" rx="4" fill="#D4AF37" fillOpacity="0.45" />
          {/* Alignment vertical line */}
          <line x1="110" y1="22" x2="110" y2="124" stroke="#D4AF37" strokeWidth="1.2" strokeDasharray="3 3" />
          {/* Seated cushion */}
          <ellipse cx="110" cy="120" rx="38" ry="6" fill="#B69228" fillOpacity="0.35" />
          {/* Crossed legs */}
          <ellipse cx="110" cy="113" rx="46" ry="12" fill="#14452F" />
          {/* Torso */}
          <path d="M88 109 C88 78, 94 64, 110 64 C126 64, 132 78, 132 109 Z" fill="#2E7D32" />
          {/* Arms relaxed to knees */}
          <path d="M92 72 L74 106 L86 109" fill="none" stroke="#14452F" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M128 72 L146 106 L134 109" fill="none" stroke="#14452F" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Head */}
          <circle cx="110" cy="44" r="14" fill="#F2DEC6" stroke="#14452F" strokeWidth="1.6" />
          <path d="M97 42 C97 28, 123 28, 123 42 Z" fill="#14452F" />
          <text x="110" y="144" fontSize="8" fill="#14452F" fontWeight="600" textAnchor="middle">
            Tall Spine · Relaxed Shoulders
          </text>
        </svg>
      );

    case 'cat-cow':
      return (
        <svg viewBox="0 0 220 150" className={FRAME} role="img" aria-label={ariaLabel}>
          <rect x="0" y="0" width="220" height="150" fill="#FAF8F2" />
          <rect x="24" y="122" width="172" height="8" rx="4" fill="#D4AF37" fillOpacity="0.45" />
          {/* Spine curve guide */}
          <path d="M68 62 Q112 36 154 64" fill="none" stroke="#D4AF37" strokeWidth="1.8" strokeDasharray="4 3" />
          {/* Kneeling legs */}
          <path d="M68 82 L68 118 L48 118" fill="none" stroke="#14452F" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          {/* Arched back (Cat/Cow) */}
          <path d="M68 80 Q112 60 150 78" fill="none" stroke="#2E7D32" strokeWidth="16" strokeLinecap="round" />
          {/* Arms straight down */}
          <line x1="150" y1="78" x2="150" y2="119" stroke="#14452F" strokeWidth="7" strokeLinecap="round" />
          {/* Head */}
          <circle cx="170" cy="68" r="11.5" fill="#F2DEC6" stroke="#14452F" strokeWidth="1.6" />
          <text x="110" y="144" fontSize="8" fill="#14452F" fontWeight="600" textAnchor="middle">
            Inhale Soft Arch · Exhale Gentle Round
          </text>
        </svg>
      );

    case 'balasana':
      return (
        <svg viewBox="0 0 220 150" className={FRAME} role="img" aria-label={ariaLabel}>
          <rect x="0" y="0" width="220" height="150" fill="#FAF8F2" />
          <rect x="22" y="122" width="176" height="8" rx="4" fill="#D4AF37" fillOpacity="0.45" />
          {/* Support cushion under forehead */}
          <rect x="138" y="102" width="38" height="20" rx="6" fill="#D4AF37" fillOpacity="0.55" stroke="#B69228" strokeWidth="1.2" />
          {/* Folded legs */}
          <path d="M52 114 L92 114 L64 90" fill="none" stroke="#14452F" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
          {/* Rounded folded torso */}
          <path d="M62 88 Q108 62 150 94" fill="none" stroke="#2E7D32" strokeWidth="18" strokeLinecap="round" />
          {/* Forehead resting on bolster */}
          <circle cx="158" cy="92" r="12" fill="#F2DEC6" stroke="#14452F" strokeWidth="1.6" />
          {/* Extended arms */}
          <path d="M138 96 L186 116" fill="none" stroke="#14452F" strokeWidth="5" strokeLinecap="round" />
          <text x="110" y="144" fontSize="8" fill="#14452F" fontWeight="600" textAnchor="middle">
            Supported Forehead Above Heart Level
          </text>
        </svg>
      );

    case 'viparita-karani':
      return (
        <svg viewBox="0 0 220 150" className={FRAME} role="img" aria-label={ariaLabel}>
          <rect x="0" y="0" width="220" height="150" fill="#FAF8F2" />
          {/* Wall */}
          <rect x="158" y="14" width="12" height="114" fill="#14452F" fillOpacity="0.18" stroke="#14452F" strokeWidth="1" />
          {/* Floor mat */}
          <rect x="24" y="120" width="136" height="8" rx="4" fill="#D4AF37" fillOpacity="0.45" />
          {/* Cushion under hips */}
          <rect x="122" y="110" width="30" height="10" rx="4" fill="#D4AF37" fillOpacity="0.6" />
          {/* Legs vertically resting on wall */}
          <line x1="146" y1="108" x2="149" y2="26" stroke="#14452F" strokeWidth="10" strokeLinecap="round" />
          {/* Torso lying flat */}
          <line x1="72" y1="112" x2="142" y2="110" stroke="#2E7D32" strokeWidth="15" strokeLinecap="round" />
          {/* Head resting */}
          <circle cx="54" cy="108" r="11" fill="#F2DEC6" stroke="#14452F" strokeWidth="1.6" />
          <text x="108" y="144" fontSize="8" fill="#14452F" fontWeight="600" textAnchor="middle">
            Mild Elevation · 5–8 Min Rest
          </text>
        </svg>
      );

    case 'shavasana':
      return (
        <svg viewBox="0 0 220 150" className={FRAME} role="img" aria-label={ariaLabel}>
          <rect x="0" y="0" width="220" height="150" fill="#FAF8F2" />
          {/* Gentle breath wave above abdomen */}
          <path d="M88 68 Q110 54 132 68" fill="none" stroke="#D4AF37" strokeWidth="1.6" strokeDasharray="3 3" />
          <rect x="20" y="106" width="180" height="8" rx="4" fill="#D4AF37" fillOpacity="0.45" />
          {/* Head */}
          <circle cx="44" cy="94" r="11" fill="#F2DEC6" stroke="#14452F" strokeWidth="1.6" />
          {/* Torso */}
          <line x1="60" y1="98" x2="116" y2="98" stroke="#2E7D32" strokeWidth="14" strokeLinecap="round" />
          {/* Legs */}
          <line x1="120" y1="98" x2="188" y2="98" stroke="#14452F" strokeWidth="9" strokeLinecap="round" />
          <text x="110" y="132" fontSize="8.5" fill="#14452F" fontWeight="600" textAnchor="middle">
            10-Min Shavasana · Slow Abdominal Breath
          </text>
        </svg>
      );
  }
};
