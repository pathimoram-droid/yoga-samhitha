import type { SyllabusUnit } from './syllabusData';
import { UNIT_11_CHAPTER_1 } from './unit11/chapter1CompleteNature';
import { UNIT_11_CHAPTER_2 } from './unit11/chapter2BodyToConsciousness';
import { UNIT_11_CHAPTER_3 } from './unit11/chapter3AshtangaMap';
import { UNIT_11_CHAPTER_4 } from './unit11/chapter4IntegrationPaths';
import { UNIT_11_CHAPTER_5 } from './unit11/chapter5CompleteInnerJourney';
import { UNIT_11_SPECIAL_TOPICS } from './unit11/chapter6SpecialStudyTopics';

/**
 * Level 1 — Section 1 — Unit 11: Yoga – The Complete Overview
 * Clean English-only structured educational content (All 6 modules populated:
 * Chapters 1–5 + Special Study Topics — 80 total topics).
 */
export const LEVEL_1_UNIT_11: SyllabusUnit = {
  id: 'unit-11-yoga-complete-overview',
  unitCode: 'Unit 11',
  title: 'Yoga – The Complete Overview',
  overview:
    'Through this unit, we synthesize all the foundational principles of Yoga learned so far into a single, cohesive perspective. We understand that Yoga is not merely a physical practice, but a complete life journey uniting body, breath, mind, intellect, and pure consciousness.',
  chapters: [
    UNIT_11_CHAPTER_1,
    UNIT_11_CHAPTER_2,
    UNIT_11_CHAPTER_3,
    UNIT_11_CHAPTER_4,
    UNIT_11_CHAPTER_5,
    UNIT_11_SPECIAL_TOPICS,
  ],
};
