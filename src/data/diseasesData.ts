export type DiseaseCategory =
  | 'metabolic'
  | 'cardiorespiratory'
  | 'musculoskeletal'
  | 'digestiveMental';

export interface RecommendedAsana {
  name: string;
  sanskritName: string;
  holdDuration: string;
  steps: string[];
  benefit: string;
}

export interface DiseaseProtocol {
  id: string;
  index: number;
  name: string;
  teluguName: string;
  category: DiseaseCategory;
  categoryLabel: string;
  overview: string;
  causes: string[];
  recommendedAsanas: RecommendedAsana[];
  pranayamaAndKriyas: {
    name: string;
    duration: string;
    instructions: string;
  }[];
  panchakosha: {
    annamaya: string;
    pranamaya: string;
    manomaya: string;
    vijnanamaya: string;
    anandamaya: string;
  };
  yogicDiet: {
    pathya: string[];
    apathya: string[];
  };
  contraindications: string[];
  clinicalOutcome: string;
  hasBmiCalculator?: boolean;
}

export const DISEASE_CATEGORIES: { id: 'all' | DiseaseCategory; label: string }[] = [
  { id: 'all', label: 'All 16 Conditions' },
  { id: 'metabolic', label: 'Metabolic & Hormonal (6)' },
  { id: 'cardiorespiratory', label: 'Cardiovascular & Respiratory (3)' },
  { id: 'musculoskeletal', label: 'Musculoskeletal & Neurological (3)' },
  { id: 'digestiveMental', label: 'Digestive & Mental Wellness (4)' },
];

