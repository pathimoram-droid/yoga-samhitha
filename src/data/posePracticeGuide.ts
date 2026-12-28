import { LanguageCode } from './i18n';
import { LocalizedList, LocalizedText, pickList, pickText } from './lifeStageData';

export type PoseGuideCategory = 'pranayama' | 'mudras' | 'asanas';
export type AsanaPostureType = 'standing' | 'sitting' | 'supine' | 'prone';

export type PoseImageKey =
  | 'pranayama-nadi'
  | 'mudra-gyan'
  | 'standing-tadasana'
  | 'sitting-padmasana'
  | 'supine-setu-bandha'
  | 'prone-bhujangasana';

export interface PoseGuideCategoryMeta {
  id: PoseGuideCategory;
  label: LocalizedText;
  description: LocalizedText;
}

export interface AsanaPostureTypeMeta {
  id: AsanaPostureType;
  label: LocalizedText;
  shortLabel: LocalizedText;
  description: LocalizedText;
}

/**
 * Standardized 7-field Pose & Practice Guide entry:
 * 1. Meaning & What        -> `what`
 * 2. Goal & Benefits       -> `whySummary` + `benefits`
 * 3. Technique & Steps     -> `howSteps`
 * 4. Target Body Area      -> `targetBodyArea`
 * 5. When & Duration       -> `bestTimeAndDuration`
 * 6. Who Should Do         -> `whoShouldDo`
 * 7. Precautions           -> `precautions`
 */
export interface PoseGuideEntry {
  id: string;
  category: PoseGuideCategory;
  postureType?: AsanaPostureType;
  name: LocalizedText;
  sanskritName: string;
  difficulty: LocalizedText;
  imageKey?: PoseImageKey;
  /** Optional external/public image path for future additions */
  imageUrl?: string;
  alignmentCue: LocalizedText;
  what: LocalizedText;
  whySummary: LocalizedText;
  benefits: LocalizedList;
  howSteps: LocalizedList;
  targetBodyArea: LocalizedText;
  bestTimeAndDuration: LocalizedText;
  whoShouldDo: LocalizedText;
  precautions: LocalizedText;
}

/** Clean English-only helpers keeping full compatibility with LocalizedText/LocalizedList UI pickers. */
const en = (text: string): LocalizedText => ({ en: text, te: text, hi: text });
const enList = (items: string[]): LocalizedList => ({ en: items, te: items, hi: items });

export const POSE_GUIDE_CATEGORIES: PoseGuideCategoryMeta[] = [
  {
    id: 'pranayama',
    label: {
      en: 'Pranayama',
      te: 'ప్రాణాయామం',
      hi: 'प्राणायाम',
    },
    description: {
      en: '12 classical pranayamas and 4 foundational breath phases structured with benefits, technique steps, target areas, timing, suitability, and safety precautions.',
      te: 'శారీరక భంగిమ సూచనలు, శ్వాస లయ, ప్రయోజనాలు మరియు భద్రతా పరిమితులతో కూడిన 12 ప్రాణాయామాలు మరియు 4 శ్వాస దశలు.',
      hi: 'लाभ, तकनीक चरण, लक्षित अंग, समय, उपयुक्तता और सावधानियों सहित 12 शास्त्रीय प्राणायाम एवं 4 श्वास चरण।',
    },
  },
  {
    id: 'mudras',
    label: {
      en: 'Hasta Mudras',
      te: 'ముద్రలు',
      hi: 'मुद्राएँ',
    },
    description: {
      en: '8 core classical hand gestures covering elemental focus, step-by-step finger placement, benefits, target areas, duration, suitability, and precautions.',
      te: 'వేళ్ల అమరిక దృశ్య మార్గదర్శనం, సమయం, శక్తి దృష్టి మరియు జాగ్రత్తలతో కూడిన 8 ప్రధాన హస్త ముద్రలు.',
      hi: 'उंगलियों की सटीक स्थिति, अवधि, ऊर्जा संतुलन और सावधानियों सहित 8 प्रमुख शास्त्रीय हस्त मुद्राएँ।',
    },
  },
  {
    id: 'asanas',
    label: {
      en: 'Asanas',
      te: 'ఆసనాలు',
      hi: 'आसन',
    },
    description: {
      en: 'Visual posture library organized across Standing, Sitting, Supine, and Prone alignments for safe practice.',
      te: 'నిలబడి, కూర్చుని, వెల్లకిలా మరియు బోర్లా పడుకుని చేసే 4 వర్గాలలో సురక్షిత ఆసనాల దృశ్య మార్గదర్శి.',
      hi: 'खड़े, बैठे, पीठ के बल तथा पेट के बल किए जाने वाले 4 स्पष्ट वर्गों में सुरक्षित आसन मार्गदर्शिका।',
    },
  },
];

export const ASANA_POSTURE_TYPES: AsanaPostureTypeMeta[] = [
  {
    id: 'standing',
    label: {
      en: 'Standing Asanas',
      te: 'నిలబడి చేసే ఆసనాలు',
      hi: 'खड़े होकर किए जाने वाले आसन',
    },
    shortLabel: {
      en: 'Standing',
      te: 'నిలబడేవి',
      hi: 'खड़े आसन',
    },
    description: {
      en: 'Grounding postures that build leg strength, balance, spinal length, and confident postural alignment.',
      te: 'కాళ్ల బలం, సమతుల్యత, వెన్నెముక పొడవు మరియు సరియైన భంగిమను పెంపొందించే నిలబడే ఆసనాలు.',
      hi: 'पैरों की शक्ति, संतुलन, रीढ़ की लंबाई और सही मुद्रा विकसित करने वाले खड़े आसन।',
    },
  },
  {
    id: 'sitting',
    label: {
      en: 'Sitting Asanas',
      te: 'కూర్చుని చేసే ఆసనాలు',
      hi: 'बैठकर किए जाने वाले आसन',
    },
    shortLabel: {
      en: 'Sitting',
      te: 'కూర్చునేవి',
      hi: 'बैठे आसन',
    },
    description: {
      en: 'Seated meditative and hip-opening alignments that stabilize the pelvis and cultivate calm upright awareness.',
      te: 'కటి భాగాన్ని స్థిరపరిచి ప్రశాంతమైన నిటారు అవగాహనను పెంచే కూర్చుని చేసే ధ్యాన మరియు తుంటి ఆసనాలు.',
      hi: 'श्रोणि को स्थिर कर शांत व सीधी जागरूकता विकसित करने वाले बैठे ध्यान व हिप-ओपनिंग आसन।',
    },
  },
  {
    id: 'supine',
    label: {
      en: 'Supine Asanas',
      te: 'వెల్లకిలా పడుకుని చేసే ఆసనాలు',
      hi: 'पीठ के बल लेटकर किए जाने वाले आसन',
    },
    shortLabel: {
      en: 'Supine',
      te: 'వెల్లకిలా',
      hi: 'पीठ के बल',
    },
    description: {
      en: 'Back-lying postures that decompress the spine, strengthen the posterior chain, and soothe the nervous system.',
      te: 'వెన్నెముక ఒత్తిడిని తగ్గించి, వెనుక భాగ కండరాలను బలపరిచి నాడీ వ్యవస్థను ప్రశాంతపరిచే వెల్లకిలా ఆసనాలు.',
      hi: 'रीढ़ का दबाव कम करने, पृष्ठ मांसपेशियाँ मजबूत करने व तंत्रिका तंत्र शांत करने वाले पीठ के बल आसन।',
    },
  },
  {
    id: 'prone',
    label: {
      en: 'Prone Asanas',
      te: 'బోర్లా పడుకుని చేసే ఆసనాలు',
      hi: 'पेट के बल लेटकर किए जाने वाले आसन',
    },
    shortLabel: {
      en: 'Prone',
      te: 'బోర్లా',
      hi: 'पेट के बल',
    },
    description: {
      en: 'Belly-down backbends and chest openers that invigorate the spine, strengthen back extensors, and deepen breath.',
      te: 'వెన్నెముకను చైతన్యపరిచి, వీపు కండరాలను బలపరిచి శ్వాసను లోతుగా చేసే బోర్లా పడుకునే ఆసనాలు.',
      hi: 'रीढ़ को ऊर्जावान बनाने, पीठ की मांसपेशियाँ मजबूत करने व श्वास गहरा करने वाले पेट के बल आसन।',
    },
  },
];

/**
 * Modular Pose & Practice Guide catalog.
 * Category 1 (Pranayama: 12 Core + 4 Breath Phases) and Category 2 (8 Hasta Mudras)
 * use clean English-only content via `en()` / `enList()`.
 */
