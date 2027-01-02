import type { SyllabusTopic } from '../syllabusData';

export interface Unit5TopicInput {
  num: number;
  title: string;
  sanskritTerm?: string;
  duration?: string;
  coreConcept: string;
  detailedExplanation: string;
  practicalApplication: string[];
  keyTakeaways: string[];
  reflectionAndClarity: string[];
  reference: string;
}

/**
 * Maps Ashtanga Yoga (Unit 5) structured entries into the shared SyllabusTopic model:
 * - meaningTheory => Core Concept & Sanskrit/Sutra Context + Detailed Explanation & Key Principles
 * - stepByStepPractice => Practical Application in Everyday Life
 * - benefits => Key Takeaways
 * - precautions => Reflection, Practice Points & Classical Clarity
 * - references => Classical Sutra & Textual Reference
 */
export function makeUnit5Topics(chapterNum: number, items: Unit5TopicInput[]): SyllabusTopic[] {
  return items.map((item) => ({
    id: `unit-5-ashtanga-yoga-c${chapterNum}-t${item.num}`,
    title: `${item.num}. ${item.title}`,
    sanskritTerm: item.sanskritTerm,
    duration: item.duration || '15 mins study',
    isPlaceholder: false,
    meaningTheory: `${item.coreConcept}\n\nDetailed Explanation & Key Principles:\n${item.detailedExplanation}`,
    stepByStepPractice: item.practicalApplication,
    benefits: item.keyTakeaways,
    precautions: item.reflectionAndClarity,
    references: item.reference,
  }));
}
