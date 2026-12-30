import { PHYSICAL_YOGA_24_ASANAS } from './excelYogaTypesData';
import {
  MEDITATION_GUIDE,
  MENTAL_YOGA_16_PRANAYAMAS,
  MENTAL_YOGA_21_MUDRAS,
  MENTAL_YOGA_6_RELAXATIONS,
} from './goalBasedSubsectionsData';
import { AsanaPostureType, POSE_GUIDE_ITEMS, PoseGuideEntry } from './posePracticeGuide';

export type PoseGuideMainTab =
  | 'asanas'
  | 'pranayama'
  | 'mudras'
  | 'meditation'
  | 'surya'
  | 'shatkarmas'
  | 'diet';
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

export interface SuryaStepDetail {
  id: string;
  step: number;
  pose: string;
  sanskrit: string;
  mantra: string;
  breath: string;
  instruction: string;
  benefits: string;
  precautions: string;
}

export const SURYA_NAMASKAR_12: SuryaStepDetail[] = [
  {
    id: 'surya-step-01',
    step: 1,
    pose: 'Pranamasana (Prayer Pose)',
    sanskrit: 'प्रणामासन',
    mantra: 'Om Mitraya Namah',
    breath: 'Exhale',
    instruction:
      'Stand upright with feet together, shoulders relaxed, and palms joined softly in front of the heart center (Anjali Mudra).',
    benefits: 'Centers awareness, steadies balance, and cultivates calm reverence before moving.',
    precautions: 'Stand with feet hip-width apart if experiencing dizziness or low blood pressure.',
  },
  {
    id: 'surya-step-02',
    step: 2,
    pose: 'Hasta Uttanasana (Raised Arms Pose)',
    sanskrit: 'हस्त उत्तानासन',
    mantra: 'Om Ravaye Namah',
    breath: 'Inhale',
    instruction:
      'Raise both arms overhead with palms facing upward, lengthen the spine gently, and arch backward comfortably from the upper back.',
    benefits: 'Stretches the abdomen, expands the chest and lungs, and relieves spinal slouching.',
    precautions: 'Avoid deep backward arching in severe lower-back pain, vertigo, hernia, or uncontrolled high BP.',
  },
  {
    id: 'surya-step-03',
    step: 3,
    pose: 'Padahastasana (Hand to Foot Pose)',
    sanskrit: 'पादहस्तासन',
    mantra: 'Om Suryaya Namah',
    breath: 'Exhale',
    instruction:
      'Hinge forward from the hips keeping the spine long, bringing fingertips or palms beside the feet with knees softly bent if needed.',
    benefits: 'Stretches hamstrings and spine, tones digestive organs, and enhances cranial circulation.',
    precautions: 'Keep knees gently bent or stop halfway with acute slip disc, sciatica, vertigo, or high BP.',
  },
  {
    id: 'surya-step-04',
    step: 4,
    pose: 'Ashwa Sanchalanasana (Equestrian Pose — Right)',
    sanskrit: 'अश्व सञ्चालनासन',
    mantra: 'Om Bhanave Namah',
    breath: 'Inhale',
    instruction:
      'Step the right leg far back, lower the right knee lightly to the mat, lift the chest, and look gently forward.',
    benefits: 'Stretches hip flexors, opens the chest, strengthens thighs, and improves spinal flexibility.',
    precautions: 'Place a folded blanket beneath the back knee if tender; avoid over-arching the neck.',
  },
  {
    id: 'surya-step-05',
    step: 5,
    pose: 'Dandasana (Stick / Plank Pose)',
    sanskrit: 'दण्डासन / फलकासन',
    mantra: 'Om Khagaya Namah',
    breath: 'Exhale (or Hold smoothly)',
    instruction:
      'Step the left leg back beside the right, forming a straight, strong line from head to heels with shoulders stacked over wrists.',
    benefits: 'Builds core, arm, wrist, and shoulder stability while toning abdominal muscles.',
    precautions: 'Lower knees gently to the floor in wrist pain, shoulder injury, or pregnancy.',
  },
  {
    id: 'surya-step-06',
    step: 6,
    pose: 'Ashtanga Namaskara (Eight-Limbed Salute)',
    sanskrit: 'अष्टाङ्ग नमस्कार',
    mantra: 'Om Pushne Namah',
    breath: 'Exhale & Hold Empty Briefly',
    instruction:
      'Lower knees, chest, and chin lightly to the floor while keeping the hips gently lifted and elbows hugged close to the ribs.',
    benefits: 'Strengthens chest, arms, and back while mobilizing the spine and promoting humility.',
    precautions: 'Skip chin-to-floor drop in cervical spondylosis; avoid in pregnancy or severe high BP.',
  },
  {
    id: 'surya-step-07',
    step: 7,
    pose: 'Bhujangasana (Cobra Pose)',
    sanskrit: 'भुजङ्गासन',
    mantra: 'Om Hiranyagarbhaya Namah',
    breath: 'Inhale',
    instruction:
      'Slide the torso forward keeping lower ribs grounded, roll shoulders away from the ears, and lift the chest smoothly into Cobra.',
    benefits: 'Opens the lungs, relieves mild back stiffness, strengthens spinal erectors, and stimulates digestion.',
    precautions: 'Keep the lift gentle; avoid in hernia, peptic ulcer, recent abdominal surgery, or pregnancy.',
  },
  {
    id: 'surya-step-08',
    step: 8,
    pose: 'Adho Mukha Svanasana (Downward-Facing Dog)',
    sanskrit: 'अधो मुख श्वानासन',
    mantra: 'Om Marichaye Namah',
    breath: 'Exhale',
    instruction:
      'Tuck toes under, lift hips upward toward the ceiling into an inverted V-shape, press palms evenly, and lengthen the spine.',
    benefits: 'Decompresses the spine, stretches calves and shoulders, boosts circulation, and relieves fatigue.',
    precautions: 'Avoid prolonged holds in uncontrolled high BP, glaucoma, severe migraine, or wrist injury.',
  },
  {
    id: 'surya-step-09',
    step: 9,
    pose: 'Ashwa Sanchalanasana (Equestrian Pose — Left)',
    sanskrit: 'अश्व सञ्चालनासन',
    mantra: 'Om Adityaya Namah',
    breath: 'Inhale',
    instruction:
      'Step the right foot smoothly forward between the palms, lower the left knee gently, lift the heart, and gaze ahead.',
    benefits: 'Balances hip flexor stretch on the opposite side, improves coordination, and opens the throat/chest.',
    precautions: 'Pad the back knee if uncomfortable; move slowly without jerking the lower back.',
  },
  {
    id: 'surya-step-10',
    step: 10,
    pose: 'Padahastasana (Hand to Foot Pose)',
    sanskrit: 'पादहस्तासन',
    mantra: 'Om Savitre Namah',
    breath: 'Exhale',
    instruction:
      'Bring the left foot forward beside the right and fold smoothly over straight or softly bent legs releasing neck tension.',
    benefits: 'Massages abdominal organs, lengthens the entire posterior chain, and quiets the mind.',
    precautions: 'Bend knees slightly to protect lumbar discs; avoid deep folding in acute sciatica.',
  },
  {
    id: 'surya-step-11',
    step: 11,
    pose: 'Hasta Uttanasana (Raised Arms Pose)',
    sanskrit: 'हस्त उत्तानासन',
    mantra: 'Om Arkaya Namah',
    breath: 'Inhale',
    instruction:
      'Sweep the arms forward and upward rising slowly to standing, stretching tall with a gentle upper-back lift.',
    benefits: 'Restores spinal alignment, boosts lung expansion, and re-energizes the whole body.',
    precautions: 'Keep the backbend mild if prone to dizziness, neck strain, or lumbar sensitivity.',
  },
  {
    id: 'surya-step-12',
    step: 12,
    pose: 'Pranamasana (Prayer Pose)',
    sanskrit: 'प्रणामासन',
    mantra: 'Om Bhaskaraya Namah',
    breath: 'Exhale',
    instruction:
      'Return hands softly to the heart center, relax the shoulders, close the eyes briefly, and observe the heartbeat and breath.',
    benefits: 'Integrates energy, restores calm pulse rhythm, and completes one balanced half-round.',
    precautions: 'Pause for 2–3 natural breaths before starting the next round, stepping the left leg back to balance.',
  },
];

