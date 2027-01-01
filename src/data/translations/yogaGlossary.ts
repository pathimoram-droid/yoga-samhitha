/**
 * Protected Yoga & Sanskrit Terminology Glossary for Yoga Samhitha.
 *
 * Architecture rule:
 * - All source content stays clean ENGLISH-ONLY.
 * - When the user switches the global language dropdown to Telugu (`te`) or Hindi (`hi`),
 *   1. Exact UI phrases (nav links, tabs, counts, structural headings) are mapped directly
 *      to verified Telugu/Hindi strings and protected with `translate="no"`.
 *   2. Longer English prose (including all future Units/Chapters/Topics/Articles) is
 *      translated dynamically on the fly by Google Website Translate and then passed
 *      through our post-translation repair & Sanskrit terminology dictionary so yogic
 *      terms are NEVER mistranslated literally (e.g., Mudras != years, Shatkarmas != joints,
 *      inhalation != smelling odor, Yoga Syllabus != before bathing).
 */

export type SupportedGlossaryLang = 'te' | 'hi';

export interface BilingualEntry {
  te: string;
  hi: string;
}

/**
 * Exact phrase overrides for navigation, tabs, mega-menus, sub-tabs, and practice labels.
 * Matched case-insensitively after trimming surrounding whitespace.
 */
