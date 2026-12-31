import type { SyllabusUnit } from './syllabusData';
import { UNIT_8_CHAPTER_1 } from './unit8/chapter1HealthWellness';
import { UNIT_8_CHAPTER_2 } from './unit8/chapter2StressManagement';
import { UNIT_8_CHAPTER_3 } from './unit8/chapter3AnxietyCalmness';
import { UNIT_8_CHAPTER_4 } from './unit8/chapter4FocusMemory';
import { UNIT_8_CHAPTER_5 } from './unit8/chapter5BetterSleep';
import { UNIT_8_CHAPTER_6 } from './unit8/chapter6WeightFitness';
import { UNIT_8_CHAPTER_7 } from './unit8/chapter7HeartHealth';
import { UNIT_8_CHAPTER_8 } from './unit8/chapter8RespiratoryHealth';
import { UNIT_8_CHAPTER_9 } from './unit8/chapter9SpinePosture';
import { UNIT_8_CHAPTER_10 } from './unit8/chapter10WomensWellness';

/**
 * Level 1 — Section 1 — Unit 8: Goal-Based Yoga
 * English-only structured educational content (Chapters 1–10 populated;
 * Chapters 11–15 ready to append directly into `chapters`).
 */
export const LEVEL_1_UNIT_8: SyllabusUnit = {
  id: 'unit-8-goal-based-yoga',
  unitCode: 'Unit 8',
  title: 'Goal-Based Yoga',
  overview:
    'In this unit, we understand Yoga from the perspective of "For what goal does a human being turn to Yoga?" We systematically study goal-oriented yogic practices tailored to diverse human needs such as holistic health, stress management, anxiety relief, concentration, quality sleep, physical fitness, heart and respiratory health, spinal care, emotional balance, and spiritual growth.',
  chapters: [
    UNIT_8_CHAPTER_1,
    UNIT_8_CHAPTER_2,
    UNIT_8_CHAPTER_3,
    UNIT_8_CHAPTER_4,
    UNIT_8_CHAPTER_5,
    UNIT_8_CHAPTER_6,
    UNIT_8_CHAPTER_7,
    UNIT_8_CHAPTER_8,
    UNIT_8_CHAPTER_9,
    UNIT_8_CHAPTER_10,
    // Chapters 11–15 append cleanly here next
  ],
};
