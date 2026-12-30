export type HealthConditionCategoryId =
  | 'cardiovascular-metabolic'
  | 'spine-joints'
  | 'respiratory-ent'
  | 'mind-sleep'
  | 'hormonal-digestive';

export interface HealthConditionCategoryMeta {
  id: 'all' | HealthConditionCategoryId;
  label: string;
}

export interface HealthCondition15 {
  id: string;
  index: number;
  name: string;
  category: HealthConditionCategoryId;
  categoryLabel: string;
  therapeuticGoal: string;
  usefulAsanas: string;
  recommendedPranayama: string;
  keyBenefits: string;
  safetyPrecautions: string;
}

export const HEALTH_CONDITION_CATEGORIES: HealthConditionCategoryMeta[] = [
  { id: 'all', label: 'All' },
  { id: 'cardiovascular-metabolic', label: 'Cardiovascular & Metabolic' },
  { id: 'spine-joints', label: 'Spine & Joints' },
  { id: 'respiratory-ent', label: 'Respiratory & ENT' },
  { id: 'mind-sleep', label: 'Mind & Sleep' },
  { id: 'hormonal-digestive', label: 'Hormonal & Digestive' },
];

export const HEALTH_CONDITIONS_15: HealthCondition15[] = [
  {
    id: 'high-bp',
    index: 1,
    name: 'High Blood Pressure (Hypertension)',
    category: 'cardiovascular-metabolic',
    categoryLabel: 'Cardiovascular & Metabolic',
    therapeuticGoal:
      'Control elevated blood pressure, slow heart rate, and calm the sympathetic nervous system.',
    usefulAsanas:
      "Shavasana (Corpse Pose), Vajrasana (Thunderbolt Pose), Sukhasana (Easy Pose), Balasana (Child's Pose), gentle Setu Bandhasana (Bridge Pose).",
    recommendedPranayama:
      'Anulom-Vilom (without breath retention), Bhramari (Bee Breath), Chandra Bhedana (Left-Nostril Cooling Breath), Deep Abdominal Breathing.',
    keyBenefits:
      'Lowers systolic and diastolic BP, reduces stress and anxiety, calms heart palpitations, and improves sleep quality.',
    safetyPrecautions:
      'Strictly avoid inversions (Sirsasana, Sarvangasana), vigorous heating breaths (Kapalabhati, Bhastrika), and breath retention (Kumbhaka).',
  },
  {
    id: 'diabetes-mellitus',
    index: 2,
    name: 'Diabetes Mellitus',
    category: 'cardiovascular-metabolic',
    categoryLabel: 'Cardiovascular & Metabolic',
    therapeuticGoal:
      'Regulate blood glucose levels and stimulate pancreatic insulin sensitivity naturally.',
    usefulAsanas:
      'Mandukasana (Frog Pose), Ardha Matsyendrasana (Half Spinal Twist), Dhanurasana (Bow Pose), Paschimottanasana (Seated Forward Bend), Surya Namaskar (Sun Salutation).',
    recommendedPranayama:
      'Kapalabhati (Skull Shining Breath), Anulom-Vilom, Bhramari.',
    keyBenefits:
      'Improves insulin function, boosts metabolic rate, supports healthy weight control, and stabilizes blood sugar.',
    safetyPrecautions:
      'Avoid vigorous Kapalabhati or intense backbends if managing uncontrolled high BP, heart disease, or diabetic retinopathy.',
  },
  {
    id: 'low-back-pain-sciatica',
    index: 3,
    name: 'Back Pain & Spinal Stiffness',
    category: 'spine-joints',
    categoryLabel: 'Spine & Joints',
    therapeuticGoal:
      'Relieve lower and upper back stiffness, decompress vertebrae, and strengthen back-supporting muscles.',
    usefulAsanas:
      "Gentle Bhujangasana (Cobra Pose), Makarasana (Crocodile Pose), Marjariasana (Cat–Cow Pose), Setu Bandhasana (Bridge Pose), Balasana (Child's Pose).",
    recommendedPranayama:
      'Deep Abdominal Breathing, Anulom-Vilom, Bhramari.',
    keyBenefits:
      'Relieves chronic back pain, corrects spinal posture, strengthens paraspinal muscles, and improves flexibility.',
    safetyPrecautions:
      'Avoid deep forward bends (Paschimottanasana, Padahastasana) and sudden spinal twists during acute slip disc or sciatica flare-ups.',
  },
  {
    id: 'obesity',
    index: 4,
    name: 'Obesity & Weight Management',
    category: 'cardiovascular-metabolic',
    categoryLabel: 'Cardiovascular & Metabolic',
    therapeuticGoal:
      'Burn excess body fat, accelerate metabolism, and build muscular endurance.',
    usefulAsanas:
      'Surya Namaskar (Sun Salutation), Trikonasana (Triangle Pose), Naukasana (Boat Pose), Bhujangasana (Cobra Pose), Utkatasana (Chair Pose), Dhanurasana (Bow Pose).',
    recommendedPranayama:
      'Kapalabhati, Bhastrika (Bellows Breath), Surya Bhedana (Right-Nostril Solar Breath).',
    keyBenefits:
      'Promotes healthy fat loss, boosts metabolic fire, increases stamina, and improves digestion.',
    safetyPrecautions:
      'Start gradually; avoid high-impact jumps or fast flows if experiencing severe knee pain, heart issues, or high BP.',
  },
  {
    id: 'bronchial-asthma',
    index: 5,
    name: 'Asthma & Respiratory Issues',
    category: 'respiratory-ent',
    categoryLabel: 'Respiratory & ENT',
    therapeuticGoal:
      'Expand lung vital capacity, clear bronchial passages, and strengthen respiratory muscles.',
    usefulAsanas:
      'Bhujangasana (Cobra Pose), Matsyasana (Fish Pose), Sukhasana (Easy Pose), Gomukhasana (Cow Face Pose), Ardha Chakrasana (Half Wheel Pose).',
    recommendedPranayama:
      'Anulom-Vilom, Bhramari, Dirgha Pranayama (3-Part Breath), gentle Ujjayi.',
    keyBenefits:
      'Makes breathing easier, increases oxygen absorption, strengthens lungs, and reduces asthma attack frequency.',
    safetyPrecautions:
      'Never practice during an acute asthma attack; avoid cooling breaths (Sheetali/Sheetkari) and prolonged breath retention.',
  },
  {
    id: 'thyroid-general',
    index: 6,
    name: 'Thyroid Balance (General)',
    category: 'hormonal-digestive',
    categoryLabel: 'Hormonal & Digestive',
    therapeuticGoal:
      'Gently stimulate neck circulation and balance thyroid hormone secretion.',
    usefulAsanas:
      'Sarvangasana (Shoulder Stand), Matsyasana (Fish Pose), Halasana (Plow Pose), Setu Bandhasana (Bridge Pose), Bhujangasana (Cobra Pose).',
    recommendedPranayama:
      'Ujjayi Pranayama (Ocean Breath), Anulom-Vilom, Bhramari.',
    keyBenefits:
      'Supports endocrine hormonal balance, stabilizes metabolism, and improves daily energy levels.',
    safetyPrecautions:
      'Avoid Sarvangasana and Halasana in cervical spondylosis, neck injury, high BP, heart issues, or heavy menstruation.',
  },
  {
    id: 'hyperthyroidism',
    index: 7,
    name: 'Hyperthyroidism',
    category: 'hormonal-digestive',
    categoryLabel: 'Hormonal & Digestive',
    therapeuticGoal:
      'Calm overactive thyroid hormone secretion, cool excess body heat, and steady heart rate.',
    usefulAsanas:
      'Sukhasana, Shavasana, Balasana, Marjariasana (Cat–Cow), gentle Setu Bandhasana.',
    recommendedPranayama:
      'Anulom-Vilom, Bhramari, Sheetali / Sheetkari (Cooling Breath), Chandra Bhedana.',
    keyBenefits:
      'Calms the nervous system, reduces heart palpitations, relieves heat intolerance, and eases anxiety.',
    safetyPrecautions:
      'Avoid vigorous heating practices such as fast Surya Namaskar, Kapalabhati, Bhastrika, and Surya Bhedana.',
  },
  {
    id: 'hypothyroidism',
    index: 8,
    name: 'Hypothyroidism',
    category: 'hormonal-digestive',
    categoryLabel: 'Hormonal & Digestive',
    therapeuticGoal:
      'Stimulate a sluggish thyroid gland and boost low metabolism and energy.',
    usefulAsanas:
      'Sarvangasana, Halasana, Matsyasana, Bhujangasana, Surya Namaskar.',
    recommendedPranayama:
      'Ujjayi Pranayama, Kapalabhati, Bhastrika, Surya Bhedana.',
    keyBenefits:
      'Enhances thyroid hormone secretion, accelerates metabolism, and reduces fatigue and weight gain.',
    safetyPrecautions:
      'Avoid neck-compressing poses (Sarvangasana, Halasana) if managing neck pain, cervical issues, or high BP.',
  },
  {
    id: 'stress-anxiety',
    index: 9,
    name: 'Stress & Anxiety',
    category: 'mind-sleep',
    categoryLabel: 'Mind & Sleep',
    therapeuticGoal:
      'Calm a hyperactive nervous system, quiet overthinking, and restore emotional resilience.',
    usefulAsanas:
      'Shavasana, Sukhasana, Balasana, Viparita Karani (Legs-Up-the-Wall), Paschimottanasana.',
    recommendedPranayama:
      'Bhramari, Anulom-Vilom, Nadi Shodhana, Dirgha Pranayama + Yoga Nidra.',
    keyBenefits:
      'Lowers cortisol (stress hormone), improves sleep, enhances focus, and stabilizes mood.',
    safetyPrecautions:
      'Avoid long breath retention (Kumbhaka) or rapid hyperventilating breaths if prone to panic attacks.',
  },
  {
    id: 'insomnia',
    index: 10,
    name: 'Insomnia & Sleep Disorders',
    category: 'mind-sleep',
    categoryLabel: 'Mind & Sleep',
    therapeuticGoal:
      'Relax physical and mental tension before bedtime to induce deep, restorative sleep.',
    usefulAsanas:
      'Shavasana, Viparita Karani (Legs-Up-the-Wall), Balasana, Supta Baddha Konasana (Reclined Butterfly).',
    recommendedPranayama:
      'Deep Abdominal Breathing, Bhramari, Chandra Bhedana, Yoga Nidra.',
    keyBenefits:
      'Promotes sound, uninterrupted sleep, stops nighttime overthinking, and relieves daytime fatigue.',
    safetyPrecautions:
      'Avoid energizing practices (Kapalabhati, Bhastrika, Power Yoga) within 3 hours of bedtime.',
  },
  {
    id: 'pcos-pcod',
    index: 11,
    name: 'PCOS / PCOD (Polycystic Ovary Syndrome)',
    category: 'hormonal-digestive',
    categoryLabel: 'Hormonal & Digestive',
    therapeuticGoal:
      'Balance female reproductive hormones, improve pelvic circulation, and support metabolic health.',
    usefulAsanas:
      'Baddha Konasana (Butterfly Pose), Bhujangasana, Malasana (Garland Pose), Dhanurasana, Surya Namaskar, Supta Baddha Konasana.',
    recommendedPranayama:
      'Kapalabhati, Anulom-Vilom, Bhramari.',
    keyBenefits:
      'Helps regulate menstrual cycles, supports weight management, reduces stress, and improves reproductive wellness.',
    safetyPrecautions:
      'Avoid Kapalabhati and intense abdominal compression during heavy menstrual flow or pregnancy.',
  },
  {
    id: 'gas-acidity-ibs',
    index: 12,
    name: 'Gas, Acidity & Digestive Problems',
    category: 'hormonal-digestive',
    categoryLabel: 'Hormonal & Digestive',
    therapeuticGoal:
      'Stimulate digestive fire (Agni), relieve trapped abdominal gas, bloating, and constipation.',
    usefulAsanas:
      'Pavanamuktasana (Wind-Relieving Pose), Vajrasana (Thunderbolt Pose), Malasana, Trikonasana, Ardha Matsyendrasana.',
    recommendedPranayama:
      'Kapalabhati, Anulom-Vilom, Sheetali (for hyperacidity).',
    keyBenefits:
      'Enhances peristalsis and digestion, eases gas and bloating, and relieves abdominal discomfort.',
    safetyPrecautions:
      'Only Vajrasana should be practiced after meals; do all other poses on an empty stomach; avoid Kapalabhati in ulcers or hernia.',
  },
  {
    id: 'heart-problems',
    index: 13,
    name: 'Heart Problems (Preventive & Mild Rehab)',
    category: 'cardiovascular-metabolic',
    categoryLabel: 'Cardiovascular & Metabolic',
    therapeuticGoal:
      'Improve gentle peripheral circulation, reduce cardiac workload, and lower emotional stress safely.',
    usefulAsanas:
      'Shavasana, Sukhasana, gentle Tadasana, Vajrasana, Chair-supported Restorative poses.',
    recommendedPranayama:
      'Slow Anulom-Vilom (no retention), Bhramari, Deep Abdominal Breathing.',
    keyBenefits:
      'Supports healthy blood circulation, lowers blood pressure and stress, and strengthens cardiac resilience.',
    safetyPrecautions:
      'STRICTLY AVOID Kapalabhati, Bhastrika, breath retention, inversions, and strenuous backbends; practice only with cardiologist approval.',
  },
  {
    id: 'arthritis-joint-pain',
    index: 14,
    name: 'Joint Pain & Arthritis',
    category: 'spine-joints',
    categoryLabel: 'Spine & Joints',
    therapeuticGoal:
      'Reduce joint stiffness, improve synovial fluid circulation, and gently restore range of motion.',
    usefulAsanas:
      'Sukshma Vyayama (gentle joint rotations), Tadasana, Ardha Chakrasana, Bhujangasana, Setu Bandhasana.',
    recommendedPranayama:
      'Anulom-Vilom, Deep Breathing, Bhramari.',
    keyBenefits:
      'Improves joint mobility, reduces stiffness and inflammation, and relieves chronic joint discomfort.',
    safetyPrecautions:
      'Avoid deep knee-bending poses (Vajrasana, Padmasana, Utkatasana) during acute knee pain or joint swelling.',
  },
  {
    id: 'migraine-headache',
    index: 15,
    name: 'Migraine & Tension Headaches',
    category: 'mind-sleep',
    categoryLabel: 'Mind & Sleep',
    therapeuticGoal:
      'Relax cranial and neck tension, calm nervous sensitivity, and reduce headache frequency.',
    usefulAsanas:
      'Shavasana, Balasana, Sukhasana, Marjariasana (Cat–Cow), Viparita Karani.',
    recommendedPranayama:
      'Anulom-Vilom, gentle Bhramari, Sheetali, Deep Breathing.',
    keyBenefits:
      'Relieves headache intensity, calms the nervous system, and reduces migraine attack frequency.',
    safetyPrecautions:
      'Avoid headstands/inversions (Sirsasana), bright lights, and forceful Kapalabhati during an active migraine episode.',
  },
];
