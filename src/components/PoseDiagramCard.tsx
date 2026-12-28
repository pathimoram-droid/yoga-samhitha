import { useId } from 'react';
import { PoseGuideEntry } from '../data/posePracticeGuide';

interface PoseDiagramCardProps {
  item: PoseGuideEntry;
  variant?: 'card' | 'detail';
  className?: string;
}

const FOREST = '#14452F';
const FOREST_MID = '#1E5B3F';
const SAGE = '#2E7D32';
const GOLD = '#D4AF37';
const GOLD_SOFT = '#E8D28A';
const IVORY_DARK = '#E9E2CF';

function BgHalo({ variant, haloId, matId }: { variant: 'card' | 'detail'; haloId: string; matId: string }) {
  return (
    <g>
      <defs>
        <radialGradient id={haloId} cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="68%" stopColor="#F6F1E3" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#EAE3CE" stopOpacity="1" />
        </radialGradient>
        <linearGradient id={matId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={GOLD} stopOpacity="0.1" />
          <stop offset="18%" stopColor={FOREST} stopOpacity="0.28" />
          <stop offset="50%" stopColor={FOREST} stopOpacity="0.42" />
          <stop offset="82%" stopColor={FOREST} stopOpacity="0.28" />
          <stop offset="100%" stopColor={GOLD} stopOpacity="0.1" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="400" height="300" fill={`url(#${haloId})`} />

      {/* Subtle architectural corner rules */}
      <g stroke={GOLD} strokeOpacity={variant === 'detail' ? 0.55 : 0.42} strokeWidth="1.2" fill="none">
        <path d="M 18 36 L 18 18 L 36 18" />
        <path d="M 382 36 L 382 18 L 364 18" />
        <path d="M 18 264 L 18 282 L 36 282" />
        <path d="M 382 264 L 382 282 L 364 282" />
      </g>

      {/* Concentric sacred-geometry halo */}
      <circle cx="200" cy="144" r="98" fill="none" stroke={GOLD} strokeOpacity="0.22" strokeWidth="1" />
      <circle
        cx="200"
        cy="144"
        r="82"
        fill="none"
        stroke={FOREST}
        strokeOpacity="0.08"
        strokeWidth="1"
        strokeDasharray="3 5"
      />
      <ellipse cx="200" cy="252" rx="134" ry="8" fill={FOREST} fillOpacity="0.06" />
      <line x1="56" y1="252" x2="344" y2="252" stroke={`url(#${matId})`} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

/** Graceful anatomical limb helper (thick rounded capsule stroke + optional inner highlight) */
function Limb({
  d,
  w = 13,
  color = FOREST,
  opacity = 1,
}: {
  d: string;
  w?: number;
  color?: string;
  opacity?: number;
}) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={w}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeOpacity={opacity}
    />
  );
}

function JointDot({ cx, cy, r = 3.2 }: { cx: number; cy: number; r?: number }) {
  return <circle cx={cx} cy={cy} r={r} fill={GOLD} stroke="#FAF8F2" strokeWidth="1.2" />;
}

function Head({ cx, cy, r = 16 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={FOREST} />
      <circle cx={cx - r * 0.28} cy={cy - r * 0.25} r={r * 0.22} fill={SAGE} fillOpacity="0.35" />
    </g>
  );
}

/** Reusable serene seated meditator base for Pranayama cards */
function MeditatorBase({
  armVariant = 'knees',
  chinTuck = false,
  spineGlow = false,
}: {
  armVariant?: 'knees' | 'nasagra' | 'bhramari' | 'belly' | 'heart' | 'chin';
  chinTuck?: boolean;
  spineGlow?: boolean;
}) {
  const headY = chinTuck ? 96 : 90;
  return (
    <g>
      {/* Subtle cushion pad */}
      <ellipse cx="200" cy="242" rx="74" ry="12" fill={IVORY_DARK} stroke={GOLD} strokeOpacity="0.55" strokeWidth="1.2" />

      {/* Crossed legs (Lotus/Sukhasana silhouette) */}
      <path
        d="M 140 236 C 142 214, 166 206, 200 206 C 234 206, 258 214, 260 236 C 242 246, 158 246, 140 236 Z"
        fill={FOREST}
      />
      <path d="M 152 224 Q 200 238 248 224" fill="none" stroke={GOLD_SOFT} strokeOpacity="0.45" strokeWidth="1.6" />

      {/* Torso */}
      <path
        d="M 172 132 C 172 119, 185 114, 200 114 C 215 114, 228 119, 228 132 L 222 210 C 210 214, 190 214, 178 210 Z"
        fill={FOREST}
      />

      {/* Central spinal subtle guide */}
      {spineGlow ? (
        <line x1="200" y1="112" x2="200" y2="212" stroke={GOLD} strokeWidth="2.5" strokeOpacity="0.85" strokeLinecap="round" />
      ) : (
        <line x1="200" y1="120" x2="200" y2="205" stroke={GOLD_SOFT} strokeWidth="1.2" strokeOpacity="0.35" strokeDasharray="3 4" />
      )}

      {/* Neck & Head */}
      <rect x="193" y={headY + 12} width="14" height="15" rx="6" fill={FOREST} />
      <Head cx={200} cy={headY} r={17} />

      {/* Arms by variant */}
      {armVariant === 'knees' && (
        <g>
          <Limb d="M 174 130 Q 154 170 150 212" w={12} color={FOREST_MID} />
          <Limb d="M 226 130 Q 246 170 250 212" w={12} color={FOREST_MID} />
          <circle cx="149" cy="215" r="5" fill={GOLD} fillOpacity="0.9" />
          <circle cx="251" cy="215" r="5" fill={GOLD} fillOpacity="0.9" />
        </g>
      )}

      {armVariant === 'nasagra' && (
        <g>
          {/* Left arm resting calmly on knee */}
          <Limb d="M 174 130 Q 154 170 150 212" w={12} color={FOREST_MID} />
          <circle cx="149" cy="215" r="4.5" fill={GOLD} />
          {/* Right arm raised in Nasagra mudra to nose */}
          <Limb d="M 226 130 Q 242 152 232 162 Q 214 146 206 100" w={11.5} color={FOREST_MID} />
          <circle cx="205" cy="96" r="4.5" fill={GOLD} />
        </g>
      )}

      {armVariant === 'bhramari' && (
        <g>
          <Limb d="M 174 130 Q 140 120 156 96 Q 170 86 184 90" w={11} color={FOREST_MID} />
          <Limb d="M 226 130 Q 260 120 244 96 Q 230 86 216 90" w={11} color={FOREST_MID} />
          <JointDot cx={183} cy={91} r={3.5} />
          <JointDot cx={217} cy={91} r={3.5} />
        </g>
      )}

      {armVariant === 'belly' && (
        <g>
          <Limb d="M 174 130 Q 156 164 188 184" w={11.5} color={FOREST_MID} />
          <Limb d="M 226 130 Q 244 164 212 184" w={11.5} color={FOREST_MID} />
          <circle cx="200" cy="184" r="6" fill={GOLD} fillOpacity="0.88" />
        </g>
      )}

      {armVariant === 'heart' && (
        <g>
          <Limb d="M 174 130 Q 156 154 190 152" w={11.5} color={FOREST_MID} />
          <Limb d="M 226 130 Q 244 154 210 152" w={11.5} color={FOREST_MID} />
          <circle cx="200" cy="152" r="5.5" fill={GOLD} fillOpacity="0.9" />
        </g>
      )}

      {armVariant === 'chin' && (
        <g>
          <Limb d="M 174 130 Q 154 170 150 212" w={12} color={FOREST_MID} />
          <Limb d="M 226 130 Q 246 170 250 212" w={12} color={FOREST_MID} />
          <circle cx="149" cy="215" r="5" fill={GOLD} fillOpacity="0.9" />
          <circle cx="251" cy="215" r="5" fill={GOLD} fillOpacity="0.9" />
          {/* Gentle Jalandhara Bandha arc */}
          <path d="M 184 114 Q 200 124 216 114" fill="none" stroke={GOLD} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}

/** Crisp, golden arrowhead helper */
function BreathArrowHead({ x, y, angle, color = GOLD }: { x: number; y: number; angle: number; color?: string }) {
  return (
    <polygon
      points="-4,-3.5 4,0 -4,3.5"
      fill={color}
      transform={`translate(${x},${y}) rotate(${angle})`}
    />
  );
}

function renderPranayama(id: string) {
  switch (id) {
    case 'bhramari-pranayama':
      return (
        <g>
          <MeditatorBase armVariant="bhramari" />
          {/* Concentric humming vibration arcs */}
          {[32, 46, 60].map((r, i) => (
            <g key={r} stroke={GOLD} strokeWidth={2 - i * 0.4} fill="none" strokeOpacity={0.9 - i * 0.22}>
              <path d={`M ${200 - r} 74 A ${r} ${r} 0 0 1 ${200 - r * 0.55} ${90 - r * 0.85}`} />
              <path d={`M ${200 + r} 74 A ${r} ${r} 0 0 0 ${200 + r * 0.55} ${90 - r * 0.85}`} />
            </g>
          ))}
          <path d="M 180 56 Q 200 44 220 56" fill="none" stroke={GOLD} strokeWidth="1.8" strokeDasharray="3 3" />
        </g>
      );

    case 'anulom-vilom':
      return (
        <g>
          <MeditatorBase armVariant="nasagra" />
          {/* Balanced alternating nostril arcs */}
          <path d="M 146 66 C 146 42, 188 42, 194 82" fill="none" stroke={SAGE} strokeWidth="2.4" strokeLinecap="round" />
          <BreathArrowHead x={194} y={81} angle={84} color={SAGE} />
          <path d="M 206 82 C 212 42, 254 42, 254 66" fill="none" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" />
          <BreathArrowHead x={254} y={67} angle={90} color={GOLD} />
          <circle cx="200" cy="48" r="3" fill={GOLD} />
        </g>
      );

    case 'nadi-shodhana':
      return (
        <g>
          <MeditatorBase armVariant="nasagra" spineGlow />
          {/* Ida & Pingala spiral channels */}
          <path
            d="M 200 212 C 170 194, 230 174, 200 156 C 170 138, 230 120, 200 100"
            fill="none"
            stroke={SAGE}
            strokeWidth="2.1"
            strokeOpacity="0.85"
          />
          <path
            d="M 200 212 C 230 194, 170 174, 200 156 C 230 138, 170 120, 200 100"
            fill="none"
            stroke={GOLD}
            strokeWidth="2.1"
            strokeOpacity="0.9"
          />
          <circle cx="200" cy="70" r="4" fill={GOLD} fillOpacity="0.9" />
          <circle cx="200" cy="70" r="9" fill="none" stroke={GOLD} strokeWidth="1.2" strokeOpacity="0.6" />
        </g>
      );

    case 'kapalabhati':
      return (
        <g>
          <MeditatorBase armVariant="belly" />
          {/* Brisk inward abdominal pump */}
          <path d="M 164 176 L 180 176" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" />
          <BreathArrowHead x={182} y={176} angle={0} />
          <path d="M 236 176 L 220 176" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" />
          <BreathArrowHead x={218} y={176} angle={180} />
          {/* Brisk nasal exhalation puffs */}
          <path d="M 192 66 Q 178 46 164 38" fill="none" stroke={GOLD} strokeWidth="2.2" strokeLinecap="round" />
          <BreathArrowHead x={162} y={37} angle={-148} />
          <path d="M 208 66 Q 222 46 236 38" fill="none" stroke={GOLD} strokeWidth="2.2" strokeLinecap="round" />
          <BreathArrowHead x={238} y={37} angle={-32} />
          <path d="M 194 46 L 200 32 L 206 46" fill="none" stroke={SAGE} strokeWidth="2" strokeLinecap="round" />
        </g>
      );

    case 'bhastrika':
      return (
        <g>
          <MeditatorBase armVariant="knees" />
          {/* Dual chest bellows expansion & contraction */}
          <path d="M 162 138 Q 134 156 162 174" fill="none" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 150 144 Q 124 156 150 168" fill="none" stroke={SAGE} strokeWidth="1.9" strokeLinecap="round" strokeOpacity="0.85" />
          <path d="M 238 138 Q 266 156 238 174" fill="none" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 250 144 Q 276 156 250 168" fill="none" stroke={SAGE} strokeWidth="1.9" strokeLinecap="round" strokeOpacity="0.85" />
          {/* Vertical forceful arrows */}
          <path d="M 188 64 L 188 38" stroke={GOLD} strokeWidth="2.2" strokeLinecap="round" />
          <BreathArrowHead x={188} y={36} angle={-90} />
          <path d="M 212 38 L 212 64" stroke={SAGE} strokeWidth="2.2" strokeLinecap="round" />
          <BreathArrowHead x={212} y={66} angle={90} color={SAGE} />
        </g>
      );

    case 'sheetali-sheetkari':
      return (
        <g>
          <MeditatorBase armVariant="knees" />
          {/* Cooling wavy inward streams */}
          <path
            d="M 118 82 Q 136 72 152 84 T 182 94"
            fill="none"
            stroke="#3B7A8C"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <BreathArrowHead x={183} y={94} angle={15} color="#3B7A8C" />
          <path
            d="M 282 82 Q 264 72 248 84 T 218 94"
            fill="none"
            stroke="#3B7A8C"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <BreathArrowHead x={217} y={94} angle={165} color="#3B7A8C" />
          <path d="M 186 52 Q 200 42 214 52" fill="none" stroke={GOLD} strokeWidth="1.6" strokeDasharray="3 3" />
          <circle cx="200" cy="40" r="3.5" fill="#3B7A8C" fillOpacity="0.7" />
        </g>
      );

    case 'ujjayi-pranayama':
      return (
        <g>
          <MeditatorBase armVariant="heart" />
          {/* Gentle ocean-wave resonance across throat & upper chest */}
          <path
            d="M 134 114 Q 150 104 166 114 T 194 114"
            fill="none"
            stroke={GOLD}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M 206 114 Q 222 104 238 114 T 266 114"
            fill="none"
            stroke={GOLD}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="200" cy="116" r="6" fill="none" stroke={GOLD} strokeWidth="1.8" />
          <path
            d="M 148 130 Q 174 122 200 130 T 252 130"
            fill="none"
            stroke={SAGE}
            strokeWidth="1.8"
            strokeOpacity="0.75"
          />
        </g>
      );

    case 'surya-bhedana':
      return (
        <g>
          <MeditatorBase armVariant="nasagra" />
          {/* Sun emblem on right side (Pingala) */}
          <g transform="translate(274, 72)">
            <circle cx="0" cy="0" r="11" fill={GOLD} fillOpacity="0.92" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="0"
                y1="-15"
                x2="0"
                y2="-19"
                stroke={GOLD}
                strokeWidth="2"
                strokeLinecap="round"
                transform={`rotate(${deg})`}
              />
            ))}
          </g>
          <path d="M 254 80 Q 228 80 208 90" fill="none" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" />
          <BreathArrowHead x={206} y={91} angle={155} />
          <path d="M 190 92 Q 162 96 142 110" fill="none" stroke={SAGE} strokeWidth="1.8" strokeDasharray="4 4" />
        </g>
      );

    case 'chandra-bhedana':
      return (
        <g>
          <MeditatorBase armVariant="nasagra" />
          {/* Crescent moon emblem on left side (Ida) */}
          <path
            d="M 124 58 A 14 14 0 1 0 138 82 A 10 10 0 1 1 124 58 Z"
            fill={FOREST_MID}
            stroke={GOLD}
            strokeWidth="1.4"
          />
          <path d="M 146 80 Q 172 80 192 90" fill="none" stroke="#3B7A8C" strokeWidth="2.4" strokeLinecap="round" />
          <BreathArrowHead x={194} y={91} angle={25} color="#3B7A8C" />
          <path d="M 210 92 Q 238 96 258 110" fill="none" stroke={GOLD} strokeWidth="1.8" strokeDasharray="4 4" />
        </g>
      );

    case 'sama-vritti':
      return (
        <g>
          <MeditatorBase armVariant="knees" />
          {/* Crisp 4-sided Box Breath frame */}
          <rect
            x="116"
            y="46"
            width="168"
            height="168"
            rx="10"
            fill="none"
            stroke={GOLD}
            strokeWidth="2.2"
            strokeOpacity="0.88"
          />
          <BreathArrowHead x={200} y={46} angle={0} />
          <BreathArrowHead x={284} y={130} angle={90} />
          <BreathArrowHead x={200} y={214} angle={180} />
          <BreathArrowHead x={116} y={130} angle={-90} />
          {[
            [116, 46],
            [284, 46],
            [284, 214],
            [116, 214],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4.5" fill={FOREST} stroke={GOLD} strokeWidth="1.5" />
          ))}
        </g>
      );

    case 'dirgha-pranayama':
      return (
        <g>
          <MeditatorBase armVariant="belly" />
          {/* Three-part horizontal expansion wave bands: belly, ribs, chest */}
          <ellipse cx="200" cy="186" rx="34" ry="8" fill="none" stroke={GOLD} strokeWidth="2.2" />
          <ellipse cx="200" cy="160" rx="39" ry="9" fill="none" stroke={SAGE} strokeWidth="2.2" />
          <ellipse cx="200" cy="134" rx="32" ry="8" fill="none" stroke={GOLD_SOFT} strokeWidth="2.2" />
          <path d="M 140 192 L 140 128" stroke={GOLD} strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 3" />
          <BreathArrowHead x={140} y={126} angle={-90} />
        </g>
      );

    case 'murcha-pranayama':
      return (
        <g>
          <MeditatorBase armVariant="chin" chinTuck spineGlow />
          {/* Deep stillness crown halo */}
          <circle cx="200" cy="70" r="36" fill="none" stroke={GOLD} strokeWidth="1.8" strokeOpacity="0.85" />
          <circle cx="200" cy="70" r="50" fill="none" stroke={GOLD} strokeWidth="1.1" strokeOpacity="0.45" strokeDasharray="4 4" />
          <circle cx="200" cy="40" r="3.5" fill={GOLD} />
        </g>
      );

    case 'puraka':
      return (
        <g>
          <MeditatorBase armVariant="heart" />
          {/* Smooth inward sweeping inhalation arrows */}
          <path d="M 118 70 Q 158 58 190 88" fill="none" stroke={SAGE} strokeWidth="2.6" strokeLinecap="round" />
          <BreathArrowHead x={192} y={90} angle={42} color={SAGE} />
          <path d="M 282 70 Q 242 58 210 88" fill="none" stroke={SAGE} strokeWidth="2.6" strokeLinecap="round" />
          <BreathArrowHead x={208} y={90} angle={138} color={SAGE} />
          <circle cx="200" cy="150" r="24" fill={GOLD} fillOpacity="0.16" stroke={GOLD} strokeWidth="1.4" />
        </g>
      );

    case 'rechaka':
      return (
        <g>
          <MeditatorBase armVariant="knees" />
          {/* Smooth outward releasing exhalation curves */}
          <path d="M 190 92 Q 152 104 114 82" fill="none" stroke={GOLD} strokeWidth="2.6" strokeLinecap="round" />
          <BreathArrowHead x={112} y={81} angle={-152} />
          <path d="M 210 92 Q 248 104 286 82" fill="none" stroke={GOLD} strokeWidth="2.6" strokeLinecap="round" />
          <BreathArrowHead x={288} y={81} angle={-28} />
          <path d="M 176 248 Q 200 258 224 248" fill="none" stroke={SAGE} strokeWidth="1.6" strokeOpacity="0.65" />
        </g>
      );

    case 'antara-kumbhaka':
      return (
        <g>
          <MeditatorBase armVariant="heart" spineGlow />
          {/* Luminous full internal hold glow */}
          <circle cx="200" cy="152" r="28" fill={GOLD} fillOpacity="0.24" stroke={GOLD} strokeWidth="2.4" />
          <circle cx="200" cy="152" r="14" fill={GOLD} fillOpacity="0.45" />
          <circle cx="200" cy="152" r="40" fill="none" stroke={SAGE} strokeWidth="1.3" strokeDasharray="3 4" />
        </g>
      );

    case 'bahya-kumbhaka':
    default:
      return (
        <g>
          <MeditatorBase armVariant="belly" />
          {/* Serene empty stillness ring around center */}
          <circle
            cx="200"
            cy="158"
            r="34"
            fill="none"
            stroke={GOLD}
            strokeWidth="2.2"
            strokeDasharray="6 5"
          />
          <path d="M 184 182 Q 200 170 216 182" fill="none" stroke={GOLD_SOFT} strokeWidth="2" strokeLinecap="round" />
          <path d="M 184 192 Q 200 182 216 192" fill="none" stroke={GOLD} strokeWidth="1.4" strokeOpacity="0.6" strokeLinecap="round" />
        </g>
      );
  }
}

