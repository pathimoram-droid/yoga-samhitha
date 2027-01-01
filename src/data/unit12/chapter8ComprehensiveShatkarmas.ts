import type { SyllabusChapter } from '../syllabusData';
import { makeUnit12Topics } from './helpers';

export const UNIT_12_CHAPTER_8: SyllabusChapter = {
  id: 'u12-c8',
  slug: 'comprehensive-study-of-shatkarmas',
  chapterCode: 'Chapter 8',
  title: 'Comprehensive Study of Shatkarmas',
  topics: makeUnit12Topics(8, [
    {
      num: 1,
      title: 'Comparative Overview of All Six Shatkarmas (Dhauti, Basti, Neti, Trataka, Nauli, Kapalabhati)',
      sanskritTerm: 'Shatkarma Samagra Tulana',
      duration: '18 min study',
      coreMeaning:
        'Stepping back across Chapters 1 through 7 reveals the astonishing architectural symmetry of the six classical Shatkarmas. Together they span every primary physical, sensory, and respiratory gateway of the human organism—from pelvic base to frontal skull—using diverse elemental media (water, air, soft cloth/thread, visual stillness, muscular wave, and rhythmic breath) while sharing one unified goal: creating a light, clean, responsive vessel (Ghatashuddhi) prepared for Asana, Pranayama, Bandhas, Mudras, and deep meditation.',
      classicalBackground:
        'Preserved classically in Hatha Yoga Pradipika (2.22–37) and expanded systematically in Gheranda Samhita (1.12–60), the six disciplines vary dramatically in invasiveness, learning curve, and modern clinical relevance—making side-by-side comparison essential for every knowledgeable Yoga Protocol Instructor (YPI).',
      methodology: [
        'Dhauti (Upper GI, Oral & Head Cavities): Water, air, movement, or cloth; safe daily branches (tooth/tongue/brow) alongside high-caution internal washes (Vamana/Vastra/Varisara).',
        'Basti (Lower Colon): Water suction (Jala) or dry pelvic contraction (Sthala); classical academic study & high clinical caution.',
        'Neti (Nasal Passages & Sinuses): Sterile lukewarm isotonic saline (Jala) or soft catheter (Sutra); Jala Neti enjoys strongest modern ENT clinical support.',
        'Trataka (Eyes & Visual Mind): Steady soft unblinking gaze (Jyoti/Bindu) + after-image; uniquely bridges cleansing directly into Dharana/Dhyana.',
        'Nauli (Abdominal Wall & Core Viscera): Voluntary rectus isolation & wave churning; advanced skill demanding Uddiyana & Agnisara prerequisites.',
        'Kapalabhati (Bronchial Airways & Frontal Alertness): Crisp active exhale + passive inhale (Vatakrama); invigorating pre-Pranayama morning airway broom.',
      ],
      benefits: [
        'Unifies seven detailed chapters into one memorable head-to-pelvis teaching map.',
        'Highlights starkly which practices suit safe everyday wellness versus strictly supervised advanced or archival study.',
        'Supports rapid recall during YPI examinations and student Q&A.',
      ],
      precautions: [
        'Never assign all six practices indiscriminately to every beginner; match strictly to individual need, safety screening, and guidance.',
        'Respect hygiene, water sterility, and physician referrals uniformly across the entire family.',
      ],
      reference: 'Hatha Yoga Pradipika 2.21–37; Gheranda Samhita 1.12–60.',
    },
    {
      num: 2,
      title: 'Specific Cleansing Target and Purpose of Each Shatkarma',
      sanskritTerm: 'Shodhana Lakshya & Prayojana',
      duration: '15 min study',
      coreMeaning:
        'Precision matters: a skilled Yoga instructor never recommends "general cleansing" vaguely—each Shatkarma possesses an exact anatomical target, a specific type of stagnation it addresses, and a clear functional contribution toward higher Hatha practices. Mapping target-to-purpose sharply protects practitioners from doing unnecessary procedures while maximizing effortless comfort.',
      classicalBackground:
        'Classical Hatha texts align each purification squarely with localized channels and humors: upper-airway Kapha (Neti, Kapalabhati), upper GI mucus & oral hygiene (Dhauti), lower-abdominal Apana stagnation (Basti), deep visceral core inertia (Nauli), and ocular fatigue / mental scatter (Trataka).',
      methodology: [
        'Target 1 — Mouth, tongue, throat, stomach, forehead (Dhauti): Clean oral hygiene, fresh taste, light upper digestion, soft brow relief.',
        'Target 2 — Lower large intestine / Apana zone (Basti): Historical lower-tract clearing; safe modern pelvic awareness via dry Ashwini Mudra.',
        'Target 3 — Nasal cavity, turbinates, sinus openings (Neti): Dust/allergen removal, moist cilia, balanced nostril flow for Nadi Shodhana.',
        'Target 4 — Eyes, tear film, visual attention (Trataka): Mild tear-flush relief, screen-fatigue comfort, steady Ekagrata for Dharana/Dhyana.',
        'Target 5 — Rectus abdominis, obliques, viscera (Nauli): Deep core neuromuscular control, gentle massage, preparation for Uddiyana & Bandhas.',
        'Target 6 — Lungs, trachea, dead air space (Kapalabhati): Crisp airway ventilation, morning energy wake-up, Kapha clearing before Pranayama.',
      ],
      benefits: [
        'Encourages intelligent, minimal-dose, goal-aligned practice selection.',
        'Prevents unnecessary strain by choosing the gentlest technique matching the actual need.',
      ],
      precautions: [
        'Always verify whether a symptom (chronic cough, sinus pain, abdominal lump, eye redness, rectal bleeding) requires medical diagnosis BEFORE suggesting ANY yogic cleansing routine.',
      ],
      reference: 'Hatha Yoga Pradipika 2.22–36; Gheranda Samhita 1.12–60.',
    },
    {
      num: 3,
      title: 'Shatkarmas and the Ayurvedic Tridosha Concept (Balancing Excess Kapha, Pitta, and Vata)',
      sanskritTerm: 'Tridosha Samya & Shatkarma',
      duration: '15 min study',
      coreMeaning:
        'Classical Indian health sciences—Ayurveda and Hatha Yoga—speak the shared language of Tridosha: Vata (movement, dryness, lightness, nervous signaling), Pitta (heat, fire, digestion, sharp transformation), and Kapha (water-earth, lubrication, mucus, heaviness, stability). Shatkarmas shine primarily when excess Kapha (thick mucus, congestion, sluggishness) accumulates—yet careless over-cleansing can easily push dry Vata or fiery Pitta sharply OUT of balance!',
      classicalBackground:
        'Hatha Yoga Pradipika 2.21 explicitly anchors Shatkarmas in dosha equilibrium: only when Medas (excess fat/heaviness) and Shleshma (excess Kapha mucus) predominate should Shatkarmas precede Pranayama; balanced doshas require no forced purging. Classical Ayurvedic wisdom similarly tailors Shodhana carefully by constitution (Prakriti) and season (Ritucharya).',
      methodology: [
        'High Kapha signs (congestion, morning heaviness, thick tongue coating, sluggish energy): respond best to gentle Neti, morning tongue scraping, mild Kapalabhati, Agnisara, and brisk movement.',
        'High Pitta signs (acid reflux, irritability, inflammation, migraines, nosebleeds): AVOID excessive heat-generating forceful Kapalabhati, harsh salt washes, or bright glaring Trataka; favor cooling calm Nadi Shodhana, Sheetali, soft moonlight/Bindu gazing, and gentle hydration.',
        'High Vata signs (dry skin/sinuses, constipation, underweight frailty, anxiety, insomnia): AVOID drying excessive purges, aggressive fasting, or colon flushing; favor warm cooked meals, moderate hydration, gentle grounding postures, and soothing slow breathing.',
      ],
      benefits: [
        'Prevents one-size-fits-all dogma by customizing hygiene wisely to individual constitution and season.',
        'Unites classical Hatha Yoga seamlessly with Ayurvedic preventive wisdom.',
      ],
      precautions: [
        'Constitutional guidelines complement—never replace—licensed medical diagnosis when serious illness exists.',
        'Reassess needs seasonally: a person needing gentle Neti in damp winter may need zero clearing in dry summer heat.',
      ],
      reference: 'Hatha Yoga Pradipika 2.21; Charaka Samhita Sutrasthana 1 & 6 (Tridosha & Ritucharya).',
    },
    {
      num: 4,
      title: 'How Shatkarmas Remove Blockages and Enhance Pranic Flow',
      sanskritTerm: 'Mala Nirharana & Nadi Shuddhi',
      duration: '15 min study',
      coreMeaning:
        'In classical yogic physiology, vitality (Prana) travels effortlessly through clean, supple tissues and open energetic channels (Nadis). Physical obstructions—clogged nasal passages, stale residual lung air, sluggish posture/diaphragm tightness, and heavy digestive bloat—act like fallen logs blocking a mountain brook. By gently clearing tangible physical bottlenecks (gross Malas) without force, Shatkarmas restore easy circulation, calm autonomic signaling, and smooth effortless perception of vital Prana.',
      classicalBackground:
        'Hatha Yoga Pradipika 2.5 notes that when Nadis remain clouded with impurities, air cannot move serenely into the central channel; hence cleansing practices (2.21–37) and Nadi Shodhana (2.7–10) operate as partners clearing physical and subtle pathways respectively.',
      methodology: [
        'Clear physical entrance -> bilateral Jala Neti opens nasal airflow cleanly so Ida and Pingala alternate effortlessly.',
        'Clear thoracic stagnation -> gentle Kapalabhati exchanges stale residual air briskly so diaphragm rebounds light and wide.',
        'Clear upper/core heaviness -> light oral care, Mitahara diet, and gentle Agnisara free the diaphragm to descend without digestive crowding.',
        'Clear sensory scatter -> gentle Trataka gathers scattered outward optic restlessness into calm inward stillness.',
      ],
      benefits: [
        'Creates tangible immediate feelings of buoyancy, open airways, effortless sitting, and mental brightness.',
        'Bridges anatomical respiratory mechanics meaningfully with traditional subtle-energy concepts.',
      ],
      precautions: [
        'Avoid speaking of "magical chakra unblockings" through harsh purging; genuine clear flow shows up simply as calm, unstrained breathing, comfort, and steadiness.',
        'Remember gentle consistent Nadi Shodhana itself purifies subtle stagnation beautifully over months.',
      ],
      reference: 'Hatha Yoga Pradipika 2.5, 2.21–38; Gheranda Samhita 1.8–12.',
    },
    {
      num: 5,
      title: 'Ideal Timing, Frequency, and Empty-Stomach Rules for Shatkarmas',
      sanskritTerm: 'Kala, Matra & Mitahara',
      duration: '15 min study',
      coreMeaning:
        'Even a completely safe, beneficial cleansing practice becomes uncomfortable or counterproductive if performed at the wrong hour, right after heavy dinner, or obsessively too often. Classic Hatha discipline honors natural biological circadian rhythm: empty stomach, morning freshness, modest sensible frequency, and calm transition gaps before meals, cold wind, or sleep.',
      classicalBackground:
        'Traditional texts emphasize practicing Hatha techniques in clean, calm early-morning hours (Brahma Muhurta or pre-breakfast) alongside moderate sattvic diet (Mitahara—Hatha Yoga Pradipika 1.58–60). Excess frequency disrupts natural protective barriers and depletes vitality.',
      methodology: [
        'Empty-stomach rule: Perform abdominal/respiratory cleanses (Kapalabhati, Agnisara, Nauli, internal Dhauti) strictly early morning before breakfast (or minimum 3–4 hours after meals; 1–2 hours after light liquids).',
        'Timing map: Oral/tongue hygiene = daily morning & night; Jala Neti = morning (wait 15–20 min before inversions/Pranayama/cold wind); Kapalabhati = morning (never right before bed); gentle Trataka = calm pre-dawn or peaceful evening dusk.',
        'Sensible frequency: Gentle oral care = daily; mild seasonal Jala Neti = 2–5x/week as needed; mild Kapalabhati = daily for cleared healthy practitioners; intensive cleanses (if ever supervised) = rare occasional intervals, NEVER daily!',
        'Post-cleanse rest: Pause gently in quiet normal breathing after Kapalabhati/Nauli, palm warmly after Trataka, and eat light warm wholesome meals afterward.',
      ],
      benefits: [
        'Prevents nausea, reflux, dizziness, sleep disruption, and dry over-cleansed mucosal irritation.',
        'Fits realistic busy householder schedules effortlessly without obsessive time burdens.',
      ],
      precautions: [
        'Never perform Neti immediately before stepping straight outside into freezing polluted wind with damp sinuses.',
        'Skip morning vigorous cleanses completely when exhausted, sleep-deprived, dehydrated, hungover, or feverish.',
      ],
      reference: 'Hatha Yoga Pradipika 1.12, 1.58–62, 2.21; Gheranda Samhita 1.12.',
    },
    {
      num: 6,
      title: 'Relationship Between Shatkarmas and Asana Practice (Improving Lightness and Flexibility)',
      sanskritTerm: 'Shatkarma – Asana Samanvaya',
      duration: '15 min study',
      coreMeaning:
        'Gheranda Samhita places Shatkarmas (Chapter 1: Shodhana) directly ahead of Asana (Chapter 2: Dridhata) for crystal-clear practical reasons. Imagine practicing gentle forward folds, twists, or inversions with a bloated stomach, stuffed nose, or sluggish heavy limbs! Light physical hygiene—clear sinuses, bright eyes, empty light gut, and responsive core—makes every Asana feel buoyant, steady, deep, and breathable rather than clunky and strained.',
      classicalBackground:
        'Echoing Gheranda Samhita 1.9–11 (Shodhana yields readiness for Dridhata/firmness in Asana), classical ashram timetables traditionally schedule morning oral/nasal cleansing and light warming breaths ahead of main posture sessions.',
      methodology: [
        'Sequence inside a morning routine: Oral/tongue care -> optional gentle Jala Neti (allow 15 min drying) -> joint loosening / Surya Namaskara -> balanced Asanas -> gentle Pranayama -> quiet sitting.',
        'Notice reciprocal synergy: dynamic Asanas (twists, side bends, gentle core) also gently massage digestion and free rib mobility—reinforcing the exact lightness Shatkarmas aim for!',
        'Avoid aggressive inversions (headstand, shoulderstand) right after Jala Neti or fluid-based cleanses until passages feel totally dry and settled.',
      ],
      benefits: [
        'Improves breathing ease noticeably inside twists, backbends, and seated postures.',
        'Enhances abdominal awareness for core poses, Uddiyana, and calm pelvic alignment.',
        'Creates crisp, harmonious flow across the entire morning sadhana.',
      ],
      precautions: [
        'Never push hard backbends or intense twists right after exhaustive internal cleanses (like Laghoo Shankhaprakshalana)—gentle restorative rest belongs afterward instead.',
        'Keep transitions calm, unhurried, and hydrated.',
      ],
      reference: 'Gheranda Samhita 1.9–12, Chapter 2; Hatha Yoga Pradipika 1.17.',
    },
    {
      num: 7,
      title: 'Relationship Between Shatkarmas and Pranayama Practice (Why Cleansing Precedes Breath Retention)',
      sanskritTerm: 'Shodhana Purvaka Pranayama',
      duration: '15 min study',
      coreMeaning:
        'Attempting refined Pranayama—and especially breath retention (Kumbhaka)—inside a congested nose, mucus-heavy chest, or tense bloated belly creates immediate air-hunger, panic, uneven nostril resistance, and throat strain. Classical Hatha Yoga places Shatkarmas right BEFORE Pranayama so the entire respiratory pipeline sits sparkling open, calm, moist, and symmetric—turning slow breathing and subtle pauses into effortless quiet joy.',
      classicalBackground:
        'Hatha Yoga Pradipika Chapter 2 embeds the entire Shatkarma module (2.21–37) strictly as preparatory clearing ahead of Pranayama mastery and Kumbhaka (2.38–78). Even when verse 2.38 notes that balanced practitioners can purify Nadis via Pranayama alone, physical airway readiness always precedes long breath holds.',
      methodology: [
        'Check readiness before any Pranayama or retention: (1) Are both nostrils comfortably patent? (2) Is the stomach empty and un-bloated? (3) Are eyes and jaw relaxed? (4) Is the mind bright rather than dull/heavy?',
        'Apply gentle clearing only if needed: mild Jala Neti + 15 min wait (for congestion) or 1–2 light rounds of Kapalabhati (for drowsiness).',
        'Follow clearing immediately with calming smooth rhythms: natural breath pause -> Sama Vritti -> Nadi Shodhana -> Bhramari -> quiet sitting.',
      ],
      benefits: [
        'Transforms alternate-nostril breathing from awkward straining into silky balanced symmetry.',
        'Prevents anxious mouth-gasping during gentle extended exhalations.',
        'Deepens safety before any practitioner ever considers gentle breath retention.',
      ],
      precautions: [
        'Never jump straight from vigorous hyperventilating Kapalabhati into a long strained breath hold (Kumbhaka)—let natural calm breathing restore CO2 baseline cleanly first!',
        'Wait 15–20 minutes after Jala Neti before prolonged seated Pranayama.',
      ],
      reference: 'Hatha Yoga Pradipika 2.21–23, 2.35–38, 2.49–53.',
    },
    {
      num: 8,
      title: 'Why Direct Guidance from an Experienced Yoga Guru is Essential for Shatkarmas',
      sanskritTerm: 'Guru Margadarshana Mahatva',
      duration: '15 min study',
      coreMeaning:
        'Written texts illuminate concepts, names, and safety maps—yet internal hygienic procedures involving delicate mucosa, eyes, nasal curves, intra-abdominal vacuum, and respiratory pressure cannot be safely mastered from anonymous video clips or guesswork alone. An experienced, ethical, knowledgeable teacher watches your posture, face color, breathing ease, salt mix, and timing directly—catching subtle dangerous errors in two seconds before discomfort ever starts.',
      classicalBackground:
        'Hatha Yoga Pradipika repeatedly anchors technical practice inside authentic teacher-student transmission ("guru-upadishta margena"), emphasizing that subtle Hatha techniques performed blindly by guesswork invite bodily imbalance instead of liberation (2.15–17). Modern YPI education preserves that exact stewardship ethically.',
      methodology: [
        'Learn tier-appropriate habits directly: even simple Jala Neti benefits vastly from one in-person demonstration verifying head tilt, mouth breathing, and gentle drying.',
        'Require MANDATORY in-person expert supervision (plus medical clearance!) before ever attempting Sutra Neti, Nauli, Agnisara, Kunjala, Vastra Dhauti, or Shankhaprakshalana.',
        'Qualities of a trustworthy teacher: prioritizes Ahimsa/safety over ego stunts, honors your "no" gracefully, asks about medical history first, uses impeccable hygiene, and refers promptly to doctors whenever symptoms exceed Yoga’s scope.',
      ],
      benefits: [
        'Shortens learning curves dramatically while cutting injury risk nearly to zero.',
        'Protects students from dangerous viral DIY myths online.',
        'Preserves living warmth, accountability, and lineage integrity.',
      ],
      precautions: [
        'Walk away promptly from ANY instructor who pressures you aggressively through sharp pain, mocks fear, refuses to discuss contraindications, or claims miraculous cures.',
        'Never teach advanced invasive Shatkarmas outside your formal certified scope and experience.',
      ],
      reference: 'Hatha Yoga Pradipika 2.15–17, 2.21; Patanjali Yoga Sutra 2.30 (Ahimsa).',
    },
    {
      num: 9,
      title: 'Modern Medical Observations and Evidence-Based Perspectives on Shatkarmas',
      sanskritTerm: 'Shatkarma & Adhunika Vijnana',
      duration: '15 min study',
      coreMeaning:
        'Applying honest, evidence-based medical literacy across all six Shatkarmas separates timeless physiological gems from archaic high-risk extremes. Modern science enthusiastically endorses clean gentle nasal saline irrigation (Jala Neti) and mild tongue hygiene (Jihva Dhauti), studies Trataka and gentle Kapalabhati cautiously with clear safety rules, recognizes Nauli as demanding core conditioning for healthy experts, and cautions firmly against routine unsupervised colon washes (Basti), cloth swallowing (Vastra Dhauti), and salt-water vomiting (Kunjala).',
      classicalBackground:
        'Nearly a century of dialogue inaugurated at Kaivalyadhama (1924 onward) alongside global ENT, dental, gastroenterology, and cardiopulmonary research gives today’s Yoga Protocol Instructors the clearest safety map in history.',
      methodology: [
        'Strong modern support: Jala Neti (ENT saline irrigation with sterile/boiled-cooled water); Danta & gentle Jihva Dhauti (oral biofilm & hygiene).',
        'Moderate / conditional wellness support: Gentle Trataka (screen-fatigue rest & focus, minding eye conditions); gentle Vatakrama Kapalabhati (airway alertness & expiratory tone, minding CO2/BP/hernia); Agnisara/Nauli (core neuromuscular awareness for healthy cleared bodies).',
        'High caution / discouraged for DIY routine use: Vastra Dhauti, Vamana/Kunjala, full Shankhaprakshalana, Jala Basti, Sutra Neti, Vyutkrama/Sheetkrama, and historical Bahishkrita Dhauti.',
        'Core biological truth: Liver, kidneys, lungs, skin, and healthy intestinal lining perform true systemic biochemical detoxification 24/7 automatically.',
      ],
      benefits: [
        'Protects students transparently while celebrating Yoga’s genuine validated benefits.',
        'Elevates Yoga’s credibility respectfully inside hospitals, schools, and integrative wellness.',
        'Replaces vague detox hype with crystal-clear clinical humility.',
      ],
      precautions: [
        'Never promise Shatkarmas replace antibiotics, inhalers, insulin, surgery, cancer treatment, or psychiatric care.',
        'Update safety guidance continuously as peer-reviewed ENT, GI, and ophthalmology recommendations evolve.',
      ],
      reference: 'Cochrane ENT nasal saline reviews; modern dental hygiene, GI, and cardiopulmonary evidence syntheses.',
    },
    {
      num: 10,
      title: 'Common Myths vs. Authentic Facts About Shatkarmas',
      sanskritTerm: 'Shatkarma Bhranti & Tathya',
      duration: '15 min study',
      coreMeaning:
        'Clearing away sensational myths ensures Shatkarmas stay grounded in dignified classical wisdom and honest science. When learners drop exaggerated promises and guilt, they embrace simple, safe, joyful daily hygiene with lasting confidence.',
      classicalBackground:
        'Honoring Satya (truthfulness) and Pramana (valid knowledge—Yoga Sutra 1.7), responsible Yoga educators separate genuine Hatha Yoga Pradipika / Gheranda Samhita teaching cleanly from modern social-media distortions.',
      methodology: [
        'Myth: "Every Yoga student MUST perform all six Shatkarmas regularly to be a real yogi." -> Fact: False! Hatha Yoga Pradipika 2.21 restricts them specifically to excess fat/mucus; balanced practitioners thrive without invasive cleanses.',
        'Myth: "Unboiled tap water is completely fine for Jala Neti because it is safe to drink." -> Fact: Dangerous myth! Always use distilled, sterile, or vigorously boiled-and-cooled water.',
        'Myth: "Aggressive Shatkarmas flush deep toxins out of the liver, kidneys, and blood." -> Fact: False—organs detoxify automatically; Shatkarmas primarily clear localized physical mucus, dust, debris, and stale air.',
        'Myth: "Kapalabhati and Bhastrika are the exact same exercise." -> Fact: False—Kapalabhati is a Shatkarma (active exhale/passive inhale); Bhastrika is a Pranayama (active inhale + active exhale).',
        'Myth: "Swallowing cloth or forcing daily vomiting proves advanced spirituality." -> Fact: False—classical maturity shines through equanimity, Ahimsa, humility, and steady calm living, never risky stunts.',
      ],
      benefits: [
        'Summarizes the entire Shatkarmas arc (Chapters 1–8) into clear, unforgettable truths.',
        'Protects students permanently from unsafe internet trends and unnecessary guilt.',
        'Prepares Unit 12 smoothly to step next into classical Bandhas and Mudras.',
      ],
      precautions: [
        'Correct myths gently with kindness and accurate textual/medical citations rather than harsh mockery.',
        'Keep Ahimsa (non-harming), cleanliness, and individual respect at the heart of every lesson.',
      ],
      reference: 'Patanjali Yoga Sutra 1.7, 2.30; Hatha Yoga Pradipika 2.21–37; Gheranda Samhita 1.12–60.',
    },
  ]),
};
