import type { SyllabusTopic } from '../syllabusData';

export interface Unit8TopicInput {
  num: number;
  title: string;
  sanskritTerm?: string;
  duration?: string;
  coreUnderstanding: string;
  mechanism: string;
  practicalApplication: string[];
  dailyIntegration: string[];
  safetyAndNotes: string[];
  reference: string;
}

/**
 * Maps Goal-Based Yoga (Unit 8) structured educational entries cleanly into
 * the shared SyllabusTopic model rendered by SyllabusView:
 * - meaningTheory => Core Understanding + Physiological & Psychological Mechanism
 * - stepByStepPractice => Practical Yoga Application (Asanas, Pranayama, Mudras, Relaxation)
 * - benefits => Daily Lifestyle Integration
 * - precautions => Safety Notes & Contraindications
 * - references => Classical & Scientific Reference
 */
export function makeUnit8Topics(chapterNum: number, items: Unit8TopicInput[]): SyllabusTopic[] {
  return items.map((item) => ({
    id: `unit-8-goal-based-yoga-c${chapterNum}-t${item.num}`,
    title: `${item.num}. ${item.title}`,
    sanskritTerm: item.sanskritTerm,
    duration: item.duration || '15 min study',
    isPlaceholder: false,
    meaningTheory: `${item.coreUnderstanding}\n\nPhysiological & Psychological Mechanism:\n${item.mechanism}`,
    stepByStepPractice: item.practicalApplication,
    benefits: item.dailyIntegration,
    precautions: item.safetyAndNotes,
    references: item.reference,
  }));
}
