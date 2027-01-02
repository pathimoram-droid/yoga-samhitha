import {
  CATALOG_ASANAS_24,
  CATALOG_MUDRAS_21,
  CATALOG_PRANAYAMAS_16,
  slugifyGuideId,
} from './poseGuideCatalog';
import {
  ASANA_CATALOG,
  HASTA_MUDRAS_21,
  PRANAYAMAS_16,
} from './mudrasMantrasData';
import { POSE_GUIDE_ITEMS, PoseGuideEntry } from './posePracticeGuide';

export type PracticeCategory = 'asana' | 'pranayama' | 'mudra';

export interface PracticeRegistryEntry {
  /** URL-safe canonical slug used in ?practice=<slug> */
  slug: string;
  /** Original catalog/source identifier */
  id: string;
  category: PracticeCategory;
  /** Primary display name in English (e.g. "Bhujangasana (Cobra Pose)") */
  canonicalName: string;
  /** Sanskrit name (transliterated English or Devanagari when available) */
  sanskritName: string;
  /** Devanagari script label if available from POSE_GUIDE_ITEMS */
  sanskritScript?: string;
  /** Common English name if applicable (e.g. "Cobra Pose") */
  englishName: string;
  /** Alternate spellings, Sanskrit/English variants, and search aliases */
  aliases: string[];
  /** Concise English overview of the practice */
  overview: string;
  /** Step-by-step practice instructions */
  steps: string[];
  /** Key benefits list */
  benefits: string[];
  /** Safety precautions & contraindications */
  precautions: string[];
  /** Optional metadata enriching the dedicated practice page */
  difficulty?: string;
  targetBodyArea?: string;
  bestTimeAndDuration?: string;
  whoShouldDo?: string;
  alignmentCue?: string;
  element?: string;
  fingerMapping?: string;
  thermalEffect?: string;
  ratio?: string;
  postureType?: string;
  /** Reference to POSE_GUIDE_ITEMS entry id for SVG anatomical illustration */
  detailEntryId?: string;
  /** Slugs of related practices (same or complementary categories) */
  relatedSlugs: string[];
}

const GENERIC_EXCLUDED_TERMS = new Set([
  'yoga',
  'asana',
  'asanas',
  'pranayama',
  'pranayamas',
  'mudra',
  'mudras',
  'pose',
  'poses',
  'posture',
  'postures',
  'breath',
  'breathing',
  'hand',
  'hands',
  'bandha',
  'kriya',
  'meditation',
  'relaxation',
  'prana',
  'apana',
  'vayu',
  'surya',
  'chandra',
  'agni',
  'water',
  'fire',
  'earth',
  'air',
  'space',
  'ether',
  'energy',
  'solar',
  'lunar',
  'heart',
  'prayer',
  'eagle',
  'fish',
  'bow',
  'tree',
  'chair',
  'boat',
  'bridge',
  'staff',
  'easy',
  'cobra',
  'lotus',
  'warrior',
  'triangle',
  'mountain',
  'corpse',
  'butterfly',
  'locust',
  'conch',
  'clarity',
  'knowledge',
  'consciousness',
  'cooling',
  'warming',
  'balancing',
  'standing',
  'sitting',
  'supine',
  'prone',
  'kumbhaka',
  'dhyana',
  'shunya',
  'shuni',
  'gyan',
  'jnana',
  'chin',
  'linga',
  'rudra',
  'garuda',
  'hakini',
  'anjali',
  'kubera',
  'matsya',
  'shankh',
  'buddhi',
  'prithvi',
  'varun',
  'varuna',
  'sama',
  'visama',
  'dirgha',
  'viloma',
  'murcha',
  'murchha',
  'plavini',
  'anulom',
  'vilom',
  'nadi',
  'bhedana',
  'vritti',
  'savasa',
]);