export const EXACT_UI_GLOSSARY: Record<string, BilingualEntry> = {
  // Primary Navigation
  'Home': { te: 'హోమ్', hi: 'होम' },
  'Yoga Syllabus': { te: 'యోగ సిలబస్', hi: 'योग पाठ्यक्रम' },
  'Diseases & Yoga Therapy': { te: 'వ్యాధులు & యోగ చికిత్స', hi: 'रोग एवं योग चिकित्सा' },
  'Types & Paths': { te: 'యోగ రకాలు & మార్గాలు', hi: 'योग के प्रकार एवं मार्ग' },
  'Practices & Mudras': { te: 'సాధనలు & ముద్రలు', hi: 'अभ्यास एवं मुद्राएं' },
  'Mantras & Soundscapes': { te: 'మంత్రాలు & నాదం', hi: 'मंत्र एवं नाद' },
  'Yoga by Life Stage': { te: 'వయస్సు ఆధారిత యోగ', hi: 'आयु अनुसार योग' },
  'Pose & Practice Guide': { te: 'భంగిమలు & సాధన మార్గదర్శి', hi: 'आसन एवं अभ्यास मार्गदर्शिका' },
  'Latest News': { te: 'తాజా వార్తలు', hi: 'ताज़ा समाचार' },

  // Practices Sub-Tabs & Core Categories
  'Standing, Sitting & Lying Asanas': {
    te: 'నిలబడే, కూర్చునే & పడుకునే ఆసనాలు',
    hi: 'खड़े होकर, बैठकर और लेटकर किए जाने वाले आसन',
  },
  '12-Step Surya Namaskara': {
    te: '12-దశల సూర్య నమస్కారం',
    hi: '12-चरणीय सूर्य नमस्कार',
  },
  'Surya Namaskara': { te: 'సూర్య నమస్కారం', hi: 'सूर्य नमस्कार' },
  'Surya Namaskar': { te: 'సూర్య నమస్కారం', hi: 'सूर्य नमस्कार' },
  '6 Shatkarmas': { te: '6 షట్కర్మలు', hi: '6 षट्कर्म' },
  'Shatkarmas': { te: 'షట్కర్మలు', hi: 'षट्कर्म' },
  'Shatkarma': { te: 'షట్కర్మ', hi: 'षट्कर्म' },
  '16 Pranayamas': { te: '16 ప్రాణాయామాలు', hi: '16 प्राणायाम' },
  'Pranayamas': { te: 'ప్రాణాయామాలు', hi: 'प्राणायाम' },
  'Pranayama': { te: 'ప్రాణాయామం', hi: 'प्राणायाम' },
  '21 Mudras': { te: '21 ముద్రలు', hi: '21 मुद्राएं' },
  '21 Hasta Mudras': { te: '21 హస్త ముద్రలు', hi: '21 हस्त मुद्राएं' },
  'Hasta Mudras': { te: 'హస్త ముద్రలు', hi: 'हस्त मुद्राएं' },
  'Mudras': { te: 'ముద్రలు', hi: 'मुद्राएं' },
  'Mudra': { te: 'ముద్ర', hi: 'मुद्रा' },

  // Practice Card Labels
  'Technique': { te: 'విధానం', hi: 'विधि' },
  'Purpose': { te: 'ఉద్దేశ్యం', hi: 'उद्देश्य' },
  'Benefits': { te: 'ప్రయోజనాలు', hi: 'लाभ' },
  'Benefit': { te: 'ప్రయోజనం', hi: 'लाभ' },
  'Caution': { te: 'జాగ్రత్త', hi: 'सावधानी' },
  'Cautions': { te: 'జాగ్రత్తలు', hi: 'सावधानियां' },
  'Precautions': { te: 'జాగ్రత్తలు', hi: 'सावधानियां' },
  'Safety Precautions': { te: 'భద్రతా జాగ్రత్తలు', hi: 'सुरक्षा सावधानियां' },
  'Target Area': { te: 'లక్ష్య ప్రాంతం', hi: 'प्रभाव क्षेत्र' },
  'Suitable For': { te: 'అనుకూలమైన వారు', hi: 'उपयुक्त' },
  'Pair With': { te: 'జతగా సాధన', hi: 'साथ में अभ्यास' },
  'Cards': { te: 'కార్డులు', hi: 'कार्ड' },
  'Table': { te: 'పట్టిక', hi: 'तालिका' },

  // Syllabus Structural Labels
  'Units': { te: 'యూనిట్లు', hi: 'इकाइयाँ' },
  'Unit': { te: 'యూనిట్', hi: 'इकाई' },
  'Chapters': { te: 'అధ్యాయాలు', hi: 'अध्याय' },
  'Chapter': { te: 'అధ్యాయం', hi: 'अध्याय' },
  'Topics': { te: 'అంశాలు', hi: 'विषय' },
  'Topic': { te: 'అంశం', hi: 'विषय' },
  'Unit Overview': { te: 'యూనిట్ అవలోకనం', hi: 'इकाई अवलोकन' },
  'Core Meaning & Historical Background': {
    te: 'మూల అర్థం & చారిత్రక నేపథ్యం',
    hi: 'मूल अर्थ एवं ऐतिहासिक पृष्ठभूमि',
  },
  'Key Philosophical Principles': {
    te: 'ప్రధాన తాత్విక సిద్ధాంతాలు',
    hi: 'प्रमुख दार्शनिक सिद्धांत',
  },
  'Traditional Practice & Discipline': {
    te: 'సంప్రదాయ సాధన & క్రమశిక్షణ',
    hi: 'पारंपरिक साधना एवं अनुशासन',
  },
  'Spiritual Objective & Lineage Notes': {
    te: 'ఆధ్యాత్మిక లక్ష్యం & పరంపర గమనికలు',
    hi: 'आध्यात्मिक उद्देश्य एवं परंपरा टिप्पणी',
  },
  'Primary Scriptural & Historical Reference': {
    te: 'ప్రధాన శాస్త్రీయ & చారిత్రక ఆధారం',
    hi: 'प्रमुख शास्त्रीय एवं ऐतिहासिक संदर्भ',
  },

  // Common Yoga Practice Names
  'Anulom Vilom': { te: 'అనులోమ విలోమ', hi: 'अनुलोम विलोम' },
  'Nadi Shodhana': { te: 'నాడీ శోధన', hi: 'नाड़ी शोधन' },
  'Bhramari': { te: 'భ్రామరీ', hi: 'भ्रामरी' },
  'Ujjayi': { te: 'ఉజ్జాయి', hi: 'उज्जायी' },
  'Ujjayi Pranayama': { te: 'ఉజ్జాయి ప్రాణాయామం', hi: 'उज्जायी प्राणायाम' },
  'Kapalabhati': { te: 'కపాలభాతి', hi: 'कपालभाति' },
  'Bhastrika': { te: 'భస్త్రిక', hi: 'भस्त्रिका' },
  'Sheetali': { te: 'శీతలీ', hi: 'शीतली' },
  'Sitkari': { te: 'సీత్కారీ', hi: 'सीत्कारी' },
  'Surya Bhedana': { te: 'సూర్య భేదన', hi: 'सूर्य भेदन' },
  'Chandra Bhedana': { te: 'చంద్ర భేదన', hi: 'चन्द्र भेदन' },
  'Bandha': { te: 'బంధం', hi: 'बंध' },
  'Bandhas': { te: 'బంధాలు', hi: 'बंध' },
  'Tribandha': { te: 'త్రిబంధం', hi: 'त्रिबंध' },
  'Mula Bandha': { te: 'మూల బంధం', hi: 'मूल बंध' },
  'Uddiyana Bandha': { te: 'ఉడ్డియాన బంధం', hi: 'उड्डियान बंध' },
  'Jalandhara Bandha': { te: 'జాలంధర బంధం', hi: 'जालंधर बंध' },
  'Kumbhaka': { te: 'కుంభకం', hi: 'कुंभक' },
  'Puraka': { te: 'పూరకం', hi: 'पूरक' },
  'Rechaka': { te: 'రేచకం', hi: 'रेचक' },
  'Asana': { te: 'ఆసనం', hi: 'आसन' },
  'Asanas': { te: 'ఆసనాలు', hi: 'आसन' },
  'Chakra': { te: 'చక్రం', hi: 'चक्र' },
  'Chakras': { te: 'చక్రాలు', hi: 'चक्र' },
  'Kundalini': { te: 'కుండలిని', hi: 'कुंडलिनी' },
  'Prana': { te: 'ప్రాణం', hi: 'प्राण' },
  'Apana': { te: 'అపానం', hi: 'अपान' },
  'Samadhi': { te: 'సమాధి', hi: 'समाधि' },
  'Dhyana': { te: 'ధ్యానం', hi: 'ध्यान' },
  'Dharana': { te: 'ధారణ', hi: 'धारणा' },
  'Pratyahara': { te: 'ప్రత్యాహారం', hi: 'प्रत्याहार' },
  'Shavasana': { te: 'శవాసనం', hi: 'शवासन' },
  'Yoga Nidra': { te: 'యోగ నిద్ర', hi: 'योग निद्रा' },
};

