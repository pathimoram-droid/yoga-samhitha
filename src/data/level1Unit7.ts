import type { SyllabusUnit } from './syllabusData';
import { UNIT_7_CHAPTER_1 } from './unit7/chapter1Asana';
import { UNIT_7_CHAPTER_2 } from './unit7/chapter2Hatha';
import { UNIT_7_CHAPTER_3 } from './unit7/chapter3Vinyasa';
import { UNIT_7_CHAPTER_4 } from './unit7/chapter4AshtangaVinyasa';
import { UNIT_7_CHAPTER_5 } from './unit7/chapter5Iyengar';
import { UNIT_7_CHAPTER_6 } from './unit7/chapter6Kundalini';
import { UNIT_7_CHAPTER_7 } from './unit7/chapter7Kriya';
import { UNIT_7_CHAPTER_8 } from './unit7/chapter8Mantra';

/**
 * Level 1 — Section 1 — Unit 7: Practice-Based Yoga
 * English-only structured educational content (Chapters 1–8 populated;
 * Chapters 9–17 ready to append directly into `chapters`).
 */
export const LEVEL_1_UNIT_7: SyllabusUnit = {
  id: 'unit-7-practice-based-yoga',
  unitCode: 'Unit 7',
  title: 'Practice-Based Yoga',
  overview:
    'In this unit, we thoroughly study diverse types of yoga practices, their methodologies, objectives, histories, traditions, physical and mental benefits, practice techniques, and significance in modern yoga. Beyond a simple introduction, this unit teaches the scientific, philosophical, and traditional foundations behind each practice style.',
  chapters: [
    UNIT_7_CHAPTER_1,
    UNIT_7_CHAPTER_2,
    UNIT_7_CHAPTER_3,
    UNIT_7_CHAPTER_4,
    UNIT_7_CHAPTER_5,
    UNIT_7_CHAPTER_6,
    UNIT_7_CHAPTER_7,
    UNIT_7_CHAPTER_8,
    // Chapters 9–17 append cleanly here next
  ],
};
