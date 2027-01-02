import type { SyllabusTopic } from '../syllabusData';

export interface Unit4TopicInput {
  num: number;
  title: string;
  sanskritTerm?: string;
  duration?: string;
  coreConcept: string;
  detailedExplanation: string;
  practicalRelevance: string[];
  keyTakeaways: string[];
  significanceAndClarity: string[];
  reference: string;
}

/**
 * Maps Patanjali Yoga Darshana (Unit 4) structured entries into the shared
 * SyllabusTopic model rendered by SyllabusView:
 * - meaningTheory => Core Concept & Sanskrit/Textual Context + Detailed Philosophical Explanation
 * - stepByStepPractice => Practical Relevance for Modern Yoga Students
 * - benefits => Key Takeaways
 * - precautions => Significance in Classical Yoga & Scholarly Clarity
 * - references => Classical Textual & Sutra Reference
 */
export function makeUnit4Topics(chapterNum: number, items: Unit4TopicInput[]): SyllabusTopic[] {
  return items.map((item) => ({
    id: `unit-4-patanjali-yoga-darshana-c${chapterNum}-t${item.num}`,
    title: `${item.num}. ${item.title}`,
    sanskritTerm: item.sanskritTerm,
    duration: item.duration || '15 mins study',
    isPlaceholder: false,
    meaningTheory: `${item.coreConcept}\n\nDetailed Philosophical Explanation:\n${item.detailedExplanation}`,
    stepByStepPractice: item.practicalRelevance,
    benefits: item.keyTakeaways,
    precautions: item.significanceAndClarity,
    references: item.reference,
  }));
}