/**
 * Dynamic structural phrase patterns (e.g., "Unit 9", "Chapter 15", "Topic 3", "6 Shatkarmas").
 */
export function matchStructuredGlossaryPhrase(
  trimmed: string,
  lang: SupportedGlossaryLang
): string | null {
  const lower = trimmed.toLowerCase();
  const exactKey = EXACT_UI_MAP_LOWER.get(lower);
  if (exactKey) return exactKey[lang];

  // "Unit 9" / "Unit 9: ..."
  const unitMatch = trimmed.match(/^Unit\s+(\d+)$/i);
  if (unitMatch) {
    return lang === 'te' ? `యూనిట్ ${unitMatch[1]}` : `इकाई ${unitMatch[1]}`;
  }

  // "Chapter 15"
  const chapMatch = trimmed.match(/^Chapter\s+(\d+)$/i);
  if (chapMatch) {
    return lang === 'te' ? `అధ్యాయం ${chapMatch[1]}` : `अध्याय ${chapMatch[1]}`;
  }

  // "Topic 4"
  const topicMatch = trimmed.match(/^Topic\s+(\d+)$/i);
  if (topicMatch) {
    return lang === 'te' ? `అంశం ${topicMatch[1]}` : `विषय ${topicMatch[1]}`;
  }

  // "6 Shatkarmas", "21 Mudras", "16 Pranayamas", etc.
  const countNoun = trimmed.match(/^(\d+)\s+(Shatkarmas|Mudras|Hasta Mudras|Pranayamas|Asanas|Mantras|Chakras|Bandhas|Units|Chapters|Topics)$/i);
  if (countNoun) {
    const [, num, noun] = countNoun;
    const nounEntry = EXACT_UI_MAP_LOWER.get(noun.toLowerCase());
    if (nounEntry) {
      return `${num} ${nounEntry[lang]}`;
    }
  }

  return null;
}

