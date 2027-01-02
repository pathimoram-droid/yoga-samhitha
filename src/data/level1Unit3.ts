import type { SyllabusUnit } from './syllabusData';
import { UNIT_3_CHAPTER_1 } from './unit3/chapter1IntroductionToIndianPhilosophy';
import { UNIT_3_CHAPTER_2 } from './unit3/chapter2SamkhyaPhilosophy';
import { UNIT_3_CHAPTER_3 } from './unit3/chapter3PurushaAndPrakriti';

/**
 * Level 1 — Section 1 — Unit 3: Yoga Philosophy
 * Clean English-only structured educational content (Chapters 1–3 complete, 15 topics; ready for Chapters 4–8).
 */
export const LEVEL_1_UNIT_3: SyllabusUnit = {
  id: 'unit-3-yoga-philosophy',
  unitCode: 'Unit 3',
  title: 'Yoga Philosophy',
  overview:
    "Yoga Philosophy introduces the deeper intellectual and spiritual foundations behind yoga—going beyond postures and breathing techniques to study the nature of consciousness, the mind, primordial nature (Prakriti), action (Karma), knowledge (Jnana), and liberation (Moksha). This unit systematically explores how classical Indian philosophy and yogic traditions answer life's fundamental questions: Who am I? How does the mind function? How do our thoughts, desires, and actions shape our experience? And how can one move from ignorance toward self-knowledge, inner peace, and freedom?",
  chapters: [
    UNIT_3_CHAPTER_1,
    UNIT_3_CHAPTER_2,
    UNIT_3_CHAPTER_3,
  ],
};
