import type { SyllabusTopic } from '../syllabusData';

export interface Unit12TopicInput {
  num: number;
  title: string;
  sanskritTerm?: string;
  duration?: string;
  coreMeaning: string;
  classicalBackground: string;
  methodology: string[];
  benefits: string[];
  precautions: string[];
  reference: string;
}

/**
 * Maps Bandhas, Mudras & Shatkarma (Unit 12) structured educational entries cleanly into
 * the shared SyllabusTopic model rendered by SyllabusView:
 * - meaningTheory => Core Meaning & Sanskrit Etymology + Classical & Scriptural Background
 * - stepByStepPractice => Methodology & Core Principles
 * - benefits => Traditional & Scientific Benefits
 * - precautions => Strict Safety Precautions & Contraindications
 * - references => Primary Classical & Scientific Reference
 */
export function makeUnit12Topics(chapterNum: number, items: Unit12TopicInput[]): SyllabusTopic[] {
  return items.map((item) => ({
    id: `unit-12-bandhas-mudras-shatkarma-c${chapterNum}-t${item.num}`,
    title: `${item.num}. ${item.title}`,
    sanskritTerm: item.sanskritTerm,
    duration: item.duration || '15 min study',
    isPlaceholder: false,
    meaningTheory: `${item.coreMeaning}\n\nClassical & Scriptural Background:\n${item.classicalBackground}`,
    stepByStepPractice: item.methodology,
    benefits: item.benefits,
    precautions: item.precautions,
    references: item.reference,
  }));
}
