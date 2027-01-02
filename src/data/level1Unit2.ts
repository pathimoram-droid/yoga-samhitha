import type { SyllabusUnit } from './syllabusData';
import { UNIT_2_CHAPTER_1 } from './unit2/chapter1OriginsOfYogaEarlyEvidence';
import { UNIT_2_CHAPTER_2 } from './unit2/chapter2IndusSarasvatiCivilization';
import { UNIT_2_CHAPTER_3 } from './unit2/chapter3AdiyogiShiva';
import { UNIT_2_CHAPTER_4 } from './unit2/chapter4SevenSagesSaptarishis';
import { UNIT_2_CHAPTER_5 } from './unit2/chapter5SageAgastya';
import { UNIT_2_CHAPTER_6 } from './unit2/chapter6VedicYoga';
import { UNIT_2_CHAPTER_7 } from './unit2/chapter7UpanishadicYoga';
import { UNIT_2_CHAPTER_8 } from './unit2/chapter8YogaInTheRamayana';
import { UNIT_2_CHAPTER_9 } from './unit2/chapter9YogaInTheMahabharata';
import { UNIT_2_CHAPTER_10 } from './unit2/chapter10YogaInTheBhagavadGita';
import { UNIT_2_CHAPTER_11 } from './unit2/chapter11BuddhistMeditation';
import { UNIT_2_CHAPTER_12 } from './unit2/chapter12JainYoga';
import { UNIT_2_CHAPTER_13 } from './unit2/chapter13EvolutionOfAncientYogaTraditions';
import { UNIT_2_CHAPTER_14 } from './unit2/chapter14MedievalYoga';
import { UNIT_2_CHAPTER_15 } from './unit2/chapter15ModernYoga';
import { UNIT_2_CHAPTER_16 } from './unit2/chapter16YogaFromIndiaToTheWorld';

export const UNIT_2_LEARNING_OUTCOMES: string[] = [
  'The historical origins of yoga.',
  'The evolution of Indian spiritual traditions.',
  'Yogic concepts in the Vedas, Upanishads, Ramayana, Mahabharata, and Bhagavad Gita.',
  'Meditative practices in Buddhist and Jain traditions.',
  'The evolution from ancient yoga to Hatha Yoga.',
  'The modern global development of yoga.',
];

/**
 * Level 1 — Section 1 — Unit 2: Yoga Origins & Indian Yoga History
 * COMPLETE — clean English-only structured educational content (all 16 chapters, 80 topics + learning outcomes).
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
    UNIT_2_CHAPTER_5,
    UNIT_2_CHAPTER_6,
    UNIT_2_CHAPTER_7,
    UNIT_2_CHAPTER_8,
    UNIT_2_CHAPTER_9,
    UNIT_2_CHAPTER_10,
    UNIT_2_CHAPTER_11,
    UNIT_2_CHAPTER_12,
    UNIT_2_CHAPTER_13,
    UNIT_2_CHAPTER_14,
    UNIT_2_CHAPTER_15,
    UNIT_2_CHAPTER_16,
  ],
};
