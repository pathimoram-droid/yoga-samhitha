import cmsData from './lifeStagesCms.json';
import { LifeStageGender } from './lifeStageData';

export interface LifeStagePractice {
  name: string;
  sanskritOrTelugu: string;
  duration: string;
  benefit: string;
  modification: string;
  caution: string;
}

export interface LifeStageOverviewStep {
  heading: string;
  whyForThisStage: string;
  howToStart: string;
  keyPoints: string[];
  cautions: string[];
}

export interface LifeStagePracticeStep {
  heading: string;
  whyForThisStage: string;
  howToStart: string;
  practices: LifeStagePractice[];
}

export interface LifeStageCmsEntry {
  id: string;
  gender: LifeStageGender;
  ageGroup: string;
  titleTe: string;
  heroHook: string;
  dailyDurationMin: number;
  steps: {
    overview: LifeStageOverviewStep;
    pranayama: LifeStagePracticeStep;
    mudras: LifeStagePracticeStep;
    asanas: LifeStagePracticeStep;
    relaxation: LifeStagePracticeStep;
  };
}

export interface LifeStageCmsDocument {
  contactEmail: string;
  lifeStages: LifeStageCmsEntry[];
}

export const LIFE_STAGES_CMS: LifeStageCmsDocument = cmsData as LifeStageCmsDocument;

const ROUTE_KEY_TO_CMS_ID: Record<string, string> = {
  'male:kids': 'male-kids-5-15',
  'male:youth': 'male-youth-16-25',
  'male:adults': 'male-adults-26-45',
  'male:middle-age': 'male-middle-age-46-60',
  'male:seniors': 'male-seniors-60-plus',
  'female:kids': 'female-kids-5-15',
  'female:youth': 'female-youth-16-25',
  'female:adults': 'female-adults-26-45',
  'female:pregnancy-postnatal': 'female-pregnancy-postnatal',
  'female:middle-age-menopause': 'female-middle-age-menopause-46-60',
  'female:seniors': 'female-seniors-60-plus',
};

export function findLifeStageCms(
  gender?: LifeStageGender,
  routeStageId?: string
): LifeStageCmsEntry | undefined {
  if (!gender || !routeStageId) return undefined;
  const cmsId = ROUTE_KEY_TO_CMS_ID[`${gender}:${routeStageId}`];
  if (!cmsId) return undefined;
  return LIFE_STAGES_CMS.lifeStages.find((entry) => entry.id === cmsId);
}
