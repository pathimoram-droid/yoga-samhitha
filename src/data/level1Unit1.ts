import type { SyllabusUnit } from './syllabusData';
import { UNIT_1_CHAPTER_1 } from './unit1/chapter1BasicMeaningOfYoga';
import { UNIT_1_CHAPTER_2 } from './unit1/chapter2PurposeAndGoalsOfYoga';
import { UNIT_1_CHAPTER_3 } from './unit1/chapter3FourDimensionsOfYoga';
import { UNIT_1_CHAPTER_4 } from './unit1/chapter4YogaAndHumanNature';
import { UNIT_1_CHAPTER_5 } from './unit1/chapter5SpiritualPerspectiveOfYoga';
import { UNIT_1_CHAPTER_6 } from './unit1/chapter6MajorPathsOfYoga';
import { UNIT_1_CHAPTER_7 } from './unit1/chapter7CommonMythsAboutYoga';
import { UNIT_1_CHAPTER_8 } from './unit1/chapter8FoundationsOfYogaPractice';
import { UNIT_1_CHAPTER_9 } from './unit1/chapter9YogaAndLifestyle';
import { UNIT_1_CHAPTER_10 } from './unit1/chapter10PreparingForYogaPractice';
import { UNIT_1_CHAPTER_11 } from './unit1/chapter11YogaAsCompleteSystem';

/**
 * Level 1 — Section 1 — Unit 1: Foundations of Yoga
 * COMPLETE — clean English-only structured educational content (all 11 chapters, 97 topics).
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
    UNIT_1_CHAPTER_6,
    UNIT_1_CHAPTER_7,
    UNIT_1_CHAPTER_8,
    UNIT_1_CHAPTER_9,
    UNIT_1_CHAPTER_10,
    UNIT_1_CHAPTER_11,
  ],
};
