import { MANTRAS_MASTER_10 } from './mantrasMaster10';

export type MantraCategoryId = 'sacred-mantras' | 'soundscapes';

export interface MantraCategoryMeta {
  id: MantraCategoryId;
  index: number;
  label: string;
  shortLabel: string;
  description: string;
}

export interface MantraAudioSlot {
  description: string;
  youtubeUrl?: string;
  sunoUrl?: string;
  veenaUrl?: string;
}

export interface MantraDirectoryEntry {
  id: string;
  category: MantraCategoryId;
  categoryLabel: string;
  index: number;
  title: string;
  subtitle: string;
  sanskritText?: string;
  transliteration?: string;
  purpose: string;
  steps: string[];
  countAndDuration: string;
  bestTimingAndTips: string;
  audioSlot: MantraAudioSlot;
}

const MANTRA_STEPS_BY_ID: Record<string, string[]> = {
  gayatri: [
    'Sit comfortably in Sukhasana or Padmasana with an erect spine facing East.',
    'Close the eyes softly and take 3 calm, deep diaphragmatic breaths to settle the mind.',
    'Hold a Rudraksha or Tulsi mala lightly in your right hand at heart level.',
    'Recite each line of the Gayatri Mantra clearly at a slow, unhurried cadence.',
    'Pause briefly in silence after completing each round to absorb its calm resonance.',
  ],
  'maha-mrityunjaya': [
    'Sit steadily in a quiet, clean space keeping neck, shoulders, and jaw relaxed.',
    'Begin with 3 slow, reassuring nasal breaths to ground the chest and heart.',
    'Chant the verse in a warm, steady tone letting vibration spread through chest and crown.',
    'Maintain an even pace on every syllable using a Rudraksha mala if desired.',
    'Rest quietly for 1–2 minutes afterward with gentle natural breathing.',
  ],
  'om-namah-shivaya': [
    'Adopt a comfortable seated meditation posture with hands resting lightly on the knees.',
    'Inhale smoothly through the nose expanding the lower ribs and abdomen.',
    'Exhale chanting "Om Namah Shivaya" evenly on one unbroken breath per repetition.',
    'Gradually shift from aloud chanting to soft whisper, then silent mental japa.',
    'Conclude by sitting effortlessly in quiet stillness before meditation.',
  ],
  'om-mani-padme-hum': [
    'Sit calmly with palms joined in Anjali Mudra at the heart or resting in Dhyana Mudra.',
    'Take a few gentle breaths allowing facial and chest tension to soften.',
    'Recite "Om Mani Padme Hum" melodiously with calm, unhurried rhythm.',
    'Visualize warm, compassionate goodwill radiating softly outward to all beings.',
    'Pause silently at the end of the session resting in open emotional balance.',
  ],
  saraswati: [
    'Sit upright at your study space with clean posture and relaxed shoulders.',
    'Place both hands in Gyan Mudra or Hakini Mudra to support concentration.',
    'Take 2–3 steady breaths clearing distractions before beginning.',
    'Pronounce the seed syllable "Aim" and the full mantra cleanly and distinctly.',
    'Follow the chanting with 1–2 minutes of silent breath observation prior to study.',
  ],
  lakshmi: [
    'Tidy your practice space and sit peacefully with a clean, serene posture.',
    'Reflect briefly on three blessings or efforts you are grateful for today.',
    'Bring hands softly to Anjali or Dhyana Mudra with calm, even breathing.',
    'Recite "Om Shrim Mahalakshmyai Namah" softly with steady devotion and gratitude.',
    'Close gently wishing abundance, clarity, and harmony for your household and community.',
  ],
  'shanti-mantra': [
    'Sit still at the opening or closing of your yoga or meditation session.',
    'Join palms gently at the heart center in Anjali Mudra and close the eyes.',
    'Chant the peace invocation aloud in steady unison or silently with reflection.',
    'Repeat the closing "Om Shantih, Shantih, Shantih" slowly, elongating each syllable.',
    'Rest in quiet stillness sensing harmony across body, mind, and surroundings.',
  ],
  'hanuman-chalisa': [
    'Sit steadily with an open chest and grounded spine in a calm morning spot.',
    'Center attention with a brief prayer or 3 slow deep breaths.',
    'Recite the opening Doha and verses rhythmically at a comfortable devotional pace.',
    'Keep breath smooth and unstrained rather than rushing through the lines.',
    'Close quietly taking a moment to carry steadiness and courage into daily action.',
  ],
  'om-chanting': [
    'Sit tall with eyes closed and hands resting softly in Chin or Gyan Mudra.',
    'Inhale deeply expanding the abdomen, ribs, and upper chest smoothly.',
    'Exhale sounding "Aaa" at the navel, gliding into "Uuu" at the chest.',
    'Transition into a soft humming "Mmm" resonating lightly through the head and sinuses.',
    'Pause in brief silence after each round before beginning the next breath.',
  ],
  'vishnu-mantra': [
    'Sit upright in quiet stillness holding a 108-bead Tulsi or Rudraksha mala.',
    'Close the eyes softly or rest gaze calmly toward a steady flame.',
    'Inhale evenly and chant "Om Namo Bhagavate Vasudevaya" with unhurried rhythm.',
    'Let each bead gently bring wandering thoughts back to the sacred sound.',
    'Complete your rounds with a quiet pause cultivating humility and trust.',
  ],
};

