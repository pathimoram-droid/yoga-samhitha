import type { SyllabusUnit } from './syllabusData';
import { UNIT_11_CHAPTER_1 } from './unit11/chapter1CompleteNature';
import { UNIT_11_CHAPTER_2 } from './unit11/chapter2BodyToConsciousness';
import { UNIT_11_CHAPTER_3 } from './unit11/chapter3AshtangaMap';

/**
 * Level 1 — Section 1 — Unit 11: Yoga – The Complete Overview
 * Clean English-only structured educational content (Chapters 1–3 populated — 43 topics;
 * ready to append Chapters 4, 5, and Special Study Topics next).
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
  ],
};
