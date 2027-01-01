import type { SyllabusChapter } from '../syllabusData';
import { makeUnit13Topics } from './helpers';

export const UNIT_13_CHAPTER_2: SyllabusChapter = {
  id: 'u13-c2',
  slug: 'history-and-origins-of-meditation',
  chapterCode: 'Chapter 2',
  title: 'History and Origins of Meditation',
  topics: makeUnit13Topics(2, [
    {
      num: 1,
      title: 'Ancient Meditative Traditions of India',
      sanskritTerm: 'Bharatiya Dhyana Parampara',
      duration: '15 min study',
      coreMeaning:
        'The Indian subcontinent holds the longest, richest, most continuously documented history of meditative science on Earth—stretching back thousands of years across Indus-era contemplative iconography, Vedic hymnody, Upanishadic forest academies, Shramana monastic lineages (Buddhist and Jain), Bhagavad Gita synthesis, Patanjali’s classical codification, Tantric/Hatha manuals, and living contemporary schools. Across all these diverse streams, one golden thread endures: suffering arises from clouded, restless perception, and direct calm inward inquiry leads toward clarity and freedom.',
      classicalContext:
        'Archaeological artifacts such as seated contemplative seals from the Indus-Sarasvati civilization (Harappa and Mohenjo-daro, c. 2500–1900 BCE) are frequently studied by historians alongside later Vedic, Upanishadic, Buddhist, and Jain texts—illustrating India’s millennia-long reverence for upright seated stillness.',
      practicalGuidance: [
        'Approach your daily sit with quiet appreciation for its vast shared human heritage—diverse traditions refined distinct doors (breath, mantra, inquiry, kindness, stillness) leading toward the same clear peace.',
      ],
      psychoPhysiology: [
        'Cross-historical consistency across independent Indian traditions demonstrates that upright stillness, slow breathing, and sustained non-reactive attention tap universal human neurophysiology.',
      ],
      precautions: [
        'Distinguish clearly between interpretive historical possibilities (like early Indus seals) and firmly dated written scriptures (Vedas, Upanishads, Pali Canon, Yoga Sutras).',
      ],
      reference: 'Georg Feuerstein, The Yoga Tradition; Gavin Flood, An Introduction to Hinduism; Historical surveys of Indian meditation.',
    },
    {
      num: 2,
      title: 'Concepts of Meditation (Dhi / Dhyana) in the Vedas',
      sanskritTerm: 'Vaidika Dhi & Upasana',
      duration: '15 min study',
      coreMeaning:
        'In the earliest Vedic literature (Rigveda, Samaveda, Yajurveda, Atharvaveda), explicit technical posture manuals had not yet been codified; instead, contemplative seeds appear vibrantly under terms like Dhi (radiant intuitive vision/meditation), Manisha (deep thoughtful reflection), Tapas (focused inner warmth/discipline), and Upasana ("sitting near" in reverent contemplation). The Vedic Rishis listened deeply to cosmic harmony (Rta) through rhythmic chant, silence, fire symbolism, and luminous dawn contemplation.',
      classicalContext:
        'The Rigveda’s Gayatri Mantra (3.62.10)—invoking solar brilliance to illumine our contemplative intellect (dhi)—stands as one of humanity’s oldest enduring meditative prayers. Later Brahmanas and Aranyakas ("forest treatises") gradually shifted focus from outer ritual sacrifice toward internal meditative Upasana.',
      practicalGuidance: [
        'Experience the Vedic spirit gently by sitting near natural dawn light, reciting one simple calming mantra or reflective aspiration slowly aloud, then resting inside the silent resonance that follows.',
      ],
      psychoPhysiology: [
        'Rhythmic metered chanting naturally lengthens exhalation (~5–6 breaths/min resonance), promoting steady heart-rate variability and calm prefrontal clarity before silent contemplation.',
      ],
      precautions: [
        'Understand Vedic contemplation in its historical progression without forcing modern anatomical claims back onto archaic poetic hymns.',
      ],
      reference: 'Rigveda (3.62.10, 10.129 Nasadiya Sukta); Aranyakas & Early Upasana studies.',
    },
    {
      num: 3,
      title: 'References to Meditation in the Upanishads (Katha, Shvetashvatara, Mandukya, Brihadaranyaka)',
      sanskritTerm: 'Upanishadik Dhyana',
      duration: '15 min study',
      coreMeaning:
        'The Upanishads mark the magnificent philosophical flowering of inward contemplation in India: shifting decisively from outer ceremonial forms to direct introspective investigation of consciousness (Atman and Brahman). Four cornerstone Upanishads illuminate meditation with extraordinary clarity: Katha Upanishad (the famous chariot allegory and turning senses inward, 2.1.1 & 2.3.10–11); Shvetashvatara Upanishad (concrete posture instructions: upright three-part body alignment, quiet cave/grove, steady nasal breath, 2.8–15); Mandukya Upanishad (analyzing waking, dreaming, deep sleep, and pure witnessing Turiya through OM); and Brihadaranyaka Upanishad (hearing, reflecting, and deeply meditating: Shravana, Manana, Nididhyasana).',
      classicalContext:
        'Composed broadly between c. 800–200 BCE, these dialogues established the foundational vocabulary later distilled by Patanjali, Shankara, and Hatha masters.',
      practicalGuidance: [
        'Practice the classical three-step Upanishadic contemplative sequence (Brihadaranyaka 2.4.5): Shravana (listen attentively to one clear truth/verse) -> Manana (reflect gently without hurry) -> Nididhyasana (rest quietly absorbed in its serene meaning).',
      ],
      psychoPhysiology: [
        'Shvetashvatara’s physical cues (level torso, neck, and head + quiet clean environment + rhythmic breath) mirror modern ergonomic and autonomic prerequisites for calm prefrontal attention.',
      ],
      precautions: [
        'Read deep non-dual Mandukya verses gently with grounded daily presence—intellectual speculation alone never substitutes for calm ethical living.',
      ],
      reference: 'Katha (1.3, 2.1.1, 2.3.10), Shvetashvatara (2.8–15), Mandukya (1–12), & Brihadaranyaka (2.4.5) Upanishads.',
    },
    {
      num: 4,
      title: 'Ancient Rishis and Traditional Meditative Sadhana',
      sanskritTerm: 'Rishi Tapas & Dhyana',
      duration: '15 min study',
      coreMeaning:
        'The ancient Rishis (literally "seers" of truth—including legendary sages such as Vasishtha, Vishvamitra, Yajnavalkya, Gargi, Maitreyi, Kapila, and Vyasa) pioneered holistic meditative sadhana woven directly into nature, simplicity, ethical integrity, and deep questioning. Rather than isolating intellect from lived life, they cultivated Tapas (focused heat/discipline), Brahmacharya (energy stewardship), Svadhyaya (self-inquiry), and long quiet contemplation in forest hermitages (Ashramas) to discover enduring laws of mind, breath, and cosmos.',
      classicalContext:
        'Notable Upanishadic dialogues honor both male and female seers (such as Gargi Vachaknavi and Maitreyi in Brihadaranyaka Upanishad), demonstrating that rigorous contemplative inquiry belonged historically to fearless seekers of truth across genders.',
      practicalGuidance: [
        'Bring one small "ashrama habit" into modern city life: a tidy corner dedicated strictly to study and meditation, free of screens, clutter, and loud background media.',
      ],
      psychoPhysiology: [
        'Low-stimulation natural environments (attention restoration theory) markedly replenish depleted executive focus compared with busy urban digital settings.',
      ],
      precautions: [
        'Emulate the Rishis’ mental clarity, simplicity, and humility—not extreme medieval physical starvation or self-harm.',
      ],
      reference: 'Brihadaranyaka Upanishad (Gargi & Maitreyi dialogues); Classical Ashrama contemplative heritage.',
    },
    {
      num: 5,
      title: 'Dhyana Yoga in the Bhagavad Gita (Chapter 6 — Atma Samyama Yoga)',
      sanskritTerm: 'Gita Dhyana Yoga (Ch. 6)',
      duration: '15 min study',
      coreMeaning:
        'Chapter 6 of the Bhagavad Gita—titled Dhyana Yoga or Atma Samyama Yoga ("Yoga of Self-Mastery and Meditation")—stands as one of the world’s most balanced, practical, compassionate manuals of meditation. Sri Krishna covers every essential detail: setting a clean steady seat neither too high nor too low (6.11), holding body, head, and neck straight and calm gazing softly toward the nose axis (6.13), practicing moderation in food, sleep, work, and recreation (Yukta-ahara-vihara, 6.17), comparing the steady mind to an unflickering lamp flame in a windless room (6.19), returning gently whenever the mind wanders (6.26), and assuring Arjuna kindly that consistent practice (Abhyasa) and non-attachment (Vairagya) tame even a stubborn wind-like mind (6.34–35).',
      classicalContext:
        'Crucially, the Gita marries inner meditation inseparably with active worldly duty (Karma Yoga) and loving equanimity toward all beings (6.29–32)—teaching that genuine meditators see the same quiet dignity in everyone.',
      practicalGuidance: [
        'Audit your daily life against Gita 6.17 (moderation): balanced meals, adequate sleep, regular active work, and refreshing rest stabilize meditation far faster than frantic all-or-nothing sprints.',
        'Keep the unforgettable image of the calm unflickering lamp flame (6.19) as a gentle visual anchor during quiet sitting.',
      ],
      psychoPhysiology: [
        'Moderate circadian rhythms (sleep/meal regularity) stabilize hypothalamic-pituitary-adrenal (HPA) cortisol curves, directly enabling calm alert meditation.',
      ],
      precautions: [
        'Avoid extremes of fasting, sleep deprivation, or frantic overwork—the Gita expressly states (6.16) that meditation fails for both the severely over-indulgent and the severely self-starving!',
      ],
      reference: 'Bhagavad Gita (Chapter 6: 6.5–35, especially 6.11–19, 6.26, 6.34–35).',
    },
    {
      num: 6,
      title: 'Meditation in the Patanjali Yoga Sutras (Samyama: Dharana, Dhyana, Samadhi)',
      sanskritTerm: 'Patanjala Samyama',
      duration: '15 min study',
      coreMeaning:
        'Maharshi Patanjali’s Yoga Sutras (c. 200–400 CE) distilled millennia of Indian meditative experimentation into 196 razor-sharp aphorisms centered on psychological mastery. Its meditative climax unites the final three internal limbs (Antaranga Yoga) into a single seamless triad named Samyama (3.4): Dharana (holding attention steadily on one space, 3.1), Dhyana (unbroken continuous flow of awareness toward that object, 3.2), and Samadhi (deep unified absorption where only the essence shines forth, 3.3). Patanjali also generously lists multiple accessible doorways in Chapter 1 (1.33–39)—cultivating friendliness/compassion, breath serenity, inner light, serene saints, or any uplifting wholesome object.',
      classicalContext:
        'Notice Patanjali’s remarkably non-dogmatic clinical precision: he maps mental states, distractions (Vikshepas), emotional poisons, and progressive calm without demanding sectarian belief—making his framework universally influential across modern psychology.',
      practicalGuidance: [
        'Practice Patanjali’s four heart-purifying attitudes (Brahmaviharas, 1.33) right alongside daily meditation: friendliness toward the happy (Maitri), compassion for the suffering (Karuna), joy for the virtuous (Mudita), and calm equanimity toward error (Upeksha).',
      ],
      psychoPhysiology: [
        'Patanjali’s Ashtanga architecture mirrors multi-component cognitive-behavioral and autonomic training: ethical stress reduction -> posture -> paced breathing -> sensory calm -> focused attention -> sustained flow.',
      ],
      precautions: [
        'Chapter 3 lists classical subtle attainments (Vibhutis/Siddhis) arising from deep Samyama, yet Patanjali immediately warns (3.37) that chasing powers actually OBSTRUCTS true liberation!',
      ],
      reference: 'Patanjali Yoga Sutras (1.12–16, 1.33–39, 3.1–8, 3.37).',
    },
    {
      num: 7,
      title: 'Buddhist Meditation Traditions (Samatha, Vipassana, Anapanasati, Metta)',
      sanskritTerm: 'Bauddha Bhavana',
      duration: '15 min study',
      coreMeaning:
        'Born on Indian soil through Siddhartha Gautama (the Buddha, c. 5th–4th century BCE), Buddhist meditation (Bhavana, "mental cultivation") systematically refined four globally beloved contemplative pillars: (1) Samatha (tranquil serenity and one-pointed calm stabilization), (2) Vipassana (clear insight directly observing impermanence, sensation, and non-clinging), (3) Anapanasati (mindfulness of natural breathing—observing inhalation and exhalation with clear bodily awareness), and (4) Metta Bhavana (loving-kindness meditation radiating warm goodwill first toward oneself, loved ones, neutral people, difficult people, and all beings).',
      classicalContext:
        'Classical Indian texts such as the Satipatthana Sutta, Anapanasati Sutta, and Visuddhimagga deeply enriched global meditation science—and directly inspired modern secular mindfulness programs such as MBSR (Mindfulness-Based Stress Reduction).',
      practicalGuidance: [
        'Explore gentle Metta briefly at the close of breath meditation: silently wish "May I be safe, peaceful, healthy, and at ease"—then gently widen the exact same warm wish outward to loved ones, neighbors, and all living beings.',
      ],
      psychoPhysiology: [
        'Samatha and Anapanasati robustly strengthen sustained attention and calm vagal tone; Metta loving-kindness increases positive affect, empathy networks, and prosocial resilience; Vipassana fosters non-reactive sensory clarity.',
      ],
      precautions: [
        'Intensive multi-day silent Vipassana retreats can be emotionally demanding; beginners managing severe trauma or unstable psychiatric conditions should consult clinicians before attending long silent retreats.',
      ],
      reference: 'Anapanasati & Satipatthana Suttas (Pali Canon); Visuddhimagga; Modern MBSR & loving-kindness clinical studies.',
    },
    {
      num: 8,
      title: 'Jain Meditation Traditions (Preksha Dhyana, Kayotsarga, Dharmya and Shukla Dhyana)',
      sanskritTerm: 'Jaina Dhyana Parampara',
      duration: '15 min study',
      coreMeaning:
        'Grounded in radical non-violence (Ahimsa), equanimity, and self-restraint taught across the Tirthankara lineage culminating in Vardhamana Mahavira, Jain meditation preserves a crystal-clear ethical and contemplative heritage. Key classic pillars include: Kayotsarga ("abandonment of the body"—deeply relaxed, upright or supine conscious stillness releasing all muscular holding, remarkably similar to progressive body-scan/Shavasana!), Preksha Dhyana (a modern classical synthesis formalized by Acharya Mahapragya emphasizing deep perception of breath, body, and subtle psychic centers), Dharmya Dhyana (virtuous reflection on truth, compassion, and release), and Shukla Dhyana (pure luminous absorption of advanced sages).',
      classicalContext:
        'Ancient Jain Agamas and Haribhadra Suri’s comparative Yoga treatises actively engaged Patanjala and Buddhist contemplative thinkers inside lively ancient Indian philosophical dialogue.',
      practicalGuidance: [
        'Experience gentle Kayotsarga for 5 minutes: sit upright or lie supine softly, consciously scan and melt tension away from toes -> calves -> knees -> hips -> abdomen -> shoulders -> jaw -> brow, resting calmly detached from restless movement.',
      ],
      psychoPhysiology: [
        'Systematic body-scan stillness (Kayotsarga) measurably lowers resting muscle EMG tension, slows respiration, and soothes sympathetic arousal—providing excellent restorative stress relief.',
      ],
      precautions: [
        'Approach standing Kayotsarga softly with slightly unlocked knees to avoid fainting/blood pooling in calves if prone to low blood pressure.',
      ],
      reference: 'Jain Agamas (Tattvartha Sutra); Acharya Mahapragya, Preksha Dhyana texts.',
    },
    {
      num: 9,
      title: 'Evolution of Meditation Across Hindu Traditions (Vedanta, Shaiva, Shakta, Vaishnava, and Hatha)',
      sanskritTerm: 'Vividha Dhyana Marga',
      duration: '15 min study',
      coreMeaning:
        'India’s spiritual genius never locked meditation inside one narrow mold; instead, rich contemplative streams blossomed to honor diverse human temperaments: (1) Advaita Vedanta (self-inquiry "Who am I?" and Nididhyasana on pure non-dual awareness); (2) Shaiva traditions (Kashmir Shaivism’s Vijnana Bhairava Tantra offering 112 luminous awareness doorways across breath, sound, awe, and stillness); (3) Shakta traditions (contemplating creative sacred presence through Mantra, Yantra, and inner vitality); (4) Vaishnava/Bhakti traditions (loving Japa, Smarana, and sweet heart-centered Kirtan absorption); and (5) Hatha Yoga (preparing body, breath, Bandhas, Mudras, and Nada listening so Raja meditation ripens effortlessly).',
      classicalContext:
        'This magnificent pluralism confirms a deeply reassuring principle: emotional hearts gravitate toward Bhakti contemplation, analytical minds toward Vedantic inquiry, somatic learners toward Hatha/Pranayama, and aesthetic listeners toward Nada/Mantra.',
      practicalGuidance: [
        'Explore gently over time which classical doorway naturally opens quiet joy and steadiness in your heart—and honor that path sincerely without dismissing others.',
      ],
      psychoPhysiology: [
        'Matching contemplative method to individual temperament markedly improves long-term adherence, emotional resonance, and psychological wellbeing.',
      ],
      precautions: [
        'Avoid sectarian rigidity claiming only one traditional lineage holds exclusive access to quiet clarity and kindness.',
      ],
      reference: 'Vijnana Bhairava Tantra; Vivekachudamani; Narada Bhakti Sutras; Hatha Yoga Pradipika.',
    },
    {
      num: 10,
      title: 'From Ancient Meditative Methods to Modern Meditation Practices',
      sanskritTerm: 'Prachina se Adhunika Dhyana',
      duration: '15 min study',
      coreMeaning:
        'Over the past century, India’s contemplative heritage stepped gracefully out of Himalayan caves and monastic halls into universities, hospitals, schools, workplaces, and homes worldwide. Visionary Indian teachers (Swami Vivekananda, Paramahansa Yogananda, Maharshi Mahesh Yogi, Swami Sivananda, Ramana Maharshi, Acharya Mahapragya, and S.N. Goenka) alongside clinical pioneers (Herbert Benson’s Relaxation Response and Jon Kabat-Zinn’s MBSR) translated timeless techniques into accessible daily protocols—supported today by fMRI, EEG, and clinical trials validating benefits for stress, anxiety prevention, emotional resilience, and attention.',
      classicalContext:
        'While modern adaptations wisely strip away sectarian barriers and emphasize 10-to-20-minute daily accessibility, Yoga Samhitha preserves the full depth connecting modern clinical benefits smoothly back to their living ethical and philosophical roots.',
      practicalGuidance: [
        'Honor both wings: enjoy evidence-based secular stress-relief tools inside clinics and workplaces while studying classical Sanskrit depth sincerely so Yoga’s full wisdom stays intact.',
      ],
      psychoPhysiology: [
        'Over four decades of clinical research support moderate meditation for reducing perceived stress, preventing depressive relapse (MBCT), softening chronic pain reactivity, and enhancing attentional control.',
      ],
      precautions: [
        'Watch out for shallow commercialization reducing ancient meditation to quick productivity hacks while discarding compassion, honesty, and humility.',
      ],
      reference: 'Herbert Benson, The Relaxation Response; Jon Kabat-Zinn, Full Catastrophe Living; Modern meta-analyses on meditation.',
    },
  ]),
};
