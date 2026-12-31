import type { SyllabusTopic } from '../syllabusData';

export interface Unit9TopicInput {
  num: number;
  title: string;
  sanskritTerm?: string;
  duration?: string;
  coreMeaning: string;
  historicalBackground: string;
  philosophicalPrinciples: string[];
  traditionalPractice: string[];
  spiritualObjective: string[];
  reference: string;
}

/**
 * Maps Traditional Yoga (Unit 9) structured educational entries cleanly into
 * the shared SyllabusTopic model rendered by SyllabusView:
 * - meaningTheory => Core Meaning + Historical & Scriptural Background
 * - stepByStepPractice => Key Philosophical Principles (numbered items)
 * - benefits => Traditional Practice & Discipline
 * - precautions => Spiritual Objective & Lineage Notes
 * - references => Primary Scriptural & Historical Reference
 */
export function makeUnit9Topics(chapterNum: number, items: Unit9TopicInput[]): SyllabusTopic[] {
  return items.map((item) => ({
    id: `unit-9-traditional-yoga-c${chapterNum}-t${item.num}`,
    title: `${item.num}. ${item.title}`,
    sanskritTerm: item.sanskritTerm,
    duration: item.duration || '15 min study',
    isPlaceholder: false,
    meaningTheory: `${item.coreMeaning}\n\nHistorical & Scriptural Background:\n${item.historicalBackground}`,
    stepByStepPractice: item.philosophicalPrinciples,
    benefits: item.traditionalPractice,
    precautions: item.spiritualObjective,
    references: item.reference,
  }));
}
