import type { SyllabusUnit } from './syllabusData';
import { UNIT_2_CHAPTER_1 } from './unit2/chapter1OriginsOfYogaEarlyEvidence';
import { UNIT_2_CHAPTER_2 } from './unit2/chapter2IndusSarasvatiCivilization';
import { UNIT_2_CHAPTER_3 } from './unit2/chapter3AdiyogiShiva';
import { UNIT_2_CHAPTER_4 } from './unit2/chapter4SevenSagesSaptarishis';

/**
 * Level 1 — Section 1 — Unit 2: Yoga Origins & Indian Yoga History
 * Clean English-only structured educational content (Chapters 1–4 complete, 20 topics; ready for Chapters 5–16).
 */
export const LEVEL_1_UNIT_2: SyllabusUnit = {
  id: 'unit-2-yoga-origins-and-indian-yoga-history',
  unitCode: 'Unit 2',
  title: 'Yoga Origins & Indian Yoga History',
  overview:
    'Yoga Origins & Indian Yoga History systematically traces how yoga emerged in India, what its earliest forms looked like, how sages, Vedas, Upanishads, epics, and diverse Indian spiritual traditions shaped its philosophical and practical evolution, and how ancient yoga traveled from India to the modern world. This unit addresses three foundational questions: 1. What are the earliest historical and archaeological clues to the origins of yoga? 2. How did Indian sages, scriptures, and spiritual traditions develop yoga over millennia? 3. How did ancient Indian yoga evolve into a global practice in the modern era?',
  chapters: [
    UNIT_2_CHAPTER_1,
    UNIT_2_CHAPTER_2,
    UNIT_2_CHAPTER_3,
    UNIT_2_CHAPTER_4,
  ],
};
