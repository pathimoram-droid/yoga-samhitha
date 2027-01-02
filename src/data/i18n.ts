export type LanguageCode = 'en' | 'te' | 'hi';

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeLabel: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'te', label: 'Telugu', nativeLabel: 'తెలుగు' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी' },
];

export interface UIStrings {
  brandTitle: string;
  brandSubtitle: string;
  brandTaglineShort: string;
  searchPlaceholder: string;
  clearSearchLabel: string;
  selectLanguageLabel: string;
  noSearchResults: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  mobileExploreLabel: string;
  navHome: string;
  navSyllabus: string;
  navDiseases: string;
  navTypes: string;
  navPractices: string;
  navMantras: string;
  navLifeStage: string;
  navPoseGuide: string;
  navNews: string;
  // Dropdown headers
  coursesAndLevels: string;
  unitsLabel: string;
  chaptersAndTopics: string;
  futureCoursesLabel: string;
  level1DropdownTitle: string;
  level2DropdownTitle: string;
  sectionLabel: string;
  sectionsLabel: string;
  coreUnitsLabel: string;
  diseasesMegaHeading: string;
  activeProtocolsSuffix: string;
  browseAllConditions: string;
  selectEntryLabel: string;
  maleLabel: string;
  femaleLabel: string;
  lifeStageDropdownHeading: string;
  viewAllLifeStages: string;
  // Hero & Home
  heroEyebrow: string;
  heroHeadline: string;
  heroDeck: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  homeArchiveEyebrow: string;
  homeCorePillarsTitle: string;
  homeComparePathsCta: string;
  homePanchakoshaEyebrow: string;
  homePanchakoshaTitle: string;
  homePanchakoshaDesc: string;
  homePrimaryModalities: string;
  homeDirectTherapyEyebrow: string;
  homeDirectTherapyTitle: string;
  homeOpenTherapyReader: string;
  // Metrics
  metric1Value: string;
  metric1Label: string;
  metric2Value: string;
  metric2Label: string;
  metric3Value: string;
  metric3Label: string;
  metric4Value: string;
  metric4Label: string;
  // Home pillars
  pillar1Kicker: string;
  pillar1Title: string;
  pillar1Desc: string;
  pillar1Cta: string;
  pillar2Kicker: string;
  pillar2Title: string;
  pillar2Desc: string;
  pillar2Cta: string;
  pillar3Kicker: string;
  pillar3Title: string;
  pillar3Desc: string;
  pillar3Cta: string;
  // Footer
  footerScopeNote: string;
  footerContact: string;
  footerContactPrefix: string;
  footerArchiveHeading: string;
  footerEditorialHeading: string;
  footerReferences: string;
  footerCopyrightSuffix: string;
  // Common sections
  sectionMeaning: string;
  sectionSteps: string;
  sectionBenefits: string;
  sectionPrecautions: string;
  referenceLabel: string;
  // Syllabus UI
  syllabusEyebrow: string;
  syllabusIntro: string;
  unitOverviewLabel: string;
  chaptersWord: string;
  topicsWord: string;
  allTopicsInLabel: string;
  stage2PlaceholderNotice: string;
  futureExpansionEyebrow: string;
  plannedModulesLabel: string;
  // Diseases UI
  diseasesEyebrow: string;
  diseasesIntro: string;
  searchDiseasePlaceholder: string;
  noDiseasesFound: string;
  protocolWord: string;
  ofWord: string;
  overviewHeading: string;
  panchakoshaHeading: string;
  asanaSequenceHeading: string;
  pranayamaMeditationHeading: string;
  lifestyleHeading: string;
  pathyaHeading: string;
  apathyaHeading: string;
  avoidLabel: string;
  clinicalEvidenceHeading: string;
  bmiTitle: string;
  bmiWeightLabel: string;
  bmiHeightLabel: string;
  bmiNote: string;
  // Types UI
  typesEyebrow: string;
  typesIntro: string;
  // Practices UI
  practicesEyebrow: string;
  practicesIntro: string;
  subTabAsanas: string;
  subTabSurya: string;
  subTabShatkarmas: string;
  subTabPranayamas: string;
  subTabMudras: string;
  searchMudraPlaceholder: string;
  cardsLabel: string;
  tableLabel: string;
  techniqueLabel: string;
  purposeLabel: string;
  benefitsLabel: string;
  targetAreaLabel: string;
  suitableForLabel: string;
  cautionLabel: string;
  pairWithLabel: string;
  safetyPrecautionsLabel: string;
  suryaIntro: string;
  // Mantras UI
  mantrasEyebrowPrefix: string;
  mantrasIntro: string;
  subscribeYouTube: string;
  watchOnYouTube: string;
  mantraWord: string;
  meaningLabel: string;
  purposeBenefitsLabel: string;
  howToChantLabel: string;
  japaTitle: string;
  japaSubtitle: string;
  japaComplete: string;
  japaCountBtn: string;
  japaResetBtn: string;
  soundscapesHeading: string;
  soundscapesSubtitle: string;
  nowPlayingLabel: string;
  playSoundscapeLabel: string;
  playingLabel: string;
  videoLessonsHeading: string;
  videoLessonsSubtitle: string;
  playlistLabel: string;
  // Life Stage UI
  lifeStageEyebrow: string;
  lifeStageTitle: string;
  lifeStageIntro: string;
  focusAreasHeading: string;
  plannedSectionsHeading: string;
  safetyGuidelinesHeading: string;
  contentStatusLabel: string;
  backToOverview: string;
  // Pose & Practice Guide UI
  poseGuideEyebrow: string;
  poseGuideIntro: string;
  poseGuideDropdownHeading: string;
  poseGuideViewAll: string;
  poseAllLabel: string;
  poseAsanaTypesLabel: string;
  poseAllPosturesLabel: string;
  poseSearchPlaceholder: string;
  poseNoResults: string;
  poseResetFilters: string;
  poseViewDetailLabel: string;
  poseGuideBackToList: string;
  poseAlignmentLabel: string;
  poseWhatHeading: string;
  poseWhyBenefitsHeading: string;
  poseHowHeading: string;
  poseTargetAreaHeading: string;
  poseWhenDurationHeading: string;
  poseWhoShouldDoHeading: string;
  posePrecautionsHeading: string;
  poseMorePracticesHeading: string;
  poseExpansionNote: string;
  // News UI
  newsEyebrow: string;
  newsTitle: string;
  newsIntro: string;
  featuredLabel: string;
  readArticleLabel: string;
  closeArticleLabel: string;
  publishedOnLabel: string;
  futureUpdatesNote: string;
  categories: {
    all: string;
    metabolic: string;
    cardiorespiratory: string;
    musculoskeletal: string;
    digestiveMental: string;
  };
  practiceSubItems: {
    asanasSub: string;
    suryaSub: string;
    shatkarmasSub: string;
    pranayamasSub: string;
    mudrasSub: string;
    mantrasLabel: string;
    mantrasSub: string;
  };
  panchakosha: {
    id: string;
    name: string;
    subtitle: string;
    sanskrit: string;
    description: string;
    keyPractices: string;
  }[];
}

