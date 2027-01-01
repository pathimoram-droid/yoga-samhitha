import type { SyllabusChapter } from '../syllabusData';
import { makeUnit10Topics } from './helpers';

export const UNIT_10_CHAPTER_19: SyllabusChapter = {
  id: 'unit-10-prana-pranayama-chapter-19-safety-misconceptions',
  slug: 'safety-and-misconceptions-in-pranayama',
  chapterCode: 'Chapter 19',
  title: 'Safety and Misconceptions in Pranayama',
  topics: makeUnit10Topics(19, [
    {
      num: 1,
      title: 'Does Every Pranayama Technique Work the Same Way for Everyone? (Individual Constitution & Health Context)',
      sanskritTerm: 'Vyaktigata Viniyoga (Personalization)',
      coreMeaning:
        'NO! One universal mistake in mass-market wellness is handing every student the exact same intense breath recipe. In both classical Ayurveda/Yoga (Desha-Kala-Pitta-Vata-Kapha Viniyoga) and modern clinical medicine, two neighbors react completely differently to identical breaths: energizing **Surya Bhedana** or mild **Bhastrika** may gently wake up a chilly sluggish person yet instantly spike blood pressure, acid reflux, or panic in someone warm, stressed, or hypertensive! True wisdom personalizes breathwork thoughtfully to age, climate, constitution, pregnancy, sleep, and medical history.',
      physiologicalMechanism:
        'Baseline autonomic balance, resting blood pressure, chemoreceptor CO2 sensitivity, nasal septal anatomy, lung elasticity, hormonal stage, and cardiovascular reserve differ dramatically between individuals—so the exact same respiratory stimulus shifts one person comfortably toward balance while nudging another over a stress threshold.',
      methodology: [
        'Screen briefly before choosing practice: Am I chilly/sluggish (needs gentle warmth) OR hot/wired/anxious (needs gentle cooling/calming)? Any medical contraindications today?',
        'Default safely whenever unsure: unheld Anuloma Viloma, gentle 4:6 nasal exhalations, and soft Bhramari suit nearly everyone.',
        'Respect day-to-day shifts—never rigidly force yesterday’s intense routine during today’s fever, migraine, or exhaustion.',
      ],
      benefits: [
        'Maximizes real healing comfort while eliminating preventable adverse reactions.',
        'Reflects authentic Desikachar/Krishnamacharya Viniyoga tailoring.',
      ],
      precautions: [
        'Always honor medical advice over generic online challenge calendars.',
      ],
      reference: 'Desikachar, The Heart of Yoga (Viniyoga); Ayurvedic Prakriti Principles; S-VYASA IAYT.',
    },
    {
      num: 2,
      title: 'Risks of Over-Rapid or Forceful Breathing',
      sanskritTerm: 'Vegavati Shvasa Apaya',
      coreMeaning:
        'Pushing breathing speed violently—slamming the chest aggressively, panting furiously through the mouth, or forcing violent abdominal snaps—does NOT yield "faster enlightenment." Instead, over-rapid forceful breathing overwhelms delicate alveoli, exhausts intercostal muscles, triggers acute blood-pressure and intra-abdominal spikes, aggravates acid reflux and hernia risks, irritates throat tissue, and fires fight-or-flight alarm bells straight through the nervous system.',
      physiologicalMechanism:
        'Rapid forceful hyperventilation rapidly strips arterial CO2 downward, elevates intrathoracic pressure fluctuations sharply, strains vulnerable retinal/cerebral micro-vessels, provokes bronchospasm in reactive asthma airways, and triggers sympathetic adrenaline surges.',
      methodology: [
        'Keep ANY active morning cleansing breath (like Kapalabhati or gentle Bhastrika for healthy cleared adults) modest in pace (~1 stroke/sec max for beginners), short in duration (10–25 strokes), and ALWAYS followed immediately by 30–60 seconds of quiet natural settling.',
        'Test gently: shoulders relaxed? Jaw soft? Head utterly clear? If not, slow down immediately!',
      ],
      benefits: [
        'Protects delicate lungs, heart, pelvic floor, and nerves from forceful overtraining.',
        'Preserves calm joy across lifelong practice.',
      ],
      precautions: [
        'Stop immediately upon coughing fit, sharp rib pain, ear ringing, dizziness, nosebleed, nausea, or chest tightness.',
      ],
      reference: 'Hatha Yoga Pradipika (2.15–2.18); Pulmonary Barotrauma & Hyperventilation Safety Literature.',
    },
    {
      num: 3,
      title: 'What is Hyperventilation and How Does It Disrupt Blood Gases (Hypocapnia)?',
      sanskritTerm: 'Hypocapnia Physiology',
      coreMeaning:
        'Hyperventilation occurs whenever breathing rate or depth exceeds the body’s actual metabolic demand—venting carbon dioxide out of the blood FAR faster than cells produce it. That sharp drop in arterial CO2 is called **hypocapnia** (PaCO2 falling below ~35 mmHg). Crucially, hyperventilation causes a deceptive chemical cascade: blood oxygen saturation stays high (~98–99%), yet *respiratory alkalosis* suddenly clamps cerebral blood vessels narrower and tightens hemoglobin’s grip on oxygen—starving brain and fingertips temporarily of delivered oxygen right while the person feels breathless and dizzy!',
      physiologicalMechanism:
        'Lowered blood CO2 shifts plasma pH alkaline (respiratory alkalosis), raising binding affinity between hemoglobin and oxygen (left-shifted Bohr curve) AND triggering cerebral vasoconstriction (reducing brain blood flow by 20–40% during acute severe hyperventilation!) plus dropping free ionized calcium (provoking tingling lips/fingers and muscle cramps/tetany).',
      methodology: [
        'Immediate safe recovery if mild hyperventilation strikes during practice: STOP active breathing instantly; sit quietly leaning slightly forward; exhale smoothly and softly through the nose; pause lightly a moment letting CO2 restore gently toward normal.',
        'Remind yourself calmly: "My oxygen is fine—I simply breathed too fast; gentle slow quiet nasal breathing restores clarity in 60 seconds."',
      ],
      benefits: [
        'Demystifies scary tingling/dizziness instantly with crisp real physiology.',
        'Empowers instructors to assist students swiftly and calmly during accidental over-breathing.',
      ],
      precautions: [
        'Never intentionally force hyperventilation before driving, standing on hard tile (fall/fainting risk!), or near swimming pools/water (FATAL blackout drowning risk!).',
      ],
      reference: 'Guyton & Hall (Respiratory Alkalosis & Cerebral Flow); Ley, Panic & Hyperventilation.',
    },
    {
      num: 4,
      title: 'Why Do Dizziness, Lightheadedness, or Tingling Occur During Improper Practice?',
      sanskritTerm: 'Bhrama & Tingling Causes',
      coreMeaning:
        'Dizziness, spinning head sensations, ringing ears, blurred spots, cold sweat, or tingling "pins and needles" across fingertips, toes, and lips during breathwork are NEVER badges of spiritual advancement! They are clear physiological alarm lights signaling one of four correctable triggers: (1) acute **CO2 drop / hypocapnia** from overly fast or overly deep continuous breathing; (2) **blood-pressure swings / Valsalva strain** from tight breath holding or aggressive neck locking; (3) **dehydration / low blood sugar** from over-fasting; or (4) **poorly ventilated stuffy rooms**.',
      physiologicalMechanism:
        'Transient cerebral vasoconstriction from hypocapnia accounts for lightheadedness and pins-and-needles paresthesia; sudden drop in venous cardiac return during heavy straining retention causes temporary orthostatic brain hypoperfusion and visual grey-out.',
      methodology: [
        'Follow the immediate 4-step safety response: (1) Stop active technique instantly; (2) Release hands and sit/lie safely down so a fall cannot injure the head; (3) Open eyes softly fixing gaze calmly ahead and breathe completely naturally; (4) Check hydration, ventilation, empty-stomach duration, and reduce count/force dramatically next session.',
      ],
      benefits: [
        'Replaces superstitious fear ("am I having a spiritual breakdown?") with calm practical medical literacy.',
        'Teaches safe immediate self-care in every group class.',
      ],
      precautions: [
        'Recurring unexplained dizziness, fainting, chest pain, slurred speech, or one-sided weakness require urgent emergency medical assessment—never dismiss them as "detox" or "Prana rushing."',
      ],
      reference: 'American Heart Association Syncope Guidelines; Clinical Breathwork Adverse Event Reviews.',
    },
    {
      num: 5,
      title: 'Dangers of Forcing Breath Retention (Ayuktabhyasa Warning in Hatha Yoga Pradipika)',
      sanskritTerm: 'Ayuktabhyasa (HYP 2.16)',
      coreMeaning:
        'Swami Svatmarama delivers one of Yoga’s most unforgettable medical warnings in Hatha Yoga Pradipika (2.16): **"Pranayamena yuktena sarva roga kshayo bhavet; Ayuktabhyasa yogena sarva roga samudbhavah"**—"By properly balanced, patient Pranayama (*yuktena*), all ailments ease and vitality shines; by improper, forced, unready practice (*ayuktabhyasa*), disorders themselves are invited!" Modern clinicians witness this exact warning whenever forced straining Kumbhaka provokes tension headaches, arrhythmias, anxiety trauma, hiccups, ear pressure pain, or fainting.',
      physiologicalMechanism:
        'Forced holding against a clamped throat elevates intrathoracic pressure fiercely (Valsalva maneuver), cutting venous return to the heart briefly before whipping arterial blood pressure dangerously upward on sudden release—threatening delicate cerebral, retinal, and coronary vessels.',
      methodology: [
        'Measure every practice cleanly by **yuktena** (harmonious readiness): gentle ease, silent exit breath, calm pulse, relaxed jaw, steady joy.',
        'If any hold feels forced, shaky, hot-faced, or heroic—release it immediately and thrive peacefully on silky unheld ratios!',
      ],
      benefits: [
        'Places classical scriptural authority squarely behind gentle compassionate safety.',
        'Protects students permanently from ego-driven over-exertion.',
      ],
      precautions: [
        'Remember Svatmarama’s lion analogy: patience tames vitality gracefully; violence injures both teacher and student.',
      ],
      reference: 'Hatha Yoga Pradipika (2.15–2.17); Valsalva Maneuver Hemodynamic Literature.',
    },
    {
      num: 6,
      title: 'Safety Precautions for Advanced Kumbhaka Practice',
      sanskritTerm: 'Kumbhaka Suraksha',
      coreMeaning:
        'Healthy, experienced sadhakas choosing to explore classical intermediate or advanced Kumbhaka (longer ratios, Antara/Bahya pauses, gentle Bandhas) uphold strict non-negotiable guardrails: months of clean unheld preparation first, spotless empty-stomach timing, fresh air, medical clearance, gentle soft release sequences, zero driving afterward if deeply inward, and periodic check-ins with a qualified experienced Yoga Guru.',
      physiologicalMechanism:
        'Even well-trained cardiovascular systems deserve respectful recovery windows: pacing generous easy natural breaths between challenging rounds prevents cumulative hypoxia, CO2 spikes, or creeping blood-pressure fatigue.',
      methodology: [
        'Limit challenging Sahita rounds modestly (e.g., 4–8 calm cycles max rather than exhausting marathons).',
        'Insert 2–3 easy natural breaths between rounds whenever sensing slightest tension.',
        'Never lock Bandhas tightly to maximum force—30% soft skillful poise suffices cleanly.',
        'Release order ALWAYS first (relax locks, level neck) → THEN exhale or inhale smoothly.',
      ],
      benefits: [
        'Enables safe, dignified progression across classical Hatha stages for genuinely ready practitioners.',
        'Prevents hidden chronic throat, ear, blood-pressure, or panic injuries.',
      ],
      precautions: [
        'Suspend ALL Kumbhakas immediately during fever, acute cold, intense stress grief, extreme travel fatigue, or poor sleep—return gently to soft unheld breathing until fully restored.',
      ],
      reference: 'Hatha Yoga Pradipika (Ch. 2–3); Gheranda Samhita (Lesson 5); Iyengar, Light on Pranayama.',
    },
    {
      num: 7,
      title: 'Specific Precautions for Practitioners with High Blood Pressure (Hypertension) or Heart Conditions',
      sanskritTerm: 'Hridaya & BP Suraksha',
      coreMeaning:
        'Pranayama offers extraordinary comforting support for cardiovascular wellness—*when chosen safely*! Millions of adults with hypertension or coronary heart disease thrive with calm, cooling, unheld **Anuloma Viloma, extended-exhale breathing (4:6), soft Bhramari humming, and gentle Shavasana**, while strictly steering clear of dynamic pressure-spiking breaths that strain heart muscle or blood vessels.',
      physiologicalMechanism:
        'Smooth unheld slow nasal breaths elevate parasympathetic vagal braking, dilate peripheral arteries softly, sharpen baroreflex poise, and trim resting catecholamines—measurably easing cardiac workload. Conversely, forceful Kapalabhati, Bhastrika, Surya Bhedana, and Valsalva Kumbhakas whip systolic pressure sharply higher and elevate arrhythmia risk.',
      methodology: [
        'GREEN LIGHT (Physician-Cleared Gentle Support): Unheld Anuloma Viloma, calm 4:6 nasal breathing, gentle Chandra Bhedana (if comfortable), whisper-soft Bhramari, seated Dirgha, relaxing Yoga Nidra.',
        'RED LIGHT (Strictly Avoid): Antara/Bahya Kumbhaka, vigorous Bhastrika, forceful Kapalabhati, Surya Bhedana, tight Bandhas, sharp inversions, and extreme hot rooms.',
        'Always take prescribed BP/cardiac medications faithfully as instructed by your cardiologist.',
      ],
      benefits: [
        'Lowers chronic stress burden supporting cardiac rehabilitation safely.',
        'Builds calm confidence managing blood pressure alongside lifestyle and medical care.',
      ],
      precautions: [
        'Stop immediately and seek urgent emergency care upon ANY chest pressure, arm/jaw radiation, sudden severe breathlessness, cold sweat, or faintness.',
      ],
      reference: 'AHA Scientific Statement on Alternative Approaches to Blood Pressure; S-VYASA Cardiac Rehab Protocols.',
    },
    {
      num: 8,
      title: 'Pranayama Safety Guidelines During Pregnancy',
      sanskritTerm: 'Garbhini Pranayama Suraksha',
      coreMeaning:
        'Conscious gentle breathing is one of the loveliest, safest prenatal companions across all three trimesters—soothing maternal anxiety, easing shortness of breath beneath the growing womb, supporting healthy placental circulation, and preparing poised vocal/exhalation steadiness for gentle labor! Yet pregnancy demands strict avoidance of any abdominal pounding, heat extremes, oxygen-depriving holds, or uncomfortable flat-back compression.',
      physiologicalMechanism:
        'During pregnancy, rising progesterone boosts baseline ventilation naturally while the enlarging uterus gently lifts the diaphragm upward—making vigorous deep holds or forceful pumping doubly uncomfortable and risky for blood-pressure stability and pelvic floor support. Side-lying/upright calm nasal breaths maintain steady serene maternal-fetal oxygenation.',
      methodology: [
        'SAFE PRENATAL PRACTICES (with obstetrician clearance): Soft natural breath awareness, comfortable upright/cushion-supported Dirgha, unheld Anuloma Viloma (zero holding!), gentle 4:6 exhalations, whisper-soft Bhramari humming, cooling mild Sheetali if overheated, and comfortable side-lying Shavasana (left side preferred in later trimesters!).',
        'STRICTLY AVOID: Kapalabhati, Bhastrika, Agni Sara, Uddiyana Bandha, forced Mula Bandha, ANY Kumbhaka (breath retention), Surya Bhedana heat, deep supine flat lying late in pregnancy, and over-stretching.',
      ],
      benefits: [
        'Supports peaceful maternal sleep, lowered stress hormones, calm lower-back ease, and labor breath confidence.',
        'Safe gentle grounding adapted cleanly across trimesters.',
      ],
      precautions: [
        'Always coordinate prenatal yoga with an obstetrician—especially in high-risk pregnancies, preeclampsia, placenta previa, bleeding, or preterm-labor warnings.',
        'Keep rooms comfortably cool, sip water freely, and never push empty-stomach fasting past light comfort.',
      ],
      reference: 'ACOG Exercise During Pregnancy Guidelines; S-VYASA Prenatal Yoga Protocols.',
    },
    {
      num: 9,
      title: 'Precautions for Individuals with Asthma, Sinusitis, or Respiratory Conditions',
      sanskritTerm: 'Shvasa Roga Suraksha',
      coreMeaning:
        'Mindful gentle Pranayama is widely appreciated in integrative pulmonary rehabilitation for easing breathless panic, softening tight chest accessory muscles, encouraging nasal nitric-oxide airflow, and improving breathing efficiency—provided airways are NEVER forced violently during acute spasm, severe infection, or smog exposure!',
      physiologicalMechanism:
        'Cold, dry, dusty mouth gulping and forceful panting can trigger acute bronchoconstriction in reactive asthma airways. Gentle warm nasal pacing, relaxed lower-rib exhalation, and mild humming soothe smooth bronchial tone and ease panic loops that make asthma attacks feel terrifyingly tighter.',
      methodology: [
        'Stable Everyday Support (asthma/COPD in calm baseline): Gentle unheld nasal breathing, soft 4:6 extended exhale (or light pursed-lip exhalation if recommended by pulmonologist), whisper-soft Bhramari, unheld Anuloma Viloma once passages feel clear.',
        'Sinusitis care: Occasional gentle lukewarm sterile Jala Neti (boiled/cooled pure water + isotonic salt ONLY!) when approved—never aggressively blow water into ears!',
        'Always keep prescribed rescue inhaler immediately within arm’s reach during class and home practice.',
      ],
      benefits: [
        'Reduces panic amplification during mild breathless moments.',
        'Improves nasal warmth, mucociliary clearance, and restful quality of life.',
      ],
      precautions: [
        'NEVER stop prescribed inhalers or steroids suddenly claiming Yoga cured asthma.',
        'Skip intense cooling Sheetali/Sheetkari in cold air, skip Kapalabhati/Bhastrika during active wheezing/infection, and seek urgent care immediately for severe wheezing, bluish lips, or failing rescue inhaler.',
      ],
      reference: 'GINA Asthma Management Complementary Guidelines; Pulmonary Rehabilitation Standards.',
    },
    {
      num: 10,
      title: 'Importance of Personal Guidance from a Qualified Yoga Guru',
      sanskritTerm: 'Guru–Shishya Suraksha',
      coreMeaning:
        'Books, encyclopedia entries, and videos open the luminous door to foundational daily breathing—yet live compassionate supervision from an experienced, ethical teacher remains irreplaceable whenever moving beyond gentle basics into Kumbhakas, Bandhas, advanced Shatkarmas, Kundalini sadhana, or chronic illness adaptation. Two human eyes watching subtle neck tension, breath sound, skin color, and emotional steadiness catch tiny errors instantly before habits set hard.',
      physiologicalMechanism:
        'Guided somatic feedback accelerates motor learning cleanly (preventing hidden paradoxical chest breathing, throat gripping, or jaw tension that self-practicing students rarely detect alone) while offering calm emotional grounding if deeper memories or worries surface.',
      methodology: [
        'Choose instructors wisely using 5 reassuring hallmarks: (1) Screens health history BEFORE teaching; (2) Honors Ahimsa & medical care openly; (3) Teaches slowly and safely without ego boasting; (4) Explains clear plain-language adaptations for chairs/conditions; (5) Demonstrates calm kindness, humility, and patience.',
      ],
      benefits: [
        'Shortens the learning curve safely and prevents frustrating or risky self-taught plateaus.',
        'Keeps the timeless warmth of human mentorship alive in modern Yoga.',
      ],
      precautions: [
        'Walk away respectfully from any guru or online coach who pressures pain, ridicules doctors, demands secrecy, or pushes extreme dizzy breath holds.',
      ],
      reference: 'Hatha Yoga Pradipika (1.15–1.17); Mundaka Upanishad (1.2.12); YCB Ethical Code.',
    },
    {
      num: 11,
      title: 'Debunking Viral Social Media Breathing Trends and Misconceptions',
      sanskritTerm: 'Viral Breath Fact-Check',
      coreMeaning:
        'Social media algorithms reward extremes: "30 crazy breaths + 3-minute hold!", "hyperventilate until hands lock!", "hold breath underwater!", "blast open your third eye in 7 minutes!" While dramatic breathless adrenaline rushes may feel temporarily thrilling, treating extreme hypoxic stressors like harmless universal daily health tricks sends unsuspecting viewers to urgent care with fainting, arrhythmias, trauma flashbacks, tinnitus, and fatal drownings.',
      physiologicalMechanism:
        'Aggressive cyclic hyperventilation drives sharp adrenaline release alongside acute hypocapnia, respiratory alkalosis, and severe vasoconstriction—temporarily numbing discomfort AND masking blackout warning thresholds completely (why hyperventilating before swimming causes sudden silent drowning without warning!).',
      methodology: [
        'Run a quick 3-question "Social Media Breath Safety Test" before trying ANY viral clip: (1) Does it force gasping, straining, red face, or extreme tingling? (2) Does it skip medical warnings (BP, heart, pregnancy, epilepsy, water)? (3) Does it promise instant miracle cures?',
        'If YES to any—skip it gracefully and return to timeless, gentle, evidence-backed classical Pranayama!',
      ],
      benefits: [
        'Protects youth, athletes, and newcomers from preventable viral wellness injuries.',
        'Fosters wise discerning digital health literacy.',
      ],
      precautions: [
        'NEVER practice ANY intense breathing technique inside bathtubs, pools, lakes, standing on hard concrete, or while driving vehicles.',
      ],
      reference: 'CDC / Red Cross Shallow-Water Blackout Advisories; Classical Hatha Safety Mandates.',
    },
    {
      num: 12,
      title: 'Core Facts vs. Common Myths About Pranayama',
      sanskritTerm: 'Pranayama Truth Summary',
      coreMeaning:
        'Summarizing enduring truths cleanly safeguards authentic knowledge:\n- **Fact:** Gentle slow unheld nasal breathing yields massive lasting health, sleep, and calm benefits.\n- **Myth:** "Real Pranayama requires long painful breath holding." → False; ease and consistency rule.\n- **Fact:** Kapalabhati is classically a Shatkarma cleansing kriya.\n- **Myth:** "Pranayama is only for young flexible athletes." → False; chairs welcome elders dignifiedly.\n- **Fact:** Clean empty-stomach timing and ethical kindness amplify every breath.\n- **Myth:** "Forceful sweating and loud roaring prove spiritual power." → False; quiet serene composure is the authentic hallmark!',
      physiologicalMechanism:
        'Every core fact aligns seamlessly across three millennia of classical Indian wisdom AND peer-reviewed modern physiology—proving authentic Pranayama is deeply sensible, gentle, reproducible, and trustworthy.',
      methodology: [
        'Re-read these crisp Facts vs. Myths whenever feeling tempted to rush, compare yourself with strangers, or over-complicate practice.',
        'Share this balanced grounded summary openly when introducing friends, elders, or skeptical family members to Yoga.',
      ],
      benefits: [
        'Distills Chapter 19’s entire safety compass into effortless lifelong recall.',
        'Invites fearless, joyful, grounded engagement with Yoga Samhitha.',
      ],
      precautions: [
        'Carry Ahimsa, patience, medical respect, and joyful moderation as permanent companions in every single breath practice.',
      ],
      reference: 'Hatha Yoga Pradipika (2.15–2.20); Patanjali Yoga Sutras (2.49–2.53); Modern Integrative Reviews.',
    },
  ]),
};
