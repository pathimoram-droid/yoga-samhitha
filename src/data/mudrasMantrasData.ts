export interface HastaMudra {
  index: number;
  id: string;
  name: string;
  sanskritName: string;
  element: string;
  fingerMapping: string;
  meaning: string;
  purpose: string;
  benefits: string;
  technique: string;
  targetArea: string;
  suitableFor: string;
  notSuitableFor: string;
  pranayama: string;
  meditation: string;
}

export interface SacredMantra {
  index: number;
  id: string;
  name: string;
  sanskritText: string;
  transliteration: string;
  meaning: string;
  purpose: string;
  howToChant: string;
  recommendedCount: string;
  bestTime: string;
}

export interface ChannelMeta {
  name: string;
  handle: string;
  url: string;
  subscribeLabel: string;
}

export interface SoundscapeTrack {
  id: string;
  youtubeId: string;
  watchUrl: string;
  title: string;
  category: string;
  description: string;
}

export interface VideoLesson {
  id: string;
  youtubeId: string;
  watchUrl: string;
  title: string;
  category: string;
  description: string;
}

export interface AsanaCatalogItem {
  id: string;
  name: string;
  sanskritName: string;
  group: 'Standing' | 'Sitting' | 'Prone' | 'Supine';
  focus: string;
  steps: string[];
  benefit: string;
  caution: string;
}

export interface SuryaStep {
  step: number;
  pose: string;
  sanskrit: string;
  breath: 'Inhale' | 'Exhale' | 'Hold (Exhaled)';
  solarMantra: string;
  beejakshara: string;
  focus: string;
}

export interface ShatkarmaItem {
  id: string;
  index: number;
  name: string;
  sanskrit: string;
  subtypes: string;
  purpose: string;
  procedureSummary: string;
  precautions: string;
}

export interface PranayamaItem {
  id: string;
  index: number;
  name: string;
  sanskrit: string;
  thermalEffect: 'Balancing' | 'Cooling' | 'Warming';
  ratio: string;
  technique: string;
  benefits: string;
  cautions: string;
}

