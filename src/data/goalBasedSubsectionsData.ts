export interface QuickPranayamaItem {
  problem: string;
  practice: string;
}

export interface MentalPranayamaItem {
  name: string;
  meaning: string;
  purpose: string;
  benefits: string;
  technique: string;
  target: string;
  suitable: string;
  notSuitable: string;
  when: string;
}

export interface NamedDetailItem {
  name: string;
  detail: string;
}

export interface TherapeuticConditionItem {
  name: string;
  goal: string;
  asanas: string;
  pranayama: string;
  benefits: string;
  precautions: string;
}

export const MENTAL_HEALTH_OVERVIEW: {
  whatIsMentalHealth: string;
  howYogaHelps: string;
  quickGuide: QuickPranayamaItem[];
} = {
  whatIsMentalHealth:
    'Emotional, psychological, and social well-being affecting how we think, feel, and act.',
  howYogaHelps:
    'Lowers cortisol (stress hormone), balances autonomic nervous system, improves sleep, focus, and emotional stability.',
  quickGuide: [
    { problem: 'Stress', practice: 'Bhramari, Box Breathing' },
    { problem: 'Anxiety', practice: 'Nadi Shodhana, Ujjayi' },
    { problem: 'Low Mood/Lethargy', practice: 'Kapalabhati, Bhastrika' },
    { problem: 'Insomnia', practice: 'Anulom-Vilom, Ujjayi, Dirgha' },
    { problem: 'Anger/Heat', practice: 'Sheetali, Sheetkari, Chandra Bhedana' },
  ],
};

