import type { SyllabusTopic } from '../syllabusData';

export interface Unit11TopicInput {
  num: number;
  title: string;
  sanskritTerm?: string;
  duration?: string;
  coreSynthesis: string;
  scripturalFoundation: string;
  holisticInterconnection: string[];
  practicalApplication: string[];
  integrationNotes: string[];
  reference: string;
}

/**
 * Maps Yoga – The Complete Overview (Unit 11) structured educational entries cleanly into
 * the shared SyllabusTopic model rendered by SyllabusView:
 * - meaningTheory => Core Synthesis & Meaning + Scriptural & Philosophical Foundation
 * - stepByStepPractice => Holistic Interconnection of Body, Breath, Mind & Consciousness
 * - benefits => Practical Daily Application
 * - precautions => Integration Cautions & Clarity Notes
 * - references => Primary Scriptural & Philosophical Reference
 */
export function makeUnit11Topics(chapterNum: number, items: Unit11TopicInput[]): SyllabusTopic[] {
  return items.map((item) => ({
    id: `unit-11-complete-overview-c${chapterNum}-t${item.num}`,
    title: `${item.num}. ${item.title}`,
    sanskritTerm: item.sanskritTerm,
    duration: item.duration || '15 min study',
    isPlaceholder: false,
    meaningTheory: `${item.coreSynthesis}\n\nScriptural & Philosophical Foundation:\n${item.scripturalFoundation}`,
    stepByStepPractice: item.holisticInterconnection,
    benefits: item.practicalApplication,
    precautions: item.integrationNotes,
    references: item.reference,
  }));
}