const SACRED_MANTRA_ENTRIES: MantraDirectoryEntry[] = MANTRAS_MASTER_10.map(
  (m) => ({
    id: m.id,
    category: 'sacred-mantras',
    categoryLabel: 'Sacred Mantras',
    index: m.index,
    title: m.title,
    subtitle: m.bestTime,
    sanskritText: m.sanskritText,
    transliteration: m.transliteration,
    purpose: m.purpose,
    steps: MANTRA_STEPS_BY_ID[m.id] || [m.howToChant],
    countAndDuration: m.recommendedCountDuration,
    bestTimingAndTips: `Best Timing: ${m.bestTime}. ${m.practiceTips}`,
    audioSlot: {
      description:
        'Reserved audio player slot for future YouTube, Suno AI, or Classical Veena guided chanting tracks.',
      youtubeUrl: m.audioSlots.youtubeUrl,
      sunoUrl: m.audioSlots.sunoUrl,
      veenaUrl: m.audioSlots.veenaUrl,
    },
  })
);

const SOUNDSCAPE_ENTRIES: MantraDirectoryEntry[] = [
  {
    id: 'om-vibration-resonance',
    category: 'soundscapes',
    categoryLabel: 'Soundscapes & Healing Audio',
    index: 11,
    title: 'Om Vibration & Resonance',
    subtitle: 'Steady harmonic drone for breath & nervous system calm',
    purpose:
      'Creates a grounding harmonic sound bed that slows racing thoughts, deepens exhalations, and supports effortless entry into pranayama or silent meditation.',
    steps: [
      'Choose a quiet seat or lie comfortably in Shavasana with low-volume speakers or headphones.',
      'Press play once audio is embedded and keep volume gentle so resonance feels soothing, not loud.',
      'Close the eyes and feel the low humming tone settle softly around the belly and chest.',
      'Match your natural breath slowly to the steady wave without forcing inhalation length.',
      'After listening, sit silently for 1 minute before returning to daily tasks.',
    ],
    countAndDuration: '10–20 minutes per session (morning, midday reset, or bedtime).',
    bestTimingAndTips:
      'Best Timing: Early morning before pranayama or evening wind-down. Pair with Gyan or Dhyana Mudra and avoid listening while driving.',
    audioSlot: {
      description:
        'Reserved player slot for upcoming Om Vibration & Resonance audio loops (YouTube / Suno AI / Tanpura drone).',
    },
  },
  {
    id: 'classical-veena-loops',
    category: 'soundscapes',
    categoryLabel: 'Soundscapes & Healing Audio',
    index: 12,
    title: 'Classical Veena Meditation Loops',
    subtitle: 'Gentle traditional South Indian string ambience',
    purpose:
      'Awakens serene devotion, emotional softness, and unhurried focus through calm classical ragas ideal for restorative yoga, reading, and evening reflection.',
    steps: [
      'Dim harsh lighting and prepare a relaxed seated posture or gentle supine stretch.',
      'Start the classical veena loop at a soft background volume.',
      'Let attention rest lightly on the plucked melody and the natural pauses between notes.',
      'Pair with unhurried stretching, journaling, or quiet gratitude reflection.',
      'Fade out softly before transitioning into deep sleep or silent Dhyana.',
    ],
    countAndDuration: '15–30 minutes continuous ambient loop.',
    bestTimingAndTips:
      'Best Timing: Dusk, quiet study sessions, or gentle restorative yoga. Works best with acoustic balance and zero lyrical distraction.',
    audioSlot: {
      description:
        'Reserved player slot for upcoming Classical Veena Meditation Loop recordings (YouTube / Veena audio archive).',
    },
  },
  {
    id: 'peaceful-nature-sounds',
    category: 'soundscapes',
    categoryLabel: 'Soundscapes & Healing Audio',
    index: 13,
    title: 'Peaceful Nature Sounds for Sleep & Focus',
    subtitle: 'Rain, bamboo water flow & gentle morning mist ambience',
    purpose:
      'Masks harsh household or urban noise with natural rhythms—supporting Yoga Nidra, deep nighttime sleep, calming pranayama, and distraction-free study.',
    steps: [
      'Place device slightly away from the pillow or desk and set a gentle sleep timer if desired.',
      'Select a rain, flowing water, or morning forest track at steady low volume.',
      'Take 5 slow belly breaths (inhale 4 sec, exhale 6 sec) to synchronize relaxation.',
      'Allow background sound to dissolve mental urgency while focusing on breath or rest.',
      'Keep volume comfortable so natural silence remains restorative on waking.',
    ],
    countAndDuration: '15–60 minutes (ideal during Yoga Nidra, study, or bedtime).',
    bestTimingAndTips:
      'Best Timing: Nighttime before sleep, afternoon stress recovery, or calm reading. Lower screen brightness before starting bedtime audio.',
    audioSlot: {
      description:
        'Reserved player slot for upcoming Peaceful Nature Soundscape tracks (Rain, Bamboo Water, Morning Mist).',
    },
  },
];