export const MENTAL_YOGA_16_PRANAYAMAS: MentalPranayamaItem[] = [
  {
    name: 'Bhramari Pranayama (Bee Breathing)',
    meaning: 'Humming vibration during exhalation.',
    purpose: 'Calm mind & reduce anxiety.',
    benefits: 'Relaxes brain, improves sleep, lowers BP, reduces anger.',
    technique: "Close ears gently with thumbs → inhale deeply → exhale humming 'Mmmm'.",
    target: 'Brain, nerves, sinus.',
    suitable: 'Stress, insomnia, students, high BP.',
    notSuitable: 'Severe ear infection.',
    when: 'Morning/evening, before sleep.',
  },
  {
    name: 'Anulom Vilom (Alternate Nostril Breathing)',
    meaning: 'Alternate nostril breathing without retention.',
    purpose: 'Balance Ida & Pingala nadis.',
    benefits: 'Improves lung capacity, reduces stress, balances brain.',
    technique: 'Inhale left → exhale right → inhale right → exhale left.',
    target: 'Lungs, heart, brain.',
    suitable: 'Beginners, office workers, seniors.',
    notSuitable: 'Severely blocked nose.',
    when: 'Anytime on empty stomach.',
  },
  {
    name: 'Nadi Shodhana (Energy Channel Purification)',
    meaning: 'Subtle nadi purification with gentle retention.',
    purpose: 'Purify 72,000 nadis for meditation.',
    benefits: 'Mental clarity, emotional balance, removes anxiety.',
    technique: 'Slow inhale left → gentle hold → slow exhale right → reverse.',
    target: 'Nervous system.',
    suitable: 'Meditators, anxiety sufferers.',
    notSuitable: 'Severe asthma or BP/heart issues (skip hold).',
    when: 'Before yoga/meditation.',
  },
  {
    name: 'Kapalabhati (Skull Shining Breath)',
    meaning: 'Rapid forceful exhalations with passive inhalations.',
    purpose: 'Detox lungs/sinuses & boost metabolism.',
    benefits: 'Weight loss, clears lungs, boosts digestion & clarity.',
    technique: 'Passive inhale → forceful rhythmic exhale pulling belly in.',
    target: 'Abdomen, lungs, pancreas.',
    suitable: 'Intermediate, weight-loss, diabetes.',
    notSuitable: 'Pregnancy, high BP, heart disease, hernia, ulcer.',
    when: 'Early morning empty stomach.',
  },
  {
    name: 'Bhastrika (Bellows Breath)',
    meaning: 'Vigorous equal-force deep inhale and exhale.',
    purpose: 'Rapidly boost oxygen & vital energy.',
    benefits: 'Increases stamina, removes sluggishness & low mood.',
    technique: 'Fast, deep forceful breaths in and out through nose.',
    target: 'Chest, lungs, diaphragm.',
    suitable: 'Low energy, sluggishness.',
    notSuitable: 'High BP, heart issues, pregnancy, vertigo, hernia, fever.',
    when: 'Morning empty stomach.',
  },
  {
    name: 'Sheetali / Sheetkari (Cooling Breath)',
    meaning: 'Cooling breath inhaled through rolled tongue or lightly clenched teeth.',
    purpose: 'Lower body heat & calm anger.',
    benefits: 'Cools body/mind, reduces anger, lowers BP, relieves acidity.',
    technique: 'Roll tongue (or clench teeth) → inhale cool air through mouth → exhale nose.',
    target: 'Mouth, throat, nerves.',
    suitable: 'High body heat, anger, acidity, high BP, summer.',
    notSuitable: 'Cold, cough, sinusitis, asthma, low BP, winter.',
    when: 'Afternoon heat or anger.',
  },
  {
    name: 'Ujjayi Pranayama (Ocean Sound Breath)',
    meaning: 'Victorious breath using gentle throat constriction.',
    purpose: 'Deep relaxation & thyroid support.',
    benefits: 'Improves focus, slows heart rate, aids sleep & thyroid.',
    technique: 'Slightly contract throat → slow inhale & exhale with soft ocean sound.',
    target: 'Throat, thyroid, lungs.',
    suitable: 'Meditation, asana flow, anxiety, insomnia, hypothyroid.',
    notSuitable: 'Severe throat infection or extremely low BP.',
    when: 'During yoga or before sleep.',
  },
  {
    name: 'Surya Bhedana (Right-Nostril Solar Breath)',
    meaning: 'Inhaling through right nostril to activate Pingala nadi.',
    purpose: 'Increase body heat & metabolic fire.',
    benefits: 'Boosts metabolism, digestion, relieves lethargy & low BP.',
    technique: 'Close left nostril → inhale right → hold briefly → exhale left.',
    target: 'Pingala nadi, digestion.',
    suitable: 'Cold body, low energy, low BP, winter.',
    notSuitable: 'Fever, high BP, heart disease, acidity, summer heat.',
    when: 'Morning empty stomach.',
  },
  {
    name: 'Chandra Bhedana (Left-Nostril Lunar Breath)',
    meaning: 'Inhaling through left nostril to activate Ida cooling nadi.',
    purpose: 'Cool body & calm emotional agitation.',
    benefits: 'Reduces anger & stress, cools body, aids sleep.',
    technique: 'Close right nostril → inhale left → exhale slowly right.',
    target: 'Ida nadi, heart, brain.',
    suitable: 'High BP, stress, anger, hyperthyroid.',
    notSuitable: 'Asthma, severe cold/sinus, depression, low BP.',
    when: 'Evening or hot afternoons.',
  },
  {
    name: 'Sama Vritti / Box Breathing',
    meaning: 'Equal ratio breathing (4:4:4:4).',
    purpose: 'Balance breath rhythm & calm acute stress.',
    benefits: 'Instant stress relief, focus, steady heart rate.',
    technique: 'Inhale 4 → Hold 4 → Exhale 4 → Hold empty 4.',
    target: 'Lungs, nervous system.',
    suitable: 'Beginners (no hold), office stress, students.',
    notSuitable: 'Panic disorders, pregnancy, high BP (skip holds).',
    when: 'Anytime during stress.',
  },
  {
    name: 'Dirgha Pranayama (3-Part Yogic Breath)',
    meaning: 'Deep 3-stage breathing filling belly, ribs, and upper chest.',
    purpose: 'Maximize lung capacity & calm anxiety.',
    benefits: 'Improves sleep, relaxes body & mind, stabilizes emotions.',
    technique: 'Inhale belly → ribs → chest; exhale chest → ribs → belly.',
    target: 'Lungs, diaphragm, vagus nerve.',
    suitable: 'Beginners, anxiety, insomnia, seniors.',
    notSuitable: 'Severe acute asthma attack.',
    when: 'Morning, before meditation or sleep.',
  },
  {
    name: 'Murcha Pranayama (Swooning / Deep Stillness Breath)',
    meaning: 'Advanced retention with Jalandhara Bandha inducing deep inward stillness.',
    purpose: 'Deep mental relaxation & sense withdrawal.',
    benefits: 'Reduces anger, sharpens focus, induces stillness.',
    technique: 'Deep inhale → chin lock (Jalandhara Bandha) → comfortable hold → slow exhale.',
    target: 'Brain, vagus nerve.',
    suitable: 'Advanced practitioners with guru guidance only.',
    notSuitable: 'High/low BP, heart issues, pregnancy, dizziness, epilepsy.',
    when: 'Early morning empty stomach.',
  },
  {
    name: 'Puraka (Controlled Inhalation)',
    meaning: 'Conscious, slow, deep inhalation.',
    purpose: 'Increase oxygen intake & vital energy smoothly.',
    benefits: 'Strengthens lungs & diaphragm, improves stamina.',
    technique: 'Slow, smooth, deep nasal inhalation.',
    target: 'Lungs, diaphragm.',
    suitable: 'Everyone.',
    notSuitable: 'Acute respiratory distress.',
    when: 'Anytime in pranayama.',
  },
  {
    name: 'Rechaka (Controlled Exhalation)',
    meaning: 'Conscious, slow, complete exhalation.',
    purpose: 'Expel CO2 & activate parasympathetic relaxation.',
    benefits: 'Lowers stress, slows heart rate, helps control high BP.',
    technique: 'Long, smooth nasal exhalation (ideally 2× inhalation length).',
    target: 'Lungs, abdomen, vagus nerve.',
    suitable: 'Everyone, especially stress & high BP.',
    notSuitable: 'Avoid forceful straining if lungs are weak.',
    when: 'Meditation end or nighttime.',
  },
  {
    name: 'Puraka–Kumbhaka (Internal Retention)',
    meaning: 'Holding breath inside after complete inhalation.',
    purpose: 'Enhance oxygen absorption & breath mastery.',
    benefits: 'Improves stamina, vitality, and mental focus.',
    technique: 'Deep inhale → hold comfortably inside → slow exhale.',
    target: 'Lungs & heart coordination.',
    suitable: 'Intermediate/advanced practitioners.',
    notSuitable: 'High BP, heart disease, pregnancy, vertigo.',
    when: 'Early morning empty stomach.',
  },
  {
    name: 'Rechaka–Kumbhaka (External Retention)',
    meaning: 'Holding breath outside after complete exhalation.',
    purpose: 'Train mind to stay calm and still without breath.',
    benefits: 'Deep stillness, willpower, abdominal toning.',
    technique: 'Exhale completely → hold outside comfortably → slow smooth inhale.',
    target: 'Diaphragm, abdomen, mind.',
    suitable: 'Experienced yogis under guidance.',
    notSuitable: 'High/low BP, heart issues, anxiety, pregnancy, asthma.',
    when: 'Morning advanced sessions.',
  },
];