export const HASTA_MUDRAS_21: HastaMudra[] = [
  {
    index: 1, id: 'gyan', name: 'Gyan Mudra', sanskritName: 'ज्ञान मुद्रा',
    element: 'Air (Vayu) + Fire (Agni)', fingerMapping: 'Index tip touches thumb tip lightly',
    meaning: 'Seal of Wisdom & Knowledge',
    purpose: 'Deepen concentration, memory, and calm mental sharpness.',
    benefits: 'Eases insomnia, anxiety, and dullness; steadies meditative focus.',
    technique: 'Touch tips of thumb and index finger gently; extend other 3 fingers relaxed. Rest palms facing UP on knees.',
    targetArea: 'Pineal/pituitary awareness, nervous system, frontal focus.',
    suitableFor: 'Students, meditators, elders, everyone.',
    notSuitableFor: 'Avoid pressing fingers hard (keep contact soft).',
    pranayama: 'Nadi Shodhana, Anulom Vilom', meditation: 'Om / Silent Breath Meditation',
  },
  {
    index: 2, id: 'chin', name: 'Chin Mudra', sanskritName: 'चिन् मुद्रा',
    element: 'Air + Fire (Grounded)', fingerMapping: 'Index tip touches thumb tip, palms DOWN',
    meaning: 'Seal of Pure Consciousness',
    purpose: 'Channel awareness downward and inward with grounding steadiness.',
    benefits: 'Calms hyperactive thoughts and prepares steady diaphragmatic breath.',
    technique: 'Form gentle circle with thumb and index finger; turn palms facing DOWN softly over thighs or knees.',
    targetArea: 'Lower abdomen, grounding nervous pathways.',
    suitableFor: 'All practitioners, especially anxious or scattered minds.',
    notSuitableFor: 'None generally.',
    pranayama: 'Deep Abdominal Breathing, Ujjayi', meditation: 'So-Ham & Witness Meditation',
  },
  {
    index: 3, id: 'prana', name: 'Prana Mudra', sanskritName: 'प्राण मुद्रा',
    element: 'Earth + Water + Fire', fingerMapping: 'Ring & little finger tips touch thumb tip',
    meaning: 'Seal of Vital Life Force',
    purpose: 'Reawaken sluggish vitality, immunity, and eye clarity.',
    benefits: 'Reduces fatigue, leg cramps, and low stamina; nourishes ocular comfort.',
    technique: 'Join tips of ring and little fingers with thumb tip; keep index and middle fingers relaxed straight.',
    targetArea: 'Whole-body vitality, eyes, lower immune tone.',
    suitableFor: 'Fatigued individuals, low energy, morning practice.',
    notSuitableFor: 'Avoid late at night if feeling overly energized.',
    pranayama: 'Gentle Surya Bhedana / Full Yogic Breath', meditation: 'Golden Light Vitality Meditation',
  },
  {
    index: 4, id: 'apana', name: 'Apana Mudra', sanskritName: 'अपान मुद्रा',
    element: 'Space + Earth + Fire', fingerMapping: 'Middle & ring finger tips touch thumb tip',
    meaning: 'Seal of Downward Cleansing Energy',
    purpose: 'Support elimination, digestion, and urinary comfort.',
    benefits: 'Relieves bloating, constipation, menstrual stagnation, and restlessness.',
    technique: 'Bring tips of middle and ring fingers gently to thumb tip; extend index and little fingers softly.',
    targetArea: 'Digestive tract, colon, kidneys, pelvis.',
    suitableFor: 'Sluggish digestion, bloating, metabolic balance.',
    notSuitableFor: 'Avoid excess duration during early pregnancy without guidance.',
    pranayama: 'Slow Abdominal Exhale', meditation: 'Letting-Go Cleansing Awareness',
  },
  {
    index: 5, id: 'surya', name: 'Surya Mudra', sanskritName: 'सूर्य मुद्रा',
    element: 'Earth subdued by Fire', fingerMapping: 'Fold ring finger to thumb base; thumb presses lightly',
    meaning: 'Solar Seal of Agni (Metabolic Heat)',
    purpose: 'Stimulate warmth, digestion, and sluggish metabolism.',
    benefits: 'Supports weight management, cold intolerance, and slow thyroid energy.',
    technique: 'Bend ring finger gently inward touching base of thumb; press softly over its middle joint with thumb.',
    targetArea: 'Metabolism, thyroid/digestive fire, lipid balance.',
    suitableFor: 'Cold-prone constitution, obesity, lethargy.',
    notSuitableFor: 'Avoid in high fever, severe acidity, hyperthyroidism, or very hot summers.',
    pranayama: 'Gentle Ujjayi', meditation: 'Solar Warmth Navel Focus',
  },
  {
    index: 6, id: 'varun', name: 'Varun Mudra', sanskritName: 'वरुण मुद्रा',
    element: 'Water (Jala) + Fire', fingerMapping: 'Little finger tip touches thumb tip',
    meaning: 'Water Seal of Fluid Harmony',
    purpose: 'Balance bodily hydration, skin suppleness, and dry joints.',
    benefits: 'Soothes dry skin, hoarse throat, and dehydrated feeling alongside water intake.',
    technique: 'Touch tip of little finger softly to tip of thumb; extend remaining 3 fingers comfortably.',
    targetArea: 'Skin, blood fluidity, joints, salivary moisture.',
    suitableFor: 'Dry climates, hot summers, aging skin.',
    notSuitableFor: 'Limit duration in severe edema, acute fluid retention, or heavy wet cough.',
    pranayama: 'Shitali / Sitkari', meditation: 'Cool Tranquil Lake Visualization',
  },
  {
    index: 7, id: 'vayu', name: 'Vayu Mudra', sanskritName: 'वायु मुद्रा',
    element: 'Air subdued by Fire', fingerMapping: 'Fold index finger to thumb base; thumb presses lightly',
    meaning: 'Seal Balancing Excess Air (Vata)',
    purpose: 'Calm gas, tremors, restlessness, and dry joint aches.',
    benefits: 'Traditionally eases flatulence, neck/knee stiffness, and scattered anxiety.',
    technique: 'Curl index finger gently to base of thumb; place thumb lightly over its back knuckle.',
    targetArea: 'Gut motility, joints, nervous tremors.',
    suitableFor: 'Bloating, Vata restlessness, arthritic stiffness.',
    notSuitableFor: 'Discontinue once discomfort settles; do not overdo.',
    pranayama: 'Nadi Shodhana', meditation: 'Steady Grounding Breath',
  },
  {
    index: 8, id: 'shunya', name: 'Shunya Mudra', sanskritName: 'शून्य मुद्रा',
    element: 'Space (Akasha) subdued', fingerMapping: 'Fold middle finger to thumb base; thumb presses softly',
    meaning: 'Seal of Spacious Stillness',
    purpose: 'Soothe ear heaviness, motion uneasiness, and inner noise.',
    benefits: 'Supports ear balance comfort and calm listening awareness.',
    technique: 'Bend middle finger toward base of thumb and rest thumb lightly across it.',
    targetArea: 'Inner ear, auditory balance, jaw tension.',
    suitableFor: 'Temporary ear fullness, travel dizziness, noisy overwhelm.',
    notSuitableFor: 'Avoid practicing continuously while walking or driving.',
    pranayama: 'Soft Bhramari', meditation: 'Inner Silence (Nada) Awareness',
  },
  {
    index: 9, id: 'prithvi', name: 'Prithvi Mudra', sanskritName: 'पृथ्वी मुद्रा',
    element: 'Earth (Prithvi) + Fire', fingerMapping: 'Ring finger tip touches thumb tip',
    meaning: 'Earth Seal of Stability & Strength',
    purpose: 'Strengthen physical grounding, tissue recovery, and calm confidence.',
    benefits: 'Counters weakness, chronic fatigue, brittle stress, and ungrounded anxiety.',
    technique: 'Join ring finger tip cleanly with thumb tip; straighten other 3 fingers gently.',
    targetArea: 'Musculoskeletal endurance, hair/skin nourishment, root chakra.',
    suitableFor: 'Underweight fatigue, high stress, beginners.',
    notSuitableFor: 'Use moderately if seeking strict heat/weight reduction.',
    pranayama: 'Full Yogic Breath', meditation: 'Steady Mountain Grounding',
  },
  {
    index: 10, id: 'linga', name: 'Linga Mudra', sanskritName: 'लिङ्ग मुद्रा',
    element: 'Fire activation', fingerMapping: 'Interlock fingers, left thumb upright circled by right thumb & index',
    meaning: 'Seal of Upright Solar Energy',
    purpose: 'Generate internal warmth and clear stubborn cold congestion.',
    benefits: 'Supports bronchial mucus clearing during damp chilly weather.',
    technique: 'Clasp hands softly keeping left thumb pointing straight up; wrap right thumb and index finger softly around it.',
    targetArea: 'Lungs, core warmth, sinus immunity.',
    suitableFor: 'Cold winter mornings, sluggish phlegm, chilliness.',
    notSuitableFor: 'Avoid in high BP, fever, ulcers, acidity, or hot weather; drink water generously.',
    pranayama: 'Gentle Surya Bhedana', meditation: 'Inner Flame Focus',
  },
  {
    index: 11, id: 'rudra', name: 'Rudra Mudra', sanskritName: 'रुद्र मुद्रा',
    element: 'Fire + Air + Earth', fingerMapping: 'Index & ring finger tips touch thumb tip',
    meaning: 'Seal of Solar Plexus Steadiness',
    purpose: 'Focus willpower, steadiness, and clear grounded vitality.',
    benefits: 'Supports dizzy weakness, fatigue, and scattered mental drive.',
    technique: 'Lightly join tips of index and ring fingers with thumb tip; extend middle and little fingers comfortably.',
    targetArea: 'Manipura (navel center), cardiovascular steadiness, confidence.',
    suitableFor: 'Fatigue, public speaking poise, tired concentration.',
    notSuitableFor: 'Avoid excess if overly agitated or experiencing hot flashes.',
    pranayama: 'Balanced 4:4 Box Breath (gentle)', meditation: 'Solar Center Steadiness',
  },
  {
    index: 12, id: 'apan-vayu', name: 'Apan Vayu Mudra', sanskritName: 'अपान वायु मुद्रा',
    element: 'Air folded + Middle/Ring to Thumb', fingerMapping: 'Index folded to thumb base; middle & ring tips touch thumb tip',
    meaning: 'Hridaya / Heart-Balancing Mudra',
    purpose: 'Calms chest tightness, emotional heaviness, and nervous palpitation stress.',
    benefits: 'Traditionally revered as a soothing supportive mudra for calm blood pressure & gas relief.',
    technique: 'Fold index finger inward near thumb base; join tips of middle and ring fingers softly to thumb tip; little finger extended.',
    targetArea: 'Heart center (Anahata), arterial calmness, upper gastric relief.',
    suitableFor: 'High BP support, cardiac relaxation, anxious stress.',
    notSuitableFor: 'Never replaces emergency cardiac care — call emergency services for chest pain.',
    pranayama: 'Slow Soft Nadi Shodhana', meditation: 'Loving-Kindness Heart Breathing',
  },
  {
    index: 13, id: 'prana-vayu', name: 'Prana Vayu (Samana Variant)', sanskritName: 'प्राण वायु मुद्रा',
    element: 'Harmonized Five Elements', fingerMapping: 'All four fingertips gather softly touching thumb tip',
    meaning: 'Mukula / Unified Vital Energy Seal',
    purpose: 'Gather scattered energy to a calm unified point for restoration.',
    benefits: 'Soothes localized tension, mental scattering, and energetic depletion.',
    technique: 'Lightly bring all four fingertips together to meet the tip of the thumb like a soft closed lotus bud.',
    targetArea: 'Global meridian balance and breath awareness.',
    suitableFor: 'Restorative breaks, subtle energy centering.',
    notSuitableFor: 'None generally.',
    pranayama: 'Gentle Full Yogic Breath', meditation: 'Lotus Bud Centering',
  },
  {
    index: 14, id: 'garuda', name: 'Garuda Mudra', sanskritName: 'गरुड मुद्रा',
    element: 'Dynamic Winged Flow', fingerMapping: 'Cross palms facing body, hook thumbs, fan fingers like wings',
    meaning: 'Eagle Seal of Open Respiration',
    purpose: 'Expand rib cage circulation, uplift lethargy, and stimulate blood flow.',
    benefits: 'Eases menstrual discomfort, sluggish circulation, and chest fatigue.',
    technique: 'Place right hand over left across chest/navel, interlock thumbs softly, spread remaining fingers outward like wings.',
    targetArea: 'Chest, diaphragm, peripheral circulation.',
    suitableFor: 'Low energy, morning alertness, respiratory opening.',
    notSuitableFor: 'Use gently/avoid prolonged hold in uncontrolled high BP.',
    pranayama: 'Thoracic Opening Breath', meditation: 'Expansive Sky Awareness',
  },
  {
    index: 15, id: 'hakini', name: 'Hakini Mudra', sanskritName: 'हाकिनी मुद्रा',
    element: 'Five Elements Balanced', fingerMapping: 'All five fingertips of both hands touch gently symmetrically',
    meaning: 'Seal of Integrated Brain Clarity',
    purpose: 'Synchronize left-right hemisphere clarity, recall, and calm insight.',
    benefits: 'Enhances memory recall, deep study focus, and calm breathing pause.',
    technique: 'Rest fingertips of right hand lightly against corresponding fingertips of left hand at heart/throat level.',
    targetArea: 'Ajna Chakra, cerebral coordination, steady focus.',
    suitableFor: 'Students, speakers, thinkers, meditative study.',
    notSuitableFor: 'Keep elbows relaxed downward to avoid shoulder fatigue.',
    pranayama: 'Nadi Shodhana', meditation: 'Clear Brow-Center Awareness',
  },
  {
    index: 16, id: 'dhyana', name: 'Dhyana Mudra', sanskritName: 'ध्यान मुद्रा',
    element: 'Unified Stillness', fingerMapping: 'Right palm rests gently atop left palm in lap, thumbs lightly touching',
    meaning: 'Classical Meditation Seal',
    purpose: 'Create an uninterrupted bowl of stillness for deep absorption.',
    benefits: 'Promotes instant postural steadiness, deep serenity, and quiet inward drop.',
    technique: 'Cup hands in lap with right hand resting over left, palms upward, thumb tips kissing softly to form a calm oval.',
    targetArea: 'Mind stillness, pelvic grounding, entire subtle field.',
    suitableFor: 'All seated meditation practices.',
    notSuitableFor: 'Support forearms on a folded cushion if shoulders slump.',
    pranayama: 'Natural Unforced Breath Observation', meditation: 'Vipassana / Silent Dhyana',
  },
  {
    index: 17, id: 'anjali', name: 'Anjali Mudra', sanskritName: 'अञ्जलि मुद्रा',
    element: 'Heart Integration', fingerMapping: 'Both palms join softly flat at sternum center',
    meaning: 'Seal of Reverent Greeting & Balance',
    purpose: 'Center attention, honor humility, and unite left/right hemispheres.',
    benefits: 'Lowers anxious urgency immediately and softens wrist/forearm stiffness.',
    technique: 'Bring palms cleanly together in front of the heart center, fingers pointing gently upward, thumbs resting near sternum.',
    targetArea: 'Heart center, wrists, balanced posture.',
    suitableFor: 'Opening/closing invocations, prayer, gratitude pauses.',
    notSuitableFor: 'Ease wrist pressure if experiencing acute carpal tunnel flare.',
    pranayama: 'Om Chanting', meditation: 'Gratitude & Bhakti Reflection',
  },
  {
    index: 18, id: 'kubera', name: 'Kubera Mudra', sanskritName: 'कुबेर मुद्रा',
    element: 'Focused Intent', fingerMapping: 'Thumb, index & middle tips meet; ring & little curl into palm',
    meaning: 'Seal of Clear Directed Intention (Sankalpa)',
    purpose: 'Direct mental clarity calmly toward constructive positive goals.',
    benefits: 'Supports sinus clarity and grounded goal-oriented focus.',
    technique: 'Join tips of thumb, index, and middle fingers gently; fold ring and little fingers smoothly inward to palm.',
    targetArea: 'Sinus passages, prefrontal focus clarity.',
    suitableFor: 'Setting daily positive Sankalpa & focused study.',
    notSuitableFor: 'Avoid obsessive greedy attachment; pair with Karma Yoga humility.',
    pranayama: 'Slow Grounded Inhale/Exhale', meditation: 'Positive Resolve (Sankalpa) Pause',
  },
  {
    index: 19, id: 'matsya', name: 'Matsya Mudra', sanskritName: 'मत्स्य मुद्रा',
    element: 'Fluid Grace', fingerMapping: 'Place right hand over back of left; extend thumbs outward like fins',
    meaning: 'Fish Seal of Adaptive Calm',
    purpose: 'Encourage fluid emotional adaptability and gentle joint ease.',
    benefits: 'Eases rigidity in shoulders/neck and supports calm flow during change.',
    technique: 'Rest right palm softly over the back of left hand; extend thumbs gracefully outward rotating gently like breathing fins.',
    targetArea: 'Thoracic mobility, lymphatic flow, emotional ease.',
    suitableFor: 'Gentle restorative flow, stressful transitions.',
    notSuitableFor: 'None generally.',
    pranayama: 'Smooth Wave Breath', meditation: 'Fluid Ocean Stillness',
  },
  {
    index: 20, id: 'shankh', name: 'Shankh Mudra', sanskritName: 'शङ्ख मुद्रा',
    element: 'Sacred Resonance', fingerMapping: 'Wrap fingers of right hand around left thumb like a conch shell',
    meaning: 'Conch Shell Seal of Clear Voice',
    purpose: 'Harmonize throat chakra (Vishuddha), vocal resonance, and calm speaking.',
    benefits: 'Supports clear unstrained voice, gentle throat relief, and calm breath rhythm.',
    technique: 'Encircle left thumb lightly with fingers of right hand; bring right thumb gently to touch left fingertips.',
    targetArea: 'Throat, vocal cords, thyroid awareness, lungs.',
    suitableFor: 'Teachers, singers, chant practitioners, shy speakers.',
    notSuitableFor: 'None generally.',
    pranayama: 'Ujjayi & Om Chanting', meditation: 'Sacred Conch Sound Visualization',
  },
  {
    index: 21, id: 'buddhi', name: 'Buddhi Mudra', sanskritName: 'बुद्धि मुद्रा',
    element: 'Water + Fire Clarity', fingerMapping: 'Tip of little finger meets tip of thumb cleanly',
    meaning: 'Seal of Lucid Communication & Intuition',
    purpose: 'Sharpen clear calm speech, intuitive listening, and fluid adaptability.',
    benefits: 'Reduces mental fog during conversations and balances dry inner heat.',
    technique: 'Lightly join tips of little finger and thumb keeping other fingers smoothly open; rest hands comfortably upward.',
    targetArea: 'Throat, clarity of communication, hydration harmony.',
    suitableFor: 'Writers, educators, communicators, reflective dialogue.',
    notSuitableFor: 'Limit duration during heavy phlegm/water retention states.',
    pranayama: 'Calm Even Breath', meditation: 'Intuitive Quiet Listening',
  },
];

