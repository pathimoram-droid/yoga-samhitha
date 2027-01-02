import type { SyllabusUnit } from './syllabusData';
import { UNIT_4_CHAPTER_1 } from './unit4/chapter1TheSagePatanjali';
import { UNIT_4_CHAPTER_2 } from './unit4/chapter2IntroductionToTheYogaSutras';
import { UNIT_4_CHAPTER_3 } from './unit4/chapter3StructureOfTheYogaSutras';
import { UNIT_4_CHAPTER_4 } from './unit4/chapter4SamadhiPada';
import { UNIT_4_CHAPTER_5 } from './unit4/chapter5SadhanaPada';
import { UNIT_4_CHAPTER_6 } from './unit4/chapter6VibhutiPada';
import { UNIT_4_CHAPTER_7 } from './unit4/chapter7KaivalyaPada';
import { UNIT_4_CHAPTER_8 } from './unit4/chapter8YogashChittaVrittiNirodhah';
import { UNIT_4_CHAPTER_9 } from './unit4/chapter9TheFiveChittaVrittis';
import { UNIT_4_CHAPTER_10 } from './unit4/chapter10TheFiveKleshas';
import { UNIT_4_CHAPTER_11 } from './unit4/chapter11AbhyasaAndVairagya';
import { UNIT_4_CHAPTER_12 } from './unit4/chapter12IshvaraPranidhana';
import { UNIT_4_CHAPTER_13 } from './unit4/chapter13Samadhi';
import { UNIT_4_CHAPTER_14 } from './unit4/chapter14Kaivalya';

export const UNIT_4_LEARNING_OUTCOMES: string[] = [
  'About Sage Patanjali and his contribution to classical yoga.',
  'The structure and philosophical significance of the Yoga Sutras.',
  'The philosophical foundation of Ashtanga Yoga.',
  'The nature of Chitta Vrittis and the five Kleshas.',
  'The twin pillars of Abhyasa (consistent practice) and Vairagya (non-attachment).',
  'Higher yogic concepts including Samadhi and Kaivalya.',
];

/**
 * Level 1 — Section 1 — Unit 4: Patanjali Yoga Darshana
 * COMPLETE — clean English-only structured educational content (all 14 chapters, 87 topics + learning outcomes).
 */
export const LEVEL_1_UNIT_4: SyllabusUnit = {
  id: 'unit-4-patanjali-yoga-darshana',
  unitCode: 'Unit 4',
  title: 'Patanjali Yoga Darshana',
  overview:
    'Patanjali Yoga Darshana explores the classical yoga philosophy systematized by Sage Patanjali in the Yoga Sutras. This unit guides learners through the nature of the mind (Chitta), mental fluctuations (Vrittis) and their mastery, the philosophical foundation of Ashtanga Yoga, the causes of suffering (Kleshas), the twin pillars of practice (Abhyasa) and non-attachment (Vairagya), and the higher states of meditative absorption (Samadhi) and spiritual liberation (Kaivalya).',
  chapters: [
    UNIT_4_CHAPTER_1,
    UNIT_4_CHAPTER_2,
    UNIT_4_CHAPTER_3,
    UNIT_4_CHAPTER_4,
    UNIT_4_CHAPTER_5,
    UNIT_4_CHAPTER_6,
    UNIT_4_CHAPTER_7,
    UNIT_4_CHAPTER_8,
    UNIT_4_CHAPTER_9,
    UNIT_4_CHAPTER_10,
    UNIT_4_CHAPTER_11,
    UNIT_4_CHAPTER_12,
    UNIT_4_CHAPTER_13,
    UNIT_4_CHAPTER_14,
  ],
};
