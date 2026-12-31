import type { SyllabusChapter } from '../syllabusData';
import { makeUnit8Topics } from './helpers';

export const UNIT_8_CHAPTER_1: SyllabusChapter = {
  id: 'unit-8-goal-based-yoga-chapter-1-health-and-wellness',
  slug: 'chapter-1-yoga-for-health-and-wellness',
  chapterCode: 'Chapter 1',
  title: 'Yoga for Health and Wellness',
  topics: makeUnit8Topics(1, [
    {
      num: 1,
      title: 'What is Yoga for a Healthy Life?',
      sanskritTerm: 'Svasthya Yoga (Yoga for Positive Health)',
      duration: '15 min study',
      coreUnderstanding:
        'Yoga for a healthy life approaches well-being not merely as the absence of hospital diagnosis, but as a living state of physical vigor, steady energy, clear cognition, balanced emotions, harmonious relationships, and inner peace. Rooted in the Sanskrit ideal Svastha ("established within one’s own natural equilibrium"), it empowers everyday people to cultivate resilient health actively rather than waiting passively for disease to appear.',
      mechanism:
        'Physiologically, consistent yoga engages low-impact full-body movement, diaphragmatic ventilation, lymphatic circulation, joint nourishment, and autonomic recalibration—lowering resting cortisol and systemic low-grade inflammation while improving insulin sensitivity, heart-rate variability (HRV), and vascular tone. Psychologically, rhythmic breath-linked awareness strengthens interoception (accurate reading of bodily signals) and self-efficacy, shifting habits away from impulsive stress reactions toward steady self-care.',
      practicalApplication: [
        'Asanas: Establish a balanced 20-minute daily flow including Tadasana (Mountain), Katichakrasana (Standing Twist), Bhujangasana (Cobra), Setu Bandhasana (Bridge), and gentle Pawanmuktasana joint warm-ups.',
        'Pranayama: Practice 5 minutes of unhurried diaphragmatic breathing followed by 6–8 rounds of Nadi Shodhana (Alternate Nostril Breathing) without breath retention.',
        'Mudras: Sit quietly holding Chin Mudra (thumb and index lightly touching) to encourage upright poised breathing and gentle calm focus.',
        'Relaxation: Close every session with 5 minutes of Shavasana, scanning softly from toes to crown so the nervous system absorbs physical effort.',
      ],
      dailyIntegration: [
        'Treat health as daily maintenance—much like brushing teeth—through short consistent sessions rather than sporadic exhausting bursts.',
        'Pair morning mat practice with warm water hydration, natural sunlight exposure, and 10 minutes of brisk walking outdoors.',
        'Notice subtle early cues (tight shoulders, skipped meals, shallow breathing, irritability) and reset promptly with 3 slow breaths.',
      ],
      safetyAndNotes: [
        'Yoga supports general wellness powerfully but never replaces prescribed medical diagnosis, medication, or emergency care.',
        'Start gently within comfortable range (roughly 70 percent effort); sharp pain, numbness, or breathlessness indicates a need to modify.',
        'Consult a qualified physician or physiotherapist before starting if recovering from recent surgery, acute injury, or uncontrolled chronic illness.',
      ],
      reference:
        'Sushruta Samhita (Sutra Sthana 15.41, Definition of Svastha); WHO Definition of Health & Integrated Yoga Wellness Principles.',
    },
    {
      num: 2,
      title: 'What is Holistic Health (Physical, Mental, Emotional, Social, and Spiritual Well-being)?',
      sanskritTerm: 'Samagra Svasthya & Pancha Kosha Model',
      duration: '16 min study',
      coreUnderstanding:
        'Holistic Health recognizes that a human being is an interconnected ecosystem across five dimensions: physical vitality, mental clarity, emotional steadiness, social harmony, and spiritual meaning. In classical yoga philosophy, these correspond naturally to the Pancha Kosha (five sheaths): Annamaya (physical body), Pranamaya (vital breath/energy), Manomaya (sensory-emotional mind), Vijnanamaya (discerning intellect), and Anandamaya (inner bliss and purposeful fulfillment).',
      mechanism:
        'Modern psychoneuroimmunology confirms that thoughts, emotions, social isolation, and meaning directly modulate immune markers, gut microbiome integrity, endocrine hormones, and cardiovascular risk. Chronic loneliness or unexpressed grief disrupts sleep and inflammatory signaling just as surely as poor diet. Conversely, integrated yogic practices address multiple sheaths simultaneously—calming bodily tension, regulating breath chemistry, settling anxious thought loops, fostering compassionate community, and anchoring life in values beyond ego.',
      practicalApplication: [
        'Asanas (Annamaya Kosha): Practice 25 minutes of balanced postures covering strength, flexibility, balance, and spinal decompression in all six directions.',
        'Pranayama (Pranamaya Kosha): Practice 5–8 minutes of Sama Vritti (equal inhale-exhale nasal breathing) or slow Bhramari humming to harmonize energy flow.',
        'Mudras & Awareness (Manomaya & Vijnanamaya): Use Anjali Mudra at heart center for gratitude reflection, followed by 5 minutes of silent breath watching to sharpen discernment.',
        'Relaxation (Anandamaya Kosha): End with 7–10 minutes of gentle Yoga Nidra or quiet resting awareness cultivating deep effortless contentment.',
      ],
      dailyIntegration: [
        'Audit all five health dimensions weekly: physical sleep/food/movement, mental learning/screen hygiene, emotional expression, warm social check-ins, and quiet purposeful reflection.',
        'Practice truthful, kind speech (Satya & Ahimsa) with family and colleagues to strengthen social well-being directly.',
        'Protect 10 quiet device-free minutes each evening to reconnect with deeper values, gratitude, or nature.',
      ],
      safetyAndNotes: [
        'Avoid neglecting one dimension while over-investing in another (for example, extreme physical workouts paired with chronic sleep deprivation or social isolation).',
        'Serious clinical depression, trauma, or acute medical conditions require professional healthcare alongside supportive holistic practice.',
        'Honor steady gentle progress across dimensions rather than chasing instant perfection.',
      ],
      reference:
        'Taittiriya Upanishad (Pancha Kosha Framework); Sushruta Samhita (Prasannatmendriya-Manah); Contemporary Biopsychosocial Health Model.',
    },
    {
      num: 3,
      title: 'Yoga for Physical Health',
      sanskritTerm: 'Sharirika Svasthya (Bodily Vitality & Organ Balance)',
      duration: '15 min study',
      coreUnderstanding:
        'Yoga for Physical Health cultivates functional strength, balanced joint mobility, resilient spinal posture, efficient respiration, strong digestion, and steady cardiovascular circulation without exposing joints to excessive pounding impact. Unlike isolated cosmetic training that targets single mirror muscles, yoga trains integrated kinetic chains—connecting feet, pelvis, core, ribcage, shoulders, and skull smoothly.',
      mechanism:
        'Isometric holds recruit slow-twitch postural muscle fibers and stimulate healthy bone remodeling via gentle compressive loading. Twists and forward folds massage abdominal viscera rhythmically and assist venous return along major vessels. Synchronized nasal breathing improves oxygen-carbon dioxide gas exchange, lowers systemic vascular resistance, and strengthens the diaphragm—supporting both organ perfusion and immune lymphatic flow.',
      practicalApplication: [
        'Asanas: Combine Surya Namaskar (3–6 gentle rounds), Virabhadrasana II (Warrior II), Trikonasana (Triangle), Ardha Matsyendrasana (Half Twist), Bhujangasana (Cobra), and Vajrasana after meals.',
        'Pranayama: Practice 5 minutes of full Yogic Breathing (abdominal, thoracic, and clavicular wave) and mild morning Kapalabhati only when medically cleared.',
        'Mudras: Explore Prana Mudra (ring and little fingers meeting thumb tip) for vitality and upright alertness during seated breathwork.',
        'Relaxation: Include 5 minutes of constructive rest (knees bent, feet wide) or full Shavasana to flush muscle fatigue and restore joint calm.',
      ],
      dailyIntegration: [
        'Stand up and stretch overhead for 60 seconds every hour of desk or driving work to protect spinal disc hydration.',
        'Favor freshly cooked warm meals, adequate clean water, and steady outdoor daylight alongside your mat routine.',
        'Sit in Vajrasana for 5–10 minutes after lunch or dinner to encourage effortless gastric motility.',
      ],
      safetyAndNotes: [
        'Skip forceful Kapalabhati, deep inversions, or extreme backbends with uncontrolled hypertension, hernia, glaucoma, pregnancy, or acute disc injury.',
        'Respect natural anatomical proportions—use blocks, straps, or chairs freely rather than rounding the lower back forcefully.',
        'Seek medical clearance if experiencing unexplained chest discomfort, dizziness, sudden joint swelling, or persistent fever.',
      ],
      reference:
        'Hatha Yoga Pradipika (Chapter 1 — Asana for Steadiness, Health & Lightness); ACSM Functional Flexibility & Mobility Guidance.',
    },
    {
      num: 4,
      title: 'Yoga for Mental Health',
      sanskritTerm: 'Manasika Svasthya (Psychological Resilience & Clarity)',
      duration: '15 min study',
      coreUnderstanding:
        'Yoga for Mental Health supports clear thinking, emotional resilience, balanced mood, restorative sleep, and freedom from chronic mental exhaustion. Patanjali famously frames the entire aim of yoga in mental terms—Yogah Chitta Vritti Nirodhah ("yoga is the calming of the turbulent fluctuations of the mind")—offering tangible, trainable daily tools to steadiness rather than abstract wishful thinking.',
      mechanism:
        'Slow yoga postures combined with extended-exhalation breathing stimulate vagal afferents projecting from lungs and diaphragm up to the brainstem and limbic system. Clinical neuroimaging studies demonstrate modest but meaningful reductions in amygdala hyperactivity, rises in calming neurotransmitter GABA, improved prefrontal executive regulation, and healthier baseline cortisol rhythms—together softening rumination, irritability, and mental fog.',
      practicalApplication: [
        'Asanas: Prioritize grounding, heart-opening shapes such as Balasana (Child’s Pose), Marjariasana-Bitilasana (Cat-Cow), Tadasana, Vrksasana (Tree Pose), Setu Bandhasana (Bridge), and Viparita Karani (Legs-Up-the-Wall).',
        'Pranayama: Practice 6–10 rounds of Bhramari (Humming Bee) followed by gentle 4-second inhale / 6-second exhale breathing without strain.',
        'Mudras: Rest hands in Dhyana Mudra (cradling one palm atop the other, thumb tips lightly meeting) during silent sitting to reinforce settled composure.',
        'Relaxation: Close with 8–10 minutes of guided body-scan Shavasana or non-sleep deep rest (Yoga Nidra) releasing jaw, brow, and belly tension.',
      ],
      dailyIntegration: [
        'Start the morning with 5 quiet minutes of breath before opening phone notifications or news feeds.',
        'Practice brief cognitive reframing (Pratipaksha Bhavana): when a harsh self-critical thought arises, pause, breathe, and substitute a balanced factual perspective.',
        'Cultivate wholesome company (Satsang), creative hobbies, time outdoors, and regular sleep windows to protect mood stability.',
      ],
      safetyAndNotes: [
        'Yoga is a powerful supportive complement—never a substitute for psychiatric care, psychotherapy, or prescribed medication in clinical depression, bipolar disorder, psychosis, or acute crisis.',
        'For trauma-sensitive practitioners, keep eyes softly open or gaze downward during relaxation, and allow choice to move or pause at any moment.',
        'Avoid aggressive hyperventilating breath practices when feeling agitated, panicked, or sleep-deprived.',
      ],
      reference:
        'Patanjali Yoga Sutras (1.2, 1.33, 2.33 — Pratipaksha Bhavana); Contemporary Yoga & GABA / Vagal Tone Clinical Studies.',
    },
    {
      num: 5,
      title: 'Harmony and Balance Between Body and Mind',
      sanskritTerm: 'Deha-Manas Samanvaya (Psychosomatic Integration)',
      duration: '14 min study',
      coreUnderstanding:
        'Modern life often splits people into two disconnected halves—treating the body as a neglected mechanical taxi for a hyperactive, overworked head. Harmony and balance between body and mind re-establishes continuous two-way conversation: the posture softens mental strain, calm breathing quiets racing thoughts, and clear peaceful intention guides relaxed, intelligent physical movement.',
      mechanism:
        'The body and mind communicate constantly through the autonomic nervous system, enteric nervous system (gut-brain axis), endocrine hormones, and proprioceptive fascia. Tight jaw, slumped thoracic posture, and rapid chest breathing send persistent threat cues upward to the brain; conversely, upright balanced posture, smooth diaphragmatic rhythm, and attentive movement transmit safety cues downward—synchronizing heart rhythms, brainwaves, and smooth muscle tone (psychophysiological coherence).',
      practicalApplication: [
        'Asanas: Practice slow breath-synchronized transitions (e.g., lifting arms on inhale, folding gently on exhale) plus single-leg balance shapes like Tree Pose (Vrksasana) that immediately reveal mental distraction.',
        'Pranayama: Practice 5 minutes of Sama Vritti (box-free smooth equal breathing, e.g., 4 counts in and 4 counts out) feeling ribs expand sideways evenly.',
        'Mudras: Pair Hakini Mudra (all five fingertips meeting lightly) briefly to foster calm bilateral coordination before transitioning to open-palm stillness.',
        'Relaxation: Spend 5 minutes noticing subtle heartbeat, breathing coolness at the nostrils, and limb weight melting seamlessly into the floor.',
      ],
      dailyIntegration: [
        'Run a 30-second "body-breath-mind check-in" before important meetings or meals: unclench jaw, drop shoulders, widen belly breath, soften mental rush.',
        'Eat slowly without screens so digestive cues and conscious satisfaction align cleanly.',
        'Listen respectfully when bodily fatigue signals rest instead of overriding exhaustion endlessly with caffeine.',
      ],
      safetyAndNotes: [
        'Avoid forcing mind-body alignment through rigid judgment; wobbling in balance poses is natural feedback, not failure.',
        'Notice persistent somatic symptoms (unexplained chest pain, chronic headaches, digestive bleeding) and evaluate them medically rather than assuming they are purely emotional.',
        'Move smoothly with eyes fixed on a steady non-moving point (Drishti) to protect equilibrium during standing balances.',
      ],
      reference:
        'Hatha Yoga Pradipika (2.2 — As the Breath Moves, So Moves the Mind); Psychoneuroimmunology & Gut-Brain Axis Principles.',
    },
    {
      num: 6,
      title: 'Role of Yoga in Daily Healthcare',
      sanskritTerm: 'Dainika Svasthya Raksha (Everyday Self-Care Protocol)',
      duration: '14 min study',
      coreUnderstanding:
        'Daily healthcare is built far more by the small routines repeated 365 mornings a year than by rare intensive retreats. Yoga provides an affordable, portable, zero-equipment toolkit for everyday self-care—keeping joints lubricated, lungs ventilated, digestion smooth, posture upright, and mind emotionally steadied right inside normal family and work schedules.',
      mechanism:
        'Regular moderate daily movement keeps synovial fluid circulating across cartilage surfaces (which lack direct blood supply), clears stagnant interstitial fluids through lymphatic muscular pumping, regulates circadian cortisol peaks, and maintains baseline insulin uptake in skeletal muscle. Brief daily breath pauses prevent cumulative allostatic load—the slow wear-and-tear caused by unrecovered micro-stressors.',
      practicalApplication: [
        'Asanas: Use a reliable 15-minute morning baseline—neck and shoulder circles, Cat-Cow, Downward Dog (or wall stretch), gentle Warrior I, seated Twist, and brief Cobra.',
        'Pranayama: Practice 3–5 minutes of gentle Nadi Shodhana after morning wash or mid-afternoon slump to restore crisp balanced alertness.',
        'Mudras: Hold Apana Mudra (middle and ring fingers touching thumb tip) briefly during quiet sitting to support calm grounding and downward flow.',
        'Relaxation: Take a 5-minute midday or post-work restorative Legs-Up-the-Wall (Viparita Karani) reset to refresh tired legs and nervous energy.',
      ],
      dailyIntegration: [
        'Anchor yoga to an existing habit (habit-stacking)—for example, unrolling the mat right after drinking morning warm water.',
        'Keep a "minimum viable 10-minute routine" ready for busy travel or hectic workdays so continuity never breaks.',
        'Track subtle wellness markers like sleep quality, morning stiffness, bowel regularity, and patience level rather than flashy pose photos.',
      ],
      safetyAndNotes: [
        'Practice on an empty or light stomach (typically 2–3 hours after heavy meals, 30–45 minutes after light fruit/tea).',
        'Adjust intensity thoughtfully during acute illness, high fever, severe fatigue, or the first couple days of menstruation.',
        'Always treat Legs-Up-the-Wall gently or skip inverted elevation with uncontrolled hypertension, glaucoma, or active reflux.',
      ],
      reference:
        'Ministry of AYUSH Common Yoga Protocol (CYP); Preventive Daily Routine & Habit-Formation Health Science.',
    },
    {
      num: 7,
      title: 'Importance of Yoga in Preventive Healthcare',
      sanskritTerm: 'Anagata-Badha-Nivarana (Preventing Future Suffering)',
      duration: '15 min study',
      coreUnderstanding:
        'Patanjali offers one of history’s clearest statements of preventive medicine in Yoga Sutra 2.16: Heyam Dukham Anagatam ("the suffering that has not yet come is to be avoided"). Modern public health echoes this wisdom as non-communicable lifestyle disorders—hypertension, type 2 diabetes, obesity, metabolic syndrome, chronic back pain, and anxiety—rise globally. Yoga addresses modifiable root causes years before tissue damage sets in.',
      mechanism:
        'Consistent yoga mitigates core preventive risk factors simultaneously: reducing visceral abdominal fat sensitivity via stress-cortisol lowering, improving endothelial nitric-oxide blood-vessel flexibility, preserving spinal disc nutrition and paraspinal endurance, improving autonomic baroreceptor sensitivity, and fostering mindfulness around tobacco, alcohol, overeating, and sedentary screen habits.',
      practicalApplication: [
        'Asanas: Blend cardio-warming Surya Namaskar rounds, major-muscle standing holds (Chair, Warriors, Lunges), thoracic openers (Cobra, Bridge), and abdominal-stimulating seated twists.',
        'Pranayama: Practice regular slow diaphragmatic and alternate-nostril breathing (4–6 breaths/min when comfortable) to build cardiovascular autonomic reserve.',
        'Mudras: Explore Surya Mudra (ring finger folded toward thumb base gently) only as mild warming lifestyle mindfulness for sluggishness—never aggressively—or standard Chin Mudra.',
        'Relaxation: Protect weekly deep recovery through 10–15 minutes of Yoga Nidra or Shavasana, preventing silent burnout from piling up.',
      ],
      dailyIntegration: [
        'Combine yoga with 7,000–10,000 daily natural walking steps, high-fiber whole foods, social connection, and routine annual health checkups.',
        'Limit prolonged sitting beyond 45–60 minutes using quick standing stretches and calf raises.',
        'Cultivate moderate sustainable habits (Yukta—balanced food, sleep, activity, recreation) as recommended in the Bhagavad Gita.',
      ],
      safetyAndNotes: [
        'Preventive yoga lowers statistical risk; it never guarantees immunity against genetic conditions, infections, or emergencies—keep regular medical screenings current.',
        'Individuals with diagnosed borderline hypertension, prediabetes, or osteoporosis should learn tailored modifications from qualified yoga therapists or clinicians.',
        'Avoid extreme heat, breath holding, or forceful spinal flexion during unmonitored preventive workouts.',
      ],
      reference:
        'Patanjali Yoga Sutras (2.16); Bhagavad Gita (6.16–6.17 — Yukta Moderation); WHO Global Action Plan on Noncommunicable Diseases.',
    },
    {
      num: 8,
      title: 'Healthy Lifestyle (Dinacharya, Mitahara, Discipline) and Yoga',
      sanskritTerm: 'Dinacharya, Mitahara & Niyama Integration',
      duration: '16 min study',
      coreUnderstanding:
        'One hour of yoga cannot easily erase twenty-three hours of chaotic sleep, ultra-processed food, chronic rushing, and digital overstimulation. Classical yoga places lifestyle pillars right alongside posture: Dinacharya (harmonious daily rhythm aligned with sunrise and sunset), Mitahara (mindful, moderate, nourishing sattvic eating), and Tapas/Niyama (gentle steady self-discipline). Together they turn the entire day into supportive medicine.',
      mechanism:
        'Circadian biology governs hormone surges, digestive enzyme output, blood pressure troughs, immune repair, and melatonin release. Waking, eating, moving, and winding down on consistent cues aligns peripheral organ clocks with the brain’s master clock (suprachiasmatic nucleus). Mitahara—traditionally filling half the stomach with wholesome food, one quarter with water, and leaving one quarter airy—prevents post-meal glycemic spikes, acid reflux, and sluggish inflammatory fatigue.',
      practicalApplication: [
        'Asanas: Match practice to circadian energy—invigorating Surya Namaskar and upright standing poses in the morning; gentle twists, hip stretches, and forward folds in the late afternoon or evening.',
        'Pranayama: Refresh morning energy with clear gentle nasal breaths; cool late-day intensity with slow left-nostril or humming Bhramari breathing.',
        'Mudras: Practice brief seated gratitude using Anjali Mudra before meals and upright Jnana/Chin Mudra during morning contemplation.',
        'Relaxation: Close the day with 5–10 minutes of quiet dim-light resting posture or short guided Yoga Nidra well before sleep.',
      ],
      dailyIntegration: [
        'Follow a realistic Dinacharya arc: wake gently around dawn, rinse face/tongue, drink warm water, move and breathe, eat meals at steady times, step outside briefly for daylight, dim screens an hour before bed, and sleep consistently.',
        'Practice Mitahara practically: chew thoroughly, stop eating around 75–80 percent full, favor fresh seasonal whole foods, and avoid heavy late-night dinners.',
        'Approach discipline warmly (Abhyasa with kindness)—small reliable anchors repeated joyfully outlast harsh short-lived perfectionism.',
      ],
      safetyAndNotes: [
        'Adapt traditional dawn wake-up ideals sensibly to night-shift work, parenting infants, illness, or medical sleep needs—adequate total sleep hours always come first.',
        'Avoid overly restrictive fad diets or guilt-driven food rules; Mitahara emphasizes nourishment, moderation, and joyful digestion.',
        'Consult a registered dietitian or physician before making major dietary changes when managing diabetes, kidney disease, eating disorders, or pregnancy.',
      ],
      reference:
        'Hatha Yoga Pradipika (1.58 — Mitahara); Ashtanga Hridaya (Dinacharya); Bhagavad Gita (6.17); Circadian Rhythm Health Science.',
    },
  ]),
};