export const SACRED_MANTRAS_10: SacredMantra[] = [
  {
    index: 1, id: 'gayatri', name: 'Gayatri Mantra',
    sanskritText: 'ॐ भूर्भुवः स्वः। तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि। धियो यो नः प्रचोदयात्॥',
    transliteration: 'Om Bhur Bhuvah Svah | Tat Savitur Varenyam | Bhargo Devasya Dhimahi | Dhiyo Yo Nah Prachodayat ||',
    meaning: 'We meditate upon the radiant spiritual splendor of the divine Sun; may that illuminating wisdom inspire and guide our intellect.',
    purpose: 'Awakens mental clarity, discernment, concentration, and serene morning focus.',
    howToChant: 'Sit upright facing east in Sukhasana. Take 3 calm breaths and recite steadily at a slow unhurried pace pausing cleanly at each line.',
    recommendedCount: '108 times (or 11 / 21 daily)',
    bestTime: 'Sunrise (Brahma Muhurta) & Dusk (Sandhya)',
  },
  {
    index: 2, id: 'maha-mrityunjaya', name: 'Maha Mrityunjaya Mantra',
    sanskritText: 'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्। उर्वारुकमिव बन्धनान् मृत्योर्मुक्षीय मामृतात्॥',
    transliteration: 'Om Tryambakam Yajamahe Sugandhim Pushtivardhanam | Urvarukamiva Bandhanan Mrityor Mukshiya Maamritat ||',
    meaning: 'We honor the Three-Eyed One who nourishes all beings; like a ripe cucumber released effortlessly from its vine, may we be freed from fear toward immortality.',
    purpose: 'Cultivates deep healing resilience, courage during illness, and calm acceptance.',
    howToChant: 'Chant gently in a deep reassuring tone feeling vibration softly across chest and crown.',
    recommendedCount: '108 times (or 11 times for recovery calm)',
    bestTime: 'Morning, evening, or quiet bedside calm',
  },
  {
    index: 3, id: 'om-namah-shivaya', name: 'Om Namah Shivaya (Panchakshara)',
    sanskritText: 'ॐ नमः शिवाय',
    transliteration: 'Om Namah Shivaya',
    meaning: 'I bow to the auspicious inner stillness and supreme conscious awareness within all.',
    purpose: 'Harmonizes the five elements (Earth, Water, Fire, Air, Space) and settles emotional turbulence.',
    howToChant: 'Inhale gently, exhale whispering or chanting smoothly on one unbroken breath per repetition.',
    recommendedCount: '108 times',
    bestTime: 'Dawn, dusk, or peaceful quiet pause',
  },
  {
    index: 4, id: 'om-mani-padme-hum', name: 'Om Mani Padme Hum',
    sanskritText: 'ॐ मणि पद्मे हूँ',
    transliteration: 'Om Mani Padme Hum',
    meaning: 'Honor the luminous jewel of compassion resting inside the open lotus of the heart.',
    purpose: 'Deepens unconditional compassion, forgiveness, and gentle soothing of grief or anger.',
    howToChant: 'Rest palms in Anjali or Dhyana Mudra and chant melodiously softening the heart center.',
    recommendedCount: '108 times',
    bestTime: 'Anytime emotional calm is needed',
  },
  {
    index: 5, id: 'saraswati', name: 'Saraswati Vandana',
    sanskritText: 'ॐ ऐं सरस्वत्यै नमः',
    transliteration: 'Om Aim Saraswatyai Namah',
    meaning: 'Salutations to Saraswati, the pure radiant stream of learning, music, arts, and lucid intellect.',
    purpose: 'Supports students, teachers, creative insight, and clear speech.',
    howToChant: 'Begin study sessions seated neatly in Gyan or Hakini Mudra repeating smoothly.',
    recommendedCount: '108 times (or 9 times before study)',
    bestTime: 'Early morning prior to learning',
  },
  {
    index: 6, id: 'lakshmi', name: 'Lakshmi Mantra',
    sanskritText: 'ॐ श्रीं महालक्ष्म्यै नमः',
    transliteration: 'Om Shrim Mahalakshmyai Namah',
    meaning: 'Salutations to Mahalakshmi, embodying abundance, auspicious grace, balance, and gratitude.',
    purpose: 'Invites contentment, generosity, ethical prosperity, and peaceful household harmony.',
    howToChant: 'Recite softly with clean serene posture cultivating genuine gratitude.',
    recommendedCount: '108 times',
    bestTime: 'Dawn or Friday evening lamp-lighting',
  },
  {
    index: 7, id: 'shanti-mantra', name: 'Shanti Mantra (Universal Peace)',
    sanskritText: 'ॐ सर्वे भवन्तु सुखिनः। सर्वे सन्तु निरामयाः। सर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत्॥ ॐ शान्तिः शान्तिः शान्तिः॥',
    transliteration: 'Om Sarve Bhavantu Sukhinah | Sarve Santu Niramayah | Sarve Bhadrani Pashyantu Ma Kashchid Duhkhabhag Bhavet || Om Shantih Shantih Shantih ||',
    meaning: 'May all beings everywhere be happy; may all be free from illness; may all see goodness and none suffer sorrow. Peace, peace, peace.',
    purpose: 'Traditional closing invocation radiating universal goodwill and collective serenity.',
    howToChant: 'Chant gently together in chorus at the end of every yoga or meditation session.',
    recommendedCount: '3 times closing (or 108 for peace)',
    bestTime: 'Closing every daily yoga practice',
  },
  {
    index: 8, id: 'hanuman-chalisa', name: 'Hanuman Chalisa (Opening Invocation)',
    sanskritText: 'बुद्धिहीन तनु जानिके, सुमिरौं पवन-कुमार। बल बुधि बिद्या देहु मोहिं, हरहु कलेस बिकार॥',
    transliteration: 'Buddhihina Tanu Janike, Sumirau Pavana-Kumara | Bala Budhi Bidya Dehu Mohi, Harahu Kalesa Bikara ||',
    meaning: 'Recognizing my own limitations, I remember the courageous son of the Wind; grant me strength, wisdom, clarity, and lift away inner afflictions.',
    purpose: 'Instills steady courage, humble devotion, physical vitality, and freedom from fear.',
    howToChant: 'Recite rhythmically at an even devotional tempo maintaining serene breathing.',
    recommendedCount: '1 full recitation (or 108 key doha repetitions)',
    bestTime: 'Morning or Tuesday/Saturday evening',
  },
  {
    index: 9, id: 'om-chanting', name: 'Pranava Om Chanting (A-U-M)',
    sanskritText: 'ॐ (अ - उ - म्)',
    transliteration: 'Aaa — Uuu — Mmm (followed by quiet silence)',
    meaning: 'Universal primordial sound encompassing waking (A), dreaming (U), deep sleep (M), and serene pure awareness (Silence).',
    purpose: 'Fastest direct acoustic tool calming the vagus nerve and uniting body, breath, and mind.',
    howToChant: 'Inhale gently expanding abdomen. Sound A (belly), U (chest), M (cranium humming) in smooth continuous flow fading into silent pause.',
    recommendedCount: '21 or 108 rounds',
    bestTime: 'Opening and closing every sadhana',
  },
  {
    index: 10, id: 'vishnu-mantra', name: 'Vishnu Mantra (Namo Bhagavate)',
    sanskritText: 'ॐ नमो भगवते वासुदेवाय',
    transliteration: 'Om Namo Bhagavate Vasudevaya',
    meaning: 'I offer reverent salutations to the all-pervading sustaining harmony dwelling in all beings.',
    purpose: 'Cultivates steady preservation, calm protection, equanimity, and peaceful surrender.',
    howToChant: 'Sit upright in quiet stillness counting evenly along a 108-bead rudraksha or tulsi mala.',
    recommendedCount: '108 times',
    bestTime: 'Morning or tranquil twilight',
  },
];

