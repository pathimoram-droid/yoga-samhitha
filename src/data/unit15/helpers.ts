import type { SyllabusTopic } from '../syllabusData';

export interface Unit15TopicInput {
  num: number;
  title: string;
  sanskritTerm?: string;
  duration?: string;
  coreContext: string;
  keyTeachings: string;
  evolutionTransmission: string[];
  modernRelevance: string[];
  scholarshipNotes: string[];
  reference: string;
}

/**
 * Maps Yoga Scriptures & Great Yoga Masters (Unit 15) structured educational entries cleanly into
 * the shared SyllabusTopic model rendered by SyllabusView:
 * - meaningTheory => Core Meaning & Historical/Scriptural Context + Key Teachings & Primary Concepts
 * - stepByStepPractice => Evolution & Transmission Significance
 * - benefits => Practical Relevance for Modern Yoga Students
 * - precautions => Traditional Lineage vs. Historical Scholarship Notes
 * - references => Primary Scriptural & Historical Reference
 */
export function makeUnit15Topics(chapterNum: number, items: Unit15TopicInput[]): SyllabusTopic[] {
  return items.map((item) => ({
    id: `unit-15-yoga-scriptures-masters-c${chapterNum}-t${item.num}`,
    title: `${item.num}. ${item.title}`,
    sanskritTerm: item.sanskritTerm,
    duration: item.duration || '15 mins study',
    isPlaceholder: false,
    meaningTheory: `${item.coreContext}\n\nKey Teachings & Primary Concepts:\n${item.keyTeachings}`,
    stepByStepPractice: item.evolutionTransmission,
    benefits: item.modernRelevance,
    precautions: item.scholarshipNotes,
    references: item.reference,
  }));
}
