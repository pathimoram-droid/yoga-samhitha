import type { SyllabusTopic } from '../syllabusData';

export interface Unit7TopicInput {
  num: number;
  title: string;
  sanskritTerm?: string;
  duration?: string;
  coreMeaning: string;
  historicalContext: string;
  methodology: string[];
  benefits: string[];
  precautionsAndApps: string[];
  reference: string;
}

export function makeUnit7Topics(chapterNum: number, items: Unit7TopicInput[]): SyllabusTopic[] {
  return items.map((item) => ({
    id: `unit-7-practice-based-yoga-c${chapterNum}-t${item.num}`,
    title: `${item.num}. ${item.title}`,
    sanskritTerm: item.sanskritTerm,
    duration: item.duration || '15 min study',
    isPlaceholder: false,
    meaningTheory: `${item.coreMeaning}\n\n${item.historicalContext}`,
    stepByStepPractice: item.methodology,
    benefits: item.benefits,
    precautions: item.precautionsAndApps,
    references: item.reference,
  }));
}
