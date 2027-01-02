import type { SyllabusChapter } from '../syllabusData';
import { makeUnit17Topics } from './helpers';

export const UNIT_17_CHAPTER_6: SyllabusChapter = {
  id: 'u17-c6',
  slug: 'anatomy-and-yoga-teaching',
  chapterCode: 'Chapter 6',
  title: 'Anatomy and Yoga Teaching',
  topics: makeUnit17Topics(6, [
    {
      num: 1,
      title: 'Anatomy for Yoga Teachers (Why Functional Applied Anatomy Matters More Than Memorizing Isolated Terms for Safe Cueing)',
      sanskritTerm: 'Sharira-Rachana Evam Yoga (Functional Applied Anatomy)',
      duration: '16 mins study',
      coreConcept:
        'Many aspiring instructors worry they must memorize hundreds of Latin muscle origins and insertions before stepping onto a teaching mat. In reality, functional applied anatomy—understanding how bones stack, how joints move safely, where muscles work together across chains, why two skeletons look different inside the exact same pose, and how breath alters spinal pressure—matters infinitely more than reciting dry flashcards. Anatomy for yoga teachers is practical compass knowledge protecting real human joints in real time.',
      keyPrinciples:
        'Four guiding principles make anatomy genuinely useful inside every class: (1) Function Over Flashcard Trivia—know what a joint is built to do (e.g., knee = primary hinge liking stability; hip = deep ball-and-socket loving multi-planar mobility) rather than dazzling students with obscure medical jargon; (2) Systemic Integration—muscles never pull in isolation; kinetic chains link foot arches -> calves -> hamstrings -> pelvis -> spinal erectors -> ribcage -> shoulders during ordinary poses like Warrior I or Downward Dog; (3) Plain Translation—study accurate anatomy privately, then translate it warmly into simple physical sensations for students ("feel the back of the neck stay long" instead of "avoid excessive atlanto-occipital extension"); and (4) Clear Scope Boundaries—anatomical literacy sharpens injury prevention and prop selection, never turning yoga instructors into orthopedic physicians or licensed physical therapists.',
      classroomApplication: [
        'Use the "3-Question Pose Check" whenever studying an asana: Which major joints are moving? Which muscles are lengthening vs. working actively? Where is the easiest joint pinch to protect?',
        'Translate textbook terms cleanly: instead of telling beginners "engage your gluteus medius to prevent femoral adduction," say "press the outer edges of your feet softly into the floor and keep your front knee steady over your middle toes."',
        'Notice cause-and-effect upward/downward: when a student collapses into their lower back in Triangle Pose, inspect feet, knee micro-bend, and hand height (block!) first rather than blaming the neck.',
        'Maintain a simple illustrated functional anatomy atlas beside your lesson-plan notebook and look up one posture\'s mechanics weekly.',
      ],
      instructorTakeaways: [
        'Applied anatomy is simply learning how to respect gravity, levers, and unique human bone shapes kindly.',
        'Students do not want a university lecture—they want clear cues that make their knees, wrists, necks, and backs feel remarkably safe.',
        'Honest anatomical literacy immediately dissolves risky alignment myths passed down uncritically.',
        'Keep language grounded, warm, and comfortably inside non-clinical wellness education.',
      ],
      commonPitfalls: [
        'Dropping intimidating anatomical Latin mid-class to sound scholarly while confusing nervous beginners.',
        'Repeating disproven mechanical dogmas ("never let any knee move past an ankle ever" or "every single body must square hips identically in Warrior I") without considering individual limb proportions.',
        'Using basic anatomy knowledge to diagnose disc herniations, torn ligaments, or nerve conditions.',
      ],
      reference:
        'Kaminoff, L., & Matthews, A., Yoga Anatomy (Human Kinetics); Long, R., Scientific Keys series; Neumann, D., Kinesiology of the Musculoskeletal System (reference level).',
    },
    {
      num: 2,
      title: 'Introduction to the Skeletal System (Major Bones, Structural Support, Individual Skeletal Variation, and Compression vs. Tension in Asanas)',
      sanskritTerm: 'Asthi-Samsthana (Skeletal Architecture & Variation)',
      duration: '17 mins study',
      coreConcept:
        'The human skeleton (roughly 206 bones in adulthood) supplies rigid architectural scaffolding, protects vital organs (cranium guarding brain, ribcage housing heart and lungs, vertebrae shielding spinal cord), anchors muscular levers, and stores essential minerals. For yoga teachers, two breakthroughs unlock extraordinary teaching wisdom: individual skeletal variation (no two pelvises, femurs, or shoulder sockets are machined identically) and the vital difference between soft-tissue tension and bony compression.',
      keyPrinciples:
        'Four skeletal concepts transform yoga cueing instantly: (1) Axial vs. Appendicular Skeleton—the axial core (skull, vertebral column, sternum, ribcage) forms the central pillar; the appendicular limbs (shoulder girdle + arms, pelvic girdle + legs) connect via mobile junctions designed for reach and locomotion; (2) Bone Alignment Carries Weight Effortlessly—stacking joints cleanly over gravity (like ears over shoulders over hips over ankles in Tadasana, or shoulders over wrists in Tabletop) lets bones share load calmly instead of exhausting muscles prematurely; (3) Individual Skeletal Variation—differences in thigh-bone length, hip-socket depth, spinal curve angle, arm-to-torso ratio, and rib flare mean identical external pose angles are anatomically impossible (and unnecessary!) across ten different adults; and (4) Tension vs. Compression—tension is the elastic pulling sensation across muscles/fascia that softens gently over time with safe practice; compression is bone meeting bone (for example, thigh bone bumping the front lip of the hip socket in a deep squat or spinous processes touching in deep backbends), which marks a hard structural stop no stretch can remove.',
      classroomApplication: [
        'Observe wide stance differences naturally in Malasana (squat): one student drops easily heels down with toes nearly forward; another needs heels elevated on a rolled blanket and toes turned outward slightly because of hip-socket shape—both are doing anatomically perfect squats.',
        'Explain why short-armed students naturally grab blocks in Triangle or Downward-to-Lunge transitions while long-armed peers touch the floor easily: proportion, never virtue or flexibility failure.',
        'Teach students immediately to recognize bone-on-bone pinching (sharp dull stop at front of ankle, hip crease, outer shoulder, or back of wrist): "back off gently or angle feet wider—never push through a pinch."',
        'Honor bone health across aging (osteoporosis/osteopenia precautions): avoid aggressive loaded spinal rounding or intense ballistic twists in older learners without medical guidance; favor steady upright alignment and safe load-bearing balance.',
      ],
      instructorTakeaways: [
        'Yoga poses adapt to human skeletons—never force human skeletons to mimic magazine photographs.',
        'Distinguishing muscular stretch (tension) from bony hard-stop (compression) is one of the highest-impact safety lessons you will ever share.',
        'Understanding lever length builds immense empathy: a tall person with long femurs works differently in Chair Pose than someone shorter.',
        'Props effectively extend bone length so alignment stays effortless and dignified.',
      ],
      commonPitfalls: [
        'Insisting every student place feet strictly parallel or knees identically wide regardless of hip socket orientation.',
        'Telling a student feeling front-of-hip pinching in Pigeon or deep lunge to "just breathe deeper into the stretch" (risking labral/joint irritation).',
        'Forgetting bone fragility precautions when teaching rounded forward folds or deep twists to older students.',
      ],
      reference:
        'Grilley, P. / Clark, B., functional skeletal variation in yoga; Tortora & Derrickson Principles of Anatomy; osteoporosis-safe yoga movement guidelines (Fishman / NOF concepts).',
    },
    {
      num: 3,
      title: 'Introduction to the Muscular System (Agonist-Antagonist Pairs, Concentric/Eccentric/Isometric Contractions, and Reciprocal Inhibition in Practice)',
      sanskritTerm: 'Mamsapeshi-Samsthana (Applied Muscle Mechanics)',
      duration: '17 mins study',
      coreConcept:
        'Bones provide structure, but roughly 600 skeletal muscles create movement, stabilize joints, generate heat, protect ligaments, and sustain upright posture quietly against gravity. Knowing how muscles shorten, lengthen under load, hold steadily, and cooperate in opposing pairs turns every yoga cue from vague guesswork into smart biomechanical precision.',
      keyPrinciples:
        'Four practical muscle principles appear inside virtually every asana: (1) Agonist–Antagonist Pairs—muscles work mostly by pulling, never pushing; when the agonist (prime mover) contracts to bend a joint (e.g., front thigh quadriceps straightening the knee), the opposing antagonist (hamstrings) relaxes and lengthens smoothly to permit the motion; (2) Three Contraction Types—Concentric (shortening under tension, e.g., lifting chest gently up into Cobra or bending elbow curling a block), Eccentric (lengthening gracefully under control—crucial for lowering smoothly from Bridge or Chaturanga without crashing!), and Isometric (generating steady tone with zero joint angle change—building joint resilience in Tree, Warrior II, and Forearm Plank); (3) Reciprocal Inhibition—activating the opposing muscle softly encourages tight counterparts to release neurologically (for instance, gently engaging quadriceps straightens the knee safely while easing tight hamstrings slightly during seated forward fold); and (4) Synergy & Stabilizers—while large prime movers generate big shapes, quiet deep stabilizers (rotator cuff, transversus abdominis, gluteus medius) protect joints from wobbling.',
      classroomApplication: [
        'Use Reciprocal Inhibition gently in Paschimottanasana or Uttanasana: cue "lightly tone the front of your thighs while softening behind the knees" to protect hamstring tendon attachments and let the fold lengthen comfortably.',
        'Teach Eccentric control intentionally: count "lower down slowly from Bridge across 4 steady breaths—upper back, mid back, lower back, sacrum touching last" to build resilient spinal and leg control.',
        'Highlight Isometric balance in Warrior II: encourage active steady engagement through legs and lifted arms paired directly with a relaxed jaw and effortless nasal exhale (effort + ease!).',
        'Explain healthy muscle soreness vs. joint pain clearly: gentle dull warmth across muscle bellies means productive work; sharp pinpoint pain near a joint, tendon, or nerve always means ease back immediately.',
      ],
      instructorTakeaways: [
        'Strength and flexibility grow together: eccentric lowering controls build resilient, injury-resistant tissues far better than floppy passive collapse.',
        'Opposing muscle pairs give you instant simple cues—gently toning one side naturally softens gripping on the opposite side.',
        'Active isometric holds teach students exactly how sthira (steadiness) feels inside real bones and muscles.',
        'Never stretch aggressively into cold, un-warmed muscle fibers or yank against sharp guarding spasms.',
      ],
      commonPitfalls: [
        'Teaching pure passive hanging off ligaments (like letting knees snap backward or hips slump into Cobra) with zero stabilizing muscle tone.',
        'Rushing downward transitions so students plop onto the mat losing the safest strengthening phase (eccentric control).',
        'Using rigid "squeeze everything at 100% tension!" cues that turn peaceful yoga into clenched jaw-grinding strain.',
      ],
      reference:
        'Neumann, D., Kinesiology fundamentals; Kaminoff & Matthews Yoga Anatomy; Long, R., Key Muscles of Yoga (applied agonist-antagonist principles).',
    },
    {
      num: 4,
      title: 'Joints and Their Movements (Fibrous, Cartilaginous, and Synovial Joint Types; Hinge, Ball-and-Socket, Pivot, and Joint Stability vs. Mobility)',
      sanskritTerm: 'Sandhi-Rachana (Joint Mechanics & Care)',
      duration: '16 mins study',
      coreConcept:
        'A joint (sandhi) is where two or more bones meet—allowing either protective stillness or graceful motion. Because cartilage inside mobile joints contains minimal direct blood supply, gentle full-range yoga movements (especially Sukshma Vyayama) bathe joint surfaces in nourishing synovial fluid, keeping them supple across decades. Equally vital is knowing which joints crave mobility and which joints desperately need stability so yoga protects rather than loosens the wrong structures.',
      keyPrinciples:
        'Classify joints cleanly to teach safer alignments: (1) Three Structural Classes—Fibrous (virtually immovable, e.g., skull sutures), Cartilaginous (slightly movable shock absorbers, e.g., intervertebral discs and pubic symphysis), and Synovial (freely movable cavities wrapped in joint capsules holding lubricating synovial fluid—our primary focus in yoga asana); (2) Key Synovial Shapes—Hinge (flexion/extension primarily: elbow, knee—note the bent knee allows minimal rotation, straight knee locks rotation strictly!), Ball-and-Socket (broad multi-planar freedom: hip and shoulder), Pivot (rotation: atlanto-axial neck joint C1–C2 and proximal forearm), Saddle/Condyloid/Gliding (thumb, wrist, ankle subtalar, spinal facet joints); and (3) The Mobility-Stability Continuum—healthy movement alternates rhythmically: Ankle (mobile) -> Knee (stable!) -> Hip (mobile) -> Lumbar Spine (stable!) -> Thoracic Spine (mobile) -> Scapula/Shoulder Blade (stable!) -> Glenohumeral Shoulder (mobile). When a mobile neighbor stiffens (say, tight hips), the adjacent stable joint (knee or lower back) often compensates painfully.',
      classroomApplication: [
        'Protect the Knee (stable hinge!) in Pigeon, Hero, or cross-legged Lotus prep: always ensure rotation originates warmly inside the hip ball-and-socket—if knees ache on the inside or outside, slide a block/blanket under the hip immediately or switch to Figure-Four on the back.',
        'Protect the Lumbar Spine (favors stability!) in twists and side bends: cue lengthening tall upward and rotating softly through the mobile mid-back (thoracic ribcage) instead of wrenching the lower waist violently.',
        'Warm synovial joints gently via Sukshma Vyayama before load-bearing poses: wrist circles, gentle finger spreads, ankle pumps, shoulder rolls, and easy Cat-Cow nourish cartilage smoothly.',
        'In bent-knee Warrior postures, align knees neutrally over the middle 2nd–3rd toes so hinge joints track cleanly without inward torque.',
      ],
      instructorTakeaways: [
        'Memorize one priceless map: Ankles mobile -> Knees stable -> Hips mobile -> Lower back stable -> Mid-back mobile -> Shoulder blades stable -> Shoulder joints mobile.',
        'Pain inside a knee during hip poses almost always whispers "tight hips passed twist torque to the knee"—respect that message instantly.',
        'Slow rhythmic warm-up literally oils every synovial joint before asking it to carry body weight.',
        'Never lock knees or elbows backward forcefully—keep tiny micro-soft active support protecting joint capsules.',
      ],
      commonPitfalls: [
        'Forcing stiff-hipped students toward floor knees in Padmasana or Baddha Konasana, twisting delicate knee meniscus tissues.',
        'Teaching aggressive neck pivoting or weighted full backward head rolling across fragile cervical facet joints.',
        'Treating loose unstable knees or lower backs as "great flexibility" rather than stabilizing them cleanly.',
      ],
      reference:
        'Joint-by-joint mobility/stability model (Boyle / Cook); Kaminoff & Matthews Yoga Anatomy; functional orthopedic anatomy references.',
    },
    {
      num: 5,
      title: 'Structure of the Spine (Cervical, Thoracic, Lumbar, Sacral Regions; Natural Curves, Intervertebral Discs, and Axial Lengthening in Yoga)',
      sanskritTerm: 'Merudanda-Rachana (Spinal Integrity & Axial Length)',
      duration: '18 mins study',
      coreConcept:
        'Classical yogic traditions revere the spine (Merudanda) as the central pillar of posture, breath, nervous-system signaling, and subtle energy (Sushumna). Anatomically, the vertebral column is an engineering masterpiece of 33 vertebrae arranged in four complementary curves—flexing, extending, twisting, and side-bending gracefully while shielding the spinal cord and absorbing everyday walking shock through resilient intervertebral discs.',
      keyPrinciples:
        'Five core spinal facts guide every safe posture cue: (1) Four Regions & Natural Curves—Cervical (C1–C7, gentle inward curve/lordosis, very mobile supporting the head), Thoracic (T1–T12, gentle outward curve/kyphosis anchored to 12 rib pairs, loves rotation & moderate extension), Lumbar (L1–L5, thicker load-bearing inward curve/lordosis built primarily for stability and flexion/extension—very limited rotation!), Sacrum & Coccyx (5 fused sacral + ~4 coccygeal bones bridging pelvis strongly); (2) Natural Curves Are Healthy—never teach students to "completely flatten all spine curves flat like a steel ruler"; the gentle S-curve distributes weight roughly ten times better than a rigid straight rod; (3) Intervertebral Discs—fluid-rich cushions sitting between vertebral bodies compress under uneven slumped bending and nourish gently through rhythmic hydration (moving safely across flexion, extension, lateral bend, twist, and rest); and (4) Axial Lengthening—before bending forward, leaning backward, side-bending, or twisting, gently lengthening upward through crown and tailbone creates balanced space across discs and avoids collapsing into one hinge point (especially low neck C7 or lower lumbar L4–L5).',
      classroomApplication: [
        'Use Cat-Cow (Marjaryasana-Bitilasana) as an ideal spinal educator: invite gentle, even rippling motion from tailbone through mid-back to neck rather than collapsing deeply solely into the waist.',
        'In Forward Folds (Uttanasana, Paschimottanasana): bend knees freely and fold smoothly from the hip creases with a long neutral back first—preventing heavy rounding load pushing backward on lumbar discs.',
        'In Backbends (Bhujangasana, Setu Bandhasana): distribute arching gently across the thoracic upper back (lifting sternum slightly forward and up) and avoid crunching the back of the neck or pinching L5.',
        'In Seated Twists: cue "inhale grow tall along the spine (axial length); exhale revolve gently from the mid-ribs upward"—protecting delicate lower-back and sacroiliac stability.',
      ],
      instructorTakeaways: [
        'Every single directional cue improves immediately when preceded by gentle axial length ("lengthen first, then bend or turn").',
        'Respect natural spinal curves—tall, poised posture keeps gentle cervical and lumbar curves alive rather than rigid military flatness.',
        'Teach neck neutrality vigilantly: in Bridge, Plank, Cobra, and Cat-Cow, the head stays a smooth, relaxed continuation of the spine.',
        'Refer students with persistent radiating leg pain, numbness, tingling, or diagnosed acute disc herniation to licensed medical professionals before attempting deep folds or twists.',
      ],
      commonPitfalls: [
        'Cramming chin violently backward looking straight up at the ceiling in Cobra/Warrior I, pinching delicate cervical vertebrae.',
        'Allowing heavy seated forward-fold rounding fueled by pulling fiercely on feet or yanking behind the head.',
        'Pushing deep loaded twists aggressively in the early morning right out of bed (when intervertebral discs hold higher hydration pressure).',
      ],
      reference:
        'Kaminoff & Matthews Yoga Anatomy (Spinal chapter); McGill, S., spinal disc biomechanics; classical Merudanda framing in Hatha Yoga texts.',
    },
    {
      num: 6,
      title: 'Shoulder and Hip Anatomy (Shoulder Girdle Mobility vs. Stability; Hip Ball-and-Socket Mechanics, Pelvic Tilt, and Individual Bone Variation)',
      sanskritTerm: 'Skandha & Shroni Rachana (Girdle Mechanics)',
      duration: '17 mins study',
      coreConcept:
        'The shoulders (pectoral girdle) and hips (pelvic girdle) are the body\'s two great ball-and-socket junctions—yet they evolved for remarkably opposite jobs. The hip joint is a deep, rock-solid socket engineered to carry full body weight across a lifetime of walking, squatting, and climbing. The shoulder joint is a shallow, extraordinarily mobile saucer designed for reaching across wide arcs—trading structural stability for vast freedom. Respecting each girdle\'s unique mechanics unlocks safer inversions, lunges, Chaturangas, seated folds, and balances instantly.',
      keyPrinciples:
        'Master these essential shoulder and hip truths: (1) Shoulder Girdle Teamwork—arm movement combines the glenohumeral ball-and-socket (shallow saucer wrapped by the rotator cuff stabilizers) smoothly with scapular (shoulder blade) gliding along the ribcage (elevation, depression, protraction, retraction, upward rotation); lifting arms overhead smoothly requires shoulder blades gliding upward and wide freely—never jammed down harshly; (2) Weight-Bearing Shoulder Safety—in Plank, Tabletop, and Downward Dog, pressing broadly through palms/base of knuckles and widening collarbones stabilizes rotator cuffs cleanly; (3) Hip Socket Variation—individual depth, tilt (anteversion/retroversion), and neck angle of the femur create huge differences in natural turnout vs. inward rotation, explaining instantly why some people sit comfortably cross-legged while others float knees high; and (4) Pelvic Tilt Link to Spine—anterior tilt (front pelvis tipping forward) arches the lower back; posterior tilt (tailbone tucking under) rounds the lower back; neutral balanced pelvic tilt keeps standing, seated, and lunging postures effortlessly tall.',
      classroomApplication: [
        'In Downward-Facing Dog / Plank: teach scapular protraction slightly ("press the floor calmly away so upper back feels broad and steady rather than sinking between shoulder blades") and let biceps turn subtly forward to free shoulder-joint space.',
        'In overhead arm reaches (Urdhva Hastasana / Warrior I): invite slightly wider V-arms if straight-up parallel arms pinch outer shoulders or push lower ribs forward.',
        'In seated cross-legged positions or Butterfly (Baddha Konasana): support elevated knees calmly with blocks/blankets and raise hips on a folded bolster/blanket so tight hips never wrench knees or flatten the lumbar curve.',
        'In Lunges & Warrior II: notice pelvis tilt directly—cue mild gentle tailbone heaviness if extreme anterior tilt pinches the low back, keeping breath broad across the lower ribs.',
      ],
      instructorTakeaways: [
        'Shoulders crave steady scapular awareness and gradual strength—never sloppy collapsing into Chaturanga or forceful behind-the-back yanks.',
        'Hips vary dramatically from skeleton to skeleton; never force every student toward identical foot angles, knee height, or Lotus posture.',
        'Notice how pelvic tilt immediately steers spinal comfort: elevate tight hips in seated folds and every rounded back straightens magically.',
        'Whenever pinching occurs on the outer tip of the shoulder or front crease of the hip, stop, widen angle, or lower height immediately.',
      ],
      commonPitfalls: [
        'Shouting "pull your shoulder blades tightly down and back" while students reach arms overhead—jamming natural upward scapular rotation and causing shoulder pinching.',
        'Pressing downward hands onto students\' knees in Butterfly or Pigeon trying to "open the hips faster."',
        'Ignoring wrist/rotator-cuff overload from repeating dozens of rushed Chaturangas in mixed beginner rooms.',
      ],
      reference:
        'Neumann, D., shoulder scapulohumeral rhythm & hip morphology; Grilley, P. skeletal hip-variation diagrams; Kaminoff & Matthews Yoga Anatomy.',
    },
    {
      num: 7,
      title: 'Basic Science of Body Movements (Anatomical Position, Sagittal/Frontal/Transverse Planes of Motion, and Center of Gravity in Asanas)',
      sanskritTerm: 'Sharira-Gati Vigyana (Planes & Gravity Principles)',
      duration: '16 mins study',
      coreConcept:
        'Modern movement science simplifies thousands of seemingly complex yoga shapes into three clean perpendicular planes of motion intersecting through the body\'s shifting center of gravity. Viewing asanas through this crystal-clear spatial lens helps instructors build truly balanced classes—ensuring students never spend sixty minutes moving exclusively forward and back while neglecting side-bends and gentle rotations.',
      keyPrinciples:
        'Four clean movement-science concepts make sequencing unmistakably clear: (1) Anatomical Position (Reference Map)—standing tall, feet parallel, palms facing forward, neutral gaze—used solely as a clear universal coordinate map (defining medial/toward midline, lateral/away from midline, anterior/front, posterior/back, proximal/closer to trunk, distal/farther away); (2) Three Planes of Motion—Sagittal Plane (splits body left/right; forward & backward movements: Tadasana forward fold, Warrior I, Cobra, Bridge, Chair Pose, Surya Namaskara), Frontal / Coronal Plane (splits body front/back; side-to-side movements: Triangle, Side Angle, Gate Pose, standing side-bend, Tree Pose inner-thigh opening), and Transverse Plane (splits body top/bottom; rotational twists: Ardha Matsyendrasana, Revolved Lunge, supine spinal twist); (3) Center of Gravity (CoG) & Base of Support (BoS)—stability increases when the base widens (Warrior II vs. Tree Pose) or CoG drops closer to the floor (seated vs. standing), and tightens when standing tall on one foot or narrowing feet heel-to-toe; and (4) Balanced Six-Direction Spine—healthy sequences visit all three planes naturally across every session.',
      classroomApplication: [
        'Audit your 60-minute lesson plan in ten seconds before class: "Did I include Sagittal (folds + gentle backbends), Frontal (side bends), AND Transverse (gentle twists)?"—classic Surya Namaskara alone is almost purely Sagittal!',
        'Adjust stability intelligently using Base of Support: if a beginner wobbles steeply in Crescent Lunge, invite stepping feet wider laterally (like standing on two train tracks instead of a tightrope) instantly restoring calm balance.',
        'Lower the Center of Gravity for anxious or senior learners: move balance explorations down to Tabletop Bird-Dog or wall-supported wide stance before high single-leg shapes.',
        'Demonstrate Sagittal vs. Frontal cleanly by placing palms gently facing forward in Tadasana and tracing one clean forward bow, one clean side reach, and one gentle twist.',
      ],
      instructorTakeaways: [
        'Three planes of motion turn sequencing into simple spatial art—preventing repetitive one-plane stiffness.',
        'Widening a student\'s stance ("train tracks, not tightrope") is the fastest, kindest stability fix in yoga teaching.',
        'Always honor gravity smoothly: remember how lowering into a floor fold or rising back upright shifts center of gravity and inner-ear balance.',
        'Simple balanced movement across all three planes nourishes daily life activities (reaching groceries, stepping sideways, looking safely over a shoulder).',
      ],
      commonPitfalls: [
        'Teaching heavy Vinyasa classes built 90% out of Sagittal forward-backward repetition with zero frontal side-bends or balanced gentle twists.',
        'Cueing narrow heel-to-heel tightrope alignment in standing lunges when wider hip-width stance provides immediate stability.',
        'Overlooking base-of-support width before asking seniors or beginners to reach arms far overhead.',
      ],
      reference:
        'Fundamental kinesiology (planes of motion, CoG/BoS mechanics); Stephens, M., Yoga Sequencing balanced-plane design; MDNIY biomechanics unit.',
    },
    {
      num: 8,
      title: 'Flexion and Extension (Mechanics, Spinal and Limb Examples in Forward Bends and Backbends, and Safe Alignment Cues)',
      sanskritTerm: 'Sankochana Evam Prasarana (Sagittal Joint Actions)',
      duration: '16 mins study',
      coreConcept:
        'Flexion and extension form the backbone of everyday human motion—walking, sitting, rising, bowing, reaching upward—and account for the majority of yoga postures in the sagittal plane. Flexion generally decreases the angle between two bones (folding forward, bending a knee or elbow, rounding the spine in Cat); extension generally increases that angle (lifting into Cobra, straightening the knee, arching gently in Cow). Teaching both clearly preserves spinal discs and knee comfort across decades.',
      keyPrinciples:
        'Four clean alignment insights elevate forward bends and backbends immediately: (1) Hip Flexion vs. Spinal Flexion—in a healthy forward fold (Uttanasana, Paschimottanasana), the pelvis pivots forward smoothly around the hip sockets (hip flexion) first while the spine stays long; rounding exclusively through the lower back (excessive lumbar flexion) stresses posterior discs needlessly; (2) Thoracic vs. Lumbar Extension—in backbends (Bhujangasana, Ustrasana, Setu Bandhasana), focus gentle opening across the upper/mid thoracic spine and front hips rather than hinging sharply into the softer lower waist or cramping the back neck; (3) Balanced Limb Flexion/Extension—notice knee flexion (squats/lunges) paired smoothly with active hip extension (glutes gently supporting standing backbends/Bridge), and watch against hyperextension locking behind knees or elbows; and (4) Breath Pairing—inhale naturally expands the ribcage and assists gentle extension (lifting/opening); exhale softens abdominal tone gently and supports calm flexion (folding inward).',
      classroomApplication: [
        'Teach safe Hip-Hinge cueing using hands right at front hip creases: "Keep spine tall like a wooden plank, bend knees softly, slide hips gently back, and fold where your fingertips pinch—stop cleanly where your lower back wants to round tightly."',
        'In Bhujangasana (Cobra): press tops of feet gently, lengthen tailbone calmly downward toward heels, draw elbows softly alongside ribs, and lift chest forward as much as up—keep gaze diagonally ahead on the mat floor so neck stays unwrinkled.',
        'In Chair Pose / Lunges (knee & hip flexion): track knees neutrally over toes, weight steady across entire foot tripod, torso long with comfortable natural lumbar curve.',
        'Pair deep extension poses smoothly with brief neutral pauses before gentle mild flexion counter-poses (Apanasana or Child\'s Pose).',
      ],
      instructorTakeaways: [
        'Most lower-back aches in forward bends vanish instantly the moment you cue bent knees, tall hips (blanket!), and hinging cleanly at hip creases.',
        'Most neck and waist pinches in backbends vanish instantly when you cue length forward across the chest and a soft quiet gaze.',
        'Matching inhale -> gentle extension and exhale -> gentle flexion feels extraordinarily natural and unforced.',
        'Remind hypermobile learners to stop just shy of locked-out straight joints during limb extension.',
      ],
      commonPitfalls: [
        'Pushing straight-leg nose-to-knee forward bends fiercely at the expense of rounded, strained lumbar spines.',
        'Cranking necks sharply backward toward the ceiling or jamming hands furiously to push Cobra too high off the floor.',
        'Ignoring osteoporosis cautions by queuing deeply loaded, rounded spinal flexion for fragile older spines.',
      ],
      reference:
        'Kaminoff & Matthews Yoga Anatomy; functional spine sagittal mechanics; Common Yoga Protocol forward/backward bending safety cues.',
    },
    {
      num: 9,
      title: 'Rotation and Lateral Flexion (Mechanics of Twists and Side Bends, Protecting the Lower Back and Knees, and Breath-Supported Lengthening)',
      sanskritTerm: 'Parivritti Evam Parshva-Namana (Twists & Side Bends)',
      duration: '16 mins study',
      coreConcept:
        'Lateral flexion (side bending in the frontal plane) opens intercostal breathing muscles, obliques, and lateral hips while improving ribcage elasticity. Rotation (twisting in the transverse plane) gently mobilizes the mid-back, massages posture stiffness from desk sitting, and refines axial awareness. Because both actions distribute uneven torque across the spine if rushed, pairing them consistently with tall axial lengthening and gentle unforced exhalations is essential for safe teaching.',
      keyPrinciples:
        'Four critical biomechanical rules keep side bends and twists wonderfully safe: (1) Twist Primarily From the Mid-Back (Thoracic Spine)—thoracic vertebrae permit generous natural rotation (~30–35 degrees per side cumulatively), whereas lumbar vertebrae allow very minimal rotation (~5–10 degrees total); forcing a deep waist crank stresses delicate discs and SI joints! (2) Anchor Knees & Pelvis Mindfully—in seated/standing twists (like Ardha Matsyendrasana or Revolved Chair), keep knees pointing calmly forward and sit bones grounded evenly (never letting one hip wrench awkwardly off the floor or dragging straight knees into twisting torque); (3) Side-Bend Both Sides Long (Avoid Collapsing)—in Trikonasana, Parighasana (Gate), or seated side reach, imagine arcing smoothly up and over a beach ball so the underneath waist stays spacious rather than crunching sharply downward; and (4) Breath-Led Depth—inhale creates tall upward spinal space (axial extension); exhale softly deepens gentle rotation or lateral arc without pulling with forceful arm leverage.',
      classroomApplication: [
        'Use the "Inhale tall — Exhale turn from the ribs" mantra in Vakrasana / Ardha Matsyendrasana: keep hands light (never cranking fiercely against an outer knee like a crowbar) and let head/eyes turn softly last within comfortable neck range.',
        'In Triangle Pose (Trikonasana), place the bottom hand higher on a sturdy block or shin right away—watch how instantly both waistlines lengthen symmetrically instead of collapsing the lower side.',
        'In gentle Supine Spinal Twist (Supta Matsyendrasana), slide a folded blanket or bolster between stacked knees/ankles so outer hips rest supported while keeping both shoulders heavy and relaxed.',
        'Always honor bilateral pause and neutral symmetry afterward: return straight to center for two calm tall breaths before switching sides.',
      ],
      instructorTakeaways: [
        'Gentle arm pressure only—if a student\'s shoulders hunch or breath locks up inside a twist, they leveraged too hard with the hands.',
        'Think "tall umbrella opening" in side bends—lifting equally through the bottom ribcage feels extraordinarily spacious and frees breathing instantly.',
        'Never treat twists as magical "organ-wringing detoxes"—explain honestly that they support thoracic mobility, posture relief, and comfortable breath mechanics.',
        'Use extra caution during pregnancy (favoring open-belly gentle twists), acute disc flare-ups, or severe osteoporosis.',
      ],
      commonPitfalls: [
        'Pulling aggressively with the back hand/arm on the floor or knee to wrench a deep neck-craning twist.',
        'Collapsing heavily sideways onto a tight lower waist just so lower fingertips touch the mat in Triangle Pose.',
        'Repeating twists while seated slumped back on a rounded tailbone instead of sitting elevated tall on a blanket.',
      ],
      reference:
        'Neumann, D., thoracic vs. lumbar rotational range data; Kaminoff & Matthews Yoga Anatomy; evidence-based clarification separating spinal mobility from detox claims.',
    },
    {
      num: 10,
      title: 'Application of Anatomy in Asanas (Translating Anatomical Knowledge into Clear Verbal Cues, Safe Modifications, and Injury Prevention Across Key Poses)',
      sanskritTerm: 'Asana-Sharira-Prayoga (Cueing From Science)',
      duration: '18 mins study',
      coreConcept:
        'Here all of Chapter 6 converges right onto the live teaching mat. Knowledge of bones, joints, planes, spinal curves, and muscle pairs matters ultimately because it transforms how you cue real human beings in Tadasana, Downward Dog, Warriors, Triangle, Cobra, Bridge, and Seated Folds—spotting risks quietly, picking the exact right prop immediately, and speaking simple, plain-English cues that feel effortlessly safe and illuminating.',
      keyPrinciples:
        'Use the repeatable 4-Step Applied Anatomy Cueing Formula for any posture: (1) Base & Grounding (skeletal foundation & BoS) -> (2) Primary Joint Safety (protect knees, wrists, lumbar, or neck) -> (3) Muscular Action & Breath (active sthira + smooth inhale/exhale) -> (4) Smart Prop / Modification (instant individualized access). Never force a shape onto a body; adapt angles, lever lengths, gravity, and prop height gracefully so the purpose of the pose lands safely inside every unique anatomy.',
      classroomApplication: [
        'Tadasana (Mountain): Base = tripod feet hip-width for stability; Safety = micro-soft knees (no locked hyperextension); Action/Breath = gently tone thighs, neutral pelvis, natural curves, crown tall, soft jaw; Modification = widen feet slightly or rest lightly near wall for dizziness/seniors.',
        'Adho Mukha Svanasana (Downward Dog): Base = broad splayed palms pressing finger mounds evenly to unload wrists; Safety = bend knees generously so pelvis tilts forward and spine lengthens neutrally rather than rounding; Action/Breath = press mat gently away with broad shoulders, head relaxed between arms; Modification = hands elevated on blocks/wall/chair or gentle Tabletop/Child\'s Pose for sensitive wrists/blood pressure.',
        'Virabhadrasana II (Warrior II): Base = comfortable long wide stride ("train tracks" stability); Safety = front knee stacked calmly near ankle tracking over middle toes (never rolling inward); Action/Breath = outer back foot grounded actively, vertical neutral spine over pelvis, relaxed gaze past front fingertips; Modification = shorten stance, rest hands softly on hips, or sit on sturdy chair edge.',
        'Bhujangasana (Cobra) & Setu Bandhasana (Bridge): Base = tops of feet/pelvis (Cobra) or parallel feet hip-width (Bridge); Safety = distribute extension smoothly across mid-back, avoid jamming neck backward or turning head sideways in Bridge!; Action/Breath = lengthen first, soft glutes/back-body tone without pinching lumbar, smooth steady breath; Modification = low forearm Sphinx (Cobra) or block-supported Bridge rest.',
      ],
      instructorTakeaways: [
        'When you master applied anatomy across 8–10 cornerstone poses, you automatically gain safe teaching instincts for 100 others.',
        'Props are engineering solutions: raising the floor closer with a block saves more wrists, knees, and spines than any harsh correction ever could.',
        'Keep one calm motto alive inside every room: "Protect the spine, track the knee, keep the neck long, soften the shoulders, and trust the breath."',
        'Pair steady anatomical study with deep humility—every human body on your mat has something new to teach you.',
      ],
      commonPitfalls: [
        'Memorizing anatomical jargon solely for an exam while forgetting to apply simple knee, wrist, or neck cues during live teaching.',
        'Offering identical cookie-cutter cues to a stiff 68-year-old and a hypermobile 20-year-old gymnast standing side by side.',
        'Overlooking sudden sharp joint pain, tingling numbness, or dizziness—always stop, adjust, and refer to licensed healthcare care when symptoms persist.',
      ],
      reference:
        'Kaminoff & Matthews Yoga Anatomy; Long, R., Key Poses of Yoga; Common Yoga Protocol core alignment & modification matrix; YCB Level 1 practical cueing rubric.',
    },
  ]),
};
