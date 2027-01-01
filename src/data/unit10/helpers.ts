import type { SyllabusTopic } from '../syllabusData';

export interface Unit10TopicInput {
  num: number;
  title: string;
  sanskritTerm?: string;
  duration?: string;
  coreMeaning: string;
  physiologicalMechanism: string;
  methodology: string[];
  benefits: string[];
  precautions: string[];
  reference: string;
}

/**
 * Maps Prana & Pranayama Science (Unit 10) structured educational entries cleanly into
 * the shared SyllabusTopic model rendered by SyllabusView:
 * - meaningTheory => Core Meaning & Classical Reference + Physiological & Energetic Mechanism
 * - stepByStepPractice => Step-by-Step Methodology & Observation
 * - benefits => Benefits
 * - precautions => Precautions
 * - references => Classical & Scientific Reference
 */
export function makeUnit10Topics(chapterNum: number, items: Unit10TopicInput[]): SyllabusTopic[] {
  return items.map((item) => ({
    id: `unit-10-prana-pranayama-c${chapterNum}-t${item.num}`,
    title: `${item.num}. ${item.title}`,
    sanskritTerm: item.sanskritTerm,
    duration: item.duration || '15 min study',
    isPlaceholder: false,
    meaningTheory: `${item.coreMeaning}\n\nPhysiological & Energetic Mechanism:\n${item.physiologicalMechanism}`,
    stepByStepPractice: item.methodology,
    benefits: item.benefits,
    precautions: item.precautions,
    references: item.reference,
  }));
}
