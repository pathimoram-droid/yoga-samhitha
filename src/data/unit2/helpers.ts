import type { SyllabusTopic } from '../syllabusData';

export interface Unit2TopicInput {
  num: number;
  title: string;
  sanskritTerm?: string;
  duration?: string;
  historicalContext: string;
  keyInsights: string;
  relevanceToday: string[];
  keyTakeaways: string[];
  scholarlyNotes: string[];
  reference: string;
}

/**
 * Maps Yoga Origins & Indian Yoga History (Unit 2) structured entries into the shared
 * SyllabusTopic model rendered by SyllabusView:
 * - meaningTheory => Historical & Traditional Context + Key Insights & Primary Evidence
 * - stepByStepPractice => Relevance to Understanding Yoga Today
 * - benefits => Key Takeaways
 * - precautions => Scholarly & Spiritual Perspectives (Evidence Clarity)
 * - references => Primary Historical & Scriptural Reference
 */
export function makeUnit2Topics(chapterNum: number, items: Unit2TopicInput[]): SyllabusTopic[] {
  return items.map((item) => ({
    id: `unit-2-yoga-origins-and-indian-yoga-history-c${chapterNum}-t${item.num}`,
    title: `${item.num}. ${item.title}`,
    sanskritTerm: item.sanskritTerm,
    duration: item.duration || '15 mins study',
    isPlaceholder: false,
    meaningTheory: `${item.historicalContext}\n\nKey Insights & Primary Evidence:\n${item.keyInsights}`,
    stepByStepPractice: item.relevanceToday,
    benefits: item.keyTakeaways,
    precautions: item.scholarlyNotes,
    references: item.reference,
  }));
}
