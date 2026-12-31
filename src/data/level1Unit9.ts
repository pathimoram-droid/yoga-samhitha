import type { SyllabusUnit } from './syllabusData';
import { UNIT_9_CHAPTER_1 } from './unit9/chapter1IntroTraditional';
import { UNIT_9_CHAPTER_2 } from './unit9/chapter2VedicYoga';
import { UNIT_9_CHAPTER_3 } from './unit9/chapter3UpanishadicYoga';
import { UNIT_9_CHAPTER_4 } from './unit9/chapter4BhagavadGita';
import { UNIT_9_CHAPTER_5 } from './unit9/chapter5EpicsPuranas';
import { UNIT_9_CHAPTER_6 } from './unit9/chapter6ClassicalYoga';
import { UNIT_9_CHAPTER_7 } from './unit9/chapter7HathaTradition';
import { UNIT_9_CHAPTER_8 } from './unit9/chapter8NathTradition';
import { UNIT_9_CHAPTER_9 } from './unit9/chapter9TantricTradition';
import { UNIT_9_CHAPTER_10 } from './unit9/chapter10MantraTradition';

/**
 * Level 1 — Section 1 — Unit 9: Traditional Yoga
 * English-only structured educational content (Chapters 1–10 populated;
 * Chapters 11–20 ready to append directly into `chapters`).
 */
export const LEVEL_1_UNIT_9: SyllabusUnit = {
  id: 'unit-9-traditional-yoga',
  unitCode: 'Unit 9',
  title: 'Traditional Yoga',
  overview:
    'The primary objective of this unit is to systematically study the diverse yogic traditions developed within the Indian knowledge heritage, including their history, philosophy, sadhana methodologies, Guru-Shishya Parampara, classical texts, and spiritual goals. In this unit, Yoga is understood not merely as a modern physical exercise system, but as a profound Indian wisdom tradition.',
  chapters: [
    UNIT_9_CHAPTER_1,
    UNIT_9_CHAPTER_2,
    UNIT_9_CHAPTER_3,
    UNIT_9_CHAPTER_4,
    UNIT_9_CHAPTER_5,
    UNIT_9_CHAPTER_6,
    UNIT_9_CHAPTER_7,
    UNIT_9_CHAPTER_8,
    UNIT_9_CHAPTER_9,
    UNIT_9_CHAPTER_10,
    // Chapters 11–20 append cleanly here next
  ],
};
