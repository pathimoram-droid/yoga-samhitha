import type { SyllabusChapter } from '../syllabusData';
import { makeUnit7Topics } from './helpers';

export const UNIT_7_CHAPTER_1: SyllabusChapter = {
  id: 'unit-7-practice-based-yoga-chapter-1-asana-based-yoga',
  slug: 'chapter-1-asana-based-yoga',
  chapterCode: 'Chapter 1',
  title: 'Asana-Based Yoga',
  topics: makeUnit7Topics(1, [
    {
      num: 1,
      title: 'What is Asana Yoga?',
      sanskritTerm: 'आसन योग (Asana Yoga)',
      coreMeaning:
        'Asana Yoga centers on disciplined, breath-aware bodily postures designed to cultivate structural alignment, joint resilience, calm nervous tone, and quiet inner readiness for Pranayama and meditation. Unlike mechanical gym stretching done with distracted headphones, Asana integrates mindful perception (Svasthya), steady breathing, and balanced muscle engagement from soles to crown.',
      historicalContext:
        'The word "Asana" derives from the Sanskrit root "As" meaning "to sit" or "to abide comfortably." In Patanjali’s Yoga Sutras, Asana occupies the third limb of Ashtanga Yoga as a steady seated foundation, while medieval Hatha manuals—Hatha Yoga Pradipika and Gheranda Samhita—expanded it into diverse standing, seated, prone, supine, balancing, and inverted postures.',
      methodology: [
        'Begin each posture from a grounded, balanced foundation (feet, palms, or sitting bones).',
        'Coordinate entry and exit cleanly with breathing: inhale on lengthening/expansion, exhale on folding/twisting.',
        'Maintain a calm facial expression and unhurried nasal breathing throughout the hold.',
        'Pause briefly in neutral posture afterward to integrate rebound circulation and body awareness.',
      ],
      benefits: [
        'Develops balanced functional strength, spinal mobility, and joint stability.',
        'Improves posture, proprioception, and efficient breathing mechanics.',
        'Reduces musculoskeletal stiffness and chronic stress-held tension.',
      ],
      precautionsAndApps: [
        'Always respect pain-free range of motion; modify with blocks, straps, bolsters, or chairs as needed.',
        'Ideal for general wellness, desk-worker recovery, athletic cross-training, and pre-meditative preparation.',
      ],
      reference: 'Patanjali Yoga Sutras 2.46–2.48; Hatha Yoga Pradipika 1.17–1.35',
    },
    {
      num: 2,
      title: 'History and Evolution of Asanas (From 84 Lakh Species in Scriptures to 84 Classical Asanas)',
      sanskritTerm: 'चतुरशीति लक्ष योनि — ८४ आसन',
      coreMeaning:
        'Classical lore lovingly links yogic posture to the diversity of all living creatures, expressing the idea that nature itself teaches stability, grace, and adaptability. As humans observed trees, mountains, cranes, cobras, locusts, lions, and tortoises, traditional yoga named postures to awaken matching physiological qualities inside the human frame.',
      historicalContext:
        'Both Hatha Yoga Pradipika (1.33) and Gheranda Samhita (2.1–2.2) cite the poetic traditional verse saying Lord Shiva taught 84 lakh (8.4 million) postures representing every living species—from which 84 are esteemed as principal human Asanas, with 32 emphasized in Gheranda Samhita and 4 supreme seated poses (Siddhasana, Padmasana, Simhasana, Bhadrasana) prioritized in HYP. Modern 20th-century masters further synthesized anatomical variations making posture practice safe worldwide.',
      methodology: [
        'Notice the natural archetype in every pose name—rooting like a tree (Vrikshasana), lengthening like a cat/dog, grounding like a tortoise (Kurmasana).',
        'Respect historical evolution: seated meditative postures formed the earliest core, while dynamic standing families blossomed later.',
        'Master a core library of 15–25 balanced foundational poses thoroughly before exploring rare variations.',
      ],
      benefits: [
        'Deepens cultural literacy and reverence for the poetic wisdom encoded in Sanskrit posture names.',
        'Prevents ego-driven obsession with memorizing hundreds of complex poses without depth.',
      ],
      precautionsAndApps: [
        'Treat "84 lakh" as rich scriptural symbolism celebrating life’s diversity rather than a literal checklist.',
        'Useful in teacher-training theory modules connecting classical texts to modern practice.',
      ],
      reference: 'Gheranda Samhita 2.1–2.6; Hatha Yoga Pradipika 1.33–1.34; Shiva Samhita 3.84',
    },
    {
      num: 3,
      title: 'Steadiness and Comfort ("Sthira Sukham Asanam") — The Core Principle of Asanas',
      sanskritTerm: 'स्थिरसुखमासनम् (YS 2.46)',
      coreMeaning:
        'Patanjali’s timeless definition "Sthira Sukham Asanam" distills every posture down to two twin qualities: Sthira (firmness, alertness, structural stability, steady resolve) and Sukha (ease, spacious comfort, relaxed breath, inner joy). When both coexist, physical effort shifts effortlessly into moving meditation.',
      historicalContext:
        'Immediately afterward (YS 2.47–2.48), Patanjali reveals HOW this harmony is reached: "Prayatna shaithilya ananta samapattibhyam"—by softening unnecessary muscular strain and merging attention into boundless calm. The classical reward is freedom from disturbance by opposites like heat/cold or restlessness.',
      methodology: [
        'Check structural engagement (Sthira): are joints stacked cleanly and core gently supportive?',
        'Check unnecessary tension (Sukha): soften jaw, tongue, eyebrows, gripping toes, and hunched shoulders.',
        'Use the breath test: if breathing becomes shaky, gasping, or held, ease back slightly from maximum depth.',
      ],
      benefits: [
        'Builds durable strength alongside nervous-system calm—preventing aggressive strain.',
        'Teaches sustainable life pacing: balancing earnest effort with graceful ease.',
      ],
      precautionsAndApps: [
        'Too much Sthira alone creates rigidity and injury; too much Sukha alone collapses alignment into sluggishness.',
        'Core benchmark for evaluating safety across every posture family and age group.',
      ],
      reference: 'Patanjali Yoga Sutras 2.46–2.48',
    },
    {
      num: 4,
      title: 'What is Static Yoga?',
      sanskritTerm: 'स्थिर आसन अभ्यास (Static Hold Practice)',
      coreMeaning:
        'Static Yoga involves entering a posture deliberately and holding it steadily for several calm breathing cycles (typically 15 seconds to several minutes) with minimal external movement. Inside that outward stillness, muscles work isometrically, fascia gradually adapts, and deep interoceptive awareness awakens.',
      historicalContext:
        'Classical Hatha texts naturally favored static holding—treating stillness of body as a direct mirror inviting stillness of breath and mind. Contemporary therapeutic styles like Iyengar Yoga, restorative Hatha, and Yin Yoga also employ structured static holds using precise alignment cues or gentle props.',
      methodology: [
        'Enter the pose steadily with conscious alignment and confirm smooth breathing before settling in.',
        'Hold for 5–10 natural breaths (longer only in well-supported restorative postures).',
        'Observe subtle muscular fatigue without tensing neck or jaw; adjust gently if joint strain builds.',
        'Exit slowly along the reverse path and pause in neutral awareness.',
      ],
      benefits: [
        'Builds isometric muscular endurance, joint stabilization, and tendon resilience.',
        'Creates time to observe breathing habits, posture asymmetries, and mental patience.',
        'Calms heart rate and supports focused meditative steadiness.',
      ],
      precautionsAndApps: [
        'Avoid prolonged intense breath-holding during isometric holds—particularly in hypertension or pregnancy.',
        'Ideal for alignment refinement, strength endurance, seniors (prop-supported), and evening calming.',
      ],
      reference: 'Patanjali Yoga Sutras 2.46; Hatha Yoga Pradipika 1.17–1.35',
    },
    {
      num: 5,
      title: 'What is Dynamic Yoga?',
      sanskritTerm: 'गतिशील आसन अभ्यास (Dynamic Practice)',
      coreMeaning:
        'Dynamic Yoga links rhythmic repetition of movements directly with inhalation and exhalation—moving smoothly into and out of postures rather than holding still for long periods. Examples include Sukshma Vyayama, Cat-Cow (Marjaryasana-Bitilasana), rhythmic Bridge lifts, and Surya Namaskara.',
      historicalContext:
        'Modern lineages popularized dynamic sequencing largely through Sri T. Krishnamacharya’s teaching—adapting Vinyasa and Surya Namaskara repetitions to awaken warmth, circulation, and cardiorespiratory vitality before introducing quieter static holds.',
      methodology: [
        'Pair every expansion/lifting phase with a clean inhalation and every folding/lowering phase with exhalation.',
        'Keep tempo smooth and controlled—never tossing limbs rapidly using jerky momentum.',
        'Start sessions with 6–10 dynamic warm-up cycles to lubricate joints and elevate tissue temperature safely.',
      ],
      benefits: [
        'Stimulates blood and lymphatic circulation, synovial joint fluid, and gentle aerobic fitness.',
        'Helps restless or lethargic minds shed excess tension before seated stillness.',
        'Safe bridge for stiff beginners who feel cramped in deep static holds.',
      ],
      precautionsAndApps: [
        'Slow down or rest immediately if breathing becomes breathless or dizzy.',
        'Especially helpful in cold mornings, beginner conditioning, metabolic wellness, and gentle geriatric mobility.',
      ],
      reference: 'Common Yoga Protocol; Krishnamacharya Vinyasa Krama Lineage',
    },
    {
      num: 6,
      title: 'Standing Yoga Practice',
      sanskritTerm: 'उत्थित आसन (Standing Postures)',
      coreMeaning:
        'Standing Yoga encompasses postures grounded upright on one or both feet—such as Tadasana, Vrikshasana, Trikonasana, Virabhadrasana I & II, Parsvakonasana, and Padahastasana. Forming the architectural foundation of modern Hatha, standing poses train leg power, hip alignment, upright posture, and spatial confidence.',
      historicalContext:
        'While medieval manuals emphasized seated meditation poses, modern Hatha pedagogy (especially 20th-century Indian teachers) elevated standing families because they quickly correct sedentary collapse, build bone-loading strength, and prepare the spine safely for backbends and seated twists.',
      methodology: [
        'Root evenly across the tripod of each foot (big toe mound, little toe mound, and center of heel).',
        'Engage quadriceps lightly without locking knees harshly into hyperextension.',
        'Lengthen the crown upward while keeping pelvis neutral and ribs soft over hips.',
        'Keep bilateral balance by practicing left and right sides equally.',
      ],
      benefits: [
        'Strengthens legs, glutes, core stabilizers, and bone density through natural weight-bearing load.',
        'Improves balance, gait stability, and postural alignment against slouching.',
        'Awakens healthy alertness, circulation, and stamina.',
      ],
      precautionsAndApps: [
        'Use a wall or sturdy chair beside balancing poses in seniors or vertigo history.',
        'Bend knees gently during standing forward folds to protect hamstrings and lower back discs.',
      ],
      reference: 'Common Yoga Protocol (Standing Series); B.K.S. Iyengar Light on Yoga',
    },
    {
      num: 7,
      title: 'Sitting Yoga Practice',
      sanskritTerm: 'उपविष्ट आसन (Seated Postures)',
      coreMeaning:
        'Sitting Yoga includes upright meditative seats (Sukhasana, Vajrasana, Padmasana, Siddhasana) as well as functional seated stretches, forward folds, hip openers, and twists (Dandasana, Paschimottanasana, Janu Sirsasana, Baddha Konasana, Vakrasana, Ardha Matsyendrasana). Seated postures bring grounding closeness to the earth and steady inward focus.',
      historicalContext:
        'Earliest Upanishadic and Patanjali traditions revolved entirely around steady seated postures so breathing, spine, and head could align cleanly without toppling during long meditations. Hatha manuals later added digestive twists and hamstring/pelvic stretches supporting effortless cross-legged comfort.',
      methodology: [
        'Elevate hips comfortably on a folded blanket or firm cushion whenever tight hips round the lower back.',
        'Ground both sitting bones evenly before hinging forward or twisting from the thoracic spine.',
        'In twists, inhale to lengthen tall upward first; exhale to rotate smoothly without cranking the neck.',
      ],
      benefits: [
        'Enhances hip mobility, pelvic circulation, hamstring flexibility, and spinal rotation.',
        'Promotes gentle digestive massage (especially Vajrasana after light meals and gentle twists).',
        'Directly prepares comfortable endurance for Pranayama and Dhyana.',
      ],
      precautionsAndApps: [
        'Never torque knees aggressively attempting Lotus (Padmasana)—always rotate outward from the hip joint.',
        'Avoid deep seated forward folds during acute lumbar disc herniation; keep spine softly elongated.',
      ],
      reference: 'Hatha Yoga Pradipika 1.35–1.55; Gheranda Samhita Chapter 2',
    },
    {
      num: 8,
      title: 'Supine Yoga Practice',
      sanskritTerm: 'उत्तान आसन (Lying on the Back)',
      coreMeaning:
        'Supine Yoga comprises postures practiced lying comfortably on the back—including Shavasana, Pawanmuktasana, Setu Bandhasana, Supta Matsyendrasana, Supta Baddha Konasana, Apanasana, and gentle leg raises (Uttanapadasana). Supported fully by the floor, the nervous system relaxes rapidly while the spine aligns neutrally.',
      historicalContext:
        'Classically culminating every Hatha session via Shavasana ("Corpse Pose," HYP 1.32), supine sequences evolved widely in yoga therapy to safely restore exhausted backs, improve venous return, regulate blood pressure, and host guided Yoga Nidra.',
      methodology: [
        'Settle shoulder blades broadly onto the mat and lengthen the back of the neck cleanly.',
        'Place a soft bolster or pillow under bent knees if lower back arches uncomfortably in Shavasana.',
        'Move smoothly using controlled core support when lowering legs rather than snapping the lower back.',
        'Turn gently onto the right side first before pressing up slowly to sit.',
      ],
      benefits: [
        'Offloads spinal gravity compression while cultivating abdominal control and gentle glute/back strength.',
        'Powerfully downregulates sympathetic stress and promotes deep restorative rest.',
        'Accessible across beginners, office workers, injured athletes, and older adults.',
      ],
      precautionsAndApps: [
        'After the first trimester of pregnancy, avoid prolonged flat supine lying; rest tilted on the left side with pillows.',
        'Never turn the head sideways while hips are lifted in Bridge Pose (Setu Bandhasana).',
      ],
      reference: 'Hatha Yoga Pradipika 1.32; Common Yoga Protocol (Supine Series)',
    },
    {
      num: 9,
      title: 'Prone Yoga Practice',
      sanskritTerm: 'अधोमुख / उदर आसन (Lying on the Abdomen)',
      coreMeaning:
        'Prone Yoga gathers postures performed resting on the abdomen—most notably Makarasana (Crocodile Pose), Bhujangasana (Cobra), Shalabhasana (Locust), Dhanurasana (Bow), and gentle variations awakening the posterior spinal chain and opening the cramped front chest.',
      historicalContext:
        'Celebrated vividly in Gheranda Samhita and Hatha Yoga Pradipika, prone backbends counteract rounded posture and stimulate abdominal warmth and spinal vitality—always balanced afterward with neutral resting in Makarasana or gentle Child’s Pose (Balasana).',
      methodology: [
        'Anchor pelvis and pubic bone softly against the floor before lifting chest or legs upward.',
        'Lead backbends with the sternum and upper back rather than crunching the lower neck or lumbar hinge.',
        'Keep elbows soft and shoulders relaxed away from ears during Cobra Pose.',
        'Rest forehead over stacked hands in Makarasana between active rounds to release back muscles completely.',
      ],
      benefits: [
        'Strengthens spinal extensors (erector spinae), upper back, glutes, and hamstrings.',
        'Opens rounded shoulders and chest muscles, encouraging fuller diaphragmatic breathing.',
        'Gently energizes fatigue and supports healthy postural alignment.',
      ],
      precautionsAndApps: [
        'Avoid intense prone compression in pregnancy, recent abdominal surgery, severe peptic ulcer, hernia, or acute lumbar stenosis.',
        'Keep lifts gentle and controlled—height never matters as much as clean spinal spacing.',
      ],
      reference: 'Gheranda Samhita 2.39–2.43; Common Yoga Protocol (Prone Series)',
    },
    {
      num: 10,
      title: 'Balancing Yoga Practice',
      sanskritTerm: 'सन्तुलन आसन (Balance Postures)',
      coreMeaning:
        'Balancing Yoga challenges equilibrium on one foot, knees, or hands—exemplified by Vrikshasana (Tree), Natarajasana, Garudasana, Virabhadrasana III, Ardha Chandrasana, and introductory hand balances like Bakasana. Every wobble invites instant mind-body presence because distracted thinking immediately tips the body off center.',
      historicalContext:
        'Rooted in traditional one-legged tapas postures observed since ancient Indian literature, modern rehabilitative yoga prizes balance training as an indispensable pillar of fall prevention, ankle/hip proprioception, and nervous-system concentration (Dharana).',
      methodology: [
        'Fix eyes softly on one steady, motionless point ahead (Drishti) at eye level.',
        'Engage light core tone and spread toes smoothly without anxious clawing.',
        'Enter slowly, breathe normally—holding breath disrupts vestibular poise immediately.',
        'Greet wobbles playfully as your nervous system actively calibrating stronger stability.',
      ],
      benefits: [
        'Sharpens proprioception, neuromuscular coordination, ankle/hip stabilizers, and cognitive focus.',
        'Significantly lowers fall risk during middle age and senior years.',
        'Trains calm emotional balance during unexpected wobbles off the mat.',
      ],
      precautionsAndApps: [
        'Practice near a sturdy wall or chair whenever balance feels unsteady, recovering from ankle injury, or managing vertigo.',
        'Avoid pressing a raised foot directly onto the side of a standing knee in Tree Pose—place it above or below the joint.',
      ],
      reference: 'Common Yoga Protocol (Vrikshasana); Modern Fall-Prevention & Balance Research',
    },
    {
      num: 11,
      title: 'Stretching-Based Yoga',
      sanskritTerm: 'तनाव-विमोचन / प्रसारण अभ्यास',
      coreMeaning:
        'Stretching-based Yoga focuses consciously on gently lengthening chronically tight myofascial tissues—hamstrings, hip flexors, calves, chest, neck, and lower back—without bouncing or forcing. Paired with long soft exhalations, stretching signals protective stretch receptors to release guarded tightness safely.',
      historicalContext:
        'While ancient manuals framed flexibility as freedom from rigid blockage enabling comfortable seated posture, modern sports medicine validates slow static and breath-led stretching as reliable tools for reducing stiffness and soothing muscle tension after repetitive work.',
      methodology: [
        'Always warm tissues gently first with 5 minutes of light walking or Sukshma Vyayama.',
        'Ease into a mild, sustainable "6-out-of-10" lengthening sensation—never sharp burning.',
        'Exhale smoothly and lengthen holds gently for 20–45 seconds rather than bouncing.',
        'Use straps or towels cleanly so tight hamstrings never force the lower back to round awkwardly.',
      ],
      benefits: [
        'Relieves desk-bound stiffness in neck, shoulders, hips, and calves.',
        'Enhances comfort during everyday bending, reaching, walking, and seated meditation.',
        'Encourages parasympathetic relaxation when paired with slow evening breathing.',
      ],
      precautionsAndApps: [
        'Avoid aggressive passive stretching in hypermobile joints—prioritize strength stability there instead.',
        'Never stretch injured torn muscles abruptly during acute inflammation.',
      ],
      reference: 'Patanjali Yoga Sutras 2.47 (Prayatna Shaithilya); Contemporary Flexibility Science',
    },
    {
      num: 12,
      title: 'Strength-Based Yoga',
      sanskritTerm: 'बलवर्धक योग अभ्यास',
      coreMeaning:
        'Strength-based Yoga harnesses mindful bodyweight resistance, isometric holds, and controlled slow transitions—using postures like Phalakasana (Plank), Virabhadrasana II, Utkatasana (Chair), Adho Mukha Svanasana, Setu Bandhasana, and Chaturanga—to build durable functional strength across core, shoulders, hips, and legs.',
      historicalContext:
        'Echoing classical Hatha Yoga’s goal of firming the physical vessel (Dridhata in Gheranda Samhita 1.10) alongside "Sthira" stability in Patanjali, strength-focused practice confirms Yoga is far more than passive stretching—it trains resilient multi-joint control.',
      methodology: [
        'Prioritize crisp joint stacking and controlled slow lowering (eccentric control).',
        'Hold demanding poses for 15–45 seconds with smooth breathing; build sets progressively over weeks.',
        'Balance upper-body pushing poses with posterior-chain pulling/back-strengthening work (Locust, Bridge).',
      ],
      benefits: [
        'Develops muscular endurance, bone-supporting load, core protection, and metabolic health.',
        'Builds sturdy joint armor protecting knees, shoulders, and spine in daily activities.',
      ],
      precautionsAndApps: [
        'Scale planks and lunges with knees down or blocks under hands whenever wrists or lower backs tire.',
        'Combine with aerobic walking and external resistance training where high peak strength goals apply.',
      ],
      reference: 'Gheranda Samhita 1.10; WHO Muscle-Strengthening Recommendations',
    },
    {
      num: 13,
      title: 'Flexibility-Based Yoga',
      sanskritTerm: 'लचीलापन आधारित अभ्यास',
      coreMeaning:
        'Flexibility-based Yoga targets healthy, pain-free passive and active range of motion around joints so the body moves effortlessly without awkward restriction or compensatory strain. Importantly, healthy yoga values functional flexibility matched by strength—not extreme contortion.',
      historicalContext:
        'Hatha Yoga Pradipika highlights "Angalaghava" (lightness and suppleness of limbs) as an early fruit of steady practice. Modern biomechanics notes that optimal flexibility balances genetics, tissue hydration, warm-up habits, and nervous-system tolerance.',
      methodology: [
        'Warm up consistently before exploring deeper hip, shoulder, or hamstring angles.',
        'Integrate active muscular engagement at end-ranges so new flexibility stays safely supported.',
        'Focus on gradual, patient week-by-week gains rather than pushing fiercely in a single session.',
      ],
      benefits: [
        'Eases compensatory strain across the lower back and knees caused by tight neighboring joints.',
        'Improves athletic stride grace and everyday reaching freedom.',
      ],
      precautionsAndApps: [
        'Never push cold ligaments aggressively, and stop equating dramatic backbends or splits with spiritual depth.',
      ],
      reference: 'Hatha Yoga Pradipika 1.17; Modern Sports Biomechanics',
    },
    {
      num: 14,
      title: 'Mobility-Based Yoga',
      sanskritTerm: 'सन्धि गतिशीलता अभ्यास (Joint Mobility)',
      coreMeaning:
        'Mobility differs subtly yet vitally from passive flexibility: mobility is your active, strength-controlled ability to move a joint smoothly through its full healthy range without external pulling. Mobility-based Yoga blends Sukshma Vyayama joint circles, slow transitions, and controlled articular rotations across shoulders, spine, hips, wrists, and ankles.',
      historicalContext:
        'Traditional Indian Sukshma Vyayama (subtle joint-loosening choreography) anticipated modern functional mobility training centuries ago—systematically lubricating every major synovial joint with breath-matched circles before loading deeper postures.',
      methodology: [
        'Isolate one joint calmly (e.g., slow shoulder circles or hip cars) keeping the rest of the torso steady.',
        'Move deliberately at a smooth breath-led speed, noticing tiny sticky corners without forcing through clicks.',
        'Include short 8-minute morning mobility sequences daily for remarkable lifelong joint comfort.',
      ],
      benefits: [
        'Nourishes articular cartilage via synovial circulation and reduces morning joint stiffness.',
        'Protects shoulders, hips, wrists, and spine from overuse injury far better than passive stretching alone.',
      ],
      precautionsAndApps: [
        'Avoid sharp pinching arcs; consult a physiotherapist if a joint catches, locks, or swells.',
        'Superb daily routine for seniors, desk workers, runners, and recovering patients.',
      ],
      reference: 'Dhirendra Brahmachari Sukshma Vyayama; Common Yoga Protocol',
    },
    {
      num: 15,
      title: 'Full Body Yoga Practice',
      sanskritTerm: 'सर्वांग योग अभ्यास (Integrated Session)',
      coreMeaning:
        'Full Body Yoga weaves all bodily orientations, spinal movements, strength, mobility, breath regulation, and conscious rest into one harmoniously balanced session—leaving every muscle group, joint, and internal system refreshed rather than lopsidedly exhausted.',
      historicalContext:
        'Both India’s Common Yoga Protocol and classic 12-step yoga teaching blueprints exemplify full-body integration: moving seamlessly from centering prayer and joint warm-ups through standing, balance, seated twists, prone extension, supine counter-pose, Pranayama, and restorative Shavasana.',
      methodology: [
        'Opening (5 min): quiet seating, soft centering, slow nasal breathing.',
        'Warm-up (8–10 min): Sukshma Vyayama joint circles and 2–4 easy Surya Namaskar rounds.',
        'Core Postures (20–25 min): balanced standing, balance, seated twist/fold, prone backbend, supine bridge.',
        'Closing (10 min): slow Nadi Shodhana / Bhramari and unhurried Shavasana rest.',
      ],
      benefits: [
        'Delivers comprehensive strength, mobility, posture, circulation, respiration, and nervous-system renewal in one routine.',
        'Prevents overuse imbalances caused by practicing only one favorite pose family.',
      ],
      precautionsAndApps: [
        'Scale duration easily from a compact 20-minute weekday routine to a nourishing 60-minute weekend practice.',
        'Always honor the closing Shavasana—integration locks in physical and mental benefits.',
      ],
      reference: 'Common Yoga Protocol (MoA); Standard YPI 12-Step Lesson Plan',
    },
  ]),
};