const EXACT_UI_MAP_LOWER = new Map<string, BilingualEntry>(
  Object.entries(EXACT_UI_GLOSSARY).map(([k, v]) => [k.toLowerCase(), v])
);

/**
 * Post-translation repair & Sanskrit/Yoga terminology restoration rules.
 * Runs cleanly on Google Translate output nodes for BOTH current and ALL future English content.
 */
export const POST_TRANSLATION_REPAIRS_TE: [RegExp, string][] = [
  // Exact documented mistranslations reported by user
  [/స్నానానికి\s*ముందు/g, 'యోగ సిలబస్'],
  [/(\d+)\s*జంటివాములు/g, '$1 షట్కర్మలు'],
  [/జంటివాములు/g, 'షట్కర్మలు'],
  [/జంటివాము/g, 'షట్కర్మ'],
  [/21\s*సంవత్సరాలు/g, '21 ముద్రలు'],
  [/వాసన\s*పీల్చడాన్ని/g, 'శ్వాసను పీల్చడాన్ని'],
  [/వాసన\s*పీల్చడం/g, 'శ్వాసను పీల్చడం'],
  [/వాసన\s*పీల్చే/g, 'శ్వాసను పీల్చే'],
  [/వాసన\s*పీల్చు/g, 'శ్వాసను పీల్చు'],
  [/ముక్కు\s*ద్వారా\s*వాసన/g, 'ముక్కు ద్వారా శ్వాస'],
  [/గట్టిగా\s*వాసన/g, 'బలవంతంగా శ్వాస'],
  [/వాసన\s*తీయడం/g, 'శ్వాస తీసుకోవడం'],
  [/రకాలు\s*&\s*మార్గాలు/g, 'యోగ రకాలు & మార్గాలు'],

  // Common Yoga/Sanskrit English leaks or clumsy literal transliterations in Telugu
  [/\bUnit\s+(\d+)\b/gi, 'యూనిట్ $1'],
  [/\bChapter\s+(\d+)\b/gi, 'అధ్యాయం $1'],
  [/\bTopic\s+(\d+)\b/gi, 'అంశం $1'],
  [/\bNadi Shodhana\b/gi, 'నాడీ శోధన'],
  [/\bAnulom[\s-]Vilom\b/gi, 'అనులోమ విలోమ'],
  [/\bSurya Namaskara?\b/gi, 'సూర్య నమస్కారం'],
  [/\bShatkarmas?\b/gi, 'షట్కర్మలు'],
  [/\bPranayamas?\b/gi, 'ప్రాణాయామం'],
  [/\bKumbhakas?\b/gi, 'కుంభకం'],
  [/\bBandhas?\b/gi, 'బంధం'],
  [/\bTribandha\b/gi, 'త్రిబంధం'],
  [/\bMula Bandha\b/gi, 'మూల బంధం'],
  [/\bUddiyana Bandha\b/gi, 'ఉడ్డియాన బంధం'],
  [/\bJalandhara Bandha\b/gi, 'జాలంధర బంధం'],
  [/\bHasta Mudras?\b/gi, 'హస్త ముద్రలు'],
  [/\bMudras\b/gi, 'ముద్రలు'],
  [/\bMudra\b/gi, 'ముద్ర'],
  [/\bAsanas\b/gi, 'ఆసనాలు'],
  [/\bAsana\b/gi, 'ఆసనం'],
  [/\bChakras\b/gi, 'చక్రాలు'],
  [/\bChakra\b/gi, 'చక్రం'],
  [/\bKundalini\b/gi, 'కుండలిని'],
  [/\bSamadhi\b/gi, 'సమాధి'],
  [/\bSadhana\b/gi, 'సాధన'],
  [/\bMitahara\b/gi, 'మితాహారం'],
  [/\bDinacharya\b/gi, 'దినచర్య'],
  [/\bSwadhyaya\b/gi, 'స్వాధ్యాయం'],
  [/\bSvadhyaya\b/gi, 'స్వాధ్యాయం'],
  [/\bPratyahara\b/gi, 'ప్రత్యాహారం'],
  [/\bDharana\b/gi, 'ధారణ'],
  [/\bDhyana\b/gi, 'ధ్యానం'],
  [/\bShavasana\b/gi, 'శవాసనం'],
  [/\bSavasana\b/gi, 'శవాసనం'],
  [/\bPanchakoshas?\b/gi, 'పంచకోశాలు'],
  [/\bPathya\b/gi, 'పథ్యం'],
  [/\bApathya\b/gi, 'అపథ్యం'],
  [/\bAhimsa\b/gi, 'అహింస'],
  [/\bSatya\b/gi, 'సత్యం'],
  [/\bBrahma Muhurta\b/gi, 'బ్రహ్మ ముహూర్తం'],
  [/\bNadanusandhana\b/gi, 'నాదానుసంధానం'],
  [/\bAnahata\b/gi, 'అనాహత'],
  [/\bMuladhara\b/gi, 'మూలాధారం'],
  [/\bSwadhisthana\b/gi, 'స్వాధిష్ఠానం'],
  [/\bManipura\b/gi, 'మణిపూరకం'],
  [/\bVishuddha\b/gi, 'విశుద్ధ'],
  [/\bAjna\b/gi, 'ఆజ్ఞా'],
  [/\bSahasrara\b/gi, 'సహస్రారం'],
  [/\bSushumna\b/gi, 'సుషుమ్న'],
  [/\bPingala\b/gi, 'పింగళ'],
  [/\bIda\b/gi, 'ఇడ'],
  [/\bPuraka\b/gi, 'పూరకం'],
  [/\bRechaka\b/gi, 'రేచకం'],
  [/\bYoga Nidra\b/gi, 'యోగ నిద్ర'],
  [/\bJapa\b/gi, 'జపం'],
  [/\bTapas\b/gi, 'తపస్సు'],
  [/\bMauna\b/gi, 'మౌనం'],
  [/\bSeva\b/gi, 'సేవ'],
  [/\bGuru\b/gi, 'గురువు'],
  [/\bMantra\b/gi, 'మంత్రం'],
  [/\bMantras\b/gi, 'మంత్రాలు'],
  [/\bSattvic\b/gi, 'సాత్విక'],
  [/\bRajasic\b/gi, 'రాజసిక'],
  [/\bTamasic\b/gi, 'తామసిక'],
  [/\bPrana\b/gi, 'ప్రాణం'],
  [/\bApana\b/gi, 'అపానం'],
];

