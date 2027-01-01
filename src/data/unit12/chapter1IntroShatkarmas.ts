import type { SyllabusChapter } from '../syllabusData';
import { makeUnit12Topics } from './helpers';

export const UNIT_12_CHAPTER_1: SyllabusChapter = {
  id: 'u12-c1',
  slug: 'introduction-to-shatkarmas',
  chapterCode: 'Chapter 1',
  title: 'Introduction to Shatkarmas',
  topics: makeUnit12Topics(1, [
    {
      num: 1,
      title: 'What are Shatkarmas (Six Yogic Purification Techniques)?',
      sanskritTerm: 'Shatkarma / Shatkriya',
      duration: '15 min study',
      coreMeaning:
        'Shatkarmas—also widely known as Shatkriyas—are the six traditional Hatha Yoga purification disciplines designed to cleanse the physical body from excess mucus, sluggish metabolic residue, nasal congestion, digestive stagnation, and dull sensory heaviness. Rather than external cosmetic bathing, these systematic practices clear internal tracts—upper airways, eyes, digestive canal, abdomen, and respiratory passages—so breath flows freely, physiology stays resilient, and the nervous system grows light and receptive for pranayama and meditation.',
      classicalBackground:
        'The six classical Shatkarmas are Dhauti (internal and upper-tract cleansing), Basti (colon cleansing), Neti (nasal cleansing), Trataka (steady gazing ocular/mental cleansing), Nauli (abdominal muscular churning), and Kapalabhati (frontal-skull cleansing via active exhalations). Both the Hatha Yoga Pradipika (Chapter 2, verses 21–37) and the Gheranda Samhita (Chapter 1, verses 12–60) preserve these disciplines as foundational Hatha hygiene prior to intensive breath regulation.',
      methodology: [
        'Approach Shatkarmas as targeted hygienic preparations—performed calmly on an empty stomach, ideally in clean early-morning conditions.',
        'Respect graded progression: gentler accessible practices (such as Trataka, gentle Jala Neti, and Kapalabhati) precede demanding internal techniques.',
        'Understand the exact anatomical zone addressed by each technique: nasal sinuses (Neti), upper GI/oral/gastric tract (Dhauti), lower colon (Basti), eyes/focus (Trataka), abdominal wall/viscera (Nauli), and bronchial/cranial passages (Kapalabhati).',
        'Learn hands-on under a qualified, experienced teacher before attempting internal water, cloth, or muscular churning procedures.',
      ],
      benefits: [
        'Promotes unobstructed nasal breathing, clearer sinuses, lighter digestion, and reduced sluggishness (Tamas/Kapha heaviness).',
        'Prepares the airways and abdomen to sustain balanced, effortless pranayama without congestion or strain.',
        'Cultivates heightened internal sensory awareness (interoception) and disciplined personal hygiene.',
        'Complements balanced diet (Mitahara), daily movement, and restorative sleep inside a preventive wellness routine.',
      ],
      precautions: [
        'Never practice advanced internal Shatkarmas casually from videos or hearsay; improper execution can injure mucous membranes, ears, stomach, or intestines.',
        'Always honor medical contraindications including acute infections, fever, pregnancy, uncontrolled hypertension, cardiac illness, ulcers, or recent abdominal/ENT surgery.',
        'Do not treat cleansing techniques as a substitute for medical diagnosis, antibiotics, dental care, or emergency treatment.',
        'Stop immediately if sharp pain, dizziness, nausea, bleeding, or ear discomfort occurs.',
      ],
      reference: 'Hatha Yoga Pradipika 2.21–37; Gheranda Samhita 1.12–60.',
    },
    {
      num: 2,
      title: 'True Meaning and Sanskrit Etymology of the Word "Shatkarma"',
      sanskritTerm: 'Shat + Karma (Shodhana)',
      duration: '15 min study',
      coreMeaning:
        'The Sanskrit compound Shatkarma breaks cleanly into two parts: "shat" meaning six, and "karma" meaning action, rite, or deliberate disciplined procedure. Together, Shatkarma translates literally as "the six actions" (and in parallel usage, Shatkriya means "the six purifying processes"). Importantly, in Hatha Yoga texts, the word Karma here refers strictly to structured physical cleansing procedures (shodhana karmas)—not the philosophical law of moral cause-and-effect (karma-phala) or Vedic ritual sacrifices.',
      classicalBackground:
        'In the Gheranda Samhita (1.12), Maharshi Gheranda explicitly classifies these six practices under Shodhana—the very first limb of Saptanga Yoga (Seven-Limbed Yoga)—stating that purification gives firmness and readiness to the physical vessel (ghata). Note an interesting textual distinction: Ayurvedic texts also speak of Panchakarma (five clinical cleansing therapies), whereas Hatha Yoga specifies Shatkarma (six self-administered yogic disciplines). While both aim to restore elemental balance, their tools and clinical contexts differ sharply.',
      methodology: [
        'Keep terminology precise when studying or teaching: Shatkarma = six Hatha cleansing actions; Panchakarma = five clinical Ayurvedic therapies supervised by a vaidya.',
        'Distinguish clearly between moral Karma (action and consequence) and hygienic Shatkarma (internal cleansing discipline).',
        'Honor the spirit of "Shodhana" (gentle clearing and clarification) rather than aggressive purging or punishment of the body.',
        'Always pair cleansing terminology with clear English explanations so beginners understand purpose safely.',
      ],
      benefits: [
        'Prevents confusion between yoga philosophy, clinical Ayurveda, and Hatha hygiene protocols.',
        'Clarifies that purification is an intelligent preparatory tool supporting health, breath ease, and mental lightness.',
        'Deepens respect for the precision of classical Sanskrit yogic taxonomy.',
      ],
      precautions: [
        'Never assume anyone may perform clinical Ayurvedic Panchakarma procedures without a qualified physician, nor assume yoga instructors can prescribe medical detoxes.',
        'Avoid exaggerating etymology into unverified promises of curing chronic systemic diseases solely through cleansing.',
      ],
      reference: 'Gheranda Samhita 1.9–12; Hatha Yoga Pradipika 2.22; Charaka Samhita (distinction with Panchakarma).',
    },
    {
      num: 3,
      title: 'Place of Shatkarmas in the Hatha Yoga Tradition',
      sanskritTerm: 'Hatha Sopana & Shodhana',
      duration: '15 min study',
      coreMeaning:
        'Within the classical architecture of Hatha Yoga, Shatkarmas occupy a foundational preparatory role—acting like sweeping a room clean and opening jammed windows before lighting a sacred lamp inside. Just as a flute clogged with dust cannot sing a pure note regardless of how skillfully you blow, a body bogged down by congested sinuses, stagnant mucus, and heavy digestive sluggishness struggles to respond smoothly to subtle pranayama, mudras, and bandhas. Shatkarmas clear the vessel so higher limbs unfold cleanly.',
      classicalBackground:
        'Notice the instructive sequence across the two great Hatha manuals: Gheranda Samhita places Shatkarmas FIRST (Chapter 1) ahead of Asana (Chapter 2), Mudra (Chapter 3), Pratyahara (Chapter 4), Pranayama (Chapter 5), Dhyana (Chapter 6), and Samadhi (Chapter 7). The Hatha Yoga Pradipika introduces them right at the start of Pranayama (2.21–37), clarifying precisely that they are essential when excess fat and mucus obstruct the body—showing that Hatha Yoga values clean physiology before deep energetic work.',
      methodology: [
        'View Shatkarmas within the complete Hatha sequence: Purification (Shodhana) -> Steadiness (Asana) -> Breath Regulation (Pranayama) -> Energy Integration (Mudra & Bandha) -> Inward Absorption (Raja Yoga).',
        'Practice cleansing in thoughtful rhythm with seasons (for instance, gentle Neti during damp mucus-heavy seasons) rather than obsessively every single day without need.',
        'Always balance clearing actions (Shodhana) with nourishing, grounding routines (light sattvic diet, hydration, warmth, and rest).',
      ],
      benefits: [
        'Accelerates comfort and safety inside subsequent asana, bandha, and pranayama practices.',
        'Reduces common obstacles like snoring, morning nasal congestion, post-meal sluggishness, and eye fatigue.',
        'Reinforces classical Hatha wisdom that physical clarity supports meditative stillness.',
      ],
      precautions: [
        'Shatkarmas are supportive preparations—never an end in themselves and never a badge of spiritual superiority.',
        'Over-practicing harsh internal cleanses can deplete natural protective mucus, disturb gut flora, irritate delicate tissues, and aggravate Vata dryness.',
        'Tailor intensity humbly to constitution, climate, age, and medical status.',
      ],
      reference: 'Hatha Yoga Pradipika 2.21–23; Gheranda Samhita 1.8–12.',
    },
    {
      num: 4,
      title: 'Overview of the Six Cleansing Practices (Dhauti, Basti, Neti, Trataka, Nauli, Kapalabhati)',
      sanskritTerm: 'Shatkarma Parichaya',
      duration: '15 min study',
      coreMeaning:
        'Each of the six Shatkarmas targets a distinct physiological gateway with remarkable anatomical symmetry. Together they span the entire vertical axis of the human body from colon to crown: Basti cleanses the lower large intestine; Nauli massages and tones the central abdominal organs; Dhauti cleanses the upper digestive canal, mouth, tongue, teeth, ears, and sinuses; Neti irrigates and clears nasal passages; Kapalabhati ventilates and energizes the bronchial tree and frontal sinus region; and Trataka cleanses the eyes while sharpening steady one-pointed mental focus.',
      classicalBackground:
        'Listed in Hatha Yoga Pradipika 2.22 ("Dhautir bastis tatha netis tratakam naulikam tatha, kapalabhatish chaitani shatkarmani prachakshate") and echoed in Gheranda Samhita 1.12 (which substitutes Lauliki for Nauli). Classical authors describe these six concisely so every student can see their complementary scope before examining sub-varieties in depth across specialized chapters.',
      methodology: [
        'Dhauti (Upper & Internal): Water, air, cloth, dental, tongue, ear, and skull-cavity hygiene.',
        'Basti (Lower Tract): Traditional water or dry abdominal-vacuum lower-colon cleansing.',
        'Neti (Nasal Passages): Lukewarm isotonic saline irrigation (Jala Neti) or soft waxed thread/catheter passing (Sutra Neti).',
        'Trataka (Ocular & Mental): Steady unblinking gaze on a quiet candle flame or dot followed by closed-eye afterimage retention.',
        'Nauli (Abdominal Churning): Controlled isolation and rolling of rectus abdominis muscles after breath exhalation.',
        'Kapalabhati (Frontal Cleansing): Crisp rhythmic active exhalations paired with soft passive inhalations.',
      ],
      benefits: [
        'Provides a complete head-to-pelvis map of traditional yogic hygiene.',
        'Matches practical tools to specific needs—for example, Jala Neti for nasal congestion or gentle Trataka for eye-screen fatigue and scattered attention.',
        'Combines gross physical cleanliness smoothly with subtle neurological sharpening.',
      ],
      precautions: [
        'Notice that the six techniques vary vastly in invasiveness—gentle Trataka and mild Jala Neti differ radically from internal Basti, Vastra Dhauti, or vigorous Kapalabhati.',
        'Beginners should focus strictly on safe, gentle, medically sound foundational options with proper instruction.',
        'Avoid assuming all six must be practiced together in one morning session.',
      ],
      reference: 'Hatha Yoga Pradipika 2.22; Gheranda Samhita 1.12–13.',
    },
    {
      num: 5,
      title: 'Why Did Shatkarmas Originate? (Addressing Excess Medas, Shleshma/Kapha, and Tridosha Imbalance)',
      sanskritTerm: 'Medas, Shleshma & Tridosha',
      duration: '15 min study',
      coreMeaning:
        'Shatkarmas emerged from sharp, pragmatic physiological observation by ancient yogis living in varied climates and preparing bodies for demanding seated breathwork. When a person carries excess adipose heaviness (Medas) or accumulated thick mucus/phlegm (Shleshma / Kapha), airways clog, digestion slows, lethargy dominates, and subtle breath regulation feels labored or uncomfortable. Shatkarmas were designed specifically to clear that excess burden and restore dynamic equilibrium among the three fundamental biological principles (Tridosha): Vata (air/movement), Pitta (fire/metabolism), and Kapha (water-earth/structure and lubrication).',
      classicalBackground:
        'Swatmarama states this exact criterion unambiguously in Hatha Yoga Pradipika 2.21: "Medah shleshma adhikah purvam shatkarmani samacharet, anyas tu nacharet tani doshanam samya bhavatah." Translation: Only those with excess fat or mucus should perform the Shatkarmas first; others whose doshas are already balanced need not perform them! This astonishing verse proves that classical Hatha prized intelligent moderation and individualized need rather than blind blanket dogma.',
      methodology: [
        'Assess individual state honestly before adopting cleansing routines: congestion, heavy tongue coating, sluggish morning energy, or mucus buildup indicate potential Kapha excess.',
        'Recognize constitutions naturally low in mucus and high in dryness/lightness (Vata-predominant) generally need nourishing warmth and hydration rather than frequent drying cleanses.',
        'Combine clearing routines seamlessly with root-cause dietary wisdom (reducing heavy, fried, late-night mucus-forming foods) so congestion does not simply return.',
      ],
      benefits: [
        'Restores lightness, respiratory ease, sharper appetite, and clearer sensory brightness when excess Kapha or heaviness is present.',
        'Harmonizes Hatha Yoga cleanly with classical Ayurvedic constitutional logic (Prakriti and Vikriti).',
        'Prevents unnecessary over-cleansing in already lean, dry, balanced, or depleted individuals.',
      ],
      precautions: [
        'Very lean, underweight, dehydrated, elderly, or high-Vata individuals should avoid harsh drying or depleting purges.',
        'Never confuse sudden unexplained weight loss, chronic cough, or persistent fever with simple "Kapha excess"—seek proper medical evaluation first.',
        'Respect Tridosha balance: excessive heat-generating cleanses (like forceful Kapalabhati) can aggravate high Pitta (acidity, irritability, migraines).',
      ],
      reference: 'Hatha Yoga Pradipika 2.21; Charaka Samhita Sutrasthana 1 (Tridosha concept); Gheranda Samhita 1.12.',
    },
    {
      num: 6,
      title: 'Shatkarmas and the Concept of Body Purification (Ghatashuddhi)',
      sanskritTerm: 'Ghatashuddhi (Ghata + Shuddhi)',
      duration: '15 min study',
      coreMeaning:
        'One of Hatha Yoga’s most poetic teaching images compares the human body to a raw, unbaked clay pot (ghata). An unbaked earthen pot softens, cracks, and dissolves the instant you pour water inside; only after careful shaping, cleansing, and firing in steady heat does it become strong enough to hold pure nectar reliably. Ghatashuddhi—literally "purification of the vessel"—signifies cleansing, tempering, and stabilizing body and senses through Shatkarmas, Asana, and balanced living so the vessel can safely contain intense Prana and deep meditative stillness.',
      classicalBackground:
        'The Gheranda Samhita opens its entire curriculum with this exact metaphor (Chapter 1, verses 8–9): "Amakumbha ivambhastho jiryamanah sada ghatah, yogagnina samapakvya ghatashuddhim samacharet." It outlines the sevenfold refinement of this vessel: purification (shodhana) via Shatkarma, firmness (dridhata) via Asana, steadiness (sthirata) via Mudra, calmness (dhairya) via Pratyahara, lightness (laghava) via Pranayama, direct perception (pratyaksha) via Dhyana, and detachment (nirliptata) via Samadhi.',
      methodology: [
        'Treat Ghatashuddhi holistically: internal tract clearing (Shatkarma) works alongside clean nutrition, clean water, clean sleep, clean speech, and uncluttered living spaces.',
        'Remember that purification is gentle tempering—not destroying or punishing the clay pot through reckless austerity.',
        'Build steadiness progressively across all seven limbs of Gheranda Samhita so physical lightness translates smoothly into psychological calm.',
      ],
      benefits: [
        'Inspires respectful, joyful stewardship of the physical body as a luminous instrument of higher awareness.',
        'Prevents both extremes: negligent neglect of physical health and shallow obsession with outward appearance.',
        'Connects tangible daily hygiene directly to deep contemplative readiness.',
      ],
      precautions: [
        'Do not mistake intense physical purging for emotional or ethical purity—clean character (Yama–Niyama) remains equally indispensable.',
        'Avoid harsh extremes of fasting, endless salt-water washes, or overheating that actually weaken ("crack") the delicate human vessel.',
      ],
      reference: 'Gheranda Samhita 1.8–11; Hatha Yoga Pradipika 1.17, 2.21.',
    },
    {
      num: 7,
      title: 'Relationship Between Shatkarmas and Pranayama (Preparing Clean Nadis and Airways)',
      sanskritTerm: 'Shatkarma – Pranayama Samanvaya',
      duration: '15 min study',
      coreMeaning:
        'Pranayama relies on smooth, silent, unobstructed movement of air across both nostrils, pharynx, trachea, bronchi, and flexible diaphragmatic space—accompanied energetically by clear subtle channels (Nadis). Attempting balanced alternate-nostril breathing (Nadi Shodhana) when one nostril is stuffed solid with mucus, or practicing slow diaphragmatic breaths over stagnant abdominal bloat, immediately creates strain, mouth-breathing, and frustration. Shatkarmas gently clear physical friction so Pranayama flows effortlessly like clean mountain wind.',
      classicalBackground:
        'In the Hatha Yoga Pradipika, Shatkarmas are nestled directly inside Chapter 2 (Pranayama chapter) immediately following the initial caution about obstructed Nadis and unbalanced doshas (2.21–38). Verse 2.38 even notes that some teachers attain sufficient purification purely through dedicated Pranayama alone—yet for practitioners burdened with congestion, sluggishness, or mucus, Shatkarmas open the gate rapidly and cleanly.',
      methodology: [
        'Allow gentle clearing (such as morning Jala Neti or mild Kapalabhati) to precede seated Nadi Shodhana or Bhramari when congestion is present—never forcing breath through blocked passages.',
        'Ensure nasal passages are completely dry and settled after Jala Neti (waiting several minutes if needed) before beginning slow silent pranayama.',
        'Keep transitions calm: transition from active Kapalabhati into soft normal breathing before moving into cooling or meditative ratios.',
      ],
      benefits: [
        'Improves nostril patency and airflow symmetry noticeably for effortless Anuloma Viloma and Nadi Shodhana.',
        'Reduces urge to gasp or breathe through the mouth during lengthened exhalations.',
        'Heightens subjective feeling of lightness, clarity, and open thoracic space inside seated breathwork.',
      ],
      precautions: [
        'Never practice intense Pranayama directly after exhausting internal cleanses like Varisara Dhauti (Shankhaprakshalana); rest quietly and eat bland soothing recovery food instead.',
        'Avoid aggressive blowing or forceful nose-clearing right after Neti that could push fluid into the middle ear (Eustachian tube).',
        'Respect individual limits—gentle consistent Pranayama itself purifies mild subtle stagnation safely without invasive cleanses.',
      ],
      reference: 'Hatha Yoga Pradipika 2.21–23, 2.37–38; Gheranda Samhita 1.12, 5.1–2.',
    },
    {
      num: 8,
      title: 'Ancient Yoga Texts Describing Shatkarmas (Hatha Yoga Pradipika & Gheranda Samhita)',
      sanskritTerm: 'Hatha Grantha Pramana',
      duration: '15 min study',
      coreMeaning:
        'Our authoritative classical knowledge of Shatkarmas derives primarily from two crowning medieval Sanskrit manuals of Hatha Yoga: the Hatha Yoga Pradipika (composed by Yogi Swatmarama around the 15th century CE) and the Gheranda Samhita (a lucid dialogue between sage Gheranda and disciple Chanda Kapali, typically dated around the 17th century CE). Studying both side by side gives complete historical fidelity, highlighting where they agree closely and where Gheranda supplies richer step-by-step sub-classifications.',
      classicalBackground:
        'Hatha Yoga Pradipika treats Shatkarmas concisely across seventeen verses (2.21–37) as preparatory clearance inside its Pranayama chapter—focusing primarily on Vastra Dhauti, Jala Basti, Sutra Neti, Trataka, Nauli, and Kapalabhati. Gheranda Samhita expands the entire opening chapter (1.12–60) into an encyclopedic manual detailing thirteen distinct Dhauti sub-varieties (Antar, Danta, Hrid, and Mula Shodhana), both Jala and Sthala Basti, Neti, Lauliki/Nauli, Trataka, and three Kapalabhati varieties (Vatakrama, Vyutkrama, Sheetkrama). Later texts like Shiva Samhita acknowledge internal purification more sparingly, favoring Nadi Shodhana and breath.',
      methodology: [
        'Cross-check techniques across both texts to distinguish timeless core principles from rare historical extremes.',
        'Read classical descriptions intelligently through modern anatomy and hygiene—for example, substituting clean distilled/boiled isotonic saline water and sterile soft medical-grade tools wherever older manuscripts lacked modern sterility knowledge.',
        'Note that traditional texts consistently warn against blindly practicing advanced procedures without personal supervision from an experienced teacher.',
      ],
      benefits: [
        'Protects students from distorted internet myths claiming unsupported invented procedures are "ancient Shatkarmas."',
        'Illuminates the rich historical evolution of yogic hygiene across centuries.',
        'Builds scholarly accuracy indispensable for certified Yoga Protocol Instructors (YPI).',
      ],
      precautions: [
        'Never attempt obscure extreme textual practices (such as Bahishkrita Dhauti or swallowing coarse unsterilized cloth) simply because they appear in historic manuscripts.',
        'Honor modern sterile water quality, infection-control standards, and ENT/GI medical advice alongside textual study.',
      ],
      reference: 'Hatha Yoga Pradipika 2.21–37; Gheranda Samhita 1.12–60; Shiva Samhita 3.',
    },
    {
      num: 9,
      title: 'Are Shatkarmas Necessary for Everyone? (Scriptural Condition vs. Individual Need)',
      sanskritTerm: 'Adhikara & Dosha Samyata',
      duration: '15 min study',
      coreMeaning:
        'A refreshing truth surprises many modern learners: NO—Shatkarmas are NOT mandatory for every single Yoga practitioner! Even classical scripture itself draws a crystal-clear conditional boundary. Practitioners whose constitution is balanced, sinuses are clear, digestion runs light and regular, and energy feels bright often thrive completely on daily Asana, Mitahara, gentle Nadi Shodhana, and meditation—plus occasional safe hygiene like gentle Trataka or mild seasonal Jala Neti when actually needed.',
      classicalBackground:
        'Hatha Yoga Pradipika 2.21 makes the rule explicit: only those with excess fat (Medas) or excess mucus (Shleshma) need perform Shatkarmas initially; balanced practitioners need not! Verse 2.38 adds further encouragement, noting that many achieve full purity of Nadis smoothly through Pranayama alone without undergoing strenuous cleansing rituals. Classical Yoga prizes intelligent discernment (Viveka) far above dogmatic checklists.',
      methodology: [
        'Evaluate need honestly on three criteria: genuine physical indication (e.g., chronic seasonal congestion vs. clear airways), safe personal suitability (no contraindications), and access to skilled guidance.',
        'Prefer gentle lifestyle prevention first—adequate hydration, fresh warm meals, regular walking, and nasal breathing resolve half of minor congestion complaints naturally.',
        'Use minimal effective dose: perhaps Jala Neti a few times weekly during allergy or winter seasons rather than obsessive aggressive daily purging.',
      ],
      benefits: [
        'Removes guilt or peer pressure for beginners who are hesitant or medically unsuited for invasive cleansing.',
        'Protects delicate tissues and nervous equilibrium from unnecessary depletion.',
        'Honors true classical Adhikara (tailoring practices accurately to the individual student).',
      ],
      precautions: [
        'Yoga teachers must NEVER pressure hesitant students, seniors, or medically complex individuals into performing Dhauti, Basti, or Sutra Neti.',
        'Avoid turning frequent internal cleansing into an obsessive perfectionism or unhealthy eating/purging pattern.',
      ],
      reference: 'Hatha Yoga Pradipika 2.21, 2.38; Patanjali Yoga Sutra 2.46 (Sthira Sukham principle).',
    },
    {
      num: 10,
      title: 'Traditional Yogic Cleansing Practices and the Modern Health Perspective',
      sanskritTerm: 'Adhunika Svasthya Drishti',
      duration: '15 min study',
      coreMeaning:
        'Viewing Shatkarmas through modern evidence-based medicine creates a smart, respectful, safety-first filter. Certain traditional practices align extraordinarily well with peer-reviewed clinical care—most notably Jala Neti (saline nasal irrigation, widely recommended by ENT specialists for allergic rhinitis and sinus hygiene), gentle tongue scraping (Jihva Dhauti, supported in oral dentistry for reducing volatile sulfur compounds and biofilm), gentle Kapalabhati (within cardiopulmonary limits), and Trataka (gentle visual focus/relaxation). Meanwhile, more invasive practices like Basti, Vastra Dhauti, and Vamana Dhauti carry real mechanical, electrolyte, and perforation risks and require strict caution.',
      classicalBackground:
        'Beginning with Swami Kuvalayananda’s pioneering physiological investigations at Kaivalyadhama in the 1920s, researchers have steadily examined intrathoracic pressure shifts, mucociliary clearance, vagal reflexes, and autonomic regulation induced by traditional yogic practices. Today’s integrative wellness standard combines reverence for classical heritage with clear evidence-based medical triage: embrace safe, validated hygiene warmly while flagging risky invasive techniques clearly.',
      methodology: [
        'Categorize practices realistically by modern safety profile: Tier 1 (generally safe gentle hygiene with proper water/technique: Jala Neti, tongue scraping, soft Trataka); Tier 2 (moderate skill-dependent: mild Kapalabhati, Agnisara, Nauli); Tier 3 (invasive high-caution procedures rarely needed outside strict supervision: Vastra/Vamana Dhauti, Sankhaprakshalana, Jala/Sthala Basti).',
        'Upgrade historical procedures with strict modern sterility: distilled or previously boiled cooled water for nasal rinses, food-grade saline, single-use sterile hygiene standards, and clean personal equipment never shared.',
        'Collaborate transparently with physicians, ENT doctors, dentists, and gastroenterologists.',
      ],
      benefits: [
        'Offers reliable, low-cost home support for sinus comfort, oral freshness, posture-respiratory synergy, and mindful relaxation.',
        'Builds public trust and professional credibility for Yoga Protocol Instructors.',
        'Protects practitioners from unsafe internet "detox" trends lacking physiological grounding.',
      ],
      precautions: [
        'Never claim Shatkarmas "flush toxins from blood/liver/kidneys"—modern physiology shows your liver, kidneys, lungs, and skin perform systemic detoxification continuously on their own.',
        'Never use forceful salt-water vomiting (Kunjala) or colon washes in persons with eating-disorder histories, GERD, ulcers, heart disease, kidney disease, or electrolyte fragility.',
        'Prioritize evidence-based medical safety first at every step.',
      ],
      reference: 'Swami Kuvalayananda classical research framework; ENT clinical guidance on isotonic saline irrigation; Hatha Yoga Pradipika 2.21–37.',
    },
  ]),
};
