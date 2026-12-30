import { LanguageCode } from './i18n';
import { LocalizedList, LocalizedText, pickList, pickText } from './lifeStageData';

export type PoseGuideCategory =
  | 'pranayama'
  | 'mudras'
  | 'asanas'
  | 'meditation'
  | 'surya'
  | 'shatkarmas'
  | 'diet';
export type AsanaPostureType = 'standing' | 'sitting' | 'supine' | 'prone';

export type PoseImageKey =
  | 'pranayama-nadi'
  | 'mudra-gyan'
  | 'standing-tadasana'
  | 'standing-vrikshasana'
  | 'standing-trikonasana'
  | 'standing-utkatasana'
  | 'standing-virabhadrasana'
  | 'standing-ardha-chakrasana'
  | 'standing-parsvakonasana'
  | 'standing-natarajasana'
  | 'sitting-padmasana'
  | 'sitting-sukhasana'
  | 'sitting-vajrasana'
  | 'sitting-baddha-konasana'
  | 'sitting-ardha-matsyendrasana'
  | 'sitting-gomukhasana'
  | 'sitting-paschimottanasana'
  | 'sitting-dandasana'
  | 'supine-shavasana'
  | 'supine-setu-bandha'
  | 'supine-pavanamuktasana'
  | 'supine-naukasana'
  | 'supine-matsyasana'
  | 'prone-bhujangasana'
  | 'prone-salabhasana'
  | 'prone-dhanurasana';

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
      en: '24 core classical postures organized into Standing (8), Sitting (8), and Lying / Sleeping (8) groups with benefits, steps, and safety precautions.',
      te: 'నిలబడి, కూర్చుని, వెల్లకిలా మరియు బోర్లా పడుకుని చేసే 4 వర్గాలలో సురక్షిత ఆసనాల దృశ్య మార్గదర్శి.',
      hi: 'खड़े, बैठे, पीठ के बल तथा पेट के बल किए जाने वाले 4 स्पष्ट वर्गों में सुरक्षित आसन मार्गदर्शिका।',
    },
  },
  {
    id: 'meditation',
    label: {
      en: 'Meditation & Relaxation',
      te: 'ధ్యానం & విశ్రాంతి',
      hi: 'ध्यान एवं विश्राम',
    },
    description: {
      en: '7-step classical Dhyana (Meditation) guide alongside 6 restorative relaxation techniques including Yoga Nidra, PMR, and body scan.',
      te: '7-దశల ధ్యాన మార్గదర్శకం మరియు 6 లోతైన విశ్రాంతి పద్ధతులు.',
      hi: '7-चरणीय ध्यान मार्गदर्शिका और योग निद्रा सहित 6 गहन विश्राम तकनीकें।',
    },
  },
  {
    id: 'surya',
    label: {
      en: 'Surya Namaskar (12 Steps)',
      te: 'సూర్య నమస్కారం (12 దశలు)',
      hi: 'सूर्य नमस्कार (12 चरण)',
    },
    description: {
      en: 'Complete 12-pose Sun Salutation sequence with mantras, breath cues, benefits, and safety precautions.',
      te: 'మంత్రం, శ్వాస సూచనలు, ప్రయోజనాలు మరియు జాగ్రత్తలతో కూడిన 12-దశల సూర్య నమస్కార క్రమం.',
      hi: 'मंत्र, श्वास संकेत, लाभ और सावधानियों सहित पूर्ण 12-चरणीय सूर्य नमस्कार क्रम।',
    },
  },
  {
    id: 'shatkarmas',
    label: {
      en: 'Shatkarmas (6 Kriyas)',
      te: 'షట్కర్మలు (6 క్రియలు)',
      hi: 'षट्कर्म (6 क्रियाएँ)',
    },
    description: {
      en: 'Six classical yogic cleansing kriyas—Neti, Dhauti, Nauli, Basti, Kapalabhati, and Trataka—with purpose, method, benefits, and safety warnings.',
      te: 'నేతి, ధౌతి, నౌలి, బస్తి, కపాలభాతి మరియు త్రాటకం అనే 6 శాస్త్రీయ యోగ శుద్ధి క్రియలు.',
      hi: 'नेति, धौति, नौलि, बस्ति, कपालभाति और त्राटक—छह शास्त्रीय योग शुद्धि क्रियाएँ।',
    },
  },
  {
    id: 'diet',
    label: {
      en: 'Yogic Diet & Dinacharya',
      te: 'యోగిక్ ఆహారం & దినచర్య',
      hi: 'योगिक आहार एवं दिनचर्या',
    },
    description: {
      en: 'Satvic, Rajasic, and Tamasic food principles paired with the ideal daily yogic routine from Brahma Muhurta to restful sleep.',
      te: 'సాత్విక, రాజసిక, తామసిక ఆహార సూత్రాలు మరియు బ్రహ్మముహూర్తం నుండి నిద్ర వరకు దినచర్య.',
      hi: 'सात्विक, राजसिक एवं तामसिक आहार सिद्धांत तथा ब्रह्ममुहूर्त से निद्रा तक की आदर्श योगिक दिनचर्या।',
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
  // CATEGORY 3: ASANAS (24 Core Asanas across 4 Posture Sub-Categories)
  // =========================================================================

  // --- SUB-CATEGORY 3.1: STANDING ASANAS (8 Asanas) ---

  // 1. Tadasana
  {
    id: 'tadasana',
    category: 'asanas',
    postureType: 'standing',
    name: en('Tadasana (Mountain Pose)'),
    sanskritName: 'ताडासन',
    difficulty: en('Beginner · Foundational'),
    imageKey: 'standing-tadasana',
    alignmentCue: en(
      'Root evenly through heels and balls of feet, gently engage thighs, lengthen spine upward, roll shoulders back and down, and keep chin level.'
    ),
    what: en(
      'Foundational upright standing posture aligning the body symmetrically like a steady mountain.'
    ),
    whySummary: en(
      'Improves overall posture, strengthens thighs, ankles, and core, relieves mild back tension, and develops physical grounding.'
    ),
    benefits: enList([
      'Improves overall symmetrical standing posture.',
      'Strengthens thighs, ankles, and core stabilizers.',
      'Relieves mild lower-back tension from slouching.',
      'Develops calm physical grounding and body awareness.',
    ]),
    howSteps: enList([
      'Stand tall with feet together or hip-width apart.',
      'Distribute body weight evenly across heels and balls of both feet.',
      'Engage thighs gently and lengthen the spine upward.',
      'Roll shoulders back and down, relax arms beside thighs, and gaze straight ahead.',
    ]),
    targetBodyArea: en('Spine, ankles, knees, thighs, core stabilizers.'),
    bestTimeAndDuration: en(
      'Morning or as the starting base for standing sequences (30–60 seconds, 2–3 rounds).'
    ),
    whoShouldDo: en('Everyone, including beginners, students, desk workers, and seniors.'),
    precautions: en(
      'Keep feet slightly wider apart or stand near a wall if experiencing dizziness or balance instability.'
    ),
  },

  // 2. Vrikshasana
  {
    id: 'vrikshasana',
    category: 'asanas',
    postureType: 'standing',
    name: en('Vrikshasana (Tree Pose)'),
    sanskritName: 'वृक्षासन',
    difficulty: en('Beginner · Balance'),
    imageKey: 'standing-vrikshasana',
    alignmentCue: en(
      'Rest the lifted foot sole firmly against the inner calf or inner thigh (never on the knee joint), keep hips level, and fix a soft steady gaze forward.'
    ),
    what: en('Single-leg standing balance posture resembling a rooted, steady tree.'),
    whySummary: en(
      'Enhances physical balance, neuromuscular coordination, and single-pointed mental concentration while strengthening legs and hips.'
    ),
    benefits: enList([
      'Enhances physical balance and neuromuscular coordination.',
      'Builds single-pointed mental concentration and calm focus.',
      'Strengthens standing leg muscles, ankles, and hip stabilizers.',
    ]),
    howSteps: enList([
      'Shift your weight smoothly onto the left standing foot.',
      'Place the right sole against the inner left calf or inner thigh (never directly on the knee joint).',
      'Bring palms together at the chest (Anjali Mudra) or raise arms steadily overhead.',
      'Fix your gaze (Drishti) on a steady point ahead and breathe evenly.',
    ]),
    targetBodyArea: en('Ankles, calves, thighs, hip abductors, core, nervous focus.'),
    bestTimeAndDuration: en('Morning or before study/focus tasks (20–45 seconds per side).'),
    whoShouldDo: en(
      'Students, children, adults, and anyone seeking better balance and focus.'
    ),
    precautions: en(
      'Avoid placing the foot on the knee joint; stand beside a wall or chair for support if prone to vertigo or ankle weakness.'
    ),
  },

  // 3. Trikonasana
  {
    id: 'trikonasana',
    category: 'asanas',
    postureType: 'standing',
    name: en('Trikonasana (Triangle Pose)'),
    sanskritName: 'त्रिकोणासन',
    difficulty: en('Beginner–Intermediate · Lateral Stretch'),
    imageKey: 'standing-trikonasana',
    alignmentCue: en(
      'Stack shoulders vertically without collapsing forward, hinge cleanly at the hip crease, and keep both legs long and active.'
    ),
    what: en(
      'Wide-legged lateral side-bending standing posture forming geometric triangles with the limbs.'
    ),
    whySummary: en(
      'Stretches hamstrings, groins, hips, and lateral spine; stimulates digestion and opens the chest and shoulders.'
    ),
    benefits: enList([
      'Stretches hamstrings, groins, hips, and lateral spine deeply.',
      'Stimulates gentle abdominal digestion and waist mobility.',
      'Opens the chest wall and aligns both shoulders.',
    ]),
    howSteps: enList([
      'Step feet 3.5–4 feet apart on the mat.',
      'Turn the right foot out 90 degrees and the left foot slightly inward.',
      'Extend both arms out at shoulder height.',
      'Hinge at the right hip, resting the right hand on the shin, ankle, or block while extending the left arm straight toward the ceiling.',
    ]),
    targetBodyArea: en('Obliques, hamstrings, hips, spine, chest, shoulders.'),
    bestTimeAndDuration: en('Morning or evening on an empty stomach (20–30 seconds per side).'),
    whoShouldDo: en(
      'Beginners to intermediate practitioners seeking lateral spinal mobility and digestive tone.'
    ),
    precautions: en(
      'Look straight ahead rather than upward if you have cervical spondylitis; avoid deep bending with severe low BP or acute lower-back injury.'
    ),
  },

  // 4. Utkatasana
  {
    id: 'utkatasana',
    category: 'asanas',
    postureType: 'standing',
    name: en('Utkatasana (Chair Pose / Fierce Pose)'),
    sanskritName: 'उत्कटासन',
    difficulty: en('Beginner–Intermediate · Strength'),
    imageKey: 'standing-utkatasana',
    alignmentCue: en(
      'Keep knees tracking behind or directly over toes, draw weight back into the heels, lengthen the lower back, and lift the chest steadily.'
    ),
    what: en('Dynamic standing squat posture resembling sitting on an invisible chair.'),
    whySummary: en(
      'Builds powerful quadriceps, glute, and calf endurance; strengthens ankles and engages core stability.'
    ),
    benefits: enList([
      'Builds powerful quadriceps, glute, and calf endurance.',
      'Strengthens ankles and engages deep core stability.',
      'Generates steady warming energy across the lower body.',
    ]),
    howSteps: enList([
      'Stand upright with feet hip-width apart.',
      'Inhale and raise both arms overhead alongside the ears.',
      'Exhale, bend the knees, and sink hips back as if sitting into a chair.',
      'Keep the chest lifted and knees aligned smoothly over the ankles.',
    ]),
    targetBodyArea: en('Quadriceps, glutes, calves, ankles, lower back, shoulders.'),
    bestTimeAndDuration: en('Morning or active strength sequences (15–30 seconds, 2–3 rounds).'),
    whoShouldDo: en(
      'Fitness seekers, adults, and individuals building lower-body stamina.'
    ),
    precautions: en(
      'Avoid deep knee flexion if you have acute knee arthritis, meniscus injury, or uncontrolled high BP (keep hands at heart center instead of overhead if BP is elevated).'
    ),
  },

  // 5. Virabhadrasana
  {
    id: 'virabhadrasana',
    category: 'asanas',
    postureType: 'standing',
    name: en('Virabhadrasana (Warrior Pose — Warrior I & II)'),
    sanskritName: 'वीरभद्रासन',
    difficulty: en('Beginner · Strength & Stamina'),
    imageKey: 'standing-virabhadrasana',
    alignmentCue: en(
      'Bend the front knee directly above the ankle (never past toes), anchor the outer edge of the back foot, and keep torso upright and centered.'
    ),
    what: en(
      'Grounded lunging standing posture cultivating strength, stability, and open-hearted stamina.'
    ),
    whySummary: en(
      'Strengthens legs, hips, and shoulders; expands lung capacity and relieves stiffness from prolonged sitting.'
    ),
    benefits: enList([
      'Strengthens legs, hips, glutes, and shoulders steadily.',
      'Expands chest openness and healthy lung capacity.',
      'Relieves lower-body stiffness caused by prolonged sitting.',
    ]),
    howSteps: enList([
      'Step feet wide apart lengthwise along the mat.',
      'Bend the front knee to 90 degrees directly over the ankle while keeping the back leg straight and strong.',
      'Raise arms overhead (Warrior I) or extend parallel to the floor (Warrior II).',
      'Hold with steady gaze over front fingertips and calm nasal breathing.',
    ]),
    targetBodyArea: en('Thighs, hip flexors, glutes, ankles, chest, shoulders.'),
    bestTimeAndDuration: en('Morning or active yoga practice (20–30 seconds per side).'),
    whoShouldDo: en('Healthy beginners, adults, and athletes building endurance.'),
    precautions: en(
      'Shorten stance or keep hands on hips if you have knee discomfort, shoulder injury, or high blood pressure.'
    ),
  },

  // 6. Ardha Chakrasana
  {
    id: 'ardha-chakrasana',
    category: 'asanas',
    postureType: 'standing',
    name: en('Ardha Chakrasana (Half Wheel / Standing Backbend Pose)'),
    sanskritName: 'अर्ध चक्रासन',
    difficulty: en('Beginner · Gentle Backbend'),
    imageKey: 'standing-ardha-chakrasana',
    alignmentCue: en(
      'Press palms firmly against the sacrum, draw elbows closer behind the back, lift upward through the sternum, and keep the neck comfortably supported.'
    ),
    what: en(
      'Controlled standing backward spinal extension supported by hands on the lower back.'
    ),
    whySummary: en(
      'Counteracts forward-slouching posture, improves spinal flexibility, opens the anterior chest, and stimulates abdominal organs.'
    ),
    benefits: enList([
      'Counteracts forward-slouching desk and screen posture.',
      'Improves thoracic and lumbar spinal flexibility.',
      'Opens the anterior chest wall and gently stimulates abdominal organs.',
    ]),
    howSteps: enList([
      'Stand tall with feet hip-width apart.',
      'Place palms firmly on the lower back/sacrum with fingers pointing downward.',
      'Inhale, lift the chest upward toward the ceiling.',
      'Gently arch backward from the upper spine without dropping the head excessively.',
    ]),
    targetBodyArea: en('Thoracic and lumbar spine, chest, front neck, abdomen.'),
    bestTimeAndDuration: en(
      'Morning or during desk-work stretch breaks (15–20 seconds, 2–3 rounds).'
    ),
    whoShouldDo: en('Desk workers, students, and beginners needing gentle spinal extension.'),
    precautions: en(
      'Avoid with vertigo, severe hypertension, hernia, peptic ulcer, or pregnancy.'
    ),
  },

  // 7. Parsvakonasana
  {
    id: 'parsvakonasana',
    category: 'asanas',
    postureType: 'standing',
    name: en('Parsvakonasana (Extended Side Angle Pose)'),
    sanskritName: 'पार्श्वकोणासन',
    difficulty: en('Beginner–Intermediate · Side Stretch'),
    imageKey: 'standing-parsvakonasana',
    alignmentCue: en(
      'Form one continuous diagonal line from the anchored back heel through the torso to the extended top fingertips without collapsing the bottom shoulder.'
    ),
    what: en(
      'Deep lunging lateral stretch creating one long diagonal line from back heel to extended fingertips.'
    ),
    whySummary: en(
      'Strengthens legs and ankles, stretches the entire side body and groin, and stimulates abdominal circulation.'
    ),
    benefits: enList([
      'Strengthens legs, knees, and ankles in a deep lunge.',
      'Stretches the entire side waist, lats, ribs, and groin.',
      'Stimulates abdominal circulation and energetic stamina.',
    ]),
    howSteps: enList([
      'Begin in a wide Warrior II lunge with the right knee bent over the ankle.',
      'Rest the right forearm lightly on the right thigh (or fingertips on a block/floor).',
      'Extend the left arm diagonally over the left ear.',
      'Keep the chest rotated softly open and hold with steady breaths.',
    ]),
    targetBodyArea: en('Quadriceps, groin, obliques, lats, shoulders, spine.'),
    bestTimeAndDuration: en('Morning or evening on an empty stomach (20–30 seconds per side).'),
    whoShouldDo: en(
      'Beginners to intermediate practitioners building full-body strength and lateral stretch.'
    ),
    precautions: en(
      'Rest forearm on thigh instead of reaching to the floor if hamstrings or hips are tight; avoid with acute knee injury or vertigo.'
    ),
  },

  // 8. Natarajasana
  {
    id: 'natarajasana',
    category: 'asanas',
    postureType: 'standing',
    name: en('Natarajasana (Lord of the Dance Pose)'),
    sanskritName: 'नटराजासन',
    difficulty: en('Intermediate · Balance & Backbend'),
    imageKey: 'standing-natarajasana',
    alignmentCue: en(
      'Keep standing hip squared gently forward, press the lifted ankle actively back into the hand to open the chest, and maintain a calm steady Drishti.'
    ),
    what: en('Graceful single-leg standing backbend and balance posture.'),
    whySummary: en(
      'Develops deep focus, postural poise, shoulder/chest opening, and leg strength.'
    ),
    benefits: enList([
      'Develops deep concentration, grace, and postural poise.',
      'Opens tight shoulders, chest, and front hip flexors.',
      'Strengthens ankles, calves, and standing leg stabilizers.',
    ]),
    howSteps: enList([
      'Stand tall and root evenly through the left foot.',
      'Bend the right knee behind you and hold the inner right ankle with the right hand.',
      'Extend the left arm smoothly forward and slightly upward.',
      'Press the right foot backward into the hand while hinging the torso slightly forward with steady gaze.',
    ]),
    targetBodyArea: en('Ankles, thighs, hip flexors, chest, shoulders, thoracic spine.'),
    bestTimeAndDuration: en(
      'Morning practice after warming up the spine and hips (15–30 seconds per side).'
    ),
    whoShouldDo: en(
      'Intermediate practitioners seeking balance, grace, and back flexibility.'
    ),
    precautions: en(
      'Practice near a wall or use a yoga strap around the foot if balance or shoulder reach is limited; avoid with ankle injury or low BP dizziness.'
    ),
  },

  // --- SUB-CATEGORY 3.2: SITTING ASANAS (8 Asanas) ---

  // 1. Padmasana
  {
    id: 'padmasana',
    category: 'asanas',
    postureType: 'sitting',
    name: en('Padmasana (Lotus Pose)'),
    sanskritName: 'पद्मासन',
    difficulty: en('Intermediate · Meditative'),
    imageKey: 'sitting-padmasana',
    alignmentCue: en(
      'Place feet high onto the opposite thigh creases only if rotation comes cleanly from the hips — keep knees pain-free and spine effortlessly tall.'
    ),
    what: en(
      'Classical cross-legged meditative posture with each foot resting on the opposite thigh.'
    ),
    whySummary: en(
      'Creates an exceptionally stable base for meditation and pranayama, keeps the spine effortlessly upright, and calms the nervous system.'
    ),
    benefits: enList([
      'Creates an exceptionally stable triangle base for meditation and pranayama.',
      'Keeps the spine effortlessly upright for extended calm sitting.',
      'Encourages nervous system settling and external hip mobility.',
    ]),
    howSteps: enList([
      'Sit tall with legs extended straight forward.',
      'Bend the right knee and place the right foot high onto the left upper thigh.',
      'Bend the left knee and place the left foot gently onto the right upper thigh.',
      'Rest hands on knees in Gyan/Chin Mudra with spine tall and eyes softly closed.',
    ]),
    targetBodyArea: en('Hips, ankles, knees, lumbar spine, nervous focus.'),
    bestTimeAndDuration: en(
      'Morning or evening meditation/pranayama (5–20 minutes as comfortable).'
    ),
    whoShouldDo: en(
      'Intermediate and experienced practitioners with flexible hips and knees.'
    ),
    precautions: en(
      'Never force the knees into Lotus; strictly avoid if you have knee injury, sciatica, or ankle pain (substitute Sukhasana instead).'
    ),
  },

  // 2. Sukhasana
  {
    id: 'sukhasana',
    category: 'asanas',
    postureType: 'sitting',
    name: en('Sukhasana (Easy Cross-Legged Pose)'),
    sanskritName: 'सुखासन',
    difficulty: en('Beginner · All Ages'),
    imageKey: 'sitting-sukhasana',
    alignmentCue: en(
      'Sit on a folded blanket so hips rest slightly higher than knees, relax shoulders away from ears, and let outer knees drop softly.'
    ),
    what: en(
      'Comfortable, accessible cross-legged seated posture for pranayama and meditation.'
    ),
    whySummary: en(
      'Promotes mental relaxation, gently opens outer hips, and supports upright spinal alignment without joint strain.'
    ),
    benefits: enList([
      'Promotes calm mental relaxation and steady breathing.',
      'Gently opens outer hips and ankles without knee strain.',
      'Supports comfortable upright spinal alignment for daily practice.',
    ]),
    howSteps: enList([
      'Sit comfortably on a folded blanket or cushion.',
      'Cross the shins comfortably with each foot resting beneath the opposite knee.',
      'Lengthen the spine smoothly upward from the sitting bones.',
      'Rest hands softly on knees with relaxed shoulders.',
    ]),
    targetBodyArea: en('Hips, knees, spine, pelvic floor.'),
    bestTimeAndDuration: en('Anytime for breathing, meditation, or calm sitting (10–30 minutes).'),
    whoShouldDo: en('Everyone, especially beginners, students, and older adults.'),
    precautions: en(
      'Elevate hips on a thicker cushion if the lower back rounds backward or knees feel tight.'
    ),
  },

  // 3. Vajrasana
  {
    id: 'vajrasana',
    category: 'asanas',
    postureType: 'sitting',
    name: en('Vajrasana (Thunderbolt / Diamond Pose)'),
    sanskritName: 'वज्रासन',
    difficulty: en('Beginner · Digestive'),
    imageKey: 'sitting-vajrasana',
    alignmentCue: en(
      'Keep big toes touching, heels parted comfortably beneath the sitting bones, spine straight and vertical, and palms softly resting on thighs.'
    ),
    what: en(
      'Upright kneeling posture sitting back onto the heels—the only yoga pose recommended right after meals.'
    ),
    whySummary: en(
      'Directs blood flow to the digestive tract to relieve acidity and gas, strengthens pelvic floor muscles, and stabilizes the spine.'
    ),
    benefits: enList([
      'Directs circulation gently toward the digestive tract after meals.',
      'Helps relieve mild acidity, gas, and heavy stomach discomfort.',
      'Strengthens pelvic floor awareness and stabilizes upright posture.',
    ]),
    howSteps: enList([
      'Kneel on a soft mat with big toes touching and heels slightly apart.',
      'Sit comfortably back into the cradle of the heels.',
      'Keep the spine straight and head balanced directly over the pelvis.',
      'Rest palms gently on the thighs and breathe calmly.',
    ]),
    targetBodyArea: en('Stomach, digestive organs, ankles, shins, pelvic floor.'),
    bestTimeAndDuration: en(
      'Immediately after lunch or dinner (5–10 minutes) or during pranayama.'
    ),
    whoShouldDo: en(
      'People with indigestion, acidity, gas, and meditation practitioners.'
    ),
    precautions: en(
      'Strictly avoid if you have knee osteoarthritis, meniscus tear, ankle injury, or active bleeding piles (unless cushioned properly).'
    ),
  },

  // 4. Baddha Konasana
  {
    id: 'baddha-konasana',
    category: 'asanas',
    postureType: 'sitting',
    name: en('Baddha Konasana (Bound Angle / Butterfly Pose)'),
    sanskritName: 'बद्ध कोणासन',
    difficulty: en('Beginner · Hip Opener'),
    imageKey: 'sitting-baddha-konasana',
    alignmentCue: en(
      'Press soles together lightly, lift through the crown of the head without rounding the lower back, and allow knees to relax downward naturally.'
    ),
    what: en(
      'Seated hip-opening posture bringing the soles of the feet together like butterfly wings.'
    ),
    whySummary: en(
      'Stretches inner thighs and groins, relieves pelvic congestion, supports menstrual/PCOD wellness, and eases hip stiffness.'
    ),
    benefits: enList([
      'Stretches tight inner thighs (adductors) and groins comfortably.',
      'Relieves mild pelvic congestion and hip stiffness from sitting.',
      'Supports menstrual, PCOD, and supported prenatal wellness.',
    ]),
    howSteps: enList([
      'Sit upright with spine tall on a mat or folded blanket.',
      'Bend knees and bring the soles of both feet together in front of you.',
      'Hold ankles or feet gently with both hands.',
      'Allow knees to relax downward (or flutter lightly) without forcing.',
    ]),
    targetBodyArea: en('Inner thighs (adductors), groins, hips, pelvic floor.'),
    bestTimeAndDuration: en('Morning or evening (1–2 minutes).'),
    whoShouldDo: en(
      'Beginners, women (including PCOD & supported prenatal practice), and desk workers.'
    ),
    precautions: en(
      'Place folded blankets or cushions under the outer knees if groins feel tight or if you have knee strain.'
    ),
  },

  // 5. Ardha Matsyendrasana
  {
    id: 'ardha-matsyendrasana',
    category: 'asanas',
    postureType: 'sitting',
    name: en('Ardha Matsyendrasana (Half Lord of the Fishes / Seated Spinal Twist)'),
    sanskritName: 'अर्ध मत्स्येन्द्रासन',
    difficulty: en('Intermediate · Spinal Twist'),
    imageKey: 'sitting-ardha-matsyendrasana',
    alignmentCue: en(
      'Ground both sitting bones evenly before rotating; lengthen the spine upward on each inhale and twist smoothly from mid-back rather than forcing the neck.'
    ),
    what: en(
      'Seated rotational spinal twist compressing and releasing the abdominal cavity.'
    ),
    whySummary: en(
      'Improves spinal rotational mobility, massages liver, pancreas, and kidneys, and relieves lower-back stiffness.'
    ),
    benefits: enList([
      'Improves healthy rotational mobility across thoracic and lumbar spine.',
      'Gently massages liver, pancreas, and kidneys through abdominal twisting.',
      'Relieves mild lower-back and hip stiffness.',
    ]),
    howSteps: enList([
      'Sit upright with legs extended straight forward.',
      'Bend right knee and step right foot outside the left thigh.',
      'Bend left knee bringing left heel near right hip (or keep left leg straight).',
      'Inhale to lengthen the spine; exhale and twist right using the left arm against the outer right thigh.',
    ]),
    targetBodyArea: en('Thoracic and lumbar spine, obliques, pancreas, liver, hips.'),
    bestTimeAndDuration: en('Morning on an empty stomach (20–30 seconds per side).'),
    whoShouldDo: en(
      'People with sluggish digestion, diabetes support, or mid-back stiffness.'
    ),
    precautions: en(
      'Avoid deep closed twists during pregnancy, menstruation, peptic ulcer, hernia, or acute slip disc.'
    ),
  },

  // 6. Gomukhasana
  {
    id: 'gomukhasana',
    category: 'asanas',
    postureType: 'sitting',
    name: en('Gomukhasana (Cow Face Pose)'),
    sanskritName: 'गोमुखासन',
    difficulty: en('Beginner–Intermediate · Shoulder & Hip Opener'),
    imageKey: 'sitting-gomukhasana',
    alignmentCue: en(
      'Keep the head centered rather than pushed forward by the top arm, lengthen evenly through both sides of the waist, and use a strap if hands do not meet.'
    ),
    what: en(
      'Seated hip and shoulder posture aligning knees vertically and clasping hands behind the back.'
    ),
    whySummary: en(
      'Deeply opens tight shoulders, chest, and upper back while stretching outer hips and ankles.'
    ),
    benefits: enList([
      'Deeply opens tight shoulders, triceps, chest, and upper back.',
      'Helps correct rounded upper-back posture from computer work.',
      'Stretches outer hips, glutes, and ankles symmetrically.',
    ]),
    howSteps: enList([
      'Stack the right knee directly over the left knee (or sit in Sukhasana for arm-only variation).',
      'Reach the right arm overhead and bend the elbow down the upper back.',
      'Reach the left arm behind the lower back to clasp fingers (or hold a yoga strap).',
      'Hold tall for steady breaths, then switch sides evenly.',
    ]),
    targetBodyArea: en('Rotator cuff, triceps, chest, upper back, outer hips.'),
    bestTimeAndDuration: en('Morning or evening after desk work (20–30 seconds per side).'),
    whoShouldDo: en(
      'Desk workers, students, and anyone with rounded shoulders or upper-back tightness.'
    ),
    precautions: en(
      'Use a strap or towel between hands rather than forcing shoulders; sit on a cushion if hips or knees feel strained.'
    ),
  },

  // 7. Paschimottanasana
  {
    id: 'paschimottanasana',
    category: 'asanas',
    postureType: 'sitting',
    name: en('Paschimottanasana (Seated Forward Bend)'),
    sanskritName: 'पश्चिमोत्तानासन',
    difficulty: en('Beginner–Intermediate · Forward Fold'),
    imageKey: 'sitting-paschimottanasana',
    alignmentCue: en(
      'Hinge forward strictly from the hip creases keeping chest open and lower back long; soften knees slightly if hamstrings feel tight.'
    ),
    what: en('Intense posterior-chain seated forward fold stretching from heels to crown.'),
    whySummary: en(
      'Stretches hamstrings and entire back line, calms nervous agitation, and stimulates abdominal organs.'
    ),
    benefits: enList([
      'Stretches hamstrings, calves, and the entire spinal back line.',
      'Calms nervous agitation, stress, and racing evening thoughts.',
      'Gently compresses and stimulates abdominal digestive organs.',
    ]),
    howSteps: enList([
      'Sit tall with both legs extended straight forward together.',
      'Inhale and lengthen both arms overhead.',
      'Exhale and hinge forward from the hip creases rather than rounding the waist.',
      'Hold shins, ankles, or big toes comfortably while relaxing the neck.',
    ]),
    targetBodyArea: en('Hamstrings, calves, lumbar/thoracic spine, abdominal organs.'),
    bestTimeAndDuration: en('Morning on an empty stomach (30–60 seconds).'),
    whoShouldDo: en(
      'Beginners to advanced practitioners seeking flexibility and mental calm.'
    ),
    precautions: en(
      'Bend knees slightly if hamstrings are tight; strictly avoid with acute slip disc, sciatica flare-up, hernia, or pregnancy.'
    ),
  },

  // 8. Dandasana
  {
    id: 'dandasana',
    category: 'asanas',
    postureType: 'sitting',
    name: en('Dandasana (Staff Pose)'),
    sanskritName: 'दण्डासन',
    difficulty: en('Beginner · Foundational'),
    imageKey: 'sitting-dandasana',
    alignmentCue: en(
      'Create a crisp 90-degree angle between torso and extended legs, flex toes actively toward shins, and draw shoulders down away from the ears.'
    ),
    what: en(
      'Foundational seated posture forming a 90-degree L-shape with torso and extended legs.'
    ),
    whySummary: en(
      'Strengthens back postural muscles, aligns the pelvis, and prepares the body safely for all seated forward bends and twists.'
    ),
    benefits: enList([
      'Strengthens deep spinal erector muscles for seated endurance.',
      'Aligns the pelvis upright and opens mild hamstring tightness.',
      'Prepares the body cleanly for forward bends and twists.',
    ]),
    howSteps: enList([
      'Sit with both legs extended straight forward on the mat.',
      'Flex the ankles gently so toes point straight upward.',
      'Press palms lightly beside the hips to lift and lengthen the spine tall.',
      'Relax shoulders downward and gaze steadily ahead.',
    ]),
    targetBodyArea: en('Erector spinae (back muscles), hamstrings, core, shoulders.'),
    bestTimeAndDuration: en('Before seated yoga sequences (30–60 seconds).'),
    whoShouldDo: en(
      'Everyone, especially beginners learning proper seated alignment.'
    ),
    precautions: en(
      'Sit on a folded blanket if tight hamstrings pull the lower back into a slump.'
    ),
  },

  // --- SUB-CATEGORY 3.3: SUPINE ASANAS — LYING ON BACK (5 Asanas) ---

  // 1. Shavasana
  {
    id: 'shavasana',
    category: 'asanas',
    postureType: 'supine',
    name: en('Shavasana (Corpse Pose — Deep Conscious Relaxation)'),
    sanskritName: 'शवासन',
    difficulty: en('Beginner · Essential Relaxation'),
    imageKey: 'supine-shavasana',
    alignmentCue: en(
      'Center the spine straight on the mat, allow feet to fall naturally outward, rest arms slightly away from sides palms upward, and soften jaw and brow.'
    ),
    what: en(
      'Essential supine restorative posture allowing complete physical, mental, and nervous-system assimilation.'
    ),
    whySummary: en(
      'Lowers blood pressure and cortisol, relieves fatigue and insomnia, and integrates the benefits of the entire yoga session.'
    ),
    benefits: enList([
      'Helps lower elevated blood pressure and stress cortisol levels.',
      'Relieves deep muscular fatigue and eases insomnia.',
      'Integrates physical and nervous-system benefits of the full yoga session.',
    ]),
    howSteps: enList([
      'Lie flat on the back with legs comfortably apart and feet falling outward.',
      'Rest arms slightly away from the torso with palms facing upward.',
      'Close eyes and release every muscle while observing natural breath.',
    ]),
    targetBodyArea: en('Entire musculoskeletal and autonomic nervous system.'),
    bestTimeAndDuration: en(
      'Mandatory at the end of every yoga practice or before sleep (8–15 minutes).'
    ),
    whoShouldDo: en('Everyone.'),
    precautions: en(
      'Place a bolster under knees if lower back feels strained; pregnant women (2nd/3rd trimester) should rest in a supported left-side-lying posture.'
    ),
  },

  // 2. Setu Bandhasana
  {
    id: 'setu-bandhasana',
    category: 'asanas',
    postureType: 'supine',
    name: en('Setu Bandhasana (Bridge Pose)'),
    sanskritName: 'सेतु बंधासन',
    difficulty: en('Beginner · Gentle Backbend'),
    imageKey: 'supine-setu-bandha',
    alignmentCue: en(
      'Keep knees directly over ankles (hip-width apart), thighs parallel, heels grounded evenly, and gaze strictly upward without turning the head.'
    ),
    what: en('Supine backbend and gentle inversion lifting the pelvis into a bridge shape.'),
    whySummary: en(
      'Strengthens glutes, hamstrings, and lower back; opens chest and shoulders; gently stimulates thyroid circulation.'
    ),
    benefits: enList([
      'Strengthens glutes, hamstrings, and lower-back support muscles.',
      'Opens tight hip flexors, chest wall, and front shoulders.',
      'Gently stimulates thyroid region circulation.',
    ]),
    howSteps: enList([
      'Lie on back with knees bent and feet hip-width apart close to hips.',
      'Press evenly through feet and arms.',
      'Inhale and lift hips upward while keeping thighs parallel and chin slightly away from chest.',
    ]),
    targetBodyArea: en('Glutes, hamstrings, lumbar spine, chest, thyroid region.'),
    bestTimeAndDuration: en('Morning or evening practice (20–30 seconds, 2–3 rounds).'),
    whoShouldDo: en(
      'Beginners, desk workers, and individuals seeking back and pelvic strength.'
    ),
    precautions: en(
      'Avoid turning the head sideways while hips are lifted; avoid with acute neck injury or late pregnancy.'
    ),
  },

  // 3. Pavanamuktasana
  {
    id: 'pavanamuktasana',
    category: 'asanas',
    postureType: 'supine',
    name: en('Pavanamuktasana (Wind-Relieving Pose)'),
    sanskritName: 'पवनमुक्तासन',
    difficulty: en('Beginner · Digestive Release'),
    imageKey: 'supine-pavanamuktasana',
    alignmentCue: en(
      'Keep shoulders and back of head resting calmly on the mat while drawing the knee smoothly toward the chest without tensing the neck.'
    ),
    what: en(
      'Supine knee-to-chest compression posture designed to release trapped digestive gas.'
    ),
    whySummary: en(
      'Relieves bloating, gas, and constipation; massages ascending and descending colon; gently stretches lower back.'
    ),
    benefits: enList([
      'Relieves bloating, trapped gas, and sluggish bowel movement.',
      'Gently massages ascending and descending colon.',
      'Releases mild lower-back tightness comfortably.',
    ]),
    howSteps: enList([
      'Lie on back.',
      'Inhale, bend right knee and hug it gently into the chest with interlocked fingers while keeping left leg straight.',
      'Repeat on left side, then hug both knees together.',
    ]),
    targetBodyArea: en('Colon, abdomen, hip flexors, lower lumbar spine.'),
    bestTimeAndDuration: en(
      'Early morning before getting out of bed or during yoga warm-up (20–30 seconds per side).'
    ),
    whoShouldDo: en(
      'People with gas, bloating, sluggish digestion, or mild lower-back stiffness.'
    ),
    precautions: en(
      'Keep head resting flat on the mat if you have neck spondylitis; avoid with hernia, recent abdominal surgery, or pregnancy.'
    ),
  },

  // 4. Naukasana
  {
    id: 'naukasana',
    category: 'asanas',
    postureType: 'supine',
    name: en('Naukasana (Boat Pose)'),
    sanskritName: 'नौकासन',
    difficulty: en('Beginner–Intermediate · Core Strength'),
    imageKey: 'supine-naukasana',
    alignmentCue: en(
      'Balance cleanly on the sitting bones (not rounding the lower back), lift the breastbone forward, and keep neck long in line with the spine.'
    ),
    what: en(
      'V-shaped supine core-balancing posture lifting upper body and legs simultaneously.'
    ),
    whySummary: en(
      'Builds deep abdominal and hip-flexor strength, stimulates digestion, and enhances balance and willpower.'
    ),
    benefits: enList([
      'Builds deep abdominal and hip-flexor endurance.',
      'Stimulates gentle abdominal circulation and digestion.',
      'Sharpens physical balance, poise, and steady willpower.',
    ]),
    howSteps: enList([
      'Lie flat on your back with legs together and arms alongside the body.',
      'Inhale deeply, and on exhalation smoothly lift both head/chest and straight legs off the floor to a 45-degree V-shape.',
      'Extend arms parallel to the floor toward the feet while balancing on the sitting bones/sacrum.',
    ]),
    targetBodyArea: en('Rectus abdominis, transverse abdominis, hip flexors, quadriceps.'),
    bestTimeAndDuration: en(
      'Morning fitness or core-toning sessions (15–25 seconds, 2–3 rounds).'
    ),
    whoShouldDo: en(
      'Beginners (with slightly bent knees) to intermediate practitioners building core strength.'
    ),
    precautions: en(
      'Avoid during pregnancy, menstruation, hernia, or acute lower-back pain.'
    ),
  },

  // 5. Matsyasana
  {
    id: 'matsyasana',
    category: 'asanas',
    postureType: 'supine',
    name: en('Matsyasana (Fish Pose)'),
    sanskritName: 'मत्स्यासन',
    difficulty: en('Intermediate · Chest & Throat Opener'),
    imageKey: 'supine-matsyasana',
    alignmentCue: en(
      'Support weight firmly through elbows and forearms so the crown of the head merely kisses the mat with zero neck compression.'
    ),
    what: en(
      'Supine chest- and throat-opening backbend counterbalancing forward folds and shoulder stands.'
    ),
    whySummary: en(
      'Expands upper lung capacity, relieves upper-back/neck tension, and stimulates thyroid and parathyroid glands.'
    ),
    benefits: enList([
      'Expands upper lung capacity and ribcage mobility.',
      'Relieves mild upper-back and front-shoulder tightness.',
      'Gently stimulates the throat, thyroid, and parathyroid glands.',
    ]),
    howSteps: enList([
      'Lie on back with legs extended and hands tucked palms-down beneath hips.',
      'Press forearms and elbows into the mat to arch upper back and lift chest.',
      'Rest crown of head lightly on the mat (or use a folded blanket under upper back for Supported Fish).',
    ]),
    targetBodyArea: en('Chest, throat, thyroid, intercostal muscles, thoracic spine.'),
    bestTimeAndDuration: en(
      'Morning or evening after back/shoulder work (20–40 seconds).'
    ),
    whoShouldDo: en(
      'Desk workers, individuals with shallow breathing, and intermediate practitioners.'
    ),
    precautions: en(
      'Keep weight on elbows/forearms rather than compressing the neck; avoid with severe cervical spondylitis, vertigo, or uncontrolled high BP.'
    ),
  },

  // --- SUB-CATEGORY 3.4: PRONE ASANAS — LYING ON STOMACH (3 Asanas) ---

  // 1. Bhujangasana
  {
    id: 'bhujangasana',
    category: 'asanas',
    postureType: 'prone',
    name: en('Bhujangasana (Cobra Pose)'),
    sanskritName: 'भुजंगासन',
    difficulty: en('Beginner · Foundational Backbend'),
    imageKey: 'prone-bhujangasana',
    alignmentCue: en(
      'Keep elbows softly bent hugging the ribs, draw shoulders down away from the ears, press pelvis softly grounded, and lift primarily with back muscles.'
    ),
    what: en(
      'Classical prone backbend lifting the chest like a cobra raising its hood.'
    ),
    whySummary: en(
      'Strengthens spinal extensor muscles, opens lungs and heart center, tones abdominal organs, and relieves mild back stiffness.'
    ),
    benefits: enList([
      'Strengthens spinal extensor muscles evenly along the back.',
      'Opens lungs and heart center for fuller breathing.',
      'Tones abdominal organs and eases mild back stiffness.',
    ]),
    howSteps: enList([
      'Lie prone with legs extended and tops of feet pressing into mat.',
      'Place palms beside lower ribs with elbows hugging body.',
      'Inhale and peel chest forward and upward using back muscles while keeping pelvis grounded.',
    ]),
    targetBodyArea: en('Thoracic and lumbar spine, chest, shoulders, abdominal organs.'),
    bestTimeAndDuration: en(
      'Morning or evening on an empty stomach (15–25 seconds, 2–3 rounds).'
    ),
    whoShouldDo: en(
      'Beginners, desk workers, and individuals seeking spinal strength and respiratory opening.'
    ),
    precautions: en(
      'Keep elbows slightly bent and shoulders away from ears; avoid with pregnancy, hernia, peptic ulcer, or acute slip disc.'
    ),
  },

  // 2. Salabhasana
  {
    id: 'salabhasana',
    category: 'asanas',
    postureType: 'prone',
    name: en('Salabhasana (Locust Pose)'),
    sanskritName: 'शलभासन',
    difficulty: en('Beginner–Intermediate · Posterior Strength'),
    imageKey: 'prone-salabhasana',
    alignmentCue: en(
      'Lengthen forward through the crown and backward through the toes without cranking the neck upward; engage glutes evenly.'
    ),
    what: en(
      'Prone posterior-chain strengthening posture lifting chest, arms, and legs simultaneously.'
    ),
    whySummary: en(
      'Builds strong lower-back, glute, and hamstring endurance; counteracts slouching and improves pelvic circulation.'
    ),
    benefits: enList([
      'Builds strong lower-back, glute, and hamstring endurance.',
      'Counteracts forward slouching and strengthens posture.',
      'Improves healthy circulation across the pelvic and back regions.',
    ]),
    howSteps: enList([
      'Lie prone with forehead on mat and arms alongside body.',
      'Engage glutes and back muscles.',
      'Inhale and lift head, chest, arms, and straight legs off the floor while lengthening backward through the toes.',
    ]),
    targetBodyArea: en('Erector spinae, glutes, hamstrings, posterior shoulders.'),
    bestTimeAndDuration: en('Morning strength sequences (15–20 seconds, 2–3 rounds).'),
    whoShouldDo: en(
      'Individuals building lower-back resilience and postural strength.'
    ),
    precautions: en(
      'Lift legs one at a time (Ardha Salabhasana) if lower back is sensitive; avoid with pregnancy, hernia, or uncontrolled high BP.'
    ),
  },

  // 3. Dhanurasana
  {
    id: 'dhanurasana',
    category: 'asanas',
    postureType: 'prone',
    name: en('Dhanurasana (Bow Pose)'),
    sanskritName: 'धनुरासन',
    difficulty: en('Intermediate · Deep Backbend'),
    imageKey: 'prone-dhanurasana',
    alignmentCue: en(
      'Keep knees no wider than hip-width, kick ankles gently back into hands rather than pulling hard with shoulders, and breathe smoothly on the belly.'
    ),
    what: en(
      "Deep prone backbend where hands hold the ankles, shaping the body like an archer's bow."
    ),
    whySummary: en(
      'Stretches the entire front body (chest, shoulders, hip flexors), massages abdominal digestive organs, and builds spinal flexibility.'
    ),
    benefits: enList([
      'Stretches the entire front body: chest, shoulders, thighs, and hip flexors.',
      'Massages abdominal digestive organs gently with each breath.',
      'Builds holistic spinal extension flexibility and vitality.',
    ]),
    howSteps: enList([
      'Lie prone.',
      'Bend knees and hold outer ankles with hands.',
      'Inhale, press ankles backward into hands to lift chest and thighs off the mat, balancing smoothly on the abdomen.',
    ]),
    targetBodyArea: en(
      'Abdomen, digestive organs, chest, shoulders, hip flexors, entire spine.'
    ),
    bestTimeAndDuration: en('Morning on an empty stomach (15–20 seconds, 2 rounds).'),
    whoShouldDo: en(
      'Intermediate practitioners seeking deep chest opening and digestive stimulation.'
    ),
    precautions: en(
      'Strictly avoid with pregnancy, hernia, high BP, heart disease, recent abdominal surgery, or acute lower-back/knee injury.'
    ),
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
