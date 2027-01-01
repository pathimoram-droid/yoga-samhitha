import type { SyllabusTopic } from '../syllabusData';

export interface Unit13TopicInput {
  num: number;
  title: string;
  sanskritTerm?: string;
  duration?: string;
  coreMeaning: string;
  classicalContext: string;
  practicalGuidance: string[];
  psychoPhysiology: string[];
  precautions: string[];
  reference: string;
}

/**
 * Maps Science of Meditation (Unit 13) structured educational entries cleanly into
 * the shared SyllabusTopic model rendered by SyllabusView:
 * - meaningTheory => Core Meaning & Sanskrit Etymology + Classical, Scriptural & Historical Context
 * - stepByStepPractice => Practical Step-by-Step Guidance
 * - benefits => Psychological & Physiological Understanding
 * - precautions => Safety, Precautions & Clarity Notes
 * - references => Primary Scriptural & Scientific Reference
 */
export function makeUnit13Topics(chapterNum: number, items: Unit13TopicInput[]): SyllabusTopic[] {
  return items.map((item) => ({
    id: `unit-13-science-of-meditation-c${chapterNum}-t${item.num}`,
    title: `${item.num}. ${item.title}`,
    sanskritTerm: item.sanskritTerm,
    duration: item.duration || '15 min study',
    isPlaceholder: false,
    meaningTheory: `${item.coreMeaning}\n\nClassical, Scriptural & Historical Context:\n${item.classicalContext}`,
    stepByStepPractice: item.practicalGuidance,
    benefits: item.psychoPhysiology,
    precautions: item.precautions,
    references: item.reference,
  }));
}