export const DISEASES_DATA: DiseaseProtocol[] = [
  {
    id: 'diabetes-mellitus',
    index: 1,
    name: 'Diabetes Mellitus (Type 1 & 2)',
    teluguName: 'మధుమేహం (టైప్ 1 & 2)',
    category: 'metabolic',
    categoryLabel: 'Metabolic & Hormonal',
    overview:
      'Diabetes Mellitus is a chronic metabolic disorder characterized by elevated blood glucose resulting from insufficient insulin secretion (Type 1) or peripheral insulin resistance (Type 2). Yoga therapy focuses on gentle abdominal compression, muscular glucose uptake, autonomic stress reduction, and disciplined meal rhythm.',
    causes: [
      'Autoimmune destruction of pancreatic beta cells (Type 1) or genetic predisposition (Type 2).',
      'Sedentary lifestyle, visceral adiposity, and refined carbohydrate overload.',
      'Chronic psychological stress elevating cortisol and counter-regulatory hormones.',
      'Irregular sleep patterns disrupting circadian insulin sensitivity.',
    ],
    recommendedAsanas: [
      {
        name: 'Mandukasana (Frog Pose)',
        sanskritName: 'मण्डूकासन',
        holdDuration: '30–60 sec × 3 rounds',
        steps: [
          'Sit comfortably in Vajrasana (or on a folded blanket if ankles feel tight).',
          'Make loose fists with thumbs tucked inside and press softly on either side of the navel.',
          'Exhale smoothly and fold forward keeping spine long, gazing gently ahead.',
          'Maintain steady abdominal breathing, then inhale gently back upright.',
        ],
        benefit: 'Delivers gentle rhythmic stimulation to the pancreas and abdominal organs.',
      },
      {
        name: 'Ardha Matsyendrasana (Half Spinal Twist)',
        sanskritName: 'अर्ध मत्स्येन्द्रासन',
        holdDuration: '30 sec each side',
        steps: [
          'Sit tall with legs extended; bend right knee placing foot beside left thigh.',
          'Inhale lengthening spine; exhale twisting right bringing left elbow outside right knee.',
          'Keep both sitting bones grounded and breathe gently into the lower ribs.',
          'Unwind smoothly and repeat symmetrically on the opposite side.',
        ],
        benefit: 'Enhances visceral circulation and improves peripheral glucose utilization.',
      },
      {
        name: 'Pawanmuktasana (Wind-Relieving Pose)',
        sanskritName: 'पवनमुक्तासन',
        holdDuration: '30 sec × 2 rounds',
        steps: [
          'Lie supine with feet together; inhale and draw both knees softly toward the chest.',
          'Clasp shins lightly with fingers and relax shoulders away from ears.',
          'Keep head resting flat if neck is sensitive, or lift forehead gently toward knees.',
          'Breathe softly into the belly for 6 breaths before releasing slowly.',
        ],
        benefit: 'Aids digestion, eases bloating, and relaxes lumbar tension.',
      },
    ],
    pranayamaAndKriyas: [
      { name: 'Nadi Shodhana', duration: '8–10 min', instructions: 'Gentle alternate nostril breathing without retention (4:4 or 4:6 ratio) to lower cortisol.' },
      { name: 'Kapalabhati (Type 2 only, if no BP issue)', duration: '3 rounds × 30 strokes', instructions: 'Moderate gentle abdominal exhalations on empty stomach morning only.' },
      { name: 'Bhramari Pranayama', duration: '7 rounds', instructions: 'Soft humming exhale calming stress-linked hyperglycemia spikes.' },
    ],
    panchakosha: {
      annamaya: 'Mandukasana, Ardha Matsyendrasana, moderate Surya Namaskara (6 rounds), daily 30-min brisk walk, fiber-rich low-GI meals.',
      pranamaya: 'Nadi Shodhana and gentle Bhramari restoring parasympathetic insulin sensitivity.',
      manomaya: 'Daily 15-min Yoga Nidra and Cyclic Meditation reducing emotional eating and stress cortisol.',
      vijnanamaya: 'Mindful tracking of fasting/post-meal readings and structured meal timing (Mitahara).',
      anandamaya: 'Gratitude reflection cultivating steady lifestyle adherence rather than anxious perfectionism.',
    },
    yogicDiet: {
      pathya: ['Whole millets (Ragi, Jowar, Foxtail)', 'Bitter gourd (Karela), Fenugreek seeds (soaked overnight)', 'Leafy greens, drumstick, bottle gourd, cucumber', 'Moong dal sprouts, buttermilk, almonds/walnuts in small portions'],
      apathya: ['Refined sugar, sweets, sweetened beverages', 'Polished white rice in excess, maida bakery items', 'Deep-fried snacks, late heavy dinners', 'Skipped meals that trigger rebound overeating or hypoglycemia'],
    },
    contraindications: [
      'Do not stop or lower insulin/oral medications without physician consultation.',
      'Check blood glucose before vigorous practice to prevent hypoglycemia (< 70 mg/dL); keep a quick snack nearby.',
      'Avoid forceful inversions and head-down poses in diabetic retinopathy.',
      'Avoid Kapalabhati in severe hypertension, pregnancy, or autonomic neuropathy.',
    ],
    clinicalOutcome:
      'In peer-reviewed lifestyle studies combining daily 45-minute yoga therapy, walking, and diet over 12 weeks, participants with Type 2 Diabetes consistently demonstrated meaningful reductions in HbA1c (0.5%–1.0%), fasting glucose stability, waist circumference, and perceived stress alongside standard medical care.',
  },
  {
    id: 'obesity',
    index: 2,
    name: 'Obesity & Weight Management',
    teluguName: 'ఊబకాయం (స్థూలకాయం)',
    category: 'metabolic',
    categoryLabel: 'Metabolic & Hormonal',
    overview:
      'Obesity involves excessive adipose accumulation linked to metabolic syndrome, joint loading, and insulin resistance. Classical yoga addresses obesity sustainably through energetic Surya Namaskara, thyroid-and-digestive toning, mindful satiety awareness (Mitahara), and emotional stress regulation.',
    causes: [
      'Sustained caloric surplus combined with sedentary desk-bound routines.',
      'Hypothyroidism, PCOS, or endocrine imbalance slowing basal metabolic rate.',
      'Stress-driven emotional eating, poor sleep, and late-night snacking.',
      'Loss of lean muscle mass from insufficient functional movement.',
    ],
    recommendedAsanas: [
      {
        name: 'Surya Namaskara (Moderate Pace)',
        sanskritName: 'सूर्य नमस्कार',
        holdDuration: '6–12 rounds daily',
        steps: [
          'Progress gradually from 4 gentle rounds up to 12 steady rounds over 4–6 weeks.',
          'Synchronize every transition with deep nasal breathing.',
          'Rest 1–2 minutes in Shavasana after completion until pulse settles.',
        ],
        benefit: 'Elevates heart rate safely, mobilizes large muscle groups, and stimulates metabolic expenditure.',
      },
      {
        name: 'Naukasana (Boat Pose)',
        sanskritName: 'नौकासन',
        holdDuration: '15–30 sec × 3',
        steps: [
          'Lie supine with feet together and arms alongside thighs.',
          'Inhale and gently lift chest and legs ~30° keeping knees straight or softly bent.',
          'Keep shoulders broad and gaze toward toes with steady breathing.',
        ],
        benefit: 'Strengthens deep abdominal musculature and ignites digestive fire (Jatharagni).',
      },
      {
        name: 'Trikonasana (Triangle Pose)',
        sanskritName: 'त्रिकोणासन',
        holdDuration: '30 sec each side',
        steps: [
          'Step feet comfortably wide; turn right foot out 90° and left slightly inward.',
          'Inhale arms parallel to floor; exhale hinging laterally over right leg.',
          'Rest lower hand lightly on shin/block and extend top arm upward comfortably.',
        ],
        benefit: 'Tones lateral oblique waistlines, thighs, and hips while expanding chest capacity.',
      },
    ],
    pranayamaAndKriyas: [
      { name: 'Kapalabhati', duration: '3 rounds × 40–60 strokes', instructions: 'Steady rhythmic exhalations stimulating abdominal toning (only if BP is normal).' },
      { name: 'Surya Bhedana (mild, winter/morning)', duration: '5 min', instructions: 'Gentle right-nostril inhalation, left-nostril exhalation warming sluggish metabolism.' },
      { name: 'Laghu Shankhaprakshalana (monthly supervised)', duration: 'Supervised morning', instructions: 'Periodic digestive reset under qualified guidance only.' },
    ],
    panchakosha: {
      annamaya: 'Dynamic Surya Namaskara, standing strength flows, brisk walking, Mitahara (filling stomach half with solids, quarter water, quarter empty).',
      pranamaya: 'Kapalabhati and right-nostril breathing gently stimulating metabolic vitality.',
      manomaya: 'Mindful slow chewing (no screens during meals) dismantling stress-eating reflexes.',
      vijnanamaya: 'Tracking weekly waist-to-height ratio, sleep hours, and daily consistency.',
      anandamaya: 'Self-compassion cultivating sustainable joyful movement over crash dieting.',
    },
    yogicDiet: {
      pathya: ['Warm water with lemon/ginger upon waking', 'High-fiber seasonal vegetables, clear lentil soups, sprouted pulses', 'Whole unrefined grains (barley, oats, millets)', 'Early light dinner at least 2.5–3 hours before sleep'],
      apathya: ['Sugary sodas, packaged snacks, refined flour pastries', 'Late-night heavy fried meals', 'Frequent mindless grazing between meals', 'Extreme starvation crash diets causing muscle loss'],
    },
    contraindications: [
      'Protect knees and lower back using gentle chair/wall variations when starting with higher BMI.',
      'Avoid rapid jumps or high-impact transitions until joint stability improves.',
      'Screen blood pressure and thyroid levels prior to vigorous Surya Namaskara or Kapalabhati.',
    ],
    clinicalOutcome:
      'Structured 16-week yoga lifestyle cohorts show steady reductions in BMI, waist circumference (3–6 cm), lipid ratios, and emotional binge scores with notably better long-term adherence than restrictive short-term diets.',
    hasBmiCalculator: true,
  },
  {
    id: 'thyroid-general',
    index: 3,
    name: 'Thyroid Health (General)',
    teluguName: 'థైరాయిడ్ సమస్యలు (సాధారణ)',
    category: 'metabolic',
    categoryLabel: 'Metabolic & Hormonal',
    overview:
      'The butterfly-shaped thyroid gland regulates metabolism, body temperature, heart rhythm, and energy via T3 and T4 hormones. Yoga therapy supports balanced hypothalamic-pituitary-thyroid signaling through gentle throat-region awareness, Ujjayi breath, and autonomic stress moderation.',
    causes: [
      'Autoimmune thyroiditis (Hashimoto’s or Graves’ disease).',
      'Iodine/selenium nutritional imbalance and chronic endocrine disruptor exposure.',
      'Prolonged psychological stress altering HPA-axis signaling.',
      'Genetic susceptibility and hormonal life transitions.',
    ],
    recommendedAsanas: [
      {
        name: 'Setu Bandhasana (Bridge Pose)',
        sanskritName: 'सेतु बन्धासन',
        holdDuration: '30–45 sec × 2',
        steps: [
          'Lie supine with knees bent, feet hip-width apart near pelvis.',
          'Inhale gently lifting hips and mid-back; soften sternum toward chin without straining neck.',
          'Breathe smoothly into chest cavity, then lower vertebra by vertebra.',
        ],
        benefit: 'Creates gentle, safe throat stimulation suitable for both hypo- and hyper-trends.',
      },
      {
        name: 'Bhujangasana (Gentle Cobra)',
        sanskritName: 'भुजङ्गासन',
        holdDuration: '20–30 sec × 3',
        steps: [
          'Lie prone with palms softly under shoulders and legs relaxed together.',
          'Inhale lifting chest smoothly keeping lower ribs grounded and elbows bent.',
          'Lengthen the front throat moderately without jamming the cervical spine.',
        ],
        benefit: 'Expands front neck circulation and lifts thoracic posture.',
      },
    ],
    pranayamaAndKriyas: [
      { name: 'Ujjayi Pranayama', duration: '8–10 min', instructions: 'Soft ocean-sound throat breath stimulating vagal-laryngeal harmony.' },
      { name: 'Nadi Shodhana', duration: '10 min', instructions: 'Balances autonomic nervous drive gently across both thyroid states.' },
    ],
    panchakosha: {
      annamaya: 'Gentle neck-opening poses, steady walking, selenium- and zinc-rich whole foods.',
      pranamaya: 'Soft Ujjayi breath and balanced alternate-nostril breathing.',
      manomaya: 'Vishuddha (throat center) mindful expression and unhurried quiet rest.',
      vijnanamaya: 'Consistent morning medication spacing (30–45 min before breakfast) and periodic TSH/T3/T4 monitoring.',
      anandamaya: 'Quiet contentment lowering chronic inner urgency.',
    },
    yogicDiet: {
      pathya: ['Fresh cooked seasonal vegetables, lentils, whole grains', 'Brazil nuts/pumpkin seeds (selenium & zinc in moderation)', 'Warm herbal infusions, fresh fruits, balanced iodized salt'],
      apathya: ['Highly processed soy isolates and ultra-refined foods', 'Excessive caffeine disrupting sleep and cortisol', 'Skipping prescribed thyroid hormone monitoring'],
    },
    contraindications: [
      'Avoid deep unsupported Sarvangasana/Halasana if cervical spondylosis, high BP, or severe neck stiffness is present.',
      'Never discontinue prescribed Levothyroxine or anti-thyroid medication independently.',
    ],
    clinicalOutcome:
      'Regular yoga practice paired with appropriate medical treatment supports improved fatigue scores, resting heart-rate harmony, sleep quality, and mood stabilization across thyroid patients.',
  },
  {
    id: 'hyperthyroidism',
    index: 4,
    name: 'Hyperthyroidism',
    teluguName: 'హైపర్ థైరాయిడిజం (అతి చురుకైన థైరాయిడ్)',
    category: 'metabolic',
    categoryLabel: 'Metabolic & Hormonal',
    overview:
      'Hyperthyroidism results from excessive thyroid hormone production, accelerating heart rate, metabolism, heat intolerance, tremor, and nervous anxiety. Yoga therapy prioritizes COOLING, calming, restorative sequences without heating dynamic exertion.',
    causes: ['Graves’ autoimmune disease.', 'Thyroid nodules or acute thyroiditis.', 'Excess thyroid hormone replacement dosage.'],
    recommendedAsanas: [
      {
        name: 'Shavasana & Supported Viparita Karani',
        sanskritName: 'शवासन · विपरीत करणी',
        holdDuration: '5–10 min',
        steps: ['Place a folded bolster gently under hips with legs resting easily up a wall.', 'Soften jaw, eyes, and throat completely.', 'Focus purely on slow effortless exhalation.'],
        benefit: 'Cools excessive sympathetic overdrive and slows rapid resting pulse.',
      },
      {
        name: 'Balasana (Supported Child Pose)',
        sanskritName: 'बालासन',
        holdDuration: '2–3 min',
        steps: ['Kneel comfortably letting forehead rest on folded cushions or palms.', 'Allow shoulders to drape loosely downward.', 'Breathe gently into the lower back ribs.'],
        benefit: 'Grounds nervous agitation and relieves trembling fatigue.',
      },
    ],
    pranayamaAndKriyas: [
      { name: 'Shitali & Sitkari Pranayama', duration: '7 min', instructions: 'Cooling tongue-inhale, nasal-exhale calming heat and restlessness.' },
      { name: 'Chandra Bhedana', duration: '5 min', instructions: 'Gentle left-nostril inhale, right-nostril exhale lowering rapid pulse.' },
      { name: 'Bhramari', duration: '7 rounds', instructions: 'Soothing cranial resonance relieving anxiety and insomnia.' },
    ],
    panchakosha: {
      annamaya: 'Gentle restorative postures only; avoid fast power yoga or heavy sweating.',
      pranamaya: 'Cooling Shitali, Sitkari, and Chandra Bhedana slowing elevated cardiac tempo.',
      manomaya: 'Extended Yoga Nidra easing irritability, restlessness, and racing thoughts.',
      vijnanamaya: 'Routine endocrinology checkups tracking pulse, weight, and free T3/T4.',
      anandamaya: 'Resting peacefully in silent stillness accepting recovery tempo.',
    },
    yogicDiet: {
      pathya: ['Cooling foods: cucumber, tender coconut water, melons, milk, moong soup', 'Steamed cruciferous vegetables (broccoli, cabbage, cauliflower in normal portions)', 'Whole oats, barley, almonds soaked overnight'],
      apathya: ['Excessive spicy chili, garlic, deep-fried foods, stimulants', 'Coffee, strong black tea, energy drinks', 'Seaweed/kelp iodine supplements without doctor approval'],
    },
    contraindications: [
      'Avoid heating practices: fast Surya Namaskara, Kapalabhati, Bhastrika, Surya Bhedana.',
      'Avoid extreme neck-compressing Sarvangasana during active flare-ups.',
    ],
    clinicalOutcome:
      'Cooling restorative yoga helps lower resting heart rate, improve sleep duration, and reduce anxiety severity while anti-thyroid therapy normalizes hormone levels.',
  },
  {
    id: 'hypothyroidism',
    index: 5,
    name: 'Hypothyroidism',
    teluguName: 'హైపో థైరాయిడిజం (మందకొడి థైరాయిడ్)',
    category: 'metabolic',
    categoryLabel: 'Metabolic & Hormonal',
    overview:
      'Hypothyroidism is characterized by underactive thyroid hormone output leading to lethargy, cold intolerance, weight gain, constipation, and low mood. Yoga therapy applies gently energizing Surya Namaskara, chest/throat-opening postures, Ujjayi breath, and brisk morning consistency.',
    causes: ['Hashimoto’s autoimmune thyroiditis.', 'Iodine deficiency or post-thyroidectomy states.', 'Chronic fatigue/stress disrupting endocrine balance.'],
    recommendedAsanas: [
      {
        name: 'Sarvangasana (Supported Shoulder Stand / Modification)',
        sanskritName: 'सर्वाङ्गासन',
        holdDuration: '30–60 sec (or Chair Setu Bandha)',
        steps: ['Use 2–3 firm folded blankets under shoulders so the neck remains completely free of compression.', 'Lift legs smoothly upward supporting lower back firmly with palms.', 'Skip entirely if high BP or neck pain exists; substitute Setu Bandhasana.'],
        benefit: 'Classically revered in Hatha texts for stimulating sluggish anterior neck circulation.',
      },
      {
        name: 'Matsyasana (Fish Pose — Counter Pose)',
        sanskritName: 'मत्स्यासन',
        holdDuration: '30 sec',
        steps: ['Lie supine with palms underneath hips.', 'Inhale gently arching chest upward letting crown rest softly with minimal weight.', 'Take 5 full diaphragmatic breaths opening the front throat and ribs.'],
        benefit: 'Opens front throat, reverses slouching, and counters neck flexion.',
      },
      {
        name: 'Ushtrasana (Camel Pose)',
        sanskritName: 'उष्ट्रासन',
        holdDuration: '20–30 sec × 2',
        steps: ['Kneel hip-width apart supporting lower back with palms (Ardha Ushtrasana).', 'Lift sternum upward expanding front torso smoothly.', 'Keep neck comfortably neutral without dropping head abruptly.'],
        benefit: 'Awakens daytime energy and stimulates thoracic endocrine flow.',
      },
    ],
    pranayamaAndKriyas: [
      { name: 'Ujjayi Pranayama', duration: '10 min', instructions: 'Gentle warming ocean breath energizing throat region.' },
      { name: 'Kapalabhati (if BP normal)', duration: '3 rounds × 30 strokes', instructions: 'Clears sluggish lethargy and warms core metabolism.' },
      { name: 'Surya Bhedana', duration: '5 min', instructions: 'Gentle right-nostril activation suitable for cold/fatigued mornings.' },
    ],
    panchakosha: {
      annamaya: 'Invigorating morning Surya Namaskara (6–10 rounds), Ushtrasana, Matsyasana, brisk sunlight walk.',
      pranamaya: 'Ujjayi and gentle morning energizing breathwork.',
      manomaya: 'Active positive affirmations and morning chanting countering brain fog.',
      vijnanamaya: 'Regular morning hormone tablet timing away from calcium/iron supplements.',
      anandamaya: 'Engaging joyfully with purposeful morning routines.',
    },
    yogicDiet: {
      pathya: ['Warm freshly cooked balanced meals, moong khichdi, ginger-turmeric infusions', 'Selenium/zinc sources (pumpkin seeds, legumes, whole millets)', 'Hydrating warm water throughout morning'],
      apathya: ['Heavy cold refrigerated leftovers, excess raw goitrogens in large juice quantities', 'Refined sugars and deep-fried sluggish foods'],
    },
    contraindications: [
      'Avoid Sarvangasana and Halasana in uncontrolled BP, cervical spondylosis, vertigo, or glaucoma.',
      'Avoid over-exertion if experiencing uncompensated cardiac bradycardia.',
    ],
    clinicalOutcome:
      'Consistent 12-week yoga regimens in hypothyroid adults improve vitality scores, bowel regularity, lipid profile, and mild weight management alongside medical replacement.',
  },
  {
    id: 'pcos-pcod',
    index: 6,
    name: 'PCOS / PCOD',
    teluguName: 'పీసీఓఎస్ / పీసీఓడీ',
    category: 'metabolic',
    categoryLabel: 'Metabolic & Hormonal',
    overview:
      'Polycystic Ovary Syndrome (PCOS) involves hormonal imbalance, irregular ovulation, insulin resistance, and elevated stress sensitivity. Yoga therapy targets pelvic micro-circulation, weight/insulin balance, and calm HPA-ovarian axis communication.',
    causes: ['Insulin resistance driving androgen elevation.', 'Chronic stress elevating cortisol and disrupting GnRH pulsing.', 'Sedentary routines and high-glycemic processed diets.', 'Genetic predisposition.'],
    recommendedAsanas: [
      {
        name: 'Baddha Konasana (Butterfly Pose)',
        sanskritName: 'बद्धकोणासन',
        holdDuration: '1–2 min gentle fluttering + static hold',
        steps: ['Sit tall bringing soles of feet together drawing heels gently inward.', 'Support knees with cushions if hips feel tight.', 'Breathe deeply into lower pelvis keeping spine erect.'],
        benefit: 'Improves pelvic blood flow and softens inner-thigh tension.',
      },
      {
        name: 'Malasana (Garland Squat)',
        sanskritName: 'मलासन',
        holdDuration: '30–45 sec × 2',
        steps: ['Stand slightly wider than hips turning toes softly outward.', 'Squat down comfortably (place rolled mat under heels if needed).', 'Bring palms to heart center pressing elbows gently inside knees.'],
        benefit: 'Strengthens pelvic floor and tones lower abdominal organs.',
      },
      {
        name: 'Chakki Chalanasana (Churning the Mill)',
        sanskritName: 'चक्की चलनासन',
        holdDuration: '8 circles clockwise + 8 anti-clockwise',
        steps: ['Sit tall with legs stretched wide apart, hands interlaced ahead.', 'Sweep torso forward, sideways, and gently back in smooth circles keeping arms straight.', 'Coordinate breath exhaling forward, inhaling circling back.'],
        benefit: 'Stimulates abdominal-pelvic circulation and reduces lumbar stagnation.',
      },
    ],
    pranayamaAndKriyas: [
      { name: 'Nadi Shodhana', duration: '10 min', instructions: 'Balances neuro-endocrine stress signaling smoothly.' },
      { name: 'Bhramari', duration: '9 rounds', instructions: 'Deeply lowers stress-related cortisol and improves sleep rhythm.' },
      { name: 'Kapalabhati (avoid during menstruation)', duration: '2 rounds × 30', instructions: 'Supports insulin sensitivity outside heavy menstrual days.' },
    ],
    panchakosha: {
      annamaya: 'Pelvic-opening asanas, steady Surya Namaskara, daily walking, low-GI wholesome nutrition.',
      pranamaya: 'Balancing alternate nostril breathing harmonizing lunar-solar cycles.',
      manomaya: 'Yoga Nidra easing body-image distress, irritability, and hormonal mood swings.',
      vijnanamaya: 'Cycle journaling tracking sleep, energy, stress, and nutritional triggers.',
      anandamaya: 'Nurturing feminine self-acceptance and rhythmic living aligned with nature.',
    },
    yogicDiet: {
      pathya: ['Flaxseeds, cinnamon, spearmint tea, soaked fenugreek', 'Leafy greens, high-fiber whole millets, beans, berries', 'Healthy fats (walnuts, olive oil, sesame seeds in moderation)'],
      apathya: ['Refined sugars, white flour, sweetened sodas, trans fats', 'Excessive dairy/processed snacks if triggering acne inflammation', 'Late irregular night eating'],
    },
    contraindications: [
      'During active heavy menstruation, replace abdominal compressions and inversions with gentle resting poses (Supta Baddha Konasana, Shavasana).',
      'Always evaluate thyroid and insulin panels with a gynecologist/endocrinologist.',
    ],
    clinicalOutcome:
      'Randomized trials comparing holistic yoga therapy to conventional exercise in PCOS report significantly greater reductions in anxiety, free androgen levels, fasting insulin, and menstrual irregularity over 12 weeks.',
  },
  {
    id: 'high-bp',
    index: 7,
    name: 'High BP (Hypertension)',
    teluguName: 'అధిక రక్తపోటు (హై బీపీ)',
    category: 'cardiorespiratory',
    categoryLabel: 'Cardiovascular & Respiratory',
    overview:
      'Hypertension places sustained pressure on arterial walls, raising cardiovascular risk. Yoga therapy lowers vascular sympathetic tone through slow, non-straining breath ratios (1:2 exhale lengthening), gentle supported postures, Bhramari, and deep Yoga Nidra.',
    causes: ['Chronic stress activating sympathetic vasoconstriction.', 'Excess dietary sodium, low potassium intake, and obesity.', 'Sedentary lifestyle and sleep apnea.', 'Genetic and renal vascular factors.'],
    recommendedAsanas: [
      {
        name: 'Tadasana (Gentle Grounded Mountain)',
        sanskritName: 'ताडासन',
        holdDuration: '30 sec × 2 (arms down or gentle raise)',
        steps: ['Stand steady feet hip-width apart; distribute weight evenly across heels and toes.', 'Lengthen crown softly without tensing shoulders or holding breath.', 'Keep eyes soft and breathe smoothly down into the abdomen.'],
        benefit: 'Grounds posture calmly without elevating intrathoracic pressure.',
      },
      {
        name: 'Vajrasana / Sukhasana (Calm Seated Breath)',
        sanskritName: 'वज्रासन · सुखासन',
        holdDuration: '5 min',
        steps: ['Sit tall resting palms down on thighs (Grounding Chin/Apana Mudra).', 'Soften jaw and facial muscles completely.', 'Allow natural exhalation to elongate smoothly.'],
        benefit: 'Triggers baroreceptor calming feedback slowing arterial tone.',
      },
      {
        name: 'Shavasana with Abdominal Breath',
        sanskritName: 'शवासन',
        holdDuration: '10–15 min',
        steps: ['Lie flat with a small rolled cushion under knees so lower back relaxes completely.', 'Let palms face gently upward beside the body.', 'Count smooth breaths backward from 18 to 1 exhaling slowly.'],
        benefit: 'One of the most effective classical tools for immediate gentle BP settling.',
      },
    ],
    pranayamaAndKriyas: [
      { name: 'Chandra Bhedana (no retention)', duration: '7–10 min', instructions: 'Inhale gently left nostril, exhale gently right nostril cooling arterial pressure.' },
      { name: 'Bhramari Pranayama', duration: '9–11 rounds', instructions: 'Soft humming exhale proven to elevate nitric oxide & calm vagal tone.' },
      { name: 'Sheetali / Sitkari (warm weather)', duration: '5 min', instructions: 'Slow cooling exhale lowering evening tension.' },
    ],
    panchakosha: {
      annamaya: 'Gentle slow non-inverted poses, light daily walking, DASH-aligned sattvic low-salt food.',
      pranamaya: 'Strictly NO Kumbhaka (breath retention); emphasize slow 1:2 exhale lengthening and Bhramari.',
      manomaya: 'Daily 20-min Yoga Nidra shifting chronic urgency into serene patience.',
      vijnanamaya: 'Calm home BP logging and consistent antihypertensive adherence.',
      anandamaya: 'Cultivating forgiveness and unhurried presence (Aparigraha & Santosha).',
    },
    yogicDiet: {
      pathya: ['Potassium-rich fresh fruits (banana, pomegranate, tender coconut), spinach, bottle gourd', 'Oats, flaxseed, hibiscus or tulsi herbal tea', 'Steamed vegetables seasoned with herbs, cumin, lemon instead of extra salt'],
      apathya: ['Pickles, papads, salted chips, canned soups, soy sauce', 'Excess caffeine, smoking, alcohol', 'Red meat, heavy saturated fried snacks'],
    },
    contraindications: [
      'STRICTLY AVOID head-below-heart inversions (Shirshasana, Sarvangasana, deep Padahastasana).',
      'STRICTLY AVOID breath retention (Kumbhaka), Kapalabhati, Bhastrika, and rapid Surya Namaskara.',
      'Never stop prescribed BP medications suddenly.',
    ],
    clinicalOutcome:
      'Consistent gentle breathing and Yoga Nidra practice reduces systolic BP by an average of 5–10 mmHg and diastolic BP by 3–6 mmHg across 8–12 week integrative trials.',
  },
  {
    id: 'heart-problems',
    index: 8,
    name: 'Heart Problems (Coronary & Cardiac Care)',
    teluguName: 'హృదయ సమస్యలు',
    category: 'cardiorespiratory',
    categoryLabel: 'Cardiovascular & Respiratory',
    overview:
      'Supportive cardiac yoga complements cardiology rehabilitation by easing myocardial oxygen demand, reducing inflammatory stress, improving endothelial relaxation, and strengthening gentle aerobic endurance safely.',
    causes: ['Atherosclerosis linked to elevated LDL, diabetes, smoking, and hypertension.', 'Chronic sympathetic distress elevating blood viscosity and arterial spasm.', 'Sedentary lifestyle and poor sleep quality.'],
    recommendedAsanas: [
      {
        name: 'Sukshma Vyayama (Chair or Seated)',
        sanskritName: 'सूक्ष्म व्यायाम',
        holdDuration: '10–15 min gentle',
        steps: ['Perform slow wrist, elbow, shoulder, ankle, and neck-turn movements coordinated with calm breathing.', 'Keep heart rate comfortable (able to speak softly throughout).'],
        benefit: 'Improves peripheral venous return safely with zero cardiac strain.',
      },
      {
        name: 'Supported Setu Bandhasana (Mild Elevation)',
        sanskritName: 'सेतु बन्धासन (सपोर्टेड)',
        holdDuration: '1 min resting on bolster',
        steps: ['Place a gentle cushion under the sacrum only (low lift).', 'Soften arms wide opening the rib cage comfortably.'],
        benefit: 'Eases chest tightness and supports calm diaphragmatic breathing.',
      },
    ],
    pranayamaAndKriyas: [
      { name: 'Nadi Shodhana (gentle, NO retention)', duration: '10 min', instructions: 'Smooth continuous unhurried breath balancing autonomic cardiac drive.' },
      { name: 'Bhramari', duration: '7 rounds', instructions: 'Soft resonance reducing anxious chest palpitations.' },
    ],
    panchakosha: {
      annamaya: 'Cardiologist-cleared gentle walking + chair-supported stretches + low-saturated-fat whole plant meals.',
      pranamaya: 'Calm slow nasal breathing strictly avoiding breath holding or rapid hyperventilation.',
      manomaya: 'Guided Yoga Nidra and compassionate emotional counseling reducing fear after cardiac events.',
      vijnanamaya: 'Adherence to lipid/BP targets, medications, and smoke-free living.',
      anandamaya: 'Deep gratitude and loving connection (Anahata harmony).',
    },
    yogicDiet: {
      pathya: ['Whole oats, barley, legumes, walnuts (small handful), flaxseed', 'Seasonal colored vegetables, pomegranate, garlic/turmeric in normal cooking', 'Steamed/sautéed preparations with minimal heart-healthy oil'],
      apathya: ['Trans fats, vanaspati, deep-fried street foods, processed meats', 'High sodium pickles/snacks, excess sugar, tobacco, heavy alcohol'],
    },
    contraindications: [
      'Avoid all inversions, rapid dynamic flows, heavy abdominal holds, Bhastrika, Kapalabhati, and Kumbhaka.',
      'STOP immediately and seek medical care if chest pressure, jaw/arm pain, acute dizziness, or breathlessness occurs.',
    ],
    clinicalOutcome:
      'Cardiac rehabilitation studies (e.g., Dean Ornish & Indian integrative cohorts) confirm improved exercise tolerance, angina relief, mood stability, and favorable lipid modulation.',
  },
  {
    id: 'bronchial-asthma',
    index: 9,
    name: 'Bronchial Asthma',
    teluguName: 'ఆస్తమా (ఉబ్బసం)',
    category: 'cardiorespiratory',
    categoryLabel: 'Cardiovascular & Respiratory',
    overview:
      'Bronchial Asthma causes reversible airway inflammation, bronchospasm, wheezing, and breathlessness. Yoga therapy gently opens thoracic mechanics, corrects shallow upper-chest panting, clears nasal allergies, and lowers anxiety-triggered wheezing.',
    causes: ['Environmental allergens (dust, pollen, smoke, damp mold).', 'Genetic airway hyper-reactivity and respiratory infections.', 'Cold dry air, abrupt vigorous exertion, or acute emotional panic.'],
    recommendedAsanas: [
      {
        name: 'Gomukhasana (Seated Arms Opening)',
        sanskritName: 'गोमुखासन',
        holdDuration: '30 sec each side',
        steps: ['Sit tall; lift right arm overhead bending elbow, bring left arm behind back using a strap if needed.', 'Keep chest broad and breathe smoothly into side ribs.'],
        benefit: 'Expands intercostal spaces and relieves tight hunched shoulders common in asthma.',
      },
      {
        name: 'Bhujangasana (Gentle Cobra)',
        sanskritName: 'भुजङ्गासन',
        holdDuration: '20 sec × 3',
        steps: ['Lie prone; inhale elevating upper chest comfortably keeping shoulders soft.', 'Expand sternum smoothly forward while exhaling slowly.'],
        benefit: 'Strengthens accessory breathing muscles and expands anterior lung lobes.',
      },
      {
        name: 'Ushtrasana (Ardha / Supported)',
        sanskritName: 'अर्ध उष्ट्रासन',
        holdDuration: '20 sec × 2',
        steps: ['Kneel hip-width with hands supporting lower back.', 'Lift chest softly toward the ceiling without compressing lower spine.'],
        benefit: 'Improves vital chest expansion and encourages effortless nasal inhalation.',
      },
    ],
    pranayamaAndKriyas: [
      { name: 'Jala Neti (morning lukewarm)', duration: '5 min', instructions: 'Rinses allergens and mucus gently from nasal passages (use boiled cooled sterile water).' },
      { name: 'Sectional Breathing (Vibhagiya)', duration: '8 min', instructions: 'Gentle abdominal, thoracic, and clavicular breathing restoring full diaphragm movement.' },
      { name: 'Bhramari', duration: '9 rounds', instructions: 'Warm nasal vibration relaxing smooth airway tension.' },
    ],
    panchakosha: {
      annamaya: 'Chest-opening postures, gentle neck/shoulder mobility, dust-free warm practice room.',
      pranamaya: 'Diaphragmatic slowing, soft Nadi Shodhana, and warm humming Bhramari.',
      manomaya: 'Calm reassurance training so breathlessness does not escalate into panic hyperventilation.',
      vijnanamaya: 'Recognizing personal triggers and always keeping prescribed rescue inhaler accessible.',
      anandamaya: 'Cultivating trust in slow spacious breathing.',
    },
    yogicDiet: {
      pathya: ['Warm easily digestible meals, ginger-tulsi-pepper herbal tea', 'Steamed vegetables, moong dal soup, garlic/turmeric moderately', 'Warm water throughout the day'],
      apathya: ['Ice-cold beverages, curds at night, very oily heavy fried foods', 'Known individual food allergens, sulfite preservatives, dusty smoke exposure'],
    },
    contraindications: [
      'Avoid cooling breaths (Shitali/Sitkari) and cold environments that can trigger bronchospasm.',
      'Never practice forceful rapid Kapalabhati/Bhastrika during acute wheezing episodes.',
      'Always keep prescribed inhaler immediately beside the mat; yoga complements rather than replaces rescue inhalers.',
    ],
    clinicalOutcome:
      'Consistent 8–12 week integrated asthma yoga protocols show measurable reductions in weekly rescue-inhaler frequency, improved peak expiratory flow rate (PEFR), and markedly lower attack anxiety.',
  },
  {
    id: 'low-back-pain-sciatica',
    index: 10,
    name: 'Low Back Pain & Sciatica',
    teluguName: 'నడుము నొప్పి & సయాటికా',
    category: 'musculoskeletal',
    categoryLabel: 'Musculoskeletal & Neurological',
    overview:
      'Mechanical low back pain and sciatica stem from lumbar disc compression, tight hamstrings/piriformis, or weakened core stabilizers. Yoga therapy uses gentle spinal decompression, restorative prone rests, and careful strengthening while avoiding deep forward rounding.',
    causes: ['Prolonged slumped sitting and weak deep core/gluteal support.', 'Lumbar disc bulge/herniation irritating the sciatic nerve root.', 'Improper lifting mechanics and piriformis muscle tightness.'],
    recommendedAsanas: [
      {
        name: 'Makarasana (Crocodile Pose)',
        sanskritName: 'मकरासन',
        holdDuration: '3–5 min',
        steps: ['Lie prone folding elbows softly, resting forehead or cheek on stacked forearms.', 'Turn heels gently inward with toes pointing outward (relaxes sacrum).', 'Breathe deeply watching the belly push gently into the floor.'],
        benefit: 'Immediately unloads lumbar discs and calms protective back muscle spasm.',
      },
      {
        name: 'Marjariasana–Bitilasana (Gentle Cat–Cow)',
        sanskritName: 'मार्जारी आसन',
        holdDuration: '8 slow gentle cycles',
        steps: ['Come to all fours placing a folded blanket beneath knees.', 'Inhale gently lifting tailbone and sternum only slightly; avoid painful sag.', 'Exhale softly tucking tailbone only to neutral comfort.'],
        benefit: 'Hydrates intervertebral discs gently via pain-free rhythmic motion.',
      },
      {
        name: 'Ardha Shalabhasana (Single-Leg Locust)',
        sanskritName: 'अर्ध शलभासन',
        holdDuration: '15 sec each leg × 3',
        steps: ['Lie prone forehead resting on chin or folded hands.', 'Inhale lifting ONE straight leg gently just 4–6 inches keeping pelvis flat.', 'Hold briefly without straining lower back, lower slowly, then switch sides.'],
        benefit: 'Strengthens lumbar erectors and glutes safely without hyperextension.',
      },
    ],
    pranayamaAndKriyas: [
      { name: 'Slow Abdominal Breathing in Makarasana', duration: '8 min', instructions: 'Releases deep guarding fascia around the lumbosacral spine.' },
      { name: 'Nadi Shodhana', duration: '8 min', instructions: 'Lowers central pain sensitization and stress muscle tension.' },
    ],
    panchakosha: {
      annamaya: 'Zero-pain lumbar decompression, glute/core activation, ergonomic lumbar cushion while sitting.',
      pranamaya: 'Breath-synced slow movement pausing immediately before any sharp nerve twinge.',
      manomaya: 'Relaxing chronic fear-avoidance guarding around movement.',
      vijnanamaya: 'Correcting bending/lifting habits (hinging at hips, bending knees, avoiding rounded twists).',
      anandamaya: 'Patient gradual recovery rhythm trusting steady healing.',
    },
    yogicDiet: {
      pathya: ['Anti-inflammatory whole foods: turmeric, ginger, leafy greens, sesame, moong dal', 'Warm nourishing soups, adequate calcium/vitamin D sunlight exposure'],
      apathya: ['Heavy gas-forming foods that bloat the lower abdomen, very cold leftovers', 'Prolonged immobility or excessive inflammatory refined sugars'],
    },
    contraindications: [
      'STRICTLY AVOID deep forward bends (Padahastasana, Paschimottanasana) and deep seated twists in acute disc herniation or radiating sciatica.',
      'Seek urgent medical evaluation for progressive leg weakness, numbness, or bladder/bowel changes.',
    ],
    clinicalOutcome:
      'Multiple clinical guidelines (ACP, NICE) list gentle therapeutic yoga as a first-line non-pharmacologic option reducing chronic low back pain disability scores and analgesic dependence.',
  },
  {
    id: 'arthritis-joint-pain',
    index: 11,
    name: 'Arthritis & Joint Pain (OA & RA)',
    teluguName: 'కీళ్ల నొప్పులు & ఆర్థరైటిస్ (OA & RA)',
    category: 'musculoskeletal',
    categoryLabel: 'Musculoskeletal & Neurological',
    overview:
      'Osteoarthritis (degenerative cartilage wear) and Rheumatoid Arthritis (autoimmune joint inflammation) cause stiffness, pain, and reduced mobility. Gentle Sukshma Vyayama lubricates synovial joints, sustains surrounding muscle tone, and dampens inflammatory stress pathways.',
    causes: ['Wear-and-tear cartilage erosion, prior injury, excess weight loading (OA).', 'Autoimmune synovial inflammation (RA).', 'Sedentary stiffness accelerating joint loss of range.'],
    recommendedAsanas: [
      {
        name: 'Sukshma Vyayama (Complete Joint Lubrication)',
        sanskritName: 'सूक्ष्म व्यायाम',
        holdDuration: '15–20 min daily',
        steps: ['Seated comfortably on a chair or mat, gently flex/extend toes, ankles, knees, fingers, wrists, elbows, and shoulders.', 'Perform smooth pain-free rotations synced with soft breathing (8–10 reps each).'],
        benefit: 'Circulates synovial fluid nourishing avascular joint cartilage gently.',
      },
      {
        name: 'Chair Tadasana & Supported Vrikshasana',
        sanskritName: 'ताडासन · वृक्षासन (सपोर्टेड)',
        holdDuration: '30 sec',
        steps: ['Hold wall lightly for effortless balance.', 'Focus on upright axial elongation easing knee/hip joint crowding.'],
        benefit: 'Preserves functional leg strength and fall prevention safely.',
      },
    ],
    pranayamaAndKriyas: [
      { name: 'Nadi Shodhana', duration: '10 min', instructions: 'Calms inflammatory stress cytokines gently.' },
      { name: 'Bhramari & Yoga Nidra', duration: '15 min', instructions: 'Eases chronic pain perception and improves morning stiffness recovery.' },
    ],
    panchakosha: {
      annamaya: 'Warm morning oil gentle self-massage (Abhyanga) + Sukshma Vyayama + chair-supported strength.',
      pranamaya: 'Rhythmic slow exhalations dissolving pain-induced breath holding.',
      manomaya: 'Deep relaxation easing persistent pain fatigue and frustration.',
      vijnanamaya: 'Balancing gentle activity with smart rest during active inflammatory RA flares.',
      anandamaya: 'Cultivating gratitude for every pain-free range of motion.',
    },
    yogicDiet: {
      pathya: ['Warm anti-inflammatory foods: turmeric + black pepper, ginger, garlic, flaxseed/walnuts', 'Cooked easy-to-digest moong soup, leafy greens, seasonal fruits'],
      apathya: ['Very cold raw salads during flares, deep-fried trans fats, excess sugar', 'Heavy fermented/sour triggers if individually linked to RA flares'],
    },
    contraindications: [
      'During acute swollen hot RA flare-ups, avoid loading inflamed joints — perform pure breathing/relaxation and very gentle passive range only.',
      'Avoid deep kneeling poses (Vajrasana) or deep squats on arthritic knees without cushions.',
    ],
    clinicalOutcome:
      'Eight- to twelve-week gentle yoga programs demonstrate significant improvements in morning stiffness duration, grip strength, balance confidence, and joint comfort scores in both OA and RA cohorts.',
  },
  {
    id: 'migraine-headache',
    index: 12,
    name: 'Migraine Headache',
    teluguName: 'మైగ్రేన్ తలనొప్పి',
    category: 'musculoskeletal',
    categoryLabel: 'Musculoskeletal & Neurological',
    overview:
      'Migraine is a neurovascular headache disorder characterized by throbbing unilateral pain, light/sound sensitivity, and autonomic stress triggers. Consistent daily preventive yoga balances trigeminal-autonomic reactivity and reduces episode frequency and intensity.',
    causes: ['Irregular sleep, skipped meals, and dehydration.', 'Chronic neck/shoulder tension and excessive screen glare.', 'Stress let-down, hormonal fluctuations, or sensory triggers.'],
    recommendedAsanas: [
      {
        name: 'Shashankasana (Child Pose with Forehead Support)',
        sanskritName: 'शशङ्कासन',
        holdDuration: '2–3 min',
        steps: ['Place cushion beneath knees and folded blanket beneath forehead.', 'Let shoulders soften forward releasing upper trapezius tension.'],
        benefit: 'Cools sensory overstimulation and relieves neck-base tightness.',
      },
      {
        name: 'Gentle Griva Sanchalana (Neck Loosening)',
        sanskritName: 'ग्रीवा सञ्चालन',
        holdDuration: '5 min (between attacks only)',
        steps: ['Slowly nod chin slightly forward/neutral and glide ear softly toward shoulder.', 'Skip full backward head circles if sensitive.'],
        benefit: 'Releases sub-occipital tension contributing to headache onset.',
      },
    ],
    pranayamaAndKriyas: [
      { name: 'Nadi Shodhana', duration: '10 min', instructions: 'Prevents vascular autonomic swings triggering attacks.' },
      { name: 'Shitali / Sitkari', duration: '5 min', instructions: 'Gently cools overheated sensory pathways.' },
      { name: 'Soft Bhramari (between attacks)', duration: '7 rounds', instructions: 'Soothes nervous tension (skip humming during acute throbbing peaks).' },
    ],
    panchakosha: {
      annamaya: 'Consistent meal/sleep timing, proper hydration, gentle shoulder/neck release.',
      pranamaya: 'Cooling balanced nasal breathing stabilizing cranial vascular rhythm.',
      manomaya: 'Evening dark-room Yoga Nidra reducing digital sensory load.',
      vijnanamaya: 'Keeping a simple headache trigger log (sleep, screens, skipped lunch, stress).',
      anandamaya: 'Unwinding high-pressure perfectionism into calm unhurried pacing.',
    },
    yogicDiet: {
      pathya: ['Adequate water, fresh tender fruits, cooked warm vegetables, soaked almonds', 'Magnesium-rich leafy greens, pumpkin seeds, whole grains'],
      apathya: ['Skipping meals, excess caffeine withdrawal swings, aged cheeses, MSG, artificial sweeteners', 'Alcohol and excessively spicy sour heavy night meals'],
    },
    contraindications: [
      'Avoid bright Trataka candle gazing, headstand inversions, forceful Kapalabhati, and loud chanting during active migraine episodes.',
    ],
    clinicalOutcome:
      'Randomized controlled preventive trials adding daily gentle yoga to medical management document a 30%–45% drop in monthly migraine headache days and lower acute rescue medication reliance.',
  },
  {
    id: 'gas-acidity-ibs',
    index: 13,
    name: 'Gas, Acidity, Gastritis & IBS',
    teluguName: 'గ్యాస్, ఎసిడిటీ, గ్యాస్ట్రైటిస్ & IBS',
    category: 'digestiveMental',
    categoryLabel: 'Digestive & Mental Wellness',
    overview:
      'Functional digestive disorders including acid reflux, gastritis, bloating, and Irritable Bowel Syndrome reflect heightened gut-brain axis sensitivity. Yoga gently calms enteric nervous overactivity, supports rhythmic peristalsis, and fosters relaxed meal digestion.',
    causes: ['Irregular rushed eating, spicy/fried overload, excess caffeine/alcohol.', 'High stress triggering altered gut motility via vagal pathways.', 'Low dietary fiber or microbiome imbalance.'],
    recommendedAsanas: [
      {
        name: 'Vajrasana (Post-Meal Seating)',
        sanskritName: 'वज्रासन',
        holdDuration: '5–10 min after meals',
        steps: ['Kneel gently sitting back on heels (place cushion between calves and thighs if knees feel tight).', 'Rest palms down on thighs keeping spine effortlessly straight.', 'Breathe calmly — the only classical posture advised immediately after eating.'],
        benefit: 'Redirects blood flow softly toward abdominal digestion and curbs post-meal acidity.',
      },
      {
        name: 'Pawanmuktasana (Wind-Relieving)',
        sanskritName: 'पवनमुक्तासन',
        holdDuration: '30 sec each leg & both',
        steps: ['Lie supine hugging right knee gently toward chest, breathing softly into belly.', 'Repeat on left side, then gently both knees together.'],
        benefit: 'Relieves trapped intestinal gas and soothes abdominal cramping.',
      },
      {
        name: 'Supta Baddha Konasana (Reclined Butterfly)',
        sanskritName: 'सुप्त बद्धकोणासन',
        holdDuration: '3–5 min',
        steps: ['Support knees comfortably with cushions and place one palm over belly, one over chest.', 'Soften abdominal wall completely with long easy exhalations.'],
        benefit: 'Calms gut-brain cramping in stressed IBS flares.',
      },
    ],
    pranayamaAndKriyas: [
      { name: 'Shitali & Sitkari', duration: '5–7 min', instructions: 'Directly cools excess pitta heat and burning acidity.' },
      { name: 'Nadi Shodhana', duration: '10 min', instructions: 'Steadies enteric vagal tone reducing cramping urgency.' },
    ],
    panchakosha: {
      annamaya: 'Post-meal Vajrasana, Pawanmuktasana, screen-free slow chewing, regular meal clock.',
      pranamaya: 'Cooling Shitali/Sitkari and slow diaphragmatic breathing massaging the gut gently.',
      manomaya: 'Daily Yoga Nidra calming gut-brain hypersensitivity.',
      vijnanamaya: 'Identifying individual food triggers calmly rather than fearing eating.',
      anandamaya: 'Cultivating peaceful gratitude before every meal.',
    },
    yogicDiet: {
      pathya: ['Cool soothing foods: cooked bottle gourd, ash gourd, soft khichdi, ripe sweet banana, buttermilk with roasted cumin', 'Fennel (saunf), coriander, cardamom herbal water', 'Small timely meals chewed thoroughly'],
      apathya: ['Very spicy chilies, deep-fried food, citrus on empty stomach, excess coffee/strong tea', 'Carbonated drinks, smoking, alcohol, late-night dining directly before lying flat'],
    },
    contraindications: [
      'Avoid forceful Kapalabhati, Agnisar, Uddiyana Bandha, and Vamana Dhauti in active peptic ulcer, acute gastritis, or bleeding.',
      'Avoid lying completely flat within 2–3 hours after dinner for acid reflux.',
    ],
    clinicalOutcome:
      'Gut-directed yoga therapy significantly reduces IBS symptom severity scores, bloating frequency, and reflux distress by recalibrating autonomic gut-brain signaling.',
  },
  {
    id: 'stress-anxiety',
    index: 14,
    name: 'Stress & Anxiety',
    teluguName: 'ఒత్తిడి & ఆందోళన',
    category: 'digestiveMental',
    categoryLabel: 'Digestive & Mental Wellness',
    overview:
      'Chronic stress and anxiety lock the nervous system in sympathetic "fight-or-flight" hyperarousal with shallow chest breathing, racing thoughts, and muscular tension. Yoga directly restores vagal braking through prolonged exhalation, rhythmic grounding movement, and guided stillness.',
    causes: ['Prolonged work/financial pressure and digital overstimulation.', 'Sleep deprivation and excess stimulant intake.', 'Unresolved emotional worry and lack of daily restorative pauses.'],
    recommendedAsanas: [
      {
        name: 'Balasana (Child Pose)',
        sanskritName: 'बालासन',
        holdDuration: '2–3 min',
        steps: ['Kneel gently bowing forehead onto mat or bolster.', 'Rest arms beside legs letting shoulders drop wide and heavy.'],
        benefit: 'Creates an immediate sense of physical safety and nervous grounding.',
      },
      {
        name: 'Viparita Karani (Legs-Up-the-Wall)',
        sanskritName: 'विपरीत करणी',
        holdDuration: '5–8 min',
        steps: ['Slide hips close to a wall letting legs rest softly upward.', 'Cover eyes lightly and keep belly soft observing natural exhale.'],
        benefit: 'Quickly lowers heart rate and quiets scattered racing thoughts.',
      },
    ],
    pranayamaAndKriyas: [
      { name: '1:2 Slow Exhale Breathing', duration: '5–8 min', instructions: 'Inhale gently for 4 counts, exhale smoothly for 6–8 counts without forcing.' },
      { name: 'Bhramari Pranayama', duration: '9–11 rounds', instructions: 'Soft humming resonance instantly anchors noisy anxious thinking.' },
      { name: 'Nadi Shodhana', duration: '8 min', instructions: 'Synchronizes bilateral calm focus.' },
    ],
    panchakosha: {
      annamaya: 'Gentle grounding flows releasing jaw, neck, and shoulder armoring.',
      pranamaya: 'Exhale-emphasized breathing activating parasympathetic vagal tone.',
      manomaya: 'Daily 20-min Yoga Nidra + Chitta Prasadanam (friendliness, compassion, steadiness).',
      vijnanamaya: 'Digital sunset 1 hour before bed and calm prioritization of controllable actions.',
      anandamaya: 'Nature immersion, relaxing mantra soundscapes, and silent resting awareness.',
    },
    yogicDiet: {
      pathya: ['Warm grounding sattvic foods: oats, warm spiced milk/almond milk, moong soup, fresh fruits', 'Tulsi, chamomile, brahmi calming herbal teas, plenty of water'],
      apathya: ['Excessive coffee/energy drinks, high sugar spikes, alcohol', 'Skipping lunch during busy workdays'],
    },
    contraindications: [
      'Avoid rapid hyperventilating breaths (fast Bhastrika/Kapalabhati) if prone to panic attacks.',
      'Eyes may remain softly open gazing at the floor during meditation if closing eyes triggers unease.',
    ],
    clinicalOutcome:
      'Extensive meta-analyses confirm consistent reductions in salivary cortisol, heart rate variability recovery, and GAD-7 anxiety scores within 6–8 weeks of daily breath-focused yoga.',
  },
  {
    id: 'depression',
    index: 15,
    name: 'Depression & Low Mood',
    teluguName: 'మానసిక కుంగుబాటు (డిప్రెషన్)',
    category: 'digestiveMental',
    categoryLabel: 'Digestive & Mental Wellness',
    overview:
      'Depression presents with persistent low mood, heaviness (Tamas), exhaustion, withdrawal, and slowed motivation. Yoga therapy lifts sluggish energy gently using rhythmic morning sunlight, chest-opening heart postures, gentle energizing flows, and warm social connection — alongside professional mental health care.',
    causes: ['Neurochemical and biological vulnerability.', 'Chronic unresolved grief, isolation, or prolonged severe stress.', 'Disrupted sleep, inactivity, and sunlight deficiency.'],
    recommendedAsanas: [
      {
        name: 'Gentle Morning Surya Namaskara',
        sanskritName: 'सूर्य नमस्कार',
        holdDuration: '4–6 slow rounds outdoors/near bright window',
        steps: ['Start small — even 2–4 gentle rounds immediately lifts inertia.', 'Focus on lifting chest upward on inhalations opening the front heart space.'],
        benefit: 'Combines morning light, rhythmic motion, and breathing to gently shift Tamasic heaviness.',
      },
      {
        name: 'Bhujangasana & Setu Bandhasana (Chest Openers)',
        sanskritName: 'भुजङ्गासन · सेतु बन्धासन',
        holdDuration: '30 sec × 2 each',
        steps: ['Elevate sternum gently opening collapsed forward shoulders.', 'Maintain soft gaze and steady warm breathing.'],
        benefit: 'Counteracts slumped depressive posture and gently boosts alertness.',
      },
    ],
    pranayamaAndKriyas: [
      { name: 'Mild Bhastrika / Kapalabhati (if medically safe)', duration: '2 gentle rounds × 20', instructions: 'Light rhythmic vitality boost clearing morning mental fog (skip if anxious/agitated).' },
      { name: 'Om Chanting / Bhakti Kirtan', duration: '5–10 min', instructions: 'Audible vocal vibration uplifts emotional warmth and breaks inner isolation.' },
    ],
    panchakosha: {
      annamaya: 'Morning sunlight exposure, rhythmic brisk walks, simple nutritious cooked meals, gentle chest-openers.',
      pranamaya: 'Bright full inhalations restoring vital energy without harsh strain.',
      manomaya: 'Community satsang/group gentle practice combating solitary withdrawal.',
      vijnanamaya: 'Small achievable daily micro-commitments celebrating steady effort over grand goals.',
      anandamaya: 'Self-kindness, meaningful service (Karma Yoga), and nature walks.',
    },
    yogicDiet: {
      pathya: ['Fresh colorful sattvic food: seasonal fruits, leafy greens, nuts/seeds, warm spiced legumes', 'Adequate hydration, omega-3 sources (flax, walnuts)'],
      apathya: ['Heavy stale leftovers, alcohol (depressant), excessive refined sugar crashes', 'Complete isolation during mealtimes where supportive company helps'],
    },
    contraindications: [
      'Yoga therapy is a strong adjunct — NEVER discontinue prescribed psychiatric medication or therapy without a psychiatrist.',
      'Seek immediate professional/crisis support if experiencing hopelessness or thoughts of self-harm.',
      'Avoid overly long isolated silent dark-room meditation during acute severe lows; favor gentle active movement and warm sound.',
    ],
    clinicalOutcome:
      'Adjunctive yoga interventions alongside psychotherapy and medical care consistently yield significant mood-score improvements, enhanced morning energy, and stronger relapse prevention.',
  },
  {
    id: 'insomnia',
    index: 16,
    name: 'Insomnia (Sleep Problems)',
    teluguName: 'నిద్రలేమి (ఇన్సోమ్నియా)',
    category: 'digestiveMental',
    categoryLabel: 'Digestive & Mental Wellness',
    overview:
      'Insomnia encompasses difficulty falling asleep, frequent night awakenings, or unrefreshing rest. Evening restorative yoga signals biological dusk to the nervous system, lowers core arousal, and transitions cluttered attention smoothly into deep restorative sleep.',
    causes: ['Late-night bright blue-light screen exposure suppressing melatonin.', 'Evening stress rumination, irregular sleep schedule, late caffeine.', 'Physical restlessness, acid reflux, or chronic pain.'],
    recommendedAsanas: [
      {
        name: 'Supta Matsyendrasana (Gentle Supine Twist)',
        sanskritName: 'सुप्त मत्स्येन्द्रासन',
        holdDuration: '1 min each side',
        steps: ['Lie supine on bed or mat letting knees drape softly to one side.', 'Open arms gently into a relaxed T-shape turning head lightly opposite.'],
        benefit: 'Unwinds full-day spinal tension quietly in dim light.',
      },
      {
        name: 'Viparita Karani (Legs-Up-the-Wall)',
        sanskritName: 'विपरीत करणी',
        holdDuration: '5–8 min before bed',
        steps: ['Rest legs effortlessly upward against wall or headboard.', 'Allow belly and jaw to soften deeply on every exhalation.'],
        benefit: 'Shifts autonomic nervous tone rapidly into sleep readiness.',
      },
    ],
    pranayamaAndKriyas: [
      { name: 'Chandra Bhedana (slow, soft)', duration: '5–7 min', instructions: 'Gentle left-nostril inhale, right-nostril exhale cooling daytime heat.' },
      { name: 'Bhramari (soft bedtime)', duration: '7 rounds', instructions: 'Gentle low-volume hum quieting mental replay loops.' },
      { name: 'Body-Scan Yoga Nidra (in bed)', duration: '15 min', instructions: 'Systematic limb relaxation letting sleep arrive naturally.' },
    ],
    panchakosha: {
      annamaya: 'Dim lights 60 min before bed, warm foot wash, light restorative stretches.',
      pranamaya: 'Cooling left-nostril breath and extended quiet exhalations.',
      manomaya: 'Writing tomorrow’s to-do list earlier in the evening to clear mental clutter.',
      vijnanamaya: 'Consistent wake/sleep clock every day (including weekends).',
      anandamaya: 'Peaceful surrender — releasing anxiety about "trying to fall asleep."',
    },
    yogicDiet: {
      pathya: ['Early light dinner 2.5–3 hours before sleep', 'Warm milk with a pinch of nutmeg/cardamom or chamomile/tulsi tea'],
      apathya: ['Coffee/tea after 2 PM, heavy spicy/oily dinners, nicotine, late alcohol', 'Bright phone/TV scrolling inside the bed'],
    },
    contraindications: [
      'Avoid energizing vigorous flows, Kapalabhati, Bhastrika, and Surya Bhedana in late evening.',
    ],
    clinicalOutcome:
      'Bedtime restorative yoga and Yoga Nidra consistently shorten sleep-onset latency, lower night awakenings, and raise subjective morning refreshedness across adult insomnia cohorts.',
  },
];
