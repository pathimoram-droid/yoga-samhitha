import type { SyllabusTopic } from '../syllabusData';

export interface Unit16TopicInput {
  num: number;
  title: string;
  sanskritTerm?: string;
  duration?: string;
  coreContext: string;
  keyTeachings: string;
  evolutionSignificance: string[];
  globalHeritageRelevance: string[];
  scholarshipNotes: string[];
  reference: string;
}

/**
 * Maps Yoga from India to the World (Unit 16) structured educational entries cleanly into
 * the shared SyllabusTopic model rendered by SyllabusView:
 * - meaningTheory => Core Historical & Scriptural Context + Key Teachings & Textual References
 * - stepByStepPractice => Significance in the Evolution of Yoga
 * - benefits => Relevance to Global Yogic Heritage
 * - precautions => Traditional Accounts vs. Historical Scholarship Notes
 * - references => Primary Scriptural & Historical Reference
 */
export function makeUnit16Topics(chapterNum: number, items: Unit16TopicInput[]): SyllabusTopic[] {
  return items.map((item) => ({
    id: `unit-16-yoga-india-to-world-c${chapterNum}-t${item.num}`,
    title: `${item.num}. ${item.title}`,
    sanskritTerm: item.sanskritTerm,
    duration: item.duration || '16 mins study',
    isPlaceholder: false,
    meaningTheory: `${item.coreContext}\n\nKey Teachings & Textual References:\n${item.keyTeachings}`,
    stepByStepPractice: item.evolutionSignificance,
    benefits: item.globalHeritageRelevance,
    precautions: item.scholarshipNotes,
    references: item.reference,
  }));
}
