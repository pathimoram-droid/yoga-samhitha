import type { SyllabusChapter } from '../syllabusData';
import { makeUnit7Topics } from './helpers';

export const UNIT_7_CHAPTER_4: SyllabusChapter = {
  id: 'unit-7-practice-based-yoga-chapter-4-ashtanga-vinyasa-yoga',
  slug: 'chapter-4-ashtanga-vinyasa-yoga',
  chapterCode: 'Chapter 4',
  title: 'Ashtanga Vinyasa Yoga',
  topics: makeUnit7Topics(4, [
    {
      num: 1,
      title: 'What is Ashtanga Vinyasa Yoga?',
      sanskritTerm: 'अष्टांग विन्यास योग',
      coreMeaning:
        'Ashtanga Vinyasa Yoga is a vigorous, precisely structured traditional practice system featuring fixed progressive posture sequences linked seamlessly by breath-synchronized Vinyasa transitions, gentle Ujjayi breathing, subtle Bandhas, and nine focused gaze points (Drishti). Unlike freeform Vinyasa classes that change daily, Ashtanga repeats one consistent sequence patiently until mind and body settle into deep moving meditation.',
      historicalContext:
        'Distinct from—yet philosophically honoring—Patanjali’s eight-limbed Ashtanga philosophy (Yama through Samadhi), the dynamic Ashtanga Vinyasa system was codified and spread globally by Sri K. Pattabhi Jois (1915–2009) in Mysore, India, building directly upon teachings received from his guru, Sri T. Krishnamacharya.',
      methodology: [
        'Anchor every session strictly around Tristhana: steady Posture, resonant Ujjayi Breath, and calm Drishti gaze.',
        'Repeat the same opening Surya Namaskara A & B and standing foundation before advancing incrementally into seated series.',
        'Honor consistency, patience, and self-paced breathing rather than forcing postures rapidly.',
      ],
      benefits: [
        'Develops remarkable functional strength, endurance, spinal flexibility, sweat-assisted vitality, and mental grit.',
        'Memorizing a fixed sequence frees attention from guessing the next move so deeper mindfulness blossoms.',
      ],
      precautionsAndApps: [
        'Demanding high-heat dynamic system—modify poses warmly and seek experienced guidance to protect wrists, shoulders, hamstrings, and knees.',
        'Not recommended in full traditional intensity during uncontrolled BP, acute disc injury, or late pregnancy without specialized adaptation.',
      ],
      reference: 'K. Pattabhi Jois (Yoga Mala); Mysore Ashtanga Vinyasa Tradition',
    },
    {
      num: 2,
      title: 'K. Pattabhi Jois and Ashtanga Vinyasa Yoga',
      sanskritTerm: 'श्री के. पट्टाभि जोइस (1915–2009)',
      coreMeaning:
        'Sri K. Pattabhi Jois—affectionately called "Guruji" by generations of students—devoted over six decades in Mysore, Karnataka to teaching Ashtanga Vinyasa systematically to Indian and international learners. His famous concise encouragement—"Do your practice, and all is coming"—captures the system’s heart: steady daily effort gradually transforms body, breath, and character.',
      historicalContext:
        'Born in 1915 in Kowshika, Karnataka, Pattabhi Jois began studying under Sri T. Krishnamacharya as a young teenager in 1927, later heading the Yoga Department at Maharaja’s Sanskrit College in Mysore and founding the Ashtanga Yoga Research Institute (KPJAYI / Sharath Yoga Centre) in 1948. His book Yoga Mala (written in Kannada in 1958, English in 1999) remains the core manual of the Primary Series.',
      methodology: [
        'Remember Pattabhi Jois’s emphasis on learning one posture at a time—earning depth steadily before adding the next.',
        'Combine earnest daily physical discipline with ethical grounding (Yama & Niyama) and humble gratitude.',
      ],
      benefits: [
        'Inspired millions globally toward disciplined daily home practice rather than passive occasional classes.',
        'Preserved Mysore-style individualized mentorship across cultures.',
      ],
      precautionsAndApps: [
        'Modern Ashtanga communities strongly emphasize healthy consent, non-forceful adjustments, and ethical accountability alongside traditional lineage respect.',
      ],
      reference: 'K. Pattabhi Jois — Yoga Mala',
    },
    {
      num: 3,
      title: 'History of Ashtanga Vinyasa Yoga (Sri T. Krishnamacharya Lineage)',
      sanskritTerm: 'श्री टी. कृष्णमाचार्य परम्परा',
      coreMeaning:
        'The modern lineage of Ashtanga Vinyasa traces straight back to Sri Tirumalai Krishnamacharya (1888–1989)—widely revered as the "father of modern yoga." While teaching royal youth and householders at the Mysore Palace Yoga Shala in the 1930s, Krishnamacharya refined dynamic breath-linked sequences adapting classical Hatha poses to build extraordinary vigor and clarity.',
      historicalContext:
        'Krishnamacharya also taught B.K.S. Iyengar (precision alignment), Indra Devi, A.G. Mohan, Srivatsa Ramaswami (Vinyasa Krama), and his son T.K.V. Desikachar (therapeutic Viniyoga)—making Mysore the wellspring of multiple major modern styles. Traditional lore also cites a lost palm-leaf text called Yoga Korunta; modern scholars note verified roots clearly in Krishnamacharya’s brilliant synthesis of Hatha classics, Surya Namaskara, and dynamic conditioning.',
      methodology: [
        'Appreciate the rich diversity springing from one single Mysore teacher—precision (Iyengar), therapy (Desikachar), and dynamic discipline (Pattabhi Jois).',
        'Respect both historical scholarship and lived practice integrity.',
      ],
      benefits: [
        'Deepens understanding of how ancient Indian wisdom evolved thoughtfully into modern global yoga.',
      ],
      precautionsAndApps: [
        'Avoid unverified myths; teach lineage history clearly, respectfully, and accurately.',
      ],
      reference: 'T. Krishnamacharya — Yoga Makaranda; Modern Mysore Lineage Scholarship',
    },
    {
      num: 4,
      title: 'What is Tristhana (Posture, Breath, and Drishti)?',
      sanskritTerm: 'त्रिस्थान — आसन, श्वास और दृष्टि',
      coreMeaning:
        'Tristhana—literally "three places of attention"—is the central meditative anchor uniting Ashtanga Vinyasa Yoga. Every posture becomes safe, focused, and deeply transformative only when all three pillars operate harmoniously together: (1) Asana (posture & Bandha integrity), (2) Ujjayi Breath (steady rhythmic breathing), and (3) Drishti (calm fixed gaze).',
      historicalContext:
        'Pattabhi Jois taught that Tristhana purifies three interconnected layers simultaneously: posture purifies the physical body, steady breath purifies the nervous system, and fixed gaze gathers the wandering mind—bridging external Hatha effort cleanly toward Patanjali’s internal limbs (Dharana & Dhyana).',
      methodology: [
        'Posture: build clean structural alignment first, engaging gentle Mula/Uddiyana support.',
        'Breath: sustain calm equal-length nasal Ujjayi inhales and exhales (traditionally 5 breaths per hold).',
        'Drishti: soften eye muscles onto the prescribed single focal point so attention stays anchored.',
      ],
      benefits: [
        'Prevents mechanical, daydreaming exercise by giving the mind a triple-locked present anchor.',
        'Cultivates rapid sensory withdrawal (Pratyahara) even inside busy shared shalas.',
      ],
      precautionsAndApps: [
        'If alignment collapses trying to match someone else’s pace, slow down and re-establish breath first.',
      ],
      reference: 'K. Pattabhi Jois — Yoga Mala; Tristhana Teaching Principles',
    },
    {
      num: 5,
      title: 'Role of Ujjayi Breath (Victorious Breath)',
      sanskritTerm: 'उज्जायी प्राणायाम (Ujjayi)',
      coreMeaning:
        'Often translated as "victorious breath" or "ocean breath," Ujjayi is the signature auditory rhythm powering Ashtanga Vinyasa. Generated by gently narrowing the back of the throat (glottis) while breathing steadily through the nose, it produces a soft, soothing whisper sound reminding the practitioner to breathe evenly and deeply inside every movement.',
      historicalContext:
        'Drawn from classical Pranayama described in Hatha Yoga Pradipika (2.51–2.53), Mysore Ashtanga adapts a light, non-holding version continuously throughout posture transitions—generating gentle inner warmth ("internal fire" / Tapas) supporting healthy flexibility and perspiration.',
      methodology: [
        'Practice sitting calmly first: pretend to fog a mirror with mouth open, then seal lips gently maintaining the exact same whisper sensation through the nose.',
        'Keep the tone soft and tranquil—audible primarily to yourself, never strained or harsh.',
        'Aim for smooth, balanced 4–5 second inhales and exhales throughout holds.',
      ],
      benefits: [
        'Creates soothing internal rhythm, stabilizes energy, mildly warms airways, and alerts you immediately if pushing too hard.',
        'Supports strong diaphragmatic control and steady heart-rate cadence.',
      ],
      precautionsAndApps: [
        'Do not constrict the throat harshly or breathe so loudly that the neck tenses; switch to soft natural breath if overheated or dizzy.',
      ],
      reference: 'Hatha Yoga Pradipika 2.51–2.53; Ashtanga Yoga Mala',
    },
    {
      num: 6,
      title: 'What is Drishti (Nine Focused Gaze Points)?',
      sanskritTerm: 'नव दृष्टि (Nava Drishti)',
      coreMeaning:
        'Drishti is the disciplined practice of resting the eyes softly upon a designated focal point inside every posture—curbing visual distraction and guiding attention directly inward. Ashtanga Vinyasa codifies nine classical gaze points (Nava Drishti) paired specifically with each Asana.',
      historicalContext:
        'The nine classical Drishtis are: (1) Nasagrai (tip of nose), (2) Ajna Chakra / Brumadhya (eyebrow center), (3) Nabi Chakra (navel — e.g., Downward Dog), (4) Hastagrai (hand/fingertips — e.g., Warrior II / Triangle), (5) Padhayoragrai (toes — e.g., seated forward folds), (6) Parshva Drishti (far right), (7) Parshva Drishti (far left), (8) Angusthamadhye (thumbs — e.g., upward salute), and (9) Urdhva / Antara Drishti (upward toward sky).',
      methodology: [
        'Keep eyeballs soft and eyelids relaxed—never stare fiercely or cross eyes to the point of headache.',
        'Match Drishti cleanly with safe neck alignment; never strain cervical vertebrae awkwardly upward if neck hurts.',
        'Treat the gaze simply as a resting pillow for wandering attention.',
      ],
      benefits: [
        'Directly calms visual scattering (a major drain on mental energy) and improves balance poses immediately.',
        'Transforms group classes into serene, inward solo focus free from comparing yourself to neighbors.',
      ],
      precautionsAndApps: [
        'Skip intense Nasagrai or eyebrow-center gazing immediately if eye strain, migraine, or dizziness occurs; gaze softly straight ahead instead.',
      ],
      reference: 'Yoga Mala; Classical Ashtanga Vinyasa Drishti List',
    },
    {
      num: 7,
      title: 'Role of Bandhas (Mula and Uddiyana Bandha)',
      sanskritTerm: 'मूल बन्ध और उड्डियान बन्ध',
      coreMeaning:
        'Inside Ashtanga Vinyasa, subtle continuous engagement of Mula Bandha (gentle upward pelvic-floor tone) and Uddiyana Bandha (gentle inward/upward drawing of the lower abdomen below the navel) stabilizes the lumbar spine, lightens transitions, and preserves calm core power throughout the entire series.',
      historicalContext:
        'Unlike the deep hollow abdominal vacuum Uddiyana performed seated on an empty exhalation in classical Hatha Pranayama, Ashtanga employs a much gentler, breathable postural activation allowing continuous Ujjayi respiration without rigid belly-clenching.',
      methodology: [
        'Mula Bandha: imagine softly lifting the delicate pelvic floor muscles upward 15–25%—no harsh glute clenching.',
        'Uddiyana Bandha: gently hug the space 2 inches below the navel inward toward the lower spine while upper ribs stay free to expand laterally.',
        'Relax both locks completely during closing Shavasana rest.',
      ],
      benefits: [
        'Protects lower back discs during forward folds, backbends, and flowing transitions.',
        'Creates feeling of lightness, poise, and steady center of gravity.',
      ],
      precautionsAndApps: [
        'Keep Bandhas feather-subtle—if you cannot breathe smoothly into the side ribs, engagement is far too tight.',
        'Avoid strong abdominal locks during pregnancy or acute abdominal surgery recovery.',
      ],
      reference: 'Yoga Mala; Hatha Yoga Pradipika 3.55–3.68',
    },
    {
      num: 8,
      title: 'Introduction to the Primary Series (Yoga Chikitsa / Yoga Therapy)',
      sanskritTerm: 'योग चिकित्सा (Primary Series)',
      coreMeaning:
        'The Primary Series—titled Yoga Chikitsa, meaning "Yoga Therapy"—is the foundational full sequence of Ashtanga Vinyasa, practiced faithfully by beginners and masters alike. Designed to realign the skeleton, strengthen deep core/leg power, open hips and hamstrings, and stimulate thorough circulation and perspiration, it clears physical sluggishness systematically.',
      historicalContext:
        'Comprising roughly 75 linked postures (taking 60–90 minutes when practiced completely), Yoga Chikitsa unfolds in clean waves: Surya Namaskara A & B → Standing Sequence → Seated Sequence (dominated by forward folds, twists, hip-opening lotus variations, and Navasana core work) → Closing Backbends, Inversions & Rest.',
      methodology: [
        'Build progressively: beginners commonly start with a crisp 30–45 minute "Half Primary" ending gracefully with bridge/shoulderstand options and Shavasana.',
        'Use straps, blocks, and bent knees intelligently on demanding forward folds and twists.',
        'Master Primary alignment patiently over months or years before contemplating Intermediate poses.',
      ],
      benefits: [
        'Builds robust stamina, spinal alignment, hamstring/hip mobility, and digestive vitality.',
        'Cultivates steady mental resilience and joyful routine.',
      ],
      precautionsAndApps: [
        'Demanding lotus-hip postures (Marichyasana B/D, Bhujapidasana, Supta Kurmasana) require generous knee-safe modification for tight hips.',
      ],
      reference: 'K. Pattabhi Jois — Yoga Mala; Primary Series Syllabus',
    },
    {
      num: 9,
      title: 'Introduction to the Intermediate Series (Nadi Shodhana / Nerve Purification)',
      sanskritTerm: 'नाडी शोधन (Second Series)',
      coreMeaning:
        'The Second or Intermediate Series—traditionally named Nadi Shodhana ("Purification of the Energy Channels")—builds upon the structural stability of Yoga Chikitsa with deeper spinal backbends, dynamic hip openers, twisted balances, and deeper arm balances designed to invigorate the spinal nervous axis.',
      historicalContext:
        'Traditionally taught posture by posture only after the student practices the full Primary Series steadily with healthy joints and calm breath, Nadi Shodhana features iconic postures such as Pashasana, Krounchasana, Dhanurasana, Ushtrasana, Kapotasana, Eka Pada Sirsasana, and Pincha Mayurasana.',
      methodology: [
        'Respect years of steady foundation in Primary Series before introducing Intermediate postures.',
        'Approach deeper backbends incrementally with warm thoracic opening and steady glute/core protection.',
        'Always practice under direct eyes of a qualified, safety-minded instructor.',
      ],
      benefits: [
        'Expands thoracic mobility, shoulder strength, spinal resilience, and energetic vitality.',
        'Balances the heavy forward-fold emphasis of Primary Series.',
      ],
      precautionsAndApps: [
        'High demand on lumbar discs, shoulders, and neck—never rush or force deep leg-behind-head or extreme backbend shapes.',
      ],
      reference: 'Traditional Mysore Ashtanga Curriculum (Nadi Shodhana Series)',
    },
    {
      num: 10,
      title: 'Introduction to the Advanced Series (Sthira Bhaga)',
      sanskritTerm: 'स्थिर भाग (Advanced Series A–D)',
      coreMeaning:
        'The Advanced Series—collectively known as Sthira Bhaga ("Divine Steadiness") and divided classically into Series A, B, C, and D—represents extraordinary athletic mastery uniting deep arm balances, demanding hip mobility, graceful inversions, and profound composure of breath.',
      historicalContext:
        'Originally structured for rare, dedicated lifelong practitioners with exceptional natural joint mobility and decades of daily sadhana, Sthira Bhaga illustrates the dramatic upper limit of physical Hatha control—yet represents a very tiny fraction of Ashtanga’s spiritual community.',
      methodology: [
        'View Sthira Bhaga respectfully as inspiring human potential—never as a competitive trophy every student needs.',
        'Keep the true heart of yoga intact: humility, calm breath, and compassionate ethics matter infinitely more than advanced series count.',
      ],
      benefits: [
        'Demonstrates supreme neuromuscular coordination, focus, and fearless bodily poise for long-term dedicated practitioners.',
      ],
      precautionsAndApps: [
        'Attempting Advanced Series prematurely risks serious ligament, labrum, disc, or wrist damage.',
      ],
      reference: 'Classical Mysore Ashtanga Advanced Curriculum (A–D)',
    },
    {
      num: 11,
      title: 'Mysore Style in Ashtanga Yoga',
      sanskritTerm: 'मैसूर शैली (Self-Paced Guided Practice)',
      coreMeaning:
        'Mysore Style is the traditional heart of learning Ashtanga Vinyasa. Rather than a teacher shouting rapid poses from the front of the room, every student practices silently at their OWN individual breath pace—remembering their personal sequence—while the teacher circulates quietly offering tailored guidance, safe modifications, and new poses only when ready.',
      historicalContext:
        'Named after Mysore, India where Pattabhi Jois taught rooms filled with diverse beginners and veterans side-by-side harmoniously, Mysore Style brilliantly marries ancient one-on-one Guru-Shishya customization inside a supportive community shala.',
      methodology: [
        'Learn your first short sequence gradually (e.g., Surya Namaskara A & B plus closing poses) in 2–4 calm sessions.',
        'Move purely at your own calm nasal-breath rhythm—never racing to match your neighbor.',
        'Ask your teacher softly for props or modifications whenever a joint feels unsure.',
      ],
      benefits: [
        'Develops lifelong independent home-practice confidence.',
        'Allows complete beginners, seniors, injured students, and advanced yogis to thrive peacefully in the exact same room.',
      ],
      precautionsAndApps: [
        'Always communicate clear consent preferences regarding physical hands-on adjustments with your teacher.',
      ],
      reference: 'Mysore Ashtanga Pedagogical Tradition',
    },
    {
      num: 12,
      title: 'Discipline and Consistency in Ashtanga Yoga',
      sanskritTerm: 'तप और अभ्यास (Discipline & Abhyasa)',
      coreMeaning:
        'Ashtanga Vinyasa uniquely celebrates steady, unhurried discipline (Tapas and Abhyasa)—traditionally practicing six mornings a week with one rest day weekly. Rather than dramatic bursts followed by weeks of quitting, faithful daily showing up gradually reshapes strength, breath, patience, and self-trust.',
      historicalContext:
        'Echoing Patanjali’s Yoga Sutra 1.14 (long, uninterrupted, reverent practice) and Pattabhi Jois’s motto "Practice and all is coming," Ashtanga turns morning commitment into a stabilizing anchor for the rest of the day.',
      methodology: [
        'For modern schedules, even 3–5 balanced morning sessions weekly yield extraordinary lifelong benefit.',
        'On exhausted or sore mornings, shorten gracefully ("just Surya Namaskara + finishing") rather than quitting completely.',
        'Measure discipline by kind consistency—never punishing self-hatred.',
      ],
      benefits: [
        'Builds rock-solid habit grit, emotional steadiness, circadian sleep regularity, and calm self-confidence.',
      ],
      precautionsAndApps: [
        'Avoid obsessive perfectionism—rest earnestly whenever acutely sick, injured, or deeply depleted.',
      ],
      reference: 'Patanjali Yoga Sutras 1.14, 2.1; Yoga Mala',
    },
    {
      num: 13,
      title: 'Rest and Moon Days in Ashtanga Yoga',
      sanskritTerm: 'विश्राम और पूर्णिमा/अमावस्या अवकाश',
      coreMeaning:
        'Traditional Ashtanga Yoga wisely honors rhythmic rest: practitioners take one regular weekly rest day (usually Saturday) AND observe "Moon Days"—resting from strenuous practice on every Full Moon (Purnima) and New Moon (Amavasya), alongside respectful rest during heavy days of menstruation ("Ladies’ Holiday") or illness.',
      historicalContext:
        'Classically linked to the subtle lunar rhythms affecting bodily fluids, fatigue, and joints (much as ocean tides respond to moon phases), Moon Days cultivate wise humility—reminding dedicated practitioners that muscles, tendons, and nervous systems grow stronger during REST, not solely during relentless effort.',
      methodology: [
        'Use rest days joyfully for gentle walking, light stretching, pranayama, philosophy reading, family time, and extra sleep.',
        'Listen honestly to body signals on every other day too—wisdom always trumps rigid calendars.',
      ],
      benefits: [
        'Prevents chronic overtraining, joint inflammation, mental burnout, and hormonal depletion.',
        'Keeps long-term practice enthusiastic and deeply sustainable across decades.',
      ],
      precautionsAndApps: [
        'Treat rest as an active, honorable limb of Yoga—never guilt-inducing laziness.',
      ],
      reference: 'Traditional Mysore Ashtanga Calendar & Recovery Principles',
    },
    {
      num: 14,
      title: 'Benefits of Ashtanga Vinyasa Yoga',
      sanskritTerm: 'अष्टांग विन्यास के लाभ',
      coreMeaning:
        'Practiced thoughtfully with smart pacing and rest, Ashtanga Vinyasa delivers exceptional holistic transformation across musculoskeletal strength, cardiorespiratory endurance, postural alignment, breath capacity, and calm mental resilience.',
      historicalContext:
        'Its unique blend of repeatable sequence mastery, rhythmic Ujjayi breathing, core Bandhas, and steady Drishti creates both vigorous athletic conditioning and quiet inward focus rare inside ordinary workout regimes.',
      methodology: [
        'Track multi-month gains steadily: smoother breath holds, steadier morning energy, stronger back/shoulders, and calmer reactions off the mat.',
      ],
      benefits: [
        'Builds exceptional functional upper-body, core, hip, and leg endurance.',
        'Elevates metabolism, circulation, spinal mobility, and joint stability.',
        'Strengthens concentration, emotional discipline, sleep quality, and self-reliance.',
      ],
      precautionsAndApps: [
        'Always balance high-energy Ashtanga with nourishing whole food, hydration, gentle rest days, and occasional restorative sessions.',
      ],
      reference: 'Yoga Mala; Contemporary Athletic & Contemplative Yoga Studies',
    },
    {
      num: 15,
      title: 'Precautions and Safety Guidelines in Ashtanga Yoga Practice',
      sanskritTerm: 'अष्टांग विन्यास सुरक्षा एवं सावधानियाँ',
      coreMeaning:
        'Because Ashtanga Vinyasa involves high repetitions of planks, Chaturanga, deep forward folds, lotus hip rotations, and inversions, honoring strict safety guidelines protects practitioners from the most common repetitive overuse injuries—turning Ashtanga into a lifelong friend rather than a short sprint.',
      historicalContext:
        'Experienced modern Ashtanga teachers and sports physiotherapists agree closely: ego-driven rushing into full Lotus, locking shoulders carelessly during hundreds of jump-backs, or accepting forceful adjustments account for nearly all preventable injuries.',
      methodology: [
        'Protect Knees: rotate hip joints deeply externally before Lotus shapes—never yank feet upward using knee torque.',
        'Protect Shoulders & Wrists: substitute knees-down Chaturanga or gentle Ashtanga Namaskara whenever elbows flare or wrists ache.',
        'Protect Hamstrings & Spine: bend knees generously in standing/seated forward folds when hamstrings pull near the sitting bone.',
        'Consent & Communication: insist on gentle, consensual adjustments and clear pause whenever sharp pain arises.',
      ],
      benefits: [
        'Sustains pain-free strength and joyful daily practice well into middle age and senior years.',
      ],
      precautionsAndApps: [
        'Skip strenuous full series during acute fever, severe disc herniation, uncontrolled hypertension, or early post-surgical recovery; consult qualified clinicians first.',
      ],
      reference: 'Modern Yoga Therapy & Ashtanga Safety Guidelines; Ahimsa Principle (YS 2.35)',
    },
  ]),
};
