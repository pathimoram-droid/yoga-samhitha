export type LanguageCode = 'en' | 'te';

export interface LanguageOption {
  code: string;
  label: string;
  nativeLabel: string;
  available: boolean;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', available: true },
  { code: 'te', label: 'Telugu', nativeLabel: 'తెలుగు (Telugu)', available: true },
  { code: 'more', label: 'More Languages Coming Soon', nativeLabel: '+ More Languages Coming Soon', available: false },
];

export interface UIStrings {
  brandTitle: string;
  brandSubtitle: string;
  searchPlaceholder: string;
  noSearchResults: string;
  navHome: string;
  navSyllabus: string;
  navDiseases: string;
  navTypes: string;
  navPractices: string;
  navMantras: string;
  quickJumpLabel: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroDeck: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  footerScopeNote: string;
  footerCredit: string;
  footerContact: string;
  sectionMeaning: string;
  sectionSteps: string;
  sectionBenefits: string;
  sectionPrecautions: string;
  quickJumps: {
    l1: string;
    l2: string;
    bp: string;
    diabetes: string;
    backPain: string;
    obesity: string;
    asthma: string;
    thyroidPcos: string;
    stress: string;
    mudras: string;
    mantras: string;
  };
  categories: {
    all: string;
    metabolic: string;
    cardiorespiratory: string;
    musculoskeletal: string;
    digestiveMental: string;
  };
}

