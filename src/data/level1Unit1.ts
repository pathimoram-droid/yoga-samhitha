import type { SyllabusUnit } from './syllabusData';
import { UNIT_1_CHAPTER_1 } from './unit1/chapter1BasicMeaningOfYoga';
import { UNIT_1_CHAPTER_2 } from './unit1/chapter2PurposeAndGoalsOfYoga';
import { UNIT_1_CHAPTER_3 } from './unit1/chapter3FourDimensionsOfYoga';
import { UNIT_1_CHAPTER_4 } from './unit1/chapter4YogaAndHumanNature';
import { UNIT_1_CHAPTER_5 } from './unit1/chapter5SpiritualPerspectiveOfYoga';

/**
 * Level 1 — Section 1 — Unit 1: Foundations of Yoga
 * Clean English-only structured educational content (Chapters 1–5 populated — 39 topics;
 * ready to append Chapters 6 to 11 in upcoming steps).
 */
export const LEVEL_1_UNIT_1: SyllabusUnit = {
  id: 'unit-1-foundations-of-yoga',
  unitCode: 'Unit 1',
  title: 'Foundations of Yoga',
  overview:
    'Foundations of Yoga provides structured foundational education that takes learners from basic familiarity to a complete, grounded understanding of yoga. This unit systematically explores what yoga truly is, why we practise it, how yoga relates to the body, breath, mind, thoughts, and consciousness, and what its ultimate purpose is—building a strong, authentic base before moving into deeper practices.',
  chapters: [
    UNIT_1_CHAPTER_1,
    UNIT_1_CHAPTER_2,
    UNIT_1_CHAPTER_3,
    UNIT_1_CHAPTER_4,
    UNIT_1_CHAPTER_5,
  ],
};