export const MEDITATION_GUIDE: {
  definition: string;
  steps: string[];
  precautions: string;
} = {
  definition:
    'Training the mind to stay calm, focused, and present by observing breath, thoughts, or a mantra without judgment.',
  steps: [
    'Sit comfortably',
    'Keep spine straight',
    'Close eyes',
    'Breathe slowly',
    'Let thoughts pass without attachment',
    'Focus on breath or mantra',
    'Practice 10–20 minutes daily',
  ],
  precautions:
    'People with severe untreated depression or acute trauma should practice guided meditation under professional supervision.',
};

export const MENTAL_YOGA_6_RELAXATIONS: NamedDetailItem[] = [
  {
    name: 'Deep Breathing Relaxation',
    detail:
      'Inhale 4 sec → Exhale 6 sec. Instantly lowers BP, heart rate, and stress. Safe for everyone anytime.',
  },
  {
    name: 'Body Scan Relaxation',
    detail:
      'Mentally scan from toes → legs → torso → head lying down to release hidden muscular tension and aid sleep.',
  },
  {
    name: 'Progressive Muscle Relaxation (PMR)',
    detail:
      'Tighten muscle group 5 sec (inhale) → Release completely 10 sec (exhale). Relieves deep muscle stress & headaches. Avoid tensing injured joints/muscles.',
  },
  {
    name: 'Visualization Relaxation',
    detail:
      'Close eyes and vividly imagine peaceful nature scenes (ocean, forest, warm light) to dissolve fear and anxiety.',
  },
  {
    name: 'Guided Relaxation / Yoga Nidra',
    detail:
      "Systematic 'yogic sleep' in Shavasana with Sankalpa (intention), body rotation, and breath awareness. Ideal for insomnia, burnout, and stress. Avoid driving immediately after deep session.",
  },
  {
    name: 'Mindfulness Relaxation',
    detail:
      'Non-judgmental present-moment awareness of breath, sounds, and sensations to stop overthinking. Safe anytime.',
  },
];