export const YOUTUBE_CHANNELS: Record<'en' | 'te' | 'hi', ChannelMeta> = {
  en: {
    name: 'YOGA SAMHITHA AI STUDIO',
    handle: '@YogaSamhithaAIStudio',
    url: 'https://www.youtube.com/@YogaSamhithaAIStudio',
    subscribeLabel: 'Subscribe on YouTube',
  },
  te: {
    name: 'YOGA SAMHITHA',
    handle: '@yogasamhita',
    url: 'https://www.youtube.com/@yogasamhita',
    subscribeLabel: 'యూట్యూబ్‌లో సబ్‌స్క్రైబ్ చేయండి',
  },
  hi: {
    name: 'YOGA SAMHITHA AI STUDIO',
    handle: '@YogaSamhithaAIStudio',
    url: 'https://www.youtube.com/@YogaSamhithaAIStudio',
    subscribeLabel: 'यूट्यूब पर सब्सक्राइब करें',
  },
};

export const HEALING_SOUNDSCAPES_BY_LANG: Record<'en' | 'te' | 'hi', SoundscapeTrack[]> = {
  en: [
    {
      id: 'en-snd-1',
      youtubeId: 'dzdYdRwmFdY',
      watchUrl: 'https://youtu.be/dzdYdRwmFdY',
      title: 'Deep Sleep Meditation | Relaxing Blue Cosmic Sleep (15 Min)',
      category: 'Deep Sleep',
      description: 'Peaceful 15-minute ambient cosmic soundscape crafted for deep nighttime relaxation and restful sleep.',
    },
    {
      id: 'en-snd-2',
      youtubeId: 'taTV8tGotTU',
      watchUrl: 'https://youtu.be/taTV8tGotTU',
      title: 'Relaxing Rain Sounds with Wind Chimes & Buddha Meditation',
      category: 'Nature Sound',
      description: 'Gentle rain showers paired with soft wind chimes supporting quiet pranayama and stress relief.',
    },
    {
      id: 'en-snd-3',
      youtubeId: '9ROVhlcg0o8',
      watchUrl: 'https://youtu.be/9ROVhlcg0o8',
      title: '15-Minute OM Meditation for Inner Peace | Morning Meditation',
      category: 'OM Meditation',
      description: 'Resonant morning OM chanting guiding steady breath rhythm and calm mental clarity.',
    },
    {
      id: 'en-snd-4',
      youtubeId: 'azAbt1UT9Bg',
      watchUrl: 'https://youtu.be/azAbt1UT9Bg',
      title: 'Relaxing Nature OM Chanting | Deep Om Mantra Meditation',
      category: 'OM Chanting',
      description: 'Sacred OM mantra vibrations blended with tranquil natural ambience for positive energy.',
    },
    {
      id: 'en-snd-5',
      youtubeId: 'wyo90PDEn44',
      watchUrl: 'https://youtu.be/wyo90PDEn44',
      title: 'Relaxing Sleep | Buddha Temple, Bamboo Water & Morning Mist',
      category: 'Temple & Water',
      description: 'Soothing bamboo water flow and temple stillness ideal for Yoga Nidra and restorative rest.',
    },
  ],
  hi: [
    {
      id: 'hi-snd-1',
      youtubeId: 'dzdYdRwmFdY',
      watchUrl: 'https://youtu.be/dzdYdRwmFdY',
      title: 'गहरी नींद ध्यान | शांत कॉस्मिक स्लीप (15 मिनट)',
      category: 'गहरी नींद',
      description: 'रात्रि के गहरे विश्राम और सुकून भरी नींद के लिए तैयार 15 मिनट का शांत साउंडस्केप।',
    },
    {
      id: 'hi-snd-2',
      youtubeId: 'taTV8tGotTU',
      watchUrl: 'https://youtu.be/taTV8tGotTU',
      title: 'बारिश की शांत ध्वनि, विंड चाइम्स एवं बुद्ध ध्यान',
      category: 'प्रकृति ध्वनि',
      description: 'प्राणायाम और तनाव मुक्ति में सहायक कोमल वर्षा एवं विंड चाइम्स की ध्वनि।',
    },
    {
      id: 'hi-snd-3',
      youtubeId: '9ROVhlcg0o8',
      watchUrl: 'https://youtu.be/9ROVhlcg0o8',
      title: 'आंतरिक शांति हेतु 15-मिनट ॐ ध्यान | प्रातः ध्यान',
      category: 'ॐ ध्यान',
      description: 'स्थिर श्वास लय और मानसिक स्पष्टता के लिए गुंजायमान प्रातःकालीन ॐ जप।',
    },
    {
      id: 'hi-snd-4',
      youtubeId: 'azAbt1UT9Bg',
      watchUrl: 'https://youtu.be/azAbt1UT9Bg',
      title: 'प्रकृति के साथ ॐ मंत्र उच्चारण | गहरा ध्यान',
      category: 'ॐ उच्चारण',
      description: 'सकारात्मक ऊर्जा हेतु शांत प्रकृति के साथ पवित्र ॐ मंत्र कंपन।',
    },
    {
      id: 'hi-snd-5',
      youtubeId: 'wyo90PDEn44',
      watchUrl: 'https://youtu.be/wyo90PDEn44',
      title: 'शांत निद्रा | मंदिर परिसर, बांस जल प्रवाह एवं प्रभात धुंध',
      category: 'मंदिर एवं जल',
      description: 'योग निद्रा और गहरे विश्राम के लिए अत्यंत अनुकूल मंदिर एवं जल प्रवाह की ध्वनि।',
    },
  ],
  te: [
    {
      id: 'te-snd-1',
      youtubeId: 'n4rjz9E2CJ0',
      watchUrl: 'https://youtu.be/n4rjz9E2CJ0',
      title: 'How Om Chanting Instantly Calms Your Nervous System | Vagus Nerve & Stress Relief',
      category: 'ఓం & నాడీ వ్యవస్థ',
      description: 'వేగస్ నాడిని శాంతింపజేసి ఒత్తిడిని తగ్గించే ప్రశాంత ఓంకార నాద తరంగాలు.',
    },
    {
      id: 'te-snd-2',
      youtubeId: 'oEGGZaQcB88',
      watchUrl: 'https://youtu.be/oEGGZaQcB88',
      title: '15-Minute OM Meditation for Inner Peace | Relaxing Nature Meditation',
      category: 'ఓం ధ్యానం',
      description: 'అంతర్గత సమతుల్యత మరియు మనశ్శాంతి కోసం 15 నిమిషాల ప్రకృతి ఓంకార ధ్యానం.',
    },
    {
      id: 'te-snd-3',
      youtubeId: 'rwXuQgZHp68',
      watchUrl: 'https://youtu.be/rwXuQgZHp68',
      title: 'AUM OM Chanting | Universal Mantra for Peace & Positive Energy',
      category: 'ఓం మంత్రం',
      description: 'నిత్య ధ్యానం మరియు సానుకూల శక్తి కోసం విశ్వవ్యాప్త ఓం మంత్ర జపం.',
    },
    {
      id: 'te-snd-4',
      youtubeId: 'XHpleqJQ91U',
      watchUrl: 'https://youtu.be/XHpleqJQ91U',
      title: 'Relaxing Nature Mantra | Water Fountain Sounds for Sleep & Stress Relief',
      category: 'ప్రకృతి జల నాదం',
      description: 'మంచి నిద్ర మరియు ప్రశాంత అధ్యయనం కోసం జలపాత/ఫౌంటైన్ ప్రకృతి ధ్వనులు.',
    },
    {
      id: 'te-snd-5',
      youtubeId: '0_ECRVisIKs',
      watchUrl: 'https://youtu.be/0_ECRVisIKs',
      title: 'Vamshi Venu Nadam | Calm Krishna Flute Music',
      category: 'భక్తి వేణు నాదం',
      description: 'మనస్సును ప్రశాంతపరిచి కృతజ్ఞతా భావాన్ని పెంచే మధుర కృష్ణ వేణు గానం.',
    },
    {
      id: 'te-snd-6',
      youtubeId: '1KMnZmej6s0',
      watchUrl: 'https://youtu.be/1KMnZmej6s0',
      title: 'AUM Chanting | Divine OM Mantra & Benefits of OM Meditation',
      category: 'ఓం ధ్యానం',
      description: 'ఓంకార జప ప్రయోజనాలతో కూడిన దివ్య ప్రణవ నాద ధ్యానం.',
    },
  ],
};