export const MANTRAS_DATA: MantraDirectoryEntry[] = [
  ...SACRED_MANTRA_ENTRIES,
  ...SOUNDSCAPE_ENTRIES,
];

export const MANTRAS_CATEGORIES: (MantraCategoryMeta & { count: number })[] = [
  {
    id: 'sacred-mantras',
    index: 1,
    label: 'Sacred Mantras',
    shortLabel: 'Sacred Mantras',
    description:
      'Ten foundational Vedic and meditative mantras with purpose, step-by-step chanting method, recommended count, and special practice tips.',
    count: MANTRAS_DATA.filter((item) => item.category === 'sacred-mantras').length,
  },
  {
    id: 'soundscapes',
    index: 2,
    label: 'Soundscapes & Healing Audio',
    shortLabel: 'Soundscapes',
    description:
      'Calm ambient sound beds including Om resonance, classical veena meditation loops, and peaceful nature soundscapes for sleep and focus.',
    count: MANTRAS_DATA.filter((item) => item.category === 'soundscapes').length,
  },
];

export function getMantrasByCategory(
  category?: MantraCategoryId
): MantraDirectoryEntry[] {
  if (!category) return MANTRAS_DATA;
  return MANTRAS_DATA.filter((item) => item.category === category);
}

export function findMantraEntry(id?: string): MantraDirectoryEntry | undefined {
  if (!id) return undefined;
  return MANTRAS_DATA.find((item) => item.id === id);
}
