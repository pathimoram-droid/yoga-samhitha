import type { SyllabusUnit } from './syllabusData';

interface ChapterSpec {
  number: number;
  title: string;
  topics: string[];
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function buildUnit(
  unitNumber: number,
  unitTitle: string,
  overview: string,
  chapters: ChapterSpec[]
): SyllabusUnit {
  const unitSlug = `unit-${unitNumber}-${slugify(unitTitle)}`;
  return {
    id: unitSlug,
    unitCode: `Unit ${unitNumber}`,
    title: unitTitle,
    overview,
    chapters: chapters.map((chap) => {
      const chapSlug = `chapter-${chap.number}-${slugify(chap.title)}`;
      return {
        id: `${unitSlug}-${chapSlug}`,
        slug: chapSlug,
        chapterCode: `Chapter ${chap.number}`,
        title: chap.title,
        topics: chap.topics.map((topicTitle, idx) => ({
          id: `${unitSlug}-c${chap.number}-t${idx + 1}`,
          title: `${idx + 1}. ${topicTitle}`,
          duration: 'Stage 2 Lesson',
          isPlaceholder: true,
          meaningTheory: `Stage 2 curriculum content for "${topicTitle}" (${unitTitle} — Chapter ${chap.number}: ${chap.title}) will be expanded here with classical sutra commentary, practical insights, and structured study notes.`,
          stepByStepPractice: [
            'Detailed guided reflection and practical study steps for this topic will be added in Stage 2.',
          ],
          benefits: [
            'Key learning outcomes and philosophical takeaways for this topic will be published in Stage 2.',
          ],
          precautions: [
            'Specific cautions and study notes for this topic will be added in Stage 2.',
          ],
          references: `YOGA SAMHITHA Level 1 Syllabus — Unit ${unitNumber}: ${unitTitle} · Chapter ${chap.number}: ${chap.title}`,
        })),
      };
    }),
  };
}

export const LEVEL_1_UNIT_4: SyllabusUnit = buildUnit(
  4,
  'Patanjali Yoga Darshana — The Science and Philosophy of Yoga',
  "In this unit, we systematically study Patanjali's Yoga Darshana from beginning to end, exploring the history and philosophy of the Yoga Sutras, the nature of mind, Chitta Vrittis, Kleshas, Karma, Samadhi, Ashtanga Yoga, and Kaivalya.",
  [
    {
      number: 1,
      title: 'Introduction to Maharishi Patanjali',
      topics: [
        'Who is Maharishi Patanjali?',
        'Birth and historical background of Patanjali',
        'Puranic and historical references to Maharishi Patanjali',
        'Introduction to the works of Maharishi Patanjali',
        'Purpose behind composing the Yoga Sutras',
        'Yoga traditions prior to Patanjali',
        'Place of Patanjali in ancient Indian philosophy',
        "Why is Patanjali's Yoga Darshana unique?",
        'Guru-Shishya lineage and propagation of the Yoga Sutras',
        "Relevance of Patanjali's Yoga Darshana in the modern world",
      ],
    },
    {
      number: 2,
      title: 'Structure of Yoga Sutras',
      topics: [
        'What are the Yoga Sutras?',
        'Meaning of the word "Sutra"',
        'Overall structure of the Yoga Sutras',
        'Introduction to Samadhi Pada',
        'Introduction to Sadhana Pada',
        'Introduction to Vibhuti Pada',
        'Introduction to Kaivalya Pada',
        'Relationship among the four Padas',
        'Language and brevity of the Yoga Sutras',
        'Proper method of studying the Yoga Sutras',
      ],
    },
    {
      number: 3,
      title: 'The True Definition of Yoga',
      topics: [
        '"Yogas Chitta Vritti Nirodhah" — Complete introduction',
        'What is Chitta?',
        'What is Vritti?',
        'What is Nirodha?',
        'Why is regulation of Chitta Vrittis necessary?',
        '"Tada Drashtuh Svarupe Avasthanam"',
        'State of the Seer during Vrittis',
        'Difference between the Seer (Drashta) and the Seen (Drishya)',
        "Yoga and resting in one's true nature",
        "Ultimate goal of Yoga according to Patanjali's definition",
      ],
    },
    {
      number: 4,
      title: 'Nature of Chitta',
      topics: [
        'What is Chitta?',
        'Difference among Manas, Buddhi, and Ahamkara',
        'Relationship between Chitta and thoughts',
        'How does Chitta function?',
        'How are memories stored in Chitta?',
        'Chitta and experiences',
        'Restless nature of Chitta',
        'Chitta and the senses',
        'Chitta and introversion',
        'What is Chitta Shuddhi (Purification of Chitta)?',
      ],
    },
    {
      number: 5,
      title: 'The Five Modifications of Mind (Chitta Vrittis)',
      topics: [
        'What are Chitta Vrittis?',
        'Pramana — Right knowledge',
        'Viparyaya — Misconception / Wrong knowledge',
        'Vikalpa — Imagination / Conceptualization',
        'Nidra — Sleep state of mind',
        'Smriti — Memory',
        'Differences among the five Vrittis',
        'How do thoughts influence our behavior?',
        'Chitta Vrittis and daily life',
        "Patanjali's method for regulating Chitta Vrittis",
      ],
    },
    {
      number: 6,
      title: 'Abhyasa and Vairagya',
      topics: [
        'What is Abhyasa (Practice)?',
        'Importance of continuous practice',
        'What is long-term practice (Dirghakala)?',
        'Nairantarya — Uninterrupted continuity in practice',
        'Satkarasevita — Practice with devotion and reverence',
        'What is Vairagya (Detachment)?',
        'Difference between Vairagya and indifference',
        'Apara Vairagya (Lower Detachment) and Para Vairagya (Supreme Detachment)',
        'Relationship between Abhyasa and Vairagya',
        'Abhyasa and Vairagya in daily life',
      ],
    },
    {
      number: 7,
      title: 'Ishvara and Pranava',
      topics: [
        "Ishvara in Patanjali's Yoga Darshana",
        'Ishvara — Purusha Vishesha (Special Purusha)',
        'Ishvara untouched by Kleshas, Karmas, and Samskaras',
        "Concept of Ishvara's omniscience",
        'What is Pranava?',
        'Omkara and the principle of Ishvara',
        'Importance of Omkara Japa',
        'Omkara chanting and contemplation of its meaning',
        'What is Ishvara Pranidhana?',
        "Devotion (Bhakti) and Patanjali's Yoga Darshana",
      ],
    },
    {
      number: 8,
      title: 'Obstacles to Yoga (Antarayas)',
      topics: [
        'What are Antarayas in Yoga Sadhana?',
        'Vyadhi — Physical illness',
        'Styana — Mental dullness / inertia',
        'Samshaya — Doubt',
        'Pramada — Carelessness / negligence',
        'Alasya — Laziness / sloth',
        'Avirati — Sensual craving',
        'Bhrantidarshana — False perception',
        'Alabdhabhumikatva and Anavasthitatva',
        'Overcoming obstacles in Yoga Sadhana',
      ],
    },
    {
      number: 9,
      title: 'Mind Distractions and Solutions (Chitta Vikshepas)',
      topics: [
        'What are Chitta Vikshepas?',
        'Dukkha (Suffering) and Yoga practice',
        'Daurmanasya — Mental distress / frustration',
        'Angamejayatva — Unsteadiness of the body',
        'Irregularity of inhalation and exhalation',
        'Ekatattva Abhyasa (Single-pointed practice)',
        'Maitri Bhavana (Friendliness)',
        'Karuna Bhavana (Compassion)',
        'Mudita (Joyfulness) and Upeksha (Equanimity) attitudes',
        'Methods prescribed by Patanjali for mental tranquility (Chitta Prasadana)',
      ],
    },
    {
      number: 10,
      title: 'The Five Kleshas',
      topics: [
        'What are Kleshas (Afflictions)?',
        'Avidya — Spiritual ignorance',
        'Asmita — Egoism / I-ness',
        'Raga — Attachment',
        'Dvesha — Aversion / hatred',
        'Abhinivesha — Clinging to life and fear of death',
        'Relationship among the five Kleshas',
        'How do Kleshas affect human life?',
        'Identifying the roots of Kleshas',
        'Role of Yoga practice in removing Kleshas',
      ],
    },
    {
      number: 11,
      title: 'Karma, Samskaras and Rebirth',
      topics: [
        'What is Karma?',
        'What is Karmashaya (Storehouse of Karmas)?',
        'Karma and its consequences',
        'What are Samskaras?',
        'Difference between Vasanas and Samskaras',
        'Karma, Samskara, and the mind',
        'Relationship between birth and Karma',
        'Karmic fruits and life experiences',
        'What is Karmic bondage?',
        'Concept of liberation from Karmic bondage',
      ],
    },
    {
      number: 12,
      title: 'Kriya Yoga',
      topics: [
        'What is Kriya Yoga?',
        'Tapas — Self-discipline',
        'Svadhyaya — Self-study',
        'Ishvara Pranidhana — Surrender to the Divine',
        'The three limbs of Kriya Yoga',
        'Kriya Yoga and attenuation of Kleshas',
        'Kriya Yoga and purification of mind',
        'Kriya Yoga in daily life',
        'Kriya Yoga and spiritual practice',
        'Preparing for Samadhi through Kriya Yoga',
      ],
    },
    {
      number: 13,
      title: 'Introduction to Ashtanga Yoga',
      topics: [
        'What is Ashtanga Yoga?',
        'Meaning of the term "Ashtanga"',
        'Introduction to the eight limbs',
        'Importance of Yama and Niyama',
        'Asana and Pranayama',
        'What is Pratyahara?',
        'Dharana and Dhyana',
        'What is Samadhi?',
        'Interrelationship among the eight limbs',
        'Ultimate goal of Ashtanga Yoga',
      ],
    },
    {
      number: 14,
      title: 'Types of Samadhi',
      topics: [
        'What is Samadhi?',
        'Introduction to Samprajnata Samadhi',
        'Vitarka Samadhi',
        'Vichara Samadhi',
        'Ananda Samadhi',
        'Asmita Samadhi',
        'Asamprajnata Samadhi',
        'Sabija Samadhi (Seeded Samadhi)',
        'Nirbija Samadhi (Seedless Samadhi)',
        'Differences among the stages of Samadhi',
      ],
    },
    {
      number: 15,
      title: 'Vibhuti and Siddhis',
      topics: [
        'Introduction to Vibhuti Pada',
        'What is Samyama?',
        'Integration of Dharana, Dhyana, and Samadhi',
        'Concept of gaining knowledge through Samyama',
        'Vibhutis mentioned in the Yoga Sutras',
        'What are Siddhis (Psychic Powers)?',
        'Siddhis and the spiritual journey',
        'Obstacles caused by attachment to Siddhis',
        'Relationship between Siddhis and Samadhi',
        'Why is Kaivalya more important than Siddhis?',
      ],
    },
    {
      number: 16,
      title: 'Kaivalya and Liberation',
      topics: [
        'What is Kaivalya?',
        'Introduction to Kaivalya Pada',
        'Relationship between Purusha and Prakriti',
        'Difference between Purusha and Chitta',
        'What are Gunas?',
        'Sattva, Rajas, and Tamas Gunas',
        'Evolution of the Gunas',
        'What is Viveka Khyati?',
        "Realization of Purusha's true nature",
        'Dharmamegha Samadhi (Cloud of Dharma Samadhi)',
        'Philosophical relationship between Kaivalya and Moksha',
        "Ultimate liberation in Patanjali's Yoga Darshana",
      ],
    },
    {
      number: 17,
      title: 'Patanjali Yoga in Modern Life',
      topics: [
        'Patanjali Yoga in modern life',
        'Stress and Chitta Vrittis',
        'Anger and Kleshas',
        'Fear and Abhinivesha',
        'Desires and Raga',
        'Relationships and Yama-Niyama',
        'Work and the Karma Yoga outlook',
        'Concentration and Dharana',
        'Mental peace and Dhyana',
        "Life message of Patanjali's Yoga Darshana for modern humanity",
      ],
    },
  ]
);
