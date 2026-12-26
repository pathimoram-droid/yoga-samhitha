export interface SyllabusTopic {
  id: string;
  title: string;
  sanskritTerm?: string;
  duration: string;
  meaningTheory: string;
  stepByStepPractice: string[];
  benefits: string[];
  precautions: string[];
  references: string;
}

export interface SyllabusChapter {
  id: string;
  chapterCode: string;
  title: string;
  topics: SyllabusTopic[];
}

export interface SyllabusUnit {
  id: string;
  unitCode: string;
  title: string;
  chapters: SyllabusChapter[];
}

export interface SyllabusSection {
  id: string;
  sectionCode: string;
  title: string;
  subtitle: string;
  units: SyllabusUnit[];
}

export interface SyllabusCourse {
  id: string;
  level: string;
  title: string;
  shortTitle: string;
  code: string;
  totalHours: string;
  summary: string;
  sections: SyllabusSection[];
}

export const FUTURE_COURSES = [
  {
    id: 'level-3',
    level: 'Level 3',
    title: 'Level 3 — Advanced Yoga Therapy & Research',
    subtitle: 'Coming Soon',
    description:
      'Upcoming curriculum expansion covering clinical research methodology, biostatistics in Yoga Therapy, neuro-endocrinology of Pranayama, classical commentary studies (Vyasa Bhashya, Yoga Vasishtha), and hospital-based integrative case synthesis.',
    plannedUnits: [
      'Clinical Research Design & Evidence Synthesis',
      'Psychoneuroimmunology of Meditation & Yoga Nidra',
      'Advanced Sanskrit Textual Hermeneutics',
      'Hospital-Integrated Rehabilitation Protocols',
    ],
  },
];