/** Common alternate English & Sanskrit spellings mapped to canonical registry slugs. */
const EXTRA_ALIASES_BY_SLUG: Record<string, string[]> = {
  // Asanas
  tadasana: ['Tadasana', 'Mountain Pose', 'Samasthiti'],
  vrikshasana: ['Vrikshasana', 'Vrksasana', 'Tree Pose'],
  trikonasana: ['Trikonasana', 'Utthita Trikonasana', 'Triangle Pose'],
  utkatasana: ['Utkatasana', 'Chair Pose', 'Fierce Pose'],
  virabhadrasana: [
    'Virabhadrasana',
    'Warrior Pose',
    'Warrior I',
    'Warrior II',
    'Virabhadrasana I',
    'Virabhadrasana II',
  ],
  'ardha-chakrasana': ['Ardha Chakrasana', 'Half Wheel Pose', 'Standing Backward Bend'],
  parsvakonasana: [
    'Parsvakonasana',
    'Utthita Parsvakonasana',
    'Extended Side Angle',
    'Side Angle Pose',
  ],
  natarajasana: ['Natarajasana', 'Dancer Pose', 'Lord of the Dance Pose'],
  padmasana: ['Padmasana', 'Lotus Pose', 'Lotus Posture'],
  sukhasana: ['Sukhasana', 'Easy Pose', 'Easy Cross-Legged Pose'],
  vajrasana: ['Vajrasana', 'Thunderbolt Pose', 'Diamond Pose'],
  'baddha-konasana': ['Baddha Konasana', 'Butterfly Pose', 'Bound Angle Pose'],
  'ardha-matsyendrasana': [
    'Ardha Matsyendrasana',
    'Half Spinal Twist',
    'Half Lord of the Fishes Pose',
  ],
  gomukhasana: ['Gomukhasana', 'Cow Face Pose'],
  paschimottanasana: ['Paschimottanasana', 'Seated Forward Bend', 'West Stretching Pose'],
  dandasana: ['Dandasana', 'Staff Pose'],
  shavasana: ['Shavasana', 'Savasana', 'Corpse Pose'],
  bhujangasana: ['Bhujangasana', 'Cobra Pose', 'Serpent Pose'],
  salabhasana: ['Salabhasana', 'Shalabhasana', 'Locust Pose'],
  dhanurasana: ['Dhanurasana', 'Bow Pose'],
  'setu-bandhasana': ['Setu Bandhasana', 'Setubandhasana', 'Bridge Pose'],
  pavanamuktasana: [
    'Pavanamuktasana',
    'Pawanmuktasana',
    'Wind-Relieving Pose',
    'Wind Relieving Pose',
  ],
  naukasana: ['Naukasana', 'Navasana', 'Boat Pose'],
  matsyasana: ['Matsyasana', 'Fish Pose'],

  // Pranayamas
  'bhramari-pranayama': ['Bhramari Pranayama', 'Bhramari', 'Bee Breathing', 'Humming Bee Breath'],
  'anulom-vilom': [
    'Anulom Vilom Pranayama',
    'Anulom Vilom',
    'Anuloma Viloma',
    'Anuloma-Viloma',
  ],
  'nadi-shodhana': [
    'Nadi Shodhana Pranayama',
    'Nadi Shodhana',
    'Nadi Shodhan Pranayama',
    'Nadi Shodhan',
    'Alternate Nostril Breathing',
    'Alternate-Nostril Breathing',
    'Channel Purification Breath',
  ],
  kapalabhati: ['Kapalabhati Pranayama', 'Kapalabhati', 'Kapalbhati', 'Skull Shining Breath'],
  bhastrika: ['Bhastrika Pranayama', 'Bhastrika', 'Bellows Breath'],
  'sheetali-sheetkari': [
    'Sheetali Pranayama',
    'Sheetkari Pranayama',
    'Shitali Pranayama',
    'Sitkari Pranayama',
    'Sheetali',
    'Shitali',
    'Sheetkari',
    'Sitkari',
    'Cooling Breath',
  ],
  'ujjayi-pranayama': ['Ujjayi Pranayama', 'Ujjayi', 'Ocean Breath', 'Victorious Breath'],
  'surya-bhedana': ['Surya Bhedana Pranayama', 'Surya Bhedana', 'Suryabhedana', 'Right-Nostril Breathing'],
  'chandra-bhedana': [
    'Chandra Bhedana Pranayama',
    'Chandra Bhedana',
    'Chandrabhedana',
    'Left-Nostril Breathing',
  ],
  'sama-vritti': ['Sama Vritti Pranayama', 'Sama Vritti', 'Box Breathing', 'Equal Breathing'],
  'dirgha-pranayama': [
    'Dirgha Pranayama',
    'Dirgha Swasam',
    'Three-Part Breath',
    '3-Part Yogic Breath',
    'Full Yogic Breath',
  ],
  'murcha-pranayama': ['Murcha Pranayama', 'Murchha Pranayama', 'Murchha', 'Swooning Breath'],
  puraka: ['Puraka'],
  rechaka: ['Rechaka'],
  'antara-kumbhaka': ['Antara Kumbhaka', 'Antar Kumbhaka', 'Internal Retention'],
  'bahya-kumbhaka': ['Bahya Kumbhaka', 'External Retention'],
  'visama-vritti': ['Visama Vritti Pranayama', 'Visama Vritti', 'Vishama Vritti'],
  'viloma-pranayama': ['Viloma Pranayama', 'Stepped Breath'],
  'plavini-pranayama': ['Plavini Pranayama'],

  // Mudras
  'gyan-mudra': ['Gyan Mudra', 'Jnana Mudra', 'Mudra of Knowledge'],
  'chin-mudra': ['Chin Mudra', 'Mudra of Consciousness'],
  'prana-mudra': ['Prana Mudra', 'Mudra of Life Force'],
  'apana-mudra': ['Apana Mudra', 'Apan Mudra'],
  'surya-mudra': ['Surya Mudra', 'Agni Mudra'],
  'varuna-mudra': ['Varuna Mudra', 'Varun Mudra'],
  'vayu-mudra': ['Vayu Mudra'],
  'shunya-mudra': ['Shunya Mudra', 'Shuni Mudra', 'Akasha Mudra'],
  'prithvi-mudra': ['Prithvi Mudra', 'Prithivi Mudra'],
  'linga-mudra': ['Linga Mudra'],
  'rudra-mudra': ['Rudra Mudra'],
  'apana-vayu-mudra': ['Apana Vayu Mudra', 'Apan Vayu Mudra', 'Mritunjaya Mudra', 'Hridaya Mudra'],
  'prana-vayu-mudra': ['Prana Vayu Mudra'],
  'garuda-mudra': ['Garuda Mudra'],
  'hakini-mudra': ['Hakini Mudra'],
  'dhyana-mudra': ['Dhyana Mudra', 'Samadhi Mudra'],
  'anjali-mudra': ['Anjali Mudra', 'Namaskara Mudra', 'Namaste Mudra', 'Atmanjali Mudra'],
  'kubera-mudra': ['Kubera Mudra'],
  'matsya-mudra': ['Matsya Mudra'],
  'shankh-mudra': ['Shankh Mudra', 'Shankha Mudra'],
  'buddhi-mudra': ['Buddhi Mudra'],
};