export interface ShatkarmaDetailItem {
  id: string;
  index: number;
  name: string;
  sanskrit: string;
  subtypes: string;
  purpose: string;
  method: string;
  benefits: string;
  safetyWarnings: string;
}

export const SHATKARMAS_DETAIL_6: ShatkarmaDetailItem[] = [
  {
    id: 'shatkarma-neti',
    index: 1,
    name: 'Jala / Sutra Neti (Nasal Cleansing)',
    sanskrit: 'नेति',
    subtypes: 'Jala Neti (lukewarm saline pot) · Sutra Neti (sterile rubber/cotton thread)',
    purpose: 'Purifies nasal passages, sinuses, and upper respiratory channels.',
    method:
      'Use lukewarm boiled-and-cooled or distilled isotonic saline water in a Neti pot. Tilt the head gently sideways over a sink, insert the spout snugly into the upper nostril, breathe softly through the mouth, and allow saline to flow out the lower nostril. Repeat on the opposite side and dry passages gently with light nasal exhalations.',
    benefits:
      'Relieves nasal congestion, allergies, and sinus heaviness; prepares nostrils for unobstructed pranayama and sharpens sensory clarity.',
    safetyWarnings:
      'NEVER use unboiled tap water directly—use only distilled, sterile, or previously boiled and cooled water. Sutra Neti requires direct teacher training. Avoid during acute ear infection or nasal bleeding.',
  },
  {
    id: 'shatkarma-dhauti',
    index: 2,
    name: 'Vamana / Vastra Dhauti (Upper Digestive Cleansing)',
    sanskrit: 'धौति',
    subtypes: 'Vamana Dhauti (Kunjal Kriya) · Vastra Dhauti (clean muslin cloth)',
    purpose: 'Clears excess mucus, stagnant acidity, and upper gastric sluggishness.',
    method:
      'Performed early morning on an empty stomach. In Vamana Dhauti, drink 4–6 glasses of warm mild saline water comfortably, lean forward over a basin, and gently trigger the gag reflex with clean fingers so water flows back out naturally carrying excess mucus.',
    benefits:
      'Soothes sluggish digestion, reduces kapha congestion, and refreshes the upper respiratory and digestive tract.',
    safetyWarnings:
      'Strictly avoid in peptic ulcers, high blood pressure, heart disease, hernia, recent surgery, pregnancy, or severe asthma. Practice Vastra Dhauti ONLY under direct classical ashram supervision.',
  },
  {
    id: 'shatkarma-nauli',
    index: 3,
    name: 'Nauli (Abdominal Isolation & Churning)',
    sanskrit: 'नौलि',
    subtypes: 'Madhyama (central) · Vama (left) · Dakshina (right) Nauli',
    purpose: 'Deeply massages abdominal organs, tones core musculature, and ignites digestive fire (Agni).',
    method:
      'Stand slightly bent forward with palms resting on knees. Exhale completely and perform Uddiyana Bandha (gentle inward/upward abdominal lift). Gradually isolate the central rectus abdominis column forward, then progress to rolling left and right waves once mastered.',
    benefits:
      'Stimulates intestines, liver, and pancreas; eases chronic constipation and strengthens core vitality.',
    safetyWarnings:
      'Avoid in pregnancy, menstruation, hernia, peptic ulcers, high BP, gallstones, heart conditions, or after abdominal surgery. Master Uddiyana Bandha first under trained guidance.',
  },
  {
    id: 'shatkarma-basti',
    index: 4,
    name: 'Basti (Yogic Colonic Purification)',
    sanskrit: 'बस्ति',
    subtypes: 'Jala Basti (water cleansing) · Sthala Basti (dry air control)',
    purpose: 'Classically purifies the lower colon and cools excess pitta/vata accumulation.',
    method:
      'Traditional advanced kriya practiced seated in clean water or dry posture using controlled Uddiyana/Nauli vacuum control to gently draw in and expel cleansing water without mechanical force.',
    benefits:
      'Traditionally associated with relief of chronic constipation, lower abdominal heaviness, and digestive balance.',
    safetyWarnings:
      'Strictly an advanced ashram practice—DO NOT attempt self-taught without direct qualified teacher supervision. Contraindicated in colitis, acute piles, hernia, pregnancy, heart disease, or high BP.',
  },
  {
    id: 'shatkarma-kapalabhati',
    index: 5,
    name: 'Kapalabhati (Frontal Sinus & Breath Cleansing)',
    sanskrit: 'कपालभाति',
    subtypes: 'Vatkrama (air/breath) · Vyutkrama & Sheetkrama (advanced water variations)',
    purpose: 'Clears stale air from lungs and sinuses while energizing frontal brain clarity.',
    method:
      'Sit tall on an empty stomach. Inhale calmly, then perform active, crisp rhythmic exhalations through the nose by snapping the lower abdomen gently inward, allowing every inhalation to refill completely passively. Start with 20–30 strokes for 2–3 relaxed rounds.',
    benefits:
      'Boosts lung clearance, metabolism, abdominal tone, morning alertness, and mental focus.',
    safetyWarnings:
      'Strictly avoid in uncontrolled high BP, heart disease, epilepsy, hernia, peptic ulcers, vertigo, pregnancy, and heavy menstruation. Stop immediately if feeling dizzy or strained.',
  },
  {
    id: 'shatkarma-trataka',
    index: 6,
    name: 'Trataka (Concentrated Still Gazing)',
    sanskrit: 'त्राटक',
    subtypes: 'Bahiranga (external ghee flame / bindu dot) · Antaranga (internal visualization)',
    purpose: 'Steadies restless eye muscles, calms racing thoughts, and deepens Dharana (concentration).',
    method:
      'Sit comfortably in a dim, draft-free room with a steady ghee lamp or small dark dot placed at eye level about an arm’s length away. Gaze softly without blinking until eyes feel slightly moist, then gently close the eyes and visualize the soft afterimage at the brow center.',
    benefits:
      'Reduces mental scattering, strengthens focus and memory, calms anxiety, and prepares the mind for effortless meditation.',
    safetyWarnings:
      'Avoid flame gazing in glaucoma, acute eye infections, severe conjunctivitis, epilepsy, or photosensitive migraines (use a soft printed dot instead if light-sensitive).',
  },
];

