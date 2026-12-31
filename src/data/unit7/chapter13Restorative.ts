import type { SyllabusChapter } from '../syllabusData';
import { makeUnit7Topics } from './helpers';

export const UNIT_7_CHAPTER_13: SyllabusChapter = {
  id: 'unit-7-practice-based-yoga-chapter-13-restorative-yoga',
  slug: 'chapter-13-restorative-yoga',
  chapterCode: 'Chapter 13',
  title: 'Restorative Yoga',
  topics: makeUnit7Topics(13, [
    {
      num: 1,
      title: 'What is Restorative Yoga?',
      sanskritTerm: 'पुनर्स्थापनात्मक / विश्राम योग',
      coreMeaning:
        'Restorative Yoga is a deeply soothing, floor-based, prop-supported style of practice designed explicitly to activate deep physiological rest rather than muscular exertion or intense stretching. Using firm bolsters, folded blankets, blocks, and eye pillows, practitioners settle comfortably into gentle shapes held silently for 5 to 15 minutes so chronic stress dissolves effortlessly.',
      historicalContext:
        'While rooted classically in Shavasana, Makarasana, and Yoga Nidra relaxation principles, modern Restorative Yoga evolved directly from Yogacharya B.K.S. Iyengar’s therapeutic prop innovations—later systematized beautifully by students such as Judith Hanson Lasater for recovery, fatigue, and nervous-system healing.',
      methodology: [
        'Use generous props so muscles release completely with zero pulling, burning, or effort.',
        'Keep the room dimly lit, pleasantly warm, and quiet (cover with a light cotton blanket because body temperature drops in deep rest).',
        'Hold only 3–5 unhurried supported postures across a 45–60 minute restorative session.',
      ],
      benefits: [
        'Switches autonomic tone smoothly from chronic sympathetic fight-or-flight toward parasympathetic repair.',
        'Relieves exhaustion, burnout, nervous tension, mild hypertension, and sleep debt.',
      ],
      precautionsAndApps: [
        'Do not treat Restorative Yoga as deep stretching—if you feel sharp muscle pulling, add taller prop support immediately.',
      ],
      reference: 'B.K.S. Iyengar Prop Methodology; Judith Hanson Lasater (Relax and Renew)',
    },
    {
      num: 2,
      title: 'History of Restorative Yoga',
      sanskritTerm: 'विश्राम योग का इतिहास',
      coreMeaning:
        'Restorative Yoga blends ancient Indian conscious-rest wisdom with modern compassionate ergonomics—honoring stillness as an essential healing medicine alongside active movement.',
      historicalContext:
        'Classical Hatha Yoga Pradipika (1.32) praised Shavasana specifically for removing fatigue and soothing the mind, while Upanishadic/Tantric lineages refined conscious relaxation into Yoga Nidra. In the mid-20th century, B.K.S. Iyengar pioneered wooden benches, blankets, belts, and bolsters for sick and recovering students in Pune, inspiring dedicated restorative curricula globally from the 1990s onward.',
      methodology: [
        'Combine classical reverence for unhurried Shavasana with thoughtful modern prop placement tailored to every unique body.',
      ],
      benefits: [
        'Rebalanced modern studio culture away from sweat-only intensity toward sustainable lifelong recovery.',
      ],
      precautionsAndApps: [
        'Honor restful practice as equally authentic and courageous as vigorous power flows.',
      ],
      reference: 'Hatha Yoga Pradipika 1.32; Iyengar Therapeutic Lineage',
    },
    {
      num: 3,
      title: 'Relaxation-Based Asanas (e.g., Shavasana, Makarasana, Supported Supta Baddha Konasana)',
      sanskritTerm: 'विश्राम आसन — शवासन, मकरासन, सुप्त बद्धकोणासन',
      coreMeaning:
        'Relaxation-based Asanas cradle the spine, diaphragm, and joints in effortless comfort so involuntary muscle guarding unwinds cleanly from head to heel.',
      historicalContext:
        'Foundational examples span classical Shavasana (Corpse Pose — lying supine with bolster under knees and blanket under skull), Makarasana (Crocodile Pose — resting prone forehead over stacked forearms opening calm back-body breathing), and Supported Supta Baddha Konasana (reclined bound angle over a lengthwise bolster with blocks cradling outer thighs).',
      methodology: [
        'Spend 2 unhurried minutes setting up each pose precisely—small discomforts disrupt deep calm over 10 minutes.',
        'Allow eyes, tongue, jaw, and palms to soften heavily into support.',
        'Transition out gently by bending knees and rolling softly to one side before pressing up slowly.',
      ],
      benefits: [
        'Directly calms breathing rhythm, relieves lower-back compression, lowers heart rate, and restores emotional steadiness.',
      ],
      precautionsAndApps: [
        'Avoid flat supine Shavasana after early pregnancy—use comfortable left-side pillow support instead.',
      ],
      reference: 'Hatha Yoga Pradipika 1.32; Common Yoga Protocol (Shavasana & Makarasana)',
    },
    {
      num: 4,
      title: 'Supported Yoga Positions',
      sanskritTerm: 'सहायक समर्थित मुद्राएँ',
      coreMeaning:
        'Supported postures use walls, chairs, cushions, bolsters, and blankets to bring gravity gently onto your side—removing joint stress so tissues soak comfortably in quiet circulation.',
      historicalContext:
        'Popular classics include Supported Child’s Pose (torso draped over bolster), Legs Up the Wall (Viparita Karani with folded blanket beneath hips), Supported Bridge (sacrum resting softly on bolster/block), and Reclined Supported Twist.',
      methodology: [
        'Support EVERY overhanging joint (outer knees, ankles, elbows, wrists, and cervical curve of neck).',
        'Ask honestly: "Could I comfortably remain completely motionless here for 10 minutes?" Adjust height until yes.',
      ],
      benefits: [
        'Eases swollen tired legs (Legs Up the Wall), opens gentle chest space, and soothes back fatigue safely.',
      ],
      precautionsAndApps: [
        'Skip raised-hip Viparita Karani inversions in uncontrolled high BP, glaucoma, retinal conditions, or acute reflux.',
      ],
      reference: 'Iyengar & Lasater Restorative Posture Sequences',
    },
    {
      num: 5,
      title: 'Methods for Deeply Relaxing the Body',
      sanskritTerm: 'गहन शारीरिक विश्राम विधियाँ',
      coreMeaning:
        'Deep physical relaxation is an active learned skill rather than collapsing blankly onto a couch scrolling phones. Systematic awareness melts subtle hidden tension tucked inside eyebrows, clenched jaws, lifted shoulders, belly walls, and curled toes.',
      historicalContext:
        'Uniting traditional Yoga Nidra rotation of consciousness, SVYASA’s cyclic IRT/QRT/DRT relaxation layers, and Edmund Jacobson’s Progressive Muscle Relaxation (PMR), guided body scanning teaches the nervous system true neuromuscular release.',
      methodology: [
        'Body Scan: sweep slow warm attention from crown down through face, throat, shoulders, chest, arms, belly, hips, legs, and toes.',
        'Optional PMR: gently tense one area (e.g., shoulder shrug) for 3 seconds, exhale completely, and release utterly for 10 seconds.',
        'Feel the body growing warmly heavy against earth support.',
      ],
      benefits: [
        'Rapidly relieves tension headaches, jaw clenching (bruxism), neck knots, and restless leg discomfort.',
      ],
      precautionsAndApps: [
        'Keep gentle open awareness or mild eyes-open grounding if lying silently triggers intrusive anxiety.',
      ],
      reference: 'Swami Satyananda (Yoga Nidra); Progressive Muscle Relaxation Literature',
    },
    {
      num: 6,
      title: 'Breath Observation in Restorative Practice',
      sanskritTerm: 'विश्राम में श्वास अवलोकन',
      coreMeaning:
        'In Restorative Yoga, we do NOT push deep forceful breaths or hold air anxiously. Instead we simply witness the gentle natural rise and fall of the abdomen and side ribs—occasionally softening exhalation slightly longer than inhalation to invite calm vagal release.',
      historicalContext:
        'Echoing Patanjali’s effortless stillness (Prayatna Shaithilya) alongside calm abdominal diaphragmatic mechanics, soft breath watching anchors wandering thoughts quietly inside safe bodily warmth.',
      methodology: [
        'Rest one palm lightly over the belly button and notice smooth gentle lifting on inhale, softening downward on exhale.',
        'Allow spontaneous quiet pauses after each exhale without forcing.',
        'Optionally count silently backwards from 10 to 1 with natural breaths.',
      ],
      benefits: [
        'Lowers pulse rate, softens anxious adrenaline surges, and invites deep restorative ease.',
      ],
      precautionsAndApps: [
        'Drop structured counting immediately if it feels tense—return smoothly to effortless natural breathing.',
      ],
      reference: 'Patanjali Yoga Sutras 1.34, 2.47; Diaphragmatic Breath Physiology',
    },
    {
      num: 7,
      title: 'Physical Fatigue and Deep Recovery',
      sanskritTerm: 'शारीरिक थकान और पुनर्लाभ',
      coreMeaning:
        'Athletic training, demanding caregiving, long hospital shifts, travel jetlag, and heavy mental sprints all drain physiological reserves. Restorative Yoga supplies active recovery—replenishing circulation, dropping excess cortisol, and easing sore muscles without taxing joints further.',
      historicalContext:
        'Modern sports recovery and integrative oncology/rehabilitation clinics now adopt restorative yoga sequences specifically because passive recovery outperforms relentless grind for long-term vitality and immune steadiness.',
      methodology: [
        'Schedule a 20–30 minute restorative reset right after intense workouts, stressful travel, or long computer weeks.',
        'Pair with clean water, nourishing warm Satvic food, and early lights-out sleep.',
      ],
      benefits: [
        'Accelerates muscle/nerve recovery, reduces perceived fatigue, and supports healthy immune balance.',
      ],
      precautionsAndApps: [
        'Seek prompt medical evaluation for unexplained chronic severe fatigue, anemia, thyroid issues, or sleep apnea.',
      ],
      reference: 'Modern Sports Recovery & Integrative Wellness Research',
    },
    {
      num: 8,
      title: 'Restorative Yoga for Mental Calmness and Nervous System Reset',
      sanskritTerm: 'मानसिक शान्ति और तंत्रिका संतुलन',
      coreMeaning:
        'Chronic modern stress locks millions inside low-grade sympathetic overdrive—shallow chest breathing, tight shoulders, irritable patience, and racing bedtime thoughts. Restorative Yoga sends unmistakable physical safety signals straight to the brain via warmth, stillness, support, and slow exhalation.',
      historicalContext:
        'Mirroring classical Pratyahara (sensory rest) paired with Shavasana calm, modern polyvagal and psychophysiological research highlights restorative stillness as a potent reset for chronic overload.',
      methodology: [
        'Reduce visual/auditory stimulation completely—dim lights, quiet alerts, soft blanket weight over hips or torso.',
        'Stay inside 2–3 nurturing shapes for 5–10 minutes each allowing full nervous-system shift.',
      ],
      benefits: [
        'Calms irritability, reduces tension spikes, steadies mood, and deepens emotional resilience.',
      ],
      precautionsAndApps: [
        'Complements therapy and medical care nicely for burnout, grief, and generalized stress—never a solo substitute for acute psychiatric emergencies.',
      ],
      reference: 'Autonomic Balance & Restorative Yoga Literature',
    },
    {
      num: 9,
      title: 'Practicing with Props (Bolsters, Blankets, Blocks, Eye Pillows)',
      sanskritTerm: 'विश्राम उपकरण प्रयोग',
      coreMeaning:
        'In Restorative Yoga, props are not optional extras—they are the heart of the method. Thoughtful combinations of bolsters, tightly folded cotton/wool blankets, blocks, and lightweight herbal eye pillows recreate effortless zero-gravity comfort right on your bedroom floor.',
      historicalContext:
        'Ordinary household blankets, firm couch cushions, and rolled towels substitute wonderfully at home, making restorative practice affordable and immediate.',
      methodology: [
        'Bolster: full spine/chest support or knee relief in Shavasana.',
        'Folded Blankets: subtle head/neck elevation (never jamming chin to chest), ankle cushion, or comforting light warmth draped across the body.',
        'Blocks: propping bolster into gentle incline angles or cradling open knees symmetrically.',
        'Eye Pillow: gentle light-blocking weight over closed eyelids signaling quiet rest immediately.',
      ],
      benefits: [
        'Creates custom sanctuary comfort accommodating every height, weight, pregnancy stage, and injury.',
      ],
      precautionsAndApps: [
        'Skip heavy eye pillows if managing acute glaucoma or claustrophobic discomfort—use a soft unfolded cotton cloth instead.',
      ],
      reference: 'Iyengar & Restorative Home-Prop Guides',
    },
    {
      num: 10,
      title: 'Restorative Yoga and Quality Sleep',
      sanskritTerm: 'विश्राम योग और उत्तम निद्रा',
      coreMeaning:
        'Insomnia often persists simply because bodies jump straight from bright glowing screens into dark beds while nervous systems still buzz at daytime speed. A brief 15-minute restorative wind-down builds a calm biological bridge welcoming deep, uninterrupted sleep naturally.',
      historicalContext:
        'Honoring Dinacharya (yogic evening hygiene) alongside calm Shavasana, Viparita Karani, and gentle exhale lengthening prepares healthy sleep architecture reliably without harsh fatigue.',
      methodology: [
        'Dim room lamps 45 minutes before bed and place phones away from the pillow.',
        'Practice 5 min Supported Child’s Pose → 5 min Legs Up the Wall (or knees resting calmly over chair seat) → 5 min Shavasana with slow 4:6 nasal breaths.',
      ],
      benefits: [
        'Shortens sleep latency, eases midnight waking tension, and restores refreshed morning mood.',
      ],
      precautionsAndApps: [
        'Maintain cool airy bedroom temperature and avoid heavy late dinners or evening caffeine alongside bedtime yoga.',
      ],
      reference: 'Dinacharya Sleep Hygiene; Clinical Yoga & Insomnia Studies',
    },
    {
      num: 11,
      title: 'Restorative Yoga for Beginners',
      sanskritTerm: 'शुरुआती साधकों हेतु विश्राम योग',
      coreMeaning:
        'Restorative Yoga offers one of the gentlest, most welcoming starting points in the entire Yoga tradition—requiring zero athletic background, zero sweat, and zero acrobatic flexibility.',
      historicalContext:
        'Perfect for exhausted professionals, postpartum parents, seniors, recovering patients, or anyone intimidated by intense group fitness classes.',
      methodology: [
        'Start right at home using 2 thick pillows, 2 folded blankets, and a quiet corner for 15 minutes twice weekly.',
        'Use just 2 simple poses first: Supported Knee-Bolster Shavasana and Supported Side-Lying or Child’s Pose.',
        'Allow mind restlessness gracefully on day one—quiet gets surprisingly enjoyable by week two.',
      ],
      benefits: [
        'Immediately lowers fear of Yoga while showing how nourishing calm self-care truly feels.',
      ],
      precautionsAndApps: [
        'Remember gentle movement on other days balances wonderfully alongside restorative recovery.',
      ],
      reference: 'Beginner Restorative Home Practice Standards',
    },
    {
      num: 12,
      title: 'Precautions and Guidelines in Restorative Yoga Practice',
      sanskritTerm: 'विश्राम योग सुरक्षा नियम',
      coreMeaning:
        'Even ultra-gentle restorative postures deserve thoughtful ergonomic care—ensuring warmth, clean spinal neck alignment, safe getting-up mechanics, and comfort during longer holds.',
      historicalContext:
        'Restorative specialists highlight that prolonged holds magnify subtle misalignments (such as a drooping unsupported neck or chilling floor draft) into stiffness unless gently prevented.',
      methodology: [
        'Always support the neck curve softly with a smooth blanket and cover feet/torso lightly so muscles stay warm.',
        'Keep joints balanced symmetrically—avoid sharp knee twists or tingling pins-and-needles in hands/feet.',
        'Use gentle left-side-lying bolster positioning after first-trimester pregnancy.',
        'Sit upright quietly for 30 seconds after closing before standing up swiftly (preventing mild dizziness).',
      ],
      benefits: [
        'Guarantees cozy, restorative, stiffness-free sessions for every age and condition.',
      ],
      precautionsAndApps: [
        'Modify supported reclined poses into slight gentle inclines if experiencing acid reflux (GERD) or severe sinus congestion.',
      ],
      reference: 'Clinical Restorative Yoga Safety Guidelines',
    },
  ]),
};