function splitDisplayName(raw: string): { sanskrit: string; english: string } {
  const match = raw.match(/^([^(]+?)(?:\s*\(([^)]+)\))?$/);
  if (!match) return { sanskrit: raw.trim(), english: '' };
  return {
    sanskrit: match[1].trim(),
    english: (match[2] || '').trim(),
  };
}

function splitSentenceList(raw: string): string[] {
  if (!raw) return [];
  const trimmed = raw.trim();
  if (!trimmed) return [];
  const parts = trimmed
    .split(/(?<=[.;])\s+|\n+/)
    .map((s) => s.trim().replace(/^[-•*\d.)]+\s*/, ''))
    .filter((s) => s.length > 0);
  return parts.length > 0 ? parts : [trimmed];
}

function uniqueStrings(list: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of list) {
    const clean = item.trim();
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(clean);
  }
  return out;
}

function filterValidAliases(rawAliases: string[]): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const raw of rawAliases) {
    const clean = raw.trim().replace(/\s+/g, ' ');
    if (clean.length < 5) continue;
    const lower = clean.toLowerCase();
    if (GENERIC_EXCLUDED_TERMS.has(lower)) continue;
    if (seen.has(lower)) continue;
    seen.add(lower);
    out.push(clean);
  }
  return out;
}

function normalizePranayamaSlug(rawId: string): string {
  const id = slugifyGuideId(rawId);
  if (id === 'kapalabhati-prana' || id === 'kapalbhati') return 'kapalabhati';
  if (id === 'murchha' || id === 'murcha') return 'murcha-pranayama';
  if (id === 'ujjayi') return 'ujjayi-pranayama';
  if (id === 'bhramari') return 'bhramari-pranayama';
  if (id === 'dirgha') return 'dirgha-pranayama';
  if (id === 'viloma') return 'viloma-pranayama';
  if (id === 'plavini') return 'plavini-pranayama';
  if (id === 'sheetali' || id === 'sitkari' || id === 'sheetkari') return 'sheetali-sheetkari';
  if (id === 'shitali') return 'sheetali-sheetkari';
  return id;
}