export interface DietGunaItem {
  id: string;
  name: string;
  tagline: string;
  characteristics: string;
  examples: string;
  effects: string;
  guidance: string;
}

export const YOGIC_DIET_GUNAS: DietGunaItem[] = [
  {
    id: 'diet-satvic',
    name: 'Satvic Diet (Pure & Harmonious)',
    tagline: 'Light, fresh, seasonal, and nourishing to both body and mind.',
    characteristics:
      'Freshly cooked, mildly spiced, easy to digest, non-violent (Ahimsa), naturally sweet/mild, and full of living vitality (Prana).',
    examples:
      'Fresh seasonal fruits, leafy greens, steamed vegetables, whole grains (rice, millet, oats, wheat), moong dal, soaked almonds/walnuts, warm milk/ghee (if tolerated), and herbal teas.',
    effects:
      'Cultivates mental clarity, steady sustained energy, emotional calmness, deeper sleep, and effortless focus during pranayama and meditation.',
    guidance:
      'Aim to make Satvic foods the primary foundation of daily meals. Practice Mitahara: fill 50% of the stomach with wholesome food, 25% with water, and leave 25% empty for easy digestion.',
  },
  {
    id: 'diet-rajasic',
    name: 'Rajasic Diet (Stimulating & Active)',
    tagline: 'Heating, spicy, and activating foods that spark energy or restlessness.',
    characteristics:
      'Overly spicy, salty, sour, pungent, hot, fried, caffeinated, or rushed meals that stimulate the sympathetic nervous system.',
    examples:
      'Strong coffee/tea, excess chilies, pickles, overly salted snacks, deep-fried foods, refined sugars, excess onions/garlic, and heavily spiced restaurant dishes.',
    effects:
      'Temporarily increases drive and alertness, but in excess fuels irritability, anger, acidity, restlessness, high heart rate, and disturbed meditation.',
    guidance:
      'Keep moderate if physically very active, and reduce significantly in the evening or when practicing cooling pranayama, calming anxiety, or managing blood pressure.',
  },
  {
    id: 'diet-tamasic',
    name: 'Tamasic Diet (Heavy & Dulling)',
    tagline: 'Stale, overly processed, or heavy foods that induce lethargy and mental fog.',
    characteristics:
      'Overcooked, leftover, reheated, chemically preserved, fermented-stale, excessively heavy, or consumed in excess past comfortable fullness.',
    examples:
      'Ultra-processed packaged foods, stale reheated leftovers, excessive fast food, alcohol, stale deep-fried snacks, and heavy late-night meals.',
    effects:
      'Promotes sluggish digestion, sleepiness, dullness, low motivation, emotional heaviness, and stubborn metabolic imbalance.',
    guidance:
      'Minimize gradually by replacing one packaged or late-night item each week with fresh warm home-cooked Satvic meals eaten calmly without screens.',
  },
];