export const POST_TRANSLATION_REPAIRS_HI: [RegExp, string][] = [
  // Key navigation/tab alignment in Hindi
  [/नहाने\s*से\s*पहले/g, 'योग पाठ्यक्रम'],
  [/स्नान\s*से\s*पहले/g, 'योग पाठ्यक्रम'],
  [/(\d+)\s*मुद्राएँ/g, '$1 मुद्राएं'],
  [/गंध\s*सूंघने/g, 'श्वास अंदर लेने'],
  [/तेज़\s*सूंघना/g, 'बलपूर्वक श्वास लेना'],
  [/सूंघना/g, 'श्वास अंदर लेना'],
  [/सूंघने/g, 'श्वास लेने'],

  // Common Yoga/Sanskrit English leaks or clumsy literal transliterations in Hindi
  [/\bUnit\s+(\d+)\b/gi, 'इकाई $1'],
  [/\bChapter\s+(\d+)\b/gi, 'अध्याय $1'],
  [/\bTopic\s+(\d+)\b/gi, 'विषय $1'],
  [/\bNadi Shodhana\b/gi, 'नाड़ी शोधन'],
  [/\bAnulom[\s-]Vilom\b/gi, 'अनुलोम विलोम'],
  [/\bSurya Namaskara?\b/gi, 'सूर्य नमस्कार'],
  [/\bShatkarmas?\b/gi, 'षट्कर्म'],
  [/\bPranayamas?\b/gi, 'प्राणायाम'],
  [/\bKumbhakas?\b/gi, 'कुंभक'],
  [/\bBandhas?\b/gi, 'बंध'],
  [/\bTribandha\b/gi, 'त्रिबंध'],
  [/\bMula Bandha\b/gi, 'मूल बंध'],
  [/\bUddiyana Bandha\b/gi, 'उड्डियान बंध'],
  [/\bJalandhara Bandha\b/gi, 'जालंधर बंध'],
  [/\bHasta Mudras?\b/gi, 'हस्त मुद्राएं'],
  [/\bMudras\b/gi, 'मुद्राएं'],
  [/\bMudra\b/gi, 'मुद्रा'],
  [/\bAsanas?\b/gi, 'आसन'],
  [/\bChakras?\b/gi, 'चक्र'],
  [/\bKundalini\b/gi, 'कुंडलिनी'],
  [/\bSamadhi\b/gi, 'समाधि'],
  [/\bSadhana\b/gi, 'साधना'],
  [/\bMitahara\b/gi, 'मिताहार'],
  [/\bDinacharya\b/gi, 'दिनचर्या'],
  [/\bSwadhyaya\b/gi, 'स्वाध्याय'],
  [/\bSvadhyaya\b/gi, 'स्वाध्याय'],
  [/\bPratyahara\b/gi, 'प्रत्याहार'],
  [/\bDharana\b/gi, 'धारणा'],
  [/\bDhyana\b/gi, 'ध्यान'],
  [/\bShavasana\b/gi, 'शवासन'],
  [/\bSavasana\b/gi, 'शवासन'],
  [/\bPanchakoshas?\b/gi, 'पंचकोश'],
  [/\bPathya\b/gi, 'पथ्य'],
  [/\bApathya\b/gi, 'अपथ्य'],
  [/\bAhimsa\b/gi, 'अहिंसा'],
  [/\bSatya\b/gi, 'सत्य'],
  [/\bBrahma Muhurta\b/gi, 'ब्रह्म मुहूर्त'],
  [/\bNadanusandhana\b/gi, 'नादानुसंधान'],
  [/\bAnahata\b/gi, 'अनाहत'],
  [/\bMuladhara\b/gi, 'मूलाधार'],
  [/\bSwadhisthana\b/gi, 'स्वाधिष्ठान'],
  [/\bManipura\b/gi, 'मणिपुर'],
  [/\bVishuddha\b/gi, 'विशुद्ध'],
  [/\bAjna\b/gi, 'आज्ञा'],
  [/\bSahasrara\b/gi, 'सहस्रार'],
  [/\bSushumna\b/gi, 'सुषुम्ना'],
  [/\bPingala\b/gi, 'पिंगला'],
  [/\bIda\b/gi, 'इड़ा'],
  [/\bPuraka\b/gi, 'पूरक'],
  [/\bRechaka\b/gi, 'रेचक'],
  [/\bYoga Nidra\b/gi, 'योग निद्रा'],
  [/\bJapa\b/gi, 'जप'],
  [/\bTapas\b/gi, 'तप'],
  [/\bMauna\b/gi, 'मौन'],
  [/\bSeva\b/gi, 'सेवा'],
  [/\bGuru\b/gi, 'गुरु'],
  [/\bMantras?\b/gi, 'मंत्र'],
  [/\bSattvic\b/gi, 'सात्विक'],
  [/\bRajasic\b/gi, 'राजसिक'],
  [/\bTamasic\b/gi, 'तामसिक'],
  [/\bPrana\b/gi, 'प्राण'],
  [/\bApana\b/gi, 'अपान'],
];

/**
 * Applies the protected post-translation repair & Yoga/Sanskrit terminology dictionary
 * to a translated text node string.
 */
export function repairTranslatedText(
  text: string,
  lang: SupportedGlossaryLang
): string {
  const rules = lang === 'te' ? POST_TRANSLATION_REPAIRS_TE : POST_TRANSLATION_REPAIRS_HI;
  let updated = text;
  for (const [pattern, replacement] of rules) {
    updated = updated.replace(pattern, replacement);
  }
  return updated;
}