function normalizeMudraSlug(rawId: string): string {
  const id = slugifyGuideId(rawId);
  const aliases: Record<string, string> = {
    gyan: 'gyan-mudra',
    chin: 'chin-mudra',
    prana: 'prana-mudra',
    apana: 'apana-mudra',
    surya: 'surya-mudra',
    varun: 'varuna-mudra',
    'varun-mudra': 'varuna-mudra',
    vayu: 'vayu-mudra',
    shunya: 'shunya-mudra',
    prithvi: 'prithvi-mudra',
    linga: 'linga-mudra',
    rudra: 'rudra-mudra',
    'apan-vayu': 'apana-vayu-mudra',
    'apan-vayu-mudra': 'apana-vayu-mudra',
    'prana-vayu': 'prana-vayu-mudra',
    garuda: 'garuda-mudra',
    hakini: 'hakini-mudra',
    dhyana: 'dhyana-mudra',
    anjali: 'anjali-mudra',
    kubera: 'kubera-mudra',
    matsya: 'matsya-mudra',
    shankh: 'shankh-mudra',
    buddhi: 'buddhi-mudra',
  };
  return aliases[id] || id;
}

function normalizeAsanaSlug(rawId: string): string {
  const id = slugifyGuideId(rawId);
  if (id === 'shalabhasana') return 'salabhasana';
  if (id === 'pawanmuktasana') return 'pavanamuktasana';
  if (id === 'setubandhasana') return 'setu-bandhasana';
  return id;
}