export interface DinacharyaSlot {
  id: string;
  time: string;
  phase: string;
  routine: string;
  tip: string;
}

export const DINACHARYA_SCHEDULE: DinacharyaSlot[] = [
  {
    id: 'dina-brahma',
    time: '04:30 – 05:30 AM',
    phase: 'Brahma Muhurta Awakening',
    routine:
      'Wake gently before sunrise, express brief gratitude, drink 1–2 glasses of warm water (Ushapan), and complete natural elimination.',
    tip: 'Avoid checking phone notifications immediately upon waking to preserve morning serenity.',
  },
  {
    id: 'dina-shaucha',
    time: '05:30 – 06:00 AM',
    phase: 'Morning Cleansing & Hygiene',
    routine:
      'Brush teeth, clean the tongue gently (Jihva Prakshalana), splash cool water on eyes, optionally practice Jala Neti, and bathe if preferred.',
    tip: 'Keep cleansing unhurried and gentle; never rush cold water into sinuses.',
  },
  {
    id: 'dina-sadhana',
    time: '06:00 – 07:00 AM',
    phase: 'Daily Yoga Sadhana',
    routine:
      'Sukshma Vyayama warm-ups → 3–6 rounds Surya Namaskar → balanced Asanas → Pranayama (Nadi Shodhana / Bhramari) → 10 min Dhyana & Shavasana.',
    tip: 'Practice on an empty stomach in a clean, ventilated space.',
  },
  {
    id: 'dina-breakfast',
    time: '07:30 – 08:30 AM',
    phase: 'Light Satvic Breakfast',
    routine:
      'Enjoy a warm, easily digestible breakfast such as seasonal fruit, soaked nuts, porridge, millet upma, or warm idli with mild chutney.',
    tip: 'Eat seated calmly, chewing thoroughly without rushing or scrolling.',
  },
  {
    id: 'dina-work',
    time: '09:00 AM – 12:30 PM',
    phase: 'Mindful Work & Study (Karma Yoga)',
    routine:
      'Dedicate focused morning hours to primary work or learning, pausing briefly every hour for tall spinal posture and 3 calm nasal breaths.',
    tip: 'Hydrate evenly with room-temperature or warm water throughout the morning.',
  },
  {
    id: 'dina-lunch',
    time: '12:30 – 01:30 PM',
    phase: 'Main Wholesome Lunch',
    routine:
      'Make midday the largest meal when digestive fire (Agni) peaks: rice/roti, moong dal, cooked vegetables, small portion of fresh salad, and buttermilk.',
    tip: 'Sit comfortably in Vajrasana for 5–10 minutes afterward to aid digestion naturally.',
  },
  {
    id: 'dina-evening',
    time: '05:30 – 06:30 PM',
    phase: 'Sunset Unwind & Light Practice',
    routine:
      'Take a brisk gentle walk, light stretching, cooling pranayama (Anulom-Vilom / Bhramari), or brief Om chanting / Shanti prayer at dusk.',
    tip: 'Transition away from high-intensity workouts and harsh screens before evening.',
  },
  {
    id: 'dina-dinner',
    time: '07:00 – 08:00 PM',
    phase: 'Early Light Dinner',
    routine:
      'Keep evening meals light and warm (vegetable soup, khichdi, soft dal, lightly steamed veggies), finishing 2–3 hours prior to bedtime.',
    tip: 'Avoid heavy fried foods, excess spice, and caffeine after late afternoon.',
  },
  {
    id: 'dina-sleep',
    time: '09:30 – 10:00 PM',
    phase: 'Reflection & Restorative Sleep',
    routine:
      'Dim lights, read uplifting reflective notes or journal briefly, practice 5 minutes of slow breathing or Body Scan in bed, and sleep peacefully.',
    tip: 'Consistent sleep and wake timings anchor hormonal balance and morning energy.',
  },
];