export const POSE_GUIDE_ITEMS: PoseGuideEntry[] = [
  // =========================================================================
  // CATEGORY 1: PRANAYAMA (12 Core Pranayamas + 4 Breath Phases)
  // =========================================================================

  // 1. Bhramari Pranayama
  {
    id: 'bhramari-pranayama',
    category: 'pranayama',
    name: en('Bhramari Pranayama (Bee Breathing)'),
    sanskritName: 'भ्रामरी प्राणायाम',
    difficulty: en('Beginner · Calming'),
    alignmentCue: en(
      'Keep spine tall, jaw relaxed with teeth slightly parted, thumbs gently sealing the ears, and fingers resting lightly over closed eyes.'
    ),
    what: en('Bee Breathing creating a soothing internal humming vibration.'),
    whySummary: en(
      'Calms the mind, reduces anxiety, relieves anger, relaxes brain nerves, and improves sleep quality.'
    ),
    benefits: enList([
      'Calms mental chatter and reduces anxiety quickly.',
      'Relieves anger, irritability, and emotional tension.',
      'Relaxes cranial and brain nerves through gentle humming resonance.',
      'Supports deeper, more restful sleep quality.',
    ]),
    howSteps: enList([
      'Sit upright with the spine straight and shoulders relaxed.',
      'Inhale deeply and steadily through the nose.',
      'Gently close the ears with your thumbs and rest your fingers lightly over your closed eyes.',
      'Hum a steady “Mmmm” sound while exhaling slowly through the nose.',
    ]),
    targetBodyArea: en('Brain, cranial nerves, vagus nerve, sinuses.'),
    bestTimeAndDuration: en('Morning or evening, before meditation or sleep (5–9 rounds).'),
    whoShouldDo: en('People experiencing stress, insomnia, mental tension, and students.'),
    precautions: en(
      'Avoid if you have severe active ear infections; never press hard on eyeballs or ears.'
    ),
  },

  // 2. Anulom Vilom
  {
    id: 'anulom-vilom',
    category: 'pranayama',
    name: en('Anulom Vilom (Alternate Nostril Breathing)'),
    sanskritName: 'अनुलोम विलोम प्राणायाम',
    difficulty: en('Beginner · Balancing'),
    alignmentCue: en(
      'Maintain an upright spine, relaxed shoulders, and gentle alternate finger pressure on the nostrils without tilting the head.'
    ),
    what: en('Rhythmic alternate nostril breathing without breath retention.'),
    whySummary: en(
      'Balances Ida and Pingala nadis, improves lung capacity, and reduces mental stress.'
    ),
    benefits: enList([
      'Balances Ida (cooling) and Pingala (warming) energy nadis.',
      'Gradually improves lung capacity and nasal airflow awareness.',
      'Reduces everyday mental stress and promotes calm focus.',
    ]),
    howSteps: enList([
      'Close the right nostril gently with your right thumb.',
      'Inhale slowly through the left nostril.',
      'Close the left nostril with your ring finger and exhale smoothly through the right.',
      'Inhale through the right nostril.',
      'Close the right nostril and exhale smoothly through the left.',
    ]),
    targetBodyArea: en('Lungs, respiratory tract, autonomic nervous system.'),
    bestTimeAndDuration: en('Morning or evening on an empty stomach (5–10 minutes).'),
    whoShouldDo: en('Beginners, office workers, seniors, and anyone seeking calm focus.'),
    precautions: en('Do not force breathing if nostrils are severely blocked due to a cold.'),
  },

  // 3. Nadi Shodhana (keeps existing realistic illustration)
  {
    id: 'nadi-shodhana',
    category: 'pranayama',
    name: en('Nadi Shodhana (Energy Channel Purification)'),
    sanskritName: 'नाडी शोधन प्राणायाम',
    difficulty: en('Beginner–Intermediate · Purifying'),
    imageKey: 'pranayama-nadi',
    alignmentCue: en(
      'Keep the spine tall, shoulders soft, right hand in Nasagra / Vishnu Mudra at the nostrils, and left hand resting calmly in Gyan Mudra.'
    ),
    what: en(
      'Mindful, slow alternate nostril breathing with controlled ratios to purify subtle energy channels.'
    ),
    whySummary: en(
      'Purifies subtle nadis, brings deep mental clarity, and stabilizes emotional fluctuations.'
    ),
    benefits: enList([
      'Purifies subtle energy channels (nadis) systematically.',
      'Brings deep mental clarity and sharpens meditative awareness.',
      'Stabilizes emotional fluctuations through lengthened exhalations.',
    ]),
    howSteps: enList([
      'Sit comfortably in Sukhasana or Padmasana with an upright spine.',
      'Adopt Nasagra Mudra with the right hand.',
      'Inhale slowly through the left nostril for 4 calm counts.',
      'Exhale smoothly through the right nostril for 6–8 counts, then reverse the cycle.',
    ]),
    targetBodyArea: en('Central nervous system, brain hemispheres, lungs.'),
    bestTimeAndDuration: en('Before yoga or meditation on an empty stomach (8–10 minutes).'),
    whoShouldDo: en('Individuals with anxiety, overthinking, and meditation practitioners.'),
    precautions: en(
      'Avoid breath retention (Kumbhaka) if you have high BP, heart conditions, or acute asthma.'
    ),
  },

  // 4. Kapalabhati
  {
    id: 'kapalabhati',
    category: 'pranayama',
    name: en('Kapalabhati (Frontal Brain Cleansing Breath)'),
    sanskritName: 'कपालभाति प्राणायाम',
    difficulty: en('Intermediate · Energizing'),
    alignmentCue: en(
      'Keep chest lifted and steady while isolating brisk, rhythmic movement strictly in the lower abdomen.'
    ),
    what: en(
      '“Skull shining breath” — active, forceful abdominal exhalations paired with passive inhalations.'
    ),
    whySummary: en(
      'Detoxifies respiratory passages, boosts metabolic energy, aids weight management, and stimulates digestion.'
    ),
    benefits: enList([
      'Cleanses and detoxifies respiratory passages and frontal sinuses.',
      'Boosts metabolic energy and wakes up sluggish circulation.',
      'Aids healthy weight management and stimulates abdominal digestion.',
    ]),
    howSteps: enList([
      'Sit upright with spine straight and shoulders relaxed.',
      'Take a normal, effortless breath in through the nose.',
      'Exhale briskly through the nose by contracting the lower abdomen inward.',
      'Let each inhalation happen automatically and passively as the belly relaxes.',
    ]),
    targetBodyArea: en('Abdomen, diaphragm, lungs, frontal sinuses.'),
    bestTimeAndDuration: en('Early morning on an empty stomach (30–50 strokes × 2–3 rounds).'),
    whoShouldDo: en(
      'Intermediate practitioners and those seeking metabolic and digestive boost.'
    ),
    precautions: en(
      'Strictly avoid during pregnancy, menstruation, high BP, heart disease, hernia, or recent abdominal surgery.'
    ),
  },

  // 5. Bhastrika
  {
    id: 'bhastrika',
    category: 'pranayama',
    name: en('Bhastrika (Bellows Breath)'),
    sanskritName: 'भस्त्रिका प्राणायाम',
    difficulty: en('Intermediate · Invigorating'),
    alignmentCue: en(
      'Sit firmly grounded, expand the ribcage and chest symmetrically on each inhale, and keep facial muscles completely soft.'
    ),
    what: en('“Bellows breath” involving equal, vigorous inhalations and exhalations.'),
    whySummary: en(
      'Rapidly increases oxygen supply, boosts stamina, and removes lethargy and sluggishness.'
    ),
    benefits: enList([
      'Rapidly increases oxygen uptake across the lungs and bloodstream.',
      'Builds respiratory stamina and energetic alertness.',
      'Clears physical lethargy, morning drowsiness, and sluggishness.',
    ]),
    howSteps: enList([
      'Sit straight in a stable seated posture.',
      'Inhale deeply and forcefully through the nose, expanding the chest.',
      'Exhale forcefully through the nose without straining the face or shoulders.',
      'Repeat rhythmically in controlled rounds, pausing to breathe normally between rounds.',
    ]),
    targetBodyArea: en('Chest, lungs, respiratory muscles, nervous system.'),
    bestTimeAndDuration: en('Morning on an empty stomach (15–20 breaths × 2–3 rounds).'),
    whoShouldDo: en(
      'Individuals with low energy, sluggishness, or mild Kapha congestion.'
    ),
    precautions: en(
      'Strictly avoid with high BP, heart disease, vertigo, epilepsy, or pregnancy.'
    ),
  },

  // 6. Sheetali / Sheetkari
  {
    id: 'sheetali-sheetkari',
    category: 'pranayama',
    name: en('Sheetali / Sheetkari (Cooling Breath)'),
    sanskritName: 'शीतली / शीतकारी प्राणायाम',
    difficulty: en('Beginner · Cooling'),
    alignmentCue: en(
      'Sit tall with relaxed neck and shoulders; curl tongue sides softly (or bring teeth lightly together) without jaw tension.'
    ),
    what: en(
      'Cooling breath practiced by inhaling through a rolled tongue (Sheetali) or lightly clenched teeth (Sheetkari).'
    ),
    whySummary: en('Lowers excess body heat, calms anger, and relieves hyperacidity and thirst.'),
    benefits: enList([
      'Lowers excess internal body heat and refreshes tired senses.',
      'Calms anger, frustration, and Pitta-related irritability.',
      'Relieves hyperacidity discomfort and quenches mild thirst.',
    ]),
    howSteps: enList([
      'Roll the edges of the tongue upward like a straw (Sheetali), or press teeth gently together (Sheetkari).',
      'Inhale slowly and steadily through the mouth, feeling the cool air.',
      'Close the mouth gently.',
      'Exhale smoothly and completely through the nose.',
    ]),
    targetBodyArea: en('Mouth, throat, digestive tract, nervous system.'),
    bestTimeAndDuration: en('Warm afternoons or after active practice (6–8 rounds).'),
    whoShouldDo: en('People with excess Pitta heat, acidity, stress, or anger.'),
    precautions: en(
      'Avoid in cold weather, low BP, asthma, bronchitis, or chronic sinus/cold.'
    ),
  },

  // 7. Ujjayi Pranayama
  {
    id: 'ujjayi-pranayama',
    category: 'pranayama',
    name: en('Ujjayi Pranayama (Victorious Ocean Breath)'),
    sanskritName: 'उज्जायी प्राणायाम',
    difficulty: en('Beginner · Grounding'),
    alignmentCue: en(
      'Keep lips softly sealed, neck long, and maintain only a gentle whispered narrowing at the back of the throat.'
    ),
    what: en('“Victorious breath” creating a soft, soothing ocean-wave sound in the throat.'),
    whySummary: en(
      'Induces deep relaxation, improves focus, lengthens breath, and gently stimulates the throat/thyroid region.'
    ),
    benefits: enList([
      'Induces steady parasympathetic relaxation during practice or rest.',
      'Sharpens concentration using the soft internal sound as an anchor.',
      'Naturally lengthens breath cycles and gently stimulates the throat/thyroid region.',
    ]),
    howSteps: enList([
      'Sit comfortably with your mouth gently closed.',
      'Slightly constrict the glottis at the back of the throat.',
      'Inhale slowly through the nose, producing a soft ocean-wave whisper sound.',
      'Exhale smoothly through the nose maintaining the same gentle whisper.',
    ]),
    targetBodyArea: en('Throat, thyroid, lungs, parasympathetic nervous system.'),
    bestTimeAndDuration: en('During asana flows, meditation, or evening relaxation (5–8 minutes).'),
    whoShouldDo: en('Yoga practitioners, meditators, and those seeking calm focus.'),
    precautions: en(
      'Keep throat constriction gentle without harsh scraping; avoid during acute throat infection.'
    ),
  },

  // 8. Surya Bhedana
  {
    id: 'surya-bhedana',
    category: 'pranayama',
    name: en('Surya Bhedana (Right Nostril Solar Breath)'),
    sanskritName: 'सूर्य भेदन प्राणायाम',
    difficulty: en('Beginner–Intermediate · Warming'),
    alignmentCue: en(
      'Sit tall facing comfort, resting the left hand in Gyan Mudra and using light finger pressure with the right hand.'
    ),
    what: en(
      'Inhaling exclusively through the right nostril (Pingala Nadi) and exhaling through the left.'
    ),
    whySummary: en(
      'Activates solar heat and vitality, boosts metabolism, and improves sluggish digestion.'
    ),
    benefits: enList([
      'Activates solar warmth and bright daytime vitality.',
      'Supports metabolic energy and counteracts sluggishness.',
      'Encourages stronger digestive fire (Agni).',
    ]),
    howSteps: enList([
      'Close the left nostril gently with your ring finger.',
      'Inhale slowly and steadily through the right nostril.',
      'Close the right nostril with your thumb.',
      'Exhale smoothly and completely through the left nostril.',
    ]),
    targetBodyArea: en('Pingala Nadi, digestive fire (Agni), nervous system.'),
    bestTimeAndDuration: en('Morning on an empty stomach (8–10 rounds).'),
    whoShouldDo: en('People with cold extremities, low energy, or sluggish digestion.'),
    precautions: en(
      'Avoid in fever, high BP, heart disease, hyperacidity, or extreme summer heat.'
    ),
  },

  // 9. Chandra Bhedana
  {
    id: 'chandra-bhedana',
    category: 'pranayama',
    name: en('Chandra Bhedana (Left Nostril Lunar Breath)'),
    sanskritName: 'चन्द्र भेदन प्राणायाम',
    difficulty: en('Beginner · Cooling'),
    alignmentCue: en(
      'Keep spine relaxed and tall, close the right nostril gently, and breathe quietly without audible force.'
    ),
    what: en(
      'Inhaling exclusively through the left nostril (Ida Nadi) and exhaling through the right.'
    ),
    whySummary: en(
      'Cools excess body heat, lowers blood pressure, and calms mental agitation and anger.'
    ),
    benefits: enList([
      'Cools excess internal heat and refreshes after warm or hectic days.',
      'Supports lower blood pressure through parasympathetic calming.',
      'Soothes mental agitation, anger, and evening restlessness.',
    ]),
    howSteps: enList([
      'Close the right nostril gently with your thumb.',
      'Inhale slowly through the left nostril.',
      'Close the left nostril with your ring finger.',
      'Exhale smoothly through the right nostril.',
    ]),
    targetBodyArea: en('Ida Nadi, parasympathetic nervous system, heart.'),
    bestTimeAndDuration: en('Evening or warm days on an empty stomach (8–10 rounds).'),
    whoShouldDo: en('People with high BP, stress, excess body heat, or insomnia.'),
    precautions: en(
      'Avoid in severe depression, extreme lethargy, cold/sinusitis, or cold-triggered asthma.'
    ),
  },

  // 10. Sama Vritti / Box Breathing
  {
    id: 'sama-vritti',
    category: 'pranayama',
    name: en('Sama Vritti / Box Breathing (Equal Ratio Breathing)'),
    sanskritName: 'समवृत्ति प्राणायाम',
    difficulty: en('Beginner · Stabilizing'),
    alignmentCue: en(
      'Keep shoulders level and abdomen supple; count steadily in silence without tensing the neck during pauses.'
    ),
    what: en(
      'Equal-ratio breathing where inhalation, retention, and exhalation follow matching counts.'
    ),
    whySummary: en(
      'Balances autonomic nervous rhythm, reduces acute stress, and sharpens concentration.'
    ),
    benefits: enList([
      'Balances autonomic nervous system rhythm smoothly.',
      'Reduces acute work or situational stress within minutes.',
      'Sharpens sustained mental focus and emotional steadiness.',
    ]),
    howSteps: enList([
      'Inhale steadily through the nose for 4 counts.',
      'Hold the breath gently inside for 4 counts (beginners may omit holds and use 4-in / 4-out).',
      'Exhale smoothly through the nose for 4 counts.',
      'Pause comfortably empty for 4 counts before beginning the next round.',
    ]),
    targetBodyArea: en('Lungs, diaphragm, prefrontal cortex.'),
    bestTimeAndDuration: en('Anytime during work stress or before focus tasks (5 minutes).'),
    whoShouldDo: en('Beginners, working professionals, and students.'),
    precautions: en('Omit breath holds if you have high BP, anxiety panic, or pregnancy.'),
  },

  // 11. Dirgha Pranayama
  {
    id: 'dirgha-pranayama',
    category: 'pranayama',
    name: en('Dirgha Pranayama (Three-Part Yogic Breath)'),
    sanskritName: 'दीर्घ प्राणायाम',
    difficulty: en('Beginner · Restorative'),
    alignmentCue: en(
      'Keep shoulders relaxed down as the breath flows smoothly like a wave through belly, side ribs, and upper chest.'
    ),
    what: en('Full yogic breath expanding abdomen, ribcage, and upper chest sequentially.'),
    whySummary: en('Maximizes lung vital capacity, relieves anxiety, and improves sleep quality.'),
    benefits: enList([
      'Expands full diaphragmatic, costal, and clavicular lung capacity.',
      'Relieves anxiety and shallow stress-breathing patterns.',
      'Prepares the nervous system for deeper rest and sleep quality.',
    ]),
    howSteps: enList([
      'Inhale slowly into the lower belly, allowing it to expand gently.',
      'Continue inhaling to widen the side ribs.',
      'Complete the inhale by softly filling the upper chest below the collarbones.',
      'Exhale smoothly in reverse order: upper chest → side ribs → belly.',
    ]),
    targetBodyArea: en('Diaphragm, intercostal muscles, entire lung volume.'),
    bestTimeAndDuration: en(
      'Morning, before meditation, or lying in bed before sleep (5–8 minutes).'
    ),
    whoShouldDo: en('Everyone, especially beginners, pregnant women, and seniors.'),
    precautions: en('Keep breath smooth and effortless without straining shoulders upward.'),
  },

  // 12. Murcha Pranayama
  {
    id: 'murcha-pranayama',
    category: 'pranayama',
    name: en('Murcha Pranayama (Swooning / Deep Stillness Breath)'),
    sanskritName: 'मूर्च्छा प्राणायाम',
    difficulty: en('Advanced · Supervised Practice'),
    alignmentCue: en(
      'Practice only seated firmly with upright spine and gentle Jalandhara Bandha under qualified supervision.'
    ),
    what: en(
      'Advanced breath retention technique inducing profound mental stillness and sense withdrawal.'
    ),
    whySummary: en(
      'Induces deep Pratyahara (sense withdrawal), reduces anger, and enhances meditative absorption.'
    ),
    benefits: enList([
      'Induces deep Pratyahara (withdrawal of outward sensory distraction).',
      'Helps dissolve acute anger and intense mental turbulence.',
      'Deepens stillness for advanced meditative absorption.',
    ]),
    howSteps: enList([
      'Sit upright in a stable meditation posture and inhale deeply through the nose.',
      'Apply Jalandhara Bandha (gentle chin lock toward the chest notch).',
      'Retain the breath comfortably while holding soft awareness at the eyebrow center (Shambhavi Drishti).',
      'Release the chin lock first, then exhale very slowly and smoothly through the nose.',
    ]),
    targetBodyArea: en('Brain, vagus nerve, carotid sinus baroreceptors.'),
    bestTimeAndDuration: en(
      'Early morning on an empty stomach (3–5 rounds under teacher guidance).'
    ),
    whoShouldDo: en('Experienced, advanced yoga practitioners only.'),
    precautions: en(
      'Strictly avoid if you have high/low BP, heart disease, vertigo, epilepsy, or pregnancy.'
    ),
  },

  // 13. Breath Phase 1: Puraka
  {
    id: 'puraka',
    category: 'pranayama',
    name: en('Breath Phase 1: Puraka (Controlled Inhalation)'),
    sanskritName: 'पूरक',
    difficulty: en('Beginner · Breath Phase'),
    alignmentCue: en(
      'Lengthen the spine softly upward while keeping shoulders dropped and nostrils relaxed during every inward breath.'
    ),
    what: en('Conscious, slow, uninterrupted inward flow of breath through the nostrils.'),
    whySummary: en('Increases oxygen uptake, expands alveoli, and energizes the body.'),
    benefits: enList([
      'Increases efficient oxygen uptake into the lungs.',
      'Gently expands lung alveoli and intercostal mobility.',
      'Energizes the body evenly without agitation.',
    ]),
    howSteps: enList([
      'Keep the spine comfortably upright and jaw relaxed.',
      'Inhale silently, slowly, and steadily through the nose without gasping.',
      'Maintain an even pace from the start to the gentle finish of the inhalation.',
    ]),
    targetBodyArea: en('Lungs, diaphragm, respiratory tract.'),
    bestTimeAndDuration: en('Foundational first phase in every pranayama sequence.'),
    whoShouldDo: en('Everyone.'),
    precautions: en('Never inhale forcefully to the point of chest tightness.'),
  },

  // 14. Breath Phase 2: Rechaka
  {
    id: 'rechaka',
    category: 'pranayama',
    name: en('Breath Phase 2: Rechaka (Controlled Exhalation)'),
    sanskritName: 'रेचक',
    difficulty: en('Beginner · Breath Phase'),
    alignmentCue: en(
      'Soften the chest, jaw, and abdominal wall so the outgoing breath glides silently without collapsing the posture.'
    ),
    what: en('Smooth, prolonged, controlled release of breath through the nostrils.'),
    whySummary: en(
      'Expels carbon dioxide thoroughly, activates parasympathetic calm, and lowers blood pressure.'
    ),
    benefits: enList([
      'Expels stale carbon dioxide thoroughly from the lungs.',
      'Activates vagal parasympathetic calm and nervous relaxation.',
      'Supports healthy blood pressure reduction when lengthened smoothly.',
    ]),
    howSteps: enList([
      'Relax the chest and abdomen softly after inhalation.',
      'Allow the breath to flow out slowly and evenly through the nose.',
      'Aim for an exhalation that is smoothly equal to or longer than the inhalation.',
    ]),
    targetBodyArea: en('Lungs, abdomen, vagus nerve.'),
    bestTimeAndDuration: en('Foundational exhalation phase in all pranayama practices.'),
    whoShouldDo: en('Everyone.'),
    precautions: en('Do not empty lungs aggressively to the point of gasping on the next inhale.'),
  },

  // 15. Breath Phase 3: Antara Kumbhaka
  {
    id: 'antara-kumbhaka',
    category: 'pranayama',
    name: en('Breath Phase 3: Puraka–Kumbhaka / Antara Kumbhaka (Internal Retention)'),
    sanskritName: 'अन्तः कुम्भक',
    difficulty: en('Intermediate–Advanced · Breath Phase'),
    alignmentCue: en(
      'Stay quiet and soft across the throat, eyes, and shoulders throughout the internal pause; stop well before air hunger arises.'
    ),
    what: en('Holding the breath comfortably inside after complete inhalation.'),
    whySummary: en(
      'Enhances gas exchange efficiency, strengthens respiratory control, and steadies mental focus.'
    ),
    benefits: enList([
      'Enhances oxygen–carbon dioxide exchange efficiency in the alveoli.',
      'Strengthens conscious respiratory control and lung resilience.',
      'Steadies fluctuating thoughts and deepens inward focus.',
    ]),
    howSteps: enList([
      'Complete a calm, full Puraka (inhalation).',
      'Close the glottis or nostrils gently without pressure.',
      'Hold the breath comfortably inside without physical or facial strain.',
      'Release smoothly into a slow, controlled Rechaka (exhalation).',
    ]),
    targetBodyArea: en('Alveoli, diaphragm, heart-lung coordination.'),
    bestTimeAndDuration: en(
      'Early morning during structured pranayama (only after mastering Puraka & Rechaka).'
    ),
    whoShouldDo: en('Intermediate and advanced practitioners.'),
    precautions: en('Strictly avoid with high BP, heart issues, anxiety, or pregnancy.'),
  },

  // 16. Breath Phase 4: Bahya Kumbhaka
  {
    id: 'bahya-kumbhaka',
    category: 'pranayama',
    name: en('Breath Phase 4: Rechaka–Kumbhaka / Bahya Kumbhaka (External Retention)'),
    sanskritName: 'बाह्य कुम्भक',
    difficulty: en('Advanced · Breath Phase'),
    alignmentCue: en(
      'Keep the abdomen softly drawn inward and spine upright during the empty pause, staying calm and unforced.'
    ),
    what: en('Pausing comfortably in stillness after complete exhalation before the next inhale.'),
    whySummary: en(
      'Cultivates deep mental stillness, abdominal tone, and mastery over breath urgency.'
    ),
    benefits: enList([
      'Cultivates profound mental stillness in the pause between breaths.',
      'Encourages gentle core and diaphragmatic awareness and tone.',
      'Builds steady mastery over breath urgency under calm conditions.',
    ]),
    howSteps: enList([
      'Exhale completely and smoothly (Rechaka).',
      'Pause gently with empty lungs without clenching the throat or belly.',
      'Inhale smoothly and silently as soon as the natural urge arises.',
    ]),
    targetBodyArea: en('Diaphragm, abdomen, autonomic nervous system.'),
    bestTimeAndDuration: en('Morning advanced sessions.'),
    whoShouldDo: en('Experienced yogis only.'),
    precautions: en('Strictly avoid with BP, heart disease, asthma, anxiety, or pregnancy.'),
  },

  // =========================================================================
  // CATEGORY 2: HASTA MUDRAS (8 Core Mudras — English-Only)
  // =========================================================================

  // 1. Gyan Mudra (keeps existing realistic illustration)
  {
    id: 'gyan-mudra',
    category: 'mudras',
    name: en('Gyan Mudra (Jnana Mudra)'),
    sanskritName: 'ज्ञान मुद्रा',
    difficulty: en('Beginner · All Ages'),
    imageKey: 'mudra-gyan',
    alignmentCue: en(
      'Touch the tip of each index finger lightly to the thumb tip; keep the other three fingers relaxed and straight with palms resting downward on knees.'
    ),
    what: en('Gesture of wisdom and knowledge.'),
    whySummary: en(
      'Improves focus, memory, and mental clarity; reduces stress and deepens meditation.'
    ),
    benefits: enList([
      'Improves concentration, memory retention, and mental clarity.',
      'Reduces daily stress and calms restless thoughts.',
      'Deepens stillness during meditation and slow pranayama.',
    ]),
    howSteps: enList([
      'Sit comfortably upright with relaxed shoulders.',
      'Gently touch the tip of the index finger to the tip of the thumb.',
      'Keep the other three fingers relaxed and extended.',
      'Rest both hands on the knees with palms facing downward.',
    ]),
    targetBodyArea: en('Brain, pituitary/pineal axis, nervous system.'),
    bestTimeAndDuration: en('Morning or during meditation/pranayama (15–30 minutes).'),
    whoShouldDo: en('Students, meditators, professionals, and everyone.'),
    precautions: en('Safe for everyone; keep finger contact gentle without pressing hard.'),
  },

  // 2. Chin Mudra
  {
    id: 'chin-mudra',
    category: 'mudras',
    name: en('Chin Mudra'),
    sanskritName: 'चिन्मुद्रा',
    difficulty: en('Beginner · All Ages'),
    alignmentCue: en(
      'Form a gentle circle joining index tip and thumb tip while resting backs of hands on thighs with palms open upward.'
    ),
    what: en('Gesture of pure consciousness and receptivity.'),
    whySummary: en('Reduces anxiety, calms restlessness, and awakens meditative awareness.'),
    benefits: enList([
      'Reduces mild anxiety and eases nervous restlessness.',
      'Encourages open, receptive calm during breathing practices.',
      'Awakens steady meditative awareness.',
    ]),
    howSteps: enList([
      'Sit comfortably with an upright spine.',
      'Touch the tip of the index finger lightly to the tip of the thumb (same finger shape as Gyan Mudra).',
      'Keep the middle, ring, and little fingers extended and soft.',
      'Rest both hands on thighs/knees with palms facing upward.',
    ]),
    targetBodyArea: en('Brain, mind, nervous system.'),
    bestTimeAndDuration: en('Anytime during pranayama or relaxation (15–20 minutes).'),
    whoShouldDo: en('Meditators and individuals seeking emotional calm and relaxation.'),
    precautions: en('Safe for all ages.'),
  },

  // 3. Prana Mudra
  {
    id: 'prana-mudra',
    category: 'mudras',
    name: en('Prana Mudra'),
    sanskritName: 'प्राण मुद्रा',
    difficulty: en('Beginner · Vitalizing'),
    alignmentCue: en(
      'Join the tips of the ring and little fingers smoothly to the thumb tip while index and middle fingers remain extended and relaxed.'
    ),
    what: en('Gesture of vital life energy activation.'),
    whySummary: en(
      'Boosts immunity and stamina, removes chronic tiredness, and supports eyesight.'
    ),
    benefits: enList([
      'Boosts natural immunity and steady physical stamina.',
      'Helps relieve chronic tiredness, weakness, and afternoon sluggishness.',
      'Supports eye health and reduces visual fatigue.',
    ]),
    howSteps: enList([
      'Sit upright or comfortably supported with relaxed shoulders.',
      'Touch the tips of the ring finger and little finger to the tip of the thumb.',
      'Keep the index and middle fingers straight and relaxed.',
      'Rest the backs of both hands lightly on the knees or thighs.',
    ]),
    targetBodyArea: en('Eyes, immune system, cellular vitality.'),
    bestTimeAndDuration: en('Morning or afternoon fatigue (15 minutes daily).'),
    whoShouldDo: en('People experiencing weakness, fatigue, low immunity, or eye strain.'),
    precautions: en(
      'Avoid practicing late at night if it makes you feel overly energized before sleep.'
    ),
  },

  // 4. Apana Mudra
  {
    id: 'apana-mudra',
    category: 'mudras',
    name: en('Apana Mudra'),
    sanskritName: 'अपान मुद्रा',
    difficulty: en('Beginner · Purifying'),
    alignmentCue: en(
      'Keep finger contact light at the middle and ring tips with the thumb, letting index and little fingers extend freely.'
    ),
    what: en('Gesture of purification and downward elimination energy.'),
    whySummary: en(
      'Improves digestion, relieves constipation and bloating, and supports natural detoxification.'
    ),
    benefits: enList([
      'Improves digestive movement and relieves sluggishness.',
      'Helps ease constipation, gas, and abdominal bloating.',
      'Supports the body’s natural downward detoxification processes.',
    ]),
    howSteps: enList([
      'Sit comfortably with an upright, relaxed posture.',
      'Touch the tips of the middle finger and ring finger to the tip of the thumb.',
      'Keep the index and little fingers straight and soft.',
      'Rest hands gently on thighs with palms facing upward.',
    ]),
    targetBodyArea: en('Lower abdomen, colon, kidneys, pelvic region.'),
    bestTimeAndDuration: en('Morning or 15 minutes after meals (15 minutes twice daily).'),
    whoShouldDo: en('Individuals with indigestion, constipation, or sluggish elimination.'),
    precautions: en('Avoid during acute diarrhea or dysentery.'),
  },

  // 5. Apana Vayu Mudra (Hridaya Mudra)
  {
    id: 'apana-vayu-mudra',
    category: 'mudras',
    name: en('Apana Vayu Mudra (Hridaya Mudra)'),
    sanskritName: 'अपान वायु / हृदय मुद्रा',
    difficulty: en('Beginner · Heart-Calming'),
    alignmentCue: en(
      'Fold the index finger cleanly to the thumb base while middle and ring fingertips meet the thumb tip without cramping the palm.'
    ),
    what: en('Classical heart-calming gesture combining Vayu and Apana mudras.'),
    whySummary: en(
      'Supports cardiac function, helps regulate high blood pressure, and relieves chest tension, palpitations, and anxiety.'
    ),
    benefits: enList([
      'Supports calm, steady cardiac function and vascular ease.',
      'Helps regulate elevated blood pressure when paired with slow breathing.',
      'Relieves chest tension, stress palpitations, and acute anxiety.',
    ]),
    howSteps: enList([
      'Sit calmly in an upright seated pose with eyes softly closed.',
      'Bend the index finger inward to touch the base of the thumb.',
      'Bring the tips of the middle and ring fingers to gently touch the tip of the thumb.',
      'Keep the little finger straight and rest hands comfortably palms upward.',
    ]),
    targetBodyArea: en('Heart, circulatory system, autonomic nerves.'),
    bestTimeAndDuration: en('Morning, evening, or stressful moments (15 minutes twice daily).'),
    whoShouldDo: en('Individuals with high BP, anxiety, stress, or cardiac wellness goals.'),
    precautions: en(
      'Use gently if prone to very low blood pressure; never substitute for emergency medical care during acute chest pain.'
    ),
  },

  // 6. Surya Mudra
  {
    id: 'surya-mudra',
    category: 'mudras',
    name: en('Surya Mudra'),
    sanskritName: 'सूर्य मुद्रा',
    difficulty: en('Beginner · Warming'),
    alignmentCue: en(
      'Tuck the ring fingertip comfortably against the mound at the base of the thumb and apply only soft thumb pressure across its back.'
    ),
    what: en('Fire-element (Agni) activating gesture.'),
    whySummary: en(
      'Boosts metabolism, supports healthy weight management, improves sluggish digestion, and reduces coldness.'
    ),
    benefits: enList([
      'Activates internal fire (Agni) and supports healthy metabolic rate.',
      'Assists healthy weight management alongside active lifestyle habits.',
      'Improves sluggish digestion and warms cold hands and feet.',
    ]),
    howSteps: enList([
      'Sit upright with relaxed shoulders and steady natural breath.',
      'Bend the ring finger so its tip rests lightly at the base of the thumb.',
      'Gently press the back of the ring finger with the thumb.',
      'Keep the index, middle, and little fingers straight and extended.',
    ]),
    targetBodyArea: en('Digestive fire (Agni), thyroid, metabolic system.'),
    bestTimeAndDuration: en('Morning on an empty stomach (10–15 minutes daily).'),
    whoShouldDo: en(
      'People with weight-loss goals, slow metabolism, or cold body constitution.'
    ),
    precautions: en(
      'Strictly avoid during fever, severe hyperacidity, ulcers, extreme summer heat, or if underweight.'
    ),
  },

  // 7. Varuna Mudra
  {
    id: 'varuna-mudra',
    category: 'mudras',
    name: en('Varuna Mudra'),
    sanskritName: 'वरुण मुद्रा',
    difficulty: en('Beginner · Hydrating'),
    alignmentCue: en(
      'Bring the little fingertip softly to meet the thumb tip without bending it awkwardly or pressing the nail into the thumb pad.'
    ),
    what: en('Water-element (Jala) balancing gesture.'),
    whySummary: en(
      'Improves skin hydration and glow, relieves dryness, muscle cramps, and dehydration discomfort.'
    ),
    benefits: enList([
      'Promotes skin hydration, suppleness, and natural healthy glow.',
      'Relieves excess internal and external dryness.',
      'Helps soothe mild muscle cramps and dehydration discomfort.',
    ]),
    howSteps: enList([
      'Sit or rest comfortably with shoulders relaxed.',
      'Lightly touch the tip of the little finger to the tip of the thumb.',
      'Keep the index, middle, and ring fingers straight and relaxed.',
      'Hold evenly on both hands resting on the thighs or knees.',
    ]),
    targetBodyArea: en('Skin, mucous membranes, fluid balance.'),
    bestTimeAndDuration: en('Anytime during the day (15 minutes daily).'),
    whoShouldDo: en('People with dry skin, cracked lips/heels, or excess body dryness.'),
    precautions: en(
      'Avoid if you have severe water retention, edema, or excess phlegm/cold.'
    ),
  },

  // 8. Shunya Mudra
  {
    id: 'shunya-mudra',
    category: 'mudras',
    name: en('Shunya Mudra'),
    sanskritName: 'शून्य मुद्रा',
    difficulty: en('Beginner · Balancing'),
    alignmentCue: en(
      'Fold the middle finger comfortably to the thumb base and hold it lightly with the thumb without squeezing the knuckles.'
    ),
    what: en('Space-element (Akasha) balancing gesture.'),
    whySummary: en(
      'Relieves earache, tinnitus, vertigo/motion dizziness, and Vata-related stiffness.'
    ),
    benefits: enList([
      'Helps soothe mild earache, fullness, and tinnitus discomfort.',
      'Supports steadiness during vertigo or travel motion dizziness.',
      'Eases mild Vata-related stiffness and heaviness.',
    ]),
    howSteps: enList([
      'Sit still and comfortably with upright posture.',
      'Bend the middle finger inward to touch the base of the thumb.',
      'Press the back of the middle finger lightly with the thumb.',
      'Keep the index, ring, and little fingers straight and relaxed.',
    ]),
    targetBodyArea: en('Ears, vestibular balance system, space element.'),
    bestTimeAndDuration: en('During ear discomfort or travel dizziness (10–15 minutes).'),
    whoShouldDo: en(
      'Individuals experiencing mild ear fullness, vertigo, or travel sickness.'
    ),
    precautions: en(
      'Practice only until symptoms subside—do not practice for prolonged months without need; avoid while eating or walking.'
    ),
  },

  // =========================================================================
  // CATEGORY 3: ASANAS (Standing, Sitting, Supine, Prone Flagship Guides)
  // =========================================================================

  // Standing Asana
  {
    id: 'tadasana',
    category: 'asanas',
    postureType: 'standing',
    name: {
      en: 'Tadasana (Mountain Pose)',
      te: 'తాడాసనం (పర్వత ఆసనం)',
      hi: 'ताड़ासन (पर्वत आसन)',
    },
    sanskritName: 'ताडासन',
    difficulty: { en: 'Beginner · Foundational', te: 'ప్రారంభ స్థాయి · ప్రాథమికం', hi: 'शुरुआती स्तर · आधारभूत' },
    imageKey: 'standing-tadasana',
    alignmentCue: {
      en: 'Root evenly through all four corners of each foot, lift the kneecaps softly, keep the pelvis neutral, draw shoulders back and down, and lengthen the crown upward.',
      te: 'పాదాల నాలుగు మూలలా సమంగా బరువు ఉంచి, కటిని స్థిరంగా ఉంచి, భుజాలను వెనక్కి-కిందికి వదులు చేసి తల శిఖరాన్ని పైకి సాగదీయండి.',
      hi: 'दोनों पैरों पर समान भार रखें, श्रोणि को तटस्थ रखें, कंधे पीछे व नीचे शिथिल करें और सिर का शीर्ष ऊपर की ओर लंबा करें।',
    },
    what: {
      en: 'Tadasana is the blueprint for all standing yoga postures — an active, grounded vertical alignment that awakens proprioception, spinal length, and quiet poise.',
      te: 'తాడాసనం నిలబడి చేసే అన్ని యోగాసనాలకు మూల భంగిమ. ఇది శరీర అవగాహన, వెన్నెముక పొడవు మరియు నిశ్చల సమతుల్యతను మేల్కొలుపుతుంది.',
      hi: 'ताड़ासन सभी खड़े योगासनों का आधारभूत स्वरूप है — जो शारीरिक संतुलन, रीढ़ की लंबाई और स्थिर जागरूकता को जाग्रत करता है।',
    },
    whySummary: {
      en: 'Corrects slouching, strengthens arches and postural stabilizers, enhances balance, and creates effortless vertical space for deeper breathing.',
      te: 'వంగిన భంగిమను సరిచేసి, పాదాల ఆర్చ్‌లు మరియు భంగిమ కండరాలను బలపరిచి, సమతుల్యతను మరియు లోతైన శ్వాస సామర్థ్యాన్ని పెంచుతుంది.',
      hi: 'झुकी हुई मुद्रा सुधारता है, पैरों और मुख्य मुद्रा मांसपेशियों को मज़बूत करता है, संतुलन बढ़ाता है और गहरी श्वास हेतु स्थान बनाता है।',
    },
    benefits: {
      en: [
        'Builds awareness of healthy upright posture for desk workers and students.',
        'Engages thighs, core, and upper back subtly without joint strain.',
        'Improves balance, grounding, and steadiness of gaze (Drishti).',
        'Serves as a calm centering reset between dynamic standing flows.',
      ],
      te: [
        'డెస్క్ ఉద్యోగులు మరియు విద్యార్థులకు ఆరోగ్యకరమైన నిటారు భంగిమపై అవగాహన పెంచుతుంది.',
        'కీళ్లపై ఒత్తిడి లేకుండా తొడలు, కోర్ మరియు పై వీపు కండరాలను చురుకుగా ఉంచుతుంది.',
        'సమతుల్యత, స్థిరత్వం మరియు దృష్టి ఏకాగ్రతను (దృష్టి) మెరుగుపరుస్తుంది.',
        'గతిశీల ఆసనాల మధ్య ప్రశాంతమైన విరామ భంగిమగా ఉపయోగపడుతుంది.',
      ],
      hi: [
        'डेस्क कार्य करने वालों और विद्यार्थियों में सही सीधी मुद्रा की समझ बढ़ाता है।',
        'जोड़ों पर बिना तनाव डाले जांघों, कोर और ऊपरी पीठ को सक्रिय करता है।',
        'संतुलन, स्थिरता और दृष्टि एकाग्रता को बेहतर बनाता है।',
        'गतिशील खड़े आसनों के बीच शांत विश्राम व संतुलन मुद्रा के रूप में कार्य करता है।',
      ],
    },
    howSteps: {
      en: [
        'Stand tall on a yoga mat with big toes touching and heels slightly apart (or feet hip-width apart for extra stability).',
        'Lift and spread all ten toes, then lower them softly to distribute weight evenly across heels and balls of the feet.',
        'Gently firm the thighs, lengthen the tailbone slightly toward the floor, and draw the lower belly softly inward.',
        'Broaden the collarbones, relax shoulders down away from the ears, and let arms hang naturally beside the thighs.',
        'Keep chin parallel to the floor, gaze softly forward, and hold for 5–10 steady, deep nasal breaths.',
      ],
      te: [
        'యోగ మ్యాట్‌పై కాలి బొటనవేళ్లు తాకేలా, మడమలు కొద్దిగా దూరంగా (లేదా స్థిరత్వం కోసం నడుము వెడల్పున) నిటారుగా నిలబడండి.',
        'పది కాలి వేళ్లను పైకి ఎత్తి విస్తరించి, తర్వాత మడమలు మరియు పాదాల ముందు భాగంపై సమంగా బరువు పడేలా నేలపై ఉంచండి.',
        'తొడలను సున్నితంగా దృఢంగా ఉంచి, వెన్నెముక చివరి భాగాన్ని కొద్దిగా కిందికి మరియు దిగువ పొట్టను మెల్లగా లోపలికి లాగండి.',
        'భుజాలను చెవుల నుండి దూరంగా కిందికి వదులు చేసి, చేతులను తొడల పక్కన సహజంగా ఉంచండి.',
        'గడ్డాన్ని నేలకు సమాంతరంగా ఉంచి, ముందుకు ప్రశాంతంగా చూస్తూ 5–10 లోతైన నాసికా శ్వాసలు నిలపండి.',
      ],
      hi: [
        'योग मैट पर पैरों के अंगूठे मिलाकर व एड़ियाँ हल्की अलग कर (या स्थिरता हेतु कूल्हे जितनी दूरी पर) सीधे खड़े हों।',
        'दसों उंगलियों को हल्का उठाकर फैलाएँ और फिर समान भार देते हुए मैट पर सहज टिकाएँ।',
        'जांघों को हल्का सक्रिय करें, टेलबोन नीचे की ओर लंबी रखें और निचले पेट को सहज अंदर सँभालें।',
        'कंधों को कानों से दूर नीचे व पीछे शिथिल रखें तथा भुजाओं को जांघों के बगल में प्राकृतिक लटकने दें।',
        'ठोड़ी को ज़मीन के समानांतर रखकर सामने स्थिर दृष्टि से 5–10 गहरी नासिक श्वास तक रुकें।',
      ],
    },
    targetBodyArea: {
      en: 'Feet, ankles, thighs, core stabilizers, spine, shoulders.',
      te: 'పాదాలు, చీలమండలు, తొడలు, కోర్ కండరాలు, వెన్నెముక, భుజాలు.',
      hi: 'पैर, टखने, जांघें, कोर मांसपेशियाँ, रीढ़, कंधे।',
    },
    bestTimeAndDuration: {
      en: 'Anytime during morning warm-up, between standing postures, or as a 2-minute midday posture reset. Hold 30–60 seconds (5–10 slow breaths).',
      te: 'ఉదయపు వార్మ్-అప్‌లో, ఆసనాల మధ్య లేదా మధ్యాహ్నం 2 నిమిషాల భంగిమ విరామంగా ఎప్పుడైనా. 30–60 సెకన్లు (5–10 నెమ్మదైన శ్వాసలు) నిలపండి.',
      hi: 'सुबह के वार्म-अप, आसनों के बीच या दोपहर में 2 मिनट की मुद्रा-सुधार विराम के रूप में कभी भी। 30–60 सेकंड (5–10 धीमी श्वास) रुकें।',
    },
    whoShouldDo: {
      en: 'Safe for nearly everyone, including beginners, students, desk workers, and seniors.',
      te: 'ప్రారంభకులు, విద్యార్థులు, డెస్క్ ఉద్యోగులు మరియు వృద్ధులతో సహా దాదాపు అందరికీ అనుకూలం.',
      hi: 'शुरुआती लोगों, विद्यार्थियों, डेस्क कर्मियों और वरिष्ठों सहित लगभग सभी के लिए उपयुक्त।',
    },
    precautions: {
      en: 'Widen feet to hip-width or stand near a wall if you experience dizziness, vertigo, or low blood pressure; avoid locking knees backward.',
      te: 'తలతిరగడం, వర్టిగో లేదా తక్కువ రక్తపోటు ఉంటే పాదాలను వెడల్పుగా ఉంచి లేదా గోడ దగ్గర నిలబడండి; మోకాళ్లను వెనక్కి లాక్ చేయకండి.',
      hi: 'चक्कर, वर्टिगो या निम्न रक्तचाप होने पर पैर चौड़े रखें या दीवार के पास खड़े हों; घुटनों को पीछे की ओर लॉक न करें।',
    },
  },

  // Sitting Asana
  {
    id: 'padmasana',
    category: 'asanas',
    postureType: 'sitting',
    name: {
      en: 'Ardha Padmasana / Padmasana (Half-Lotus / Lotus Pose)',
      te: 'అర్ధ పద్మాసనం / పద్మాసనం',
      hi: 'अर्ध पद्मासन / पद्मासन',
    },
    sanskritName: 'पद्मासन',
    difficulty: { en: 'Beginner–Intermediate', te: 'ప్రారంభ–మధ్యస్థ స్థాయి', hi: 'शुरुआती–मध्यम स्तर' },
    imageKey: 'sitting-padmasana',
    alignmentCue: {
      en: 'Elevate sitting bones on a folded blanket so hips sit slightly higher than knees; lengthen evenly through both sides of the waist with relaxed shoulders.',
      te: 'తుంటి మోకాళ్ల కంటే కొద్దిగా ఎత్తుగా ఉండేలా మడతపెట్టిన దుప్పటిపై కూర్చుని, భుజాలను వదులు చేస్తూ వెన్నెముకను నిటారుగా ఉంచండి.',
      hi: 'कूल्हों को घुटनों से हल्का ऊँचा रखने हेतु मुड़े कंबल पर बैठें; दोनों पार्श्वों को समान लंबा करते हुए कंधे शिथिल रखें।',
    },
    what: {
      en: 'Padmasana (and its accessible counterpart Ardha Padmasana) is the classical seated meditation posture anchoring the pelvis firmly to support effortless upright stillness during pranayama and dhyana.',
      te: 'పద్మాసనం (మరియు సులభరూపమైన అర్ధ పద్మాసనం) ప్రాణాయామం మరియు ధ్యాన సమయంలో కటిని స్థిరపరచి నిశ్చల నిటారు స్థితిని ఇచ్చే సంప్రదాయ ధ్యాన ఆసనం.',
      hi: 'पद्मासन (तथा इसका सहज रूप अर्ध पद्मासन) प्राणायाम और ध्यान के दौरान श्रोणि को स्थिर कर सहज निश्चलता देने वाला शास्त्रीय ध्यान आसन है।',
    },
    whySummary: {
      en: 'Creates a wide, stable triangle base that minimizes lower-back fatigue, gently opens external hip rotation, and anchors inward concentration.',
      te: 'నడుము అలసటను తగ్గించే స్థిరమైన ఆధారాన్ని ఏర్పరచి, తుంటి కీళ్లను సున్నితంగా తెరిచి అంతర్గత ఏకాగ్రతను స్థిరపరుస్తుంది.',
      hi: 'कमर की थकान कम करने वाला स्थिर आधार बनाता है, कूल्हों का बाह्य घुमाव सौम्य रूप से खोलता है और आंतरिक एकाग्रता गहरा करता है।',
    },
    benefits: {
      en: [
        'Stabilizes the spine effortlessly for extended pranayama and meditation.',
        'Encourages external hip mobility and gentle ankle/foot awareness.',
        'Redirects circulation gently toward the abdominal and pelvic regions.',
        'Fosters emotional calm, steadiness, and grounded stillness.',
      ],
      te: [
        'దీర్ఘ ప్రాణాయామం మరియు ధ్యానం కోసం వెన్నెముకను సులభంగా స్థిరపరుస్తుంది.',
        'తుంటి కీళ్ల చలనాన్ని మరియు చీలమండల సౌమ్య సాగుబాటును పెంపొందిస్తుంది.',
        'ఉదర మరియు కటి భాగాలకు రక్త ప్రసరణను సమతుల్యం చేస్తుంది.',
        'భావోద్వేగ ప్రశాంతత, స్థిరత్వం మరియు నిశ్చలతను కలిగిస్తుంది.',
      ],
      hi: [
        'लंबे प्राणायाम और ध्यान हेतु रीढ़ को सहज रूप से स्थिर रखता है।',
        'कूल्हों की गतिशीलता और टखनों की सौम्य लचक को बढ़ावा देता है।',
        'उदर व श्रोणि क्षेत्र में रक्त संचार को संतुलित करता है।',
        'भावनात्मक शांति, स्थिरता और गहरी निश्चलता जगाता है।',
      ],
    },
    howSteps: {
      en: [
        'Sit on a folded cotton blanket or firm cushion with both legs extended forward in Dandasana.',
        'Bend the right knee and draw the right heel close to the pelvis, placing the outer edge of the foot softly onto the left upper thigh crease (or tuck beneath the left shin for Sukhasana).',
        'For Ardha Padmasana, tuck the left foot comfortably beneath the right thigh. For full Padmasana (only if knees stay pain-free), lift the left foot onto the right thigh.',
        'Ground both sitting bones evenly, stack ears over shoulders and shoulders over hips, and rest hands softly on knees in Gyan Mudra.',
        'Breathe smoothly through the nose and alternate which leg is on top in the next session.',
      ],
      te: [
        'మడతపెట్టిన దుప్పటి లేదా కుషన్‌పై దండాసనంలో కాళ్లను ముందుకు చాచి కూర్చోండి.',
        'కుడి మోకాలిని వంచి మడమను కటి దగ్గరకు తెచ్చి, పాదం అంచును ఎడమ తొడపై సున్నితంగా ఉంచండి.',
        'అర్ధ పద్మాసనంలో ఎడమ పాదాన్ని కుడి తొడ కింద ఉంచండి. మోకాళ్లలో నొప్పి లేకుంటేనే పూర్తి పద్మాసనంలో ఎడమ పాదాన్ని కుడి తొడపై ఉంచండి.',
        'రెండు పిరుదుల ఎముకలను సమంగా నేలపై ఆనించి, భుజాలను వదులు చేసి చేతులను జ్ఞాన ముద్రలో మోకాళ్లపై ఉంచండి.',
        'ముక్కు ద్వారా మృదువుగా శ్వాసిస్తూ తదుపరి సాధనలో పైన ఉంచే కాలును మార్చండి.',
      ],
      hi: [
        'मुड़े हुए कंबल या कुशन पर दंडासन में दोनों पैर आगे फैलाकर बैठें।',
        'दायाँ घुटना मोड़कर एड़ी को श्रोणि के पास लाएँ और दायाँ पैर बाईं जांघ के ऊपरी हिस्से पर हल्के से रखें।',
        'अर्ध पद्मासन में बायाँ पैर दाईं जांघ के नीचे रखें। घुटनों में कोई दर्द न हो तभी पूर्ण पद्मासन में बायाँ पैर दाईं जांघ पर रखें।',
        'दोनों सीटिंग बोन्स को समान टिकाएँ, रीढ़ सीधी रखें और हाथ ज्ञान मुद्रा में घुटनों पर विश्राम दें।',
        'नाक से शांत श्वास लें और अगले अभ्यास में ऊपर वाले पैर को बदलें।',
      ],
    },
    targetBodyArea: {
      en: 'Hips, pelvis, knees, ankles, upright spine.',
      te: 'తుంటి, కటి భాగం, మోకాళ్లు, చీలమండలు, నిటారు వెన్నెముక.',
      hi: 'कूल्हे, श्रोणि, घुटने, टखने, सीधी रीढ़।',
    },
    bestTimeAndDuration: {
      en: 'Early morning or quiet evening before/during pranayama and meditation. Hold 2–15 minutes comfortably (start with Sukhasana if hips feel tight).',
      te: 'ఉదయం లేదా సాయంత్రం ప్రాణాయామం మరియు ధ్యానానికి ముందు/సమయంలో. 2–15 నిమిషాలు హాయిగా నిలపండి (తుంటి బిగుతుగా ఉంటే సుఖాసనంతో ప్రారంభించండి).',
      hi: 'प्रातः या शांत संध्या में प्राणायाम व ध्यान के समय। आराम से 2–15 मिनट रुकें (कूल्हे जकड़े हों तो सुखासन से शुरुआत करें)।',
    },
    whoShouldDo: {
      en: 'Healthy hip and knee mobility practitioners, meditators, and pranayama learners.',
      te: 'ఆరోగ్యకరమైన తుంటి మరియు మోకాళ్లు ఉన్నవారు, ధ్యాన మరియు ప్రాణాయామ సాధకులు.',
      hi: 'स्वस्थ कूल्हों व घुटनों वाले साधक, ध्यानी और प्राणायाम अभ्यासी।',
    },
    precautions: {
      en: 'Never force a knee toward the floor — stop immediately if you feel knee twisting or sharp pain; choose Sukhasana or chair sitting with knee injuries, severe sciatica, or advanced arthritis.',
      te: 'మోకాలిని బలవంతంగా నేలపైకి నెట్టకండి — నొప్పి అనిపిస్తే వెంటనే ఆపండి; మోకాలి గాయాలు, తీవ్ర సయాటికా లేదా ఆర్థరైటిస్ ఉంటే సుఖాసనం లేదా కుర్చీని ఉపయోగించండి.',
      hi: 'घुटने को ज़मीन की ओर ज़बरदस्ती न दबाएँ — खिंचाव या दर्द होने पर तुरंत रुकें; घुटने की चोट, गंभीर साइटिका या आर्थराइटिस में सुखासन या कुर्सी चुनें।',
    },
  },

  // Supine Asana
  {
    id: 'setu-bandhasana',
    category: 'asanas',
    postureType: 'supine',
    name: {
      en: 'Setu Bandhasana (Bridge Pose)',
      te: 'సేతు బంధాసనం (వంతెన ఆసనం)',
      hi: 'सेतु बंधासन (ब्रिज पोज़)',
    },
    sanskritName: 'सेतु बंधासन',
    difficulty: { en: 'Beginner · Gentle Backbend', te: 'ప్రారంభ స్థాయి · సౌమ్య వెనుక వంపు', hi: 'शुरुआती स्तर · सौम्य बैकबेंड' },
    imageKey: 'supine-setu-bandha',
    alignmentCue: {
      en: 'Keep knees aligned directly over ankles (hip-width apart), press evenly through heels, keep thighs parallel, and maintain natural space between chin and chest without turning the head.',
      te: 'మోకాళ్లను చీలమండలపై సరిగ్గా ఉంచి (తుంటి వెడల్పున), మడమలను నేలపై సమంగా నొక్కుతూ తల తిప్పకుండా మెడకు సహజ దూరం ఉంచండి.',
      hi: 'घुटनों को ठीक टखनों के ऊपर (कूल्हे जितनी दूरी पर) रखें, एड़ियों से समान दबाव दें और बिना सिर घुमाए गर्दन में स्वाभाविक स्थान बनाए रखें।',
    },
    what: {
      en: 'Setu Bandhasana is an accessible supine backbend that strengthens the glutes, hamstrings, and spinal extensors while opening the chest, shoulders, and hip flexors.',
      te: 'సేతు బంధాసనం వెల్లకిలా పడుకుని చేసే సులభమైన వెనుక వంపు ఆసనం. ఇది పిరుదులు, తొడల వెనుక భాగం మరియు వెన్నెముకను బలపరుస్తూ ఛాతీ మరియు భుజాలను తెరుస్తుంది.',
      hi: 'सेतु बंधासन पीठ के बल किया जाने वाला एक सहज बैकबेंड है जो ग्लूट्स, हैमस्ट्रिंग और रीढ़ को मजबूत करते हुए छाती, कंधों व हिप-फ्लेक्सर्स को खोलता है।',
    },
    whySummary: {
      en: 'Counteracts prolonged sitting posture, strengthens lower-back support muscles, stimulates gentle thyroid circulation, and eases mild stress and fatigue.',
      te: 'ఎక్కువసేపు కూర్చునే భంగిమ ప్రభావాన్ని తగ్గించి, నడుము మద్దతు కండరాలను బలపరిచి, ఒత్తిడి మరియు అలసటను తగ్గిస్తుంది.',
      hi: 'लंबे समय तक बैठने के प्रभाव को संतुलित करता है, कमर के सहायक अंगों को मजबूत बनाता है तथा हल्के तनाव व थकान से राहत देता है।',
    },
    benefits: {
      en: [
        'Strengthens glutes, hamstrings, and spinal stabilizers to support lower-back health.',
        'Opens tight hip flexors, chest wall, and rounded front shoulders.',
        'Gently encourages calmer breathing and reduces mild evening anxiety.',
        'Easily modified into a restorative pose by placing a yoga block beneath the sacrum.',
      ],
      te: [
        'నడుము ఆరోగ్యం కోసం పిరుదులు, తొడల వెనుక భాగం మరియు వెన్నెముక కండరాలను బలపరుస్తుంది.',
        'బిగుసుకున్న తుంటి ముందు భాగం, ఛాతీ మరియు వంగిన భుజాలను తెరుస్తుంది.',
        'శ్వాసను ప్రశాంతపరిచి సాయంత్రం వేళ కలిగే తేలికపాటి ఆందోళనను తగ్గిస్తుంది.',
        'నడుము కింద యోగ బ్లాక్ ఉంచి విశ్రాంతి భంగిమగా కూడా సులభంగా మార్చుకోవచ్చు.',
      ],
      hi: [
        'कमर स्वास्थ्य के लिए ग्लूट्स, हैमस्ट्रिंग और रीढ़ की सहायक मांसपेशियों को मजबूत करता है।',
        'जकड़े हिप-फ्लेक्सर्स, छाती और झुके हुए कंधों को खोलता है।',
        'श्वास को शांत कर शाम की हल्की बेचैनी घटाता है।',
        'सैक्रम के नीचे योग ब्लॉक रखकर इसे आरामदायक रेस्टोरेटिव आसन भी बनाया जा सकता है।',
      ],
    },
    howSteps: {
      en: [
        'Lie flat on your back (supine) on a yoga mat with knees bent and feet placed flat, hip-width apart near your sitting bones.',
        'Extend both arms along the sides of your torso with palms facing downward and shoulders grounded softly.',
        'Inhale deeply; pressing evenly through both heels and inner feet, smoothly lift your tailbone, hips, and lower/mid spine upward.',
        'Keep thighs parallel (imagine lightly holding a soft cushion between them) and avoid flaring knees outward.',
        'Hold gently for 5–8 slow breaths, keeping your gaze strictly upward; exhale slowly to roll the spine down vertebra by vertebra.',
      ],
      te: [
        'యోగ మ్యాట్‌పై వెల్లకిలా పడుకుని మోకాళ్లను వంచి, పాదాలను పిరుదుల దగ్గర తుంటి వెడల్పున నేలపై స్థిరంగా ఉంచండి.',
        'రెండు చేతులను శరీరానికి పక్కన అరచేతులు కిందికి ఉండేలా ఉంచి భుజాలను నేలపై విశ్రాంతినివ్వండి.',
        'లోతుగా శ్వాస తీసుకుంటూ, మడమలను నేలపై సమంగా నొక్కి కటిని మరియు వెన్నెముకను మెల్లగా పైకి ఎత్తండి.',
        'తొడలను సమాంతరంగా ఉంచండి; మోకాళ్లు బయటకు వెళ్లకుండా చూసుకోండి.',
        'తల తిప్పకుండా పైకి చూస్తూ 5–8 నెమ్మదైన శ్వాసలు నిలపండి; నిచ్ఛ్వాసతో వెన్నెముకను ఒక్కో పూసలా మెల్లగా కిందికి దించండి.',
      ],
      hi: [
        'योग मैट पर पीठ के बल लेटें, घुटने मोड़ें और पैर नितंबों के पास कूल्हे जितनी दूरी पर सीधे टिकाएँ।',
        'दोनों भुजाओं को शरीर के बगल में हथेलियाँ नीचे करके रखें और कंधे ज़मीन पर टिकाएँ।',
        'गहरी श्वास लेते हुए एड़ियों से समान दबाव डालकर कूल्हों और पीठ को धीरे-धीरे ऊपर उठाएँ।',
        'जांघों को समानांतर रखें और घुटनों को बाहर की ओर न फैलने दें।',
        'सिर घुमाए बिना ऊपर देखते हुए 5–8 धीमी श्वास रुकें; फिर रेचन के साथ रीढ़ को धीरे-धीरे नीचे उतारें।',
      ],
    },
    targetBodyArea: {
      en: 'Glutes, hamstrings, lower back, chest wall, hip flexors, thyroid region.',
      te: 'పిరుదులు, తొడల వెనుక భాగం, నడుము, ఛాతీ, తుంటి ముందు భాగం, థైరాయిడ్ ప్రాంతం.',
      hi: 'ग्लूट्स, हैमस्ट्रिंग, कमर, छाती, हिप-फ्लेक्सर्स, थायरॉइड क्षेत्र।',
    },
    bestTimeAndDuration: {
      en: 'Morning or evening on an empty stomach, ideally toward the end of your asana flow before Shavasana. Hold 20–40 seconds, 2–3 gentle rounds.',
      te: 'ఉదయం లేదా సాయంత్రం ఖాళీ కడుపుతో, శవాసనానికి ముందు. ఒక్కో రౌండ్ 20–40 సెకన్లు చొప్పున 2–3 సౌమ్య రౌండ్లు చేయండి.',
      hi: 'सुबह या शाम खाली पेट, शवासन से पहले के भाग में। प्रत्येक चक्र 20–40 सेकंड के 2–3 सौम्य चक्र करें।',
    },
    whoShouldDo: {
      en: 'Helpful for desk workers, gentle postnatal recovery (with clearance), and mild fatigue.',
      te: 'డెస్క్ ఉద్యోగులు, ప్రసవానంతర సౌమ్య పునరుద్ధరణ (వైద్య అనుమతితో) మరియు తేలికపాటి అలసట ఉన్నవారికి ఉపయోగకరం.',
      hi: 'डेस्क कर्मियों, प्रसवोत्तर सौम्य पुनर्वास (सलाह सहित) और हल्की थकान वालों के लिए लाभकारी।',
    },
    precautions: {
      en: 'Never turn your head sideways while hips are lifted. Avoid high lifts with acute neck injury, severe lumbar disc herniation, or supine positioning after the first trimester of pregnancy.',
      te: 'కటి పైకి ఎత్తినప్పుడు తలను ఎప్పుడూ పక్కకు తిప్పకండి. తీవ్ర మెడ గాయం, తీవ్ర డిస్క్ సమస్య లేదా గర్భధారణ మొదటి త్రైమాసికం తర్వాత వెల్లకిలా ఎత్తే భంగిమలను నివారించండి.',
      hi: 'कूल्हे उठे होने पर सिर कभी दाएँ-बाएँ न घुमाएँ। गंभीर गर्दन की चोट, तीव्र स्लिप डिस्क या पहली तिमाही के बाद गर्भावस्था में ऊँचे उठाव से बचें।',
    },
  },

  // Prone Asana
  {
    id: 'bhujangasana',
    category: 'asanas',
    postureType: 'prone',
    name: {
      en: 'Bhujangasana (Cobra Pose)',
      te: 'భుజంగాసనం (నాగ ఆసనం)',
      hi: 'भुजंगासन (कोबरा पोज़)',
    },
    sanskritName: 'भुजंगासन',
    difficulty: { en: 'Beginner · Foundational Backbend', te: 'ప్రారంభ స్థాయి · ప్రాథమిక వెనుక వంపు', hi: 'शुरुआती स्तर · आधारभूत बैकबेंड' },
    imageKey: 'prone-bhujangasana',
    alignmentCue: {
      en: 'Ground tops of feet and pubic bone gently into the mat, keep elbows tucked near ribs with a soft bend, draw shoulders down away from ears, and lengthen the back of the neck.',
      te: 'పాదాల పైభాగాన్ని మరియు కటి ముందు భాగాన్ని మ్యాట్‌పై ఆనించి, మోచేతులను పక్కటెముకలకు దగ్గరగా ఉంచి, భుజాలను చెవుల నుండి దూరంగా కిందికి ఉంచండి.',
      hi: 'पैरों के ऊपरी हिस्से और पेल्विस को मैट पर टिकाएँ, कोहनियाँ पसलियों के पास हल्की मुड़ी रखें, कंधे कानों से दूर नीचे रखें और गर्दन लंबी बनाए रखें।',
    },
    what: {
      en: 'Bhujangasana is a classical prone heart-opening backbend that builds spinal extension strength, opens the anterior chest wall, and gently invigorates abdominal organs.',
      te: 'భుజంగాసనం బోర్లా పడుకుని చేసే సంప్రదాయ ఛాతీ తెరిచే వెనుక వంపు ఆసనం. ఇది వెన్నెముక బలాన్ని పెంచి ఉదర అవయవాలను చైతన్యపరుస్తుంది.',
      hi: 'भुजंगासन पेट के बल किया जाने वाला शास्त्रीय हृदय-विस्तारक बैकबेंड है जो रीढ़ की शक्ति बढ़ाता है और उदर अंगों को ऊर्जावान बनाता है।',
    },
    whySummary: {
      en: 'Strengthens deep back muscles, counteracts forward-hunching desk posture, expands lung capacity, and boosts gentle daytime vitality.',
      te: 'లోతైన వీపు కండరాలను బలపరిచి, ముందుకు వంగే భంగిమను సరిచేసి, ఊపిరితిత్తుల సామర్థ్యాన్ని మరియు దైనందిన ఉత్సాహాన్ని పెంచుతుంది.',
      hi: 'पीठ की गहरी मांसपेशियों को मजबूत करता है, झुकी हुई मुद्रा को सुधारता है, फेफड़ों की क्षमता और दैनिक स्फूर्ति बढ़ाता है।',
    },
    benefits: {
      en: [
        'Tones the erector spinae muscles along the full length of the spine.',
        'Opens the chest and shoulders to encourage fuller thoracic breathing.',
        'Gently stretches abdominal muscles and massages digestive organs.',
        'Helps relieve mild upper-back stiffness and midday sluggishness.',
      ],
      te: [
        'వెన్నెముక పొడవునా ఉండే మద్దతు కండరాలను బలపరుస్తుంది.',
        'పూర్తి స్థాయి శ్వాస కోసం ఛాతీ మరియు భుజాలను విస్తరిస్తుంది.',
        'ఉదర కండరాలను సున్నితంగా సాగదీసి జీర్ణ అవయవాలకు మసాజ్ ఇస్తుంది.',
        'పై వీపు బిగుతు మరియు మధ్యాహ్నపు అలసటను తగ్గించడంలో సహాయపడుతుంది.',
      ],
      hi: [
        'रीढ़ की संपूर्ण लंबाई की सहायक मांसपेशियों को मजबूत करता है।',
        'गहरी श्वास के लिए छाती और कंधों को खोलता है।',
        'पेट की मांसपेशियों को हल्का खींचता है और पाचन अंगों को सक्रिय करता है।',
        'ऊपरी पीठ की हल्की जकड़न और सुस्ती दूर करने में सहायक है।',
      ],
    },
    howSteps: {
      en: [
        'Lie flat on your belly (prone) with legs extended straight back, hip-width apart, and tops of the feet pressing softly down.',
        'Place palms flat on the mat beneath your shoulders with fingers pointing forward and elbows tucked gently against your ribs.',
        'Press the pubic bone lightly into the floor to protect the lower back and softly engage your thighs and glutes.',
        'Inhale smoothly and peel your forehead, chin, and upper chest forward and up using back strength rather than pushing hard into your hands.',
        'Keep elbows slightly bent, draw shoulders back away from ears, gaze gently forward, and hold for 3–5 slow breaths before lowering smoothly on an exhale.',
      ],
      te: [
        'బోర్లా పడుకుని కాళ్లను వెనక్కి నిటారుగా చాచి, పాదాల పైభాగాన్ని మ్యాట్‌పై సున్నితంగా ఆనించండి.',
        'అరచేతులను భుజాల కింద నేలపై ఉంచి, మోచేతులను పక్కటెముకలకు దగ్గరగా ఉంచండి.',
        'నడుము రక్షణ కోసం కటి ముందు భాగాన్ని నేలకు మృదువుగా నొక్కి, తొడలను సున్నితంగా దృఢంగా ఉంచండి.',
        'చేతులపై ఎక్కువ బరువు పెట్టకుండా వీపు బలంతోనే శ్వాస తీసుకుంటూ తల మరియు ఛాతీని మెల్లగా ముందుకు, పైకి ఎత్తండి.',
        'మోచేతులను కొద్దిగా వంచి భుజాలను చెవుల నుండి దూరంగా ఉంచి 3–5 నెమ్మదైన శ్వాసలు నిలపండి; నిచ్ఛ్వాసతో మెల్లగా కిందికి రండి.',
      ],
      hi: [
        'पेट के बल सीधे लेटें, पैर पीछे फैलाएँ और पंजों का ऊपरी भाग मैट पर हल्के टिकाएँ।',
        'हथेलियाँ कंधों के ठीक नीचे रखें और कोहनियाँ पसलियों के पास समेटकर रखें।',
        'कमर की सुरक्षा हेतु पेल्विस को हल्के से फर्श की ओर टिकाएँ व जांघें सक्रिय करें।',
        'हाथों पर ज़ोर देने के बजाय पीठ की शक्ति से श्वास लेते हुए सिर व छाती धीरे-धीरे आगे व ऊपर उठाएँ।',
        'कोहनियाँ हल्की मुड़ी रखें, कंधे कानों से दूर खींचें और 3–5 धीमी श्वास रुककर रेचन के साथ नीचे लौटें।',
      ],
    },
    targetBodyArea: {
      en: 'Spine extensors, upper/lower back, chest, shoulders, abdominal muscles.',
      te: 'వెన్నెముక కండరాలు, పై/దిగువ వీపు, ఛాతీ, భుజాలు, ఉదర కండరాలు.',
      hi: 'रीढ़ की मांसपेशियाँ, ऊपरी/निचली पीठ, छाती, कंधे, पेट की मांसपेशियाँ।',
    },
    bestTimeAndDuration: {
      en: 'Early morning on an empty stomach (also step 7 of Surya Namaskara). Hold 15–30 seconds per round for 2–3 smooth rounds, followed by Balasana.',
      te: 'ఉదయం ఖాళీ కడుపుతో (సూర్య నమస్కారంలో 7వ దశ). ఒక్కో రౌండ్ 15–30 సెకన్లు చొప్పున 2–3 రౌండ్లు చేసి తర్వాత బాలాసనం చేయండి.',
      hi: 'प्रातः खाली पेट (सूर्य नमस्कार का 7वाँ चरण)। प्रत्येक चक्र 15–30 सेकंड के 2–3 सहज चक्र करें, तत्पश्चात बालासन करें।',
    },
    whoShouldDo: {
      en: 'Beneficial for mild back stiffness, sedentary posture, and gentle daytime vitality.',
      te: 'తేలికపాటి వీపు బిగుతు, కూర్చునే పని చేసేవారు మరియు తేలికపాటి అలసట ఉన్నవారికి లాభకరం.',
      hi: 'हल्की पीठ जकड़न, डेस्क मुद्रा और सौम्य दैनिक स्फूर्ति चाहने वालों के लिए लाभकारी।',
    },
    precautions: {
      en: 'Lift only to a low, pain-free Baby Cobra if your lower back feels compressed. Strictly avoid deep prone backbends during pregnancy, recent abdominal surgery, hernia, or acute lumbar disc injury.',
      te: 'నడుములో ఒత్తిడి అనిపిస్తే చిన్న బేబీ కోబ్రా వరకే ఎత్తండి. గర్భధారణ, ఇటీవలి ఉదర శస్త్రచికిత్స, హెర్నియా లేదా తీవ్ర డిస్క్ గాయంలో బోర్లా వెనుక వంపులను నివారించండి.',
      hi: 'कमर में दबाव लगे तो केवल लो कोबरा तक ही उठें। गर्भावस्था, हाल की पेट की सर्जरी, हर्निया या तीव्र स्लिप डिस्क में पेट के बल गहरे बैकबेंड न करें।',
    },
  },
];

export function getPoseGuideCategoryMeta(category: PoseGuideCategory): PoseGuideCategoryMeta {
  return (
    POSE_GUIDE_CATEGORIES.find((c) => c.id === category) || POSE_GUIDE_CATEGORIES[0]
  );
}

export function getAsanaPostureTypeMeta(type: AsanaPostureType): AsanaPostureTypeMeta {
  return (
    ASANA_POSTURE_TYPES.find((t) => t.id === type) || ASANA_POSTURE_TYPES[0]
  );
}

export function getPoseGuideItems(
  category?: PoseGuideCategory,
  postureType?: AsanaPostureType
): PoseGuideEntry[] {
  return POSE_GUIDE_ITEMS.filter((item) => {
    if (category && item.category !== category) return false;
    if (category === 'asanas' && postureType && item.postureType !== postureType) {
      return false;
    }
    return true;
  });
}

export function findPoseGuideItem(id?: string): PoseGuideEntry | undefined {
  if (!id) return undefined;
  return POSE_GUIDE_ITEMS.find((item) => item.id === id);
}

export { pickList, pickText };
export type { LanguageCode, LocalizedList, LocalizedText };
