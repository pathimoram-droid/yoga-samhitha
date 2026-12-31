import type { SyllabusChapter } from '../syllabusData';
import { makeUnit8Topics } from './helpers';

export const UNIT_8_CHAPTER_2: SyllabusChapter = {
  id: 'unit-8-goal-based-yoga-chapter-2-stress-management',
  slug: 'chapter-2-yoga-for-stress-management',
  chapterCode: 'Chapter 2',
  title: 'Yoga for Stress Management',
  topics: makeUnit8Topics(2, [
    {
      num: 1,
      title: 'What is Stress (Eustress vs. Distress)?',
      sanskritTerm: 'Tanaav / Manasika Bhara (Constructive vs. Harmful Load)',
      duration: '15 min study',
      coreUnderstanding:
        'Stress is the body-mind’s built-in adaptive response to any perceived demand, change, or challenge. Crucially, not all stress is harmful: Eustress is short, motivating, manageable challenge—like preparing for a meaningful exam, athletic race, or exciting project—that sharpens alertness and builds growth. Distress occurs when demands exceed recovery capacity for too long, turning protective urgency into chronic exhaustion, tension, and health breakdown.',
      mechanism:
        'During short Eustress, measured catecholamine rises (epinephrine, dopamine) sharpen reaction speed and working memory before dropping smoothly back to baseline once the task concludes. During prolonged Distress, the hypothalamic-pituitary-adrenal (HPA) axis stays stuck "on," keeping cortisol elevated, suppressing repair hormones, fragmenting sleep, and exhausting prefrontal clarity. Yogic awareness helps distinguish motivating effort from corrosive chronic overload.',
      practicalApplication: [
        'Asanas: Balance brisk energizing poses (Warrior I, Chair) for sluggish fatigue with grounding release poses (Forward Fold, Child’s Pose, Supine Twist) when feeling overstretched.',
        'Pranayama: Practice 5 minutes of balanced rhythmic breathing (4-count inhale, 4-count exhale) to bring peak arousal cleanly back into optimal focus.',
        'Mudras: Use Chin Mudra during steady morning preparation to channel motivating Eustress without frantic tension.',
        'Relaxation: Always include a purposeful 5-minute transition rest (Shavasana or quiet seated stillness) after demanding work or intense exercise so the stress cycle completes cleanly.',
      ],
      dailyIntegration: [
        'Name your stress honestly: ask "Is this short exciting growth, or chronic draining overload?" and adjust rest or boundaries accordingly.',
        'Build intentional micro-recovery blocks after high-focus sprints instead of stacking nonstop back-to-back demands.',
        'Remember the yogic ideal of Samatva (evenness of mind) — meeting challenges attentively while remaining unshaken inside.',
      ],
      safetyAndNotes: [
        'Do not suppress or ignore prolonged Distress symptoms such as persistent chest tightness, severe insomnia, panic attacks, or burnout—seek medical and psychological support promptly.',
        'Avoid adding brutal high-heat or hyper-competitive workouts onto an already severely exhausted nervous system.',
        'Restorative pacing teaches high achievers that recovery amplifies performance rather than weakening it.',
      ],
      reference:
        'Hans Selye (Stress, Eustress & Distress Model); Bhagavad Gita (2.48 — Samatvam Yoga Uchyate); Modern HPA-Axis Physiology.',
    },
    {
      num: 2,
      title: 'How Stress Affects the Physical Body',
      sanskritTerm: 'Sharirika Tanaav Prabhava (Somatic Stress Load)',
      duration: '15 min study',
      coreUnderstanding:
        'Stress is never "just in your head"—it writes its signature directly into muscles, blood vessels, gut lining, immune cells, skin, and lungs. Short-term physical readiness saves lives during danger, but chronic unrecovered stress quietly builds up as clenched jaws, knotted shoulders, tension headaches, tight hips, high blood pressure, reflux, irritable digestion, frequent colds, and unexplained fatigue.',
      mechanism:
        'Persistent cortisol and adrenaline trigger sustained peripheral vasoconstriction (raising blood pressure), shunt blood away from digestion and reproductive organs toward skeletal muscles, elevate circulating blood glucose for "fight-or-flight" fuel, increase baseline trapezius and jaw muscle tone, and alter mucosal gut barrier permeability. Over months, this wear-and-tear (allostatic load) accelerates cardiovascular strain, musculoskeletal pain, and poor tissue healing.',
      practicalApplication: [
        'Asanas: Target classic stress-holding zones directly with slow shoulder rolls, neck stretches, Gomukhasana arms, Cat-Cow spinal waves, Sphinx/gentle Cobra, Supta Baddha Konasana (Reclined Butterfly), and gentle supine knee-to-chest releases.',
        'Pranayama: Practice 5–8 rounds of slow diaphragmatic belly breathing to release chronic chest-only accessory-muscle gripping in the neck and shoulders.',
        'Mudras: Rest palms softly on lower ribs and belly (natural tactile awareness) or hold Apana Vayu Mudra calmly without straining hands.',
        'Relaxation: Perform progressive muscle relaxation inside Shavasana—gently tensing each area for 3 seconds then letting go completely to teach tight muscles what true release feels like.',
      ],
      dailyIntegration: [
        'Check three common silent tension hotspots several times a day: unclench teeth/tongue from roof of mouth, soften furrowed brows, and drop shoulders away from ears.',
        'Walk gently for 10 minutes after stressful conversations or meals to clear circulating adrenaline naturally.',
        'Apply warm showers, light oil self-massage (Abhyanga), and steady hydration to soften tight myofascial layers before sleep.',
      ],
      safetyAndNotes: [
        'Never self-diagnose physical warning signs (crushing chest pain, radiating arm pain, shortness of breath, sudden fainting, GI bleeding) as "just stress"—always obtain prompt medical evaluation.',
        'Move out of neck and lower-back stretches gently without pulling abruptly with hands.',
        'Avoid aggressive abdominal twisting during acute acid reflux flares or abdominal pain.',
      ],
      reference:
        'McEwen Allostatic Load Framework; Somatic Stress Physiology & Yogic Progressive Relaxation Studies.',
    },
    {
      num: 3,
      title: 'How Stress Affects the Mind and Emotions',
      sanskritTerm: 'Manasika Vikshobha (Cognitive & Emotional Strain)',
      duration: '14 min study',
      coreUnderstanding:
        'Under sustained stress, the mind loses its spacious flexibility and narrows into tunnel vision. Attention jumps restlessly between worst-case worries, memory recall weakens, small inconveniences feel like disasters, impatience replaces kindness, and creative joy flattens into numbness or irritability. Understanding this pattern removes shame—reactive moods often reflect a tired nervous system rather than a flawed character.',
      mechanism:
        'Chronic stress hormones transiently shrink dendritic branching inside the prefrontal cortex (planning, impulse control, empathy) and hippocampus (contextual memory), while strengthening reactivity inside the amygdala (threat detection). Neurochemically, depleted serotonin/dopamine balance and elevated sympathetic drive lower frustration tolerance, driving emotional volatility, rumination loops, and difficulty deciding cleanly.',
      practicalApplication: [
        'Asanas: Practice grounding, slow, steady sequences—Standing Forward Fold (knees softly bent), Malasana (supported squat if comfortable), Child’s Pose (Balasana), and seated Paschimottanasana—to pull spiraling thoughts down into steady bodily sensation.',
        'Pranayama: Practice 6–10 slow rounds of extended exhalation (e.g., inhale 4, exhale 6) or Bhramari humming to soothe emotional heat and quiet mental chatter.',
        'Mudras: Use Adi Mudra (gentle thumbs tucked inside soft fists) briefly during grounding breathwork to nurture a quiet sense of emotional steadiness.',
        'Relaxation: Spend 5–8 minutes in quiet witness-awareness Shavasana, letting passing thoughts drift like clouds without arguing with or chasing them.',
      ],
      dailyIntegration: [
        'Create a "pause before reacting" habit: take three slow nasal breaths before answering sharp emails, texts, or heated household remarks.',
        'Limit continuous doom-scrolling and reactive news intake—protect emotional bandwidth deliberately.',
        'Journal three honest lines at night ("What weighed on me? What went well? What can wait until tomorrow?") to clear looping rumination.',
      ],
      safetyAndNotes: [
        'Persistent hopelessness, severe mood swings, inability to function at work/home, or thoughts of self-harm require immediate professional counseling or medical support.',
        'Avoid harsh self-judgment during emotional fatigue; treat yourself with the same steady Ahimsa (kindness) you would offer a close friend.',
        'Keep breath counts gentle and unforced—never strain to hit long exhale numbers if chest tightness grows.',
      ],
      reference:
        'Patanjali Yoga Sutras (1.30–1.31 — Obstacles & Emotional Agitation); Prefrontal-Amygdala Stress Neurobiology.',
    },
    {
      num: 4,
      title: 'The Stress Response and the Autonomic Nervous System (Sympathetic vs. Parasympathetic)',
      sanskritTerm: 'Prana-Apana & Sympathetic–Parasympathetic Balance',
      duration: '16 min study',
      coreUnderstanding:
        'The autonomic nervous system (ANS) runs vital functions automatically through two complementary branches: the Sympathetic Nervous System (SNS, "gas pedal" mobilizing energy for action, focus, and defense) and the Parasympathetic Nervous System (PNS, "brake pedal" governing rest, digestion, tissue repair, immunity, and calm social connection). Remarkably, ancient yogis described this exact energetic polarity through Pingala (solar, activating) and Ida (lunar, calming) channels.',
      mechanism:
        'When facing perceived danger, the SNS fires within milliseconds—dilating pupils and airways, accelerating heart rate, releasing glucose, and halting digestion. Once safe, the vagus nerve (primary PNS conduit) signals the heart to slow via acetylcholine, restarts healthy gut motility, and lowers systemic inflammation. Most modern chronic stress arises not from lacking gas pedal strength, but from losing smooth brake-pedal flexibility (low vagal tone / low heart-rate variability).',
      practicalApplication: [
        'Asanas: Combine brief active SNS-warming shapes (gentle Sun Salutation or Warrior holds) followed systematically by longer PNS-restoring postures (Viparita Karani, Balasana, supported Supta Baddha Konasana) to train flexible autonomic shifting.',
        'Pranayama: Notice the breath directly controls both branches—inhalation subtly accelerates heart rate (SNS), while prolonged smooth exhalation stimulates the vagus nerve to slow heart rate (PNS). Practice 4-in / 6–8-out calmly for 5 minutes.',
        'Mudras: Pair right/left awareness softly with Chin Mudra during balanced alternate-nostril breathing (Nadi Shodhana) symbolizing harmonious Ida–Pingala balance.',
        'Relaxation: Spend 8 minutes in quiet effortless Shavasana letting the "brake pedal" engage fully without trying to control anything.',
      ],
      dailyIntegration: [
        'Balance active daytime productivity with deliberate unhurried downtime (relaxed meals, quiet walks, evening dim light).',
        'Notice caffeine timing—late-day stimulants keep the sympathetic gas pedal pressed well into evening repair hours.',
        'Use brief sighing resets (a full smooth nasal inhale followed by a slow soft unhurried exhale) whenever you catch yourself rushing.',
      ],
      safetyAndNotes: [
        'Healthy autonomic balance does NOT mean being drowsy all day; it means responsive energy when acting and effortless calm when resting.',
        'Individuals prone to very low blood pressure or fainting should rise slowly from deep parasympathetic floor poses and avoid overly prolonged breath holds.',
        'Consult a cardiologist if managing diagnosed arrhythmias, syncope, or severe dysautonomia before practicing strong breath-rate shifts.',
      ],
      reference:
        'Hatha Yoga Pradipika (Ida & Pingala Balance); Stephen Porges (Polyvagal Theory) & Autonomic Vagal Tone Physiology.',
    },
    {
      num: 5,
      title: 'Role of Yoga in Reducing and Managing Stress',
      sanskritTerm: 'Tanaav Nivarana Yoga (Multi-Layer Stress Buffering)',
      duration: '15 min study',
      coreUnderstanding:
        'Unlike quick escapist distractions that briefly numb pressure while leaving exhaustion intact, yoga dismantles stress from multiple angles at once: draining trapped muscular tension through movement, resetting heart-brain chemistry through breathing, releasing mental grip through mindfulness, and reframing everyday pressures through steadier perspective and ethical boundaries.',
      mechanism:
        'Clinical trials consistently demonstrate that structured yoga programs lower perceived stress scores, reduce salivary cortisol reactivity during acute social challenges, improve heart-rate variability, ease inflammatory cytokine expression (such as IL-6 and CRP), and strengthen emotional self-regulation networks—offering durable resilience rather than temporary sedation.',
      practicalApplication: [
        'Asanas: Build a 25-minute "stress-drain" flow: 5 min joint loosening, 10 min slow standing strength and side stretches to burn off excess adrenaline, and 10 min floor twists, gentle folds, and supported hip opening.',
        'Pranayama: Practice 5 minutes of Nadi Shodhana (Alternate Nostril Breathing) followed by 5 quiet rounds of Bhramari humming.',
        'Mudras: Sit briefly in Prana or Chin Mudra anchoring steady attention on cool air entering and warm air leaving the nostrils.',
        'Relaxation: Finish with 7–10 minutes of guided Shavasana or short Yoga Nidra scanning heavy limbs into complete softness.',
      ],
      dailyIntegration: [
        'Practice stress hygiene proactively before crises hit—even 15 steady minutes daily lowers baseline reactivity dramatically.',
        'Combine yoga with clear healthy boundaries (saying "no" politely when overloaded), real rest days, and trusted social support.',
        'Reflect weekly on root triggers: eliminate unnecessary friction where practical and apply yogic calm to pressures you cannot change.',
      ],
      safetyAndNotes: [
        'Avoid turning yoga itself into another high-pressure perfectionistic chore ("I must do 90 minutes flawlessly or I failed").',
        'If dizziness, panic feelings, or sharp chest tightness emerge during deep breathing, pause structured counts and breathe softly through the nose normally.',
        'Combine yoga thoughtfully with medical or psychological therapy whenever stress stems from acute trauma, grief, or clinical anxiety.',
      ],
      reference:
        'Systematic Reviews on Yoga for Stress Reduction & Cortisol Regulation; Patanjali Yoga Sutras (2.33 — Cognitive Balance).',
    },
    {
      num: 6,
      title: 'What is Relaxation Yoga?',
      sanskritTerm: 'Shithilikarana / Vishrama Yoga (Restorative Unwinding)',
      duration: '14 min study',
      coreUnderstanding:
        'Relaxation Yoga is a deliberately slow, non-striving practice centered on deep neuromuscular release, nervous-system unwinding, and effortless comfort—distinct from stretching intensely or breaking a sweat. Every posture is cushioned generously with bolsters, rolled blankets, pillows, or walls so the body feels safely cradled and can finally put down chronic unconscious guarding.',
      mechanism:
        'When joints and spine receive solid external support for 5 to 15 minutes with zero muscular bracing, stretch receptors (Golgi tendon organs) and proprioceptive sensors send strong calm-safety signals upward to the reticular activating system of the brain. Heart rate, blood pressure, respiratory frequency, and muscle EMG electrical activity decline steadily—allowing tissue repair, immune recovery, and deep mental replenishment.',
      practicalApplication: [
        'Asanas: Practice 3–4 deeply supported poses held 4–10 minutes each: Supported Child’s Pose over a bolster, Reclined Supported Bound Angle (Supta Baddha Konasana), Supported Bridge (block/bolster under sacrum), and Legs-Up-the-Wall (Viparita Karani).',
        'Pranayama: Keep breath natural, soft, and quiet—never force deep chest gulps or retentions during relaxation sessions.',
        'Mudras: Rest open palms upward softly (receiving/letting-go posture) or keep light fingertips relaxed against thighs.',
        'Relaxation: Cover eyes lightly with a soft cloth or eye pillow, drape a warm blanket to prevent cooling, and rest in quiet Shavasana for 10 minutes.',
      ],
      dailyIntegration: [
        'Reserve 20–30 minutes of Relaxation Yoga 2–3 evenings per week—especially after intense athletic days, travel, emotional strain, or poor sleep.',
        'Create a calm sanctuary corner at home with dim warm lighting, silence, and two firm pillows or folded blankets.',
        'Practice "micro-relaxation" during busy days: drop hands onto lap, exhale softly, and do literally nothing for 60 quiet seconds.',
      ],
      safetyAndNotes: [
        'Support every hanging knee, neck, or elbow comfortably—if a pose pinches or pulls uncomfortably, add extra folded blanket height immediately.',
        'Avoid staying upside down in Legs-Up-the-Wall with uncontrolled high blood pressure, glaucoma, or active reflux; rest calves horizontally on a chair seat instead.',
        'During pregnancy after the first trimester, tilt torso upward on bolsters or relax comfortably on the left side rather than flat on the back.',
      ],
      reference:
        'Judith Hanson Lasater (Relax and Renew); B.K.S. Iyengar Therapeutic Prop Restoration; Relaxation Response (Herbert Benson).',
    },
    {
      num: 7,
      title: 'Physical Relaxation and Mental Calmness (Shavasana, Makarasana, Deep Rest)',
      sanskritTerm: 'Shavasana, Makarasana & Pratyahara Stillness',
      duration: '15 min study',
      coreUnderstanding:
        'True relaxation is an active skill—far deeper than slumping in front of a glowing television screen. Classical yoga offers specialized relaxation postures: Shavasana (Corpse Pose, supine total surrender), Makarasana (Crocodile Pose, prone diaphragmatic belly grounding), and deep guided rest (Pratyahara-based stillness). While the limbs grow motionless, gentle witness awareness remains clear, luminous, and rested.',
      mechanism:
        'Supine Shavasana eliminates gravitational work across the spine and anti-gravity leg muscles, minimizing sensory motor input flooding the brain. Prone Makarasana places gentle natural weight against the abdomen and lower ribs—providing instant tactile feedback that softens anxious upper-chest breathing and calms lumbar tension. Together they reduce sympathetic tone, slow EEG alpha/theta brainwaves, and reset baseline fatigue rapidly.',
      practicalApplication: [
        'Shavasana: Lie flat on the back with feet slightly wider than hips falling softly outward, arms angled comfortably away from the torso, palms facing upward. Add a rolled blanket under the knees if the lower back arches tightly, and a thin cushion under the head if the chin juts up.',
        'Makarasana: Lie on the belly with feet wide and heels softly turned inward (or toes outward, whichever frees the lower back), stack forearms under the forehead, and breathe slowly into the soft belly pressing into the mat for 3–5 minutes.',
        'Guided Rotation: Sweep awareness systematically across right toes to shoulder, left toes to shoulder, back, chest, face, eyes, and tongue—softening each region effortlessly.',
        'Transition Out: Roll quietly onto one side, pause for 3 calm breaths with eyes closed, and press up gently using hands without snapping the neck upright.',
      ],
      dailyIntegration: [
        'Use 5 minutes of Makarasana directly after work to shift cleanly from career urgency into peaceful home presence.',
        'Never skip Shavasana at the end of an asana session—even 3 unhurried minutes lock in 80 percent of the nervous-system reward.',
        'If restlessness makes lying flat uncomfortable, substitute semi-supine Constructive Rest (knees resting together, feet flat).',
      ],
      safetyAndNotes: [
        'Prone Makarasana is unsuitable during mid-to-late pregnancy, recent abdominal surgery, or right after a heavy meal; choose side-lying rest instead.',
        'Keep the body warm with a light shawl or blanket—resting core temperature drops quickly and triggers subtle shivering tension.',
        'Always come up gently via one side to avoid dizzy drops in blood pressure.',
      ],
      reference:
        'Hatha Yoga Pradipika (1.32 — Shavasana); Gheranda Samhita (2.40 — Makarasana); Herbert Benson Relaxation Response.',
    },
    {
      num: 8,
      title: 'Stress Management Through Breath Practices (Sectional Breathing, Nadi Shodhana, Bhramari)',
      sanskritTerm: 'Vibhagiya Pranayama, Nadi Shodhana & Bhramari',
      duration: '16 min study',
      coreUnderstanding:
        'Because breathing is the only major autonomic function we can also guide consciously, it serves as the fastest remote control for human stress. Three accessible classical techniques work reliably for almost every adult: Sectional Breathing (retraining full three-part lung expansion), Nadi Shodhana (alternate-nostril balancing breath), and Bhramari (soothing humming exhalation).',
      mechanism:
        'Sectional Breathing restores diaphragmatic efficiency, stimulating deep lower-lung stretch receptors and maximizing gas exchange. Nadi Shodhana synchronizes nasal airflow smoothly across alternating sides, fostering calm bilateral hemispheric focus and reduced blood pressure variability. Bhramari humming creates gentle acoustic skull vibration and increases nasal nitric oxide production while naturally extending exhalation—promptly engaging parasympathetic vagal calming.',
      practicalApplication: [
        'Sectional Breathing (Vibhagiya): Practice 5 calm rounds each focusing on (a) lower belly expansion (Adhama), (b) side-rib expansion (Madhyama), and (c) subtle upper-collarbone lift (Adya), then blend smoothly into full Yogic Wave Breathing.',
        'Nadi Shodhana (Alternate Nostril): Seat tall with right hand in Vishnu/Nasika Mudra (index and middle folded softly). Gently close right nostril, inhale smoothly through left; close left, exhale softly through right; inhale right; exhale left. Complete 6–10 calm unhurried rounds with zero breath holding.',
        'Bhramari (Humming Bee): Inhale calmly through the nose; close lips softly (jaw relaxed, teeth slightly apart) and exhale with a steady gentle low-pitched hum ("mmmm") feeling subtle warmth around palate and brow. Repeat 5–9 times.',
        'Post-Breath Pause: Always drop hands to lap afterward and sit quietly for 1 minute observing natural effortless silence.',
      ],
      dailyIntegration: [
        'Use 5 rounds of Bhramari inside a parked car or quiet room right before stressful presentations, exams, or difficult family conversations.',
        'Use Nadi Shodhana at 3:00 PM instead of reaching reflexively for a third cup of coffee.',
        'Practice Sectional Breathing lying flat on the back before bed to melt stiff upper-chest breathing patterns.',
      ],
      safetyAndNotes: [
        'Keep every breath quiet, smooth, and comfortable—never gasp, strain, or push breath retention (Kumbhaka) without direct experienced guidance.',
        'Avoid closing nostrils forcefully if dealing with severe nasal congestion or acute sinus infection; simply breathe softly through both open nostrils or visualize alternate flow.',
        'Stop immediately if experiencing lightheadedness, ringing discomfort, or anxious air hunger.',
      ],
      reference:
        'Hatha Yoga Pradipika (2.7–2.10, 2.68 — Bhramari); Swami Vivekananda Yoga Anusandhana Samsthana (S-VYASA) Sectional Breathing Manual.',
    },
    {
      num: 9,
      title: 'Yogic Lifestyle to Handle Everyday Stress',
      sanskritTerm: 'Sattvic Jivanashaili (Sustainable Stress-Proof Living)',
      duration: '15 min study',
      coreUnderstanding:
        'Managing everyday stress permanently asks us to shift from constantly firefighting symptoms toward cultivating a naturally calmer container for daily life. Yogic lifestyle weaves simple, timeless habits—honest moderation, mindful speech, nourishing whole food, supportive community, ethical simplicity (Aparigraha / non-hoarding), and contentment (Santosha)—so fewer avoidable crises take root in the first place.',
      mechanism:
        'Behavioral psychology confirms that decision fatigue, erratic sleep schedules, inflammatory ultra-processed food, chronic multitasking, and endless digital comparison keep baseline amygdala arousal chronically primed. Predictable calming rituals reduce cognitive friction, steady blood-sugar mood curves, nourish serotonin/melatonin pathways, and reserve conscious mental energy for genuine priorities.',
      practicalApplication: [
        'Morning Anchor: Open with 15–20 minutes combining light joint stretches, gentle Surya Namaskar or upright postures, and 5 rounds of calming Nadi Shodhana before checking messages.',
        'Single-Tasking & Breath: Apply Karma Yoga mindset—do one meaningful task steadily at a time with full presence, releasing compulsive worry about distant outcomes.',
        'Digital Sunset: Use a gentle eye-palming and neck-release pause when logging off work, marking a crisp mental boundary between duty and rest.',
        'Evening Grounding: Practice 5–10 minutes of soft stretching, humming Bhramari, or quiet gratitude reflection before dimming bedroom lights.',
      ],
      dailyIntegration: [
        'Cultivate Santosha (contentment): name three ordinary blessings every evening to retrain the brain’s negativity bias.',
        'Simplify commitments (Aparigraha): clear cluttered desks, excessive subscriptions, and draining obligations that leak calm energy silently.',
        'Nourish warm real-world friendships, time in green parks or sunlight, and genuine weekly tech-free rest.',
      ],
      safetyAndNotes: [
        'Introduce lifestyle changes gradually—pick ONE realistic habit (like morning breath or earlier phone-off time) and keep it steady before adding more.',
        'Avoid rigid guilt if busy weeks disrupt routine; yogic resilience bends gracefully like bamboo rather than snapping under perfectionism.',
        'Seek structured professional support whenever chronic stressors stem from financial crisis, abusive environments, bereavement, or clinical burnout.',
      ],
      reference:
        'Patanjali Yoga Sutras (Yama-Niyama: Aparigraha & Santosha); Bhagavad Gita (2.47–2.50); Evidence-Based Lifestyle Medicine.',
    },
  ]),
};
