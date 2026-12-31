import type { SyllabusChapter } from '../syllabusData';
import { makeUnit7Topics } from './helpers';

export const UNIT_7_CHAPTER_5: SyllabusChapter = {
  id: 'unit-7-practice-based-yoga-chapter-5-iyengar-yoga',
  slug: 'chapter-5-iyengar-yoga',
  chapterCode: 'Chapter 5',
  title: 'Iyengar Yoga',
  topics: makeUnit7Topics(5, [
    {
      num: 1,
      title: 'What is Iyengar Yoga?',
      sanskritTerm: 'अय्यंगार योग (Alignment & Precision)',
      coreMeaning:
        'Iyengar Yoga is a methodical, alignment-centered style of Hatha Yoga celebrated worldwide for three defining hallmarks: exact anatomical precision in posture, intelligent use of supportive props (blocks, belts, bolsters, blankets, chairs, walls), and thoughtfully extended static holds allowing muscles, joints, breath, and mind to settle steadily.',
      historicalContext:
        'Developed over seven decades by Yogacharya B.K.S. Iyengar in Pune, India, the system honors Patanjali’s eight-limbed philosophy directly inside physical practice—teaching that sharpening awareness inside the alignment of a toe, shoulder blade, or rib transforms Asana itself into deep concentration (Dharana) and quiet meditation.',
      methodology: [
        'Build every posture deliberately from the ground up with crisp skeletal stacking.',
        'Employ supportive props creatively whenever tightness limits neutral spinal or joint alignment.',
        'Hold postures steadily long enough to refine breathing, balance left-right effort, and quiet mental chatter.',
      ],
      benefits: [
        'Dramatically improves postural symmetry, joint protection, muscular endurance, and body intelligence.',
        'Welcomes beginners, seniors, stiff bodies, and recovering patients safely.',
      ],
      precautionsAndApps: [
        'Do not treat alignment precision as harsh rigidity; always balance precision with soft jaw, eyes, and natural breath.',
        'Widely applied in orthopedic, cardiac-recovery, scoliosis, and restorative yoga settings.',
      ],
      reference: 'B.K.S. Iyengar — Light on Yoga; Light on the Yoga Sutras of Patanjali',
    },
    {
      num: 2,
      title: 'Life and Contributions of Yogacharya B.K.S. Iyengar',
      sanskritTerm: 'योगाचार्य बी.के.एस. अय्यंगार (1918–2014)',
      coreMeaning:
        'Bellur Krishnamachar Sundararaja (B.K.S.) Iyengar (1918–2014) stands among the most influential yoga masters of the modern world. Overcoming severe childhood illness—including malaria, typhoid, and tuberculosis—through tireless personal practice, he spent his life proving that authentic Yoga heals and strengthens ordinary human beings at every age.',
      historicalContext:
        'Born in Bellur, Karnataka, he began studying in 1934 under his brother-in-law Sri T. Krishnamacharya in Mysore before establishing the Ramamani Iyengar Memorial Yoga Institute (RIMYI) in Pune in 1975. His landmark 1966 encyclopedia Light on Yoga—translated into more than twenty languages—became the global reference standard for classical posture alignment.',
      methodology: [
        'Emulate Iyengar’s hallmark ethos: honest self-experimentation—never asking a student to practice anything untested in one’s own body.',
        'Respect teachers’ deep commitment to anatomical study paired with lifelong humility.',
      ],
      benefits: [
        'Created the first rigorous, standardized multi-year yoga teacher certification model.',
        'Pioneered modern prop-assisted therapeutic Yoga accessible across hospitals and communities.',
      ],
      precautionsAndApps: [
        'Study his later reflections (Light on Life) alongside early texts to appreciate how gentleness deepens with age.',
      ],
      reference: 'B.K.S. Iyengar — Light on Yoga (1966); Light on Life (2005)',
    },
    {
      num: 3,
      title: 'History of Iyengar Yoga',
      sanskritTerm: 'अय्यंगार योग इतिहास',
      coreMeaning:
        'The history of Iyengar Yoga reveals how classical Mysore Hatha transformed into a precision-engineered educational and therapeutic discipline. Rather than inventing new gymnastics, B.K.S. Iyengar scrutinized traditional postures patiently in his own body for thousands of hours—discovering micro-adjustments that unlocked safety for stiff and injured students.',
      historicalContext:
        'After moving to Pune in 1937, Iyengar taught diverse university students, householders, musicians (notably violinist Yehudi Menuhin, who helped introduce him internationally in the 1950s), and patients facing chronic illness. His daughter Geeta Iyengar and son Prashant Iyengar later expanded women’s health applications and philosophical depth across RIMYI.',
      methodology: [
        'Follow the progressive curriculum: start cleanly with standing foundation → forward/lateral balance → gentle backbends → supported inversions and restorative Pranayama.',
      ],
      benefits: [
        'Transformed global perception of Yoga from esoteric mystery into an evidence-friendly, reproducible wellness discipline.',
      ],
      precautionsAndApps: [
        'Remember Iyengar’s own warning: Pranayama should follow steady postural foundation—never be rushed prematurely.',
      ],
      reference: 'Ramamani Iyengar Memorial Yoga Institute (RIMYI) Lineage Records',
    },
    {
      num: 4,
      title: 'What is Alignment in Yoga Practice?',
      sanskritTerm: 'शारीरिक संरेखण (Alignment)',
      coreMeaning:
        'Alignment is the intelligent, harmonious arrangement of bones, joints, muscles, and gravity lines inside a posture so load travels cleanly through sturdy skeletal structures instead of shearing delicate ligaments, discs, or cartilage.',
      historicalContext:
        'Echoing classical "Sthira" (stability) and "Sukha" (ease), Iyengar emphasized that true alignment is never purely cosmetic—when joints stack harmoniously, blood circulates freely, breathing deepens instantly, and nervous energy flows without resistance.',
      methodology: [
        'Align from foundation upward: foot arches → shin/knee track → neutral pelvis → elongated spine → relaxed neck/skull.',
        'Keep knees tracking cleanly toward second/third toes inside lunges, Warriors, and squats.',
        'Adjust depth kindly whenever compensating shoulders hunch toward ears or lower back pinches.',
      ],
      benefits: [
        'Drastically lowers wrist, knee, lumbar, and neck wear over decades of practice.',
        'Conserves muscular energy so poses feel surprisingly lighter and calmer.',
      ],
      precautionsAndApps: [
        'Respect individual bone shapes—optimal alignment looks slightly different on every unique skeleton.',
      ],
      reference: 'B.K.S. Iyengar — Light on Yoga; Modern Yoga Biomechanics',
    },
    {
      num: 5,
      title: 'Precision and Anatomical Awareness in Yoga',
      sanskritTerm: 'सूक्ष्म शरीर चेतना (Anatomical Precision)',
      coreMeaning:
        'Precision means bringing crisp, curious attention to small actions that transform a posture from average to deeply nourishing—such as grounding the base of the big toe, broadening the collarbones gently, or lengthening the tailbone softly instead of gripping glutes tightly.',
      historicalContext:
        'B.K.S. Iyengar famously taught that "the pose begins when you bring awareness to its quiet corners." By engaging intelligent observation inside subtle muscular vectors, mind and body fuse inseparably—turning physical work into active Dharana (concentration).',
      methodology: [
        'Focus on ONE clear micro-cue per posture hold rather than overloading beginners with ten instructions at once.',
        'Notice left-right asymmetries calmly (e.g., tighter left hip or stronger right shoulder) without self-criticism.',
        'Connect breath flow directly into tight ribs, hips, or upper back.',
      ],
      benefits: [
        'Develops keen proprioception protecting joints both on and off the mat.',
        'Captures wandering attention completely through detailed tactile inquiry.',
      ],
      precautionsAndApps: [
        'Keep precision playful and compassionate—never obsessive self-policing that breeds stress.',
      ],
      reference: 'B.K.S. Iyengar — Light on Pranayama & Light on Life',
    },
    {
      num: 6,
      title: 'What is Props-Based Yoga?',
      sanskritTerm: 'सहायक उपकरण योग (Prop-Supported Yoga)',
      coreMeaning:
        'Props-based Yoga uses simple everyday aids—wooden or foam blocks, cotton belts, firm bolsters, wool blankets, wooden chairs, benches, and wall ropes—to bring the floor closer to stiff limbs, stabilize awkward angles, relieve joint pressure, and invite deep nervous-system rest.',
      historicalContext:
        'Initially improvising with bricks, firewood, chairs, and folded bedsheets in Pune to help arthritic, elderly, and injured students experience classical poses safely, B.K.S. Iyengar revolutionized modern yoga pedagogy worldwide.',
      methodology: [
        'Adopt props proudly whenever they improve spinal length, breathing ease, or joint comfort.',
        'Test different prop heights cleanly (flat, medium, tall block) to fit exact limb proportions.',
        'Never mistake props for "cheating"—they unlock deeper accurate learning even for veteran practitioners.',
      ],
      benefits: [
        'Makes authentic classical Asanas accessible across obesity, aging, stiffness, scoliosis, pregnancy, and recovery.',
        'Permits longer, safer restorative holds soothing chronic fatigue and hypertension.',
      ],
      precautionsAndApps: [
        'Place props firmly on flat non-slip surfaces so blocks or chairs never slide unexpectedly mid-pose.',
      ],
      reference: 'B.K.S. Iyengar Prop Methodology; Geeta Iyengar (Yoga: A Gem for Women)',
    },
    {
      num: 7,
      title: 'Use of Yoga Blocks',
      sanskritTerm: 'योग ब्लॉक उपयोग (Blocks)',
      coreMeaning:
        'Yoga blocks (typically crafted from solid wood, dense cork, or firm EVA foam) serve effectively as sturdy extensions of your arms or supportive lifts beneath the pelvis, knees, or forehead—bridging gaps smoothly so the spine never collapses into forced rounding.',
      historicalContext:
        'Introduced by B.K.S. Iyengar using simple bricks and crafted teak blocks, blocks quickly became the single most versatile prop in studios, clinics, and home living rooms globally.',
      methodology: [
        'Standing Folds & Triangle (Trikonasana): place a block beside the ankle so the lower chest lifts open cleanly.',
        'Half Moon (Ardha Chandrasana) & Lunges: place blocks under both hands to stabilize balance and spine length.',
        'Bridge Support (Setu Bandhasana): rest a flat/medium block comfortably beneath the sacrum (never sharp lumbar bones) for restorative unwinding.',
        'Seated Meditation: sit on the front edge of a block to tilt stiff hips neutrally upright.',
      ],
      benefits: [
        'Eliminates painful hamstring/lumbar tugging while immediately opening fuller chest breathing.',
        'Builds safe confidence inside balance and standing postures.',
      ],
      precautionsAndApps: [
        'Favor stable cork or wooden blocks under full weight-bearing poses; soft foam compresses awkwardly under tall height.',
      ],
      reference: 'Iyengar Yoga Prop Guide — Blocks',
    },
    {
      num: 8,
      title: 'Use of Yoga Belts (Straps)',
      sanskritTerm: 'योग पट्टी उपयोग (Belts / Straps)',
      coreMeaning:
        'A sturdy cotton yoga belt (strap) gently extends arm reach around soles of feet, ankles, or hands behind the back—allowing tight shoulders or hamstrings to experience true anatomical alignment without hunching the spine or yanking knees.',
      historicalContext:
        'Adapted creatively from everyday cotton belts in Iyengar’s Pune institute, straps let beginners experience deep lengthening inside classical poses like Paschimottanasana, Supta Padangusthasana, and Gomukhasana safely from day one.',
      methodology: [
        'Seated Forward Folds: loop the belt cleanly around the balls of both feet, hold gently with elbows soft, and lengthen chest forward instead of rounding.',
        'Reclined Hamstring Stretch (Supta Padangusthasana): keep head and shoulders resting peacefully on the mat while gently extending one raised leg vertically.',
        'Shoulder Opening (Gomukhasana): hold a belt between top and bottom hands behind the spine to preserve upright neck posture.',
      ],
      benefits: [
        'Promotes symmetric spinal length and safe progressive hamstring/shoulder opening.',
        'Relieves frustrating strain that drives stiff beginners to quit prematurely.',
      ],
      precautionsAndApps: [
        'Never wrap straps tightly around wrists/palms cutting circulation, and avoid yanking aggressively into sharp joint pain.',
      ],
      reference: 'Iyengar Yoga Prop Guide — Belts',
    },
    {
      num: 9,
      title: 'Use of Yoga Bolsters',
      sanskritTerm: 'योग बोल्स्टर उपयोग (Bolsters)',
      coreMeaning:
        'Yoga bolsters are firm, cylindrical or rectangular cushions supporting the entire torso, chest, spine, knees, or hips during restorative and pranayama sessions—allowing deep muscular surrender without straining ligaments or restricting breathing.',
      historicalContext:
        'Central to Iyengar’s restorative sequences and adopted globally by Restorative and Prenatal Yoga traditions, bolsters cradle the heart center gently open to calm fatigue, asthma tension, anxiety, and insomnia.',
      methodology: [
        'Supported Reclined Bound Angle (Supta Baddha Konasana): place a bolster lengthwise behind the lower back, supporting torso and head evenly.',
        'Supported Child’s Pose (Balasana): hug a bolster lengthwise beneath chest and forehead to melt neck/back tension.',
        'Shavasana Knee Relief: slide a bolster directly under both knees to soothe tight lower-back curves completely.',
      ],
      benefits: [
        'Quickly shifts the nervous system toward parasympathetic calm and lowers perceived exhaustion.',
        'Opens anterior chest gently supporting fuller, effortless diaphragmatic breathing.',
      ],
      precautionsAndApps: [
        'Ensure neck/head stays comfortably supported by an extra folded blanket whenever lying backward across a bolster so the chin does not tip sharply backward.',
      ],
      reference: 'Iyengar Restorative & Prenatal Prop Guides',
    },
    {
      num: 10,
      title: 'Wall Support Yoga Practices',
      sanskritTerm: 'दीवार सहारा योग अभ्यास (Wall Yoga)',
      coreMeaning:
        'Using an ordinary flat wall as a reliable alignment guide and stability partner unlocks astonishing feedback in Yoga. A wall reveals spinal symmetry instantly, removes fear of falling in balances, and enables deeply calming legs-up-the-wall recovery.',
      historicalContext:
        'Popularized extensively in Iyengar studios (alongside wall-rope Kurunta techniques), simple wall work lets beginners feel straight vertical alignment that otherwise takes years to sense blindly in open space.',
      methodology: [
        'Tadasana at the Wall: stand heels 2 inches forward, gently letting sacrum, shoulder blades, and back of skull touch vertically.',
        'Half Moon (Ardha Chandrasana) & Warrior III: press the raised heel cleanly into the wall to discover powerful glute/leg engagement without wobbling.',
        'Legs Up the Wall (Viparita Karani): rest calves peacefully up the wall with hips lightly cushioned for 5–10 minutes of venous and nervous-system rest.',
        'Gentle Wall Downward Dog: press palms shoulder-height against the wall stepping back into an L-shape to lengthen tight spines cleanly.',
      ],
      benefits: [
        'Gives instant objective postural feedback without relying on mirrors.',
        'Dramatically reduces fall anxiety for seniors, beginners, and vertigo recovery.',
      ],
      precautionsAndApps: [
        'Avoid full upside-down wall handstands/headstands in uncontrolled hypertension, glaucoma, retinal detachment, acute neck injury, or menstruation if uncomfortable.',
      ],
      reference: 'B.K.S. Iyengar Wall & Kurunta Methodology',
    },
    {
      num: 11,
      title: 'Introduction to Therapeutic Applications of Iyengar Yoga',
      sanskritTerm: 'चिकित्सात्मक अय्यंगार योग',
      coreMeaning:
        'Therapeutic Iyengar Yoga applies precise anatomical modification, individualized props, gentle sequencing, and supportive duration to ease musculoskeletal pain, chronic fatigue, respiratory tension, hypertension, postural imbalances, and post-injury recovery—always partnering responsibly with medical care.',
      historicalContext:
        'RIMYI in Pune established dedicated medical-therapy classes where senior teachers adapt classic postures meticulously around herniated discs, osteoarthritis, scoliosis, asthma, cardiac recovery, and menopausal transitions.',
      methodology: [
        'Assess symptoms, medical diagnoses, blood pressure, and movement limits thoughtfully before designing support.',
        'Use chairs, bolsters, walls, and blankets to remove compressive load from painful joints while maintaining gentle circulation.',
        'Emphasize restorative forward-head supports and cooling soothing breathwork for high stress or hypertension.',
      ],
      benefits: [
        'Safely empowers patients with limited mobility to rebuild strength, comfort, and hopeful self-efficacy.',
        'Widely studied in clinical trials showing relief in chronic low-back pain and stress.',
      ],
      precautionsAndApps: [
        'Always defer medical diagnosis and medication changes strictly to qualified physicians; work only with certified yoga therapists for complex conditions.',
      ],
      reference: 'B.K.S. Iyengar — Yoga: The Path to Holistic Health; Clinical Back-Pain Studies',
    },
    {
      num: 12,
      title: 'Holding Time (Duration) and Steadiness in Iyengar Yoga',
      sanskritTerm: 'अवधि और स्थिरता (Duration & Poise)',
      coreMeaning:
        'Rather than rushing rapidly through thirty shapes, Iyengar Yoga deliberately lengthens posture holds—from 30 seconds in vigorous standing poses up to 3–10 minutes in prop-supported restorative or inverted postures—so deeper muscle fibers, connective fascia, breath, and restless thoughts genuinely adapt.',
      historicalContext:
        'Drawing on Patanjali’s "Prayatna Shaithilya" (dissolving needless effort during steady abiding), Iyengar observed that initial seconds show mostly surface habit; staying calmly inside alignment unlocks true transformation.',
      methodology: [
        'Hold active standing postures steadily for 20–45 seconds (5–8 unhurried breaths) when building stamina.',
        'Lengthen holds slowly over months only when alignment and calm breathing remain unshaken.',
        'Use generous props whenever holding restful shapes beyond 2 minutes.',
      ],
      benefits: [
        'Builds durable muscular endurance, tendon strength, and deep calming proprioception.',
        'Trains steady mental composure and patience amid mild discomfort.',
      ],
      precautionsAndApps: [
        'Never stay stubbornly inside sharp joint pain, numbness, or trembling exhaustion—exit cleanly and reset.',
      ],
      reference: 'Patanjali Yoga Sutras 2.46–2.48; B.K.S. Iyengar Light on Yoga',
    },
    {
      num: 13,
      title: 'Benefits of Iyengar Yoga',
      sanskritTerm: 'अय्यंगार योग के प्रमुख लाभ',
      coreMeaning:
        'Iyengar Yoga delivers remarkably safe, measurable, long-term results across skeletal posture, muscular balance, joint health, breathing efficiency, and calm focused concentration—earning high esteem among physiotherapists, physicians, dancers, athletes, and seniors alike.',
      historicalContext:
        'Modern clinical evaluations frequently select Iyengar-based protocols specifically because props, precise alignments, and standardized progressions make sessions reproducible, low-risk, and adaptable.',
      methodology: [
        'Commit to 2–4 structured sessions weekly, balancing active standing/alignment days with restorative prop recovery.',
      ],
      benefits: [
        'Structural: improves spinal symmetry, joint alignment, bone loading, and relief from chronic desk pain.',
        'Energetic & Respiratory: opens cramped chest/ribs for effortless deep breathing and vitality.',
        'Mental: sharpens detailed awareness (Dharana), steadiness, patience, and deep restful calm.',
      ],
      precautionsAndApps: [
        'Pair precision practice with periodic brisk aerobic walking for well-rounded cardiovascular fitness.',
      ],
      reference: 'Contemporary Clinical Studies on Iyengar Yoga; Light on Yoga',
    },
    {
      num: 14,
      title: 'Iyengar Yoga for Beginners',
      sanskritTerm: 'प्रारंभिक साधकों के लिए अय्यंगार योग',
      coreMeaning:
        'Because Iyengar Yoga never demands instant flexibility or rapid sweaty acrobatics, it is one of the smartest, safest foundations any complete beginner can choose—teaching body grammar clearly right from day one.',
      historicalContext:
        'Introductory Iyengar curricula begin cleanly with grounded standing poses (Tadasana, Trikonasana, Virabhadrasana II, Parsvakonasana, Vrikshasana), simple seated/wall postures, and restorative Shavasana—building thorough joint literacy before complex twists or inversions.',
      methodology: [
        'Keep two firm blocks, one cotton strap, and two sturdy blankets handy at home.',
        'Take unhurried beginner foundation classes learning alignment cues one gentle step at a time.',
        'Ask freely about modifications for knees, wrists, neck, or lower back—every question deepens wisdom.',
      ],
      benefits: [
        'Builds lifelong safe habits, injury prevention, confidence, and true postural ease right from month one.',
      ],
      precautionsAndApps: [
        'Never feel embarrassed using extra blankets or a wall; in Iyengar Yoga, intelligent support is a badge of skill.',
      ],
      reference: 'RIMYI Introductory Level Syllabus',
    },
  ]),
};