export const SYLLABUS_COURSES: SyllabusCourse[] = [
  {
    id: 'level-1-ypi',
    level: 'Level 1',
    title: 'Level 1 — Yoga Protocol Instructor (YPI)',
    shortTitle: 'Level 1 — YPI',
    code: 'YCB-YPI',
    totalHours: '200 Hours (Theory 60 · Practical 140)',
    summary:
      'Foundational training framework covering classical yoga philosophy, daily sadhana, Common Yoga Protocol, cleansing practices, introductory pranayama, meditation, and structured lesson delivery.',
    sections: [
      {
        id: 'l1-sec-1',
        sectionCode: 'Section 1',
        title: 'Yoga Philosophy & Classical Texts',
        subtitle: 'Origins, definitions, foundational sutras, and holistic human constitution',
        units: [
          {
            id: 'l1-s1-u1',
            unitCode: 'Unit 1.1',
            title: 'Foundations & Classical Definitions',
            chapters: [
              {
                id: 'l1-s1-u1-c1',
                chapterCode: 'Chapter 1',
                title: 'Etymology, History & Streams of Yoga',
                topics: [
                  {
                    id: 'l1-topic-etymology',
                    title: 'Etymology of Yoga ("Yuj") & Key Classical Definitions',
                    sanskritTerm: 'युज् — Yuj (Union / Samadhi)',
                    duration: '45 min study',
                    meaningTheory:
                      'The word Yoga derives from the Sanskrit verbal root "Yuj", which traditionally carries three classical senses: Yujyate anena (that which unites individual awareness with universal consciousness), Yuj Samadhau (mental absorption and stillness), and Yuj Sanyamane (self-discipline and harmony). In classical scriptures, Maharshi Patanjali defines Yoga as "Yogash Chitta Vritti Nirodhah" (YS 1.2) — cessation of fluctuations in the mind-field. The Bhagavad Gita offers two practical definitions: "Samatvam Yoga Uchyate" (equanimity in success and failure, BG 2.48) and "Yogah Karmasu Kaushalam" (skill and detached excellence in action, BG 2.50).',
                    stepByStepPractice: [
                      'Sit upright in Sukhasana or Siddhasana with spine elongated and shoulders relaxed.',
                      'Recite the Sanskrit definitions slowly aloud three times, pausing to feel their inner meaning.',
                      'Reflect silently for 5 minutes on areas of daily life requiring greater equanimity (Samatva).',
                      'Maintain a quiet journal entry linking one personal action to selfless skillfulness (Karmasu Kaushalam).',
                    ],
                    benefits: [
                      'Establishes authentic philosophical grounding beyond purely physical exercise.',
                      'Cultivates inner balance, clarity of purpose, and ethical awareness.',
                      'Prepares the student to integrate breath, posture, and conduct harmoniously.',
                    ],
                    precautions: [
                      'Avoid treating classical Sanskrit verses as dry memorization; pair study with steady observation of the mind.',
                      'Respect diverse philosophical lineages (Samkhya, Vedanta, Hatha) without sectarian bias.',
                    ],
                    references: 'Patanjali Yoga Sutras 1.2–1.4; Bhagavad Gita 2.48, 2.50, 6.23; Katha Upanishad 2.3.11',
                  },
                  {
                    id: 'l1-topic-ashtanga',
                    title: 'Ashtanga Yoga — The Eight Limbs of Patanjali',
                    sanskritTerm: 'अष्टाङ्ग योग (Yama to Samadhi)',
                    duration: '60 min study',
                    meaningTheory:
                      'Outlined in Sadhana Pada (YS 2.29), Ashtanga Yoga presents a systematic eight-limbed progression for purifying conduct, body, breath, senses, and awareness. The five external limbs (Bahiranga) are Yama (social ethics: Ahimsa, Satya, Asteya, Brahmacharya, Aparigraha), Niyama (personal observances: Shaucha, Santosha, Tapas, Svadhyaya, Ishvara Pranidhana), Asana (steady, comfortable seat), Pranayama (vital energy regulation), and Pratyahara (sensory withdrawal). The three internal limbs (Antaranga / Samyama) are Dharana (focused concentration), Dhyana (unbroken meditative flow), and Samadhi (absorptive union).',
                    stepByStepPractice: [
                      'Choose one Yama (e.g., Ahimsa) and one Niyama (e.g., Santosha) to practice consciously each week.',
                      'Establish a daily 20-minute seated Asana practice prioritizing "Sthira Sukham Asanam" (steadiness with ease).',
                      'Transition smoothly into 5–10 minutes of rhythmic Nadi Shodhana Pranayama.',
                      'Allow awareness to withdraw gently inward (Pratyahara) and rest on one steady anchor such as the breath tip (Dharana).',
                    ],
                    benefits: [
                      'Builds complete ethical, physiological, emotional, and contemplative maturity.',
                      'Transforms posture practice from gymnastics into sustainable mind-body discipline.',
                      'Gradually reduces habitual anxiety and reactive stress patterns.',
                    ],
                    precautions: [
                      'Do not skip Yama and Niyama foundations while rushing into advanced physical poses or breath holds.',
                      'Approach Tapas (discipline) without self-punishment or violent strain.',
                    ],
                    references: 'Patanjali Yoga Sutras 2.28–2.55 & 3.1–3.8',
                  },
                ],
              },
              {
                id: 'l1-s1-u1-c2',
                chapterCode: 'Chapter 2',
                title: 'Panchakosha & Upanishadic Model',
                topics: [
                  {
                    id: 'l1-topic-panchakosha',
                    title: 'Taittiriya Upanishad & the Five Sheaths (Panchakosha)',
                    sanskritTerm: 'पञ्चकोश (Annamaya to Anandamaya)',
                    duration: '50 min study',
                    meaningTheory:
                      'Derived from the Brahmananda Valli of the Taittiriya Upanishad, the Panchakosha framework describes human existence as five interconnected concentric sheaths surrounding pure awareness (Atman). These are: Annamaya Kosha (physical food sheath), Pranamaya Kosha (vital energy and breath sheath), Manomaya Kosha (sensory-emotional mind sheath), Vijnanamaya Kosha (discerning intellect and intuition sheath), and Anandamaya Kosha (bliss and effortless harmony sheath). This model forms the cornerstone of Integrated Approach of Yoga Therapy (IAYT).',
                    stepByStepPractice: [
                      'Annamaya check: Perform gentle stretching and review sattvic meal hydration habits.',
                      'Pranamaya check: Observe the warmth and smoothness of nasal inhalation and exhalation.',
                      'Manomaya check: Notice prevailing emotions without judging or suppressing them.',
                      'Vijnanamaya & Anandamaya check: Rest in silent witness awareness listening to natural ambient sound.',
                    ],
                    benefits: [
                      'Explains why stress-driven disorders require breath, emotion, and lifestyle care rather than posture alone.',
                      'Offers a practical self-assessment template for every yoga session.',
                    ],
                    precautions: [
                      'Avoid treating the sheaths as isolated compartments; shifts in breath immediately influence emotion and muscle tone.',
                    ],
                    references: 'Taittiriya Upanishad, Brahmananda Valli (2.1–2.5)',
                  },
                ],
              },
            ],
          },
          {
            id: 'l1-s1-u2',
            unitCode: 'Unit 1.2',
            title: 'Classical Hatha & Bhakti Texts',
            chapters: [
              {
                id: 'l1-s1-u2-c1',
                chapterCode: 'Chapter 1',
                title: 'Bhagavad Gita & Hatha Yoga Pradipika Overview',
                topics: [
                  {
                    id: 'l1-topic-hyp',
                    title: 'Hatha Yoga Pradipika & Gheranda Samhita Essentials',
                    sanskritTerm: 'हठयोग प्रदीपिका · घेरण्ड संहिता',
                    duration: '55 min study',
                    meaningTheory:
                      'Swami Svatmarama’s Hatha Yoga Pradipika (15th century CE) structures Hatha practice around four pillars: Asana, Pranayama (including Kumbhakas), Mudra-Bandha, and Nadanusandhana (inner sound absorption). Sage Gheranda’s Gheranda Samhita presents Saptanga Yoga (seven-limbed training): Shatkarma (purification for steadiness), Asana (firmness), Mudra (stability), Pratyahara (calmness), Pranayama (lightness), Dhyana (perception), and Samadhi (isolation/liberation). Both texts emphasize moderation in food (Mitahara) and ethical preparation.',
                    stepByStepPractice: [
                      'Begin practice in a clean, well-ventilated space neither excessively hungry nor full (Mitahara).',
                      'Sequence practice classically: cleansing/loosening first, then asanas, followed by pranayama and quiet meditation.',
                      'Conclude with 5 minutes of quiet inner listening (preliminary Nadanusandhana).',
                    ],
                    benefits: [
                      'Provides clear structural sequencing for personal sadhana and group classes.',
                      'Balances Ha (solar/heating energy) and Tha (lunar/cooling energy) through breath.',
                    ],
                    precautions: [
                      'Classical Hatha cleansing kriyas and prolonged Kumbhakas require progressive training and competent supervision.',
                    ],
                    references: 'Hatha Yoga Pradipika 1.1–1.17, 1.58; Gheranda Samhita 1.9–1.11',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'l1-sec-2',
        sectionCode: 'Section 2',
        title: 'Practical Yoga Sadhana',
        subtitle: 'Invocations, loosening practices, Surya Namaskara, cleansing, postures, breathwork & relaxation',
        units: [
          {
            id: 'l1-s2-u1',
            unitCode: 'Unit 2.1',
            title: 'Opening Prayers, Vyayama & Surya Namaskara',
            chapters: [
              {
                id: 'l1-s2-u1-c1',
                chapterCode: 'Chapter 1',
                title: 'Pranava & Shanti Mantras',
                topics: [
                  {
                    id: 'l1-topic-shanti-mantra',
                    title: 'Pranava (Om) & Opening Shanti Invocation',
                    sanskritTerm: 'ॐ सह नाववतु (Saha Navavatu)',
                    duration: '10 min practice',
                    meaningTheory:
                      'Traditional yoga sessions open with Pranava (A-U-M) chanting and a Shanti Mantra such as "Om Saha Navavatu" (Katha/Taittiriya Upanishad) to harmonize the teacher, student, and ambient environment. Phonation produces gentle vagal stimulation and lengthens exhalation naturally.',
                    stepByStepPractice: [
                      'Sit steadily with palms joined in Anjali Mudra at the sternum.',
                      'Inhale deeply through the nose expanding the diaphragm softly.',
                      'Chant "Aaa" (felt at navel), "Uuu" (felt at chest), and "Mmm" (felt humming in the cranium) in a smooth 1:1:1 ratio.',
                      'Follow with "Om Saha Navavatu, Saha Nau Bhunaktu, Saha Viryam Karavavahai, Tejasvi Navadhitamastu Ma Vidvishavahai. Om Shantih Shantih Shantih."',
                      'Pause in quiet stillness for 10 seconds before beginning physical warm-up.',
                    ],
                    benefits: [
                      'Shifts the nervous system from sympathetic rush to receptive calm.',
                      'Improves vocal resonance, lung emptying, and group attentiveness.',
                    ],
                    precautions: [
                      'Never strain the throat or shout; keep pitch natural and resonant.',
                    ],
                    references: 'Taittiriya Upanishad Invocation; Mandukya Upanishad',
                  },
                ],
              },
              {
                id: 'l1-s2-u1-c2',
                chapterCode: 'Chapter 2',
                title: 'Sukshma Vyayama, Sthula Vyayama & 12-Step Surya Namaskara',
                topics: [
                  {
                    id: 'l1-topic-vyayama',
                    title: 'Sukshma & Sthula Vyayama (Joint Loosening & Conditioning)',
                    sanskritTerm: 'सूक्ष्म एवं स्थूल व्यायाम',
                    duration: '15–20 min practice',
                    meaningTheory:
                      'Sukshma Vyayama targets subtle micro-circulation across joints from neck to toes using synchronized breath, while Sthula Vyayama builds broader cardiovascular readiness and muscular warmth prior to static asana holds.',
                    stepByStepPractice: [
                      'Neck movements (Griva Sanchalana): gentle flexion-extension, lateral tilts, and slow half-circles.',
                      'Shoulder rotations (Skandha Chakra): 5 forward and 5 backward circles synced with breath.',
                      'Trunk twisting (Kati Shakti Vikasaka): slow rhythmic rotation keeping hips facing forward.',
                      'Knee flexing, ankle rotations, and toe curling to lubricate synovial joints.',
                      'Follow with gentle marching or Sarvangapushti for mild systemic warmth (Sthula Vyayama).',
                    ],
                    benefits: [
                      'Stimulates synovial fluid production and safely reduces morning stiffness.',
                      'Prevents muscle pulls during subsequent standing and seated postures.',
                    ],
                    precautions: [
                      'Avoid full backward neck rotation in cervical spondylosis or vertigo.',
                      'Move strictly within pain-free range of motion.',
                    ],
                    references: 'Common Yoga Protocol (MoA); Dhirendra Brahmachari Sukshma Vyayama',
                  },
                  {
                    id: 'l1-topic-surya-namaskara',
                    title: '12-Step Surya Namaskara with Beejaksharas',
                    sanskritTerm: 'द्वादश सूर्य नमस्कार',
                    duration: '20 min practice',
                    meaningTheory:
                      'Surya Namaskara weaves 12 rhythmic postures uniting forward bends, backward extensions, inversions, and breath synchronization. Paired with solar names (Dwadasha Nama) and Beejaksharas (Hram, Hrim, Hrum, Hraim, Hraum, Hrah), it awakens spinal agility, metabolic vigor, and mental focus.',
                    stepByStepPractice: [
                      '1. Pranamasana (Exhale) — Om Mitraya Namah / Om Hram',
                      '2. Hasta Uttanasana (Inhale) — Om Ravaye Namah / Om Hrim',
                      '3. Padahastasana (Exhale) — Om Suryaya Namah / Om Hrum',
                      '4. Ashwa Sanchalanasana Right (Inhale) — Om Bhanave Namah / Om Hraim',
                      '5. Parvatasana / Dandasana (Exhale) — Om Khagaya Namah / Om Hraum',
                      '6. Ashtanga Namaskara (Hold out/Exhale) — Om Pushne Namah / Om Hrah',
                      '7. Bhujangasana (Inhale) — Om Hiranyagarbhaya Namah / Om Hram',
                      '8. Parvatasana (Exhale) — Om Marichaye Namah / Om Hrim',
                      '9. Ashwa Sanchalanasana Left (Inhale) — Om Adityaya Namah / Om Hrum',
                      '10. Padahastasana (Exhale) — Om Savitre Namah / Om Hraim',
                      '11. Hasta Uttanasana (Inhale) — Om Arkaya Namah / Om Hraum',
                      '12. Pranamasana (Exhale) — Om Bhaskaraya Namah / Om Hrah',
                    ],
                    benefits: [
                      'Mobilizes the entire spine, shoulders, hips, and calves in a balanced arc.',
                      'Enhances cardiorespiratory stamina, digestion, and endocrine rhythm.',
                    ],
                    precautions: [
                      'Avoid rapid rounds in uncontrolled hypertension, severe hernia, acute slip disc, or late pregnancy.',
                      'Rest in Shavasana or Balasana after completing rounds until heart rate normalizes.',
                    ],
                    references: 'Classical Hatha Tradition; Swami Satyananda Asana Pranayama Mudra Bandha',
                  },
                ],
              },
            ],
          },
          {
            id: 'l1-s2-u2',
            unitCode: 'Unit 2.2',
            title: 'Shatkarmas, Asanas, Pranayama, Bandhas & Yoga Nidra',
            chapters: [
              {
                id: 'l1-s2-u2-c1',
                chapterCode: 'Chapter 1',
                title: 'Introductory Shatkarmas & Asanas',
                topics: [
                  {
                    id: 'l1-topic-shatkarmas-l1',
                    title: 'Kapalabhati, Jala Neti & Trataka (Level 1 Purification)',
                    sanskritTerm: 'षट्कर्म — कपालभाति · जल नेति · त्राटक',
                    duration: '25 min practice',
                    meaningTheory:
                      'Of the six classical Hatha cleansing practices (Shatkarmas), YPI emphasizes three gentle foundational techniques: Kapalabhati (frontal brain cleansing through active exhalation and passive inhalation), Jala Neti (lukewarm isotonic saline nasal irrigation), and Trataka (steady candle-flame gazing for ocular steadiness and concentration).',
                    stepByStepPractice: [
                      'Kapalabhati: Sit tall, perform gentle forceful abdominal exhalations through the nose letting inhalation rebound passively (30–60 strokes per round, 3 rounds).',
                      'Jala Neti: Use lukewarm saline water (half teaspoon non-iodized salt per 500ml sterile boiled/cooled water). Tilt head gently so water flows in one nostril and out the other while breathing gently through the mouth. Dry thoroughly with gentle sniffs.',
                      'Trataka: Place a steady ghee candle flame at eye level 2–3 feet away in a dim draft-free room. Gaze steadily without blinking until gentle tearing begins, then close eyes and observe the after-image.',
                    ],
                    benefits: [
                      'Clears sinus passages, reduces allergic congestion, and enhances respiratory efficiency.',
                      'Improves visual concentration, calm alertness, and pre-meditative steadiness.',
                    ],
                    precautions: [
                      'Avoid Kapalabhati in pregnancy, high blood pressure, active ulcer, hernia, or epilepsy.',
                      'Always use boiled, filtered lukewarm water for Jala Neti to eliminate any infection risk.',
                      'Avoid Trataka in acute glaucoma or photosensitive migraine.',
                    ],
                    references: 'Hatha Yoga Pradipika 2.22–2.36; Gheranda Samhita 1.12–1.60',
                  },
                  {
                    id: 'l1-topic-asanas-foundational',
                    title: 'Standing, Sitting, Prone & Supine Asana Families',
                    sanskritTerm: 'आसन (Sthira Sukham Asanam)',
                    duration: '45 min practice',
                    meaningTheory:
                      'Classical YPI protocol balances all four bodily orientations so the spine moves safely through axial elongation, lateral flexion, rotation, extension, and forward flexion. Representative poses include Tadasana, Vrikshasana, Trikonasana (Standing); Vajrasana, Bhadrasana, Ardha Ushtrasana, Vakrasana (Sitting); Makarasana, Bhujangasana, Shalabhasana (Prone); and Setu Bandhasana, Pawanmuktasana, Shavasana (Supine).',
                    stepByStepPractice: [
                      'Establish a firm foundation (feet/pelvis grounded) before elongating the spine.',
                      'Enter each posture gradually with breath coordination — inhale on expansion/extension, exhale on folding/twisting.',
                      'Hold steadily for 3–5 smooth natural breaths without grimacing or holding the breath.',
                      'Exit slowly along the reverse trajectory and pause briefly in neutral stance to feel rebound circulation.',
                    ],
                    benefits: [
                      'Builds balanced joint mobility, postural alignment, and muscular endurance.',
                      'Teaches effortless exertion (Prayatna Shaithilya) alongside calm awareness.',
                    ],
                    precautions: [
                      'Modify with props (blocks, folded blanket, chair) when stiffness restricts neutral spinal alignment.',
                      'Never push into sharp joint pain or tingling sensations.',
                    ],
                    references: 'Patanjali Yoga Sutras 2.46–2.48; Common Yoga Protocol',
                  },
                ],
              },
              {
                id: 'l1-s2-u2-c2',
                chapterCode: 'Chapter 2',
                title: 'Pranayama, Tri Bandhas & 5-Stage Yoga Nidra',
                topics: [
                  {
                    id: 'l1-topic-yoganidra',
                    title: 'Dhyana & 5-Stage Guided Yoga Nidra',
                    sanskritTerm: 'योग निद्रा — ध्यान',
                    duration: '30 min practice',
                    meaningTheory:
                      'Yoga Nidra is systematic conscious deep relaxation in Shavasana maintaining subtle inward awareness between wakefulness and sleep. Classical 5-stage structure covers: (1) Physical settling & Sankalpa (positive resolve), (2) Rotation of Consciousness across body parts, (3) Breath & subtle energy awareness, (4) Visualization / opposites of sensation, and (5) Repeating Sankalpa & gentle externalization.',
                    stepByStepPractice: [
                      'Lie comfortably in Shavasana with light support under knees and neck if needed; cover lightly with a cotton sheet.',
                      'Silently affirm a short positive present-tense Sankalpa three times.',
                      'Guide awareness systematically from right thumb through limbs, torso, and face without moving muscles.',
                      'Count backwards slowly with natural abdominal breaths (e.g., 27 to 1).',
                      'Evoke gentle calming imagery (cool moonlight, serene lake, morning forest), repeat Sankalpa, and awaken slowly turning to the right side.',
                    ],
                    benefits: [
                      'Deeply downregulates sympathetic hyperarousal and lowers perceived fatigue.',
                      'Improves sleep onset, emotional regulation, and memory consolidation.',
                    ],
                    precautions: [
                      'In severe clinical depression or trauma history, keep eyes softly open or practice seated grounding with a qualified therapist.',
                    ],
                    references: 'Mandukya Upanishad; Swami Satyananda Yoga Nidra',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'l1-sec-3',
        sectionCode: 'Section 3',
        title: 'Human Body Systems & Teaching Basics',
        subtitle: 'Foundational anatomy, physiology & 12-step lesson planning',
        units: [
          {
            id: 'l1-s3-u1',
            unitCode: 'Unit 3.1',
            title: 'Core Systems & Model Lesson Plan',
            chapters: [
              {
                id: 'l1-s3-u1-c1',
                chapterCode: 'Chapter 1',
                title: '12-Step Model Lesson Plan (1:2 Breathing Ratio)',
                topics: [
                  {
                    id: 'l1-topic-lesson-plan',
                    title: 'Teaching Methodology & 12-Step Model Lesson Plan',
                    sanskritTerm: 'अध्यापन पद्धति (1:2 Ratio)',
                    duration: '60 min lesson design',
                    meaningTheory:
                      'Effective yoga instruction follows a clear pedagogical arc balancing warming, effort, counter-pose, breath regulation, and integration. Using a gentle 1:2 inhalation-to-exhalation ratio (for example, 4 counts inhale : 8 counts exhale) during cool-down pranayama activates parasympathetic recovery.',
                    stepByStepPractice: [
                      'Steps 1–3: Seating & centering, Opening Prayer/Om chanting, Sukshma Vyayama loosening.',
                      'Steps 4–6: Standing postures, Balancing postures, Surya Namaskara (scaled to group ability).',
                      'Steps 7–9: Sitting postures & twists, Prone backbends, Supine restorative counter-poses.',
                      'Steps 10–12: Pranayama (Nadi Shodhana / Bhramari with calm 1:2 exhale), Guided relaxation / Meditation, Closing Shanti Mantra.',
                    ],
                    benefits: [
                      'Ensures safe progression, clear verbal cues, and balanced muscular loading for mixed-age classes.',
                    ],
                    precautions: [
                      'Always offer beginner modifications before demonstrating full classical expressions.',
                      'Avoid forcing breath retention (Kumbhaka) in general beginner group sessions.',
                    ],
                    references: 'Kaivalyadhama & MDNIY Yoga Teaching Methodology Guidelines',
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'level-2-ywi',
    level: 'Level 2',
    title: 'Level 2 — Yoga Wellness Instructor (YWI) & Yoga Therapy (IAYT)',
    shortTitle: 'Level 2 — YWI / IAYT',
    code: 'YCB-YWI-IAYT',
    totalHours: '400 Hours (Theory 140 · Practical & Clinical 260)',
    summary:
      'In-depth classical commentary on Patanjali’s 4 Padas, Chitta Bhumi/Vritti/Vikshepa, full Shatkarma purification, Ashta Kumbhakas, Tri Bandhas, Panchakosha IAYT clinical application, and systems physiology.',
    sections: [
      {
        id: 'l2-sec-1',
        sectionCode: 'Section 1',
        title: 'Advanced Yoga Philosophy & Psychology',
        subtitle: 'Four Padas of Patanjali, Chitta Vritti, Vikshepa & Bhagavad Gita psychology',
        units: [
          {
            id: 'l2-s1-u1',
            unitCode: 'Unit 1.1',
            title: 'Patanjali Yoga Sutras — All Four Padas',
            chapters: [
              {
                id: 'l2-s1-u1-c1',
                chapterCode: 'Chapter 1',
                title: 'Samadhi, Sadhana, Vibhuti & Kaivalya Padas',
                topics: [
                  {
                    id: 'l2-topic-four-padas',
                    title: 'Structural Synthesis of the 4 Padas & 196 Sutras',
                    sanskritTerm: 'समाधि · साधन · विभूति · कैवल्य पाद',
                    duration: '90 min study',
                    meaningTheory:
                      'Patanjali’s Yoga Sutras comprise 196 aphorisms arranged across four Padas: (1) Samadhi Pada (51 sutras) outlines the nature of mind, Abhyasa-Vairagya, and absorptive states; (2) Sadhana Pada (55 sutras) details Kriya Yoga, the five Kleshas (Avidya, Asmita, Raga, Dvesha, Abhinivesha), and the first five limbs of Ashtanga; (3) Vibhuti Pada (56 sutras) treats Dharana, Dhyana, Samadhi (Samyama), and transformative insights; (4) Kaivalya Pada (34 sutras) resolves subtle karma, perception, and liberation from identification with the mind.',
                    stepByStepPractice: [
                      'Study one sutra daily alongside Vyasa’s classical perspective rather than rushing chapters.',
                      'Apply Pratipaksha Bhavana (YS 2.33): whenever a disturbing thought arises, deliberately cultivate its constructive opposite.',
                      'Pair Abhyasa (consistent daily effort) with Vairagya (non-attachment to restless outcomes).',
                    ],
                    benefits: [
                      'Deepens psychological literacy for guiding stress, grief, and psychosomatic recovery.',
                      'Clarifies the therapeutic distinction between temporary symptom relief and deep mental clarity.',
                    ],
                    precautions: [
                      'Avoid chasing psychic powers (Siddhis) described in Vibhuti Pada; Patanjali notes they become obstacles to deep stillness.',
                    ],
                    references: 'Patanjali Yoga Sutras (1.1–4.34)',
                  },
                  {
                    id: 'l2-topic-chitta-bhumi',
                    title: 'Chitta Bhumi, 5 Vrittis & 9 Antarayas (Vikshepas)',
                    sanskritTerm: 'चित्तभूमि · चित्तवृत्ति · विक्षेप',
                    duration: '75 min study',
                    meaningTheory:
                      'Chitta manifests across five planes (Chitta Bhumis): Kshipta (scattered/restless), Mudha (dull/lethargic), Vikshipta (periodically focused), Ekagra (one-pointed), and Niruddha (completely still). Its five cognitive modulations (Vrittis) are Pramana (valid knowledge), Viparyaya (misconception), Vikalpa (verbal imagination), Nidra (sleep), and Smriti (memory). Nine obstacles (Antarayas / Vikshepas, YS 1.30) disrupt practice: Vyadhi (illness), Styana (apathy), Samshaya (doubt), Pramada (carelessness), Alasya (sloth), Avirati (craving), Bhranti Darshana (delusion), Alabdha Bhumikatva (lack of ground), and Anavasthitatva (instability).',
                    stepByStepPractice: [
                      'Notice your dominant Chitta Bhumi at the start of practice (restless, sluggish, or steady).',
                      'Use active movement if Mudha/lethargic, calming breath/exhale lengthening if Kshipta/restless.',
                      'Apply Maitri (friendliness), Karuna (compassion), Mudita (joy), and Upeksha (equanimity) — Chitta Prasadanam (YS 1.33) — to stabilize emotional turbulence.',
                    ],
                    benefits: [
                      'Equips instructors to tailor session energy precisely to each student’s mental state.',
                      'Transforms emotional triggers into clear diagnostic insight.',
                    ],
                    precautions: [
                      'Do not label a restless mind as "failure" — Vikshipta is the natural starting point for most modern practitioners.',
                    ],
                    references: 'Patanjali Yoga Sutras 1.5–1.11, 1.30–1.39',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'l2-sec-2',
        sectionCode: 'Section 2',
        title: 'Advanced Shatkarmas, Ashta Kumbhakas & Tri Bandhas',
        subtitle: 'Complete classical cleansing, eight breath retentions, energy locks & advanced mudras',
        units: [
          {
            id: 'l2-s2-u1',
            unitCode: 'Unit 2.1',
            title: 'Complete Shatkarma Cycle',
            chapters: [
              {
                id: 'l2-s2-u1-c1',
                chapterCode: 'Chapter 1',
                title: 'Dhauti, Shankhaprakshalana, Neti, Basti & Nauli',
                topics: [
                  {
                    id: 'l2-topic-full-shatkarma',
                    title: 'Vamana & Vastra Dhauti, Laghu Shankhaprakshalana & Sutra Neti',
                    sanskritTerm: 'धौति · शङ्खप्रक्षालन · सूत्र नेति · बस्ति · नौलि',
                    duration: '90 min study & supervised lab',
                    meaningTheory:
                      'Level 2 expands into the complete classical Hatha Shatkarmas: Dhauti (Vamana/Kunjal saline water gastric wash and Vastra Dhauti cloth strip cleansing), Laghu Shankhaprakshalana (gentle warm saline wash paired with 5 dynamic asanas: Tadasana, Tiryaka Tadasana, Kati Chakrasana, Tiryaka Bhujangasana, Udarakarshanasana), Sutra Neti (catheter nasal polishing), Basti (colonic cleansing), and Nauli (rectus abdominis isolation/churning).',
                    stepByStepPractice: [
                      'Always perform morning cleansing on an empty stomach under trained guidance.',
                      'Laghu Shankhaprakshalana: drink 2 glasses warm salted water, complete 8 rounds each of the 5 stretching postures, repeat cycle up to 3 rounds, then rest in Shavasana for 30–45 minutes.',
                      'Follow Shankhaprakshalana with a simple bland warm khichdi meal prepared with a spoon of ghee; avoid cold drafts, caffeine, and spicy foods for 24–48 hours.',
                    ],
                    benefits: [
                      'Traditionally clears excess mucus, sluggish digestive stasis, and nasal congestion.',
                      'Sharpens visceral proprioception and autonomic balance.',
                    ],
                    precautions: [
                      'Strictly contraindicated in uncontrolled hypertension, heart disease, peptic ulcers, hernia, pregnancy, menstruation, and severe renal disorders.',
                      'Vastra Dhauti, Sutra Neti, Basti, and Nauli should NEVER be attempted without direct in-person supervision from an experienced teacher.',
                    ],
                    references: 'Gheranda Samhita Chapter 1; Hatha Yoga Pradipika 2.24–2.35',
                  },
                ],
              },
            ],
          },
          {
            id: 'l2-s2-u2',
            unitCode: 'Unit 2.2',
            title: 'Ashta Kumbhakas & Tri Bandhas',
            chapters: [
              {
                id: 'l2-s2-u2-c1',
                chapterCode: 'Chapter 1',
                title: 'Eight Classical Pranayamas & Three Energy Locks',
                topics: [
                  {
                    id: 'l2-topic-ashta-kumbhaka',
                    title: 'Ashta Kumbhakas (Eight Classical Breath Regimes)',
                    sanskritTerm: 'अष्ट कुम्भक',
                    duration: '60 min study & practice',
                    meaningTheory:
                      'Hatha Yoga Pradipika (2.44) enumerates eight classical Kumbhakas: Surya Bhedana (heating right-nostril activation), Ujjayi (victorious glottal sound), Sitkari (hissing cooling breath), Shitali (curled-tongue cooling breath), Bhastrika (bellows breath), Bhramari (humming bee resonance), Murchha (controlled swooning calmness), and Plavini (floating swallow air). Together they balance solar/lunar autonomic tone.',
                    stepByStepPractice: [
                      'Master smooth, quiet 1:2 inhalation-to-exhalation breathing (without strain) for several months before introducing short Antara Kumbhaka (retention).',
                      'Practice Bhramari for 7–11 rounds daily: inhale gently, exhale with a soft steady "Mmm" vibration feeling resonance across the face and forehead.',
                      'Use cooling Shitali/Sitkari during warm weather or heightened acidity; use gentle Ujjayi to steady attention during postures.',
                    ],
                    benefits: [
                      'Refines baroreceptor sensitivity, heart rate variability, and respiratory muscle strength.',
                      'Bhramari strongly elevates endogenous nasal nitric oxide and calms limbic agitation.',
                    ],
                    precautions: [
                      'Avoid breath retention (Kumbhaka) in cardiovascular disease, hypertension, pregnancy, glaucoma, or panic disorder.',
                      'Never practice cooling breaths (Shitali/Sitkari) in cold weather, low BP, or acute asthma flare-ups.',
                    ],
                    references: 'Hatha Yoga Pradipika 2.44–2.70; Gheranda Samhita Chapter 5',
                  },
                  {
                    id: 'l2-topic-tri-bandhas',
                    title: 'Tri Bandhas: Jalandhara, Uddiyana & Mula Bandha',
                    sanskritTerm: 'जालन्धर · उड्डियान · मूल बन्ध',
                    duration: '45 min practice',
                    meaningTheory:
                      'Bandhas are neuro-muscular seals designed to stabilize core pressure, redirect pranic flow, and protect the cardiovascular system during controlled pranayama. Jalandhara (throat lock) gently presses the chin into the jugular notch; Uddiyana (upward abdominal lift) draws the diaphragm upward on an empty exhale; Mula Bandha (root lock) engages the pelvic floor muscles gently upward. Combining all three forms Maha Bandha.',
                    stepByStepPractice: [
                      'Jalandhara Bandha: Inhale, elevate sternum slightly, bow chin cleanly to chest keeping neck long.',
                      'Uddiyana Bandha (practiced only on empty stomach after full exhalation): lean palms on knees, pull navel inward and upward creating a soft hollow dome under the ribs.',
                      'Mula Bandha: Gently contract and lift the perineal/pelvic floor muscles without clenching buttocks or jaw.',
                      'Release bandhas in gentle reverse order before taking a slow recovery breath.',
                    ],
                    benefits: [
                      'Strengthens deep core stabilizers, pelvic floor support, and diaphragmatic mobility.',
                      'Stabilizes vagal tone and focus during meditative practice.',
                    ],
                    precautions: [
                      'Avoid Uddiyana Bandha and Maha Bandha in high BP, heart conditions, peptic ulcer, hernia, pregnancy, and menstruation.',
                      'Stop immediately if dizziness, ear pressure, or facial flushing occurs.',
                    ],
                    references: 'Hatha Yoga Pradipika 3.55–3.78; Gheranda Samhita 3.12–3.27',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'l2-sec-3',
        sectionCode: 'Section 3',
        title: 'Integrated Approach of Yoga Therapy (IAYT)',
        subtitle: 'Psychosomatic pathophysiology & Panchakosha-guided clinical integration',
        units: [
          {
            id: 'l2-s3-u1',
            unitCode: 'Unit 3.1',
            title: 'IAYT Clinical Model & Human Body Systems',
            chapters: [
              {
                id: 'l2-s3-u1-c1',
                chapterCode: 'Chapter 1',
                title: 'From Adhi to Vyadhi: Panchakosha Therapy Framework',
                topics: [
                  {
                    id: 'l2-topic-iayt-model',
                    title: 'Integrated Approach of Yoga Therapy (IAYT) & Systems Overview',
                    sanskritTerm: 'आधिजा व्याधि (Adhi-Vyadhi Model)',
                    duration: '80 min study',
                    meaningTheory:
                      'Drawn from the Yoga Vasishtha, the Adhi-Vyadhi model distinguishes Adhija Vyadhi (stress-originating psychosomatic disorders) from Anadhija Vyadhi (accidental/infectious conditions). Chronic mental agitation (Manomaya Kosha) disturbs subtle vital flow (Pranamaya Kosha), manifesting eventually as erratic organ function and structural pathology (Annamaya Kosha). IAYT applies targeted interventions simultaneously across all five sheaths while respecting modern physiology across the endocrine, cardiovascular, respiratory, musculoskeletal, nervous, and digestive systems.',
                    stepByStepPractice: [
                      'Assess presenting symptoms, medications, blood pressure, and physician clearances prior to designing a sequence.',
                      'Annamaya intervention: customized safe asanas, restorative props, and sattvic Pathya diet.',
                      'Pranamaya intervention: gentle non-straining breath ratios and balancing pranayama.',
                      'Manomaya intervention: Dharana, Bhramari, Yoga Nidra, and cyclic relaxation (IRT/QRT/DRT).',
                      'Vijnanamaya & Anandamaya intervention: reflective counseling, scriptural clarity, and selfless service awareness.',
                    ],
                    benefits: [
                      'Complements evidence-based medical care by directly addressing autonomic stress loops and lifestyle adherence.',
                      'Empowers individuals to sustain measurable long-term wellbeing.',
                    ],
                    precautions: [
                      'Yoga therapy is complementary and never substitutes emergency medicine, surgical care, or prescribed medications without physician oversight.',
                    ],
                    references: 'Yoga Vasishtha; SVYASA Integrated Approach of Yoga Therapy Literature',
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];
