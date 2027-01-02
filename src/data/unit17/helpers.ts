import type { SyllabusTopic } from '../syllabusData';

export interface Unit17TopicInput {
  num: number;
  title: string;
  sanskritTerm?: string;
  duration?: string;
  coreConcept: string;
  keyPrinciples: string;
  classroomApplication: string[];
  instructorTakeaways: string[];
  commonPitfalls: string[];
  reference: string;
}

/**
 * Maps Yoga Teaching Science & Yoga Instructor Training (Unit 17) structured entries into
 * the shared SyllabusTopic model rendered by SyllabusView:
 * - meaningTheory => Core Pedagogical Concept + Key Principles & Frameworks
 * - stepByStepPractice => Practical Classroom Application & Examples
 * - benefits => Takeaways for Aspiring Yoga Instructors
 * - precautions => Common Teaching Pitfalls to Avoid
 * - references => Classical & Pedagogical Reference
 */
export function makeUnit17Topics(chapterNum: number, items: Unit17TopicInput[]): SyllabusTopic[] {
  return items.map((item) => ({
    id: `unit-17-yoga-teaching-science-c${chapterNum}-t${item.num}`,
    title: `${item.num}. ${item.title}`,
    sanskritTerm: item.sanskritTerm,
    duration: item.duration || '16 mins study',
    isPlaceholder: false,
    meaningTheory: `${item.coreConcept}\n\nKey Principles & Frameworks:\n${item.keyPrinciples}`,
    stepByStepPractice: item.classroomApplication,
    benefits: item.instructorTakeaways,
    precautions: item.commonPitfalls,
    references: item.reference,
  }));
}
