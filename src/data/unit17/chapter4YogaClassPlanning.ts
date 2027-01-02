import type { SyllabusChapter } from '../syllabusData';
import { makeUnit17Topics } from './helpers';

export const UNIT_17_CHAPTER_4: SyllabusChapter = {
  id: 'u17-c4',
  slug: 'yoga-class-planning',
  chapterCode: 'Chapter 4',
  title: 'Yoga Class Planning',
  topics: makeUnit17Topics(4, [
    {
      num: 1,
      title: 'What is a Yoga Lesson Plan? (Purpose, Core Components, and Balancing Structure with Adaptability)',
      sanskritTerm: 'Yoga-Patha-Yojana (Structured Session Blueprint)',
      duration: '15 mins study',
      coreConcept:
        'A yoga lesson plan is a clear, concise written roadmap outlining what a session intends to accomplish, which practices will unfold in what safe order, how much time each phase receives, which props and modifications are needed, and what key safety precautions apply. Like a musician\'s lead sheet rather than a rigid prison cage, a great lesson plan holds dependable structure in the background while keeping the teacher nimble enough to adapt instantly if the room arrives exhausted, injured, chilly, or unexpectedly crowded.',
      keyPrinciples:
        'Every practical yoga lesson plan contains eight concise fields: (1) Class Metadata—title, skill level, duration, population (e.g., mixed adults, seniors, beginners); (2) Primary Objective & Optional Theme—one plain-English aim guiding selections; (3) Props & Room Setup—blocks, straps, blankets, chairs, ventilation/lighting cues; (4) Safety Considerations & Contraindications—key cautions to mention casually (wrists, lower back, neck, blood pressure, pregnancy); (5) Opening & Centering—prayer/breath/intention (minutes); (6) Warm-Up & Main Sequence—listed chronologically with breath counts, transitions, and counter-poses; (7) Cooling, Shavasana, Pranayama & Meditation—exact protected minutes; and (8) Post-Class Reflection Box—two quick lines written afterward noting what flowed beautifully and what to tweak next time.',
      classroomApplication: [
        'Fit the entire lesson plan onto a single clean one-page card (or neat notebook spread) so one calm downward glance refreshes your memory—never flipping ten noisy loose pages mid-class.',
        'Include a simple "Plan B Pivot" scribbled at the bottom margin (for instance: "If energy is low or many newcomers join, drop Standing Balance B and extend Supported Bridge + extra 2 min Shavasana").',
        'Sketch tiny stick-figure silhouettes alongside Sanskrit names if helpful during early months of teaching—visual landmarks scan far faster than dense paragraphs.',
        'File every successful plan cleanly inside a reusable binder sorted by duration (30 / 45 / 60 min) and focus (Gentle Morning, Desk Relief, Core Steadiness, Evening Calm).',
      ],
      instructorTakeaways: [
        'Preparation builds freedom: writing a calm lesson plan on Sunday evening lets you teach with effortless, joyful presence on Monday morning.',
        'Never worship the paper over the people—if five students walk in reporting stiff backs from travel, happily swap out deep backbends for gentle restorative mobility.',
        'Simple, repeatable templates cut planning time in half while raising teaching safety dramatically.',
        'Two-minute post-class reflection turns every taught session into continuous teacher mastery.',
      ],
      commonPitfalls: [
        'Writing overly microscopic 6-page scripts memorized word-for-word that panic the instructor if one unexpected distraction occurs.',
        'Skipping written preparation completely for months, slipping unconsciously into repeating the exact same stale poses every week out of habit.',
        'Forgetting to list props or key contraindications inside the plan, scrambling mid-class when someone needs a blanket or chair.',
      ],
      reference:
        'Kaivalyadhama / MDNIY Yoga Lesson Plan templates; YCB Level 1 YPI practical lesson-plan submission guidelines; Vinyasa Krama sequential planning principles.',
    },
    {
      num: 2,
      title: 'Determining Objectives for a Yoga Class (Aligning Session Goals with Student Needs, Season, Time of Day, and Skill Level)',
      sanskritTerm: 'Uddeshya-Nirdharana (Contextual Goal Alignment)',
      duration: '15 mins study',
      coreConcept:
        'A thoughtful lesson never asks "What cool poses do I feel like teaching today?" First, it asks "Who is walking through the door, what time of day and season is it, what is their realistic level, and what do their bodies and nervous systems need most right now?" Aligning objectives cleanly with real human context transforms a generic exercise routine into deeply nourishing, responsive yoga.',
      keyPrinciples:
        'Four contextual lenses guide smart objective setting: (1) Student Needs & Lifestyle—desk workers commonly benefit from chest opening, hip-flexor lengthening, gentle upper-back strengthening, and eye/neck relief; anxious or overworked professionals need longer exhales and grounded standing stability; active runners need hamstring balance, ankle stability, and restorative recovery; (2) Time of Day—early morning sessions gradually awaken circulation and spinal warmth (gentle mobilizing flows, mild warming standing work, alert balanced breathing); midday breaks restore posture and mental sharpness cleanly without dripping sweat; evening sessions cool, lengthen, and quiet sympathetic arousal (gentle forward folds, supported twists, lengthened exhales, longer Shavasana); (3) Season & Climate (Ritu awareness)—in cool damp winters, favor steady joint warmth, brisk Surya Namaskara rounds (when appropriate), and gentle internal heat; in peak summer heat, slow the tempo, shorten holds, emphasize cooling rests, hydration, and soothing Sheetali/Sheetkari-inspired calm breathing where suitable; and (4) Skill Level & Readiness—match ambition honestly to beginners (safety/confidence), intermediates (precision/integration), or advanced cohorts (subtlety/longevity).',
      classroomApplication: [
        'Example Objective A (Tuesday 7:00 AM Mixed Office Workers): "Awaken gentle spinal mobility, mobilize tight shoulders and hips after sleep, and establish calm rhythmic nasal breathing to enter the workday grounded."',
        'Example Objective B (Thursday 7:30 PM Evening Unwind): "Release neck/lumbar stiffness, down-regulate nervous-system urgency using gentle hip openers and lengthened exhalations, and support restful sleep readiness."',
        'Example Objective C (Saturday 9:00 AM Beginner Community Class): "Build confidence in five foundational standing shapes using props and simple breath-linked transitions."',
        'Verify every posture you add against your objective: if a fancy pose does not genuinely serve today\'s stated goal, leave it calmly on the shelf for another day.',
      ],
      instructorTakeaways: [
        'One crisp, honest objective clarifies twenty downstream choices—warm-up, pacing, breath ratio, peak shape, and Shavasana mood all lock into harmony.',
        'Respecting time of day and season honors classical Ayurvedic-yogic wisdom (Dinacharya and Ritucharya) effortlessly in modern life.',
        'Students feel deeply cared for when a class matches their actual energy rather than pushing blind uniformity.',
        'Clarity of goal stops you from overcrowding a gentle evening class with high-adrenaline jumps.',
      ],
      commonPitfalls: [
        'Teaching an aggressive, heart-pounding peak sequence at 8:30 PM right before bedtime without cooling recovery, leaving students wired until midnight.',
        'Ignoring a hot humid room by forcing nonstop heated Surya Namaskara rounds without water reminders or slower cooling pauses.',
        'Setting vague goals ("do yoga") that lead to scattered, unfocused sequences lacking emotional or biomechanical coherence.',
      ],
      reference:
        'Classical Ritucharya / Dinacharya contextual principles; Viniyoga principle of matching practice to person, place, and time (desha, kala, vaya, shakti); YPI syllabus.',
    },
    {
      num: 3,
      title: 'Planning the Warm-Up (Joint Loosening / Sukshma Vyayama, Gentle Mobility, and Progressive Circulatory Preparation)',
      sanskritTerm: 'Purva-Abhyasa / Sukshma Vyayama (Progressive Preparation)',
      duration: '16 mins study',
      coreConcept:
        'The warm-up prepares synovial joints, muscles, connective tissues, lungs, and attention calmly for deeper movement—much like tuning an instrument and warming the fingers before playing a concert. Jumping cold from an office chair or cold morning bed directly into deep lunges, backbends, or fast forward folds invites avoidable tweaks and defensive muscle guarding. A well-planned 7–10 minute warm-up elevates tissue elasticity gently, wakes proprioception, lubricates joints, and synchronizes breath with easy motion.',
      keyPrinciples:
        'Organize warm-ups safely along four clean rules: (1) Head-to-Toe or Distal-to-Proximal Sequence—sweep systematically through every major joint complex (neck half-circles, shoulder rolls, wrists/fingers, ribcage side-bends, gentle spinal waves/Cat-Cow, hip circles, knees, ankles, toes) inspired by Sukshma Vyayama so nothing gets missed; (2) Small Before Large, Slow Before Fast—begin with effortless pain-free range synchronized smoothly to slow nasal breaths before building larger arcs or light dynamic warmth (such as gentle marching, slow Half Surya Namaskara, or easy Chair-pose squats); (3) Specificity to Today\'s Peak—add two targeted prep drills directly matching the main class focus (for example, gentle wrist circles + Scapular push-ups before Tabletop/Plank, or slow hip-hinge practice before Trikonasana); and (4) Pain-Free Screening—remind learners calmly to move at 60–70% comfortable range during warm-up rather than hunting for maximum stretch immediately.',
      classroomApplication: [
        'Seated-to-Standing 8-Minute Warm-Up: Min 1–2 — gentle neck flexion/lateral tilt (avoid aggressive full rear circles in cervical stiffness) + shoulder shrugs/rolls. Min 3 — seated side stretches and gentle open-chest twists linked to breath. Min 4–5 — Tabletop wrists/fingers stretch + 6 slow rounds of Cat-Cow (Marjaryasana-Bitilasana) mobilizing the full spine. Min 6–8 — rise slowly to Tadasana for ankle/knee loosening and 2 slow rounds of Half Surya Namaskara.',
        'For senior or chair-friendly rooms, complete the entire Sukshma Vyayama sequence comfortably seated upright on sturdy chairs—still awakening circulation, shoulders, spine, and ankles completely.',
        'In cold winter mornings, add 1–2 extra minutes of gentle standing arm sweeps and controlled Knee-to-Chest steps so core body temperature climbs smoothly before static holds.',
        'Use gentle warm-up observation quietly to spot stiff necks, guarded shoulders, or tender wrists—giving you instant insight to adapt the upcoming core sequence.',
      ],
      instructorTakeaways: [
        'A smart warm-up doubles as a live silent assessment of the room\'s stiffness, energy, and joint comfort.',
        'Five to ten calm minutes of Sukshma Vyayama prevents far more injuries than lengthy lectures about safety later.',
        'Linking every gentle joint roll to natural inhaling and exhaling shifts minds effortlessly out of morning distraction.',
        'Never rush warm-up just because class started two minutes late—shorten a peak pose instead.',
      ],
      commonPitfalls: [
        'Skipping straight into deep static forward bends or cold Camel/Wheel backbends without warming spine, wrists, and hips first.',
        'Teaching full fast neck rolling backward aggressively, which can compress cervical joints or trigger vertigo.',
        'Exhausting beginners completely during a frantic 18-minute cardio warm-up before the real yoga class has even started.',
      ],
      reference:
        'Common Yoga Protocol Loosening Practices (Griva, Skandha, Kati, Janu Sanchalana); Dhirendra Brahmachari Sukshma Vyayama concepts; modern exercise-physiology warm-up principles.',
    },
    {
      num: 4,
      title: 'Sequencing the Main Asanas (Logical Progression: Standing, Balancing, Sitting, Prone, Supine, and Peak-Pose Preparation)',
      sanskritTerm: 'Asana-Krama (Intelligent Posture Arc)',
      duration: '18 mins study',
      coreConcept:
        'Good yoga sequencing feels like a beautifully composed piece of music—never a shuffled playlist of random hits. Rather than forcing students to leap repeatedly up to standing, flop back onto the floor, pop back up again, and twist sideways abruptly (the "yo-yo effect"), logical sequencing flows smoothly across clear postural planes, builds heat and stability steadily toward an accessible peak, avoids unnecessary fatigue or dizziness, and descends gracefully toward the earth.',
      keyPrinciples:
        'Classical and modern sequencing both rely on five enduring spatial/anatomical principles: (1) Smooth Gravity Arc (Minimize Up-Down Jumps)—cluster posture families naturally: Centering/Warm-up -> Standing Foundation (builds leg strength, heat, circulation) -> Standing Balances (focuses mind while legs are warm and steady) -> Floor Transitions -> Seated Work (hips, forward folds, gentle twists) -> Prone Backbends (Bhujangasana/Salabhasana while spine is warmed) -> Supine Work (Bridge, Apanasana, gentle twists) -> Cooling Counter-Poses -> Shavasana; (2) Neutral Before Deep—prepare the spine with gentle axial lengthening and symmetrical moves before introducing deep asymmetry, strong twists, or pronounced backbends; (3) Dynamic Before Static—use 2–3 flowing breath-linked repetitions ("dynamic vinyasa") to warm tissues before asking students to hold a shape steadily for 5–8 breaths; (4) Symmetrical Bilaterality—always teach both right and left sides evenly (keeping track clearly so neither side is forgotten or rushed); and (5) Preparation -> Peak -> Integration—place the single most demanding posture roughly 60–70% through class (when warm, alert, and not yet exhausted), surrounded carefully by preparatory shapes before it and neutral recovery after it.',
      classroomApplication: [
        'Sample Core Arc for a "Heart & Shoulder Opening" 60-min class: Standing Warriors I & II + chest-opening interlaced hands -> Prasarita Padottanasana (wide fold, shoulders soft) -> gentle transition down to prone Bhujangasana (Cobra) & Salabhasana (Locust) -> Child\'s Pose neutral pause -> Bridge Pose (Setu Bandhasana) -> Apanasana (knees to chest) -> gentle supine spinal twist -> Shavasana.',
        'Keep peak selection realistic for mixed classes: an "accessible peak" like Tree Pose (Vrksasana), Warrior III prep with chair/blocks, or supported Bridge can feel wonderfully empowering without risky acrobatics.',
        'Watch transitions closely when moving from floor folds back to standing: cue flat backs, bent knees, or hands on shins/blocks, rising slowly on an inhale to prevent blood-pressure drops.',
        'Pair active strengthening shapes gracefully with gentle lengthening releases—keeping effort (sthira) and ease (sukha) humming in balance.',
      ],
      instructorTakeaways: [
        'Smooth sequencing saves energy, eliminates dizziness from constant up-and-down hopping, and makes classes feel effortlessly intelligent.',
        'Dynamic entry repetitions before static holds are a secret gift for stiff mornings and beginner joints.',
        'Placing the peak shape too early risks cold injury; placing it too late risks tired-body collapse.',
        'Simple logical arcs often feel far more profound than flashy complicated choreography.',
      ],
      commonPitfalls: [
        'Bouncing students frantically back and forth between standing postures and lying on the belly five times inside one class.',
        'Teaching deep backbends directly after long quiet seated forward folds without neutral spinal reset.',
        'Accidentally skipping the left side during a talkative Warrior sequence or pairing extreme hamstring folds directly before risky neck inversions.',
      ],
      reference:
        'Vinyasa Krama sequencing (Sri T. Krishnamacharya / T. K. V. Desikachar); Stephens, M., Yoga Sequencing: Designing Transformative Yoga Classes; YCB Level 1 sequencing standards.',
    },
    {
      num: 5,
      title: 'Importance of Counter Poses (Pratikriyasana — Restoring Spinal Neutrality, Muscular Balance, and Energetic Equilibrium)',
      sanskritTerm: 'Pratikriyasana (Balancing Counter-Posture)',
      duration: '16 mins study',
      coreConcept:
        'Every strong posture tilts the spine, joints, muscles, and nervous system deliberately in one direction—compressing one side while lengthening the opposite. Without a thoughtful counter-pose (Pratikriyasana), lingering asymmetry, tight lumbar compression, neck strain, or imbalanced arousal can quietly follow students out the studio door. A well-chosen counter-pose acts like resetting a musical string softly back to neutral: gentle, brief, symmetrical, and profoundly relieving.',
      keyPrinciples:
        'Four smart biomechanics and yogic rules govern safe counter-posing: (1) Gentler Than the Main Pose—a counter-pose should never be an aggressive opposite extreme (for instance, never yank students straight from deep Cobra or Wheel aggressively into an intense deep seated forward fold); choose a mild, neutral, forgiving shape held calmly for 2–5 breaths; (2) Symmetrical Reset After Asymmetry—after strong one-sided twists or asymmetrical standing stretches, pass through a brief neutral symmetrical posture (Tadasana, Dandasana, Adho Mukha Svanasana, or Apanasana) so both sides of the spine realign calmly; (3) Match Intensity & Duration—roughly a brief pause or ~25–35% of the peak intensity restores muscular and autonomic balance smoothly; and (4) Energetic Balance (Pranic Equilibrium)—stimulating poses (backbends, heating standing flows) pair naturally with calming resets (Child\'s Pose, knees-to-chest, quiet nasal exhale) before moving into stillness.',
      classroomApplication: [
        'After Backbends (Bhujangasana, Salabhasana, Ustrasana, Setu Bandhasana): pause briefly flat on the belly or back first (neutral decompression), then guide gently into Balasana (Child\'s Pose) or Apanasana (knees softly hugged to chest, gentle slow rocking).',
        'After Forward Folds (Paschimottanasana, Uttanasana): rise slowly to neutral spine, then open the chest softly with hands behind hips in gentle Purvottanasana prep or mild seated chest lift.',
        'After Strong Seated or Supine Twists (Ardha Matsyendrasana): return smoothly to center sitting tall or hugging both knees symmetrically to the chest for 2–3 even breaths before releasing.',
        'After Mild Inversions or Neck-Engaged Shapes (Viparita Karani / supported Shoulderstand): rest flat neutrally (or gentle Fish prep only if neck-safe and properly trained; for Level 1, gentle supine rest + soft head turn left/right calmly suffices).',
      ],
      instructorTakeaways: [
        'Counter-poses protect joints long after class ends—they are essential insurance against nagging next-day lower-back tightness.',
        'Often the simplest counter-pose of all is a quiet neutral pause: lying flat or standing tall in Tadasana letting tissues settle naturally.',
        'Always honor the rule: "never fight one extreme immediately with the opposite extreme."',
        'Students adore the deep sigh of relief during a thoughtful counter-pose—it builds unmistakable trust in your pacing.',
      ],
      commonPitfalls: [
        'Finishing an intense backbend class directly on Wheel or Camel Pose and snapping students straight into sitting up with no neutral reset.',
        'Forcing a deep tight rounding forward bend instantaneously after extreme spinal extension without a calm neutral breath gap first.',
        'Skipping bilateral symmetry resets between intense twisted poses on right and left sides.',
      ],
      reference:
        'Viniyoga Pratikriyasana framework (T. K. V. Desikachar, The Heart of Yoga); Kaivalyadhama sequencing manuals; safe spinal biomechanics references.',
    },
    {
      num: 6,
      title: 'Planning the Relaxation Session (Shavasana, Guided Body Scan, Yoga Nidra Elements, and Nervous System Down-Regulation)',
      sanskritTerm: 'Shavasana & Vishrama (Conscious Rest Architecture)',
      duration: '16 mins study',
      coreConcept:
        'Far from being "an optional nap tacked onto the end," planned conscious relaxation (Shavasana) is the physiological and psychological integration chamber of yoga. During active postures, muscles contract, heart rate rises mildly, and sensory pathways stay alert. Only when the body rests completely supported, warm, and still—while awareness stays gently awake—does the parasympathetic nervous system fully engage, integrating motor learning, dropping muscle tone, steadying blood pressure, and leaving students genuinely renewed.',
      keyPrinciples:
        'A deeply restorative 6–10 minute relaxation session layers five intentional choices: (1) Physical Support & Warmth—body temperature drops noticeably during stillness, so invite extra sweaters/socks, dimmed indirect light, and supportive props (a rolled blanket or bolster beneath bent knees releases lower-back tug instantly; a flat folded towel supports the head neutrally if the chin tilts back; optional gentle side-lying or chair-supported rest for pregnancy, vertigo, or breathing comfort); (2) Gradual Settling—help students drop fidgeting purposefully (wide comfortable feet flopping open, arms resting palm-up away from hips, tiny shoulder-blade tuck, unclenched jaw, tongue resting softly behind lower teeth); (3) Structured Guided Awareness (Body Scan / Yoga Nidra Elements)—sweep attention gently from toes to crown—or name heaviness and natural exhale softly—to give busy thinking minds a soothing anchor; (4) Real Quiet Silence—always leave at least 2–4 minutes of completely uninterrupted silence inside a 7–8 minute Shavasana so learners actually taste rest instead of listening to nonstop talking; and (5) Gentle Return—follow the gradual sensory awakening, side roll, and seated pause covered in Chapter 3.',
      classroomApplication: [
        'Structure a 7-Minute Shavasana cleanly: Min 0–1 — prop setup, warmth, soft lights, physical comfort cues. Min 1–3 — unhurried calm body scan (toes, calves, knees, thighs, pelvis, belly, chest, shoulders, hands, jaw, eyes, forehead). Min 3–6 — total peaceful silence (no music blasting, no instructor walking or rustling papers). Min 6–7 — gentle chime/soft voice awakening, finger-toe wiggles, roll to side, calm seat.',
        'For anxious learners or racing minds who find total silence jarring on day one, offer a soft light counting anchor ("mentally whisper inhaling one... exhaling one... up to five") before drifting into quiet rest.',
        'Provide dignified alternatives right out loud without fuss: "If lying flat feels tight in your lower back or you are pregnant, bend both knees resting feet wide, place a bolster under knees, or rest comfortably on your left side with a pillow."',
        'Keep the room whisper-quiet while you sit calmly watching the clock—avoid tidying mats, clinking water bottles, or checking phone screens during student rest.',
      ],
      instructorTakeaways: [
        'Shavasana is often the single part students need most urgently—never trim it to squeeze in one more stretch.',
        'Silence is golden: guide gently at the start, then step completely out of the way so nervous systems unwind deeply.',
        'Simple prop care (bolster under knees + warmth) turns mild discomfort into profound instant relief.',
        'Remember: Shavasana is awake rest (conscious relaxation), distinct from heavy exhausted sleep—yet if a sleep-deprived student drifts off gently, let them rest kindly without startling them.',
      ],
      commonPitfalls: [
        'Talking nonstop through all seven minutes of relaxation ("now picture a sparkling golden waterfall on a purple meadow...") leaving zero actual silence.',
        'Playing loud dramatic vocal songs or blasting harsh overhead lights abruptly at awakening.',
        'Leaving seniors or stiff-backed students lying flat on cold hard floors without knee/neck support options.',
      ],
      reference:
        'Hatha Yoga Pradipika 1.32 (Shavasana); Swami Satyananda Saraswati Yoga Nidra principles; relaxation-response physiology (H. Benson / autonomic down-regulation studies).',
    },
    {
      num: 7,
      title: 'Planning the Pranayama Session (Safe Placement After Asana/Relaxation, Progressive Ratios, and Student Suitability)',
      sanskritTerm: 'Pranayama-Yojana (Safe Breathwork Sequencing)',
      duration: '16 mins study',
      coreConcept:
        'Pranayama is the subtle regulation of prana through calm, conscious breath—yet precisely because breath interacts directly with blood gases, vagal tone, blood pressure, and emotional states, planning pranayama requires utmost care, patience, and conservative progression. Placing breathwork thoughtfully in class order, selecting safe introductory techniques matched to student readiness, and respecting contraindications firmly prevents lightheadedness, anxiety spikes, or respiratory strain.',
      keyPrinciples:
        'Four golden rules anchor safe Level 1 pranayama planning: (1) Smart Session Placement—classically, pranayama belongs after body preparation (gentle Asana + brief calming Shavasana reset) when the spine sits tall effortlessly, ribcage and diaphragm feel supple, nostrils are clear, and the mind has already slowed down (avoid scheduling strenuous breathwork before warming up or immediately after heavy heart-pounding cardio); (2) Upright, Effortless Posture—comfortable tall seat on a folded blanket or sturdy chair so abdomen and ribs expand cleanly without slumping or shrugging shoulders; (3) Progressive Ratio Discipline (Zero Forced Retention for Beginners)—begin simply with natural breath observation -> smooth even inhalation/exhalation (Sama Vritti, e.g., 1:1 ratio like 4:4) -> gentle unhurried exhale lengthening (e.g., 1:1.5 or 4:6, only when totally effortless). Never impose rigid breathless retention (kumbhaka) or aggressive hyperventilation in general beginner drop-in rooms; and (4) Clear Safety Screening—adapt calmly for uncontrolled hypertension, heart conditions, asthma, glaucoma, panic sensitivity, pregnancy, or nasal congestion (never press through dizziness, throat tightening, chest pressure, or air hunger).',
      classroomApplication: [
        'Safe 6-Minute Beginner Pranayama Block (after 6 min Shavasana): Min 1 — tall comfortable seat, shoulders soft, observe natural unhurried breath. Min 2–3 — 6 gentle rounds of diaphragmatic belly-rib breathing (soft hands on lower ribs to feel silent 360-degree expansion). Min 4–5 — 6 calm rounds of Anulom Vilom / Nadi Shodhana without retention (no breath holding; gentle alternate nostril flow keeping elbows relaxed). Min 6 — release hands to lap, breathe effortlessly in quiet stillness noticing mental clarity.',
        'For evening calm classes, add 3–5 soft rounds of Bhramari (humming bee exhale with gentle light ear cover if comfortable, or simply resting palms softly on knees and humming quietly) to invite instant calm.',
        'Cue an unmistakable safety off-ramp every single time: "If your breath ever feels tight, hurried, or dizzy, drop the counting/hand pattern immediately and return smoothly to calm, natural breathing."',
        'Offer simple mouth-neutral / alternative cues when a student arrives with a blocked nose or cold—skipping alternate nostril pressure peacefully.',
      ],
      instructorTakeaways: [
        'Soft, silent, unforced breath is always superior to loud, straining, heroic breath ratios.',
        'Remember Patanjali\'s rule: Yoga Sutras 2.49 places Pranayama only after steady comfortable posture (Asana) is established—respecting that order keeps breathing effortlessly safe.',
        'Eliminating breath-holding (kumbhaka) from introductory classes prevents ninety-five percent of unnecessary panic or blood-pressure spikes.',
        'Students feel immediate magic from just five quiet minutes of gentle Nadi Shodhana or Bhramari—keep it simple and steady.',
      ],
      commonPitfalls: [
        'Pushing rapid forceful Kapalabhati or Bhastrika immediately at the start of an evening relaxation class or without screening for pregnancy, hypertension, ulcers, or hernia.',
        'Giving overly long rigid breath counts ("inhale 8, hold 16, exhale 16") that leave half the room gasping silently in panic.',
        'Allowing students to slump forward with collapsed chests or jutting chins during seated breathwork.',
      ],
      reference:
        'Patanjali, Yoga Sutras 2.49–2.53; Hatha Yoga Pradipika 2.15–2.18 (gradual, non-violent mastery); Common Yoga Protocol Pranayama progression; safe respiratory physiology guidelines.',
    },
    {
      num: 8,
      title: 'Planning the Meditation Session (Postural Stability, Breath/Mantra/Witness Anchors, and Realistic Duration Scaling)',
      sanskritTerm: 'Dhyana-Yojana (Structured Stillness Design)',
      duration: '15 mins study',
      coreConcept:
        'Many earnest beginners confess quietly, "I love the stretches, but I fail at meditation—my mind will not stop thinking!" Thoughtful meditation planning dissolves that frustration immediately by placing stillness smoothly after physical release and calming breathwork, offering realistic bite-sized durations, reassuring comfort in posture, and choosing one clear, friendly anchor instead of demanding an impossible "completely blank mind."',
      keyPrinciples:
        'Plan accessible meditation sessions cleanly around four pillars: (1) Comfortable Stillness First—offer cross-legged blanket seat, kneeling bench, sturdy upright chair with feet flat, or even calm wall-backed support; spine tall, jaw soft, hands resting comfortably (palms down for grounding, palms up for openness, or gently folded in lap); (2) Honest, Realistic Duration Scaling—first-time beginners thrive on 2–4 minutes of steady guided stillness (not an intimidating 30-minute cliff); regular intermediate rooms flourish with 8–12 minutes; experienced cohorts enjoy 15–25 minutes built gradually across months; (3) Single, Clear Beginner Anchor—pick ONE simple anchor per session (do not swap five anchors mid-sit): Breath Sensation (coolness at nostrils or gentle belly rise), Soft Counting (exhales 1 to 5, gently restarting when distracted), Gentle Mantra/Sound (mental whisper of So-Ham or Om/Shanti), or Calm Witnessing (noticing sounds and thoughts passing like weather without chasing them); and (4) Compassionate Distraction Reframe—normalize wandering thoughts openly right at start ("noticing that you wandered and returning gently is one calm bicep curl of attention—never a failure").',
      classroomApplication: [
        'Sample 5-Minute End-of-Class Guided Meditation (after Pranayama): Min 0–1 — settle seat comfortably, soft downward gaze or closed eyes, feel seat-bones heavy and face soft. Min 1–2 — rest gently on the cool air moving softly at the tip of the nostrils (offer silent mental word "in" / "out" if helpful). Min 2–4 — quiet uninterrupted stillness (remind softly once halfway: "if thoughts drifted to dinner or email, smile gently and come right back to one breath"). Min 4–5 — widen awareness slowly back to room sounds, breathe softly, palms gently at heart center.',
        'Include trauma-informed openness every time: invite "closed eyes or a soft relaxed gaze resting on the floor two feet ahead"—never mandate forced eye closure.',
        'Keep vocal tone warm, unhurried, and quiet, fading smoothly away so silence truly carries the heart of the sit.',
        'For fidgety children or high-stress novices, keep guided stillness short (60–90 seconds initially) paired with soft bell-sound listening games ("raise a quiet finger when you can no longer hear the bell fade").',
      ],
      instructorTakeaways: [
        'Short, successful, gentle sits build joyful lifelong meditation habits far better than painful, forced marathons.',
        'One clean anchor plus compassionate distraction framing eliminates beginner shame immediately.',
        'Always honor posture comfort—a sharp numb knee steals far more attention than resting comfortably on a sturdy chair.',
        'Guide meditation calmly out of your own daily sitting habit; silence recognizes sincerity effortlessly.',
      ],
      commonPitfalls: [
        'Commanding restless beginners to "stop all thinking right now" for twenty silent minutes on day one.',
        'Speaking continuously throughout the entire meditation window so learners never experience direct quiet stillness.',
        'Forcing painful cross-legged Lotus postures instead of offering folded blankets, cushions, or upright chairs warmly.',
      ],
      reference:
        'Patanjali, Yoga Sutras 3.1–3.2 (Dharana and Dhyana) & 1.33–1.39; Common Yoga Protocol Dhyana closing module; trauma-sensitive mindfulness facilitation principles.',
    },
    {
      num: 9,
      title: '30-Minute Yoga Class Plan (Complete Structured Blueprint with Minute-by-Minute Breakdown for Busy Schedules)',
      sanskritTerm: 'Trishat-Minuta Patha (Express Balanced Class)',
      duration: '16 mins study',
      coreConcept:
        'Not everyone can spare ninety minutes daily—busy parents, hospital shifts, travelers, and midday corporate teams often have exactly thirty minutes. Designing a crisp 30-minute class tests an instructor\'s discipline beautifully: keeping it uncluttered, safe, briskly unhurried, and genuinely holistic so learners still experience grounding, full-body joint mobility, core steadiness, gentle cooling rest, and calm breath reset in half an hour flat.',
      keyPrinciples:
        'In a 30-minute window, resist the urge to cram 25 fast poses! Pick roughly 6–8 high-value integrated postures covering all six spinal motions (flexion, extension, both side bends, both twists) plus light leg grounding, breathing smoothly through a crisp 4-phase clock: Opening & Centering (2 min) -> Warm-Up & Spine Mobility (6 min) -> Core Balanced Sequence & Counter (14 min) -> Shavasana, Breath Reset & Closing (8 min).',
      classroomApplication: [
        'Min 0–2 | Opening & Centering: Seated comfortably (blanket/chair), soft gaze, 4 slow nasal breaths, simple intention ("steady posture, calm breath").',
        'Min 2–8 | Warm-Up & Joint Loosening: Seated gentle neck half-tilts, shoulder rolls, side reaches, seated soft twist (3 min); Tabletop wrists/fingers + 5 slow rounds of Cat-Cow + brief Child\'s Pose stretch (3 min).',
        'Min 8–22 | Core Balanced Arc: Rise smoothly to Tadasana (1 min) -> 3 slow Half or Gentle Modified Surya Namaskaras synced to breath (4 min) -> Warrior II (3–4 breaths each side) + gentle Side Angle with forearm on thigh (3 min) -> Wide-legged Forward Fold with soft knees/blocks (2 min) -> transition gently to supine Bridge Pose x2 dynamic lifts + 1 calm 4-breath hold (2 min) -> Apanasana knees-to-chest + easy supine spinal twist both sides (2 min).',
        'Min 22–26 | Shavasana (Conscious Relaxation): Dim lights if available, bolster/knees bent option, 1 min brief toe-to-jaw scan + 3 min true quiet silence.',
        'Min 26–30 | Awakening, Breath Reset & Close: Gentle wiggles, roll to side, comfortable seat (1 min) -> 5 calm rounds of 4:6 gentle exhale lengthening or effortless Anulom Vilom without retention (2 min) -> quiet moment of gratitude/optional Om Shanti & warm close right at :30 (1 min).',
      ],
      instructorTakeaways: [
        'A clean 30-minute routine repeated four mornings a week transforms health far more reliably than an ambitious 90-minute routine done once a month.',
        'Notice how every single spinal direction, joint family, Shavasana, and gentle breath reset fits comfortably—zero rushing required.',
        'Adaptable immediately into a desk-break or chair-friendly version simply by swapping floor lunges for seated/standing wall-supported variations.',
        'Protecting those final 4 minutes of Shavasana and 2 minutes of calm breath keeps this "express" session unmistakably yoga rather than a hurried gym circuit.',
      ],
      commonPitfalls: [
        'Deleting Shavasana and centering entirely to pack in twenty sweaty poses during a lunch break.',
        'Speaking twice as fast to "beat the 30-minute clock," sending stressed office workers back to meetings wired instead of calmer.',
        'Skipping bilateral symmetry or gentle counter-twists to save ninety seconds.',
      ],
      reference:
        'Common Yoga Protocol adaptable short-module timing; MDNIY workplace micro-session frameworks; YCB practical planning guidelines.',
    },
    {
      num: 10,
      title: '45-Minute Yoga Class Plan (Complete Balanced Blueprint Integrating Warm-Up, Core Asanas, Relaxation, and Pranayama)',
      sanskritTerm: 'Chatvarinshat-Pancha Patha (Standard Wellness Blueprint)',
      duration: '17 mins study',
      coreConcept:
        'Forty-five minutes—matching the classic Common Yoga Protocol duration popularized globally on the International Day of Yoga—is arguably the most versatile everyday teaching slot in the world. It allows a calm unhurried opening, thorough joint loosening, a genuinely satisfying standing-to-supine posture arc, proper counter-poses, refreshing Shavasana, meaningful pranayama, and brief mindful stillness without fatiguing newcomers or straining busy schedules.',
      keyPrinciples:
        'Proportional 45-minute architecture distributes energy seamlessly across six clean blocks: Opening & Centering (3 min) -> Joint Loosening / Sukshma Vyayama (7 min) -> Main Asana Sequence: Standing, Balance, Seated & Prone/Supine (20 min) -> Cool-Down & Counter-Poses (4 min) -> Shavasana / Relaxation (6 min) -> Pranayama, Brief Stillness & Closing (5 min). Always build one optional pose inside the 20-minute main block so pacing flexes effortlessly across beginner or mixed-ability groups.',
      classroomApplication: [
        'Min 0–3 | Opening: Tall comfortable seat, gentle breath awareness, optional short universal prayer/Om + brief intention ("steady ease across body and breath").',
        'Min 3–10 | Warm-Up (Sukshma Vyayama): Neck half-tilts & side turns, shoulder rotations, wrist/elbow mobility, standing trunk twists (Kati Chakrasana prep), knee bends, ankle circles (4 min) + 2–3 slow rounds of Modified Surya Namaskara or dynamic Cat-Cow -> Child\'s Pose flow (3 min).',
        'Min 10–30 | Main Asana Arc: Standing — Tadasana, Vrikshasana (Tree Pose with wall option, 3 breaths each), Trikonasana (Triangle with block option), Virabhadrasana I/II (Warrior, 4 breaths each) (9 min). Seated — Dandasana, Vakrasana / Ardha Matsyendrasana gentle twist, Baddha Konasana (Butterfly), gentle Paschimottanasana / knee-soft forward fold (6 min). Prone/Supine — Bhujangasana (Cobra x2 gentle lifts), Setu Bandhasana (Bridge x1 dynamic + 1 supported hold) (5 min).',
        'Min 30–34 | Cool-Down & Counter-Poses: Pause flat neutrally -> Pavanamuktasana / Apanasana (knees softly hugged to chest, gentle slow side rock) -> gentle supine spinal twist both sides -> calm wide-knee rest.',
        'Min 34–40 | Shavasana: Cozy setup with knee bolster/blanket option, 1.5 min gentle body scan, 4 min pure uninterrupted silence, 30 sec soft sensory return.',
        'Min 40–45 | Pranayama, Short Dhyana & Close: Roll calmly to seat -> gentle Nadi Shodhana without retention (2 min) + 3 soft Bhramari exhales (1 min) -> 1 min quiet nostril-breath stillness -> warm closing blessing/Shanti Mantra & bow right at :45 (1 min).',
      ],
      instructorTakeaways: [
        'Master this 45-minute template deeply—it works effortlessly for International Day of Yoga events, corporate halls, apartment clubs, and morning home classes.',
        'Notice the gentle energy wave: calm start -> steady rise -> grounded floor work -> deep quiet valley -> serene seated radiance.',
        'Every classic posture family (standing, balancing, twisting, forward bend, gentle backbend, relaxation, pranayama, meditation) appears safely with zero haste.',
        'Keep the transitions silky and unhurried—calm pauses between families make 45 minutes feel deeply spacious.',
      ],
      commonPitfalls: [
        'Extending Surya Namaskara rounds to 12 frantic minutes and accidentally running out of time for seated twists or pranayama.',
        'Forgetting proper transitions between standing balances and seated floor postures.',
        'Treating the Common Yoga Protocol timing rigidly when an older or fatigued group clearly needs longer rest pauses.',
      ],
      reference:
        'Ministry of AYUSH, Common Yoga Protocol (45-minute standardized format); YCB Level 1 Yoga Protocol Instructor practical exam framework.',
    },
    {
      num: 11,
      title: '60-Minute Yoga Class Plan (Complete Holistic Blueprint Covering Centering, Warm-Up, Full Asana Arc, Counter Poses, Shavasana, Pranayama, and Meditation)',
      sanskritTerm: 'Shashti-Minuta Purna-Patha (Complete Holistic Class)',
      duration: '18 mins study',
      coreConcept:
        'The 60-minute class is the gold standard of global studio, university, and community yoga instruction. With a full serene hour, nothing needs to be trimmed or rushed: learners enjoy deep grounding, thorough joint preparation, a rich dynamic-to-static asana arc including peak preparation and counter-poses, generous uninterrupted Shavasana, meaningful progressive pranayama, genuine quiet meditation, and a graceful mindful closing.',
      keyPrinciples:
        'Balanced 60-minute proportions protect wholeness effortlessly: Opening & Centering (5 min) -> Progressive Warm-Up & Surya Namaskara (10 min) -> Standing & Balancing Arc (12 min) -> Seated, Core & Prone/Supine Peak Arc (14 min) -> Cool-Down & Counter-Poses (5 min) -> Shavasana / Conscious Relaxation (7 min) -> Pranayama, Meditation & Closing (7 min).',
      classroomApplication: [
        'Min 0–5 | Opening & Centering: Welcome check-in, comfortable propped seat, jaw/brow softening, 5 natural breaths, brief theme (e.g., Sthira Sukham — steadiness and ease) + optional universal Om/Shanti opening.',
        'Min 5–15 | Progressive Warm-Up: Complete seated-to-standing Sukshma Vyayama (neck, shoulders, wrists, side bends, Cat-Cow spine waves, hips, knees, ankles) (5 min) + 3–4 slow breath-linked rounds of Surya Namaskara (with gentle kneeling/block option) ending in calm Tadasana stillness (5 min).',
        'Min 15–27 | Standing & Balancing Sequence: Warrior I -> Warrior II -> Extended Side Angle (forearm on thigh/block) -> Triangle Pose (Trikonasana) -> Wide-Legged Fold (Prasarita Padottanasana) (8 min, even both sides) + Tree Pose (Vrksasana) with wall/toe-kickstand options (4 min).',
        'Min 27–41 | Seated, Prone & Supine Peak Arc: Transition calmly down -> Dandasana -> Baddha Konasana (Butterfly) -> Janu Sirsasana (gentle single-leg fold, blanket/strap option) -> Ardha Matsyendrasana (gentle seated half-twist, both sides) (7 min) -> prone Makarasana pause -> Bhujangasana (Cobra x2) & gentle Salabhasana (Locust prep) -> Child\'s Pose neutral rest (3 min) -> supine Setu Bandhasana (Bridge x2 dynamic + 1 supported 5-breath hold) (4 min).',
        'Min 41–46 | Cool-Down & Counter-Poses: Flat neutral spine pause -> Apanasana (knees to chest, gentle circles) -> Supta Matsyendrasana (gentle reclined twist both sides) -> Happy Baby (optional mild hip release or knee hugs) -> lengthen softly into position.',
        'Min 46–53 | Shavasana (Conscious Relaxation): Warmth/prop check, dim light, 2 min slow body scan (toes -> crown), 4 min pure peaceful silence, 1 min unhurried sensory awakening, gentle roll to side & rise to tall comfortable seat.',
        'Min 53–60 | Pranayama, Meditation & Closing: Gentle Anulom Vilom / Nadi Shodhana (no retention, 6 calm rounds, 2.5 min) + 3 soft Bhramari hums (1 min) -> 2 min quiet nostril-breath meditation -> gratitude reflection, optional Shanti invocation, calm finish right at :60 (1.5 min).',
      ],
      instructorTakeaways: [
        'This single 60-minute blueprint can serve a whole year simply by swapping themes cleanly (hip mobility, shoulder relief, desk recovery, balance focus, evening calm).',
        'Protect those final 14 minutes (7 Shavasana + 7 Pranayama/Meditation/Close) with quiet resolve—that is where holistic yoga leaves its deepest lasting peace.',
        'Write down just three clock checkpoints (:15 warm-up complete, :41 supine cool-down started, :46 Shavasana entered) to stay relaxed and exact.',
        'Adapt every posture seamlessly upward or downward using simple props and Tier 1–2–3 verbal options.',
      ],
      commonPitfalls: [
        'Spending 48 minutes on standing/arm balances and cramming Shavasana, Pranayama, and Closing into an anxious 4-minute sprint.',
        'Leaving zero breath check-in pauses between intense standing clusters so beginners feel winded and dizzy.',
        'Skipping quiet post-Shavasana stillness before dismissing the room.',
      ],
      reference:
        'Classical Ashtanga-inspired holistic class arc; MDNIY & Kaivalyadhama 60-minute lesson standard; YCB Level 1 practical teaching benchmark.',
    },
    {
      num: 12,
      title: 'Weekly Yoga Practice Plan (Designing a Balanced 7-Day Cycle Combining Strength, Mobility, Restorative Recovery, and Mindful Rest)',
      sanskritTerm: 'Saptahika-Sadhana (Sustainable 7-Day Rhythm)',
      duration: '17 mins study',
      coreConcept:
        'Long-term health and steady progress never come from crushing one intense workout every single day until joints ache and motivation burns out. Designing a thoughtful weekly yoga practice cycle (Saptahika Sadhana) balances gentle strength, spinal and joint mobility, core steadiness, calming breathwork, deep restorative recovery, and one true Sabbath-like rest day—honoring both modern exercise-recovery physiology and classical yogic moderation (yukta-ahara-vihara).',
      keyPrinciples:
        'Five smart principles keep a 7-day cycle deeply sustainable for real working adults: (1) Vary Stimulus Across Days—avoid repeating heavy wrist/shoulder loads (Planks/Chaturangas) seven days straight; alternate active strength days with gentle mobility, hip/shoulder care, and restorative recovery; (2) Pair Complementary Cross-Training Wisely—remember WHO guidance: combine yoga seamlessly with brisk walking, swimming, cycling, or progressive strength work twice weekly for full cardiorespiratory and bone-density health; (3) Include One True Restorative + One Light Mindful Rest Day—tissues adapt and grow stronger during recovery, never during nonstop strain; (4) Realistic Daily Time—mix longer 45–60 min weekend sessions cleanly with crisp 20–30 min weekday anchors so consistency beats perfection; and (5) Consistent Daily Thread—even on the rest day, weave 5 tiny minutes of gentle breath awareness, seated stillness, or quiet gratitude to keep the inner lamp glowing steadily.',
      classroomApplication: [
        'Day 1 (Monday) — Grounding Mobility & Breath Awakening (30–40 min): Gentle Sukshma Vyayama, slow Surya Namaskara (3–4 rounds), easy standing stretches, 5 min Nadi Shodhana to open the workweek steady and clear.',
        'Day 2 (Tuesday) — Lower-Body Strength & Balance Stability (45 min): Warriors I/II, Chair Pose prep, Tree/balance work, Bridge glute-hamstring support, gentle hip release, 6 min Shavasana.',
        'Day 3 (Wednesday) — Midweek Desk Relief & Spine/Shoulder Care (30 min): Upper-back opening, Cat-Cow, gentle twists, Cobra/Locust back strength, wrist/neck relief, 5 min Bhramari humming calm.',
        'Day 4 (Thursday) — Restorative Recovery & Nervous-System Reset (30–45 min): Propped Child\'s Pose, Supported Bridge, Legs-Up-the-Wall (Viparita Karani gentle wall rest), reclined twist, 12–15 min Yoga Nidra / extended Shavasana.',
        'Day 5 (Friday) — Balanced Full-Body Flow & Core Steadiness (45 min): Integrated breath-linked flow combining standing stretches, gentle core stability (Boat/Forearm Plank options), twists, smooth cool-down, gentle meditation.',
        'Day 6 (Saturday) — Complete Holistic Practice & Self-Study (60 min): Full unhurried 60-min holistic sequence (warming arc, peak balance/posture, deep Shavasana, 8–10 min Pranayama & Dhyana) plus 10 min reading a verse from the Bhagavad Gita or Yoga Sutras.',
        'Day 7 (Sunday) — Mindful Rest & Daily Living (10–15 min gentle): Active off-mat rest—leisurely nature walk, easy optional morning stretches, 5–10 min quiet morning stillness or gratitude journaling; honoring Yama-Niyama inside family time.',
      ],
      instructorTakeaways: [
        'Students adore receiving a realistic, flexible weekly sheet they can actually live inside—five days of 25–45 min plus restorative rest beats an impossible daily marathon every time.',
        'Teaching students to take guilt-free restorative and rest days prevents burnout, repetitive-strain wrist/shoulder pain, and perfectionism.',
        'Always encourage learners to swap days freely when travel, fatigue, poor sleep, or illness arrives—listen to today\'s body first.',
        'Consistency built gently over 52 calm weeks transforms posture, breathing, emotional patience, and energy remarkably.',
      ],
      commonPitfalls: [
        'Prescribing intense, sweaty, high-wrist-load 60-minute power flows seven days in a row with zero restorative or mobility recovery.',
        'Making missed practice days feel like moral failure ("you broke your streak!"), causing beginners to quit entirely after one busy Tuesday.',
        'Forgetting to integrate light cardiovascular walking and adequate hydration/sleep alongside daily mat sessions.',
      ],
      reference:
        'Bhagavad Gita 6.16–6.17 (balanced daily living / moderation); WHO Physical Activity Guidelines; classical Abhyasa steadiness (Yoga Sutras 1.14); modern periodization & recovery principles.',
    },
  ]),
};