export const MENTAL_YOGA_21_MUDRAS: NamedDetailItem[] = [
  {
    name: 'Gyan Mudra (Knowledge)',
    detail: 'Index tip + thumb tip. Focus, memory, calmness. Brain/mind. Avoid in severe finger arthritis.',
  },
  {
    name: 'Chin Mudra (Consciousness)',
    detail: 'Index + thumb, palms upward. Awareness, anxiety relief. Mind/nervous system. Avoid in finger injury.',
  },
  {
    name: 'Prana Mudra (Life Force)',
    detail: 'Thumb + ring + little finger tips. Immunity, vitality, eyesight. Whole body/eyes. Avoid in fever/excess body heat.',
  },
  {
    name: 'Apana Mudra (Downward Energy)',
    detail: 'Thumb + middle + ring finger tips. Detox, digestion, constipation relief. Lower abdomen. Avoid in diarrhea or pregnancy (without doctor advice).',
  },
  {
    name: 'Surya Mudra (Sun/Fire)',
    detail: 'Ring finger bent under thumb. Weight loss, metabolism, thyroid boost. Digestion/thyroid. Avoid in hyperthyroid, fever, acidity, underweight.',
  },
  {
    name: 'Varun Mudra (Water)',
    detail: 'Little finger + thumb tip. Skin hydration, dry skin relief. Skin/fluids. Avoid in edema (water retention) or severe cold.',
  },
  {
    name: 'Vayu Mudra (Air)',
    detail: 'Index finger bent under thumb. Gas, bloating, joint pain, anxiety relief. Stomach/joints/nerves. Discontinue once symptoms subside.',
  },
  {
    name: 'Shunya Mudra (Ether/Space)',
    detail: 'Middle finger bent under thumb. Ear pain, tinnitus, vertigo relief. Ears/nerves. Do not hold for overly long periods.',
  },
  {
    name: 'Prithvi Mudra (Earth)',
    detail: 'Ring finger + thumb tip. Strength, stamina, tissue healing, skin glow. Body/muscles/skin. Avoid if severely overweight.',
  },
  {
    name: 'Linga Mudra (Fire/Heat)',
    detail: 'Interlock fingers with left thumb pointing straight up. Cold, cough, sinus, immunity. Lungs/chest. Avoid in high fever, acidity, high BP, summer heat.',
  },
  {
    name: 'Rudra Mudra (Solar Plexus)',
    detail: 'Thumb + index + ring finger tips. Energy, clarity, dizziness/fatigue relief. Solar plexus/heart. Avoid in severe finger pain or high BP.',
  },
  {
    name: 'Apan Vayu Mudra (Heart / Mritunjaya)',
    detail: 'Index bent to thumb base + middle & ring tips touch thumb. Heart health, chest pain, BP & anxiety relief. Heart/circulation. Avoid in extremely low BP.',
  },
  {
    name: 'Prana Vayu Mudra',
    detail: 'Combination of Prana & Vayu Mudras. Lung capacity, breathlessness, asthma support. Lungs/heart. Avoid in acute finger injury.',
  },
  {
    name: 'Garuda Mudra (Eagle)',
    detail: 'Cross palms over chest/abdomen & interlock thumbs. Blood circulation, oxygenation, fatigue relief. Circulatory/respiratory. Avoid in severe hand arthritis or high BP.',
  },
  {
    name: 'Hakini Mudra (Brain Focus)',
    detail: 'Touch all 5 fingertips of both hands together. Memory, left-right brain balance, concentration. Brain/Ajna chakra. Avoid in finger injury.',
  },
  {
    name: 'Dhyana Mudra (Meditation)',
    detail: 'Hands in lap, palms up, right over left, thumb tips touching. Deep meditation & inner stillness. Mind/nervous system. Use lap cushion if shoulders ache.',
  },
  {
    name: 'Anjali Mudra (Prayer/Namaskara)',
    detail: 'Palms joined at heart center. Humility, gratitude, mental balance. Heart/brain. Avoid in acute wrist injury.',
  },
  {
    name: 'Kubera Mudra (Intention)',
    detail: 'Thumb + index + middle tips touch; ring & little folded. Goal clarity, confidence, sinus relief. Mind/sinuses. Avoid before sleep or obsessive attachment.',
  },
  {
    name: 'Matsya Mudra (Fish)',
    detail: 'Right hand over left back-of-hand, thumbs rotated outward. Spine flexibility, throat & neck relief. Throat/neck/spine. Avoid in severe finger/wrist arthritis.',
  },
  {
    name: 'Shankh Mudra (Conch)',
    detail: 'Right fingers wrap left thumb; right thumb touches left middle finger. Voice clarity, throat/thyroid & respiratory immunity. Throat/lungs. Avoid in severe hand arthritis.',
  },
  {
    name: 'Buddhi Mudra (Clarity)',
    detail: 'Little finger + thumb tip. Intuition, clear communication, fluid balance. Mind/throat. Avoid in finger injury or edema.',
  },
];

