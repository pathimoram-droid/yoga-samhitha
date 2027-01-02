import type { SyllabusUnit } from './syllabusData';
import { UNIT_3_CHAPTER_1 } from './unit3/chapter1IntroductionToIndianPhilosophy';
import { UNIT_3_CHAPTER_2 } from './unit3/chapter2SamkhyaPhilosophy';
import { UNIT_3_CHAPTER_3 } from './unit3/chapter3PurushaAndPrakriti';
import { UNIT_3_CHAPTER_4 } from './unit3/chapter4TheoryOfThreeGunas';
import { UNIT_3_CHAPTER_5 } from './unit3/chapter5StructureOfTheMind';
import { UNIT_3_CHAPTER_6 } from './unit3/chapter6KarmaAndMentalImpressions';
import { UNIT_3_CHAPTER_7 } from './unit3/chapter7FromIgnoranceToKnowledge';
import { UNIT_3_CHAPTER_8 } from './unit3/chapter8BondageAndLiberation';

export interface UnitLearningOutcome {
  label: string;
  description: string;
}

export const UNIT_3_LEARNING_OUTCOMES: UnitLearningOutcome[] = [
  {
    label: 'Indian Philosophy:',
    description: 'Classical Indian Darshanas and their foundational frameworks of thought.',
  },
  {
    label: 'Purusha and Prakriti:',
    description: 'Consciousness, primordial nature, and cosmic evolution.',
  },
  {
    label: 'Three Gunas and the Mind:',
    description:
      'How thoughts, behavior, and mental states operate through Sattva, Rajas, Tamas, and the fourfold Antahkarana.',
  },
  {
    label: 'Knowledge and Liberation:',
    description:
      'The yogic journey from ignorance (Avidya) toward self-knowledge (Viveka) and spiritual freedom (Moksha / Kaivalya).',
  },
];

/**
 * Level 1 — Section 1 — Unit 3: Yoga Philosophy
 * COMPLETE — clean English-only structured educational content (all 8 chapters, 49 topics + learning outcomes).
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
    UNIT_3_CHAPTER_4,
    UNIT_3_CHAPTER_5,
    UNIT_3_CHAPTER_6,
    UNIT_3_CHAPTER_7,
    UNIT_3_CHAPTER_8,
  ],
};