export const VIDEO_LESSONS_BY_LANG: Record<'en' | 'te' | 'hi', VideoLesson[]> = {
  en: [
    {
      id: 'en-vid-1',
      youtubeId: 'D0JXDOlcqjc',
      watchUrl: 'https://youtu.be/D0JXDOlcqjc',
      title: 'Relaxing Bed Yoga | Gentle Stretches for Full Body Relaxation',
      category: 'Restorative Practice',
      description: 'Gentle guided stretches designed to release tension and unwind comfortably for full body relaxation.',
    },
    {
      id: 'en-vid-2',
      youtubeId: 'NkEJ2FcT89k',
      watchUrl: 'https://youtu.be/NkEJ2FcT89k',
      title: '20-Minute Guided Yoga Meditation for Deep Relaxation & Inner Peace',
      category: 'Guided Meditation',
      description: 'Calm 20-minute guided meditation session cultivating deep stillness and restorative peace.',
    },
    {
      id: 'en-vid-3',
      youtubeId: 'RHaR2zK_6Eo',
      watchUrl: 'https://youtu.be/RHaR2zK_6Eo',
      title: 'Stress and the Mind: How Yoga Calms the Mind & Reduces Stress',
      category: 'Yoga Psychology',
      description: 'Clear educational breakdown of how classical yoga practices settle mental stress and reactivity.',
    },
    {
      id: 'en-vid-4',
      youtubeId: '_RAaJZBCqGI',
      watchUrl: 'https://youtu.be/_RAaJZBCqGI',
      title: 'Mental Health & Yoga | How Yoga Calms the Mind',
      category: 'Mental Wellness',
      description: 'Practical perspective on emotional steadiness, mindful breathing, and mental health through Yoga.',
    },
  ],
  hi: [
    {
      id: 'hi-vid-1',
      youtubeId: 'D0JXDOlcqjc',
      watchUrl: 'https://youtu.be/D0JXDOlcqjc',
      title: 'आरामदायक बेड योगा | पूरे शरीर के विश्राम हेतु कोमल अभ्यास',
      category: 'विश्राम अभ्यास',
      description: 'शरीर की थकान और तनाव दूर करने के लिए सरल एवं कोमल मार्गदर्शित स्ट्रेच।',
    },
    {
      id: 'hi-vid-2',
      youtubeId: 'NkEJ2FcT89k',
      watchUrl: 'https://youtu.be/NkEJ2FcT89k',
      title: 'गहरे विश्राम एवं आंतरिक शांति हेतु 20-मिनट मार्गदर्शित ध्यान',
      category: 'मार्गदर्शित ध्यान',
      description: 'गहरी स्थिरता और मानसिक शांति विकसित करने वाला 20 मिनट का शांत ध्यान सत्र।',
    },
    {
      id: 'hi-vid-3',
      youtubeId: 'RHaR2zK_6Eo',
      watchUrl: 'https://youtu.be/RHaR2zK_6Eo',
      title: 'तनाव और मन: योग मन को शांत कर तनाव कैसे कम करता है',
      category: 'योग मनोविज्ञान',
      description: 'शास्त्रीय योग अभ्यास मानसिक तनाव और चंचलता को कैसे शांत करते हैं, इसका सरल शैक्षिक विश्लेषण।',
    },
    {
      id: 'hi-vid-4',
      youtubeId: '_RAaJZBCqGI',
      watchUrl: 'https://youtu.be/_RAaJZBCqGI',
      title: 'मानसिक स्वास्थ्य एवं योग | योग से मन की शांति',
      category: 'मानसिक कल्याण',
      description: 'योग एवं सचेत श्वास द्वारा भावनात्मक स्थिरता और मानसिक स्वास्थ्य का व्यावहारिक दृष्टिकोण।',
    },
  ],
  te: [
    {
      id: 'te-vid-1',
      youtubeId: 'Bde9gyYxKRQ',
      watchUrl: 'https://youtu.be/Bde9gyYxKRQ',
      title: 'శరీరానికి బలం ఇస్తుందా? | Does Yoga Build Strength?',
      category: 'బలం & స్థిరత్వం',
      description: 'యోగా ద్వారా శారీరక బలం, స్థిరత్వం మరియు ఆరోగ్యకరమైన జీవనశైలి ఎలా పెరుగుతాయో తెలుసుకోండి.',
    },
    {
      id: 'te-vid-2',
      youtubeId: 'NmVlZZdP1V4',
      watchUrl: 'https://youtu.be/NmVlZZdP1V4',
      title: 'శ్వాస ఆరోగ్యం మరియు యోగా | ప్రాణాయామం అంటే ఏమిటి?',
      category: 'శ్వాసకోశ ఆరోగ్యం',
      description: 'ప్రాణాయామం ప్రాముఖ్యత మరియు శ్వాసకోశ ఆరోగ్యాన్ని మెరుగుపరిచే యోగ సాధనపై అవగాహన.',
    },
    {
      id: 'te-vid-3',
      youtubeId: '7-o9wcIj09c',
      watchUrl: 'https://youtu.be/7-o9wcIj09c',
      title: 'యోగ అంటే ఇదేనా? | సంపూర్ణ ఆరోగ్య సాధన',
      category: 'సంపూర్ణ ఆరోగ్యం',
      description: 'యోగా, ధ్యానం, ప్రకృతి మరియు సంపూర్ణ ఆరోగ్యకరమైన జీవనశైలిపై సమగ్ర విశ్లేషణ.',
    },
    {
      id: 'te-vid-4',
      youtubeId: 'lc0wYfPdnrE',
      watchUrl: 'https://youtu.be/lc0wYfPdnrE',
      title: 'యోగం అంటే ఏమిటి? “యోగ” పదానికి అసలు అర్థం ఏమిటి?',
      category: 'యోగ తత్వశాస్త్రం',
      description: '“యోగ” శబ్దం యొక్క అసలు అర్థం మరియు దాని అంతరంగ ప్రయోజనాన్ని సులభమైన తెలుగులో తెలుసుకోండి.',
    },
    {
      id: 'te-vid-5',
      youtubeId: 'EnsXGaDDUsk',
      watchUrl: 'https://youtu.be/EnsXGaDDUsk',
      title: 'మానసిక ఆరోగ్యం మరియు యోగా | Mental Health & Yoga',
      category: 'మానసిక ఆరోగ్యం',
      description: 'ఒత్తిడిని తగ్గించి మానసిక ప్రశాంతతను పెంచే యోగ మరియు ధ్యాన మార్గదర్శకం.',
    },
  ],
};

