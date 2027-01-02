import type { SyllabusTopic } from '../syllabusData';

export interface Unit3TopicInput {
  num: number;
  title: string;
  sanskritTerm?: string;
  duration?: string;
  coreMeaning: string;
  classicalFramework: string;
  practiceConnection: string[];
  keyTakeaways: string[];
  misunderstandingsClarified: string[];
  reference: string;
}

/**
 * Maps Yoga Philosophy (Unit 3) structured entries into the shared
 * SyllabusTopic model rendered by SyllabusView:
 * - meaningTheory => Core Philosophical Meaning & Sanskrit Etymology + Classical Framework & Key Principles
 * - stepByStepPractice => Connection to Yoga Practice & Inner Awareness
 * - benefits => Key Takeaways
 * - precautions => Common Misunderstandings Clarified
 * - references => Classical Philosophical Reference
 */
export function makeUnit3Topics(chapterNum: number, items: Unit3TopicInput[]): SyllabusTopic[] {
  return items.map((item) => ({
    id: `unit-3-yoga-philosophy-c${chapterNum}-t${item.num}`,
    title: `${item.num}. ${item.title}`,
    sanskritTerm: item.sanskritTerm,
    duration: item.duration || '15 mins study',
    isPlaceholder: false,
    meaningTheory: `${item.coreMeaning}\n\nClassical Framework & Key Principles:\n${item.classicalFramework}`,
    stepByStepPractice: item.practiceConnection,
    benefits: item.keyTakeaways,
    precautions: item.misunderstandingsClarified,
    references: item.reference,
  }));
}
