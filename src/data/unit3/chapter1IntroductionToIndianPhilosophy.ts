import type { SyllabusChapter } from '../syllabusData';
import { makeUnit3Topics } from './helpers';

export const UNIT_3_CHAPTER_1: SyllabusChapter = {
  id: 'u3-c1',
  slug: 'introduction-to-indian-philosophy',
  chapterCode: 'Chapter 1',
  title: 'Introduction to Indian Philosophy',
  topics: makeUnit3Topics(1, [
    {
      num: 1,
      title: 'What Is Indian Philosophy?',
      sanskritTerm: 'Bharatiya Darshana (Holistic Inquiry Into Truth, Suffering & Freedom)',
      duration: '15 mins study',
      coreMeaning:
        'Indian philosophy refers to the vast, millennia-old constellation of rational, contemplative, ethical, and spiritual traditions born across the Indian subcontinent to investigate life\'s deepest questions: What is truly real? How do we know what is true? Why do human beings experience suffering even amid comfort? What is consciousness? And how can one live wisely and attain lasting inner freedom (Moksha or Nirvana)? Far from being dry textbook speculation confined to lecture halls, Indian philosophy grew directly out of lived human longing to replace confusion with clarity.',
      classicalFramework:
        'Four enduring hallmarks distinguish classical Indian philosophy as a living wisdom tradition: (1) Practical Liberation Goal (Moksha-Centric)—nearly every major school (except the materialist Charvaka) begins honestly by recognizing human suffering (Dukkha) and seeks not merely clever arguments, but practical transformation leading to inner peace; (2) Respect for Ethics & Discipline—real clarity requires clean character, honesty, restraint, and compassion (a restless, selfish mind distorts truth like murky water!); (3) Rigorous Logic & Debate—Indian thinkers crafted exacting rules of epistemology (Pramanas: valid means of knowledge such as direct perception, inference, and reliable testimony), analyzing arguments carefully in open debates ("Vada"); and (4) Harmony of Reason and Direct Experience—intellect clears away superstition and contradiction, while meditation and mindful living verify insight directly in one\'s own awareness.',
      practiceConnection: [
        'Approach philosophy as a living mirror for daily choices: ask gently how your thoughts, attachments, and reactions shape stress right now.',
        'Pair thoughtful reading with quiet observation—just as classical Indian schools united logic with stillness and ethical habits.',
        'Welcome honest questioning: Indian philosophical heritage actively prized curious inquiry over silent, anxious blind acceptance.',
        'Let philosophy soften daily life into greater patience, honesty, and clarity rather than turning into intellectual vanity.',
      ],
      keyTakeaways: [
        'Indian philosophy investigates reality, knowledge, ethics, consciousness, suffering, and lasting freedom (Moksha/Nirvana).',
        'Its hallmark is practical transformation—uniting rigorous logical analysis with ethical discipline and direct inner realization.',
        'Valid knowledge relies on careful means (Pramanas), primarily direct perception, logical inference, and reliable testimony.',
        'Nearly all Indian schools treat understanding life clearly as the indispensable cure for unnecessary sorrow.',
      ],
      misunderstandingsClarified: [
        'Myth: "Indian philosophy is just blind religious belief without logic." Reality: Classical schools built astonishingly sharp traditions of logic, epistemology, grammar, debate, and linguistic analysis.',
        'Myth: "Indian philosophy is pessimistic because it talks about suffering." Reality: Like a compassionate physician diagnosing a fever honestly before prescribing medicine, recognizing suffering is the optimistic first step toward genuine freedom.',
        'Myth: "Indian philosophy is a single uniform doctrine." Reality: It encompasses rich, diverse viewpoints ranging from non-dualism and dualism to realism, devotion, Buddhism, Jainism, and materialism.',
      ],
      reference: 'Classical Indian Philosophical Framework (Pramana–Prameya–Moksha); Sarva-Darshana-Samgraha (Overview).',
    },
    {
      num: 2,
      title: 'What Is Darshana?',
      sanskritTerm: 'Darshana (Root "Drish" — To See / Direct Vision of Truth)',
      duration: '14 mins study',
      coreMeaning:
        'While the English word "philosophy" comes from the Greek "philo-sophia" (meaning "love of wisdom"), the classic Sanskrit word "Darshana" derives from the verbal root "drish"—meaning "to see," "to perceive directly," or "a vision of reality." That single subtle shift reveals everything! In Indian thought, truth is not merely something you debate cleverly with words; truth is something you prepare your mind to SEE clearly with direct, unclouded awareness.',
      classicalFramework:
        'Think of "Darshana" through a simple everyday analogy: Imagine ten people studying a mountain. Reading an encyclopedia about elevation, climate, and rock minerals is informative—that resembles conceptual "philosophy." Standing calmly on the ridge at sunrise, breathing the cool air, and seeing the sunlit peaks with your own eyes is "Darshana"! Classical Indian thinkers therefore treat each Darshana as both (1) a coherent worldview / lens illuminating how mind, world, and Self operate, and (2) an experiential path purifying the lens of the mind (removing prejudice, greed, anxiety, and ego fog) until reality is perceived cleanly as it is.',
      practiceConnection: [
        'Pause during daily practice to shift from "thinking about yoga" toward directly noticing your breath, posture, and passing thoughts right now.',
        'Treat every philosophical concept (like Karma, Gunas, or Purusha) as a telescope lens—look THROUGH it into real lived experience rather than memorizing jargon blindly.',
        'Notice how anger, sleep deprivation, and greed cloud perception like smudged eyeglasses; gentle rest, honesty, and slow breathing polish the lens.',
        'Respect different Darshanas like windows facing different sunlit sides of the same garden.',
      ],
      keyTakeaways: [
        '"Darshana" comes from the Sanskrit root "drish" ("to see") and means both a structured worldview and direct seeing of truth.',
        'Unlike purely theoretical debate, Darshana expects genuine insight to be verified inside lived experience and ethical character.',
        'Each Darshana offers a distinct contemplative lens clarifying mind, nature, action, and liberation.',
        'Purifying emotional bias and mental restlessness restores clearer perception—just like cleaning dust off eyeglasses.',
      ],
      misunderstandingsClarified: [
        'Myth: "Darshana only means visiting a temple." Reality: While "darshana" in devotional culture warmly means viewing a sacred image with reverence, in classical philosophy it specifically denotes a rigorous system of direct vision and reasoning.',
        'Myth: "Because Darshanas rely on insight, they reject critical thinking." Reality: Every classical Darshana rigorously tests its vision against logic, perception, and counter-arguments from rival schools.',
      ],
      reference: 'Sanskrit Root "Drish" (Darshana); Classical Indian Commentarial Usage Across the Six Orthodox & Heterodox Systems.',
    },
    {
      num: 3,
      title: 'The Six Classical Darshanas of Indian Philosophy',
      sanskritTerm: 'Shad-Darshanas (Three Complementary Pairs)',
      duration: '16 mins study',
      coreMeaning:
        'Classical Indian scholarship organizes the six major orthodox (Astika) philosophical schools—the "Shad-Darshanas"—into three remarkably natural, complementary pairs! Instead of memorizing six random isolated names, learning them as three harmonious duos makes the entire landscape of Indian philosophy snap cleanly into focus for every Level 1 YPI student.',
      classicalFramework:
        'Study the three classic pairs and their core gifts: (1) Pair One — Nyaya & Vaisheshika (Logic & Nature of Matter): Nyaya (Sage Gautama) investigates valid reasoning, logic, debate, and how we know truth reliably (four Pramanas); Vaisheshika (Sage Kanada) maps the physical world into fundamental categories and tiny indivisible particles (Paramanus / early atomic realism); (2) Pair Two — Samkhya & Yoga (Map of Consciousness/Nature & Practical Discipline): Samkhya (Sage Kapila) offers the clear analytical blueprint of twenty-five principles separating pure awareness (Purusha) from shifting nature (Prakriti & its three Gunas); Yoga (Maharshi Patanjali) supplies the hands-on eight-limbed inner method (Ashtanga) to quiet mental fluctuations and realize that freedom directly; and (3) Pair Three — Purva Mimamsa & Uttara Mimamsa / Vedanta (Action & Ultimate Reality): Purva Mimamsa (Sage Jaimini) examines Vedic interpretation, ethical duty (Dharma), and the power of disciplined ritual action; Uttara Mimamsa / Vedanta (associated with Badarayana\'s Brahma Sutras and Upanishads) investigates Brahman, Atman, Self-knowledge, and ultimate liberation.',
      practiceConnection: [
        'Use the three pairs as a balanced study tool: clear logic (Nyaya–Vaisheshika) sharpens discrimination, analytical clarity plus steady practice (Samkhya–Yoga) anchors daily sadhana, and ethical action plus deep inquiry (Mimamsa–Vedanta) guides purposeful living.',
        'When teaching beginners, share the simple "Map & Vehicle" picture: Samkhya draws the map of mind and consciousness; Yoga walks the actual road step by step!',
        'Avoid mocking "logic" or "philosophy" as unspiritual—classical yoga thrives alongside sharp, honest thinking.',
        'Remember how warmly Indian sages paired complementary insights instead of clinging only to fragments.',
      ],
      keyTakeaways: [
        'The Six Classical Darshanas naturally form three complementary pairs: Nyaya–Vaisheshika, Samkhya–Yoga, and Mimamsa–Vedanta.',
        'Nyaya explores logic/epistemology and Vaisheshika categorizes matter; Samkhya maps 25 principles and Yoga provides practical Ashtanga training.',
        'Purva Mimamsa focuses on Dharma and disciplined action, while Uttara Mimamsa (Vedanta) inquires into Atman, Brahman, and liberation.',
        'Together they offer a complete ecosystem spanning clear reasoning, inner psychology, ethics, and contemplative freedom.',
      ],
      misunderstandingsClarified: [
        'Myth: "All six Darshanas contradict each other chaotically." Reality: While they thoughtfully disagree on key metaphysical details (such as whether liberation is non-dual unity or distinct witness isolation), they share vast common ground in ethics, Pramana rigor, and overcoming ignorance.',
        'Myth: "Yoga Darshana is the same as modern gymnastics." Reality: Classical Yoga Darshana (Patanjali) focuses primarily on calming mind-waves (Chitta Vritti Nirodha), ethical vows, attention, and liberating discernment.',
      ],
      reference: 'Shad-Darshana Traditional Pairings: Gautama, Kanada, Kapila, Patanjali, Jaimini, and Badarayana.',
    },
    {
      num: 4,
      title: 'Astika and Nastika Philosophical Traditions',
      sanskritTerm: 'Astika (Accepting Vedic Authority) & Nastika (Independent of Vedas)',
      duration: '15 mins study',
      coreMeaning:
        'In everyday modern Hindi or Telugu conversation, people often loosely translate "Astika" as "believer in God" and "Nastika" as "atheist." In classical Indian philosophy, however, those two Sanskrit terms carry a far more precise, technical meaning! They classify philosophical schools strictly according to whether a school accepts the Vedas as a valid, authoritative source of knowledge (Shabda Pramana)—NOT simply whether it believes in a creator deity.',
      classicalFramework:
        'Watch how crisp and illuminating the classical distinction becomes: (1) Astika Schools (Six Orthodox Darshanas)—Nyaya, Vaisheshika, Samkhya, Yoga, Purva Mimamsa, and Vedanta. Notice the fascinating surprise: classical Samkhya and early Purva Mimamsa do NOT emphasize a personal creator god, yet they are STILL classified as Astika because they respect Vedic authority! (2) Nastika Schools (Heterodox / Independent Shramana & Materialist Traditions)—primarily Buddhism (Gautama Buddha), Jainism (Tirthankaras / Mahavira), and Charvaka / Lokayata (rigorous empirical materialism associated with Brihaspati, accepting ONLY direct sensory perception and rejecting rebirth, karma, and invisible souls!). Crucially, Buddhism and Jainism are profoundly spiritual, ethical, and meditative—even though they are termed "Nastika" technically because they rely on their own awakened founders and canons rather than Vedic scripture.',
      practiceConnection: [
        'Use accurate Sanskrit terminology when teaching so you never accidentally insult Buddhist or Jain traditions by calling them "irreligious" or "anti-spiritual."',
        'Appreciate the stunning intellectual freedom of ancient India—where even fierce skeptics like Charvaka participated in open scholarly dialogue alongside Vedanta and Yoga!',
        'Notice what unites almost all Astika and Nastika contemplative paths (Yoga, Vedanta, Buddhism, Jainism): ethical non-harm, self-discipline, honest inquiry, and releasing craving.',
        'Respect students who approach yoga from diverse religious or non-theistic backgrounds—classical India itself comfortably held both theistic and non-theistic wisdom traditions.',
      ],
      keyTakeaways: [
        'Classically, "Astika" means accepting the Vedas as a valid source of knowledge; "Nastika" means developing philosophy independent of Vedic authority.',
        'Astika comprises the six Darshanas (Nyaya, Vaisheshika, Samkhya, Yoga, Mimamsa, Vedanta)—even though Samkhya and early Mimamsa are non-theistic about a creator god.',
        'Nastika includes Buddhism, Jainism (both deeply ethical, contemplative traditions), and Charvaka (sensory materialism).',
        'Knowing this technical distinction protects educators from common conversational mistranslations.',
      ],
      misunderstandingsClarified: [
        'Myth: "Astika always means theist and Nastika always means godless atheist." Reality: Classical Sanskrit philosophy defines both terms strictly by attitude toward Vedic authority, NOT belief in a personal creator.',
        'Myth: "Nastika traditions had nothing to do with yoga." Reality: Buddhist and Jain traditions shaped meditation, Ahimsa, Samadhi, and the five ethical vows deeply alongside classical Yoga.',
      ],
      reference: 'Sarva-Darshana-Samgraha (Madhava); Classical Indian Epistemology Classification (Vedic Pramana Criterion).',
    },
    {
      num: 5,
      title: 'The Relationship Between Indian Philosophy and Yoga',
      sanskritTerm: 'Tattva-Jnana (Theoretical Understanding) + Sadhana (Lived Practice)',
      duration: '15 mins study',
      coreMeaning:
        'Imagine a skilled sailor reading detailed charts of ocean currents, wind patterns, and reefs—yet never stepping onto a boat. Conversely, imagine someone leaping into a sailboat blindfolded with zero chart and zero steering sense. Together, Indian philosophy and Yoga solve both halves: philosophy illuminates the clear chart of mind, suffering, ethics, and consciousness, while Yoga steps onto the boat and trains breath, body, senses, and awareness patiently every single day.',
      classicalFramework:
        'Four vivid bonds link wider Indian philosophy directly to Yoga practice: (1) Shared Diagnosis—nearly every Indian school traces human suffering to confusion/ignorance (Avidya: mistaking the fleeting for the permanent, ego for true Self) and craving; Yoga directly targets clearing that fog; (2) Psychological Architecture—Samkhya and Vedanta explain Buddhi, Ahamkara, Manas, Samskaras, Gunas, and Koshas so yoga practitioners actually understand what happens inside their minds during stillness and stress; (3) Ethical Blueprint—philosophical reflections on Dharma, Karma, and Ahimsa anchor Patanjali\'s Yamas and Niyamas, keeping power and discipline compassionate; and (4) Direct Experiential Verification—as Yoga Sutras and Upanishads remind us, reading a treatise on sweetness never replaces tasting honey; Yoga translates noble concepts like equanimity, non-attachment, and witness awareness into felt inner reality.',
      practiceConnection: [
        'Notice how much richer a simple posture or breathing practice becomes when paired with one clear philosophical theme—such as steadiness + ease, non-harming, or noticing passing thoughts.',
        'Avoid both extremes: "postures with zero understanding" (pure calisthenics) AND "philosophy with zero practice" (armchair lecturing).',
        'Bring classical ideas gently into ordinary moments—waiting in traffic, answering tough emails, handling praise or blame.',
        'Continue studying philosophy steadily alongside daily mat and meditation habits throughout Level 1 YPI.',
      ],
      keyTakeaways: [
        'Indian philosophy supplies the clear intellectual map; Yoga provides the hands-on daily discipline to verify truth directly.',
        'Philosophical clarity rescues yoga from becoming empty physical gymnastics; practice rescues philosophy from staying abstract theory.',
        'Both converge on ethics (Ahimsa/Dharma), understanding mind and Gunas, loosening ego-clinging, and realizing inner freedom.',
        'Every student becomes steadier and kinder when head (reflection), heart (ethics), and habit (sadhana) walk together.',
      ],
      misunderstandingsClarified: [
        'Myth: "Beginners should skip philosophy completely until they master advanced poses." Reality: Simple, clear philosophy (like equanimity, Ahimsa, and noticing restless thoughts) immediately makes beginner practice safer, gentler, and far more meaningful!',
        'Myth: "Only one single Indian philosophy owns yoga." Reality: While Patanjali partners most closely with Samkhya, yoga interacts harmoniously with Vedanta, Bhakti, Tantra, Buddhist mindfulness, and Jain ethics.',
      ],
      reference: 'Patanjali Yoga Sutras; Bhagavad Gita (Synthesis of Knowledge & Practice); Upanishadic Shravana–Manana–Nididhyasana.',
    },
  ]),
};