export const SURYA_NAMASKARA_STEPS: SuryaStep[] = [
  { step: 1, pose: 'Pranamasana (Prayer Pose)', sanskrit: 'प्रणामासन', breath: 'Exhale', solarMantra: 'Om Mitraya Namah', beejakshara: 'Om Hram', focus: 'Heart center (Anahata)' },
  { step: 2, pose: 'Hasta Uttanasana (Raised Arms)', sanskrit: 'हस्त उत्तानासन', breath: 'Inhale', solarMantra: 'Om Ravaye Namah', beejakshara: 'Om Hrim', focus: 'Throat center (Vishuddha)' },
  { step: 3, pose: 'Padahastasana (Hand to Foot)', sanskrit: 'पादहस्तासन', breath: 'Exhale', solarMantra: 'Om Suryaya Namah', beejakshara: 'Om Hrum', focus: 'Base spine (Swadhisthana)' },
  { step: 4, pose: 'Ashwa Sanchalanasana (Equestrian, Right)', sanskrit: 'अश्व सञ्चालनासन', breath: 'Inhale', solarMantra: 'Om Bhanave Namah', beejakshara: 'Om Hraim', focus: 'Brow center (Ajna)' },
  { step: 5, pose: 'Parvatasana (Mountain Pose)', sanskrit: 'पर्वतासन', breath: 'Exhale', solarMantra: 'Om Khagaya Namah', beejakshara: 'Om Hraum', focus: 'Throat center (Vishuddha)' },
  { step: 6, pose: 'Ashtanga Namaskara (Eight-Limbed Bow)', sanskrit: 'अष्टाङ्ग नमस्कार', breath: 'Hold (Exhaled)', solarMantra: 'Om Pushne Namah', beejakshara: 'Om Hrah', focus: 'Navel center (Manipura)' },
  { step: 7, pose: 'Bhujangasana (Cobra Pose)', sanskrit: 'भुजङ्गासन', breath: 'Inhale', solarMantra: 'Om Hiranyagarbhaya Namah', beejakshara: 'Om Hram', focus: 'Base spine (Swadhisthana)' },
  { step: 8, pose: 'Parvatasana (Mountain Pose)', sanskrit: 'पर्वतासन', breath: 'Exhale', solarMantra: 'Om Marichaye Namah', beejakshara: 'Om Hrim', focus: 'Throat center (Vishuddha)' },
  { step: 9, pose: 'Ashwa Sanchalanasana (Equestrian, Left)', sanskrit: 'अश्व सञ्चालनासन', breath: 'Inhale', solarMantra: 'Om Adityaya Namah', beejakshara: 'Om Hrum', focus: 'Brow center (Ajna)' },
  { step: 10, pose: 'Padahastasana (Hand to Foot)', sanskrit: 'पादहस्तासन', breath: 'Exhale', solarMantra: 'Om Savitre Namah', beejakshara: 'Om Hraim', focus: 'Base spine (Swadhisthana)' },
  { step: 11, pose: 'Hasta Uttanasana (Raised Arms)', sanskrit: 'हस्त उत्तानासन', breath: 'Inhale', solarMantra: 'Om Arkaya Namah', beejakshara: 'Om Hraum', focus: 'Throat center (Vishuddha)' },
  { step: 12, pose: 'Pranamasana (Prayer Pose)', sanskrit: 'प्रणामासन', breath: 'Exhale', solarMantra: 'Om Bhaskaraya Namah', beejakshara: 'Om Hrah', focus: 'Heart center (Anahata)' },
];

