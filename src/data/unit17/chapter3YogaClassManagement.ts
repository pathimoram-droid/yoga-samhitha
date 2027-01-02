import type { SyllabusChapter } from '../syllabusData';
import { makeUnit17Topics } from './helpers';

export const UNIT_17_CHAPTER_3: SyllabusChapter = {
  id: 'u17-c3',
  slug: 'yoga-class-management',
  chapterCode: 'Chapter 3',
  title: 'Yoga Class Management',
  topics: makeUnit17Topics(3, [
    {
      num: 1,
      title: 'What is a Yoga Class? (Structured Learning Space Integrating Body, Breath, Awareness, and Community)',
      sanskritTerm: 'Yoga-Kaksha (Structured Contemplative Space)',
      duration: '15 mins study',
      coreConcept:
        'A yoga class is far more than an empty room with rubber mats laid in neat rows; it is a deliberately curated learning environment designed to calm nervous systems, invite safe physical exploration, refine breathing, and cultivate quiet human community. Good class management ensures that the invisible logistics—acoustics, sightlines, pacing, transitions, emotional tone, inclusivity, and timekeeping—work so smoothly that students simply relax into the practice without worrying about what comes next.',
      keyPrinciples:
        'Four interlocking layers define a well-managed yoga class: (1) Physical Container—clean floor, safe spacing, comfortable ventilation, lighting, and accessible props (blocks, straps, bolsters, blankets, sturdy chairs); (2) Temporal Arc—a coherent rhythmic journey moving from arrival and centering through warm-up, active core practice, cooling counter-poses, relaxation, breathwork, and mindful closure; (3) Psychological Climate—an atmosphere of warm hospitality free of judgment, sarcasm, loud competition, or rushing; and (4) Community Cohesion—subtle shared rhythm where breathing and moving calmly side by side reminds individuals they belong to something steadier than daily busyness.',
      classroomApplication: [
        'Treat the entire 60-minute window as a seamless arc: arrival greeting (calm tone before minute zero), opening centering (3–5 min), preparation & warm-up (8–10 min), core postures & peak (25–30 min), cool-down & counter-poses (5–7 min), Shavasana/relaxation (6–8 min), pranayama/closing (5 min).',
        'Establish two or three simple, kind class norms quietly on day one: silence phones inside the room, move within pain-free range, and rest in Balasana or Shavasana anytime without waiting for permission.',
        'Arrange mats with at least an arm-span buffer laterally and staggered rows (brick pattern) so back-row students have clear sightlines straight between front-row shoulders.',
        'Balance steady structure with human warmth: acknowledge a heavy rainy morning or stressful workday softly at opening before inviting everyone to arrive.',
      ],
      instructorTakeaways: [
        'When class management is invisible and smooth, students feel held safely—freeing their attention completely for breath and sensation.',
        'Think of yourself as a calm host welcoming guests into a quiet living room rather than a drill sergeant commanding recruits.',
        'Consistent rhythms across weeks lower beginner anxiety and help nervous systems drop into calm faster each session.',
        'A respectful, orderly container allows sincere depth to happen naturally.',
      ],
      commonPitfalls: [
        'Cramming too many unrelated movements into a single session until the room feels rushed, noisy, and breathless.',
        'Allowing disruptive phone chatter, clattering late entries mid-Shavasana, or aggressive mat competition to go gently unaddressed.',
        'Neglecting lighting, temperature, or spacing so students bump wrists or squint straight into harsh overhead bulbs during relaxation.',
      ],
      reference:
        'Kaivalyadhama / MDNIY Yoga Class Organization guidelines; Common Yoga Protocol session structure; adult group-facilitation best practices.',
    },
    {
      num: 2,
      title: 'How to Start a Yoga Class (Centering, Prayer/Intention Setting, Breath Awareness, and Establishing a Calm Atmosphere)',
      sanskritTerm: 'Prarambha-Vidhi (Opening & Centering)',
      duration: '15 mins study',
      coreConcept:
        'The first three to five minutes determine the emotional and physiological tone of an entire yoga session. Students rarely arrive serene; they walk in carrying traffic stress, hurried errands, unread messages, aching backs, or racing thoughts. A skillful opening acts like a gentle landing strip—guiding scattered outward attention softly inward toward posture, breath, shared intention (sankalpa), and respectful calm before demanding a single strenuous stretch.',
      keyPrinciples:
        'An effective opening weaves four short, predictable elements (total 3–5 minutes): (1) Grounded Posture Setup—comfortable cross-legged seat on a folded blanket, kneeling, or sturdy chair with a neutral spine and soft shoulders; (2) Environmental & Mental Pause—inviting eyes to close softly or gaze down toward the floor while releasing jaw, brow, and tongue; (3) Natural Breath Awareness—feeling three to five effortless inhales and exhales at the nostrils or belly without forcing depth, letting heart rate slow naturally; and (4) Optional Invocation or Theme/Intention—either a traditional universal peace chant (such as three soft rounds of Om or Om Saha Navavatu) OR a warm, inclusive, non-sectarian intention (for example, "steady effort paired with gentle kindness"). Always make vocal chanting warmly optional so every faith and secular background feels genuinely respected.',
      classroomApplication: [
        'Sample 4-minute opening script: Minute 1 — greet warmly, ask briefly about any new discomfort or low energy today, settle onto props. Minute 2 — lower gaze, unclench jaw, feel sit-bones heavy and crown tall. Minute 3 — notice natural breath arriving and departing across the ribcage and belly. Minute 4 — offer three soft optional Om hums (or quiet breathing) and share one plain intention ("today we move at the pace of steady breath").',
        'Avoid immediately turning off all lights to pitch darkness at the start if newcomers are still settling props—dim gently only after everyone feels safely seated.',
        'Lower your own vocal volume slightly on the very first sentence; a calm, hushed start naturally pulls side chatter down without asking harshly for silence.',
        'For corporate or hospital rooms where Sanskrit chants may feel unfamiliar, use an effortless secular breath-pause and one universal intention ("calm focus and ease").',
      ],
      instructorTakeaways: [
        'A calm opening turns strangers rushing off the street into an attentive, cohesive learning community in under four minutes.',
        'Never skip centering just because the clock is tight—even ninety quiet seconds beats leaping straight into Jumping Jacks or fast Lunges.',
        'Making chants warmly optional honors both classical heritage and inclusive pluralism simultaneously.',
        'Notice how your own breath leads the opening: take one full calm exhale yourself before speaking word one.',
      ],
      commonPitfalls: [
        'Starting abruptly with sharp physical commands while students are still rolling out mats or catching their breath.',
        'Opening with a gloomy ten-minute lecture or awkward personal news that drains energy before practice begins.',
        'Pressuring hesitant newcomers to chant aloud or closing eyes tightly if they feel uncomfortable (always allow soft downward gaze).',
      ],
      reference:
        'Taittiriya Upanishad Shanti Mantra (Saha Navavatu); Common Yoga Protocol Opening Prayer (Samgachhadhvam); trauma-informed inclusive opening practices.',
    },
    {
      num: 3,
      title: 'Pre-Class Preparations (Space Ventilation, Lighting, Mat Arrangement, Prop Readiness, Teacher Self-Preparation, and Student Check-In)',
      sanskritTerm: 'Purva-Tayari (Readiness & Saucha)',
      duration: '16 mins study',
      coreConcept:
        'Exceptional yoga classes begin quietly fifteen to twenty minutes before the scheduled start time. Thorough pre-class preparation embodies Saucha (cleanliness and order) and Ahimsa (preventing avoidable harm). When room air is fresh, props are neatly accessible, the teacher has reviewed the sequence calmly, and new students are greeted personally at the door, the entire session glides effortlessly.',
      keyPrinciples:
        'Complete readiness covers a practical six-point checklist: (1) Space & Air Quality—clean, swept, dust-free floor, gentle cross-ventilation (avoid freezing drafts directly across necks during Shavasana), comfortable moderate temperature (neither overly frigid nor stifling unless specifically offering a properly supervised heated style); (2) Lighting & Acoustics—soft natural or warm indirect lamps instead of harsh overhead glare; quiet fan settings; soft chimes or steady phone airplane mode; (3) Mat Arrangement—clear walkways, balanced staggered spacing, unobstructed emergency exits, and clear front sightline for the instructor; (4) Prop Readiness—clean blocks, cotton straps, neatly folded blankets, bolsters, and a couple of sturdy armless chairs placed visibly near entry so everyone can pick them casually without embarrassment; (5) Teacher Self-Preparation—fresh comfortable attire allowing clear joint lines, minimal jangling jewelry, strong breath/vocal hydration, light stomach (avoiding heavy meals right before demoing), lesson plan glanced over calmly; and (6) Warm Student Check-In—standing near the welcome zone to greet arrivals by name, collect quick intake notes from newcomers, and ask discreetly about injuries, blood pressure, recent surgery, or pregnancy.',
      classroomApplication: [
        'Arrive 15–20 minutes early every time; complete the room sweep (floor, ventilation, exits, lighting, props) first so the final 10 minutes are calm for welcoming students.',
        'Place a small discreet prop basket right by the front corner labeled cleanly (or invite verbally: "grab two blocks and a folded blanket on your way in—they make every pose kinder").',
        'Ask newcomers one brief discreet question while everyone unrolls mats: "Any injuries, sensitive knees, neck discomfort, dizziness, or recent changes I should keep in mind today?" Listen quietly and remember key modifications.',
        'Keep a small emergency kit accessible inside the studio (clean first-aid basics, water access, emergency contacts, charged phone in silent desk drawer outside practice view).',
      ],
      instructorTakeaways: [
        'Ten calm minutes of preparation prevent ninety percent of mid-class stress, prop scrambles, and avoidable safety lapses.',
        'Neat prop staging removes stigma—when blocks and blankets wait cleanly alongside every mat, even athletic students use them happily.',
        'Personal greeting builds loyalty faster than fancy marketing; students stay where they feel warmly noticed.',
        'A light, calm, hydrated teacher projects immediate grounded authority.',
      ],
      commonPitfalls: [
        'Sprinting into the room two minutes past the start time with wrinkled clothes, searching for missing blocks while students wait awkwardly.',
        'Teaching in heavy fragrance/incense smoke without checking for asthma, migraines, or respiratory allergies in the group.',
        'Placing overhead glare lights straight over supine Shavasana eyes or leaving slippery damp mop residue on tiled floors.',
      ],
      reference:
        'Patanjali, Yoga Sutras 2.40 (Saucha); studio health-and-safety checklists; YCB Yoga Protocol Instructor classroom-readiness standards.',
    },
    {
      num: 4,
      title: 'Time Management in a Yoga Class (Balancing Opening, Warm-Up, Peak Sequence, Cool-Down, Pranayama, and Shavasana Without Rushing)',
      sanskritTerm: 'Samaya-Prabandhana (Paced Session Architecture)',
      duration: '16 mins study',
      coreConcept:
        'Time is one of the quietest signs of instructor mastery. Many earnest new teachers spend twenty-five minutes rambling through warm-ups, squeeze a rushed core sequence, panic when the clock jumps ahead, and shave Shavasana down to ninety frantic seconds—leaving students wired and unsatisfied. Thoughtful time management protects every essential layer of yoga proportionally while keeping transitions serene, unhurried, and reliably punctual.',
      keyPrinciples:
        'Use reliable percentage pacing that scales cleanly to any class length (30, 45, 60, or 90 minutes): (1) Opening & Centering: ~7–10% (e.g., 4–5 min of 60 min); (2) Warm-Up & Joint Loosening: ~15% (8–10 min); (3) Main Asana Arc (Standing/Core/Seated/Prone/Supine): ~45–50% (25–30 min); (4) Cool-Down & Counter-Poses: ~10% (5–6 min); (5) Shavasana / Guided Relaxation: ~10–12% (6–8 min); and (6) Pranayama / Short Meditation / Closing: ~8–10% (5–6 min). Build a 2–3 minute "buffer cushion" inside your flexible middle section (e.g., trimming 2 Surya Namaskara rounds or 1 optional balancing pose if arrivals took longer) so you never steal time from cool-down, Shavasana, or ending on time.',
      classroomApplication: [
        'Place a large, silent analog clock or subtle tablet timer cleanly on the floor near your front edge (facing only you, never distracting students) and write 3 anchor timestamps on a discreet index card: "Warm-up done by :14 | Peak done by :40 | Down on back by :46."',
        'Protect Shavasana fiercely: if you notice at minute :47 that you planned one extra seated twist, gracefully skip that bonus twist and guide everyone straight onto their backs.',
        'Monitor symmetry carefully: count breaths aloud or silently with calm consistency so left and right sides receive equal durations rather than rushing side two.',
        'Keep closing Q&A outside official finish time ("we will close peacefully right at 7:00; I am happy to stay ten extra minutes for anyone with questions").',
      ],
      instructorTakeaways: [
        'Never sacrifice Shavasana or cool-down to squeeze in one extra fancy posture—relaxation is where the whole practice integrates.',
        'Three soft checkpoint times keep you relaxed and present; no frantic clock-glancing every ninety seconds.',
        'Starting on time honors punctual students; ending on time honors everyone\'s real-world family and work commitments.',
        'Trim from the middle when behind schedule—never from the landing strip.',
      ],
      commonPitfalls: [
        'Opening five minutes late because of chatting, then punishing the rest of the class by running late or rushing breathwork.',
        'Holding the right side of a lunging pose for two minutes while chatting, then rushing the left side in twenty seconds.',
        'Ending a 60-minute class with students jumping straight from intense backbends into car keys with zero integration rest.',
      ],
      reference:
        'Common Yoga Protocol standardized timing; YCB practical micro-teaching time-allocation rubric; proportional lesson-pacing frameworks.',
    },
    {
      num: 5,
      title: 'Managing a Beginner Yoga Class (Foundational Pacing, Clear Demonstrations, Confidence-Building, and Safe Modifications)',
      sanskritTerm: 'Prarambhika-Kaksha (Beginner Pedagogy)',
      duration: '17 mins study',
      coreConcept:
        'Teaching beginners is the highest honor—and one of the most delicate arts—in yoga. A newcomer walking into their very first class often feels stiff, self-conscious, uncertain of unfamiliar Sanskrit words, and quietly worried about looking foolish or getting hurt. Managing a beginner class warmly means stripping away intimidation, slowing down deliberately, offering crystal-clear demonstrations, normalizing props, and sending every learner home thinking "I can actually do this—and I feel wonderful."',
      keyPrinciples:
        'Five supportive principles make beginner classes thrive: (1) Zero Assumed Vocabulary—pair every Sanskrit term calmly with plain language ("Balasana, Child\'s Pose — a quiet kneeling rest") and explain basic props before using them; (2) Generous Time for Setup—build shapes slowly from feet upward, allowing time to adjust blocks, blankets, and straps without rushing; (3) Simple, High-Safety Foundations—choose stable, forgiving postures (Tadasana, Cat-Cow, gentle Warrior I/II, Trikonasana with block, Bridge, Seated Twist, Supine Knee-to-Chest) before balances, deep backbends, or strong inversions; (4) Normalized Rest & Options—treat knees-down planks, bent-knee forward folds, and mid-class Child\'s Pose as smart, skilled choices—never concessions; and (5) Encouraging Feedback—notice and celebrate small wins ("feel how steady your breath sounded in that balance!") rather than spotlighting wobbles or stiffness.',
      classroomApplication: [
        'Open a beginner session explicitly relieving pressure: "Flexibility is never a prerequisite for yoga—breathing and showing up are enough. Every posture has simple options; pick whichever lets your breath stay smooth."',
        'Limit total postures in a 60-minute beginner class to roughly 10–14 accessible shapes held gently for 3–5 calm breaths, repeating key patterns twice so learners build quick confidence.',
        'Demonstrate key transitions slowly from a clear side angle first (for example, stepping back cleanly from Uttanasana into a low lunge with knees padded on a blanket).',
        'Offer brief, warm reassurance mid-balance ("a soft wobble just means your ankle stabilizers are waking up and getting stronger—touch a toe or wall lightly anytime").',
      ],
      instructorTakeaways: [
        'Beginners teach you clarity faster than any advanced cohort ever will—if you can explain a pose cleanly to a nervous newcomer, you truly understand it.',
        'A student\'s first three yoga classes often decide whether they build a lifelong wellness habit or quit permanently—guard those early moments with kindness.',
        'Simple repetitions feel wonderfully empowering to beginners, never boring.',
        'Warm hospitality + safe basics + zero ego = lifelong students.',
      ],
      commonPitfalls: [
        'Rattling off Sanskrit names at fast flow speed ("Vinyasa to Chaturanga, Urdhva Mukha, Adho Mukha, jump through!") while newcomers stare frozen in panic.',
        'Skipping prop introductions, causing stiff beginners to hunch painfully toward the floor out of embarrassment.',
        'Loading a beginner class with intense inversions, forced lotus knees, or advanced backbends to prove the instructor\'s skill.',
      ],
      reference:
        'Common Yoga Protocol beginner progression; motor-learning novice-stage guidance; YCB Level 1 beginner group instruction standards.',
    },
    {
      num: 6,
      title: 'Managing an Intermediate Yoga Class (Deepening Alignment, Longer Holds, Breath-Movement Integration, and Progressive Variations)',
      sanskritTerm: 'Madhyama-Kaksha (Intermediate Progression)',
      duration: '16 mins study',
      coreConcept:
        'Intermediate students already understand basic posture names, know how to breathe nasally during gentle movement, and move comfortably across standard transitions. At this exciting stage, the classroom goal shifts from basic orientation toward deeper precision, steadier holds, seamless breath-movement flow (vinyasa), subtler internal cues, progressive challenges (such as gentle bandha awareness or mild exhale lengthening), and stronger self-responsibility.',
      keyPrinciples:
        'Effective intermediate management balances challenge with maturity: (1) Refined Internal Alignment—layering subtle cues beyond basic foot placement (for example, pelvic tilt awareness, scapular stability, rib-cage stacking, and opposing lines of energy); (2) Sustained Steadiness (Sthira Sukham)—gradually extending comfortable holds from 4 breaths toward 6–10 calm breaths, inviting students to observe subtle mental restlessness without fidgeting or collapsing posture; (3) Coherent Peak-Pose Progression—organizing warm-ups intelligently around one clear anatomical family (for example, opening shoulders and thoracic spine progressively toward Camel or gentle Dhanurasana prep); (4) Controlled Transitions—emphasizing slow, core-supported entries and silent exits rather than sloppy hopping or collapsing; and (5) Subtle Breath & Energy Practices—introducing safe, balanced pranayama (Nadi Shodhana without strain, Bhramari, gentle Ujjayi if appropriate) plus brief seated stillness.',
      classroomApplication: [
        'Design a thematic 60-minute class centered on one biomechanical concept (like thoracic extension or hip stability), letting students notice how early floor drills pay off directly inside the peak shape.',
        'Use faded cueing strategically: give crisp alignment cues on the first round, then pause silently for 4 full breaths on the hold so students listen deeply to internal stability.',
        'Offer layered variations cleanly ("stay solidly in Low Lunge with hands on blocks, lift into High Crescent for extra strength, or add an optional gentle twist if your lower back feels spacious").',
        'Check breath quality constantly across longer holds—if faces turn red or breaths grow clipped during Chair or Boat Pose, remind the room warmly to soften intensity back one notch.',
      ],
      instructorTakeaways: [
        'Intermediate teaching is less about adding circus tricks and far more about deepening stillness, precision, and intelligent breath inside familiar postures.',
        'Encourage students to notice how they hold a pose mentally—patience and soft jaws matter just as much as hip depth.',
        'Thoughtful sequencing makes harder variations feel surprisingly safe and earned.',
        'Continue honoring resting options warmly; even intermediate learners arrive tired or sore some days.',
      ],
      commonPitfalls: [
        'Equating "intermediate" solely with louder sweat and faster exhausting speed rather than deeper internal awareness.',
        'Skipping preparatory drills and jumping abruptly into demanding twists, backbends, or arm balances.',
        'Neglecting subtle check-ins because regulars "look like they know what they are doing"—over-confident intermediates often tweak shoulders quietly from habit.',
      ],
      reference:
        'Vinyasa Krama sequencing principles; Iyengar intermediate precision pedagogy; Patanjali, Yoga Sutras 2.46–2.48 (effortless steadiness).',
    },
    {
      num: 7,
      title: 'Managing an Advanced Yoga Class (Refining Subtle Awareness, Complex Transitions, Sustained Focus, and Managing Ego/Injury Risk)',
      sanskritTerm: 'Uchcha-Kaksha (Advanced Practice Stewardship)',
      duration: '17 mins study',
      coreConcept:
        'Ironically, advanced yoga rooms often carry higher risk of silent ego strain and repetitive-use injury than beginner classes—precisely because seasoned practitioners can push past early warning discomfort using sheer willpower and flexibility. Managing an advanced class requires grounded instructor maturity: guiding subtle energetics, refined transitions, longer meditative holds, and classic breath/bandha inquiry while gently anchoring the room in ahimsa, humility, joint longevity, and non-competitiveness.',
      keyPrinciples:
        'Four mature priorities govern advanced class stewardship: (1) Thorough Progressive Readiness—devoting serious, intelligent warm-up time specifically to wrists, rotator cuffs, hip capsules, thoracic spine, and deep core before touching peak inversions, deep backbends, or arm balances; (2) Subtlety Over Spectacle—reframing "advanced" authentically: slower quiet breath, impeccable joint integrity, zero face tension, effortless unhurried transitions, deeper pratyahara, and prolonged calm meditation; (3) Ego Management & Ahimsa—actively disarming side-by-side comparison and "pushing past sharp pain," praising calm restraint and smart prop usage equally alongside challenging shapes; and (4) Realistic Scope & Safety—offering safe wall setups, clear bail-out guidance before any inversion, generous counter-poses, and honest cautions for cervical spine, wrist ligaments, and uncontrolled blood pressure.',
      classroomApplication: [
        'Before teaching any balance or inversion prep (like Crow or supported Shoulderstand/Headstand alternatives), demonstrate the safe controlled exit/bail-out first and verify clear wall/mat spacing around every student.',
        'Balance flexibility with active end-range strength (for example, pairing passive hip openers with active isometric stabilization) so hypermobile students protect ligaments over decades.',
        'Integrate longer silent pranayama or seated meditative stillness (10–15 minutes at the end) so the "advanced" practice truly matures beyond acrobatic shapes.',
        'Use calm, reflective language honoring restraint: "If your ego wants deeper depth today but your knee whispers caution, choosing the simpler variation is the most advanced yoga in this room."',
      ],
      instructorTakeaways: [
        'True advancement in yoga is measured by depth of awareness, steadiness of breath, and absence of ego—never extreme joint angles.',
        'Strong, calm instructors protect hypermobile regulars from wearing out hips, hamstrings, and lumbar spines.',
        'Never feel pressured to prove yourself by inventing risky transitions; deep refinement of classic postures stays endlessly rich.',
        'Teach longevity—help dedicated practitioners still move joyfully at eighty.',
      ],
      commonPitfalls: [
        'Rewarding extreme pushing with gushing praise while ignoring trembling wrists, compressed necks, or held breath.',
        'Attempting unsupervised advanced inversions or extreme breath retentions in crowded drop-in rooms without clear readiness checks.',
        'Letting a competitive circus atmosphere erode quiet contemplative depth and mutual humility.',
      ],
      reference:
        'Hatha Yoga Pradipika 2.15–2.16 (gradual taming of breath without force); Cramer, H., et al., injury-prevention insights in advanced yoga; Patanjali, Yoga Sutras 1.14 & 2.47.',
    },
    {
      num: 8,
      title: 'Managing a Group Yoga Class (Room Positioning, Sightlines, Mixed-Ability Cueing, Inclusivity, and Collective Energy)',
      sanskritTerm: 'Samuha-Prabandhana (Group Dynamics & Equity)',
      duration: '16 mins study',
      coreConcept:
        'Real-world group classes—whether inside community halls, parks, apartments, universities, or gyms—rarely arrive sorted neatly by flexibility or age. A single Tuesday morning room might hold a stiff 65-year-old retiree, an energetic 22-year-old runner, a recovering parent returning after months away, and a brand-new visitor. Skilled group management orchestrates sightlines, voice reach, multi-level cueing, prop equity, and warm collective energy so every single person leaves feeling seen, safe, and included.',
      keyPrinciples:
        'Five core strategies keep mixed groups thriving effortlessly: (1) Strategic Room Positioning & Sightlines—stagger mats cleanly; stand along open front-diagonal or central aisle lines where every corner sees you and no one sits entirely hidden behind tall neighbors; (2) Layered "Tiered" Cueing—present every main pose smoothly as a menu rather than a hurdle: Base Option (accessible/supported) -> Standard Option -> Optional Deeper Exploration; (3) Balanced Perimeter Scanning—sweep attention evenly across back rows, corners, and quieter sides so the room never tilts exclusively toward front-row extroverts; (4) Unified Breath Tempo—anchor the collective energy with calm, steady group breathing rather than speeding up to chase the fastest mover; and (5) Inclusive Social Tone—celebrate diverse bodies, ages, genders, and prop choices warmly so newcomers feel immediate belonging.',
      classroomApplication: [
        'In a 20-person room, try the semi-circle or staggered brick layout so even back-corner students enjoy an unobstructed window to your demonstrations.',
        'Use inclusive layered cues naturally: "Option one: keep your back knee softly padded on a blanket; option two: tuck back toes and lift the knee into a high lunge; option three: sweep arms higher if balance feels rock-steady today."',
        'Walk softly through wide aisles during slow holds to project voice clearly to back rows without crowding narrow gaps or bumping outstretched toes.',
        'If a latecomer arrives quietly after opening, make calm welcoming eye contact, nod gently toward an open back mat, and invite them to settle softly for two breaths before joining the flow.',
      ],
      instructorTakeaways: [
        'Your slowest safe tempo unites the whole room far better than rushing after the fastest two regulars.',
        'Clear sightlines and warm corner eye contact prevent shy beginners from feeling invisible or left behind.',
        'Framing modifications as equal "options" removes hierarchy from mixed-ability rooms immediately.',
        'Shared quiet breathing transforms a room of strangers into a supportive, grounded community.',
      ],
      commonPitfalls: [
        'Teaching exclusively to the front center two mats while back-row learners squint and guess left from right.',
        'Turning sideways in ways that permanently block one half of the room during demos.',
        'Publicly scolding a quiet late arrival or spotlighting a student\'s stiffness loudly in front of twenty peers.',
      ],
      reference:
        'Universal Design for Learning applied to movement groups; MDNIY group classroom management principles; inclusive community-yoga facilitation standards.',
    },
    {
      num: 9,
      title: 'Managing an Online Yoga Class (Camera Framing, Audio Clarity, Lighting, Verbal Precision, Remote Observation, and Home-Safety Guidelines)',
      sanskritTerm: 'Antarjala Kaksha-Prabandhana (Virtual Teaching Craft)',
      duration: '17 mins study',
      coreConcept:
        'Live online classes bridge cities, mobility limits, busy work schedules, and continents—yet teaching cleanly through a camera lens demands its own crisp craft. Because students view you on flat laptop or phone screens and you cannot offer hands-on assistance or walk around their mats, camera framing, audio clarity, lighting, crystal-clear verbal precision, warm remote presence, and proactive home-safety checklists become the bedrock of quality virtual instruction.',
      keyPrinciples:
        'Six technical and pedagogical habits elevate online classes instantly: (1) Full-Body Camera Framing—place the camera horizontally at approximately hip/mid-torso height (roughly 2.5–3.5 meters back depending on lens) so your entire body from fingertips raised overhead down to resting toes remains cleanly inside the frame equally during standing and supine poses; (2) Crisp Audio Priority—good sound matters even more than 4K video; use a reliable wireless clip/lapel mic or headset, mute incoming student microphones after greeting to stop echoes, and turn off noisy fans/alerts; (3) Clean Lighting & Contrasting Background—face a soft window or diffused front lamp (never sit silhouetted against a bright window behind you) against an uncluttered calm wall wearing clothing contrasting cleanly with your mat; (4) Sharp Verbal Cueing & Clear Orientation—assume students may look away toward their mat or listen on a tiny screen, so pair left/right cues cleanly with clear anatomical actions and gentle reminders not to crane their necks toward screens mid-pose; (5) Warm Remote Observation—pin "gallery view" cleanly on a larger monitor when comfortable; respect optional camera privacy while transparently noting you can only offer visual feedback to visible practitioners; and (6) Proactive Home-Safety Check—ask students to clear furniture edges, avoid slippery socks on bare tile, keep water/blankets/blocks/wall/chair close by, and keep phone volume reachable.',
      classroomApplication: [
        'Run a 5-minute pre-class tech check: confirm landscape framing (standing arms up + lying flat), test microphone clarity with a whisper and normal cue voice, close noisy laptop tabs, silence desktop notifications, and plug into reliable power.',
        'Open online doors 5 minutes early for warm greetings—just like chatting softly in a real studio lobby—before muting all participants kindly (keeping option to unmute/chat for urgent questions).',
        'Angle your mat slightly diagonally (30–45 degrees) or keep a second clean side-angle flow pause during spinal poses so flat video still clearly shows straight back length and knee stacking.',
        'Remind students before Savasana: "Dim your screen or turn slightly away if bright light feels harsh; I will chime gently and raise my voice softly when it is time to return—no need to peek up at the monitor."',
      ],
      instructorTakeaways: [
        'Clear audio + full-body lighting instantly feel more professional and calming than expensive decorations.',
        'Virtual teaching sharpens your verbal cueing faster than almost anything else—clarity carries straight into your in-person rooms too.',
        'Always lead moderate, lower-risk, clearly visible sequences online rather than pushing precarious unsupported balances.',
        'Warm greetings by name at start and close dissolve screen distance effortlessly.',
      ],
      commonPitfalls: [
        'Sitting backlit directly in front of a sunny window so students only see a dark shadow silhouette.',
        'Letting camera crop off raised hands or floor feet, leaving beginners guessing alignment.',
        'Using muffled laptop speakers in echoey rooms, forgetting to mute barking/echo lines, or starting intense poses while looking down reading tiny chat boxes.',
      ],
      reference:
        'Virtual mind-body pedagogy guidelines (post-2020 best practices); YCB & international online teaching safety checklists; basic home-practice risk-prevention guidance.',
    },
    {
      num: 10,
      title: 'How to Conclude a Yoga Class (Gradual Transition from Shavasana, Closing Reflection/Chant, Q&A, and Mindful Exit)',
      sanskritTerm: 'Samapana-Vidhi (Mindful Closing & Integration)',
      duration: '15 mins study',
      coreConcept:
        'The ending of a yoga class leaves the deepest lasting imprint—just like the serene final chord of a raga lingering inside a quiet hall. Students who awaken gently from Shavasana, pause in quiet gratitude, reconnect calmly with breath and intention, and leave at an unhurried pace carry yoga\'s steadiness straight into the rest of their day. Rushing or snapping abruptly out of relaxation breaks the exact calm you spent an hour cultivating.',
      keyPrinciples:
        'A polished closing follows five gentle, unhurried stages (3–5 minutes total after Shavasana): (1) Soft Sensory Awakening—gentle chime or soft voice first, inviting small awareness of room sounds, natural deepening inhale, tiny wiggles of fingers and toes, and a soft overhead stretch only when ready; (2) Mindful Fetal Roll & Seated Return—guiding students to roll smoothly onto one side (resting a brief moment with eyes softly closed to stabilize blood pressure and avoid dizziness) before pressing up softly using hands to a comfortable seated posture; (3) Brief Integration / Silent Reflection—two quiet breaths noticing how body and mind feel right now compared to arrival—anchoring the mind-body shift consciously; (4) Optional Peace Invocation & Gratitude—such as one gentle Om + Shanti Shanti Shanti or "Lokah Samastah Sukhino Bhavantu" (offering quiet silent listening equally), plus thanking oneself and the room warmly; and (5) Calm Post-Class Hospitality & Q&A—opening eyes softly to gentle light, reminding students to hydrate and fold props kindly, and remaining available calmly for 5–10 minutes afterward for individual questions.',
      classroomApplication: [
        'Keep lights dimmed and voice low throughout reawakening; count softly from silence to subtle movement so no one jumps upright startled.',
        'Include the classic safety cue every time: "Roll calmly onto your right or most comfortable side, pause for two full breaths cradling your head, and press down with your top palm to rise smoothly—letting the head come up last."',
        'Offer a simple takeaway prompt before bowing: "Choose one small thing from this hour—one calm exhale before answering a message, or softer shoulders while driving—to carry gently through your afternoon."',
        'Close cleanly on schedule so busy students slip out peacefully without feeling rushed or guilty, while interested learners linger softly to ask about props or home practice.',
      ],
      instructorTakeaways: [
        'People remember the first three minutes and the final five minutes most vividly—make your closing serene, unhurried, and heartfelt.',
        'The side-roll pause prevents sudden orthostatic dizziness, especially for elders, pregnant students, or anyone with low blood pressure.',
        'Closing reflection connects mat practice quietly back to daily living.',
        'End with quiet humility and gratitude every single time—never loud applause or rushed sales pitches shattering Shavasana peace.',
      ],
      commonPitfalls: [
        'Snapping overhead bright lights straight on and clapping loudly while students are still lying in quiet stillness.',
        'Shouting rapid studio promotions, package discounts, or Instagram plugs right after "Om Shantih."',
        'Leaving the room immediately before students fully sit up, missing anyone feeling lightheaded or needing a quick kind word.',
      ],
      reference:
        'Common Yoga Protocol Closing Prayer (Sarve Bhavantu Sukhinah); Taittiriya Upanishad peace closing traditions; Shavasana recovery safety guidelines.',
    },
  ]),
};