export const UI_STRINGS: Record<LanguageCode, UIStrings> = {
  en: {
    brandTitle: 'YOGA SAMHITHA',
    brandSubtitle: 'Yoga • Meditation • Pranayama • Mantra • Nature',
    searchPlaceholder: 'Search diseases, asanas, syllabus, mudras, mantras...',
    noSearchResults: 'No matching entries found in the encyclopedia.',
    navHome: 'Home',
    navSyllabus: 'Yoga Syllabus',
    navDiseases: 'Diseases & Solution',
    navTypes: 'Types & Paths of Yoga',
    navPractices: 'Asanas, Shatkarmas & Mudras',
    navMantras: 'Mantras & Soundscapes',
    quickJumpLabel: 'Quick Jump',
    heroEyebrow: 'Classical Yoga Knowledge & IAYT Therapy Encyclopedia',
    heroHeadline: 'Ancient Yogic Wisdom for Holistic Health & Inner Stillness',
    heroDeck:
      'A purely educational archive uniting Patanjali Yoga Sutras, Hatha classical texts, YPI & YWI syllabi, 16 Integrated Approach of Yoga Therapy (IAYT) protocols, 21 Hasta Mudras, and sacred sound traditions.',
    heroPrimaryCta: 'Explore 16 Therapy Protocols',
    heroSecondaryCta: 'Open Yoga Syllabus',
    footerScopeNote:
      'Strictly Informational & Educational Archive — No commercial admissions, teacher training sales, or fee payments are conducted on this portal. Always consult a qualified physician alongside yoga therapy practices.',
    footerCredit: 'Compiled & Curated by Moram Umapathi Reddy',
    footerContact: 'pathimoram@gmail.com',
    sectionMeaning: 'Meaning & Theory',
    sectionSteps: 'Step-by-Step Practice',
    sectionBenefits: 'Therapeutic Benefits',
    sectionPrecautions: 'Precautions & Contraindications',
    quickJumps: {
      l1: 'Level 1 Syllabus',
      l2: 'Level 2 Syllabus',
      bp: 'High BP',
      diabetes: 'Diabetes',
      backPain: 'Back Pain',
      obesity: 'Obesity',
      asthma: 'Asthma',
      thyroidPcos: 'Thyroid & PCOS',
      stress: 'Stress & Anxiety',
      mudras: '21 Mudras',
      mantras: '10 Mantras',
    },
    categories: {
      all: 'All 16 Conditions',
      metabolic: 'Metabolic & Hormonal',
      cardiorespiratory: 'Cardiovascular & Respiratory',
      musculoskeletal: 'Musculoskeletal & Neurological',
      digestiveMental: 'Digestive & Mental Wellness',
    },
  },
  te: {
    brandTitle: 'యోగ సంహిత',
    brandSubtitle: 'యోగ • ధ్యానం • ప్రాణాయామం • మంత్రం • ప్రకృతి',
    searchPlaceholder: 'వ్యాధులు, ఆసనాలు, సిలబస్, ముద్రలు, మంత్రాలు వెతకండి...',
    noSearchResults: 'ఈ విజ్ఞాన సర్వస్వంలో సరిపోయే అంశాలు కనుగొనబడలేదు.',
    navHome: 'హోమ్',
    navSyllabus: 'యోగ సిలబస్',
    navDiseases: 'వ్యాధులు & పరిష్కారం',
    navTypes: 'యోగ రకాలు & మార్గాలు',
    navPractices: 'ఆసనాలు, షట్కర్మలు & ముద్రలు',
    navMantras: 'మంత్రాలు & నాద తరంగాలు',
    quickJumpLabel: 'త్వరిత ఎంపిక',
    heroEyebrow: 'సంప్రదాయ యోగ విజ్ఞానం & IAYT చికిత్సా సర్వస్వం',
    heroHeadline: 'సంపూర్ణ ఆరోగ్యం మరియు అంతరంగ ప్రశాంతత కోసం ప్రాచీన యోగ విజ్ఞానం',
    heroDeck:
      'పతంజలి యోగ సూత్రాలు, హఠయోగ గ్రంథాలు, YPI & YWI సిలబస్, 16 IAYT యోగ చికిత్సా విధానాలు, 21 హస్త ముద్రలు మరియు పవిత్ర మంత్రాలను అందించే పూర్తి స్థాయి విద్యా విజ్ఞాన వేదిక.',
    heroPrimaryCta: '16 చికిత్సా విధానాలు చూడండి',
    heroSecondaryCta: 'యోగ సిలబస్ తెరవండి',
    footerScopeNote:
      'కేవలం విద్యా మరియు అవగాహన ప్రయోజనాల కోసం మాత్రమే — ఈ పోర్టల్‌లో ఎటువంటి వాణిజ్య ప్రవేశాలు లేదా రుసుము చెల్లింపులు లేవు. యోగ చికిత్సతో పాటు అర్హత గల వైద్యుల సలహా తప్పనిసరిగా తీసుకోండి.',
    footerCredit: 'సంకలనం & నిర్వహణ: మోరం ఉమాపతి రెడ్డి',
    footerContact: 'pathimoram@gmail.com',
    sectionMeaning: 'అర్థం & సిద్ధాంతం',
    sectionSteps: 'దశలవారీ సాధన విధానం',
    sectionBenefits: 'చికిత్సా ప్రయోజనాలు',
    sectionPrecautions: 'జాగ్రత్తలు & నిషేధాంశాలు',
    quickJumps: {
      l1: 'లెవెల్ 1 సిలబస్',
      l2: 'లెవెల్ 2 సిలబస్',
      bp: 'అధిక బీపీ',
      diabetes: 'మధుమేహం',
      backPain: 'నడుము నొప్పి',
      obesity: 'ఊబకాయం',
      asthma: 'ఆస్తమా',
      thyroidPcos: 'థైరాయిడ్ & PCOS',
      stress: 'ఒత్తిడి & ఆందోళన',
      mudras: '21 ముద్రలు',
      mantras: '10 మంత్రాలు',
    },
    categories: {
      all: 'మొత్తం 16 సమస్యలు',
      metabolic: 'జీవక్రియ & హార్మోన్లు',
      cardiorespiratory: 'హృదయ & శ్వాసకోశం',
      musculoskeletal: 'కండరాలు, ఎముకలు & నాడీ',
      digestiveMental: 'జీర్ణకోశ & మానసిక ఆరోగ్యం',
    },
  },
};