function buildRegistry(): PracticeRegistryEntry[] {
  const map = new Map<string, PracticeRegistryEntry>();
  const poseById = new Map<string, PoseGuideEntry>(POSE_GUIDE_ITEMS.map((p) => [p.id, p]));

  const upsert = (entry: PracticeRegistryEntry) => {
    const existing = map.get(entry.slug);
    if (!existing) {
      map.set(entry.slug, {
        ...entry,
        aliases: uniqueStrings(entry.aliases),
        steps: uniqueStrings(entry.steps),
        benefits: uniqueStrings(entry.benefits),
        precautions: uniqueStrings(entry.precautions),
      });
      return;
    }

    existing.aliases = uniqueStrings([...existing.aliases, ...entry.aliases]);
    if (!existing.overview && entry.overview) existing.overview = entry.overview;
    if (!existing.englishName && entry.englishName) existing.englishName = entry.englishName;
    if (!existing.sanskritScript && entry.sanskritScript) existing.sanskritScript = entry.sanskritScript;
    if (existing.steps.length === 0 && entry.steps.length > 0) existing.steps = uniqueStrings(entry.steps);
    if (existing.benefits.length === 0 && entry.benefits.length > 0) {
      existing.benefits = uniqueStrings(entry.benefits);
    } else if (entry.benefits.length > 0) {
      existing.benefits = uniqueStrings([...existing.benefits, ...entry.benefits]).slice(0, 8);
    }
    if (existing.precautions.length === 0 && entry.precautions.length > 0) {
      existing.precautions = uniqueStrings(entry.precautions);
    }
    existing.difficulty = existing.difficulty || entry.difficulty;
    existing.targetBodyArea = existing.targetBodyArea || entry.targetBodyArea;
    existing.bestTimeAndDuration = existing.bestTimeAndDuration || entry.bestTimeAndDuration;
    existing.whoShouldDo = existing.whoShouldDo || entry.whoShouldDo;
    existing.alignmentCue = existing.alignmentCue || entry.alignmentCue;
    existing.element = existing.element || entry.element;
    existing.fingerMapping = existing.fingerMapping || entry.fingerMapping;
    existing.thermalEffect = existing.thermalEffect || entry.thermalEffect;
    existing.ratio = existing.ratio || entry.ratio;
    existing.postureType = existing.postureType || entry.postureType;
    existing.detailEntryId = existing.detailEntryId || entry.detailEntryId;
  };

  // 1. Seed from rich POSE_GUIDE_ITEMS (48 authoritative entries with SVG diagrams)
  for (const item of POSE_GUIDE_ITEMS) {
    if (item.category !== 'asanas' && item.category !== 'pranayama' && item.category !== 'mudras') {
      continue;
    }
    const category: PracticeCategory =
      item.category === 'asanas' ? 'asana' : item.category === 'pranayama' ? 'pranayama' : 'mudra';
    const { sanskrit, english } = splitDisplayName(item.name.en);
    const slug =
      category === 'asana'
        ? normalizeAsanaSlug(item.id)
        : category === 'pranayama'
          ? normalizePranayamaSlug(item.id)
          : normalizeMudraSlug(item.id);

    upsert({
      slug,
      id: item.id,
      category,
      canonicalName: item.name.en,
      sanskritName: sanskrit,
      sanskritScript: item.sanskritName,
      englishName: english,
      aliases: [
        sanskrit,
        english,
        ...(EXTRA_ALIASES_BY_SLUG[slug] || []),
      ],
      overview: [item.what.en, item.whySummary.en].filter(Boolean).join(' '),
      steps: item.howSteps.en,
      benefits: item.benefits.en,
      precautions: splitSentenceList(item.precautions.en),
      difficulty: item.difficulty.en,
      targetBodyArea: item.targetBodyArea.en,
      bestTimeAndDuration: item.bestTimeAndDuration.en,
      whoShouldDo: item.whoShouldDo.en,
      alignmentCue: item.alignmentCue.en,
      postureType: item.postureType,
      detailEntryId: item.id,
      relatedSlugs: [],
    });
  }

  // 2. Merge CATALOG_ASANAS_24
  for (const item of CATALOG_ASANAS_24) {
    const slug = normalizeAsanaSlug(item.detailEntryId || item.id);
    const { sanskrit, english } = splitDisplayName(item.name);
    upsert({
      slug,
      id: item.id,
      category: 'asana',
      canonicalName: item.name,
      sanskritName: sanskrit,
      englishName: english,
      aliases: [sanskrit, english, ...(EXTRA_ALIASES_BY_SLUG[slug] || [])],
      overview: item.summary,
      steps: splitSentenceList(item.steps),
      benefits: splitSentenceList(item.benefits),
      precautions: splitSentenceList(item.precautions),
      postureType: item.postureType,
      detailEntryId: item.detailEntryId && poseById.has(item.detailEntryId) ? item.detailEntryId : undefined,
      relatedSlugs: [],
    });
  }

  // 3. Merge ASANA_CATALOG (extra alternate spellings such as Shalabhasana / Pawanmuktasana)
  for (const item of ASANA_CATALOG) {
    const slug = normalizeAsanaSlug(item.id);
    const { sanskrit, english } = splitDisplayName(item.name);
    upsert({
      slug,
      id: item.id,
      category: 'asana',
      canonicalName: item.name,
      sanskritName: sanskrit,
      englishName: english,
      aliases: [sanskrit, english, ...(EXTRA_ALIASES_BY_SLUG[slug] || [])],
      overview: item.focus,
      steps: item.steps,
      benefits: splitSentenceList(item.benefit),
      precautions: splitSentenceList(item.caution),
      postureType: item.group.toLowerCase(),
      relatedSlugs: [],
    });
  }

  // 4. Merge CATALOG_PRANAYAMAS_16
  for (const item of CATALOG_PRANAYAMAS_16) {
    const slug = normalizePranayamaSlug(item.detailEntryId || item.id);
    const { sanskrit, english } = splitDisplayName(item.name);
    upsert({
      slug,
      id: item.id,
      category: 'pranayama',
      canonicalName: item.name,
      sanskritName: sanskrit,
      englishName: english,
      aliases: [sanskrit, english, ...(EXTRA_ALIASES_BY_SLUG[slug] || [])],
      overview: [item.meaning, item.purpose].filter(Boolean).join(' '),
      steps: splitSentenceList(item.technique),
      benefits: splitSentenceList(item.benefits),
      precautions: item.notSuitable ? splitSentenceList(item.notSuitable) : [],
      targetBodyArea: item.target,
      bestTimeAndDuration: item.when,
      whoShouldDo: item.suitable,
      detailEntryId: item.detailEntryId && poseById.has(item.detailEntryId) ? item.detailEntryId : undefined,
      relatedSlugs: [],
    });
  }

  // 5. Merge PRANAYAMAS_16 (adds Visama Vritti, Viloma, Plavini & enriches ratio/thermalEffect)
  for (const item of PRANAYAMAS_16) {
    const slug = normalizePranayamaSlug(item.id);
    const { sanskrit, english } = splitDisplayName(item.name);
    upsert({
      slug,
      id: item.id,
      category: 'pranayama',
      canonicalName: item.name,
      sanskritName: sanskrit,
      sanskritScript: item.sanskrit,
      englishName: english,
      aliases: [sanskrit, english, ...(EXTRA_ALIASES_BY_SLUG[slug] || [])],
      overview: item.technique,
      steps: splitSentenceList(item.technique),
      benefits: splitSentenceList(item.benefits),
      precautions: splitSentenceList(item.cautions),
      thermalEffect: item.thermalEffect,
      ratio: item.ratio,
      relatedSlugs: [],
    });
  }

  // 6. Merge CATALOG_MUDRAS_21
  for (const item of CATALOG_MUDRAS_21) {
    const slug = normalizeMudraSlug(item.detailEntryId || item.id);
    const { sanskrit, english } = splitDisplayName(item.name);
    upsert({
      slug,
      id: item.id,
      category: 'mudra',
      canonicalName: item.name,
      sanskritName: sanskrit,
      englishName: english,
      aliases: [sanskrit, english, ...(EXTRA_ALIASES_BY_SLUG[slug] || [])],
      overview: item.meaning,
      steps: item.handPosition ? splitSentenceList(item.handPosition) : [],
      benefits: splitSentenceList(item.benefits),
      precautions: splitSentenceList(item.precautions),
      targetBodyArea: item.targetArea,
      detailEntryId: item.detailEntryId && poseById.has(item.detailEntryId) ? item.detailEntryId : undefined,
      relatedSlugs: [],
    });
  }

  // 7. Merge HASTA_MUDRAS_21 (adds full fingerMapping, element, technique, suitability)
  for (const item of HASTA_MUDRAS_21) {
    const slug = normalizeMudraSlug(item.id);
    const { sanskrit, english } = splitDisplayName(item.name);
    upsert({
      slug,
      id: item.id,
      category: 'mudra',
      canonicalName: item.name,
      sanskritName: sanskrit,
      sanskritScript: item.sanskritName,
      englishName: english,
      aliases: [sanskrit, english, ...(EXTRA_ALIASES_BY_SLUG[slug] || [])],
      overview: [item.meaning, item.purpose].filter(Boolean).join(' '),
      steps: splitSentenceList(item.technique),
      benefits: splitSentenceList(item.benefits),
      precautions: item.notSuitableFor ? splitSentenceList(item.notSuitableFor) : [],
      element: item.element,
      fingerMapping: item.fingerMapping,
      targetBodyArea: item.targetArea,
      whoShouldDo: item.suitableFor,
      bestTimeAndDuration: item.meditation || item.pranayama,
      relatedSlugs: [],
    });
  }

  const entries = Array.from(map.values()).map((entry) => ({
    ...entry,
    aliases: filterValidAliases([
      entry.sanskritName,
      entry.englishName,
      ...entry.aliases,
      ...(EXTRA_ALIASES_BY_SLUG[entry.slug] || []),
    ]),
  }));

  // 8. Wire curated relatedSlugs across complementary categories
  const byCategory: Record<PracticeCategory, PracticeRegistryEntry[]> = {
    asana: entries.filter((e) => e.category === 'asana'),
    pranayama: entries.filter((e) => e.category === 'pranayama'),
    mudra: entries.filter((e) => e.category === 'mudra'),
  };

  for (const entry of entries) {
    const sameCat = byCategory[entry.category].filter((other) => other.slug !== entry.slug);
    const orderedSame =
      entry.category === 'asana' && entry.postureType
        ? [
            ...sameCat.filter((o) => o.postureType === entry.postureType),
            ...sameCat.filter((o) => o.postureType !== entry.postureType),
          ]
        : sameCat;

    const complementaryPranayama =
      entry.category !== 'pranayama'
        ? byCategory.pranayama.find((p) => p.slug === 'nadi-shodhana')
        : undefined;
    const complementaryMudra =
      entry.category !== 'mudra'
        ? byCategory.mudra.find((m) => m.slug === 'gyan-mudra')
        : undefined;
    const complementaryAsana =
      entry.category !== 'asana'
        ? byCategory.asana.find((a) => a.slug === 'sukhasana')
        : undefined;

    entry.relatedSlugs = uniqueStrings([
      ...orderedSame.slice(0, 4).map((e) => e.slug),
      complementaryAsana?.slug || '',
      complementaryPranayama?.slug || '',
      complementaryMudra?.slug || '',
    ]).slice(0, 6);
  }

  return entries;
}