/** Graceful anatomical palm base for Hasta Mudras */
function MudraHand({
  foldIndex = false,
  foldMiddle = false,
  foldRing = false,
  foldPinky = false,
  touchTips = [] as Array<'index' | 'middle' | 'ring' | 'pinky'>,
  palmFacing = 'up' as 'up' | 'down',
}: {
  foldIndex?: boolean;
  foldMiddle?: boolean;
  foldRing?: boolean;
  foldPinky?: boolean;
  touchTips?: Array<'index' | 'middle' | 'ring' | 'pinky'>;
  palmFacing?: 'up' | 'down';
}) {
  // Base coordinates centered around (200, 168)
  const palmFill = palmFacing === 'up' ? FOREST : FOREST_MID;
  const thumbTip = { x: 148, y: 128 };
  const thumbBase = { x: 170, y: 186 };

  const fingerTip = (
    name: 'index' | 'middle' | 'ring' | 'pinky',
    x: number,
    knuckleY: number,
    tipY: number,
    folded: boolean
  ) => {
    const touches = touchTips.includes(name);
    if (folded) {
      // Fold cleanly inward toward the thumb base mound
      return (
        <g key={name}>
          <path
            d={`M ${x} ${knuckleY} Q ${x - 8} ${knuckleY - 12} ${thumbBase.x + 8} ${thumbBase.y - 6}`}
            fill="none"
            stroke={FOREST}
            strokeWidth="15"
            strokeLinecap="round"
          />
          <circle cx={thumbBase.x + 10} cy={thumbBase.y - 6} r="7" fill={GOLD} fillOpacity="0.35" stroke={GOLD} strokeWidth="1.8" />
        </g>
      );
    }
    if (touches) {
      // Graceful curved arch bringing fingertip cleanly to thumb tip
      return (
        <g key={name}>
          <path
            d={`M ${x} ${knuckleY} C ${x + 4} ${knuckleY - 46}, ${thumbTip.x + 28} ${thumbTip.y - 42}, ${thumbTip.x + 4} ${thumbTip.y}`}
            fill="none"
            stroke={FOREST}
            strokeWidth="15"
            strokeLinecap="round"
          />
          <path
            d={`M ${x} ${knuckleY} C ${x + 4} ${knuckleY - 46}, ${thumbTip.x + 28} ${thumbTip.y - 42}, ${thumbTip.x + 4} ${thumbTip.y}`}
            fill="none"
            stroke={GOLD_SOFT}
            strokeWidth="1.4"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />
        </g>
      );
    }
    // Straight extended relaxed finger
    return (
      <g key={name}>
        <path
          d={`M ${x} ${knuckleY} L ${x + (name === 'pinky' ? 8 : name === 'index' ? -4 : 2)} ${tipY}`}
          fill="none"
          stroke={FOREST}
          strokeWidth={name === 'pinky' ? 12.5 : 15}
          strokeLinecap="round"
        />
        <circle
          cx={x + (name === 'pinky' ? 8 : name === 'index' ? -4 : 2)}
          cy={tipY}
          r={name === 'pinky' ? 3 : 3.5}
          fill={GOLD_SOFT}
          fillOpacity="0.55"
        />
      </g>
    );
  };

  return (
    <g>
      {/* Subtle aura halo around palm */}
      <circle cx="200" cy="148" r="78" fill={GOLD} fillOpacity="0.06" />

      {/* Wrist cuff */}
      <path
        d="M 176 250 L 176 218 C 176 214, 224 214, 224 218 L 224 250 Z"
        fill={FOREST_MID}
      />
      <line x1="172" y1="226" x2="228" y2="226" stroke={GOLD} strokeWidth="2.4" strokeLinecap="round" />

      {/* Open fingers rendered behind palm top for natural overlap */}
      {fingerTip('index', 176, 134, 62, foldIndex)}
      {fingerTip('middle', 198, 128, 48, foldMiddle)}
      {fingerTip('ring', 220, 134, 58, foldRing)}
      {fingerTip('pinky', 239, 146, 84, foldPinky)}

      {/* Rounded Palm */}
      <path
        d="M 164 176 C 160 150, 168 130, 184 128 L 226 130 C 244 134, 250 154, 246 180 C 242 206, 226 222, 200 222 C 178 222, 168 206, 164 176 Z"
        fill={palmFill}
      />
      {/* Delicate palm lines */}
      <path
        d="M 178 166 Q 204 156 232 162"
        fill="none"
        stroke={GOLD_SOFT}
        strokeWidth="1.2"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
      <path
        d="M 182 184 Q 206 182 226 202"
        fill="none"
        stroke={GOLD_SOFT}
        strokeWidth="1.1"
        strokeOpacity="0.35"
        strokeLinecap="round"
      />

      {/* Thumb path (curves to thumb tip, or presses across folded finger) */}
      {foldIndex || foldMiddle || foldRing ? (
        <path
          d={`M 168 190 C 148 184, 152 154, ${thumbBase.x + 22} ${thumbBase.y - 12}`}
          fill="none"
          stroke={FOREST}
          strokeWidth="17"
          strokeLinecap="round"
        />
      ) : (
        <path
          d={`M 168 192 C 144 182, 136 154, ${thumbTip.x} ${thumbTip.y}`}
          fill="none"
          stroke={FOREST}
          strokeWidth="16.5"
          strokeLinecap="round"
        />
      )}

      {/* Gold energetic contact ring */}
      {touchTips.length > 0 && (
        <g>
          <circle cx={thumbTip.x + 2} cy={thumbTip.y} r="13" fill={GOLD} fillOpacity="0.18" stroke={GOLD} strokeWidth="2" />
          <circle cx={thumbTip.x + 2} cy={thumbTip.y} r="4.5" fill={GOLD} />
        </g>
      )}

      {/* Orientation indicator curve (subtle palm-down vs palm-up arc) */}
      {palmFacing === 'down' ? (
        <path d="M 150 242 Q 200 256 250 242" fill="none" stroke={GOLD} strokeWidth="1.6" strokeDasharray="3 4" />
      ) : (
        <path d="M 150 240 Q 200 228 250 240" fill="none" stroke={GOLD} strokeWidth="1.6" strokeOpacity="0.65" />
      )}
    </g>
  );
}

