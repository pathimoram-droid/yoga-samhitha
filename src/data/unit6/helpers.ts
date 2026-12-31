import type { SyllabusTopic } from '../syllabusData';

export interface Unit6TopicInput {
  num: number;
  title: string;
  sanskritTerm?: string;
  duration?: string;
  coreMeaning: string;
  scripturalContext: string;
  keyPrinciples: string[];
  modernRelevance: string[];
  cautions: string[];
  reference: string;
}

export function makeUnit6Topics(chapterNum: number, items: Unit6TopicInput[]): SyllabusTopic[] {
  return items.map((item) => ({
    id: `unit-6-different-paths-of-yoga-c${chapterNum}-t${item.num}`,
    title: `${item.num}. ${item.title}`,
    sanskritTerm: item.sanskritTerm,
    duration: item.duration || '15 min study',
    isPlaceholder: false,
    meaningTheory: `${item.coreMeaning}\n\n${item.scripturalContext}`,
    stepByStepPractice: item.keyPrinciples,
    benefits: item.modernRelevance,
    precautions: item.cautions,
    references: item.reference,
  }));
}
