import type { SyllabusChapter } from '../syllabusData';
import { makeUnit12Topics } from './helpers';

export const UNIT_12_CHAPTER_33: SyllabusChapter = {
  id: 'u12-c33',
  slug: 'bandhas-mudras-shatkarmas-in-ancient-yoga-texts',
  chapterCode: 'Chapter 33',
  title: 'Bandhas, Mudras, and Shatkarmas in Ancient Yoga Texts',
  topics: makeUnit12Topics(33, [
    {
      num: 1,
      title: 'Introduction to Hatha Yoga Pradipika (Swami Swatmarama)',
      sanskritTerm: 'Hatha Yoga Pradipika',
      duration: '15 min study',
      coreMeaning:
        'Composed around the 15th century CE by Yogi Swatmarama, Hatha Yoga Pradipika ("Light on Hatha Yoga") stands as the single most influential classical manual of Hatha Yoga ever written. Organized elegantly into four Upadeshas (lessons/chapters)—Chapter 1 (Asanas, ethics, diet), Chapter 2 (Shatkarmas and Pranayama/Kumbhakas), Chapter 3 (Ten core Mudras and Bandhas), and Chapter 4 (Samadhi, Nada Anusandhana, and Raja Yoga)—its central thesis declares clearly that Hatha Yoga exists solely as the luminous ladder preparing the seeker for serene Raja Yoga (quieted mind and realization).',
      classicalBackground:
        'Swatmarama explicitly honors Adinatha, Matsyendranatha, Gorakshanatha, and earlier Nath Siddhas in his opening verses, distilling centuries of scattered oral teachings into crisp, memorable Sanskrit shlokas accessible across India and today worldwide.',
      methodology: [
        'Use the four-chapter architecture of Hatha Yoga Pradipika as your mental atlas for classical Hatha study: Ch. 1 Foundation/Asana -> Ch. 2 Shatkarma & Pranayama -> Ch. 3 Mudra & Bandha -> Ch. 4 Laya/Nada/Samadhi.',
      ],
      benefits: [
        'Anchors Unit 12 inside the primary authoritative scripture cited in Level 1 YPI exams.',
        'Shows how physical cleansing and locks point continuously upward toward inner stillness.',
      ],
      precautions: [
        'Read condensed Sanskrit verse manuals alongside trusted scholarly commentaries (e.g., Kaivalyadhama) rather than attempting obscure literal experiments unaided.',
      ],
      reference: 'Hatha Yoga Pradipika (Swami Swatmarama, Kaivalyadhama critical edition / Swami Muktibodhananda commentary).',
    },
    {
      num: 2,
      title: 'Introduction to Gheranda Samhita (Maharshi Gheranda)',
      sanskritTerm: 'Gheranda Samhita',
      duration: '15 min study',
      coreMeaning:
        'Gheranda Samhita ("Compendium of Gheranda"), dated around the late 17th century CE, takes the warm, engaging form of a dialogue between sage Maharshi Gheranda and his sincere disciple Chanda Kapali. Uniquely celebrated as an encyclopedic "manual of Ghatastha Yoga" (vessel-based Yoga), it lays out a systematic seven-limb path (Saptanga Sadhana) across seven chapters: (1) Shatkarma (purification), (2) Asana (32 classic postures), (3) Mudra (25 detailed seals and Bandhas), (4) Pratyahara (sense withdrawal), (5) Pranayama (8 classic Kumbhakas), (6) Dhyana (meditation), and (7) Samadhi (absorption).',
      classicalBackground:
        'While closely harmonious with Hatha Yoga Pradipika, Gheranda Samhita is distinctly more structured, detailed, and beginner-friendly inside its Shatkarma and Mudra taxonomies—devoting entire crisp subcategories to Dhauti, Basti, and Kapalabhati.',
      methodology: [
        'Memorize Gheranda Samhita’s famous 7-limb teaching order cleanly: Shatkarma -> Asana -> Mudra -> Pratyahara -> Pranayama -> Dhyana -> Samadhi (contrast thoughtfully with Patanjali’s 8-limb Ashtanga order!).',
      ],
      benefits: [
        'Supplies the richest classical sub-classification of Shatkarmas (Dhauti, Basti, Kapalabhati) and 25 Mudras/Bandhas.',
        'Demonstrates living pedagogical evolution inside Indian yogic literature.',
      ],
      precautions: [
        'Even detailed 17th-century instructions reflect pre-modern hygiene standards—always pair textual reading with modern clinical safety.',
      ],
      reference: 'Gheranda Samhita (Maharshi Gheranda, Bihar School / Kaivalyadhama / Vasu editions).',
    },
    {
      num: 3,
      title: 'Introduction to Shiva Samhita (Classical Tantric-Hatha Treatise)',
      sanskritTerm: 'Shiva Samhita',
      duration: '15 min study',
      coreMeaning:
        'Shiva Samhita ("Compendium of Shiva"), composed between the 15th and 17th centuries CE in serene Advaita-Tantric dialogue spoken by Lord Shiva to Parvati, crowns the classical Hatha triad alongside Hatha Yoga Pradipika and Gheranda Samhita. Across five philosophical chapters, it unfolds profound teachings on non-dual consciousness, subtle body anatomy (Nadis, Vayus, and Chakras), select core Asanas, ten primary Mudras/Bandhas (highlighting Maha Mudra, Maha Bandha, Maha Vedha, Khechari, Jalandhara, Mula, Uddiyana, Viparita Karani, Vajroli, and Shakti Chalana), and meditative liberation—notably welcoming sincere householders warmly into Yoga practice.',
      classicalBackground:
        'Unlike texts narrowly emphasizing ascetic solitude, Shiva Samhita famously reassures practitioners living active family and community lives that sincere disciplined sadhana bears luminous fruit right inside ordinary society.',
      methodology: [
        'Study Shiva Samhita Chapter 4 alongside HYP Ch. 3 and GS Ch. 3 to see how all three canonical treatises converge closely on core Mudra-Bandha pillars while coloring them with distinct philosophical warmth.',
      ],
      benefits: [
        'Enriches technical Bandha-Mudra study with broad inclusive non-dual Vedanta-Tantra philosophy.',
        'Affirms Yoga’s universal relevance for modern householders.',
      ],
      precautions: [
        'Interpret medieval esoteric claims regarding mystical powers (Siddhis) symbolically rather than chasing theatrical miracles.',
      ],
      reference: 'Shiva Samhita (Five chapters; Mallinson / Kaivalyadhama translations).',
    },
    {
      num: 4,
      title: 'Shatkarmas as Presented in Hatha Yoga Pradipika (Conditional Cleansing Before Pranayama)',
      sanskritTerm: 'HYP Shatkarma Niyama (2.21)',
      duration: '15 min study',
      coreMeaning:
        'A subtle, super-important exam distinction lives inside Hatha Yoga Pradipika Chapter 2, Verse 21: Yogi Swatmarama does NOT force all six Shatkarmas upon every human being indiscriminately! Instead, he prescribes them CONDITIONALLY—specifically for individuals carrying excess sluggishness, fat accumulation, or heavy mucus imbalance (Medas and Shleshma/Kapha). Those whose Doshas and breathing already stand balanced and light are told directly they may proceed calmly straight into Pranayama without unnecessary purging!',
      classicalBackground:
        'Verse 2.21–22 underscores Swatmarama’s practical clinical balance: "When excess fat or phlegm prevails, practice the six cleansing acts first; others need not perform them because their humors are already harmonious."',
      methodology: [
        'Adopt Swatmarama’s individualized principle in modern teaching: never force harsh cleansing on frail, underweight, depleted, or already-balanced students—tailor gentle hygiene to real individual need.',
      ],
      benefits: [
        'Proves classical Indian Yoga favored wise personalized moderation rather than rigid one-size-fits-all austerity.',
        'Answers a frequent high-value comparative question on Level 1 YPI exams.',
      ],
      precautions: [
        'Do not mistake conditional restraint for neglecting everyday safe hygiene like handwashing or brushing.',
      ],
      reference: 'Hatha Yoga Pradipika (2.21–22, 2.24–36).',
    },
    {
      num: 5,
      title: 'Saptanga / Sevenfold Sadhana in Gheranda Samhita (Starting Directly with Shatkarmas for Ghatashuddhi)',
      sanskritTerm: 'Saptanga Yoga (Gheranda Samhita)',
      duration: '15 min study',
      coreMeaning:
        'In striking contrast to Swatmarama’s conditional approach, Maharshi Gheranda establishes Shatkarmas unconditionally as the very FIRST universal pillar of his sevenfold Yoga (Saptanga / Ghatastha Yoga): (1) Shodhana / Shatkarma (purification -> cleanliness), (2) Asana (posture -> steadiness/dridhata), (3) Mudra (seals -> stability/sthairya), (4) Pratyahara (withdrawal -> composure/dhairya), (5) Pranayama (breath -> lightness/laghava), (6) Dhyana (meditation -> direct perception/pratyaksha), and (7) Samadhi (absorption -> detachment/nirlipta liberation).',
      classicalBackground:
        'Memorizing the seven exact outcomes linked cleanly to each limb inside Gheranda Samhita (1.9–11) illuminates the author’s crisp architectural vision building an unbreakable, luminous body-mind vessel step by step.',
      methodology: [
        'Compare cleanly alongside Patanjali’s Ashtanga Yoga (which opens with Yama-Niyama ethics and skips formal Shatkarmas) and Hatha Yoga Pradipika (4-fold Hatha ladder opening with Asanas).',
      ],
      benefits: [
        'Delivers crystal-clear comparative scriptural mastery expected in Yoga Samhitha examinations.',
        'Shows how each Yoga limb cultivates a specific psychological virtue (purity, strength, stability, patience, lightness, insight, freedom).',
      ],
      precautions: [
        'In modern public classes, interpret "starting with Shatkarmas" gently and safely (clean breath, oral hygiene, saline Neti if needed)—never forcing aggressive vomiting/enemas on novices on day one!',
      ],
      reference: 'Gheranda Samhita (1.8–12).',
    },
    {
      num: 6,
      title: 'Dhauti Across Ancient Yoga Texts (Comparison of Sub-Types and Descriptions)',
      sanskritTerm: 'Shastra-bheda: Dhauti',
      duration: '15 min study',
      coreMeaning:
        'Comparing Dhauti across the classical Hatha canon reveals dramatic expansion in descriptive detail. Hatha Yoga Pradipika (2.24–25) keeps Dhauti extraordinarily concise—mentioning solely Vastra Dhauti (swallowing a long narrow cloth roughly 4 fingers wide and 15 cubits long to clear excess phlegm). By contrast, Gheranda Samhita (1.13–44) builds an expansive four-category taxonomy comprising thirteen distinct sub-practices: Antar Dhauti (4 internal: Vatasara, Varisara, Agnisara, Bahiskrita), Danta Dhauti (5 teeth/tongue/ear/sinus practices), Hrid Dhauti (3 throat/chest practices: Danda, Vamana, Vastra), and Mula Shodhana (base cleansing).',
      classicalBackground:
        'Shiva Samhita does not provide a separate Shatkarma chapter focusing on Dhauti, concentrating instead on Pranayama, Nadis, and Mudras—confirming distinct textual priorities across lineages.',
      methodology: [
        'Organize exam notes neatly in a three-column scriptural snapshot: HYP = Vastra Dhauti only | GS = 4 families / 13 sub-types | Modern safe daily scope = Danta hygiene + occasional supervised gentle Kunjal/Agnisara.',
      ],
      benefits: [
        'Removes confusion over why one book calls Agnisara a Dhauti (Gheranda Samhita) while modern schools often teach it beside Pranayama/Nauli prep.',
      ],
      precautions: [
        'Note explicitly that severe historical sub-types (e.g., Bahiskrita Dhauti or unsupervised Vastra Dhauti) carry grave medical hazards and remain strictly scholarly history today.',
      ],
      reference: 'Hatha Yoga Pradipika (2.24–25); Gheranda Samhita (1.13–44); Cross-reference Chapter 2.',
    },
    {
      num: 7,
      title: 'Basti Across Ancient Yoga Texts',
      sanskritTerm: 'Shastra-bheda: Basti',
      duration: '15 min study',
      coreMeaning:
        'Classical yogic Basti—cleansing of the lower colon via abdominal suction (distinct from modern Ayurvedic medicated oil enemas, though sharing a name!)—varies clearly across scriptures. Hatha Yoga Pradipika (2.26–28) presents one core water-based practice: sitting in Utkatasana navel-deep in clean water using a smooth narrow tube and contracting/drawing gently via Uddiyana/Nauli awareness to cleanse excess Vata/abdominal heaviness. Gheranda Samhita (1.45–49) expands Basti into TWO clear types: Jala Basti (water cleansing) and Sthala/Shushka Basti (dry air/contraction cleansing performed seated in Paschimottanasana via Ashwini-like pelvic pumping).',
      classicalBackground:
        'Historically conducted in clean flowing rivers before modern plumbing existed, classical Basti required immense voluntary abdominal vacuum mastery.',
      methodology: [
        'Study classical Basti strictly conceptually inside Level 1 YPI; distinguish cleanly between Yogic Basti (vacuum-based Kriya), Ayurvedic Panchakarma Basti (clinically administered decoction/oil enema), and unsafe DIY colon-cleanse trends.',
      ],
      benefits: [
        'Eliminates terminology mix-ups between Hatha Yoga exams and Ayurveda concepts.',
        'Shows textual evolution from HYP (single water Basti) to GS (water + dry Sthala Basti).',
      ],
      precautions: [
        'Do NOT attempt unsterile river-water Basti, DIY home enema kits without physician advice, or aggressive dry air forcing—risks mucosal perforation, dangerous infection, and severe electrolyte imbalance!',
      ],
      reference: 'Hatha Yoga Pradipika (2.26–28); Gheranda Samhita (1.45–49); Cross-reference Chapter 3.',
    },
    {
      num: 8,
      title: 'Neti Across Ancient Yoga Texts',
      sanskritTerm: 'Shastra-bheda: Neti',
      duration: '15 min study',
      coreMeaning:
        'Both Hatha Yoga Pradipika (2.29–30) and Gheranda Samhita (1.50–51) describe Neti almost identically in its original classic form: gently passing a soft, smooth, waxed cotton thread (Sutra Neti, roughly one hand-span/half-cubit long) through one nostril and smoothly out through the mouth to clear the nasopharynx and refresh upper sensory clarity. Interestingly, while lukewarm saline Jala Neti dominates modern safe practice worldwide today—and enjoys strong ENT clinical backing—later living Nath and Kaivalyadhama oral traditions adapted Jala Neti as the gentler precursor to classic Sutra Neti.',
      classicalBackground:
        'Both scriptures explicitly praise Neti for clearing upper-head heaviness and refreshing vision ("Kapala-shodhani" and clearing Kapha above the shoulders).',
      methodology: [
        'Compare neatly: HYP & GS classical text = Sutra Neti thread | Safe modern standard = lukewarm isotonic sterile/boiled-cooled saline Jala Neti (Sutra Neti practiced ONLY using medical-grade soft rubber catheter under direct experienced supervision if ever attempted).',
      ],
      benefits: [
        'Corrects the common misconception that medieval texts described plastic Neti pots—highlighting living oral evolution gracefully.',
      ],
      precautions: [
        'CRITICAL: NEVER use unboiled straight tap water for Jala Neti (Naegleria fowleri danger!), and never force raw rough cotton threads through swollen congested nostrils.',
      ],
      reference: 'Hatha Yoga Pradipika (2.29–30); Gheranda Samhita (1.50–51); Cross-reference Chapter 4.',
    },
    {
      num: 9,
      title: 'Trataka Across Ancient Yoga Texts',
      sanskritTerm: 'Shastra-bheda: Trataka',
      duration: '15 min study',
      coreMeaning:
        'Hatha Yoga Pradipika (2.31–32) and Gheranda Samhita (1.53–54) share remarkably harmonious descriptions of Trataka: gazing calmly and steadily at a minute focal target until mild natural moisture gently refreshes the eyes—honored by Swatmarama poetically as "guarded carefully like a golden casket" for its power to quiet wandering focus, dissolve lethargy, and bridge physical cleansing directly into Raja Yoga Dharana.',
      classicalBackground:
        'Modern Kaivalyadhama and Bihar School curricula enriched this terse two-verse anchor by distinguishing Bahiranga Trataka (external candle/dot gaze), Antaranga Trataka (internalized after-image focus), and safe preparatory eye-relaxation sweeps + Palming.',
      methodology: [
        'Trace the evolution clearly from brief classical verses into safe structured modern attention training (20–30 sec gentle gaze -> closed-eye after-image -> warm Palming).',
      ],
      benefits: [
        'Unites classical eye-cleansing poetry seamlessly with modern neuro-cognitive attention training.',
      ],
      precautions: [
        'Modify to pure closed-eye imagination in glaucoma, acute eye inflammation, migraines, severe dry eye, or photosensitive epilepsy.',
      ],
      reference: 'Hatha Yoga Pradipika (2.31–32); Gheranda Samhita (1.53–54); Cross-reference Chapter 5.',
    },
    {
      num: 10,
      title: 'Nauli Across Ancient Yoga Texts',
      sanskritTerm: 'Shastra-bheda: Nauli / Lauliki',
      duration: '15 min study',
      coreMeaning:
        'Nauli Kriya appears across the two core texts under closely related Sanskrit names: Hatha Yoga Pradipika (2.33–34) names it Nauli, vividly describing leaning gently forward and spinning/rotating the contracted abdominal wall rapidly left and right like a fierce churning ocean whirlpool. Gheranda Samhita (1.52) names it Lauliki (from lol, "to roll/oscillate gently"), giving an equally crisp single-verse depiction of swaying the isolated abdomen side to side like waves.',
      classicalBackground:
        'Both texts place Nauli among the supreme digestive-and-core seals of Hatha sadhana, while modern pedagogy breaks the dense Sanskrit summary smoothly into four trainable stages: Uddiyana -> Madhyama -> Vama/Dakshina -> smooth rolling Nauli.',
      methodology: [
        'Note the exact terminology equivalence for Level 1 YPI exams: Nauli (HYP) = Lauliki (Gheranda Samhita).',
      ],
      benefits: [
        'Eliminates exam confusion when "Lauliki" appears instead of "Nauli."',
      ],
      precautions: [
        'Same strict contraindications across every tradition: empty stomach ONLY; avoid in hernia, ulcers, IBD, acute pain, surgery recovery, heart disease, hypertension, and pregnancy.',
      ],
      reference: 'Hatha Yoga Pradipika (2.33–34); Gheranda Samhita (1.52); Cross-reference Chapter 6.',
    },
    {
      num: 11,
      title: 'Kapalabhati Across Ancient Yoga Texts (Single vs. Threefold Classification)',
      sanskritTerm: 'Shastra-bheda: Kapalabhati',
      duration: '15 min study',
      coreMeaning:
        'Another classic high-value distinction separates Hatha Yoga Pradipika from Gheranda Samhita on Kapalabhati: Swatmarama (HYP 2.35) presents ONE single crisp respiratory form—rapid brisk exhalations and effortless inhalations resembling a blacksmith’s bellows ("bhastreva"). Maharshi Gheranda (GS 1.55–60), however, presents a celebrated THREEFOLD classification: (1) Vatakrama Kapalabhati (air-based gentle alternating/brisk nasal clearing), (2) Vyutkrama Kapalabhati (drawing clean lukewarm salted water gently in through nostrils and expelling softly via mouth—close cousin of Jala Neti!), and (3) Shitkrama Kapalabhati (sipping water softly through mouth and expelling gently out through nostrils—an advanced water kriya!).',
      classicalBackground:
        'Understanding this 1-vs-3 classification illuminates why classical Shatkarmas treat Kapalabhati fundamentally as upper-airway cleansing rather than solely as seated breath-retention Pranayama.',
      methodology: [
        'For safe modern practice, focus exclusively on gentle breath-based Kapalabhati (HYP bellows/GS Vatakrama style), treating Vyutkrama/Shitkrama strictly as historical textual comparisons (or using safe clean saline Jala Neti instead!).',
      ],
      benefits: [
        'Mastery of one of the most frequently tested distinctions in Level 1 YPI exams.',
      ],
      precautions: [
        'NEVER draw unboiled tap water up the nose or mouth during water kriyas (Naegleria fowleri risk!), and avoid brisk Kapalabhati in hypertension, heart disease, hernia, ulcers, epilepsy, glaucoma, and pregnancy.',
      ],
      reference: 'Hatha Yoga Pradipika (2.35); Gheranda Samhita (1.55–60); Cross-reference Chapter 7.',
    },
    {
      num: 12,
      title: 'Comparative Analysis of Methodologies Across Classical Yoga Scriptures',
      sanskritTerm: 'Shastra Tulanatmaka Adhyayana',
      duration: '20 min study',
      coreMeaning:
        'Placing Yoga’s cornerstone scriptures side by side transforms scattered trivia into one coherent tapestry. (1) Patanjali Yoga Sutras (c. 200–400 CE): philosophical-meditative 8-limb Ashtanga path; zero Shatkarmas, minimal physical posture detail, supreme ethical and psychological clarity. (2) Hatha Yoga Pradipika (15th c. CE): 4 chapters; conditional Shatkarmas (2.21), 15 core Asanas, 8 Kumbhakas, 10 major Mudras/Bandhas culminating in Nada/Raja Yoga. (3) Gheranda Samhita (17th c. CE): 7 chapters (Saptanga); unconditional Shatkarmas first (expanded 13 Dhautis, 2 Bastis, 3 Kapalabhatis), 32 Asanas, 25 Mudras/Bandhas. (4) Shiva Samhita (15th–17th c. CE): 5 chapters; Vedanta-Tantric householder synthesis focusing on subtle Nadis/Chakras, 10 core Mudras/Bandhas, and inner liberation.',
      classicalBackground:
        'Rather than competing contradictorily, these four great texts act like four sides of one luminous temple—illuminating inner psychology (Patanjali), classical Hatha synthesis (Swatmarama), structured pedagogical purification (Gheranda), and non-dual householder philosophy (Shiva Samhita).',
      methodology: [
        'Review one quick unifying progression across all texts: ethics & calm readiness -> physical stability & cleanliness -> breath harmony -> subtle sealing & sensory withdrawal -> quiet contemplation -> unshaken inner freedom.',
      ],
      benefits: [
        'Gives Level 1 Yoga Samhitha students master-level synthesis ready for teaching, essays, and oral viva exams.',
        'Dissolves rigid sectarianism by celebrating diverse valid yogic perspectives.',
      ],
      precautions: [
        'Always contextualize historical Sanskrit texts responsibly inside modern evidence-based medicine, hygiene, and human rights.',
      ],
      reference: 'Patanjali Yoga Sutras; Hatha Yoga Pradipika; Gheranda Samhita; Shiva Samhita.',
    },
  ]),
};
