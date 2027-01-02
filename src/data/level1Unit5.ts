import type { SyllabusUnit } from './syllabusData';
import { UNIT_5_CHAPTER_1 } from './unit5/chapter1IntroductionToAshtangaYoga';
import { UNIT_5_CHAPTER_2 } from './unit5/chapter2YamaEthicalPrinciples';
import { UNIT_5_CHAPTER_3 } from './unit5/chapter3AhimsaNonViolence';
import { UNIT_5_CHAPTER_4 } from './unit5/chapter4SatyaTruthfulness';
import { UNIT_5_CHAPTER_5 } from './unit5/chapter5AsteyaNonStealing';
import { UNIT_5_CHAPTER_6 } from './unit5/chapter6BrahmacharyaWiseUseOfEnergy';
import { UNIT_5_CHAPTER_7 } from './unit5/chapter7AparigrahaNonPossessiveness';
import { UNIT_5_CHAPTER_8 } from './unit5/chapter8NiyamaPersonalObservances';
import { UNIT_5_CHAPTER_9 } from './unit5/chapter9ShauchaPurity';
import { UNIT_5_CHAPTER_10 } from './unit5/chapter10SantoshaContentment';
import { UNIT_5_CHAPTER_11 } from './unit5/chapter11TapasDiscipline';
import { UNIT_5_CHAPTER_12 } from './unit5/chapter12SvadhyayaSelfStudy';
import { UNIT_5_CHAPTER_13 } from './unit5/chapter13IshvaraPranidhana';
import { UNIT_5_CHAPTER_14 } from './unit5/chapter14AsanaYogicPostures';
import { UNIT_5_CHAPTER_15 } from './unit5/chapter15Pranayama';
import { UNIT_5_CHAPTER_16 } from './unit5/chapter16Pratyahara';
import { UNIT_5_CHAPTER_17 } from './unit5/chapter17Dharana';
import { UNIT_5_CHAPTER_18 } from './unit5/chapter18Dhyana';
import { UNIT_5_CHAPTER_19 } from './unit5/chapter19Samadhi';
import { UNIT_5_CHAPTER_20 } from './unit5/chapter20CompleteJourney';

export const UNIT_5_PRIMARY_PURPOSE =
  'To introduce a structured yogic path that progressively develops not only the physical body, but also thoughts, behavior, the mind, and inner consciousness.';

export const UNIT_5_LEARNING_OUTCOMES: string[] = [
  'Understand all eight limbs of Ashtanga Yoga.',
  'Learn ethical living values through Yama and Niyama.',
  'Master the foundational principles of Asana and Pranayama.',
  'Gain clear understanding of sense withdrawal (Pratyahara), concentration (Dharana), and meditation (Dhyana).',
  "Understand the foundational philosophical concepts of Patanjali's Yoga Sutras.",
  'View yoga not merely as physical exercise, but as a complete way of life.',
];

/**
 * Level 1 — Section 1 — Unit 5: Ashtanga Yoga
 * Clean English-only structured educational content (All 20 chapters / 200 topics complete + Learning Outcomes).
 */
export const LEVEL_1_UNIT_5: SyllabusUnit = {
  id: 'unit-5-ashtanga-yoga',
  unitCode: 'Unit 5',
  title: 'Ashtanga Yoga',
  overview:
    'Ashtanga Yoga (Ashta = Eight, Anga = Limbs or Stages, Yoga = Harmonious integration of body, mind, and consciousness) is the classical eight-limbed path systematized by Maharshi Patanjali. Its primary purpose is to introduce a progressive yogic pathway that nurtures not only the physical body, but also ethical values, thoughts, behavior, mental peace, and inner consciousness through eight interconnected limbs: 1. Yama (Ethical Principles), 2. Niyama (Personal Observances), 3. Asana (Yogic Postures), 4. Pranayama (Breath Regulation), 5. Pratyahara (Withdrawal of the Senses), 6. Dharana (Concentration), 7. Dhyana (Meditation), and 8. Samadhi (Meditative Absorption).',
  chapters: [
    UNIT_5_CHAPTER_1,
    UNIT_5_CHAPTER_2,
    UNIT_5_CHAPTER_3,
    UNIT_5_CHAPTER_4,
    UNIT_5_CHAPTER_5,
    UNIT_5_CHAPTER_6,
    UNIT_5_CHAPTER_7,
    UNIT_5_CHAPTER_8,
    UNIT_5_CHAPTER_9,
    UNIT_5_CHAPTER_10,
    UNIT_5_CHAPTER_11,
    UNIT_5_CHAPTER_12,
    UNIT_5_CHAPTER_13,
    UNIT_5_CHAPTER_14,
    UNIT_5_CHAPTER_15,
    UNIT_5_CHAPTER_16,
    UNIT_5_CHAPTER_17,
    UNIT_5_CHAPTER_18,
    UNIT_5_CHAPTER_19,
    UNIT_5_CHAPTER_20,
  ],
};
