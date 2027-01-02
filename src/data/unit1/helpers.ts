import type { SyllabusTopic } from '../syllabusData';

export interface Unit1TopicInput {
  num: number;
  title: string;
  sanskritTerm?: string;
  duration?: string;
  coreMeaning: string;
  keyPrinciples: string;
  dailyRelevance: string[];
  keyTakeaways: string[];
  misunderstandings: string[];
  reference: string;
}

/**
 * Maps Foundations of Yoga (Unit 1) structured entries into the shared SyllabusTopic
 * model rendered by SyllabusView:
 * - meaningTheory => Core Meaning & Classical Roots + Deeper Explanation & Key Principles
 * - stepByStepPractice => Practical Relevance in Daily Life & Sadhana
 * - benefits => Key Takeaways
 * - precautions => Common Misunderstandings Clarified
 * - references => Classical & Scriptural Reference
 */
export function makeUnit1Topics(chapterNum: number, items: Unit1TopicInput[]): SyllabusTopic[] {
  return items.map((item) => ({
    id: `unit-1-foundations-of-yoga-c${chapterNum}-t${item.num}`,
    title: `${item.num}. ${item.title}`,
    sanskritTerm: item.sanskritTerm,
    duration: item.duration || '14 mins study',
    isPlaceholder: false,
    meaningTheory: `${item.coreMeaning}\n\nDeeper Explanation & Key Principles:\n${item.keyPrinciples}`,
    stepByStepPractice: item.dailyRelevance,
    benefits: item.keyTakeaways,
    precautions: item.misunderstandings,
    references: item.reference,
  }));
}