function renderMudra(id: string) {
  switch (id) {
    case 'gyan-mudra':
      return <MudraHand touchTips={['index']} palmFacing="down" />;
    case 'chin-mudra':
      return <MudraHand touchTips={['index']} palmFacing="up" />;
    case 'prana-mudra':
      return <MudraHand touchTips={['ring', 'pinky']} palmFacing="up" />;
    case 'apana-mudra':
      return <MudraHand touchTips={['middle', 'ring']} palmFacing="up" />;
    case 'apana-vayu-mudra':
      return <MudraHand foldIndex touchTips={['middle', 'ring']} palmFacing="up" />;
    case 'surya-mudra':
      return <MudraHand foldRing palmFacing="up" />;
    case 'varuna-mudra':
      return <MudraHand touchTips={['pinky']} palmFacing="up" />;
    case 'shunya-mudra':
    default:
      return <MudraHand foldMiddle palmFacing="up" />;
  }
}

/** Bespoke anatomical illustrations for all 24 Asanas */
function renderAsana(id: string) {
  switch (id) {
    // -------- STANDING (8) --------
    case 'tadasana':
      return (
        <g>
          {/* Vertical golden plumb alignment guide */}
          <line x1="200" y1="30" x2="200" y2="252" stroke={GOLD} strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.7" />
          <Head cx={200} cy={58} r={14} />
          {/* Torso */}
          <path d="M 182 82 L 218 82 L 212 152 L 188 152 Z" fill={FOREST} />
          {/* Arms relaxed alongside body */}
          <Limb d="M 180 86 L 166 164" w={10} color={FOREST_MID} />
          <Limb d="M 220 86 L 234 164" w={10} color={FOREST_MID} />
          {/* Straight legs */}
          <Limb d="M 192 152 L 190 246" w={12.5} />
          <Limb d="M 208 152 L 210 246" w={12.5} />
          <Limb d="M 182 248 L 196 248" w={7} />
          <Limb d="M 204 248 L 218 248" w={7} />
          <JointDot cx={200} cy={152} />
        </g>
      );

    case 'vrikshasana':
      return (
        <g>
          <line x1="196" y1="24" x2="196" y2="252" stroke={GOLD} strokeWidth="1.5" strokeDasharray="4 4" strokeOpacity="0.65" />
          {/* Arms raised smoothly in Anjali overhead */}
          <Limb d="M 180 96 Q 168 62 194 34" w={9.5} color={FOREST_MID} />
          <Limb d="M 212 96 Q 224 62 198 34" w={9.5} color={FOREST_MID} />
          <Head cx={196} cy={70} r={13.5} />
          <path d="M 180 92 L 212 92 L 208 156 L 184 156 Z" fill={FOREST} />
          {/* Left standing leg */}
          <Limb d="M 192 156 L 192 246" w={12.5} />
          <Limb d="M 183 248 L 201 248" w={7} />
          {/* Right lifted leg nestled high on inner thigh */}
          <Limb d="M 205 156 L 246 184 L 202 192" w={11.5} color={FOREST_MID} />
          <JointDot cx={246} cy={184} />
          <circle cx="196" cy="30" r="4" fill={GOLD} />
        </g>
      );

    case 'trikonasana':
      return (
        <g>
          {/* Golden geometric triangle overlay */}
          <polygon
            points="132,248 268,248 228,150"
            fill={GOLD}
            fillOpacity="0.08"
            stroke={GOLD}
            strokeWidth="1.2"
            strokeDasharray="3 4"
          />
          {/* Wide straight legs */}
          <Limb d="M 202 146 L 136 246" w={12.5} />
          <Limb d="M 208 146 L 266 246" w={12.5} />
          <Limb d="M 122 248 L 146 248" w={7} />
          <Limb d="M 258 248 L 280 248" w={7} />
          {/* Side-hinged torso */}
          <Limb d="M 204 146 L 258 118" w={22} />
          <Head cx={274} cy={108} r={13} />
          {/* Vertical arm stack */}
          <Limb d="M 256 118 L 256 46" w={9.5} color={FOREST_MID} />
          <Limb d="M 256 124 L 258 214" w={9.5} color={FOREST_MID} />
          <line x1="256" y1="42" x2="256" y2="218" stroke={GOLD} strokeWidth="1.2" strokeOpacity="0.55" />
          <JointDot cx={256} cy={46} />
          <JointDot cx={258} cy={214} />
        </g>
      );

    case 'utkatasana':
      return (
        <g>
          {/* Side-profile Chair Pose */}
          <Limb d="M 192 98 L 258 46" w={10} color={FOREST_MID} />
          <Head cx={196} cy={82} r={13} />
          {/* Forward-hinged torso */}
          <Limb d="M 164 162 L 194 102" w={22} />
          {/* Deep squat legs */}
          <Limb d="M 164 162 L 222 182 L 210 246" w={13} />
          <Limb d="M 200 248 L 228 248" w={7} />
          {/* Golden knee-over-ankle line */}
          <line x1="222" y1="182" x2="222" y2="252" stroke={GOLD} strokeWidth="1.4" strokeDasharray="3 4" />
          <JointDot cx={222} cy={182} />
          <JointDot cx={164} cy={162} />
        </g>
      );

    case 'virabhadrasana':
      return (
        <g>
          {/* Wide Warrior II lunge */}
          <Limb d="M 192 146 L 122 246" w={12.5} />
          <Limb d="M 206 146 L 260 176 L 262 246" w={13} />
          <Limb d="M 112 248 L 134 248" w={7} />
          <Limb d="M 252 248 L 278 248" w={7} />
          {/* Upright torso */}
          <path d="M 184 94 L 214 94 L 210 154 L 188 154 Z" fill={FOREST} />
          <Head cx={200} cy={72} r={13.5} />
          {/* Horizontal extended arms */}
          <Limb d="M 184 100 L 106 100" w={10} color={FOREST_MID} />
          <Limb d="M 214 100 L 296 100" w={10} color={FOREST_MID} />
          <line x1="100" y1="100" x2="302" y2="100" stroke={GOLD} strokeWidth="1.2" strokeOpacity="0.45" />
          <JointDot cx={260} cy={176} />
        </g>
      );

    case 'ardha-chakrasana':
      return (
        <g>
          {/* Golden spinal arch guide */}
          <path d="M 178 164 Q 158 106 126 84" fill="none" stroke={GOLD} strokeWidth="2" strokeDasharray="4 4" />
          {/* Grounded standing legs */}
          <Limb d="M 200 156 L 200 246" w={13} />
          <Limb d="M 190 248 L 216 248" w={7} />
          {/* Gently arched upper torso */}
          <path d="M 200 156 Q 190 108 162 84" fill="none" stroke={FOREST} strokeWidth="22" strokeLinecap="round" />
          <Head cx={146} cy={74} r={13} />
          {/* Hands supporting sacrum */}
          <Limb d="M 176 98 Q 160 124 190 148" w={9.5} color={FOREST_MID} />
          <JointDot cx={190} cy={148} />
        </g>
      );

    case 'parsvakonasana':
      return (
        <g>
          {/* Back leg to fingertips continuous diagonal golden line */}
          <line x1="112" y1="248" x2="294" y2="62" stroke={GOLD} strokeWidth="1.8" strokeDasharray="4 4" />
          {/* Wide lunge */}
          <Limb d="M 196 154 L 116 246" w={12.5} />
          <Limb d="M 204 154 L 258 182 L 260 246" w={13} />
          <Limb d="M 106 248 L 128 248" w={7} />
          <Limb d="M 250 248 L 274 248" w={7} />
          {/* Diagonal torso */}
          <Limb d="M 198 154 L 238 112" w={22} />
          <Head cx={250} cy={98} r={12.5} />
          {/* Right forearm on thigh, left arm overhead diagonally */}
          <Limb d="M 232 120 L 250 176" w={9.5} color={FOREST_MID} />
          <Limb d="M 240 108 L 290 64" w={9.5} color={FOREST_MID} />
          <JointDot cx={290} cy={64} />
        </g>
      );

    case 'natarajasana':
      return (
        <g>
          {/* Dancer graceful arch */}
          <path d="M 252 132 Q 204 54 134 102" fill="none" stroke={GOLD} strokeWidth="1.6" strokeDasharray="4 4" />
          {/* Standing leg */}
          <Limb d="M 206 148 L 206 246" w={12.5} />
          <Limb d="M 196 248 L 222 248" w={7} />
          {/* Torso pitched softly forward */}
          <Limb d="M 206 148 L 238 100" w={21} />
          <Head cx={250} cy={82} r={13} />
          {/* Forward arm reaching gracefully */}
          <Limb d="M 240 96 L 298 68" w={9.5} color={FOREST_MID} />
          {/* Lifted back leg + hand clasping ankle */}
          <Limb d="M 206 148 Q 160 144 146 96" w={12} />
          <Limb d="M 228 102 Q 190 78 150 96" w={9.5} color={FOREST_MID} />
          <JointDot cx={148} cy={96} />
          <JointDot cx={298} cy={68} />
        </g>
      );

    // -------- SITTING (8) --------
    case 'padmasana':
      return (
        <g>
          <ellipse cx="200" cy="240" rx="76" ry="12" fill={IVORY_DARK} stroke={GOLD} strokeOpacity="0.55" strokeWidth="1.2" />
          {/* Interlocked Lotus legs */}
          <path
            d="M 134 234 C 138 206, 166 198, 200 198 C 234 198, 262 206, 266 234 C 244 246, 156 246, 134 234 Z"
            fill={FOREST}
          />
          <path d="M 148 214 Q 200 234 252 214" fill="none" stroke={GOLD} strokeWidth="2" strokeOpacity="0.7" />
          <path d="M 164 234 Q 200 210 236 234" fill="none" stroke={GOLD_SOFT} strokeWidth="1.8" strokeOpacity="0.65" />
          <path d="M 174 128 L 226 128 L 220 206 L 180 206 Z" fill={FOREST} />
          <Head cx={200} cy={88} r={16} />
          <Limb d="M 174 132 Q 152 170 150 210" w={11.5} color={FOREST_MID} />
          <Limb d="M 226 132 Q 248 170 250 210" w={11.5} color={FOREST_MID} />
          <JointDot cx={150} cy={214} r={3.6} />
          <JointDot cx={250} cy={214} r={3.6} />
        </g>
      );

    case 'sukhasana':
      return (
        <g>
          <ellipse cx="200" cy="242" rx="76" ry="12" fill={IVORY_DARK} stroke={GOLD} strokeOpacity="0.5" strokeWidth="1.2" />
          <path
            d="M 136 238 C 142 212, 168 206, 200 206 C 232 206, 258 212, 264 238 C 240 246, 160 246, 136 238 Z"
            fill={FOREST}
          />
          <path d="M 158 228 Q 200 216 242 228" fill="none" stroke={GOLD_SOFT} strokeWidth="1.6" strokeOpacity="0.55" />
          <path d="M 176 132 L 224 132 L 218 210 L 182 210 Z" fill={FOREST} />
          <Head cx={200} cy={92} r={16} />
          <Limb d="M 176 136 Q 156 174 156 212" w={11} color={FOREST_MID} />
          <Limb d="M 224 136 Q 244 174 244 212" w={11} color={FOREST_MID} />
          <circle cx="156" cy="215" r="4.5" fill={GOLD} fillOpacity="0.85" />
          <circle cx="244" cy="215" r="4.5" fill={GOLD} fillOpacity="0.85" />
        </g>
      );

    case 'vajrasana':
      return (
        <g>
          <line x1="192" y1="60" x2="192" y2="250" stroke={GOLD} strokeWidth="1.4" strokeDasharray="4 4" strokeOpacity="0.6" />
          {/* Side profile kneeling cleanly on heels */}
          <Head cx={192} cy={78} r={14.5} />
          <Limb d="M 192 104 L 188 188" w={24} />
          {/* Thighs forward to bent knees, shins tucked cleanly back */}
          <Limb d="M 188 190 L 244 198 L 166 238" w={16} />
          <Limb d="M 164 240 L 146 240" w={9} />
          {/* Arm resting on thigh */}
          <Limb d="M 196 114 Q 204 156 232 184" w={10} color={FOREST_MID} />
          <JointDot cx={234} cy={186} />
          <JointDot cx={188} cy={190} />
        </g>
      );

    case 'baddha-konasana':
      return (
        <g>
          {/* Open butterfly knees with soles joined centered */}
          <Limb d="M 192 198 L 122 226 L 194 240" w={14} />
          <Limb d="M 208 198 L 278 226 L 206 240" w={14} />
          <path d="M 176 122 L 224 122 L 218 202 L 182 202 Z" fill={FOREST} />
          <Head cx={200} cy={84} r={15.5} />
          {/* Hands gently holding joined feet */}
          <Limb d="M 176 128 Q 162 182 190 232" w={10} color={FOREST_MID} />
          <Limb d="M 224 128 Q 238 182 210 232" w={10} color={FOREST_MID} />
          <circle cx="200" cy="238" r="6" fill={GOLD} fillOpacity="0.88" />
          <JointDot cx={122} cy={226} />
          <JointDot cx={278} cy={226} />
        </g>
      );

    case 'ardha-matsyendrasana':
      return (
        <g>
          {/* Subtle golden rotational twist arc */}
          <path d="M 150 116 A 54 18 0 0 1 250 116" fill="none" stroke={GOLD} strokeWidth="2.1" strokeLinecap="round" />
          <BreathArrowHead x={252} y={118} angle={45} />
          {/* Seated base + tall bent knee */}
          <Limb d="M 150 234 Q 200 246 250 230" w={14} />
          <Limb d="M 198 204 L 224 164 L 228 242" w={13} />
          <path d="M 176 124 L 220 124 L 214 206 L 182 206 Z" fill={FOREST} />
          <Head cx={204} cy={86} r={15} />
          {/* Twisting front arm hugging knee, back arm grounded */}
          <Limb d="M 176 130 Q 178 166 226 172" w={10} color={FOREST_MID} />
          <Limb d="M 220 130 Q 248 182 256 242" w={9.5} color={FOREST_MID} />
          <JointDot cx={224} cy={164} />
        </g>
      );

    case 'gomukhasana':
      return (
        <g>
          {/* Vertically stacked cow-face knees */}
          <ellipse cx="200" cy="232" rx="68" ry="13" fill={FOREST} />
          <path d="M 164 218 Q 200 202 236 218" fill="none" stroke={GOLD_SOFT} strokeWidth="2" strokeOpacity="0.7" />
          <path d="M 174 128 L 226 128 L 220 206 L 180 206 Z" fill={FOREST} />
          <Head cx={200} cy={88} r={15.5} />
          {/* One elbow up over shoulder, opposite arm up from lower back */}
          <Limb d="M 174 128 L 160 66 L 194 114" w={10.5} color={FOREST_MID} />
          <Limb d="M 226 128 L 240 184 L 204 148" w={10.5} color={FOREST_MID} />
          <line x1="196" y1="118" x2="202" y2="144" stroke={GOLD} strokeWidth="2.4" strokeDasharray="3 3" />
          <JointDot cx={200} cy={130} r={4.2} />
        </g>
      );

    case 'paschimottanasana':
      return (
        <g>
          {/* Extended legs flat along mat */}
          <Limb d="M 116 238 L 284 238" w={15} />
          <Limb d="M 284 238 L 286 214" w={8} />
          {/* Long forward-hinged torso */}
          <Limb d="M 122 230 Q 176 178 232 194" w={22} />
          <Head cx={244} cy={186} r={13} />
          {/* Arms reaching cleanly to toes/shins */}
          <Limb d="M 220 194 L 282 222" w={9.5} color={FOREST_MID} />
          {/* Gentle posterior golden curve */}
          <path d="M 106 218 Q 176 154 252 172" fill="none" stroke={GOLD} strokeWidth="1.6" strokeDasharray="4 4" />
          <JointDot cx={284} cy={222} />
        </g>
      );

    case 'dandasana':
      return (
        <g>
          {/* Crisp golden 90° L-angle bracket */}
          <path d="M 134 110 L 134 218 L 270 218" fill="none" stroke={GOLD} strokeWidth="1.8" strokeDasharray="4 4" />
          <rect x="134" y="204" width="14" height="14" fill="none" stroke={GOLD} strokeWidth="1.4" />
          {/* Upright torso + flat straight legs */}
          <Head cx={152} cy={78} r={14} />
          <Limb d="M 152 104 L 152 234" w={23} />
          <Limb d="M 152 236 L 284 236" w={15} />
          <Limb d="M 284 236 L 284 212" w={8} />
          {/* Palms pressed cleanly beside hips */}
          <Limb d="M 156 116 L 146 244" w={9.5} color={FOREST_MID} />
          <JointDot cx={152} cy={236} />
        </g>
      );

    // -------- SUPINE (5) --------
    case 'shavasana':
      return (
        <g>
          {/* Serene calm horizontal resting figure */}
          <Head cx={98} cy={232} r={13} />
          <Limb d="M 116 236 L 204 238" w={19} />
          <Limb d="M 204 238 L 304 242" w={12.5} />
          <Limb d="M 304 242 L 310 226" w={7} />
          <Limb d="M 142 238 L 206 248" w={9} color={FOREST_MID} />
          {/* Gentle relaxation waves above torso */}
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M ${126 + i * 16} ${194 - i * 14} Q 200 ${178 - i * 14} ${274 - i * 16} ${194 - i * 14}`}
              fill="none"
              stroke={GOLD}
              strokeWidth={1.6 - i * 0.25}
              strokeOpacity={0.7 - i * 0.16}
            />
          ))}
        </g>
      );

    case 'setu-bandhasana':
      return (
        <g>
          {/* Graceful bridge arch */}
          <Head cx={98} cy={236} r={12.5} />
          <Limb d="M 118 242 Q 168 184 216 172" w={20} />
          <Limb d="M 216 172 L 266 178 L 268 246" w={13.5} />
          <Limb d="M 260 248 L 288 248" w={7} />
          {/* Arms pressed straight along mat */}
          <Limb d="M 134 246 L 236 246" w={9} color={FOREST_MID} />
          <path d="M 116 226 Q 178 156 266 164" fill="none" stroke={GOLD} strokeWidth="1.6" strokeDasharray="4 4" />
          <JointDot cx={216} cy={172} />
          <JointDot cx={266} cy={178} />
        </g>
      );

    case 'pavanamuktasana':
      return (
        <g>
          {/* Flat resting leg + hugged knee to chest */}
          <Head cx={96} cy={232} r={13} />
          <Limb d="M 114 236 L 198 238" w={19} />
          <Limb d="M 198 238 L 304 242" w={12.5} />
          <Limb d="M 304 242 L 308 222" w={7} />
          {/* Bent knee hugged softly into chest */}
          <Limb d="M 198 234 L 166 166 L 222 192" w={13} color={FOREST_MID} />
          <Limb d="M 132 232 Q 146 196 166 170" w={9.5} color={SAGE} />
          <JointDot cx={166} cy={166} />
        </g>
      );

    case 'naukasana':
      return (
        <g>
          {/* Balanced crisp V-shape Boat Pose */}
          <path d="M 122 128 L 200 232 L 286 128" fill="none" stroke={GOLD} strokeWidth="1.5" strokeDasharray="4 4" />
          <Head cx={118} cy={118} r={12.5} />
          <Limb d="M 130 134 L 200 232" w={21} />
          <Limb d="M 200 232 L 288 128" w={13.5} />
          <Limb d="M 288 128 L 300 120" w={7} />
          {/* Parallel horizontal arms */}
          <Limb d="M 142 154 L 246 154" w={9.5} color={FOREST_MID} />
          <JointDot cx={200} cy={232} />
        </g>
      );

    case 'matsyasana':
      return (
        <g>
          {/* Supine arched chest Fish Pose */}
          <Limb d="M 176 238 L 304 242" w={13} />
          <Limb d="M 304 242 L 308 222" w={7} />
          <Limb d="M 176 236 Q 134 176 102 214" w={21} />
          <Head cx={92} cy={236} r={12.5} />
          {/* Forearm bracing the lifted chest */}
          <Limb d="M 128 198 L 154 246 L 196 244" w={9} color={FOREST_MID} />
          <path d="M 96 206 Q 138 158 184 214" fill="none" stroke={GOLD} strokeWidth="1.8" strokeDasharray="4 4" />
          <JointDot cx={134} cy={196} />
        </g>
      );

    // -------- PRONE (3) --------
    case 'bhujangasana':
      return (
        <g>
          {/* Cobra Pose: pelvis & legs grounded, chest lifted gracefully */}
          <Limb d="M 96 240 L 210 240" w={13.5} />
          <Limb d="M 96 240 L 84 228" w={7} />
          <Limb d="M 206 238 Q 252 212 268 154" w={22} />
          <Head cx={274} cy={128} r={13.5} />
          {/* Softly bent supporting arms */}
          <Limb d="M 262 164 L 246 210 L 266 244" w={9.5} color={FOREST_MID} />
          <path d="M 200 220 Q 260 198 286 142" fill="none" stroke={GOLD} strokeWidth="1.6" strokeDasharray="4 4" />
          <JointDot cx={268} cy={154} />
        </g>
      );

    case 'salabhasana':
      return (
        <g>
          {/* Locust Pose: belly grounded, chest & straight legs floating upward */}
          <ellipse cx="202" cy="240" rx="44" ry="8" fill={GOLD} fillOpacity="0.14" />
          <Limb d="M 102 184 L 196 234" w={13.5} />
          <Limb d="M 196 234 L 278 190" w={21} />
          <Head cx={294} cy={176} r={12.5} />
          {/* Arms reaching cleanly backward */}
          <Limb d="M 264 198 L 194 196" w={9} color={FOREST_MID} />
          <path d="M 96 172 Q 202 252 302 164" fill="none" stroke={GOLD} strokeWidth="1.4" strokeDasharray="4 4" />
          <JointDot cx={102} cy={184} />
          <JointDot cx={278} cy={190} />
        </g>
      );

    case 'dhanurasana':
    default:
      return (
        <g>
          {/* Bow Pose: deep arched front curve holding ankles */}
          <path d="M 134 114 Q 200 278 270 116" fill="none" stroke={GOLD} strokeWidth="1.8" strokeDasharray="4 4" />
          <Limb d="M 142 126 L 160 222 Q 202 246 254 206 L 266 138" w={19} />
          <Head cx={272} cy={112} r={13} />
          {/* Arms reaching straight back to hold ankles */}
          <Limb d="M 258 148 L 146 128" w={9.5} color={FOREST_MID} />
          <JointDot cx={144} cy={126} />
          <JointDot cx={258} cy={148} />
        </g>
      );
  }
}

export function PoseDiagramCard({ item, variant = 'card', className = '' }: PoseDiagramCardProps) {
  const uid = useId().replace(/:/g, '');
  const haloId = `pose-halo-${uid}`;
  const matId = `pose-mat-${uid}`;

  return (
    <div
      className={`relative w-full h-full bg-[#FAF8F2] flex items-center justify-center overflow-hidden ${className}`}
      role="img"
      aria-label={`${item.name.en} — ${item.sanskritName} anatomical illustration`}
    >
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full object-contain select-none"
        preserveAspectRatio="xMidYMid meet"
      >
        <BgHalo variant={variant} haloId={haloId} matId={matId} />
        {item.category === 'pranayama' && renderPranayama(item.id)}
        {item.category === 'mudras' && renderMudra(item.id)}
        {item.category === 'asanas' && renderAsana(item.id)}
      </svg>
    </div>
  );
}
