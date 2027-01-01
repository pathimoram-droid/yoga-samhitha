import type { SyllabusUnit } from './syllabusData';
import { UNIT_12_CHAPTER_1 } from './unit12/chapter1IntroShatkarmas';
import { UNIT_12_CHAPTER_2 } from './unit12/chapter2DhautiKriya';
import { UNIT_12_CHAPTER_3 } from './unit12/chapter3BastiKriya';
import { UNIT_12_CHAPTER_4 } from './unit12/chapter4NetiKriya';
import { UNIT_12_CHAPTER_5 } from './unit12/chapter5TratakaKriya';
import { UNIT_12_CHAPTER_6 } from './unit12/chapter6NauliKriya';
import { UNIT_12_CHAPTER_7 } from './unit12/chapter7Kapalabhati';
import { UNIT_12_CHAPTER_8 } from './unit12/chapter8ComprehensiveShatkarmas';

/**
 * Level 1 — Section 1 — Unit 12: Bandhas, Mudras & Shatkarma – The Traditional Yogic Techniques
 * Clean English-only structured educational content (Chapters 1–8 populated — 93 topics;
 * ready to append Chapters 9 to 35 next).
 */
export const LEVEL_1_UNIT_12: SyllabusUnit = {
  id: 'unit-12-bandhas-mudras-shatkarma',
  unitCode: 'Unit 12',
  title: 'Bandhas, Mudras & Shatkarma – The Traditional Yogic Techniques',
  overview:
    'In this unit, we thoroughly study the traditional Hatha Yoga techniques of body purification (Shatkarmas), pranic energy locks (Bandhas), and yogic gestures/seals (Mudras), covering their philosophical foundations, step-by-step methodologies, benefits, modern scientific perspective, and essential safety precautions.',
  chapters: [
    UNIT_12_CHAPTER_1,
    UNIT_12_CHAPTER_2,
    UNIT_12_CHAPTER_3,
    UNIT_12_CHAPTER_4,
    UNIT_12_CHAPTER_5,
    UNIT_12_CHAPTER_6,
    UNIT_12_CHAPTER_7,
    UNIT_12_CHAPTER_8,
  ],
};