export const MENTAL_YOGA_10_MANTRAS: NamedDetailItem[] = [
  {
    name: 'Gayatri Mantra',
    detail: 'Mental clarity, wisdom, spiritual awakening. Sit straight, chant slowly focusing on sound & inner light. 108× daily at sunrise facing East using a mala.',
  },
  {
    name: 'Maha Mrityunjaya Mantra',
    detail: 'Healing, longevity, overcoming fear, protection. Chant calmly with controlled breath. 108× daily (21–40 days) at sunrise/sunset with Rudraksha mala.',
  },
  {
    name: 'Om Namah Shivaya',
    detail: 'Inner peace, mindfulness, self-realization. Chant slowly with breath awareness. 108× daily; ideal before meditation.',
  },
  {
    name: 'Om Mani Padme Hum',
    detail: 'Compassion, emotional balance, universal love. Recite with calm breath radiating compassion. 108× per session.',
  },
  {
    name: 'Saraswati Mantra',
    detail: 'Wisdom, knowledge, memory, focus, speech clarity. Chant with clear pronunciation before study. 21–108× daily in morning.',
  },
  {
    name: 'Lakshmi Mantra',
    detail: 'Prosperity, abundance, gratitude, positivity. Chant with devotion & gratitude. 108× daily (morning or Friday preferred).',
  },
  {
    name: 'Shanti Mantra (Om Saha Navavatu / Asato Ma)',
    detail: 'Universal peace, stress relief, harmony. Recite aloud or silently reflecting on peace. 3–7× at start/end of yoga.',
  },
  {
    name: 'Hanuman Chalisa',
    detail: 'Courage, mental strength, fearlessness, protection. Recite 40 verses with devotion. 1–2× daily in morning.',
  },
  {
    name: 'Om Chanting (A-U-M)',
    detail: 'Energy balance, vibration awareness, instant nervous calm. Elongate A-U-M feeling vibrations in navel, chest, head. 10–21× before meditation.',
  },
  {
    name: 'Vishnu Mantra (Om Namo Bhagavate Vasudevaya)',
    detail: 'Devotion, mental purity, emotional stability. Chant rhythmically with serene focus. 108× daily in morning prayers.',
  },
];