export const ASANA_CATALOG: AsanaCatalogItem[] = [
  { id: 'tadasana', name: 'Tadasana (Mountain Pose)', sanskritName: 'ताडासन', group: 'Standing', focus: 'Posture & Axial Alignment', steps: ['Stand feet grounded together or hip-width.', 'Engage thighs softly and lengthen spine through crown.', 'Broaden collarbones resting gaze steadily ahead.'], benefit: 'Improves balance, posture, and calm grounding.', caution: 'Keep feet wider if dizzy.' },
  { id: 'vrikshasana', name: 'Vrikshasana (Tree Pose)', sanskritName: 'वृक्षासन', group: 'Standing', focus: 'Balance & Focus', steps: ['Shift weight to left foot; place right sole on inner calf or thigh (avoid knee joint).', 'Join palms softly at heart or overhead.', 'Fix steady gaze (Drishti) at eye level for 5 breaths.'], benefit: 'Builds ankle strength, hip openness, and steadiness of mind.', caution: 'Use wall fingertip touch if unsteady.' },
  { id: 'trikonasana', name: 'Trikonasana (Triangle Pose)', sanskritName: 'त्रिकोणासन', group: 'Standing', focus: 'Lateral Flexibility', steps: ['Step wide, right foot out 90°.', 'Hinge sideways lengthening right waist; hand on shin/block.', 'Extend left arm upward breathing steadily into chest.'], benefit: 'Tones legs, obliques, and opens thoracic ribs.', caution: 'Look sideways or down if neck feels strained.' },
  { id: 'vajrasana', name: 'Vajrasana (Thunderbolt)', sanskritName: 'वज्रासन', group: 'Sitting', focus: 'Digestion & Spine', steps: ['Kneel sitting back gently between heels.', 'Rest palms down on thighs keeping spine upright.'], benefit: 'Aids digestion safely right after meals.', caution: 'Support ankles/knees with folded blanket if stiff.' },
  { id: 'ardha-matsyendrasana', name: 'Ardha Matsyendrasana', sanskritName: 'अर्ध मत्स्येन्द्रासन', group: 'Sitting', focus: 'Spinal Mobility', steps: ['Bend right knee placing foot beside left outer thigh.', 'Inhale tall; exhale twisting gently right hugging knee.', 'Repeat symmetrically left.'], benefit: 'Enhances spinal rotation and abdominal circulation.', caution: 'Avoid deep forceful twists in acute slip disc.' },
  { id: 'baddha-konasana', name: 'Baddha Konasana (Butterfly)', sanskritName: 'बद्धकोणासन', group: 'Sitting', focus: 'Pelvic Opening', steps: ['Join soles of feet sitting tall on sit-bones.', 'Support outer knees with cushions if elevated.', 'Breathe gently into inner thighs.'], benefit: 'Promotes pelvic circulation and hip flexibility.', caution: 'Never bounce knees forcefully.' },
  { id: 'bhujangasana', name: 'Bhujangasana (Cobra)', sanskritName: 'भुजङ्गासन', group: 'Prone', focus: 'Chest Expansion', steps: ['Lie prone, palms under shoulders.', 'Inhale lifting chest smoothly keeping lower ribs grounded.', 'Keep elbows gently hugged to ribs.'], benefit: 'Relieves rounded back and supports lung capacity.', caution: 'Avoid jamming lower back or acute hernia.' },
  { id: 'shalabhasana', name: 'Shalabhasana (Locust)', sanskritName: 'शलभासन', group: 'Prone', focus: 'Back Strengthening', steps: ['Lie prone hands softly beneath thighs.', 'Inhale lifting legs slightly keeping knees straight.', 'Lower smoothly with exhale.'], benefit: 'Strengthens lumbar erectors and glutes.', caution: 'Use single-leg variation if back feels tight.' },
  { id: 'setu-bandhasana', name: 'Setu Bandhasana (Bridge)', sanskritName: 'सेतु बन्धासन', group: 'Supine', focus: 'Spine & Thyroid', steps: ['Lie supine knees bent, feet grounded hip-width.', 'Inhale lifting hips smoothly keeping thighs parallel.', 'Breathe evenly before lowering gently.'], benefit: 'Strengthens glutes, gently stimulates throat & chest.', caution: 'Avoid turning head side-to-side while lifted.' },
  { id: 'pawanmuktasana', name: 'Pawanmuktasana', sanskritName: 'पवनमुक्तासन', group: 'Supine', focus: 'Digestive Release', steps: ['Hug knees gently toward abdomen lying supine.', 'Relax shoulders wide and breathe softly.', 'Hold 5–8 quiet breaths.'], benefit: 'Releases trapped gas and relaxes lumbar spine.', caution: 'Keep head grounded if cervical pain exists.' },
  { id: 'shavasana', name: 'Shavasana (Corpse Pose)', sanskritName: 'शवासन', group: 'Supine', focus: 'Complete Restoration', steps: ['Lie flat with feet wider than hips, palms open upward.', 'Release every muscular effort from toes to brow.', 'Rest calmly for 5–15 min.'], benefit: 'Deeply normalizes heart rate and autonomic stress.', caution: 'Use small pillow beneath knees if lower back arches.' },
];

export const SHATKARMAS_6: ShatkarmaItem[] = [
  { id: 'dhauti', index: 1, name: 'Dhauti', sanskrit: 'धौति', subtypes: 'Vamana (Kunjal), Vastra Dhauti, Danta Dhauti', purpose: 'Upper digestive & gastric cleansing', procedureSummary: 'Gentle morning lukewarm saline drinking & smooth regurgitation (Vamana) clearing excess mucus and stagnant acidity.', precautions: 'Contraindicated in ulcers, high BP, heart disease, hernia, and pregnancy.' },
  { id: 'basti', index: 2, name: 'Basti', sanskrit: 'बस्ति', subtypes: 'Jala Basti, Sthala Basti', purpose: 'Lower colonic purification', procedureSummary: 'Classical yogic cleansing drawing water/air into the colon via controlled Uddiyana/Nauli vacuum.', precautions: 'Strictly advanced practice requiring traditional ashram supervision only.' },
  { id: 'neti', index: 3, name: 'Neti', sanskrit: 'नेति', subtypes: 'Jala Neti (saline), Sutra Neti (catheter)', purpose: 'Sinus & nasal passage clearing', procedureSummary: 'Pour lukewarm sterile isotonic saline smoothly in one nostril and out the other using a Neti pot; dry gently afterward.', precautions: 'Use ONLY boiled/filtered cooled sterile water; never tap water directly.' },
  { id: 'trataka', index: 4, name: 'Trataka', sanskrit: 'त्राटक', subtypes: 'Bahiranga (flame), Antaranga (mental)', purpose: 'Ocular steadiness & concentration', procedureSummary: 'Soft blink-free gazing at a steady ghee flame at eye level until gentle tearing, then inner visualization.', precautions: 'Avoid in glaucoma, acute eye infection, or photosensitive migraine.' },
  { id: 'nauli', index: 5, name: 'Nauli', sanskrit: 'नौलि', subtypes: 'Madhyama, Vama, Dakshina Nauli', purpose: 'Deep abdominal organ massage', procedureSummary: 'Isolation and smooth circular churning of rectus abdominis muscles after complete exhalation (Uddiyana base).', precautions: 'Avoid in pregnancy, menstruation, hernia, high BP, ulcer, or abdominal surgery recovery.' },
  { id: 'kapalabhati', index: 6, name: 'Kapalabhati', sanskrit: 'कपालभाति', subtypes: 'Vatkrama, Vyutkrama, Sheetkrama', purpose: 'Frontal sinus & breath cleansing', procedureSummary: 'Active rhythmic inward abdominal exhalations letting nasal inhalation happen passively (30–60 strokes × 3 rounds).', precautions: 'Avoid in high BP, cardiac disease, epilepsy, hernia, ulcer, and pregnancy.' },
];

