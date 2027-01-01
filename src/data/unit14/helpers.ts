import type { SyllabusTopic } from '../syllabusData';

export interface Unit14TopicInput {
  num: number;
  title: string;
  sanskritTerm?: string;
  duration?: string;
  coreConcept: string;
  scripturalFoundation: string;
  traditionalExplanation: string[];
  contemplativeRelevance: string[];
  epistemicDistinction: string[];
  reference: string;
}

/**
 * Maps Subtle Body & Spiritual Yoga (Unit 14) structured educational entries cleanly into
 * the shared SyllabusTopic model rendered by SyllabusView:
 * - meaningTheory => Core Concept & Sanskrit Etymology + Classical Scriptural Foundation
 * - stepByStepPractice => Traditional Yogic & Philosophical Explanation
 * - benefits => Contemplative & Practical Relevance
 * - precautions => Distinction from Physical / Modern Views & Clarity Notes
 * - references => Primary Scriptural & Philosophical Reference
 */
export function makeUnit14Topics(chapterNum: number, items: Unit14TopicInput[]): SyllabusTopic[] {
  return items.map((item) => ({
    id: `unit-14-subtle-body-spiritual-yoga-c${chapterNum}-t${item.num}`,
    title: `${item.num}. ${item.title}`,
    sanskritTerm: item.sanskritTerm,
    duration: item.duration || '14 mins study',
    isPlaceholder: false,
    meaningTheory: `${item.coreConcept}\n\nClassical Scriptural Foundation:\n${item.scripturalFoundation}`,
    stepByStepPractice: item.traditionalExplanation,
    benefits: item.contemplativeRelevance,
    precautions: item.epistemicDistinction,
    references: item.reference,
  }));
}
