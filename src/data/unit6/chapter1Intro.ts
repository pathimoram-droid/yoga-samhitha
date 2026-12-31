import type { SyllabusChapter } from '../syllabusData';
import { makeUnit6Topics } from './helpers';

export const UNIT_6_CHAPTER_1: SyllabusChapter = {
  id: 'unit-6-different-paths-of-yoga-chapter-1-introduction',
  slug: 'chapter-1-introduction-to-different-paths-of-yoga',
  chapterCode: 'Chapter 1',
  title: 'Introduction to Different Paths of Yoga',
  topics: makeUnit6Topics(1, [
    {
      num: 1,
      title: 'What are the Paths of Yoga?',
      sanskritTerm: 'योग मार्ग (Yoga Marga)',
      coreMeaning:
        'The Paths of Yoga (Yoga Margas) are structured spiritual and self-development frameworks designed to unite the individual consciousness (Jivatman) with universal awareness (Paramatman). Rather than restricting transformation to physical posture alone, classical Indian wisdom recognizes that human beings engage the world differently—through thinking, feeling, acting, and concentrating—and therefore provides distinct yet complementary roads to the same inner freedom.',
      scripturalContext:
        'Across the Upanishads, the Bhagavad Gita, and the classical Yoga Sutras, the word Yoga carries the unified aim of mastery over mental restlessness (Chitta Vritti Nirodha) and liberation from suffering (Moksha or Kaivalya). The major classical streams—Jnana (knowledge), Bhakti (devotion), Karma (selfless action), and Raja (meditative mind control)—along with Hatha, Mantra, Laya, and Kundalini Yoga represent tailored doorways into that single realization.',
      keyPrinciples: [
        'Recognize each path as a complete method addressing a primary human faculty: intellect, heart, will, or nervous system.',
        'Study the foundational texts linked to the path you explore rather than mixing fragments superficially.',
        'Maintain daily ethical grounding (Yama and Niyama) regardless of which primary path you practice.',
        'Observe how every path gradually refines restlessness into clarity, compassion, and inner steadiness.',
      ],
      modernRelevance: [
        'Helps modern learners see beyond fitness-only stereotypes and appreciate Yoga as an integral life science.',
        'Allows individuals with different careers, personalities, and emotional needs to find an accessible entry point.',
        'Prevents frustration by showing that stillness can be cultivated through study, service, prayer, or breath alike.',
      ],
      cautions: [
        'Avoid treating the paths as rival sects; classical masters consistently viewed them as mutually reinforcing.',
        'Do not mistake familiarity with yoga terminology for direct, sustained inner practice.',
      ],
      reference: 'Bhagavad Gita Chapters 2–18; Patanjali Yoga Sutras 1.2–1.3; Mundaka Upanishad',
    },
    {
      num: 2,
      title: 'Why did Different Paths Emerge in Yoga?',
      sanskritTerm: 'अधिकारि भेद (Adhikari Bheda)',
      coreMeaning:
        'Different paths emerged because human beings possess remarkable psychological diversity. A deeply analytical thinker finds clarity through philosophical inquiry, a warm-hearted person blooms through love and surrender, a dynamic doer discovers peace through selfless duty, and an introspective seeker excels through systematic meditation. Traditional pedagogy calls this natural variation in readiness and temperament Adhikari Bheda.',
      scripturalContext:
        'Classical teachers understood that forcing one rigid method upon every personality produces resistance, suppression, or mechanical ritual. In the Bhagavad Gita, Sri Krishna sequentially unfolds Karma, Jnana, Dhyana, and Bhakti Yoga specifically to meet Arjuna where his mind stands—in confusion, duty, intellect, and devotion—demonstrating compassionate psychological wisdom.',
      keyPrinciples: [
        'Respect psychological diversity: match primary discipline to natural strengths while gently balancing weaker areas.',
        'Adapt practice intensity across life stages—student, householder, caregiver, and contemplative elder.',
        'Evaluate a method by the humility, emotional stability, and clarity it produces over months and years.',
      ],
      modernRelevance: [
        'Parallels modern personalized education, psychology, and behavioral coaching by honoring individual learning styles.',
        'Prevents burnout among people who feel unable to sit in silent meditation for long periods on day one.',
        'Encourages inclusive yoga communities where thinkers, caregivers, professionals, and artists all belong.',
      ],
      cautions: [
        'Do not use temperament as an excuse to avoid necessary self-discipline or ethical refinement.',
        'Avoid constantly jumping from one path to another whenever initial excitement fades.',
      ],
      reference: 'Bhagavad Gita 3.3, 12.1–12.12; Vivekachudamani (concepts of Adhikari)',
    },
    {
      num: 3,
      title: 'Historical Background of Yoga Paths',
      sanskritTerm: 'योग परम्परा (Yoga Parampara)',
      coreMeaning:
        'The diversity of Yoga paths evolved organically over several millennia through distinct cultural and philosophical phases in India. Rather than appearing overnight as a single manual, meditative practices, sacrificial ethics, devotional hymns, and somatic sciences matured across successive eras and continually enriched one another.',
      scripturalContext:
        'In the Vedic era (c. 1500 BCE onward), hymns, Pranava contemplation, and cosmic order (Rta) laid early foundations. The Upanishadic period shifted focus inward toward Self-inquiry (Jnana). The Epic and Puranic age—highlighted by the Bhagavad Gita and Bhagavatam—synthesized Karma, Bhakti, and Jnana into accessible household spirituality. Later, Maharishi Patanjali codified Raja Yoga (Yoga Sutras), while medieval Hatha masters composed Hatha Yoga Pradipika and Gheranda Samhita emphasizing bodily purification and pranic mastery.',
      keyPrinciples: [
        'Trace the progression from Vedic contemplation to Upanishadic inquiry, Gita synthesis, Patanjali codification, and Hatha mastery.',
        'Notice how each historical era preserved core spiritual aims while refining language and accessibility.',
        'Study primary historical texts in context before interpreting isolated verses.',
      ],
      modernRelevance: [
        'Builds accurate cultural literacy and deep respect for the lineage behind modern studio practices.',
        'Clarifies why classical Sanskrit texts emphasize inner character alongside breath and posture.',
        'Helps teachers explain authentic yoga history clearly without myths or anachronisms.',
      ],
      cautions: [
        'Avoid claiming that modern physical sequences were identical to early Vedic or Upanishadic meditation.',
        'Distinguish classical scriptural teachings from unverified internet summaries.',
      ],
      reference: 'Rigveda; Katha & Shvetashvatara Upanishads; Bhagavad Gita; Patanjali Yoga Sutras; Hatha Yoga Pradipika',
    },
    {
      num: 4,
      title: 'Yoga Paths in Ancient Indian Traditions',
      sanskritTerm: 'सनातन साधना धारा (Sanatana Sadhana Dhara)',
      coreMeaning:
        'Beyond strictly orthodox Vedic texts, yogic pathways flourished across India’s broader philosophical landscape. Vedanta, Samkhya, Shaiva, Vaishnava, Shakta, Buddhist, and Jain traditions all developed sophisticated methods of ethical purification, attentional training, devotional chanting, and insight into the nature of suffering and consciousness.',
      scripturalContext:
        'Samkhya philosophy provided the analytical map of Purusha (awareness) and Prakriti (nature), which Patanjali paired with meditative discipline. Vaishnava and Shaiva movements deepened Bhakti Yoga through sacred poetry and temple service. Tantric and Nath lineages fostered Hatha, Mantra, and Kundalini sciences, while Buddhist Vipassana and Jain Preksha traditions championed non-violence, mindfulness, and equanimity.',
      keyPrinciples: [
        'Appreciate the shared ethical pillars across traditions: non-harming, truthfulness, restraint, and compassion.',
        'Recognize distinct philosophical vocabularies without confusing their precise meanings (e.g., Atman vs. Anatta).',
        'Honor the living regional lineages—Tamil Siddhas, Karnataka Vachanakaras, Marathi Varkaris, and Telugu/North Indian saint-poets.',
      ],
      modernRelevance: [
        'Fosters interfaith harmony and intellectual respect in diverse contemporary classrooms.',
        'Connects yoga practice with classical music, poetry, ethics, and community service.',
        'Enriches therapeutic understanding by drawing upon centuries of refined mental observation.',
      ],
      cautions: [
        'Do not blur distinct traditions casually without acknowledging their unique philosophical nuances.',
        'Avoid reducing sacred devotional or contemplative lineages to commercial aesthetics.',
      ],
      reference: 'Samkhya Karika; Narada Bhakti Sutras; Tirumandiram; Dhammapada; Tattvartha Sutra',
    },
    {
      num: 5,
      title: 'Relationship Between Human Temperament (Prakriti/Gunas) and Yoga Paths',
      sanskritTerm: 'त्रिगुण और प्रकृति (Triguna & Prakriti)',
      coreMeaning:
        'Classical psychology observes that every mind displays a changing blend of three qualities (Gunas) of nature (Prakriti): Sattva (clarity, balance, harmony), Rajas (restless activity, ambition, passion), and Tamas (inertia, heaviness, confusion). Because our dominant Guna shapes how we think and react, understanding it helps select the most effective yoga path.',
      scripturalContext:
        'In Chapters 14, 17, and 18 of the Bhagavad Gita, Sri Krishna analyzes how the three Gunas color food, speech, faith, knowledge, action, and happiness. A predominantly active (Rajasic) mind often benefits first from disciplined Karma Yoga and structured breathwork to channel energy selflessly; an emotional mind finds harmony through Bhakti Yoga; a reflective, Sattvic mind thrives in Jnana and Raja Yoga; and a sluggish (Tamasic) state requires energetic Hatha movement and daily routine before deep stillness is possible.',
      keyPrinciples: [
        'Observe which Guna dominates your mood at different times of day—restless, heavy, or clear.',
        'Move gently from Tamas toward Rajas through steady action, and from Rajas toward Sattva through mindful discipline.',
        'Choose sattvic habits in food, company, media, and sleep to support every yogic path.',
      ],
      modernRelevance: [
        'Offers a simple, non-judgmental self-awareness framework for stress management and daily energy planning.',
        'Helps yoga instructors choose energizing practices for fatigued students and calming practices for anxious ones.',
        'Supports emotional intelligence by separating temporary mental moods from core identity.',
      ],
      cautions: [
        'Avoid permanently labeling yourself or others as "Tamasic" or "Rajasic"; the Gunas shift continuously.',
        'Do not confuse suppression of energy with genuine Sattvic calm.',
      ],
      reference: 'Bhagavad Gita 14.5–14.20, 17.1–17.28; Samkhya Karika 12–13',
    },
    {
      num: 6,
      title: 'Knowledge, Devotion, Action, and Meditation — The Four Core Perspectives',
      sanskritTerm: 'चतुर्विध योग (Chaturvidha Yoga)',
      coreMeaning:
        'Classical synthesis groups the core dimensions of human personality into four grand pillars—popularly termed the "Four Yogas." Jnana Yoga refines the intellect (Head), Bhakti Yoga purifies the emotions (Heart), Karma Yoga sanctifies activity and will (Hands), and Raja Yoga harmonizes the mind and nervous system (Awareness/Mind).',
      scripturalContext:
        'Swami Vivekananda famously summarized this integrated vision by describing the ideal yogi as one who unites the sharp discrimination of Jnana, the overflowing love of Bhakti, the untiring selfless energy of Karma, and the calm concentration of Raja Yoga. In the Bhagavad Gita, each chapter illuminates one or more of these four dimensions as interlocking facets of a balanced life.',
      keyPrinciples: [
        'Head (Jnana): question assumptions, cultivate discernment, and seek enduring truth.',
        'Heart (Bhakti): nurture gratitude, humility, forgiveness, and heartfelt connection.',
        'Hands (Karma): perform daily responsibilities diligently without selfish obsession over praise.',
        'Mind (Raja): steady posture, refine breath, withdraw distraction, and practice daily stillness.',
      ],
      modernRelevance: [
        'Prevents lopsided personal growth—such as intellect without kindness, or emotion without discernment.',
        'Offers a clear blueprint for holistic wellbeing spanning career, relationships, mental health, and ethics.',
        'Makes traditional philosophy easy to teach to students and working professionals.',
      ],
      cautions: [
        'Avoid developing dry intellectual arrogance (Jnana alone), blind sentimentality (Bhakti alone), burnout (Karma alone), or escapism (meditation alone).',
      ],
      reference: 'Bhagavad Gita Chapters 3, 4, 6, 12; Complete Works of Swami Vivekananda (The Four Yogas)',
    },
    {
      num: 7,
      title: 'Fundamental Differences Among the Yoga Paths',
      sanskritTerm: 'योग मार्ग भेद (Yoga Marga Bheda)',
      coreMeaning:
        'While all authentic yoga paths share the ultimate goal of liberation from ignorance and suffering, they differ clearly in their starting point, primary faculty trained, central practice tool, attitude toward the ego, and hallmark obstacle.',
      scripturalContext:
        'Jnana Yoga starts with intellectual inquiry and uses Viveka (discernment) to dissolve false identification ("I am not the body-mind"). Bhakti Yoga begins with emotion and uses Prema (devotional love) to surrender the ego into the Divine. Karma Yoga begins in worldly action and uses Nishkama Karma to detach from selfish fruits. Raja Yoga begins with mental restlessness and uses Ashtanga discipline to still thoughts systematically. Hatha Yoga begins with the physical body and prana to prepare the nervous system for higher meditation.',
      keyPrinciples: [
        'Compare paths cleanly by asking: What faculty is trained? What is the primary method? What is the main trap?',
        'Watch each path’s unique challenge—intellectual pride in Jnana, emotional dependency in Bhakti, hidden expectation in Karma, and subtle attachment to calm states in Raja.',
        'Use clarity of differences to diagnose where your practice feels imbalanced.',
      ],
      modernRelevance: [
        'Empowers students and instructors to communicate accurately about different styles of yoga.',
        'Helps seekers avoid confusion when reading texts from different lineages with distinct vocabularies.',
        'Encourages mature self-reflection when selecting workshops, books, or teachers.',
      ],
      cautions: [
        'Never rank one path as universally "superior" to another; effectiveness depends entirely on the sincere practitioner.',
      ],
      reference: 'Bhagavad Gita 3.3, 12.2–12.8; Patanjali Yoga Sutras; Hatha Yoga Pradipika 1.1–1.2',
    },
    {
      num: 8,
      title: 'What is the Ultimate Goal of All Yoga Paths?',
      sanskritTerm: 'मोक्ष / कैवल्य (Moksha / Kaivalya)',
      coreMeaning:
        'Despite different outer forms, every genuine path of Yoga points toward the same inner summit: freedom from psychological bondage, confusion, and fear—known as Moksha (liberation), Kaivalya (pure unclouded awareness), Nirvana, or Self-Realization. Along the way, secondary benefits naturally appear: robust health, steady peace, ethical integrity, and compassionate clarity.',
      scripturalContext:
        'The Katha Upanishad compares Yoga to firmly holding the reins of the senses and mind so the charioteer reaches the supreme abode. Patanjali expresses the culmination as resting in one’s true nature (Svarupe Avasthanam, YS 1.3), free from the afflictions of ignorance, egoism, clinging, aversion, and fear of loss. The Bhagavad Gita describes this realized state as unwavering equanimity amid gain and loss, praise and blame.',
      keyPrinciples: [
        'Distinguish immediate wellness benefits (flexibility, stress relief, better sleep) from the deeper aim of inner freedom.',
        'Measure genuine progress by shrinking reactivity, greed, anger, and self-centeredness.',
        'Cultivate steady contentment (Santosha) in everyday circumstances rather than postponing peace to future achievements.',
      ],
      modernRelevance: [
        'Keeps practice grounded when consumer culture tries to turn yoga purely into aesthetics or performance.',
        'Provides deep resilience during life transitions, grief, uncertainty, and aging.',
        'Unites personal peace with meaningful service to family and society.',
      ],
      cautions: [
        'Do not treat mystical experiences or physical flexibility as final proof of spiritual maturity.',
        'Avoid escapist indifference; genuine liberation deepens empathy rather than cold detachment.',
      ],
      reference: 'Katha Upanishad 1.3.10–11, 2.3.11; Patanjali Yoga Sutras 1.3, 4.34; Bhagavad Gita 2.55–2.72',
    },
    {
      num: 9,
      title: 'Can One Person Follow More Than One Path of Yoga?',
      sanskritTerm: 'समन्वय योग (Samanvaya Yoga / Integral Synthesis)',
      coreMeaning:
        'Yes—not only can one person follow more than one path, most classical masters strongly encourage blending them harmoniously while keeping one primary anchor. Because human life naturally involves thinking, feeling, acting, and resting in awareness every single day, an integrated practice prevents stagnation and deepens authenticity.',
      scripturalContext:
        'The Bhagavad Gita itself is a masterclass in integration (Samanvaya): Arjuna is instructed to act selflessly (Karma) with steady knowledge of the eternal Self (Jnana), serene meditative focus (Dhyana), and loving surrender (Bhakti). Modern exponents such as Sri Aurobindo (Integral Yoga) and Swami Sivananda ("Serve, Love, Give, Purify, Meditate, Realize") echo this exact holistic blend.',
      keyPrinciples: [
        'Adopt one primary path as your daily backbone so effort stays focused and consistent.',
        'Support it with gentle practices from complementary paths—e.g., short Gita reading (Jnana), morning gratitude/chanting (Bhakti), honest service (Karma), and breath/stillness (Raja).',
        'Adjust proportions gracefully as life responsibilities shift without abandoning daily discipline.',
      ],
      modernRelevance: [
        'Ideal for busy modern householders balancing jobs, parenting, wellness, and inner growth.',
        'Keeps long-term practice fresh, compassionate, and well-rounded across decades.',
        'Bridges the gap between mat practice and real-world conduct at home and work.',
      ],
      cautions: [
        'Avoid spreading yourself too thin across a dozen techniques with zero daily consistency.',
        'Maintain depth in one core anchor before layering advanced practices.',
      ],
      reference: 'Bhagavad Gita 6.46–6.47, 18.55–18.66; Swami Sivananda’s Integral Synthesis',
    },
    {
      num: 10,
      title: 'Essential Things to Know Before Choosing a Yoga Path',
      sanskritTerm: 'साधक तैयारी (Sadhaka Preparation)',
      coreMeaning:
        'Choosing a yoga path does not require rushing into lifelong vows; it begins with honest self-observation, realistic scheduling, respect for ethical foundations, and finding trustworthy guidance. A thoughtful start prevents discouragement and builds a sustainable rhythm that lasts for years.',
      scripturalContext:
        'Classical manuals begin with foundational prerequisites: sincere curiosity (Jijnasa), discrimination (Viveka), steadiness (Abhyasa), ethical character (Yama-Niyama), and openness to wise instruction (Guru/Sat-sanga). Patanjali advises in Yoga Sutra 1.14 that practice becomes firmly rooted only when performed for a long time, without interruption, and with earnest reverence.',
      keyPrinciples: [
        'Assess your daily schedule honestly—20 focused minutes every morning beats two hours once a week.',
        'Notice what genuinely nourishes your mind: quiet study, chanting, physical movement, breathing, or selfless service.',
        'Seek qualified, humble teachers who demonstrate steadiness, ethics, and clear knowledge rather than hype.',
        'Commit to a gentle trial period (e.g., 40–90 days) before judging whether a path resonates with you.',
      ],
      modernRelevance: [
        'Prevents overwhelm among beginners facing thousands of conflicting online yoga styles.',
        'Clarifies safety expectations—medical clearance for strenuous postures or breath retention.',
        'Encourages patient, realistic habit formation instead of quick-fix expectations.',
      ],
      cautions: [
        'Never ignore sharp pain, dizziness, or emotional distress in the name of pushing through a discipline.',
        'Avoid teachers who demand blind financial obedience or isolate students from healthy family ties.',
      ],
      reference: 'Patanjali Yoga Sutras 1.12–1.14, 2.30–2.45; Hatha Yoga Pradipika 1.15–1.16',
    },
  ]),
};
