import type { SyllabusChapter } from '../syllabusData';
import { makeUnit15Topics } from './helpers';

export const UNIT_15_CHAPTER_1: SyllabusChapter = {
  id: 'u15-c1',
  slug: 'introduction-to-yoga-scriptures',
  chapterCode: 'Chapter 1',
  title: 'Introduction to Yoga Scriptures',
  topics: makeUnit15Topics(1, [
    {
      num: 1,
      title: 'What are Yoga Scriptures?',
      sanskritTerm: 'Yoga Shastras',
      duration: '14 mins study',
      coreContext:
        'Shastra derives from the Sanskrit root shas ("to instruct, govern, guide, refine") with the suffix tra (instrument), denoting an authoritative body of systematic knowledge that trains understanding and conduct. Yoga Shastras are the classical Sanskrit and regional-language texts composed across centuries to articulate the philosophy, ethics, contemplative methods, subtle-body symbolism, postures, breathwork, and liberating aims of Yoga.',
      keyTeachings:
        'Rather than belonging to a single book written by one author, Yoga literature spans vast interconnected genres: Vedic hymns, Upanishadic dialogues, Epic syntheses (such as the Bhagavad Gita and Mokshadharma), terse philosophical Sutras (Patanjali), classical Commentaries (Bhashyas), Agamas/Tantras, medieval Hatha manuals (Hatha Yoga Pradipika, Gheranda Samhita, Shiva Samhita), and devotional Bhakti literature. Each genre speaks to a distinct stage of Yoga’s long historical flowering.',
      evolutionTransmission: [
        'Early contemplative roots in Vedic hymns and Upanishads planted themes of breath (prana), discipline (tapas), inner awareness, and liberation before formal technical "systems" existed.',
        'Sutra and Epic eras condensed philosophical insight into aphoristic, memorizable manuals accessible to students in living lineages.',
        'Medieval Tantric and Hatha manuals shifted practical emphasis toward bodily cleansing, breath retention, mudras, bandhas, and subtle-energy visualization as preparation for meditative absorption.',
        'Modern translations and commentaries keep these diverse texts alive for global practitioners far outside traditional Sanskrit academies.',
      ],
      modernRelevance: [
        'Helps Yoga students recognize that "classical Yoga" is a rich library spanning three millennia rather than one solitary book.',
        'Prevents quoting isolated verses out of context by teaching learners to identify each text’s genre, audience, and historical period.',
        'Grounds modern posture and mindfulness practices directly in authentic intellectual heritage.',
      ],
      scholarshipNotes: [
        'Traditional lineages often view foundational Yoga texts as timeless expressions of eternal wisdom (sanatana), whereas modern historical scholarship traces gradual composition, layering, and cross-fertilization between Brahmanical, Buddhist, Jain, Tantric, and Nath communities.',
        'Appreciating both perspectives together deepens fidelity without distorting chronology.',
      ],
      reference: 'Feuerstein The Yoga Tradition; Mallinson & Singleton Roots of Yoga; Dasgupta History of Indian Philosophy',
    },
    {
      num: 2,
      title: 'Antiquity of Indian Yogic Literature',
      sanskritTerm: 'Yoga Sahitya Prachinata',
      duration: '15 mins study',
      coreContext:
        'India preserves one of the world’s oldest continuous streams of contemplative literature. While scholars carefully debate exact century ranges for early oral layers, surviving textual evidence tracks yogic ideas unfolding continuously across more than three thousand years—from Bronze-Age Vedic poetry through classical Sanskrit philosophy, medieval Hatha treatises, and modern vernacular masters.',
      keyTeachings:
        'Key chronological milestones recognized widely in modern academic scholarship include: early Vedic Samhitas (c. 1500–1000 BCE), early prose Upanishads like Brihadaranyaka and Chandogya (c. 800–500 BCE), verse Upanishads like Katha and Shvetashvatara (c. 500–200 BCE), Bhagavad Gita (c. 200 BCE–200 CE), Patanjali’s Yoga Sutras (c. 300–450 CE), early Tantras/Agamas (c. 500–1000 CE), and major Hatha Yoga manuals (c. 11th–17th centuries CE).',
      evolutionTransmission: [
        'Visual archaeological hints (such as Indus Valley seals showing seated figures) intrigue historians, though without deciphered Indus script their exact link to later Yoga remains unproven and open.',
        'Oral textual preservation preceded stone inscriptions and palm-leaf manuscripts by centuries, using elaborate poetic meters and mnemonic recitation patterns.',
        'Crucial technical terms—such as yoga, asana, pranayama, samadhi, and chakra—steadily changed and expanded in meaning from the Rigveda to the Hatha Yoga Pradipika.',
        'Continuous commentarial chains ensured ancient texts were re-read, debated, and adapted freshly for each new century.',
      ],
      modernRelevance: [
        'Saves learners from chronological myths (such as claiming medieval Hatha postures all date word-for-word to the Rigveda).',
        'Highlights the extraordinary vitality of Indian thought—constantly refining practices across changing eras.',
        'Builds respectful humility when approaching languages and worldviews shaped long before modern industrial society.',
      ],
      scholarshipNotes: [
        'Traditional lineage chronologies often assign Vedic and Epic compositions to far earlier cosmic ages (yugas), whereas philology and linguistics rely on internal vocabulary, grammar, archaeological parallels, and cross-textual citations.',
        'Presenting historical dating transparently strengthens credibility in global Yoga education.',
      ],
      reference: 'Olivelle The Early Upanishads; Mallinson & Singleton Roots of Yoga; Samuel The Origins of Yoga and Tantra',
    },
    {
      num: 3,
      title: 'Shruti (Revealed) and Smriti (Remembered) Traditions',
      sanskritTerm: 'Shruti & Smriti',
      duration: '14 mins study',
      coreContext:
        'Classical Indian textual authority organizes sacred literature into two foundational tiers: Shruti ("that which was heard"—direct revealed insight intuited by ancient rishis in deep contemplation) and Smriti ("that which is remembered"—humanly composed works transmitting, explaining, and applying Shruti for changing societies and generations).',
      keyTeachings:
        'Shruti comprises the four Vedas along with their internal strata: Samhitas (hymns), Brahmanas (ritual manuals), Aranyakas (forest reflections), and Upanishads (philosophical summit). Smriti encompasses the Epics (Mahabharata containing the Bhagavad Gita, Ramayana), Puranas, Dharma Shastras, Vedangas, and philosophical Darshana Sutras (including Patanjali’s Yoga Sutras). In classical debate, whenever conflict appears, Shruti traditionally holds highest authority.',
      evolutionTransmission: [
        'Shruti established enduring philosophical touchstones—cosmic order (Rta), breath (Prana), Atman, Brahman, and inner inquiry.',
        'Smriti allowed tradition to stay adaptable across centuries—putting abstract Upanishadic wisdom into memorable stories, ethical codes, dialogue, and practical Yoga techniques.',
        'Agamas and Tantras later formed an influential parallel scriptural stream regarded as authoritative revelation by Shaiva, Shakta, and Pancharatra lineages alongside the Vedas.',
        'Commentaries (Bhashyas) further bridged timeless Shruti lines with the logical questions of each new intellectual era.',
      ],
      modernRelevance: [
        'Helps students grasp immediately why the Upanishads carry distinct scriptural status from the Bhagavad Gita or Hatha Yoga Pradipika.',
        'Models wise cultural balance between preserving enduring principles (Shruti spirit) and adapting practical guidance thoughtfully for new eras (Smriti spirit).',
        'Prevents quoting minor regional social rules from old Smritis as though they were eternal spiritual absolutes.',
      ],
      scholarshipNotes: [
        'Faith traditions understand Shruti as apaurusheya (not authored by ordinary human ego), while historians study the Vedas as extraordinary oral poetic anthologies composed by ancient families of inspired bards over centuries.',
        'Respecting both viewpoints clearly honors traditional devotion alongside critical scholarship.',
      ],
      reference: 'Brihadaranyaka Upanishad; Taittiriya Upanishad; Manu Smriti 2.10; Hiriyanna Outlines of Indian Philosophy',
    },
    {
      num: 4,
      title: 'The Oral Guru–Shishya Parampara (Lineage of Direct Transmission)',
      sanskritTerm: 'Mukhagata Parampara',
      duration: '14 mins study',
      coreContext:
        'Long before printing presses, tablets, or even birch-bark manuscripts, Indian yogic and Vedic wisdom survived intact through oral direct transmission—literally mouth-to-ear (mukhagata / karna-parampara) within the living relationship between teacher (guru) and student (shishya). This human continuity shaped the very structure, brevity, and music of Yoga scriptures.',
      keyTeachings:
        'Because texts were memorized verbatim, Vedic reciters developed ingenious phonetic safeguards (such as pada-patha, krama-patha, and ghana-patha permutations) preserving pitch, rhythm, and syllable accuracy with astonishing fidelity. Meanwhile, philosophical texts favored short aphorisms (sutras—literally "threads") intentionally designed to be unpacked orally by an experienced teacher rather than read passively alone.',
      evolutionTransmission: [
        'Oral memorization kept sacred teachings alive across political upheavals, floods, and centuries when fragile manuscripts decayed rapidly in tropical climates.',
        'Sutra style intentionally prevented dry misinterpretation—requiring living dialogue (samvada) so a teacher could test comprehension and adapt guidance.',
        'Regional vernacular songs of Naths, Alvars, Nayanmars, and Bhakti poets similarly used rhyme and melody to carry deep yogic truths straight into rural homes.',
        'Modern digital videos spread techniques worldwide instantaneously, yet still cannot fully replace careful real-time mentorship.',
      ],
      modernRelevance: [
        'Explains why concise verses like Patanjali’s Yoga Sutras feel cryptic until paired with thoughtful commentary and teacher discussion.',
        'Reminds practitioners to listen carefully with whole presence rather than merely speed-reading highlights.',
        'Honors the human warmth embedded at the core of classical Yoga education.',
      ],
      scholarshipNotes: [
        'Modern linguistic studies genuinely marvel at the extraordinary preservation accuracy of Vedic oral recitation (recognized by UNESCO as Intangible Cultural Heritage).',
        'At the same time, historians note that later narrative epics, Puranas, and Hatha manuals expanded fluidly across oral retellings, producing rich regional manuscript variations.',
      ],
      reference: 'Pratishakhya & Shiksha traditions; UNESCO Vedic Chanting documentation; Staal Ritual and Mantras',
    },
    {
      num: 5,
      title: 'How Yogic Knowledge Transitioned into Written Scriptures',
      sanskritTerm: 'Grantha Rachana',
      duration: '14 mins study',
      coreContext:
        'Writing spread gradually across ancient South Asia from Ashokan inscriptions (3rd century BCE) onward, transforming how Yoga teachings were recorded, preserved, debated, and shared. Transitioning from living oral instruction onto palm leaves (talapatra) and birch bark (bhurjapatra) created India’s vast manuscript heritage—along with new challenges of editing and interpretation.',
      keyTeachings:
        'Manuscripts required repeated hand-copying every few centuries due to humidity, insects, and aging fibers. Scribes, monastic libraries (mathas, viharas), and royal courts preserved commentaries, diagrams, and anthologies—with Yoga treatises often compiled by gathering older floating verses into cohesive practical handbooks (such as Swatmarama compiling the 15th-century Hatha Yoga Pradipika from earlier Nath sources).',
      evolutionTransmission: [
        'Early suspicion toward naked text: Many teachers hesitated to write down subtle breath or meditation cues without personal context, fearing reckless self-experimentation.',
        'Rise of philosophical debate: Written commentaries (bhashyas, tikas, vrittis) enabled rival schools—Advaita, Sankhya-Yoga, Nyaya, Buddhist, and Jain—to critique one another’s arguments across centuries.',
        'Print revolution (19th–20th centuries): Critical editions and English/regional translations opened once-cloistered Sanskrit manuscripts to global readers worldwide.',
        'Digital archives today: Projects worldwide digitize fragile palm-leaf Yoga manuscripts, revealing forgotten texts and tracing accurate textual histories.',
      ],
      modernRelevance: [
        'Explains why different printed editions of the Hatha Yoga Pradipika, Gheranda Samhita, or Yoga Sutras occasionally vary in verse counts or wording.',
        'Encourages consulting careful critical editions and well-researched scholarly translations.',
        'Deepens gratitude for scribes and scholars who safeguarded ancient wisdom physically across centuries.',
      ],
      scholarshipNotes: [
        'Philology distinguishes carefully between an author’s earliest core layer and later verses inserted by well-meaning copyists (interpolations)—visible across works like the Mahabharata and medieval Hatha manuals.',
        'Understanding manuscript culture prevents rigid literalism over minor spelling variations.',
      ],
      reference: 'Witzel & Olivelle textual transmission studies; Mallinson Hatha Yoga critical editions; Pollock Language of the Gods',
    },
    {
      num: 6,
      title: 'The Right Method for Studying Yoga Scriptures (Swadhyaya, Commentary, and Contemplation)',
      sanskritTerm: 'Shravana–Manana–Nididhyasana',
      duration: '14 mins study',
      coreContext:
        'Classical Yoga and Vedanta do NOT read sacred texts the way one skims news articles or crams for trivia exams. Scriptural study (svadhyaya) is itself a transformative spiritual discipline—pairing attentive reading, trusted traditional commentary, rational questioning, and quiet daily assimilation into lived conduct.',
      keyTeachings:
        'The Brihadaranyaka Upanishad (2.4.5) establishes the timeless threefold pedagogy: Shravana (listening carefully and accurately to the text as taught without imposing premature opinions), Manana (reflecting critically, resolving apparent contradictions, testing logic honestly), and Nididhyasana (contemplating core truths quietly until they shape perception, speech, and habit effortlessly).',
      evolutionTransmission: [
        'Traditional commentaries matter deeply: Reading Patanjali without Vyasa Bhashya—or the Upanishads without Shankara, Ramanuja, or Madhva—often flattens subtle technical Sanskrit terms into guesswork.',
        'Context before slogan: Always ask who is speaking, to whom, in what situation, and what philosophical question the verse answers.',
        'Slow chewing beats fast volume: Reflecting honestly upon two verses of the Gita for an entire week changes character far more than skimming all 700 verses overnight.',
        'Ethical verification: True comprehension expresses itself in patience, clarity, and kindness—never argumentative arrogance.',
      ],
      modernRelevance: [
        'Equips modern students to navigate confusing internet quotes and misattributed "ancient proverbs" effortlessly.',
        'Turns morning reading of ten lines into a calming, grounding contemplative ritual.',
        'Balances respectful openness with healthy independent reasoning.',
      ],
      scholarshipNotes: [
        'Reading both a classical lineage commentary (for lived philosophical depth) and a reputable modern historical translation (for linguistic accuracy and context) gives the richest balanced comprehension.',
        'Avoid treating any single translator’s personal paraphrase as infallible word-for-word Sanskrit truth.',
      ],
      reference: 'Brihadaranyaka Upanishad 2.4.5; Patanjali Yoga Sutras 2.44; Bhagavad Gita 4.34, 18.63',
    },
    {
      num: 7,
      title: 'Key Differences Between Ancient Yoga Scriptures and Modern Yoga Books',
      sanskritTerm: 'Prachina vs. Adhunik Grantha',
      duration: '14 mins study',
      coreContext:
        'Comparing classical Sanskrit Yoga texts side-by-side with contemporary wellness and posture books reveals striking differences in goal, audience, format, and style. Recognizing those differences prevents both unfairly dismissing modern practical guides and carelessly projecting modern fitness assumptions backward onto ancient sages.',
      keyTeachings:
        'Classical scriptures center primarily on overcoming existential ignorance (avidya), purifying mind (chitta shuddhi), ethical vows (Yama-Niyama), breath/energy balance, meditation, and ultimate liberation (moksha/kaivalya), devoting relatively few verses to physical stretching photos. Modern books excel at anatomical safety, biomechanics, trauma-informed pacing, stress science, step-by-step posture illustrations, and accessible routines for desk-bound urban adults.',
      evolutionTransmission: [
        'Genre shift: Terse verse/aphorism designed for lifelong oral memorization gave way to illustrated paperback manuals, scientific studies, and digital apps.',
        'Goal shift: Liberation from samsara broadened during the 20th century to include public health, flexibility, athletic recovery, and clinical stress relief.',
        'Posture expansion: Early Yoga texts mention chiefly a handful of seated meditative postures; medieval Hatha added balance/inversion/seated postures; 20th-century masters integrated global physical culture and systematic sequencing.',
        'Strength in respectful partnership: Modern anatomical safety keeps bodies healthy, while classical scripture guards Yoga’s soul, depth, and ethical compass.',
      ],
      modernRelevance: [
        'Saves beginners from shock when opening Patanjali’s Yoga Sutras expecting Sun Salutation diagrams!',
        'Helps Yoga teachers combine accurate modern injury prevention with genuine philosophical literacy.',
        'Prevents shallow commercial dilution while keeping practice welcoming and safe.',
      ],
      scholarshipNotes: [
        'Modern scholars (such as Mark Singleton and Jason Birch) document clearly how contemporary postural Yoga blended pre-modern Hatha roots with modern physical education—a creative synthesis rather than an unbroken literal copy of Vedic times.',
        'Acknowledging evolution honestly deepens appreciation for both eras.',
      ],
      reference: 'Patanjali Yoga Sutras; Hatha Yoga Pradipika; Singleton Yoga Body; De Michelis History of Modern Yoga',
    },
    {
      num: 8,
      title: 'Major Philosophical Themes Found Across Classical Yoga Scriptures',
      sanskritTerm: 'Yoga Mula Siddhanta',
      duration: '15 mins study',
      coreContext:
        'Despite spanning distinct centuries, regions, and rival schools (Vedantic, Sankhya, Shaiva, Shakta, Nath, Buddhist, and Jain dialogues), classical Yoga scriptures weave a remarkably cohesive tapestry of recurring foundational themes—forming the unmistakable backbone of Indian contemplative wisdom.',
      keyTeachings:
        'Seven enduring pillars unite the tradition: (1) Diagnosis of existential restlessness/suffering (duhkha) and ignorance (avidya), (2) Possibility of lasting inner freedom (moksha/kaivalya/nirvana), (3) Ethical conduct (ahimsa, satya, restraint) as non-negotiable foundation, (4) Harmony of body, prana, and mind, (5) Discernment between transient appearance and steady awareness (viveka), (6) Sustained practice balanced with non-attachment (abhyasa-vairagya), and (7) Compassion and humble service toward all beings.',
      evolutionTransmission: [
        'Vedic cosmos-order (Rta) evolved into ethical Dharma and inner steadiness across Epics and Sutras.',
        'Upanishadic inward inquiry fused with practical breath and posture methods in Shvetashvatara, Bhagavad Gita, and Hatha manuals.',
        'Rival schools debated metaphysics fiercely—dualism vs. non-dualism, Ishvara vs. nontheism, Atman vs. Anatta—yet agreed overwhelmingly on ethical purity and calming the restless mind.',
        'Every genuine lineage insists outer skill without inner humility misses the point completely.',
      ],
      modernRelevance: [
        'Gives learners a clean thematic map so every subsequent chapter in Unit 15 connects effortlessly.',
        'Separates core timeless principles from peripheral historical customs.',
        'Encourages practicing Yoga holistically rather than fixating exclusively on flexibility.',
      ],
      scholarshipNotes: [
        'Tracing shared themes should never erase real doctrinal differences between Sankhya, Advaita, Vishishtadvaita, Dvaita, and Buddhism.',
        'Unity of ethical purpose coexists richly with genuine philosophical diversity.',
      ],
      reference: 'Principal Upanishads; Bhagavad Gita; Patanjali Yoga Sutras; Hatha Yoga Pradipika',
    },
    {
      num: 9,
      title: 'How to Evaluate and Understand the Authenticity of Yoga Scriptures',
      sanskritTerm: 'Grantha Pramanika Viveka',
      duration: '14 mins study',
      coreContext:
        'In the digital age, misattributed inspirational quotes ("As Patanjali said..." when Patanjali never said it), invented "ancient manuscripts," and exaggerated supernatural claims circulate widely. Evaluating textual authenticity combines traditional ethical standards with sound philological common sense.',
      keyTeachings:
        'Reliable textual verification checks five practical criteria: (1) Traceable primary source—exact book, chapter, and verse number in original Sanskrit/regional language; (2) Manuscript and scholarly corroboration—exists inside recognized critical editions rather than only on social media; (3) Internal coherence—matches the era’s vocabulary and philosophical framework; (4) Translation integrity—compare two or more respected translations; and (5) Ethical fruit—classical authenticity consistently elevates clarity, humility, and non-harming.',
      evolutionTransmission: [
        'Classical Indian thinkers themselves practiced Pramana-Shastra (rigorous epistemology), weighing direct perception (pratyaksha), logical inference (anumana), and trustworthy testimony (shabda pramana).',
        'Critical manuscript editing in the 19th–20th centuries (e.g., Bhandarkar Oriental Research Institute’s Mahabharata, Kaivalyadhama’s Hatha Yoga critical editions) set gold standards separating verified core verses from late additions.',
        'Recognizing pseudepigrapha honestly: Some texts bear ancient sages’ names out of traditional homage even though historians date their composition centuries later—this reflects cultural literary custom, not malicious fraud, yet merits clear labeling.',
        'Verify citations before teaching: Responsible Yoga instructors check exact sutra or verse numbers before quoting them in class.',
      ],
      modernRelevance: [
        'Equips aspiring teachers to speak accurately and authoritatively without repeating viral internet myths.',
        'Protects students against fraudulent modern workshops claiming fabricated "secret lost palm-leaf formulas."',
        'Honors India’s own rigorous intellectual tradition of logical examination.',
      ],
      scholarshipNotes: [
        'Checking scholarly provenance respects scriptures deeply—loving a text means caring about what it actually says rather than attaching convenient modern slogans to it.',
        'Keep respectful curiosity open when scholars refine dating as new manuscripts come to light.',
      ],
      reference: 'Kaivalyadhama critical editions; Mallinson & Singleton Roots of Yoga; Nyaya Pramana epistemology',
    },
    {
      num: 10,
      title: 'Comprehensive Overview of Indian Yogic Literature',
      sanskritTerm: 'Samagra Yoga Sahitya',
      duration: '15 mins study',
      coreContext:
        'Viewed from a high altitude, Indian yogic literature unfolds like a vast Himalayan river fed by multiple majestic streams across centuries—each adding distinctive terrain, terminology, and practical treasure to the living ocean of Yoga known globally today.',
      keyTeachings:
        'The complete literary roadmap covered across Unit 15 spans: (1) Vedic Samhitas (seeds of yuj, tapas, prana, sound), (2) Principal Upanishads (inward inquiry, Koshas, Om, early meditation), (3) Bhagavad Gita & Epics (synthesis of Karma, Bhakti, Dhyana, Jnana), (4) Patanjali’s Yoga Sutras & Vyasa Bhashya (Ashtanga Yoga & Kaivalya), (5) Yoga Upanishads & Yoga Vasishtha, (6) Agamas, Tantras & Nath Hatha manuals (Hatha Yoga Pradipika, Gheranda Samhita, Shiva Samhita), and (7) Great Classical Acharyas & Modern Masters carrying the river across continents.',
      evolutionTransmission: [
        'Notice the clear directional arc: poetic cosmic reverence (Vedas) -> philosophical inwardness (Upanishads) -> integrated daily life ethics (Gita) -> systematic psychological discipline (Yoga Sutras) -> embodied energetic refinement (Tantra & Hatha) -> global health and dialogue (modern era).',
        'No later layer erased earlier layers—instead, teachers continually wove old treasures freshly into new contexts.',
        'Regional diversity matters: Sanskrit texts stand alongside luminous Tamil (Tirumandiram), Marathi (Jnaneshwari), Hindi (Gorakhbani, Kabir, Tulsidas), Kannada (Vachanas), and Bengali works.',
        'This panoramic overview frames Chapters 2 through 15 of Unit 15 cleanly.',
      ],
      modernRelevance: [
        'Gives every Yoga student an organized mental bookshelf to guide years of joyful lifelong reading.',
        'Reveals why modern Yoga encompasses posture, breath, philosophy, chant, ethics, and service simultaneously.',
        'Inspires respect for the sheer breadth and intellectual rigor of India’s contemplative civilization.',
      ],
      scholarshipNotes: [
        'Keep each text anchored inside its authentic era and tradition rather than blending all texts together into one generic list.',
        'Distinguishing periods clarifies evolution vividly.',
      ],
      reference: 'Dasgupta History of Indian Philosophy; Feuerstein The Yoga Tradition; Mallinson & Singleton Roots of Yoga',
    },
  ]),
};
