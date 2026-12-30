import { PHYSICAL_YOGA_24_ASANAS } from './excelYogaTypesData';
import {
  MEDITATION_GUIDE,
  MENTAL_YOGA_16_PRANAYAMAS,
  MENTAL_YOGA_21_MUDRAS,
  MENTAL_YOGA_6_RELAXATIONS,
} from './goalBasedSubsectionsData';
import { AsanaPostureType, POSE_GUIDE_ITEMS, PoseGuideEntry } from './posePracticeGuide';

export type PoseGuideMainTab = 'asanas' | 'pranayama' | 'mudras' | 'meditation';
export type AsanaGroupFilter = 'all' | 'standing' | 'sitting' | 'lying';

export interface CatalogAsanaItem {
  id: string;
  name: string;
  groupId: 'standing' | 'sitting' | 'lying';
  groupTitle: string;
  postureType: AsanaPostureType;
  summary: string;
  benefits: string;
  steps: string;
  precautions: string;
  detailEntryId?: string;
}

export interface CatalogPranayamaItem {
  id: string;
  index: number;
  name: string;
  meaning: string;
  purpose: string;
  benefits: string;
  technique: string;
  target: string;
  suitable: string;
  notSuitable: string;
  when: string;
  detailEntryId?: string;
}

export interface CatalogMudraItem {
  id: string;
  index: number;
  name: string;
  handPosition: string;
  meaning: string;
  benefits: string;
  targetArea: string;
  precautions: string;
  detailEntryId?: string;
}

export interface CatalogRelaxationItem {
  id: string;
  index: number;
  name: string;
  detail: string;
}

export function slugifyGuideId(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/\([^)]*\)/g, '')
    .replace(/[–—/]/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const POSE_BY_ID = new Map<string, PoseGuideEntry>(
  POSE_GUIDE_ITEMS.map((item) => [item.id, item])
);

function findMatchingAsanaDetail(name: string): PoseGuideEntry | undefined {
  const baseSlug = slugifyGuideId(name);
  const direct = POSE_BY_ID.get(baseSlug);
  if (direct && direct.category === 'asanas') return direct;
  const firstWord = baseSlug.split('-')[0];
  return POSE_GUIDE_ITEMS.find(
    (entry) =>
      entry.category === 'asanas' &&
      (entry.id === baseSlug ||
        entry.id.startsWith(baseSlug) ||
        (firstWord.length > 5 && entry.id.includes(firstWord)))
  );
}

function findMatchingPranayamaDetail(name: string): string | undefined {
  const baseSlug = slugifyGuideId(name);
  if (baseSlug.includes('puraka') && baseSlug.includes('kumbhaka')) return 'antara-kumbhaka';
  if (baseSlug.includes('rechaka') && baseSlug.includes('kumbhaka')) return 'bahya-kumbhaka';
  if (baseSlug.includes('sheetali')) return 'sheetali-sheetkari';
  if (baseSlug.includes('sama-vritti')) return 'sama-vritti';
  const match = POSE_GUIDE_ITEMS.find(
    (entry) =>
      entry.category === 'pranayama' &&
      (entry.id === baseSlug ||
        entry.id.startsWith(baseSlug) ||
        baseSlug.startsWith(entry.id))
  );
  return match?.id;
}

function findMatchingMudraDetail(name: string): string | undefined {
  const baseSlug = slugifyGuideId(name);
  if (baseSlug === 'apan-vayu-mudra') return 'apana-vayu-mudra';
  if (baseSlug === 'varun-mudra') return 'varuna-mudra';
  const match = POSE_GUIDE_ITEMS.find(
    (entry) => entry.category === 'mudras' && entry.id === baseSlug
  );
  return match?.id;
}

function parseMudraParts(name: string, detail: string) {
  const meaningMatch = name.match(/\(([^)]+)\)/);
  const meaning = meaningMatch ? meaningMatch[1].trim() : 'Classical Hasta Mudra';

  // Source format in MENTAL_YOGA_21_MUDRAS:
  // "<handPosition>. <benefits>. <targetArea>. <precautions>."
  const sentences = detail
    .split(/\.\s+/)
    .map((s) => s.trim().replace(/\.$/, ''))
    .filter(Boolean);

  return {
    handPosition: sentences[0] || detail,
    meaning,
    benefits: sentences[1] || 'Supports subtle energy balance and calm focus.',
    targetArea: sentences[2] || 'Mind and nervous system',
    precautions: sentences.slice(3).join('. ') || 'Practice gently without straining fingers.',
  };
}

export const CATALOG_ASANAS_24: CatalogAsanaItem[] = PHYSICAL_YOGA_24_ASANAS.flatMap(
  (group) =>
    group.items.map((item) => {
      const detail = findMatchingAsanaDetail(item.name);
      const id = detail?.id || slugifyGuideId(item.name);
      const fallbackPosture: AsanaPostureType =
        group.id === 'standing'
          ? 'standing'
          : group.id === 'sitting'
            ? 'sitting'
            : 'supine';
      return {
        id,
        name: item.name,
        groupId: group.id,
        groupTitle: group.title,
        postureType: detail?.postureType || fallbackPosture,
        summary: item.summary,
        benefits: item.benefits,
        steps: item.steps,
        precautions: item.precautions,
        detailEntryId: detail?.id,
      };
    })
);

export const CATALOG_PRANAYAMAS_16: CatalogPranayamaItem[] =
  MENTAL_YOGA_16_PRANAYAMAS.map((item, idx) => ({
    id: findMatchingPranayamaDetail(item.name) || slugifyGuideId(item.name),
    index: idx + 1,
    name: item.name,
    meaning: item.meaning,
    purpose: item.purpose,
    benefits: item.benefits,
    technique: item.technique,
    target: item.target,
    suitable: item.suitable,
    notSuitable: item.notSuitable,
    when: item.when,
    detailEntryId: findMatchingPranayamaDetail(item.name),
  }));

export const CATALOG_MUDRAS_21: CatalogMudraItem[] = MENTAL_YOGA_21_MUDRAS.map(
  (item, idx) => {
    const parsed = parseMudraParts(item.name, item.detail);
    const detailEntryId = findMatchingMudraDetail(item.name);
    return {
      id: detailEntryId || slugifyGuideId(item.name),
      index: idx + 1,
      name: item.name,
      handPosition: parsed.handPosition,
      meaning: parsed.meaning,
      benefits: parsed.benefits,
      targetArea: parsed.targetArea,
      precautions: parsed.precautions,
      detailEntryId,
    };
  }
);

export const CATALOG_RELAXATIONS_6: CatalogRelaxationItem[] =
  MENTAL_YOGA_6_RELAXATIONS.map((item, idx) => ({
    id: slugifyGuideId(item.name),
    index: idx + 1,
    name: item.name,
    detail: item.detail,
  }));

export const CATALOG_MEDITATION_GUIDE = MEDITATION_GUIDE;

export const ASANA_GROUP_TABS: {
  id: AsanaGroupFilter;
  label: string;
  count: number;
}[] = [
  { id: 'all', label: 'All Postures', count: CATALOG_ASANAS_24.length },
  {
    id: 'standing',
    label: 'Standing',
    count: CATALOG_ASANAS_24.filter((a) => a.groupId === 'standing').length,
  },
  {
    id: 'sitting',
    label: 'Sitting',
    count: CATALOG_ASANAS_24.filter((a) => a.groupId === 'sitting').length,
  },
  {
    id: 'lying',
    label: 'Lying / Sleeping',
    count: CATALOG_ASANAS_24.filter((a) => a.groupId === 'lying').length,
  },
];