export const UI_STRINGS: Record<LanguageCode, UIStrings> = {
  en: {
    brandTitle: 'YOGA SAMHITHA',
    brandSubtitle: 'Yoga • Meditation • Pranayama • Mantra • Nature',
    brandTaglineShort: 'Relaxing Nature Mantra',
    searchPlaceholder: 'Search diseases, asanas, syllabus, mudras, mantras...',
    clearSearchLabel: 'Clear search',
    selectLanguageLabel: 'Select Language',
    noSearchResults: 'No matching entries found in the encyclopedia.',
    menuOpenLabel: 'Menu',
    menuCloseLabel: 'Close',
    mobileExploreLabel: 'Explore YOGA SAMHITHA',
    navHome: 'Home',
    navSyllabus: 'Yoga Syllabus',
    navDiseases: 'Diseases & Yoga Therapy',
    navTypes: 'Types & Paths',
    navPractices: 'Practices & Mudras',
    navMantras: 'Mantras & Soundscapes',
    navLifeStage: 'Yoga by Life Stage',
    navPoseGuide: 'Pose & Practice Guide',
    navNews: 'Latest News',
    coursesAndLevels: 'Courses & Levels',
    unitsLabel: 'Units',
    chaptersAndTopics: 'Chapters & Topics',
    futureCoursesLabel: '+ Future Courses',
    level1DropdownTitle: 'Level 1: Yoga Protocol (YPI)',
    level2DropdownTitle: 'Level 2: Yoga Wellness & Therapy (IAYT)',
    sectionLabel: 'Section',
    sectionsLabel: 'Sections',
    coreUnitsLabel: 'Core Units',
    diseasesMegaHeading: 'Categorized Health Conditions & IAYT Yoga Solutions',
    activeProtocolsSuffix: 'active protocols · Scalable directory',
    browseAllConditions: 'Browse All Conditions →',
    selectEntryLabel: 'Select Entry',
    maleLabel: 'Male',
    femaleLabel: 'Female',
    lifeStageDropdownHeading: 'Age-Based & Life-Stage Yoga Guides',
    viewAllLifeStages: 'View All Life Stages →',
    heroEyebrow: 'Classical Yoga Knowledge & IAYT Therapy Encyclopedia',
    heroHeadline: 'Ancient Yogic Wisdom for Holistic Health & Inner Stillness',
    heroDeck:
      'A purely educational archive uniting Patanjali Yoga Sutras, Hatha classical texts, YPI & YWI syllabi, 16 Integrated Approach of Yoga Therapy (IAYT) protocols, 21 Hasta Mudras, life-stage wellness guides, and sacred sound traditions.',
    heroPrimaryCta: 'Explore 16 Therapy Protocols',
    heroSecondaryCta: 'Open Yoga Syllabus',
    homeArchiveEyebrow: 'Structured Educational Archive',
    homeCorePillarsTitle: 'Core Pillars of Yoga Samhitha',
    homeComparePathsCta: 'Compare 20 Yoga Paths & Styles',
    homePanchakoshaEyebrow: 'Taittiriya Upanishad · Foundation of IAYT Therapy',
    homePanchakoshaTitle: 'The Panchakosha Five-Sheath Model',
    homePanchakoshaDesc:
      'Every therapy protocol in Yoga Samhitha addresses all five concentric layers of human wellbeing simultaneously rather than isolating physical symptoms.',
    homePrimaryModalities: 'Primary Yogic Modalities',
    homeDirectTherapyEyebrow: 'Direct Therapeutic Index',
    homeDirectTherapyTitle: '16 Health Conditions & Yoga Therapy',
    homeOpenTherapyReader: 'Open Full Therapy Reader →',
    metric1Value: '2 Courses',
    metric1Label: 'Structured Syllabi (YPI & YWI)',
    metric2Value: '16 Protocols',
    metric2Label: 'IAYT Disease Management Guides',
    metric3Value: '20 Traditions',
    metric3Label: 'Paths, Styles, Goals & Classics',
    metric4Value: '21 + 10',
    metric4Label: 'Hasta Mudras & Sacred Mantras',
    pillar1Kicker: 'Level 1 (YPI) · Level 2 (YWI / IAYT)',
    pillar1Title: 'Classical Syllabus Archive',
    pillar1Desc:
      'Explore a complete Section → Unit → Chapter → Topic curriculum uniting Patanjali Yoga Sutras, Hatha texts, Shatkarmas, Bandhas, and the 12-Step Model Lesson Plan.',
    pillar1Cta: 'Browse Syllabus',
    pillar2Kicker: 'Metabolic · Cardiac · Spine · Mind',
    pillar2Title: '16 IAYT Health Protocols',
    pillar2Desc:
      'Condition-wise yoga therapy guides featuring step-by-step safe asanas, pranayama, 5-layer Panchakosha management, Pathya/Apathya diet tables, and clinical outcomes.',
    pillar2Cta: 'View All 16 Conditions',
    pillar3Kicker: '21 Hasta Mudras · 10 Sacred Mantras',
    pillar3Title: 'Mudras, Mantras & Sound',
    pillar3Desc:
      'Interactive mudra encyclopedia, guided 108-bead mantra Japa counter, and official YOGA SAMHITHA YouTube healing soundscapes and guided lessons in English, Telugu, and Hindi.',
    pillar3Cta: 'Open Mudras & Mantras',
    footerScopeNote:
      'Strictly Informational & Educational Archive — No commercial admissions, teacher training sales, or fee payments are conducted on this portal. Always consult a qualified physician alongside yoga therapy practices.',
    footerContact: 'pathimoram@gmail.com',
    footerContactPrefix: 'Contact',
    footerArchiveHeading: 'Archive Sections',
    footerEditorialHeading: 'Editorial Curation',
    footerReferences:
      'References synthesized from Patanjali Yoga Sutras, Bhagavad Gita, Taittiriya Upanishad, Hatha Yoga Pradipika, Gheranda Samhita, and contemporary IAYT literature.',
    footerCopyrightSuffix: 'Purely Educational Encyclopedia',
    sectionMeaning: 'Meaning & Theory',
    sectionSteps: 'Step-by-Step Practice',
    sectionBenefits: 'Therapeutic Benefits',
    sectionPrecautions: 'Precautions & Contraindications',
    referenceLabel: 'Reference',
    syllabusEyebrow: 'Units → Chapters → Topics Structured Curriculum',
    syllabusIntro:
      'Structured classical yoga education archive spanning Level 1 (YPI) and Level 2 (YWI & IAYT). Expand any unit and chapter below to explore its complete topic list and lesson outline.',
    unitOverviewLabel: 'Unit Overview',
    chaptersWord: 'Chapters',
    topicsWord: 'Topics',
    allTopicsInLabel: 'All Topics in',
    stage2PlaceholderNotice:
      'Stage 2 Placeholder: Detailed lesson prose, classical citations, and study exercises for this topic will be populated in the next content release.',
    futureExpansionEyebrow: 'Future Curriculum Expansion',
    plannedModulesLabel: 'Planned Study Modules',
    diseasesEyebrow: 'Integrated Approach of Yoga Therapy (IAYT)',
    diseasesIntro:
      'Evidence-informed, condition-wise yoga therapy directory addressing all five Panchakosha layers alongside Pathya/Apathya diet tables and clinical safety notes.',
    searchDiseasePlaceholder: 'Filter health condition...',
    noDiseasesFound: 'No matching health condition found.',
    protocolWord: 'Protocol',
    ofWord: 'of',
    overviewHeading: 'Overview & Understanding',
    panchakoshaHeading: '5-Layer Panchakosha Therapy Approach',
    asanaSequenceHeading: 'Recommended Yoga Asanas',
    pranayamaMeditationHeading: 'Pranayama, Kriyas & Meditation',
    lifestyleHeading: 'Diet & Lifestyle Guidance',
    pathyaHeading: 'Pathya (Recommended Diet)',
    apathyaHeading: 'Apathya (Avoid / Limit)',
    avoidLabel: 'Strictly Avoid / Contraindications',
    clinicalEvidenceHeading: 'Clinical Perspective & Expected Benefits',
    bmiTitle: 'Interactive BMI & Sadhana Guidance Calculator',
    bmiWeightLabel: 'Weight (kg)',
    bmiHeightLabel: 'Height (cm)',
    bmiNote: 'BMI is a general screening indicator. Always consult a qualified physician for personalized care.',
    typesEyebrow: 'Master Reference Matrix · 20 Classical & Modern Classifications',
    typesIntro:
      'Structured 15-point encyclopedia across the four classical Paths, eight Practice-Based Styles, four Goal-Based orientations, and four Traditional Classifications.',
    practicesEyebrow: 'Practical Sadhana Reference',
    practicesIntro:
      'Complete practical guide to the 21 Hasta Mudras, core classical Asanas, 12-Step Surya Namaskara with Beejaksharas, 6 Hatha Shatkarmas, and 16 Pranayamas.',
    subTabAsanas: 'Standing, Sitting & Lying Asanas',
    subTabSurya: '12-Step Surya Namaskara',
    subTabShatkarmas: '6 Shatkarmas',
    subTabPranayamas: '16 Pranayamas',
    subTabMudras: '21 Mudras',
    searchMudraPlaceholder: 'Search mudra by name, element, or benefit...',
    cardsLabel: 'Cards',
    tableLabel: 'Table',
    techniqueLabel: 'Technique',
    purposeLabel: 'Purpose',
    benefitsLabel: 'Benefits',
    targetAreaLabel: 'Target Area',
    suitableForLabel: 'Suitable For',
    cautionLabel: 'Caution',
    pairWithLabel: 'Pair With',
    safetyPrecautionsLabel: 'Safety Precautions',
    suryaIntro:
      'Complete classical sequence of twelve dynamic solar postures linking breath synchronization, Dwadasha Nama salutations, Beejaksharas, and chakra awareness.',
    mantrasEyebrowPrefix: 'Sacred Sound Traditions &',
    mantrasIntro:
      'Complete guide to 10 classical sacred mantras with an interactive 108-count Japa tracker, official YouTube healing soundscapes, and guided video lessons automatically matched to your selected language.',
    subscribeYouTube: 'Subscribe on YouTube',
    watchOnYouTube: 'Watch on YouTube',
    mantraWord: 'Mantra',
    meaningLabel: 'Meaning',
    purposeBenefitsLabel: 'Purpose & Benefits',
    howToChantLabel: 'How to Chant',
    japaTitle: 'Interactive 108-Bead Japa Counter',
    japaSubtitle: 'Tap to count each calm repetition of',
    japaComplete: '108 Japa Cycle Complete — Pause in quiet silence.',
    japaCountBtn: 'Count +1',
    japaResetBtn: 'Reset',
    soundscapesHeading: 'Healing Soundscapes',
    soundscapesSubtitle: 'Official relaxing nature mantras & healing videos from',
    nowPlayingLabel: 'Now Playing',
    playSoundscapeLabel: 'Play Soundscape',
    playingLabel: 'Playing',
    videoLessonsHeading: 'Guided Video Lessons',
    videoLessonsSubtitle: 'Curated educational lessons streamed directly from',
    playlistLabel: 'Playlist',
    lifeStageEyebrow: 'Tailored Practice Architecture · Male & Female',
    lifeStageTitle: 'Yoga by Life Stage',
    lifeStageIntro:
      'Structured age-based and life-stage categories spanning Male (5 stages) and Female (6 stages including Pregnancy & Postnatal Yoga and Menopause). Select any stage to review focus areas, safety notes, and planned practice routines.',
    focusAreasHeading: 'Core Wellness Focus Areas',
    plannedSectionsHeading: 'Upcoming Routine Modules',
    safetyGuidelinesHeading: 'Essential Safety Guidelines',
    contentStatusLabel: 'Content Preparation Notice',
    backToOverview: '← All Life Stages',
    poseGuideEyebrow: 'Illustrated Practice & Alignment Library',
    poseGuideIntro:
      'Visual reference guides for Pranayama, Hasta Mudras, and Asanas organized into Standing, Sitting, Supine, and Prone posture types. Select any entry to study anatomical form, benefits, steps, timing, and precautions.',
    poseGuideDropdownHeading: 'Visual Reference · Pranayama, Mudras & Asanas',
    poseGuideViewAll: 'Browse All Guides →',
    poseAllLabel: 'All Guides',
    poseAsanaTypesLabel: 'Asana Posture Types',
    poseAllPosturesLabel: 'All Asanas',
    poseSearchPlaceholder: 'Search pose, mudra, or pranayama...',
    poseNoResults: 'No matching pose or practice found.',
    poseResetFilters: 'Show all practices',
    poseViewDetailLabel: 'Open Visual Guide',
    poseGuideBackToList: '← Back to Pose & Practice Guide',
    poseAlignmentLabel: 'Alignment Cue',
    poseWhatHeading: 'Meaning & What',
    poseWhyBenefitsHeading: 'Goal & Benefits',
    poseHowHeading: 'Technique & How to Steps',
    poseTargetAreaHeading: 'Target Body Area',
    poseWhenDurationHeading: 'When & Duration',
    poseWhoShouldDoHeading: 'Who Should Do (Suitable)',
    posePrecautionsHeading: 'Precautions (Not Suitable)',
    poseMorePracticesHeading: 'Explore More Guides',
    poseExpansionNote:
      'This modular visual library is structured to grow with our full curated lists of Pranayamas, Hasta Mudras, and Standing, Sitting, Supine, and Prone Asanas.',
    newsEyebrow: 'Educational Announcements & Updates',
    newsTitle: 'Latest News',
    newsIntro:
      'Stay updated on new syllabus releases, life-stage wellness sections, language additions, and official YOGA SAMHITHA YouTube playlists.',
    featuredLabel: 'Featured Update',
    readArticleLabel: 'Read Full Note',
    closeArticleLabel: 'Collapse Note',
    publishedOnLabel: 'Published',
    futureUpdatesNote:
      'This board is ready for ongoing Yoga Samhitha news, research summaries, and seasonal sadhana announcements.',
    categories: {
      all: 'All 16 Conditions',
      metabolic: 'Metabolic & Hormonal',
      cardiorespiratory: 'Cardiovascular & Respiratory',
      musculoskeletal: 'Musculoskeletal & Neurological',
      digestiveMental: 'Digestive & Mental Wellness',
    },
    practiceSubItems: {
      asanasSub: 'Postures & Alignment Directory',
      suryaSub: 'Solar Mantras & Beejaksharas',
      shatkarmasSub: 'Classical Hatha Purification',
      pranayamasSub: 'Balancing, Cooling & Warming Breath',
      mudrasSub: 'Interactive Table & Cards',
      mantrasLabel: '10 Mantras',
      mantrasSub: 'Guided Sacred Chants & 108 Japa',
    },
    panchakosha: [
      {
        id: 'annamaya',
        name: 'Annamaya Kosha',
        subtitle: 'Physical Food Sheath',
        sanskrit: 'अन्नमय कोश',
        description:
          'The tangible anatomical body nourished by food, movement, rest, and nature. Harmonized through Sukshma Vyayama, classical asanas, Surya Namaskara, and wholesome sattvic Pathya nutrition.',
        keyPractices: 'Asanas · Surya Namaskara · Mitahara Diet · Restorative Sleep',
      },
      {
        id: 'pranamaya',
        name: 'Pranamaya Kosha',
        subtitle: 'Vital Breath & Energy Sheath',
        sanskrit: 'प्राणमय कोश',
        description:
          'The subtle physiological field governing respiration, circulation, temperature, and autonomic balance. Regulated smoothly via Nadi Shodhana, Bhramari, Ujjayi, and gentle 1:2 exhale ratios.',
        keyPractices: 'Pranayama · Kriyas · Tri Bandhas · Hasta Mudras',
      },
      {
        id: 'manomaya',
        name: 'Manomaya Kosha',
        subtitle: 'Sensory & Emotional Mind Sheath',
        sanskrit: 'मनोमय कोश',
        description:
          'The realm of perception, feeling, habitual reaction, and emotional turbulence. Calmed through Pratyahara, Dharana, Mantra Japa, Bhramari resonance, and guided 5-stage Yoga Nidra.',
        keyPractices: 'Dhyana · Yoga Nidra · Mantra Chanting · Chitta Prasadanam',
      },
      {
        id: 'vijnanamaya',
        name: 'Vijnanamaya Kosha',
        subtitle: 'Discerning Intellect & Wisdom Sheath',
        sanskrit: 'विज्ञानमय कोश',
        description:
          'Higher insight capable of distinguishing transient craving from lasting wellbeing. Cultivated via Svadhyaya (scriptural study), Karma Yoga, ethical reflection, and healthy lifestyle choices.',
        keyPractices: 'Svadhyaya · Viveka · Self-Observation · Ethical Living',
      },
      {
        id: 'anandamaya',
        name: 'Anandamaya Kosha',
        subtitle: 'Bliss & Unruffled Equanimity Sheath',
        sanskrit: 'आनन्दमय कोश',
        description:
          'The innermost quiet reservoir of peace, gratitude, and effortless connection beyond analytical noise. Touched in deep stillness, selfless love, and serene communion with nature.',
        keyPractices: 'Silent Witnessing · Bhakti · Karma Yoga · Nature Stillness',
      },
    ],
  },

  te: {
    brandTitle: 'యోగ సంహిత',
    brandSubtitle: 'యోగ • ధ్యానం • ప్రాణాయామం • మంత్రం • ప్రకృతి',
    brandTaglineShort: 'రిలాక్సింగ్ నేచర్ మంత్ర',
    searchPlaceholder: 'వ్యాధులు, ఆసనాలు, సిలబస్, ముద్రలు, మంత్రాలు వెతకండి...',
    clearSearchLabel: 'శోధనను క్లియర్ చేయండి',
    selectLanguageLabel: 'భాషను ఎంచుకోండి',
    noSearchResults: 'ఈ విజ్ఞాన సర్వస్వంలో సరిపోయే అంశాలు కనుగొనబడలేదు.',
    menuOpenLabel: 'మెను',
    menuCloseLabel: 'మూసివేయండి',
    mobileExploreLabel: 'యోగ సంహితను అన్వేషించండి',
    navHome: 'హోమ్',
    navSyllabus: 'యోగ సిలబస్',
    navDiseases: 'వ్యాధులు & యోగ చికిత్స',
    navTypes: 'యోగ రకాలు & మార్గాలు',
    navPractices: 'సాధనలు & ముద్రలు',
    navMantras: 'మంత్రాలు & నాదం',
    navLifeStage: 'వయస్సు ఆధారిత యోగ',
    navPoseGuide: 'భంగిమలు & సాధన మార్గదర్శి',
    navNews: 'తాజా వార్తలు',
    coursesAndLevels: 'కోర్సులు & స్థాయిలు',
    unitsLabel: 'యూనిట్లు',
    chaptersAndTopics: 'అధ్యాయాలు & అంశాలు',
    futureCoursesLabel: '+ రాబోయే కోర్సులు',
    level1DropdownTitle: 'లెవెల్ 1: యోగ ప్రోటోకాల్ (YPI)',
    level2DropdownTitle: 'లెవెల్ 2: యోగ వెల్‌నెస్ & థెరపీ (IAYT)',
    sectionLabel: 'విభాగం',
    sectionsLabel: 'విభాగాలు',
    coreUnitsLabel: 'ప్రధాన యూనిట్లు',
    diseasesMegaHeading: 'వర్గీకరించబడిన ఆరోగ్య సమస్యలు & IAYT యోగ పరిష్కారాలు',
    activeProtocolsSuffix: 'సక్రియ విధానాలు · విస్తరించదగిన డైరెక్టరీ',
    browseAllConditions: 'అన్ని సమస్యలను చూడండి →',
    selectEntryLabel: 'అంశాన్ని ఎంచుకోండి',
    maleLabel: 'పురుషులు',
    femaleLabel: 'మహిళలు',
    lifeStageDropdownHeading: 'వయస్సు & జీవన దశల వారీ యోగ మార్గదర్శకాలు',
    viewAllLifeStages: 'అన్ని జీవన దశలను చూడండి →',
    heroEyebrow: 'సంప్రదాయ యోగ విజ్ఞానం & IAYT చికిత్సా సర్వస్వం',
    heroHeadline: 'సంపూర్ణ ఆరోగ్యం మరియు అంతరంగ ప్రశాంతత కోసం ప్రాచీన యోగ విజ్ఞానం',
    heroDeck:
      'పతంజలి యోగ సూత్రాలు, హఠయోగ గ్రంథాలు, YPI & YWI సిలబస్, 16 IAYT యోగ చికిత్సా విధానాలు, 21 హస్త ముద్రలు, జీవన దశల మార్గదర్శకాలు మరియు పవిత్ర మంత్రాలను అందించే పూర్తి స్థాయి విద్యా విజ్ఞాన వేదిక.',
    heroPrimaryCta: '16 చికిత్సా విధానాలు చూడండి',
    heroSecondaryCta: 'యోగ సిలబస్ తెరవండి',
    homeArchiveEyebrow: 'వ్యవస్థీకృత విద్యా విజ్ఞాన భాండాగారం',
    homeCorePillarsTitle: 'యోగ సంహిత ప్రధాన స్తంభాలు',
    homeComparePathsCta: '20 యోగ మార్గాలు & శైలులను పోల్చండి',
    homePanchakoshaEyebrow: 'తైత్తిరీయ ఉపనిషత్తు · IAYT చికిత్సకు మూలం',
    homePanchakoshaTitle: 'పంచకోశ నమూనా (ఐదు పొరలు)',
    homePanchakoshaDesc:
      'యోగ సంహితలోని ప్రతి చికిత్సా విధానం శారీరక లక్షణాలకే పరిమితం కాకుండా మానవ ఆరోగ్యంలోని ఐదు పొరలను సమగ్రంగా సంతులనం చేస్తుంది.',
    homePrimaryModalities: 'ప్రధాన యోగ సాధనలు',
    homeDirectTherapyEyebrow: 'ప్రత్యక్ష చికిత్సా సూచిక',
    homeDirectTherapyTitle: '16 ఆరోగ్య సమస్యలు & యోగ చికిత్స',
    homeOpenTherapyReader: 'పూర్తి చికిత్సా మార్గదర్శిని తెరవండి →',
    metric1Value: '2 కోర్సులు',
    metric1Label: 'వ్యవస్థీకృత సిలబస్ (YPI & YWI)',
    metric2Value: '16 విధానాలు',
    metric2Label: 'IAYT వ్యాధి నిర్వహణ మార్గదర్శకాలు',
    metric3Value: '20 సంప్రదాయాలు',
    metric3Label: 'మార్గాలు, శైలులు, లక్ష్యాలు & శాస్త్రాలు',
    metric4Value: '21 + 10',
    metric4Label: 'హస్త ముద్రలు & పవిత్ర మంత్రాలు',
    pillar1Kicker: 'లెవెల్ 1 (YPI) · లెవెల్ 2 (YWI / IAYT)',
    pillar1Title: 'సంప్రదాయ సిలబస్ భాండాగారం',
    pillar1Desc:
      'పతంజలి యోగ సూత్రాలు, హఠయోగ గ్రంథాలు, షట్కర్మలు, బంధాలు మరియు 12-దశల నమూనా పాఠ్య ప్రణాళికతో కూడిన పూర్తి విభాగం → యూనిట్ → అధ్యాయం → అంశం సిలబస్‌ను అన్వేషించండి.',
    pillar1Cta: 'సిలబస్ చూడండి',
    pillar2Kicker: 'జీవక్రియ · హృదయ · వెన్నెముక · మనస్సు',
    pillar2Title: '16 IAYT ఆరోగ్య విధానాలు',
    pillar2Desc:
      'దశలవారీ సురక్షిత ఆసనాలు, ప్రాణాయామం, 5-పొరల పంచకోశ నిర్వహణ మరియు పథ్య/అపథ్య ఆహార పట్టికలతో కూడిన వ్యాధుల వారీ యోగ చికిత్సా మార్గదర్శకాలు.',
    pillar2Cta: 'మొత్తం 16 సమస్యలు చూడండి',
    pillar3Kicker: '21 హస్త ముద్రలు · 10 పవిత్ర మంత్రాలు',
    pillar3Title: 'ముద్రలు, మంత్రాలు & నాదం',
    pillar3Desc:
      'ఇంటరాక్టివ్ ముద్ర విజ్ఞానం, 108 పూసల జప కౌంటర్ మరియు ఇంగ్లీష్, తెలుగు, హిందీ భాషలలో అధికారిక యోగ సంహిత యూట్యూబ్ హీలింగ్ సౌండ్‌స్కేప్స్ మరియు పాఠాలు.',
    pillar3Cta: 'ముద్రలు & మంత్రాలు తెరవండి',
    footerScopeNote:
      'కేవలం విద్యా మరియు అవగాహన ప్రయోజనాల కోసం మాత్రమే — ఈ పోర్టల్‌లో ఎటువంటి వాణిజ్య ప్రవేశాలు లేదా రుసుము చెల్లింపులు లేవు. యోగ చికిత్సతో పాటు అర్హత గల వైద్యుల సలహా తప్పనిసరిగా తీసుకోండి.',
    footerContact: 'pathimoram@gmail.com',
    footerContactPrefix: 'సంప్రదించండి',
    footerArchiveHeading: 'విజ్ఞాన విభాగాలు',
    footerEditorialHeading: 'సంపాదకీయ నిర్వహణ',
    footerReferences:
      'పతంజలి యోగ సూత్రాలు, భగవద్గీత, తైత్తిరీయ ఉపనిషత్తు, హఠయోగ ప్రదీపిక, ఘేరండ సంహిత మరియు సమకాలీన IAYT పరిశోధన గ్రంథాల ఆధారంగా సంకలనం చేయబడింది.',
    footerCopyrightSuffix: 'పూర్తి స్థాయి విద్యా విజ్ఞాన సర్వస్వం',
    sectionMeaning: 'అర్థం & సిద్ధాంతం',
    sectionSteps: 'దశలవారీ సాధన విధానం',
    sectionBenefits: 'చికిత్సా ప్రయోజనాలు',
    sectionPrecautions: 'జాగ్రత్తలు & నిషేధాంశాలు',
    referenceLabel: 'గ్రంథ ఆధారం',
    syllabusEyebrow: 'యూనిట్లు → అధ్యాయాలు → అంశాల వ్యవస్థీకృత సిలబస్',
    syllabusIntro:
      'లెవెల్ 1 (YPI) మరియు లెవెల్ 2 (YWI & IAYT) లకు సంబంధించిన పూర్తి యోగ విద్యా భాండాగారం. ప్రతి యూనిట్ మరియు అధ్యాయాన్ని విస్తరించి పూర్తి అంశాల జాబితాను చదవండి.',
    unitOverviewLabel: 'యూనిట్ అవలోకనం',
    chaptersWord: 'అధ్యాయాలు',
    topicsWord: 'అంశాలు',
    allTopicsInLabel: 'ఈ అధ్యాయంలోని అన్ని అంశాలు:',
    stage2PlaceholderNotice:
      'దశ 2 గమనిక: ఈ అంశానికి సంబంధించిన వివరమైన పాఠ్య భాగం, శాస్త్రీయ ప్రమాణాలు మరియు అభ్యాసాలు తదుపరి అప్‌డేట్‌లో చేర్చబడతాయి.',
    futureExpansionEyebrow: 'రాబోయే సిలబస్ విస్తరణ',
    plannedModulesLabel: 'ప్రణాళికాబద్ధ అధ్యయన మాడ్యూళ్లు',
    diseasesEyebrow: 'సమగ్ర యోగ చికిత్సా విధానం (IAYT)',
    diseasesIntro:
      'ఐదు పంచకోశ పొరలను సమన్వయం చేస్తూ పథ్య/అపథ్య ఆహార పట్టికలు మరియు వైద్య భద్రతా సూచనలతో కూడిన వ్యాధుల వారీ యోగ చికిత్సా డైరెక్టరీ.',
    searchDiseasePlaceholder: 'ఆరోగ్య సమస్యను వెతకండి...',
    noDiseasesFound: 'సరిపోయే ఆరోగ్య సమస్య కనుగొనబడలేదు.',
    protocolWord: 'చికిత్సా విధానం',
    ofWord: 'లో',
    overviewHeading: 'అవలోకనం & అవగాహన',
    panchakoshaHeading: '5-పొరల పంచకోశ చికిత్సా విధానం',
    asanaSequenceHeading: 'సూచించబడిన యోగాసనాలు',
    pranayamaMeditationHeading: 'ప్రాణాయామం, క్రియలు & ధ్యానం',
    lifestyleHeading: 'ఆహారం & జీవనశైలి మార్గదర్శకత్వం',
    pathyaHeading: 'పథ్యం (సిఫార్సు చేయబడిన ఆహారం)',
    apathyaHeading: 'అపథ్యం (తగ్గించాలి / నివారించాలి)',
    avoidLabel: 'తప్పనిసరిగా నివారించాల్సినవి',
    clinicalEvidenceHeading: 'వైద్య దృక్పథం & ఆశించే ప్రయోజనాలు',
    bmiTitle: 'BMI & సాధన మార్గదర్శక కాలిక్యులేటర్',
    bmiWeightLabel: 'బరువు (కిలోలు)',
    bmiHeightLabel: 'ఎత్తు (సెం.మీ)',
    bmiNote: 'BMI ఒక సాధారణ సూచిక మాత్రమే. వ్యక్తిగత వైద్య సలహా కోసం అర్హత గల వైద్యులను సంప్రదించండి.',
    typesEyebrow: 'సమగ్ర రిఫరెన్స్ పట్టిక · 20 సంప్రదాయ & ఆధునిక వర్గీకరణలు',
    typesIntro:
      'నాలుగు సంప్రదాయ మార్గాలు, ఎనిమిది సాధన శైలులు, నాలుగు లక్ష్య ఆధారిత విధానాలు మరియు నాలుగు ప్రాచీన వర్గీకరణలపై 15-అంశాల విజ్ఞాన సర్వస్వం.',
    practicesEyebrow: 'ఆచరణాత్మక సాధన మార్గదర్శి',
    practicesIntro:
      '21 హస్త ముద్రలు, ప్రధాన ఆసనాలు, బీజాక్షరాలతో కూడిన 12-దశల సూర్య నమస్కారాలు, 6 హఠయోగ షట్కర్మలు మరియు 16 ప్రాణాయామాల పూర్తి మార్గదర్శి.',
    subTabAsanas: 'నిలబడే, కూర్చునే & పడుకునే ఆసనాలు',
    subTabSurya: '12-దశల సూర్య నమస్కారం',
    subTabShatkarmas: '6 షట్కర్మలు',
    subTabPranayamas: '16 ప్రాణాయామాలు',
    subTabMudras: '21 ముద్రలు',
    searchMudraPlaceholder: 'ముద్ర పేరు, మూలకం లేదా ప్రయోజనం వెతకండి...',
    cardsLabel: 'కార్డులు',
    tableLabel: 'పట్టిక',
    techniqueLabel: 'విధానం',
    purposeLabel: 'ఉద్దేశ్యం',
    benefitsLabel: 'ప్రయోజనాలు',
    targetAreaLabel: 'లక్ష్య ప్రాంతం',
    suitableForLabel: 'అనుకూలమైన వారు',
    cautionLabel: 'జాగ్రత్త',
    pairWithLabel: 'జతగా సాధన',
    safetyPrecautionsLabel: 'భద్రతా జాగ్రత్తలు',
    suryaIntro:
      'శ్వాస సమన్వయం, ద్వాదశ నామ మంత్రాలు, బీజాక్షరాలు మరియు చక్ర అవగాహనతో కూడిన సంప్రదాయ 12-దశల సూర్య నమస్కార క్రమం.',
    mantrasEyebrowPrefix: 'పవిత్ర నాద సంప్రదాయం &',
    mantrasIntro:
      '108 పూసల ఇంటరాక్టివ్ జప కౌంటర్, అధికారిక యూట్యూబ్ హీలింగ్ సౌండ్‌స్కేప్స్ మరియు మీ ఎంచుకున్న భాషకు అనుగుణమైన వీడియో పాఠాలతో 10 పవిత్ర మంత్రాల పూర్తి మార్గదర్శి.',
    subscribeYouTube: 'యూట్యూబ్‌లో సబ్‌స్క్రైబ్ చేయండి',
    watchOnYouTube: 'యూట్యూబ్‌లో చూడండి',
    mantraWord: 'మంత్రం',
    meaningLabel: 'అర్థం',
    purposeBenefitsLabel: 'ఉద్దేశ్యం & ప్రయోజనాలు',
    howToChantLabel: 'జపించే విధానం',
    japaTitle: 'ఇంటరాక్టివ్ 108 పూసల జప కౌంటర్',
    japaSubtitle: 'ప్రశాంతంగా ప్రతి జపాన్ని లెక్కించడానికి నొక్కండి:',
    japaComplete: '108 జప చక్రం పూర్తయింది — కొద్దిసేపు మౌనంగా విశ్రాంతి తీసుకోండి.',
    japaCountBtn: 'లెక్కించు +1',
    japaResetBtn: 'రీసెట్',
    soundscapesHeading: 'హీలింగ్ సౌండ్‌స్కేప్స్',
    soundscapesSubtitle: 'అధికారిక ప్రకృతి మంత్రాలు & హీలింగ్ వీడియోలు:',
    nowPlayingLabel: 'ప్రస్తుతం ప్లే అవుతోంది',
    playSoundscapeLabel: 'ప్లే చేయండి',
    playingLabel: 'ప్లే అవుతోంది',
    videoLessonsHeading: 'మార్గదర్శక వీడియో పాఠాలు',
    videoLessonsSubtitle: 'నేరుగా ప్రసారమవుతున్న విద్యా పాఠాలు:',
    playlistLabel: 'ప్లేలిస్ట్',
    lifeStageEyebrow: 'వయస్సు & లింగ ఆధారిత ప్రత్యేక సాధన నిర్మాణం',
    lifeStageTitle: 'వయస్సు ఆధారిత యోగ',
    lifeStageIntro:
      'పురుషులు (5 దశలు) మరియు మహిళలు (గర్భిణీ & ప్రసవానంతర యోగ, మెనోపాజ్‌తో కలిపి 6 దశలు) కోసం రూపొందించబడిన యోగ విభాగాలు. ప్రధాన అంశాలు, భద్రతా సూచనలు మరియు రాబోయే సాధన క్రమాలను చూడటానికి ఏదైనా దశను ఎంచుకోండి.',
    focusAreasHeading: 'ప్రధాన ఆరోగ్య దృష్టి అంశాలు',
    plannedSectionsHeading: 'రాబోయే సాధన మాడ్యూళ్లు',
    safetyGuidelinesHeading: 'ముఖ్యమైన భద్రతా సూచనలు',
    contentStatusLabel: 'సమాచార తయారీ గమనిక',
    backToOverview: '← అన్ని జీవన దశలు',
    poseGuideEyebrow: 'సచిత్ర భంగిమ & సాధన విజ్ఞాన భాండాగారం',
    poseGuideIntro:
      'ప్రాణాయామం, హస్త ముద్రలు మరియు నిలబడి, కూర్చుని, వెల్లకిలా, బోర్లా పడుకుని చేసే ఆసనాల దృశ్య మార్గదర్శకాలు. సరియైన అమరిక, ఉపయోగాలు, దశలవారీ విధానం, సమయం మరియు జాగ్రత్తల కోసం ఏదైనా సాధనను ఎంచుకోండి.',
    poseGuideDropdownHeading: 'దృశ్య మార్గదర్శి · ప్రాణాయామం, ముద్రలు & ఆసనాలు',
    poseGuideViewAll: 'అన్ని మార్గదర్శకాలు →',
    poseAllLabel: 'అన్ని సాధనలు',
    poseAsanaTypesLabel: 'ఆసనాల రకాలు',
    poseAllPosturesLabel: 'అన్ని ఆసనాలు',
    poseSearchPlaceholder: 'ఆసనం, ముద్ర లేదా ప్రాణాయామం వెతకండి...',
    poseNoResults: 'సరిపోయే భంగిమ లేదా సాధన కనుగొనబడలేదు.',
    poseResetFilters: 'అన్ని సాధనలను చూపించు',
    poseViewDetailLabel: 'పూర్తి మార్గదర్శిని తెరవండి',
    poseGuideBackToList: '← భంగిమలు & సాధన మార్గదర్శికి తిరిగి వెళ్లండి',
    poseAlignmentLabel: 'శరీర అమరిక సూచన',
    poseWhatHeading: 'అర్థం & ఏమిటి',
    poseWhyBenefitsHeading: 'లక్ష్యం & ప్రయోజనాలు',
    poseHowHeading: 'పద్ధతి & దశలవారీ విధానం',
    poseTargetAreaHeading: 'ప్రభావిత శరీర భాగం',
    poseWhenDurationHeading: 'ఎప్పుడు & ఎంతసేపు',
    poseWhoShouldDoHeading: 'ఎవరు చేయాలి (అనుకూలం)',
    posePrecautionsHeading: 'జాగ్రత్తలు (అనుకూలం కాదు)',
    poseMorePracticesHeading: 'మరిన్ని మార్గదర్శకాలు',
    poseExpansionNote:
      'రాబోయే అప్‌డేట్లలో మరిన్ని ప్రాణాయామాలు, హస్త ముద్రలు మరియు నిలబడే, కూర్చునే, వెల్లకిలా, బోర్లా ఆసనాలను సులభంగా చేర్చే విధంగా ఈ మాడ్యులర్ విభాగం రూపొందించబడింది.',
    newsEyebrow: 'విద్యా ప్రకటనలు & తాజా సమాచారం',
    newsTitle: 'తాజా వార్తలు',
    newsIntro:
      'కొత్త సిలబస్ అప్‌డేట్లు, వయస్సు ఆధారిత యోగ విభాగాలు, భాషా జోడింపులు మరియు అధికారిక యోగ సంహిత యూట్యూబ్ ప్లేలిస్ట్‌ల గురించి తాజా సమాచారం తెలుసుకోండి.',
    featuredLabel: 'ప్రధాన అప్‌డేట్',
    readArticleLabel: 'పూర్తిగా చదవండి',
    closeArticleLabel: 'మూసివేయండి',
    publishedOnLabel: 'ప్రచురణ తేదీ',
    futureUpdatesNote:
      'రాబోయే యోగ సంహిత వార్తలు, పరిశోధన సారాంశాలు మరియు కాలానుగుణ సాధన ప్రకటనల కోసం ఈ విభాగం సిద్ధంగా ఉంది.',
    categories: {
      all: 'మొత్తం 16 సమస్యలు',
      metabolic: 'జీవక్రియ & హార్మోన్లు',
      cardiorespiratory: 'హృదయ & శ్వాసకోశం',
      musculoskeletal: 'కండరాలు, ఎముకలు & నాడీ',
      digestiveMental: 'జీర్ణకోశ & మానసిక ఆరోగ్యం',
    },
    practiceSubItems: {
      asanasSub: 'ఆసనాలు & శారీరక అమరిక డైరెక్టరీ',
      suryaSub: 'సూర్య మంత్రాలు & బీజాక్షరాలు',
      shatkarmasSub: 'సంప్రదాయ హఠయోగ శుద్ధి క్రియలు',
      pranayamasSub: 'సమతుల్య, శీతల & ఉష్ణ శ్వాస విధానాలు',
      mudrasSub: 'ఇంటరాక్టివ్ పట్టిక & కార్డులు',
      mantrasLabel: '10 మంత్రాలు',
      mantrasSub: 'పవిత్ర జపాలు & 108 కౌంటర్',
    },
    panchakosha: [
      {
        id: 'annamaya',
        name: 'అన్నమయ కోశం',
        subtitle: 'భౌతిక శరీర పొర',
        sanskrit: 'अन्नमय कोश',
        description:
          'ఆహారం, కదలిక, విశ్రాంతి మరియు ప్రకృతితో పోషించబడే స్థూల శరీరం. సూక్ష్మ వ్యాయామం, ఆసనాలు, సూర్య నమస్కారాలు మరియు సాత్విక పథ్య ఆహారంతో సమతుల్యం చేయబడుతుంది.',
        keyPractices: 'ఆసనాలు · సూర్య నమస్కారం · మితాహారం · మంచి నిద్ర',
      },
      {
        id: 'pranamaya',
        name: 'ప్రాణమయ కోశం',
        subtitle: 'ప్రాణ శ్వాస & శక్తి పొర',
        sanskrit: 'प्राणमय कोश',
        description:
          'శ్వాసక్రియ, రక్తప్రసరణ, ఉష్ణోగ్రత మరియు నాడీ సమతుల్యతను నియంత్రించే సూక్ష్మ శక్తి క్షేత్రం. నాడీ శోధన, భ్రామరీ, ఉజ్జాయి మరియు మృదువైన 1:2 శ్వాస నిష్పత్తుల ద్వారా సమతుల్యం అవుతుంది.',
        keyPractices: 'ప్రాణాయామం · క్రియలు · త్రి బంధాలు · హస్త ముద్రలు',
      },
      {
        id: 'manomaya',
        name: 'మనోమయ కోశం',
        subtitle: 'ఇంద్రియ & భావోద్వేగ మనస్సు పొర',
        sanskrit: 'मनोमय कोश',
        description:
          'అనుభూతులు, భావోద్వేగాలు మరియు ఆలోచనా అలవాట్ల క్షేత్రం. ప్రత్యాహారం, ధారణ, మంత్ర జపం, భ్రామరీ నాదం మరియు 5-దశల యోగ నిద్ర ద్వారా ప్రశాంతమవుతుంది.',
        keyPractices: 'ధ్యానం · యోగ నిద్ర · మంత్ర జపం · చిత్త ప్రసాదనం',
      },
      {
        id: 'vijnanamaya',
        name: 'విజ్ఞానమయ కోశం',
        subtitle: 'వివేచన & విజ్ఞాన బుద్ధి పొర',
        sanskrit: 'विज्ञानमय कोश',
        description:
          'తాత్కాలిక కోరికల నుండి శాశ్వత శ్రేయస్సును వేరు చేసే ఉన్నత వివేకం. స్వాధ్యాయం, కర్మ యోగం, నైతిక ఆత్మపరిశీలన మరియు ఆరోగ్యకరమైన జీవనశైలి ఎంపికలతో వికసిస్తుంది.',
        keyPractices: 'స్వాధ్యాయం · వివేకం · ఆత్మపరిశీలన · నైతిక జీవనం',
      },
      {
        id: 'anandamaya',
        name: 'ఆనందమయ కోశం',
        subtitle: 'ఆనందం & అచంచల సమత్వ పొర',
        sanskrit: 'आनन्दमय कोश',
        description:
          'ఆలోచనల కోలాహలానికి అతీతంగా ఉండే అంతర్గత ప్రశాంతత, కృతజ్ఞత మరియు సహజ ఐక్యతా భావ నిధి. గాఢ నిశ్చలత, నిస్వార్థ ప్రేమ మరియు ప్రకృతి సాన్నిధ్యంలో అనుభవమవుతుంది.',
        keyPractices: 'మౌన సాక్షిభావం · భక్తి · కర్మ యోగం · ప్రకృతి నిశ్శబ్దం',
      },
    ],
  },

  hi: {
    brandTitle: 'योग संहिता',
    brandSubtitle: 'योग • ध्यान • प्राणायाम • मंत्र • प्रकृति',
    brandTaglineShort: 'रिलैक्सिंग नेचर मंत्र',
    searchPlaceholder: 'रोग, आसन, पाठ्यक्रम, मुद्राएँ, मंत्र खोजें...',
    clearSearchLabel: 'खोज साफ़ करें',
    selectLanguageLabel: 'भाषा चुनें',
    noSearchResults: 'इस विश्वकोश में कोई मेल खाती प्रविष्टि नहीं मिली।',
    menuOpenLabel: 'मेनू',
    menuCloseLabel: 'बंद करें',
    mobileExploreLabel: 'योग संहिता का अन्वेषण करें',
    navHome: 'होम',
    navSyllabus: 'योग पाठ्यक्रम',
    navDiseases: 'रोग एवं योग चिकित्सा',
    navTypes: 'योग के प्रकार एवं मार्ग',
    navPractices: 'अभ्यास एवं मुद्राएँ',
    navMantras: 'मंत्र एवं नाद',
    navLifeStage: 'आयु अनुसार योग',
    navPoseGuide: 'आसन एवं अभ्यास मार्गदर्शिका',
    navNews: 'ताज़ा समाचार',
    coursesAndLevels: 'पाठ्यक्रम एवं स्तर',
    unitsLabel: 'इकाइयाँ',
    chaptersAndTopics: 'अध्याय एवं विषय',
    futureCoursesLabel: '+ आगामी पाठ्यक्रम',
    level1DropdownTitle: 'स्तर 1: योग प्रोटोकॉल (YPI)',
    level2DropdownTitle: 'स्तर 2: योग कल्याण एवं चिकित्सा (IAYT)',
    sectionLabel: 'अनुभाग',
    sectionsLabel: 'अनुभाग',
    coreUnitsLabel: 'प्रमुख इकाइयाँ',
    diseasesMegaHeading: 'वर्गीकृत स्वास्थ्य समस्याएँ एवं IAYT योग समाधान',
    activeProtocolsSuffix: 'सक्रिय प्रोटोकॉल · विस्तार योग्य निर्देशिका',
    browseAllConditions: 'सभी समस्याएँ देखें →',
    selectEntryLabel: 'प्रविष्टि चुनें',
    maleLabel: 'पुरुष',
    femaleLabel: 'महिला',
    lifeStageDropdownHeading: 'आयु एवं जीवन-चरण आधारित योग मार्गदर्शिका',
    viewAllLifeStages: 'सभी जीवन चरण देखें →',
    heroEyebrow: 'शास्त्रीय योग ज्ञान एवं IAYT चिकित्सा विश्वकोश',
    heroHeadline: 'समग्र स्वास्थ्य और आंतरिक शांति के लिए प्राचीन योग ज्ञान',
    heroDeck:
      'पतंजलि योग सूत्र, हठयोग ग्रंथ, YPI एवं YWI पाठ्यक्रम, 16 समग्र योग चिकित्सा (IAYT) प्रोटोकॉल, 21 हस्त मुद्राएँ, जीवन-चरण स्वास्थ्य मार्गदर्शिकाएँ और पवित्र ध्वनि परंपराओं को जोड़ने वाला शुद्ध शैक्षिक संग्रह।',
    heroPrimaryCta: '16 चिकित्सा प्रोटोकॉल देखें',
    heroSecondaryCta: 'योग पाठ्यक्रम खोलें',
    homeArchiveEyebrow: 'सुव्यवस्थित शैक्षिक संग्रह',
    homeCorePillarsTitle: 'योग संहिता के मुख्य स्तंभ',
    homeComparePathsCta: '20 योग मार्ग व शैलियों की तुलना करें',
    homePanchakoshaEyebrow: 'तैत्तिरीय उपनिषद · IAYT चिकित्सा का आधार',
    homePanchakoshaTitle: 'पंचकोश पंच-आवरण मॉडल',
    homePanchakoshaDesc:
      'योग संहिता का प्रत्येक चिकित्सा प्रोटोकॉल केवल शारीरिक लक्षणों के बजाय मानव स्वास्थ्य की पाँचों परतों को एक साथ संतुलित करता है।',
    homePrimaryModalities: 'प्रमुख योग विधियाँ',
    homeDirectTherapyEyebrow: 'प्रत्यक्ष चिकित्सा सूचकांक',
    homeDirectTherapyTitle: '16 स्वास्थ्य समस्याएँ एवं योग चिकित्सा',
    homeOpenTherapyReader: 'पूर्ण चिकित्सा मार्गदर्शिका खोलें →',
    metric1Value: '2 पाठ्यक्रम',
    metric1Label: 'संरचित पाठ्यक्रम (YPI & YWI)',
    metric2Value: '16 प्रोटोकॉल',
    metric2Label: 'IAYT रोग प्रबंधन मार्गदर्शिकाएँ',
    metric3Value: '20 परंपराएँ',
    metric3Label: 'मार्ग, शैलियाँ, लक्ष्य एवं ग्रंथ',
    metric4Value: '21 + 10',
    metric4Label: 'हस्त मुद्राएँ एवं पवित्र मंत्र',
    pillar1Kicker: 'स्तर 1 (YPI) · स्तर 2 (YWI / IAYT)',
    pillar1Title: 'शास्त्रीय पाठ्यक्रम संग्रह',
    pillar1Desc:
      'पतंजलि योग सूत्र, हठयोग ग्रंथ, षट्कर्म, बंध और 12-चरणीय आदर्श पाठ योजना से युक्त पूर्ण अनुभाग → इकाई → अध्याय → विषय पाठ्यक्रम का अन्वेषण करें।',
    pillar1Cta: 'पाठ्यक्रम देखें',
    pillar2Kicker: 'चयापचय · हृदय · रीढ़ · मन',
    pillar2Title: '16 IAYT स्वास्थ्य प्रोटोकॉल',
    pillar2Desc:
      'सुरक्षित चरणबद्ध आसन, प्राणायाम, 5-स्तरीय पंचकोश प्रबंधन, पथ्य/अपथ्य आहार तालिका और नैदानिक लाभ सहित रोग-अनुसार योग चिकित्सा मार्गदर्शिकाएँ।',
    pillar2Cta: 'सभी 16 समस्याएँ देखें',
    pillar3Kicker: '21 हस्त मुद्राएँ · 10 पवित्र मंत्र',
    pillar3Title: 'मुद्राएँ, मंत्र एवं ध्वनि',
    pillar3Desc:
      'इंटरैक्टिव मुद्रा विश्वकोश, 108-मनका जप काउंटर और अंग्रेज़ी, तेलुगु व हिंदी में आधिकारिक योग संहिता यूट्यूब हीलिंग साउंडस्केप्स और मार्गदर्शित पाठ।',
    pillar3Cta: 'मुद्राएँ एवं मंत्र खोलें',
    footerScopeNote:
      'पूर्णतः सूचनात्मक एवं शैक्षिक संग्रह — इस पोर्टल पर कोई व्यावसायिक प्रवेश, प्रशिक्षण बिक्री या शुल्क भुगतान नहीं किया जाता। योग चिकित्सा के साथ सदैव योग्य चिकित्सक से परामर्श लें।',
    footerContact: 'pathimoram@gmail.com',
    footerContactPrefix: 'संपर्क',
    footerArchiveHeading: 'संग्रह अनुभाग',
    footerEditorialHeading: 'संपादकीय संकलन',
    footerReferences:
      'पतंजलि योग सूत्र, भगवद्गीता, तैत्तिरीय उपनिषद, हठयोग प्रदीपिका, घेरण्ड संहिता एवं समकालीन IAYT साहित्य के आधार पर संकलित।',
    footerCopyrightSuffix: 'शुद्ध शैक्षिक विश्वकोश',
    sectionMeaning: 'अर्थ एवं सिद्धांत',
    sectionSteps: 'चरणबद्ध अभ्यास विधि',
    sectionBenefits: 'चिकित्सीय लाभ',
    sectionPrecautions: 'सावधानियाँ एवं निषेध',
    referenceLabel: 'संदर्भ ग्रंथ',
    syllabusEyebrow: 'इकाइयाँ → अध्याय → विषय संरचित पाठ्यक्रम',
    syllabusIntro:
      'स्तर 1 (YPI) एवं स्तर 2 (YWI & IAYT) को समाहित करने वाला शास्त्रीय योग शिक्षा संग्रह। किसी भी इकाई और अध्याय को खोलकर संपूर्ण विषय सूची देखें।',
    unitOverviewLabel: 'इकाई अवलोकन',
    chaptersWord: 'अध्याय',
    topicsWord: 'विषय',
    allTopicsInLabel: 'इस अध्याय के सभी विषय:',
    stage2PlaceholderNotice:
      'चरण 2 सूचना: इस विषय का विस्तृत पाठ, शास्त्रीय उद्धरण और अभ्यास सामग्री आगामी प्रकाशन में जोड़ी जाएगी।',
    futureExpansionEyebrow: 'आगामी पाठ्यक्रम विस्तार',
    plannedModulesLabel: 'नियोजित अध्ययन मॉड्यूल',
    diseasesEyebrow: 'समग्र योग चिकित्सा पद्धति (IAYT)',
    diseasesIntro:
      'पथ्य/अपथ्य आहार तालिकाओं और सुरक्षा सावधानियों के साथ पाँचों पंचकोश स्तरों को संबोधित करने वाली रोग-अनुसार योग चिकित्सा निर्देशिका।',
    searchDiseasePlaceholder: 'स्वास्थ्य समस्या खोजें...',
    noDiseasesFound: 'कोई मेल खाती स्वास्थ्य समस्या नहीं मिली।',
    protocolWord: 'प्रोटोकॉल',
    ofWord: 'में से',
    overviewHeading: 'अवलोकन एवं समझ',
    panchakoshaHeading: '5-स्तरीय पंचकोश चिकित्सा दृष्टिकोण',
    asanaSequenceHeading: 'अनुशंसित योगासन',
    pranayamaMeditationHeading: 'प्राणायाम, क्रियाएँ एवं ध्यान',
    lifestyleHeading: 'आहार एवं जीवनशैली मार्गदर्शन',
    pathyaHeading: 'पथ्य (अनुशंसित आहार)',
    apathyaHeading: 'अपथ्य (बचें / सीमित करें)',
    avoidLabel: 'पूर्णतः निषिद्ध / सावधानियाँ',
    clinicalEvidenceHeading: 'नैदानिक दृष्टिकोण एवं अपेक्षित लाभ',
    bmiTitle: 'इंटरैक्टिव BMI एवं साधना मार्गदर्शन कैलकुलेटर',
    bmiWeightLabel: 'वज़न (किग्रा)',
    bmiHeightLabel: 'ऊँचाई (सेमी)',
    bmiNote: 'BMI केवल एक सामान्य संकेतक है। व्यक्तिगत परामर्श हेतु सदैव योग्य चिकित्सक से मिलें।',
    typesEyebrow: 'संदर्भ तालिका · 20 शास्त्रीय एवं आधुनिक वर्गीकरण',
    typesIntro:
      'चार शास्त्रीय मार्गों, आठ अभ्यास-आधारित शैलियों, चार लक्ष्य-आधारित पद्धतियों और चार पारंपरिक वर्गीकरणों का सुव्यवस्थित विश्वकोश।',
    practicesEyebrow: 'व्यावहारिक साधना संदर्भ',
    practicesIntro:
      '21 हस्त मुद्राओं, प्रमुख शास्त्रीय आसनों, बीजाक्षरों सहित 12-चरणीय सूर्य नमस्कार, 6 हठ षट्कर्मों और 16 प्राणायामों की संपूर्ण मार्गदर्शिका।',
    subTabAsanas: 'खड़े होकर, बैठकर और लेटकर किए जाने वाले आसन',
    subTabSurya: '12-चरणीय सूर्य नमस्कार',
    subTabShatkarmas: '6 षट्कर्म',
    subTabPranayamas: '16 प्राणायाम',
    subTabMudras: '21 मुद्राएं',
    searchMudraPlaceholder: 'मुद्रा नाम, तत्व या लाभ खोजें...',
    cardsLabel: 'कार्ड',
    tableLabel: 'तालिका',
    techniqueLabel: 'विधि',
    purposeLabel: 'उद्देश्य',
    benefitsLabel: 'लाभ',
    targetAreaLabel: 'प्रभाव क्षेत्र',
    suitableForLabel: 'उपयुक्त',
    cautionLabel: 'सावधानी',
    pairWithLabel: 'साथ में अभ्यास',
    safetyPrecautionsLabel: 'सुरक्षा सावधानियाँ',
    suryaIntro:
      'श्वास समन्वय, द्वादश नाम मंत्रों, बीजाक्षरों और चक्र जागरूकता से युक्त पारंपरिक 12-चरणीय सूर्य नमस्कार क्रम।',
    mantrasEyebrowPrefix: 'पवित्र ध्वनि परंपरा एवं',
    mantrasIntro:
      '108-मनका इंटरैक्टिव जप काउंटर, आधिकारिक यूट्यूब हीलिंग साउंडस्केप्स और आपकी चुनी गई भाषा के अनुरूप मार्गदर्शित वीडियो पाठों सहित 10 पवित्र मंत्रों की संपूर्ण मार्गदर्शिका।',
    subscribeYouTube: 'यूट्यूब पर सब्सक्राइब करें',
    watchOnYouTube: 'यूट्यूब पर देखें',
    mantraWord: 'मंत्र',
    meaningLabel: 'अर्थ',
    purposeBenefitsLabel: 'उद्देश्य एवं लाभ',
    howToChantLabel: 'जप विधि',
    japaTitle: 'इंटरैक्टिव 108-मनका जप काउंटर',
    japaSubtitle: 'प्रत्येक शांत आवृत्ति गिनने के लिए टैप करें:',
    japaComplete: '108 जप चक्र पूर्ण — कुछ क्षण शांत मौन में विश्राम करें।',
    japaCountBtn: 'गिनती +1',
    japaResetBtn: 'रीसेट',
    soundscapesHeading: 'हीलिंग साउंडस्केप्स',
    soundscapesSubtitle: 'आधिकारिक शांत प्रकृति मंत्र एवं हीलिंग वीडियो:',
    nowPlayingLabel: 'अभी चल रहा है',
    playSoundscapeLabel: 'साउंडस्केप चलाएँ',
    playingLabel: 'चल रहा है',
    videoLessonsHeading: 'मार्गदर्शित वीडियो पाठ',
    videoLessonsSubtitle: 'सीधे प्रसारित शैक्षिक पाठ:',
    playlistLabel: 'प्लेलिस्ट',
    lifeStageEyebrow: 'आयु एवं लिंग आधारित विशेष साधना संरचना',
    lifeStageTitle: 'आयु अनुसार योग',
    lifeStageIntro:
      'पुरुष (5 चरण) और महिला (गर्भावस्था एवं प्रसवोत्तर योग तथा रजोनिवृत्ति सहित 6 चरण) श्रेणियों में व्यवस्थित योग मार्गदर्शिकाएँ। ध्यान केंद्र, सुरक्षा सुझाव और आगामी अभ्यास क्रम देखने हेतु किसी भी चरण का चयन करें।',
    focusAreasHeading: 'प्रमुख स्वास्थ्य ध्यान क्षेत्र',
    plannedSectionsHeading: 'आगामी योगाभ्यास मॉड्यूल',
    safetyGuidelinesHeading: 'आवश्यक सुरक्षा निर्देश',
    contentStatusLabel: 'सामग्री प्रकाशन सूचना',
    backToOverview: '← सभी जीवन चरण',
    poseGuideEyebrow: 'सचित्र मुद्रा एवं अभ्यास संदर्भ संग्रह',
    poseGuideIntro:
      'प्राणायाम, हस्त मुद्राओं और खड़े, बैठे, पीठ के बल तथा पेट के बल किए जाने वाले आसनों की दृश्य मार्गदर्शिका। सटीक शारीरिक संरेखण, लाभ, चरणबद्ध विधि, समय और सावधानियों हेतु किसी भी अभ्यास को चुनें।',
    poseGuideDropdownHeading: 'दृश्य संदर्भ · प्राणायाम, मुद्राएँ एवं आसन',
    poseGuideViewAll: 'सभी मार्गदर्शिकाएँ देखें →',
    poseAllLabel: 'सभी अभ्यास',
    poseAsanaTypesLabel: 'आसन के प्रकार',
    poseAllPosturesLabel: 'सभी आसन',
    poseSearchPlaceholder: 'आसन, मुद्रा या प्राणायाम खोजें...',
    poseNoResults: 'कोई मेल खाने वाला अभ्यास नहीं मिला।',
    poseResetFilters: 'सभी अभ्यास दिखाएँ',
    poseViewDetailLabel: 'दृश्य मार्गदर्शिका खोलें',
    poseGuideBackToList: '← आसन एवं अभ्यास मार्गदर्शिका पर लौटें',
    poseAlignmentLabel: 'संरेखण संकेत',
    poseWhatHeading: 'अर्थ एवं परिचय',
    poseWhyBenefitsHeading: 'लक्ष्य एवं लाभ',
    poseHowHeading: 'तकनीक एवं चरणबद्ध विधि',
    poseTargetAreaHeading: 'लक्षित शारीरिक क्षेत्र',
    poseWhenDurationHeading: 'समय एवं अवधि',
    poseWhoShouldDoHeading: 'किन्हें करना चाहिए (उपयुक्त)',
    posePrecautionsHeading: 'सावधानियाँ (अनुपयुक्त)',
    poseMorePracticesHeading: 'अन्य मार्गदर्शिकाएँ देखें',
    poseExpansionNote:
      'यह मॉड्यूलर दृश्य संग्रह आगामी चरणों में प्राणायाम, हस्त मुद्राओं तथा खड़े, बैठे, पीठ के बल व पेट के बल किए जाने वाले आसनों की विस्तृत सूचियों के लिए तैयार है।',
    newsEyebrow: 'शैक्षिक घोषणाएँ एवं ताज़ा अपडेट',
    newsTitle: 'ताज़ा समाचार',
    newsIntro:
      'नए पाठ्यक्रम अपडेट, जीवन-चरण स्वास्थ्य अनुभागों, भाषा विस्तार और आधिकारिक योग संहिता यूट्यूब प्लेलिस्ट के नवीनतम समाचार पढ़ें।',
    featuredLabel: 'प्रमुख अपडेट',
    readArticleLabel: 'पूरा लेख पढ़ें',
    closeArticleLabel: 'लेख समेटें',
    publishedOnLabel: 'प्रकाशन तिथि',
    futureUpdatesNote:
      'यह समाचार पटल योग संहिता के आगामी लेखों, शोध सारांशों और मौसमी साधना घोषणाओं के लिए तैयार है।',
    categories: {
      all: 'सभी 16 समस्याएँ',
      metabolic: 'चयापचय एवं हार्मोनल',
      cardiorespiratory: 'हृदय एवं श्वसन तंत्र',
      musculoskeletal: 'मांसपेशी, अस्थि एवं स्नायु',
      digestiveMental: 'पाचन एवं मानसिक स्वास्थ्य',
    },
    practiceSubItems: {
      asanasSub: 'आसन एवं संरेखण निर्देशिका',
      suryaSub: 'सूर्य मंत्र एवं बीजाक्षर',
      shatkarmasSub: 'शास्त्रीय हठयोग शुद्धि क्रियाएँ',
      pranayamasSub: 'संतुलन, शीतल एवं उष्ण श्वास',
      mudrasSub: 'इंटरैक्टिव तालिका एवं कार्ड',
      mantrasLabel: '10 मंत्र',
      mantrasSub: 'पवित्र जप एवं 108 काउंटर',
    },
    panchakosha: [
      {
        id: 'annamaya',
        name: 'अन्नमय कोश',
        subtitle: 'भौतिक शरीर आवरण',
        sanskrit: 'अन्नमय कोश',
        description:
          'आहार, गति, विश्राम और प्रकृति से पोषित स्थूल शरीर। सूक्ष्म व्यायाम, शास्त्रीय आसनों, सूर्य नमस्कार और सात्विक पथ्य आहार द्वारा संतुलित होता है।',
        keyPractices: 'आसन · सूर्य नमस्कार · मिताहार · गहरी नींद',
      },
      {
        id: 'pranamaya',
        name: 'प्राणमय कोश',
        subtitle: 'प्राण श्वास एवं ऊर्जा आवरण',
        sanskrit: 'प्राणमय कोश',
        description:
          'श्वसन, रक्त संचार, तापमान और स्वायत्त तंत्रिका संतुलन को नियंत्रित करने वाला सूक्ष्म ऊर्जा क्षेत्र। नाड़ी शोधन, भ्रामरी, उज्जायी और सहज 1:2 श्वास अनुपात से संतुलित होता है।',
        keyPractices: 'प्राणायाम · क्रियाएँ · त्रिबंध · हस्त मुद्राएँ',
      },
      {
        id: 'manomaya',
        name: 'मनोमय कोश',
        subtitle: 'इंद्रिय एवं भावनात्मक मन आवरण',
        sanskrit: 'मनोमय कोश',
        description:
          'अनुभूति, भावना, आदतों और मानसिक हलचल का क्षेत्र। प्रत्याहार, धारणा, मंत्र जप, भ्रामरी नाद और 5-चरणीय योग निद्रा से शांत होता है।',
        keyPractices: 'ध्यान · योग निद्रा · मंत्र जप · चित्त प्रसादनम',
      },
      {
        id: 'vijnanamaya',
        name: 'विज्ञानमय कोश',
        subtitle: 'विवेक एवं ज्ञान बुद्धि आवरण',
        sanskrit: 'विज्ञानमय कोश',
        description:
          'क्षणिक इच्छा और स्थायी कल्याण में अंतर करने वाली उच्च प्रज्ञा। स्वाध्याय, कर्मयोग, नैतिक चिंतन और स्वस्थ जीवनशैली के चयन से विकसित होती है।',
        keyPractices: 'स्वाध्याय · विवेक · आत्म-निरीक्षण · नैतिक जीवन',
      },
      {
        id: 'anandamaya',
        name: 'आनंदमय कोश',
        subtitle: 'आनंद एवं समत्व आवरण',
        sanskrit: 'आनन्दमय कोश',
        description:
          'मानसिक कोलाहल से परे स्थित आंतरिक शांति, कृतज्ञता और सहज एकात्मता का स्रोत। गहरे मौन, निःस्वार्थ प्रेम और प्रकृति सामीप्य में अनुभव होता है।',
        keyPractices: 'साक्षी भाव · भक्ति · कर्मयोग · प्रकृति मौन',
      },
    ],
  },
};