export const PRACTICE_REGISTRY: PracticeRegistryEntry[] = buildRegistry();

export const PRACTICE_BY_SLUG = new Map<string, PracticeRegistryEntry>(
  PRACTICE_REGISTRY.map((entry) => [entry.slug, entry])
);

export const PRACTICE_BY_DETAIL_ID = new Map<string, PoseGuideEntry>(
  POSE_GUIDE_ITEMS.map((entry) => [entry.id, entry])
);

export function getPracticeBySlug(slug?: string | null): PracticeRegistryEntry | undefined {
  if (!slug) return undefined;
  return PRACTICE_BY_SLUG.get(slug.trim().toLowerCase());
}

export function getPoseGuideDiagramEntry(entry: PracticeRegistryEntry): PoseGuideEntry | undefined {
  if (entry.detailEntryId) {
    return PRACTICE_BY_DETAIL_ID.get(entry.detailEntryId);
  }
  return undefined;
}

export function getRelatedPractices(entry: PracticeRegistryEntry): PracticeRegistryEntry[] {
  return entry.relatedSlugs
    .map((slug) => PRACTICE_BY_SLUG.get(slug))
    .filter((item): item is PracticeRegistryEntry => Boolean(item) && item!.slug !== entry.slug);
}

export function buildPracticeHref(slug: string): string {
  const encoded = encodeURIComponent(slug);
  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}/?practice=${encoded}`;
  }
  return `/?practice=${encoded}`;
}

export function getPracticeCategoryLabel(category: PracticeCategory): string {
  switch (category) {
    case 'asana':
      return 'Asana';
    case 'pranayama':
      return 'Pranayama';
    case 'mudra':
      return 'Mudra';
  }
}

// Build single longest-first whole-word regex matcher across all practice aliases.
function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const ALIAS_LOOKUP = new Map<string, PracticeRegistryEntry>();

for (const entry of PRACTICE_REGISTRY) {
  for (const alias of entry.aliases) {
    const key = alias.toLowerCase();
    // Keep the first registered canonical match (specific entries win)
    if (!ALIAS_LOOKUP.has(key)) {
      ALIAS_LOOKUP.set(key, entry);
    }
  }
}

const SORTED_ALIASES = Array.from(ALIAS_LOOKUP.keys()).sort((a, b) => b.length - a.length);

const COMBINED_REGEX =
  SORTED_ALIASES.length > 0
    ? new RegExp(`(?<![A-Za-z0-9])(${SORTED_ALIASES.map(escapeRegex).join('|')})(?![A-Za-z0-9])`, 'gi')
    : null;

export interface PracticeTextSegment {
  type: 'text' | 'practice';
  text: string;
  entry?: PracticeRegistryEntry;
}

/**
 * Splits plain English text into alternating plain text and matched practice segments.
 * Uses longest-term-first whole-word matching and ignores generic standalone words.
 */
export function tokenizePracticeText(
  text: string,
  excludeSlug?: string
): PracticeTextSegment[] {
  if (!text || !COMBINED_REGEX) {
    return [{ type: 'text', text }];
  }

  const segments: PracticeTextSegment[] = [];
  let lastIndex = 0;
  COMBINED_REGEX.lastIndex = 0;

  let match: RegExpExecArray | null;
  while ((match = COMBINED_REGEX.exec(text)) !== null) {
    const matchedText = match[0];
    const start = match.index;
    const end = start + matchedText.length;
    const entry = ALIAS_LOOKUP.get(matchedText.toLowerCase());

    if (!entry || (excludeSlug && entry.slug === excludeSlug)) {
      continue;
    }

    if (start > lastIndex) {
      segments.push({ type: 'text', text: text.slice(lastIndex, start) });
    }
    segments.push({ type: 'practice', text: matchedText, entry });
    lastIndex = end;
  }

  if (segments.length === 0) {
    return [{ type: 'text', text }];
  }

  if (lastIndex < text.length) {
    segments.push({ type: 'text', text: text.slice(lastIndex) });
  }

  return segments;
}
