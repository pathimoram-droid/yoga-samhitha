import type { SyllabusUnit } from './syllabusData';
import { UNIT_4_CHAPTER_1 } from './unit4/chapter1TheSagePatanjali';
import { UNIT_4_CHAPTER_2 } from './unit4/chapter2IntroductionToTheYogaSutras';
import { UNIT_4_CHAPTER_3 } from './unit4/chapter3StructureOfTheYogaSutras';
import { UNIT_4_CHAPTER_4 } from './unit4/chapter4SamadhiPada';
import { UNIT_4_CHAPTER_5 } from './unit4/chapter5SadhanaPada';
import { UNIT_4_CHAPTER_6 } from './unit4/chapter6VibhutiPada';
import { UNIT_4_CHAPTER_7 } from './unit4/chapter7KaivalyaPada';

/**
 * Level 1 — Section 1 — Unit 4: Patanjali Yoga Darshana
 * Clean English-only structured educational content (Chapters 1–7 complete, 40 topics; ready for Chapters 8–14).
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
  ],
};