export const THERAPEUTIC_YOGA_15_CONDITIONS: TherapeuticConditionItem[] = [
  {
    name: 'High Blood Pressure (Hypertension)',
    goal: 'Control BP, slow heart rate, calm nerves.',
    asanas: 'Shavasana, Vajrasana, Sukhasana, Balasana, gentle Setu Bandhasana.',
    pranayama: 'Anulom-Vilom (no hold), Bhramari, Chandra Bhedana.',
    benefits: 'Lowers BP, reduces stress, improves sleep.',
    precautions: 'Avoid inversions (Sirsasana, Sarvangasana), fast breathing (Kapalabhati, Bhastrika), and Kumbhaka.',
  },
  {
    name: 'Diabetes Mellitus',
    goal: 'Regulate blood sugar & stimulate pancreas.',
    asanas: 'Mandukasana, Ardha Matsyendrasana, Dhanurasana, Paschimottanasana, Surya Namaskar.',
    pranayama: 'Kapalabhati, Anulom-Vilom, Bhramari.',
    benefits: 'Improves insulin sensitivity & metabolism.',
    precautions: 'Avoid vigorous Kapalabhati/Dhanurasana if having high BP, heart issues, or diabetic retinopathy.',
  },
  {
    name: 'Back Pain',
    goal: 'Relieve spinal stiffness & strengthen back muscles.',
    asanas: 'Gentle Bhujangasana, Makarasana, Marjariasana (Cat-Cow), Setu Bandhasana, Balasana.',
    pranayama: 'Deep Abdominal Breathing, Anulom-Vilom, Bhramari.',
    benefits: 'Relieves lower back pain, improves posture.',
    precautions: 'Avoid deep forward bends and sudden twists in acute slip disc or sciatica.',
  },
  {
    name: 'Obesity / Weight Management',
    goal: 'Burn excess fat, boost metabolism & stamina.',
    asanas: 'Surya Namaskar, Trikonasana, Naukasana, Bhujangasana, Utkatasana, Dhanurasana.',
    pranayama: 'Kapalabhati, Bhastrika, Surya Bhedana.',
    benefits: 'Fat loss, higher metabolism & stamina.',
    precautions: 'Start gradually; avoid high-impact flows in severe knee pain, heart issues, or high BP.',
  },
  {
    name: 'Asthma & Respiratory Issues',
    goal: 'Expand lung capacity & clear airways.',
    asanas: 'Bhujangasana, Matsyasana, Sukhasana, Gomukhasana, Ardha Chakrasana.',
    pranayama: 'Anulom-Vilom, Bhramari, Dirgha, gentle Ujjayi.',
    benefits: 'Easier breathing, higher oxygen intake.',
    precautions: 'Never practice during acute asthma attack; avoid Sheetali cooling breath & long retentions.',
  },
  {
    name: 'Thyroid Balance (General)',
    goal: 'Stimulate & balance thyroid hormones.',
    asanas: 'Sarvangasana, Matsyasana, Halasana, Setu Bandhasana, Bhujangasana.',
    pranayama: 'Ujjayi, Anulom-Vilom, Bhramari.',
    benefits: 'Hormonal & metabolic balance.',
    precautions: 'Avoid Sarvangasana/Halasana in cervical spondylosis, high BP, heart issues, or menstruation.',
  },
  {
    name: 'Hyperthyroidism',
    goal: 'Calm overactive thyroid, cool body & steady heart rate.',
    asanas: 'Sukhasana, Shavasana, Balasana, Marjariasana.',
    pranayama: 'Anulom-Vilom, Bhramari, Sheetali/Sheetkari, Chandra Bhedana.',
    benefits: 'Reduces palpitations, heat & anxiety.',
    precautions: 'Avoid heating practices (Surya Namaskar, Kapalabhati, Bhastrika, Surya Bhedana).',
  },
  {
    name: 'Hypothyroidism',
    goal: 'Stimulate sluggish thyroid & boost metabolism.',
    asanas: 'Sarvangasana, Halasana, Matsyasana, Bhujangasana, Surya Namaskar.',
    pranayama: 'Ujjayi, Kapalabhati, Bhastrika, Surya Bhedana.',
    benefits: 'Boosts hormone secretion, energy & weight control.',
    precautions: 'Avoid neck-compressing poses if having neck injury or high BP.',
  },
  {
    name: 'Stress & Anxiety',
    goal: 'Calm hyperactive nervous system & quiet overthinking.',
    asanas: 'Shavasana, Sukhasana, Balasana, Viparita Karani, Paschimottanasana.',
    pranayama: 'Bhramari, Anulom-Vilom, Nadi Shodhana, Dirgha + Yoga Nidra.',
    benefits: 'Lowers cortisol, improves sleep & emotional stability.',
    precautions: 'Avoid long breath holds or rapid hyperventilation if prone to panic attacks.',
  },
  {
    name: 'Insomnia / Sleep Problems',
    goal: 'Relax body & mind before bed for deep sleep.',
    asanas: 'Shavasana, Viparita Karani (Legs-up-the-wall), Balasana, Supta Baddha Konasana.',
    pranayama: 'Deep Abdominal Breathing, Bhramari, Chandra Bhedana, Yoga Nidra.',
    benefits: 'Sound sleep, reduced nighttime overthinking.',
    precautions: 'Avoid energizing practices (Kapalabhati, Bhastrika, Power Yoga) near bedtime.',
  },
  {
    name: 'PCOS / PCOD',
    goal: 'Balance reproductive hormones & pelvic circulation.',
    asanas: 'Baddha Konasana, Bhujangasana, Malasana, Dhanurasana, Surya Namaskar.',
    pranayama: 'Kapalabhati, Anulom-Vilom, Bhramari.',
    benefits: 'Regulates menstrual cycle, aids weight & fertility.',
    precautions: 'Avoid Kapalabhati & intense abdominal pressure during heavy menstrual flow or pregnancy.',
  },
  {
    name: 'Gas & Digestive Problems',
    goal: 'Stimulate digestion & relieve gas, bloating, acidity.',
    asanas: 'Pavanamuktasana, Vajrasana, Malasana, Trikonasana, Ardha Matsyendrasana.',
    pranayama: 'Kapalabhati, Anulom-Vilom, Sheetali (for acidity).',
    benefits: 'Eases bloating, gas & constipation.',
    precautions: 'Only Vajrasana after meals; all others on empty stomach; avoid Kapalabhati in ulcers/hernia.',
  },
  {
    name: 'Heart Problems (Preventive & Mild Rehab)',
    goal: 'Gentle circulation & cardiac stress reduction.',
    asanas: 'Shavasana, Sukhasana, gentle Tadasana, Vajrasana, Restorative poses.',
    pranayama: 'Slow Anulom-Vilom (no hold), Bhramari, Deep Abdominal Breathing.',
    benefits: 'Supports circulation, lowers stress & BP.',
    precautions: 'STRICTLY AVOID Kapalabhati, Bhastrika, breath holding, inversions, and strenuous backbends; get cardiologist approval.',
  },
  {
    name: 'Joint Pain / Arthritis',
    goal: 'Reduce joint stiffness & restore mobility gently.',
    asanas: 'Sukshma Vyayama (gentle joint rotations), Tadasana, Ardha Chakrasana, Bhujangasana, Setu Bandhasana.',
    pranayama: 'Anulom-Vilom, Deep Breathing, Bhramari.',
    benefits: 'Improves mobility, reduces inflammation & pain.',
    precautions: 'Avoid deep knee-bending poses (Vajrasana, Padmasana, Utkatasana) during acute knee pain/swelling.',
  },
  {
    name: 'Migraine / Headache',
    goal: 'Relax cranial tension & reduce headache frequency.',
    asanas: 'Shavasana, Balasana, Sukhasana, Marjariasana, Viparita Karani.',
    pranayama: 'Anulom-Vilom, gentle Bhramari, Sheetali, Deep Breathing.',
    benefits: 'Calms nerves, reduces migraine intensity & frequency.',
    precautions: 'Avoid headstands/inversions, bright lights, and forceful Kapalabhati during a migraine attack.',
  },
];