export const PRANAYAMAS_16: PranayamaItem[] = [
  { id: 'nadi-shodhana', index: 1, name: 'Nadi Shodhana', sanskrit: 'नाडी शोधन', thermalEffect: 'Balancing', ratio: '1:2 (no hold for beginners)', technique: 'Alternate nostril breathing closing right/left with Vishnu Mudra smoothly; exhale left, inhale left, switch exhale right.', benefits: 'Harmonizes sympathetic and parasympathetic tone; calms anxiety and blood pressure.', cautions: 'Avoid retention (Kumbhaka) in cardiac disease, high BP, or pregnancy.' },
  { id: 'anulom-vilom', index: 2, name: 'Anulom Vilom', sanskrit: 'अनुलोम विलोम', thermalEffect: 'Balancing', ratio: '1:1 (4:4 smooth)', technique: 'Steady continuous alternate nostril flow without breath holding, keeping inhalation and exhalation quiet and even.', benefits: 'Improves nasal patency, focus, sleep quality, and cardiovascular calm.', cautions: 'Never force noisy nasal inhalation or strain facial muscles.' },
  { id: 'ujjayi', index: 3, name: 'Ujjayi Pranayama', sanskrit: 'उज्जायी', thermalEffect: 'Balancing', ratio: '1:1 to 1:2', technique: 'Slightly narrow the glottis producing a soft ocean-like whisper smoothly on nasal inhale and exhale.', benefits: 'Steadies heart rate, enhances laryngeal/thyroid harmony, anchors posture focus.', cautions: 'Keep sound very soft; avoid tight throat squeezing.' },
  { id: 'bhramari', index: 4, name: 'Bhramari (Humming Bee)', sanskrit: 'भ्रामरी', thermalEffect: 'Cooling', ratio: '1:2 smooth hum', technique: 'Inhale deeply through nose; exhale making a gentle steady "Mmm" humming sound feeling vibration across face and brow.', benefits: 'Elevates nasal nitric oxide, relieves stress, migraine tension, and insomnia.', cautions: 'Avoid loud straining; skip during acute throbbing ear infection or migraine peak.' },
  { id: 'surya-bhedana', index: 5, name: 'Surya Bhedana', sanskrit: 'सूर्य भेदन', thermalEffect: 'Warming', ratio: '1:2 right in, left out', technique: 'Inhale gently through the right (solar) nostril, exhale smoothly through the left nostril.', benefits: 'Warms sluggish metabolism, eases cold lethargy, awakens morning alertness.', cautions: 'Avoid in high BP, fever, acidity, hyperthyroidism, or hot weather.' },
  { id: 'chandra-bhedana', index: 6, name: 'Chandra Bhedana', sanskrit: 'चन्द्र भेदन', thermalEffect: 'Cooling', ratio: '1:2 left in, right out', technique: 'Inhale smoothly through the left (lunar) nostril, exhale softly through the right nostril.', benefits: 'Cools arterial tension, calms excess heat, prepares body gently for sleep.', cautions: 'Avoid in low BP, damp cold congestion, or acute asthma flare.' },
  { id: 'sheetali', index: 7, name: 'Sheetali (Cooling Tongue)', sanskrit: 'शीतली', thermalEffect: 'Cooling', ratio: '1:2 mouth in, nose out', technique: 'Curl tongue lengthwise into a gentle tube; inhale cool air slowly, close mouth, exhale smoothly through nose.', benefits: 'Reduces acidity, emotional heat, summer fatigue, and mild hypertension.', cautions: 'Avoid in winter, cold/cough, asthma, or low BP.' },
  { id: 'sitkari', index: 8, name: 'Sitkari (Hissing Cool)', sanskrit: 'सीत्कारी', thermalEffect: 'Cooling', ratio: '1:2 teeth in, nose out', technique: 'Lightly touch upper and lower teeth with lips parted; inhale slowly with a gentle hiss, exhale through nose.', benefits: 'Alternative cooling breath for those unable to curl the tongue; soothes pitta.', cautions: 'Avoid in cold climate, acute respiratory infection, or sensitive teeth.' },
  { id: 'bhastrika', index: 9, name: 'Bhastrika (Bellows Breath)', sanskrit: 'भस्त्रिका', thermalEffect: 'Warming', ratio: '1:1 rhythmic', technique: 'Balanced forceful nasal inhalations and exhalations moving diaphragm rhythmically like bellows (10–20 breaths × 2–3 rounds).', benefits: 'Clears sluggishness, warms limbs, boosts respiratory vigor.', cautions: 'Strictly avoid in high BP, heart disease, vertigo, epilepsy, hernia, ulcer, or pregnancy.' },
  { id: 'kapalabhati-prana', index: 10, name: 'Kapalabhati (Breath Cleansing)', sanskrit: 'कपालभाति', thermalEffect: 'Warming', ratio: 'Active exhale / passive inhale', technique: 'Crisp gentle inward abdominal strokes pushing stale air out passively letting lungs refill smoothly.', benefits: 'Invigorates morning clarity, tones abdomen, clears sinus passages.', cautions: 'Strictly avoid in high BP, cardiac illness, ulcer, hernia, pregnancy, and menstruation.' },
  { id: 'dirgha', index: 11, name: 'Dirgha / Full Yogic Breath', sanskrit: 'दीर्घ प्राणायाम', thermalEffect: 'Balancing', ratio: '1:1 to 1:2', technique: 'Three-part expansion: fill lower belly first, widen side ribs second, gently lift upper sternum last; exhale in reverse.', benefits: 'Corrects shallow anxious chest breathing and maximizes lung elasticity.', cautions: 'Avoid straining shoulders upward toward ears.' },
  { id: 'sama-vritti', index: 12, name: 'Sama Vritti (Equal Ratio)', sanskrit: 'समवृत्ति', thermalEffect: 'Balancing', ratio: '4:4 (or 4:4:4:4 gentle)', technique: 'Keep inhalation and exhalation durations precisely symmetrical without strain.', benefits: 'Quickly grounds scattered attention and balances autonomic pulse.', cautions: 'Skip pauses/holds if experiencing shortness of breath or anxiety.' },
  { id: 'visama-vritti', index: 13, name: 'Visama Vritti (Unequal Calm)', sanskrit: 'विषमवृत्ति', thermalEffect: 'Cooling', ratio: '4:6 or 4:8', technique: 'Deliberately lengthen exhalation relative to inhalation while keeping breathing silent and effortless.', benefits: 'Directly triggers parasympathetic vagal slowing for stress and hypertension.', cautions: 'Do not stretch count to the point of gasping on the next inhale.' },
  { id: 'viloma', index: 14, name: 'Viloma (Stepped Breath)', sanskrit: 'विलोम', thermalEffect: 'Balancing', ratio: 'Paused steps (no strain)', technique: 'Divide either inhalation or exhalation into 2–3 calm gentle sips separated by brief 1-second soft pauses.', benefits: 'Builds refined diaphragmatic control and patience.', cautions: 'Pause gently without locking the throat tightly.' },
  { id: 'murchha', index: 15, name: 'Murchha (Classical Tranquility)', sanskrit: 'मूर्च्छा', thermalEffect: 'Cooling', ratio: 'Classical supervised', technique: 'Slow deep inhalation with gentle Jalandhara Bandha followed by unhurried tranquil exhalation withdrawing sensory chatter.', benefits: 'Classically described for deep quietude and sensory withdrawal.', cautions: 'Advanced classical practice — avoid without direct expert supervision, in low/high BP, or vertigo.' },
  { id: 'plavini', index: 16, name: 'Plavini (Classical Buoyancy)', sanskrit: 'प्लाविनी', thermalEffect: 'Balancing', ratio: 'Classical supervised', technique: 'Gentle swallowing of air into the upper digestive tract followed by gradual release under classical Hatha instruction.', benefits: 'Traditional Hatha text technique associated with lightness awareness.', cautions: 'Advanced esoteric kriya — avoid without direct teacher guidance or in gastritis/reflux/cardiac illness.' },
];

