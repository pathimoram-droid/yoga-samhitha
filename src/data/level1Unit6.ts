import type { SyllabusUnit } from './syllabusData';
import { UNIT_6_CHAPTER_1 } from './unit6/chapter1Intro';
import { UNIT_6_CHAPTER_2 } from './unit6/chapter2Jnana';
import { UNIT_6_CHAPTER_3 } from './unit6/chapter3Bhakti';
import { UNIT_6_CHAPTER_4 } from './unit6/chapter4Karma';
import { UNIT_6_CHAPTER_5 } from './unit6/chapter5Raja';
import { UNIT_6_CHAPTER_6 } from './unit6/chapter6Hatha';
import { UNIT_6_CHAPTER_7 } from './unit6/chapter7Mantra';
import { UNIT_6_CHAPTER_8 } from './unit6/chapter8Laya';

/**
 * Level 1 — Section 1 — Unit 6: Different Paths and Types of Yoga
 * English-only structured educational content (Chapters 1–8 populated;
 * Chapters 9–11 ready to append directly into `chapters`).
 */
export const LEVEL_1_UNIT_6: SyllabusUnit = {
  id: 'unit-6-different-paths-of-yoga',
  unitCode: 'Unit 6',
  title: 'Different Paths and Types of Yoga',
  overview:
    'In this unit, we thoroughly study the diverse paths of Yoga, their philosophical backgrounds, practice methodologies, goals, and key differences, enabling a practitioner to understand how to choose and integrate the path best suited to their individual temperament. Primary Objective: To understand that Yoga is not a single rigid method, but a comprehensive system offering distinct pathways based on human temperament, intellect, devotion, selfless action, and mind mastery.',
  chapters: [
    UNIT_6_CHAPTER_1,
    UNIT_6_CHAPTER_2,
    UNIT_6_CHAPTER_3,
    UNIT_6_CHAPTER_4,
    UNIT_6_CHAPTER_5,
    UNIT_6_CHAPTER_6,
    UNIT_6_CHAPTER_7,
    UNIT_6_CHAPTER_8,
    // Chapters 9–11 append cleanly here next
  ],
};
