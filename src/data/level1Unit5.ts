import type { SyllabusUnit } from './syllabusData';
import { UNIT_5_CHAPTER_1 } from './unit5/chapter1IntroductionToAshtangaYoga';
import { UNIT_5_CHAPTER_2 } from './unit5/chapter2YamaEthicalPrinciples';
import { UNIT_5_CHAPTER_3 } from './unit5/chapter3AhimsaNonViolence';
import { UNIT_5_CHAPTER_4 } from './unit5/chapter4SatyaTruthfulness';

/**
 * Level 1 — Section 1 — Unit 5: Ashtanga Yoga
 * Clean English-only structured educational content (Chapters 1–4 complete, 40 topics; ready for Chapters 5–20).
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
  ],
};
