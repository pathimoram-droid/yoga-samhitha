import { LanguageCode } from './i18n';

export type LifeStageGender = 'male' | 'female';

export interface LocalizedText {
  en: string;
  te: string;
  hi: string;
}

export interface LocalizedList {
  en: string[];
  te: string[];
  hi: string[];
}

export interface LifeStageEntry {
  id: string;
  gender: LifeStageGender;
  ageLabel: LocalizedText;
  title: LocalizedText;
  shortTitle: LocalizedText;
  summary: LocalizedText;
  focusAreas: LocalizedList;
  plannedSections: LocalizedList;
  safetyNote: LocalizedText;
  placeholderNote: LocalizedText;
}

export const LIFE_STAGE_ENTRIES: LifeStageEntry[] = [
  // MALE (5 stages)
  {
    id: 'kids',
    gender: 'male',
    ageLabel: { en: 'Ages 5–15', te: 'వయస్సు 5–15', hi: 'आयु 5–15 वर्ष' },
    title: {
      en: 'Boys & Kids Yoga (Ages 5–15)',
      te: 'బాలుర యోగ (వయస్సు 5–15)',
      hi: 'बालक एवं किशोर योग (आयु 5–15 वर्ष)',
    },
    shortTitle: { en: 'Kids (Ages 5–15)', te: 'పిల్లలు (5–15)', hi: 'बच्चे (5–15 वर्ष)' },
    summary: {
      en: 'Playful posture exploration, healthy spinal growth, concentration games, and calm nasal breathing tailored for growing boys.',
      te: 'పెరుగుతున్న బాలురలో ఆరోగ్యకరమైన వెన్నెముక ఎదుగుదల, ఏకాగ్రత, ఉల్లాసభరిత ఆసనాలు మరియు ప్రశాంత నాసికా శ్వాస కోసం ప్రత్యేక యోగ మార్గదర్శి.',
      hi: 'बढ़ते बच्चों में रीढ़ के स्वस्थ विकास, एकाग्रता, संतुलित मुद्राओं और शांत नासिका श्वास के लिए समर्पित योग मार्गदर्शिका।',
    },
    focusAreas: {
      en: ['Posture & spinal alignment during growth', 'Attention span, memory & exam calm', 'Playful animal poses & balance', 'Gentle screen-time relief for eyes & neck'],
      te: ['ఎదుగుదల సమయంలో వెన్నెముక సమతుల్యత', 'ఏకాగ్రత, జ్ఞాపకశక్తి & పరీక్షల ప్రశాంతత', 'ఉత్సాహభరిత ఆసనాలు & సమతుల్యత సాధన', 'కళ్లు & మెడ అలసట నుండి విముక్తి'],
      hi: ['वृद्धि के दौरान सही आसन एवं रीढ़ संरेखण', 'एकाग्रता, स्मरणशक्ति एवं परीक्षा में शांति', 'रुचिकर संतुलन आसन और खेलपूर्ण अभ्यास', 'आँखों और गर्दन की थकान से राहत'],
    },
    plannedSections: {
      en: ['20-minute daily school-friendly sequence', 'Focus pranayama & Trataka tips', 'Energy balance & sleep hygiene'],
      te: ['రోజువారీ 20 నిమిషాల పాఠశాల అనుకూల క్రమం', 'ఏకాగ్రత ప్రాణాయామం & త్రాటక సూచనలు', 'శక్తి సమతుల్యత & మంచి నిద్ర అలవాట్లు'],
      hi: ['दैनिक 20 मिनट का विद्यालय-अनुकूल क्रम', 'एकाग्रता प्राणायाम और त्राटक सुझाव', 'ऊर्जा संतुलन एवं अच्छी नींद की आदतें'],
    },
    safetyNote: {
      en: 'Avoid forceful breath retention (Kumbhaka) and extreme backbends during growth years. Keep sessions playful and short.',
      te: ['ఎదుగుదల వయస్సులో బలవంతపు కుంభకం మరియు అతి వంగే ఆసనాలను నివారించండి. సాధనను ఆనందదాయకంగా ఉంచండి.'].join(''),
      hi: 'विकास के वर्षों में कठोर कुंभक और अत्यधिक पीछे झुकने वाले आसनों से बचें। अभ्यास को सरल और आनंदपूर्ण रखें।',
    },
    placeholderNote: {
      en: 'Structured routine cards, illustrated sequences, and age-safe durations for this stage are being prepared for our upcoming content release.',
      te: 'ఈ దశకు సంబంధించిన పూర్తి స్థాయి సాధన క్రమాలు, ఉదాహరణలు మరియు వయస్సుకు తగిన సమయ విధానాలు త్వరలో ప్రచురించబడతాయి.',
      hi: 'इस चरण के लिए विस्तृत योगाभ्यास क्रम, चरणबद्ध निर्देश और आयु-अनुकूल समय-सारणी शीघ्र प्रकाशित की जाएगी।',
    },
  },
  {
    id: 'youth',
    gender: 'male',
    ageLabel: { en: 'Ages 16–25', te: 'వయస్సు 16–25', hi: 'आयु 16–25 वर्ष' },
    title: {
      en: 'Young Men Yoga (Ages 16–25)',
      te: 'యువకుల యోగ (వయస్సు 16–25)',
      hi: 'युवा पुरुष योग (आयु 16–25 वर्ष)',
    },
    shortTitle: { en: 'Youth (Ages 16–25)', te: 'యువత (16–25)', hi: 'युवा (16–25 वर्ष)' },
    summary: {
      en: 'Functional strength, stamina, emotional discipline, academic/career focus, and healthy energy channeling through classical Hatha and Pranayama.',
      te: 'శారీరక బలం, ఓర్పు, మానసిక క్రమశిక్షణ, విద్యా/ఉద్యోగ ఏకాగ్రత మరియు సృజనాత్మక శక్తి సమతుల్యత కోసం యువకుల యోగ సాధన.',
      hi: 'शारीरिक शक्ति, सहनशीलता, मानसिक अनुशासन, अध्ययन व करियर एकाग्रता तथा सकारात्मक ऊर्जा संतुलन के लिए युवा योग अभ्यास।',
    },
    focusAreas: {
      en: ['Core & athletic mobility with Surya Namaskara', 'Stress resilience & emotional regulation', 'Brahmacharya principles & mindful energy', 'Digital posture correction for neck & shoulders'],
      te: ['సూర్య నమస్కారాలతో శారీరక బలం & చలనశీలత', 'ఒత్తిడి నియంత్రణ & భావోద్వేగ సమతుల్యత', 'బ్రహ్మచర్య సూత్రాలు & శక్తి సద్వినియోగం', 'కంప్యూటర్/ఫోన్ వలన మెడ, భుజాల సవరణ'],
      hi: ['सूर्य नमस्कार से कोर शक्ति एवं लचीलापन', 'तनाव प्रबंधन और भावनात्मक संतुलन', 'ब्रह्मचर्य सिद्धांत एवं ऊर्जा का सदुपयोग', 'डिजिटल जीवनशैली हेतु गर्दन व कंधों का सुधार'],
    },
    plannedSections: {
      en: ['Dynamic morning stamina flow', 'Evening study-focus pranayama', 'Sleep recovery & lifestyle rhythm'],
      te: ['ఉదయం శక్తివంతమైన స్టామినా క్రమం', 'సాయంత్రం చదువుపై ఏకాగ్రత ప్రాణాయామం', 'గాఢ నిద్ర & జీవనశైలి సమతుల్యత'],
      hi: ['प्रातःकालीन ऊर्जा एवं सहनशक्ति अभ्यास', 'सांयकालीन अध्ययन-एकाग्रता प्राणायाम', 'गहरी नींद और जीवनशैली संतुलन'],
    },
    safetyNote: {
      en: 'Build intensity gradually with proper warm-up (Sukshma Vyayama). Never compete or force flexibility in group settings.',
      te: 'తగిన సూక్ష్మ వ్యాయామంతో సాధనను నెమ్మదిగా పెంచండి. ఇతరులతో పోటీపడి శరీరాన్ని బలవంతం చేయవద్దు.',
      hi: 'सही सूक्ष्म व्यायाम के बाद ही अभ्यास की तीव्रता बढ़ाएँ। किसी से प्रतिस्पर्धा कर शरीर पर ज़ोर न डालें।',
    },
    placeholderNote: {
      en: 'Detailed workout progressions, pranayama ratios, and habit trackers for young men are queued for the next editorial update.',
      te: 'యువకులకు సంబంధించిన పూర్తి యోగ క్రమాలు, ప్రాణాయామ నిష్పత్తులు మరియు దినచర్య మార్గదర్శకాలు త్వరలో జోడించబడతాయి.',
      hi: 'युवाओं के लिए विस्तृत योगाभ्यास क्रम, प्राणायाम अनुपात और दिनचर्या मार्गदर्शिका अगले संस्करण में जोड़ी जाएगी।',
    },
  },
  {
    id: 'adults',
    gender: 'male',
    ageLabel: { en: 'Ages 26–45', te: 'వయస్సు 26–45', hi: 'आयु 26–45 वर्ष' },
    title: {
      en: 'Adult Men Yoga (Ages 26–45)',
      te: 'పురుషుల యోగ (వయస్సు 26–45)',
      hi: 'वयस्क पुरुष योग (आयु 26–45 वर्ष)',
    },
    shortTitle: { en: 'Adults (Ages 26–45)', te: 'పెద్దలు (26–45)', hi: 'वयस्क (26–45 वर्ष)' },
    summary: {
      en: 'Balancing work demands, metabolic health, cardiovascular endurance, spine care, and family stress through efficient daily yoga routines.',
      te: 'ఉద్యోగ ఒత్తిడి, జీవక్రియ ఆరోగ్యం, హృదయ బలం, వెన్నెముక సంరక్షణ మరియు కుటుంబ బాధ్యతల మధ్య సమతుల్యత కోసం నిత్య యోగ సాధన.',
      hi: 'कार्य-तनाव, चयापचय स्वास्थ्य, हृदय सहनशीलता, रीढ़ देखभाल और पारिवारिक संतुलन के लिए उपयोगी दैनिक योग अभ्यास।',
    },
    focusAreas: {
      en: ['Preventive metabolic & abdominal health', 'Desk-spine decompression & lumbar care', 'Blood pressure & stress-hormone balance', 'Mindful morning grounding before work'],
      te: ['జీవక్రియ & ఉదర ఆరోగ్య సంరక్షణ', 'డెస్క్ ఉద్యోగుల వెన్నెముక & నడుము రక్షణ', 'రక్తపోటు & ఒత్తిడి హార్మోన్ల సమతుల్యత', 'పని ప్రారంభానికి ముందు ప్రశాంత సాధన'],
      hi: ['चयापचय एवं उदर स्वास्थ्य का संरक्षण', 'डेस्क जीवनशैली में रीढ़ व कमर देखभाल', 'रक्तचाप एवं तनाव हार्मोन का संतुलन', 'कार्य से पूर्व शांत मानसिक तैयारी'],
    },
    plannedSections: {
      en: ['30-minute weekday routine for working men', 'Weekend restorative & back-care flow', 'Stress-release breathing & Yoga Nidra'],
      te: ['ఉద్యోగుల కోసం 30 నిమిషాల రోజువారీ క్రమం', 'వారాంతపు వెన్నెముక & విశ్రాంతి సాధన', 'ఒత్తిడి తగ్గింపు శ్వాస & యోగ నిద్ర'],
      hi: ['कामकाजी पुरुषों हेतु 30 मिनट का दैनिक क्रम', 'सप्ताहांत रीढ़-सुरक्षा एवं विश्राम अभ्यास', 'तनाव-मुक्ति श्वास और योग निद्रा'],
    },
    safetyNote: {
      en: 'Screen regularly for elevated blood pressure, disc stiffness, or cardiac fatigue before practicing rapid kriyas like Bhastrika or Kapalabhati.',
      te: 'అధిక బీపీ, డిస్క్ సమస్యలు లేదా గుండె అలసట ఉన్నవారు భస్త్రిక, కపాలభాతి వంటి వేగవంతమైన క్రియల ముందు వైద్య సలహా తీసుకోండి.',
      hi: 'भस्त्रिका या कपालभाति जैसी तीव्र क्रियाओं से पहले उच्च रक्तचाप, डिस्क समस्या या हृदय थकान की सावधानीपूर्वक जाँच करें।',
    },
    placeholderNote: {
      en: 'Complete daily schedules, desk micro-breaks, and preventive protocols for adult men will be published here progressively.',
      te: 'పెద్దల కోసం పూర్తి దినచర్యలు, ఆఫీసు విరామ సాధనలు మరియు ఆరోగ్య రక్షణ ప్రోటోకాల్స్ క్రమంగా ఇక్కడ ప్రచురించబడతాయి.',
      hi: 'वयस्क पुरुषों के लिए संपूर्ण दैनिक अभ्यास क्रम, कार्यालय सूक्ष्म-विराम और निवारक योग प्रोटोकॉल शीघ्र यहाँ उपलब्ध होंगे।',
    },
  },
  {
    id: 'middle-age',
    gender: 'male',
    ageLabel: { en: 'Ages 46–60', te: 'వయస్సు 46–60', hi: 'आयु 46–60 वर्ष' },
    title: {
      en: 'Middle-Age Men Yoga (Ages 46–60)',
      te: 'మధ్య వయస్సు పురుషుల యోగ (46–60)',
      hi: 'मध्यम आयु पुरुष योग (आयु 46–60 वर्ष)',
    },
    shortTitle: { en: 'Middle Age (Ages 46–60)', te: 'మధ్య వయస్సు (46–60)', hi: 'मध्यम आयु (46–60 वर्ष)' },
    summary: {
      en: 'Joint preservation, cardiac wellness, diabetes/BP prevention, deeper calm, and sustainable vitality as metabolic pace naturally matures.',
      te: 'కీళ్ల సంరక్షణ, హృదయ ఆరోగ్యం, మధుమేహం/బీపీ నివారణ, మనశ్శాంతి మరియు స్థిరమైన జీవశక్తి కోసం మధ్య వయస్సు యోగ సాధన.',
      hi: 'जोड़ों की सुरक्षा, हृदय स्वास्थ्य, मधुमेह/रक्तचाप निवारण, मानसिक शांति और स्थिर जीवनशक्ति के लिए मध्यम आयु योग मार्गदर्शिका।',
    },
    focusAreas: {
      en: ['Cardiovascular protection & steady circulation', 'Prostate, pelvic & digestive regularity', 'Joint lubrication & gentle flexibility', 'Deep sleep restoration & calm reflection'],
      te: ['హృదయ రక్షణ & ఆరోగ్యకర రక్తప్రసరణ', 'ప్రోస్టేట్, పెల్విక్ & జీర్ణక్రియ సమతుల్యత', 'కీళ్ల సరళత & మృదువైన వశ్యత', 'గాఢ నిద్ర & ప్రశాంత ఆత్మపరిశీలన'],
      hi: ['हृदय संरक्षण और संतुलित रक्त संचार', 'प्रोस्टेट, श्रोणि एवं पाचन नियमितता', 'जोड़ों की कोमल गतिशीलता एवं लचीलापन', 'गहरी नींद और शांत आत्म-चिंतन'],
    },
    plannedSections: {
      en: ['Joint-friendly morning awakening routine', '1:2 calming pranayama & heart-care protocol', 'Sattvic nutrition & evening unwinding'],
      te: ['కీళ్లకు అనుకూల ఉదయపు సాధన', '1:2 ప్రశాంత ప్రాణాయామం & హృదయ రక్షణ', 'సాత్విక ఆహారం & సాయంత్రం విశ్రాంతి'],
      hi: ['जोड़ों के अनुकूल प्रातःकालीन अभ्यास', '1:2 शांत प्राणायाम एवं हृदय-सुरक्षा क्रम', 'सात्विक आहार और संध्या विश्राम'],
    },
    safetyNote: {
      en: 'Prioritize smooth nasal breathing without strain and consult your physician if managing hypertension, diabetes, or cardiac medications.',
      te: 'ఒత్తిడి లేని మృదువైన నాసికా శ్వాసకు ప్రాధాన్యం ఇవ్వండి. బీపీ, మధుమేహం లేదా గుండె మందులు వాడేవారు వైద్యుల పర్యవేక్షణలో సాధన చేయండి.',
      hi: 'बिना तनाव के सहज नासिका श्वास को प्राथमिकता दें तथा रक्तचाप, मधुमेह या हृदय औषधियाँ लेने पर चिकित्सक से परामर्श अवश्य लें।',
    },
    placeholderNote: {
      en: 'Expanded weekly therapy guides and modified prop-supported postures for middle-age men will be added soon.',
      te: 'మధ్య వయస్సు పురుషుల కోసం విస్తృత వారపు సాధన ప్రణాళికలు మరియు సహాయక పరికరాలతో చేసే ఆసనాలు త్వరలో అందుబాటులోకి వస్తాయి.',
      hi: 'मध्यम आयु पुरुषों के लिए विस्तृत साप्ताहिक मार्गदर्शन और सहायक उपकरणों सहित आसन क्रम शीघ्र जोड़े जाएँगे।',
    },
  },
  {
    id: 'seniors',
    gender: 'male',
    ageLabel: { en: 'Ages 60+', te: 'వయస్సు 60+', hi: 'आयु 60+ वर्ष' },
    title: {
      en: 'Senior Men Yoga (Ages 60+)',
      te: 'వయోవృద్ధ పురుషుల యోగ (60+)',
      hi: 'वरिष्ठ पुरुष योग (आयु 60+ वर्ष)',
    },
    shortTitle: { en: 'Seniors (Ages 60+)', te: 'సీనియర్స్ (60+)', hi: 'वरिष्ठ (60+ वर्ष)' },
    summary: {
      en: 'Safe chair- and wall-supported mobility, fall-prevention balance, lung capacity, cognitive alertness, and peaceful spiritual reflection.',
      te: 'కుర్చీ మరియు గోడ సహాయంతో సురక్షిత కదలికలు, పడిపోకుండా సమతుల్యత, ఊపిరితిత్తుల సామర్థ్యం, జ్ఞాపకశక్తి మరియు ఆధ్యాత్మిక ప్రశాంతత కోసం వయోవృద్ధుల యోగ.',
      hi: 'कुर्सी व दीवार के सहारे सुरक्षित गतिशीलता, संतुलन रक्षा, फेफड़ों की क्षमता, मानसिक सजगता और आध्यात्मिक शांति के लिए वरिष्ठ योग।',
    },
    focusAreas: {
      en: ['Chair Yoga & gentle range-of-motion joints', 'Balance confidence & fall prevention', 'Respiratory strength with Dirgha & Bhramari', 'Social wellbeing, gratitude & mantra calm'],
      te: ['కుర్చీ యోగ & కీళ్ల మృదు కదలికలు', 'సమతుల్యత & పడిపోయే ప్రమాద నివారణ', 'దీర్ఘ & భ్రామరీ శ్వాసతో ఊపిరితిత్తుల బలం', 'సమాజ అనుబంధం, కృతజ్ఞత & మంత్ర శాంతి'],
      hi: ['चेयर योग और जोड़ों की कोमल गतिशीलता', 'संतुलन आत्मविश्वास एवं गिरने से बचाव', 'दीर्घ एवं भ्रामरी श्वास से श्वसन शक्ति', 'सकारात्मक मन, कृतज्ञता एवं मंत्र शांति'],
    },
    plannedSections: {
      en: ['15-minute chair-supported daily mobility', 'Gentle supine evening relaxation', 'Guided Om & Bhramari calming ritual'],
      te: ['15 నిమిషాల కుర్చీ ఆధారిత రోజువారీ సాధన', 'సాయంత్రం మృదువైన శవాసన విశ్రాంతి', 'ఓంకారం & భ్రామరీ ప్రశాంత సాధన'],
      hi: ['15 मिनट का कुर्सी-आधारित दैनिक अभ्यास', 'संध्याकालीन सरल विश्राम अभ्यास', 'ओम एवं भ्रामरी शांति अभ्यास'],
    },
    safetyNote: {
      en: 'Avoid deep forward bends, rapid standing transitions, inversions, and breath holding. Use sturdy chairs and move slowly.',
      te: 'లోతైన ముందు వంగే ఆసనాలు, వేగంగా నిలబడటం, తలకిందుల ఆసనాలు మరియు శ్వాస ఆపడం నివారించండి. దృఢమైన కుర్చీ సహాయం తీసుకోండి.',
      hi: 'गहरे आगे झुकने, अचानक खड़े होने, शीर्षासन जैसे उल्टे आसनों और श्वास रोकने से बचें। मज़बूत कुर्सी का सहारा लें।',
    },
    placeholderNote: {
      en: 'Illustrated chair-yoga sequences and gentle daily checklists for seniors are scheduled for our next stage of publishing.',
      te: 'సీనియర్స్ కోసం చిత్రాలతో కూడిన కుర్చీ యోగ క్రమాలు మరియు రోజువారీ చెక్‌లిస్టులు త్వరలో ప్రచురించబడతాయి.',
      hi: 'वरिष्ठ नागरिकों के लिए सचित्र चेयर-योग क्रम और दैनिक अभ्यास सूचियाँ अगले प्रकाशन चरण में जोड़ी जाएँगी।',
    },
  },

  // FEMALE (6 stages)
  {
    id: 'kids',
    gender: 'female',
    ageLabel: { en: 'Ages 5–15', te: 'వయస్సు 5–15', hi: 'आयु 5–15 वर्ष' },
    title: {
      en: 'Girls & Kids Yoga (Ages 5–15)',
      te: 'బాలికల యోగ (వయస్సు 5–15)',
      hi: 'बालिका एवं किशोरी योग (आयु 5–15 वर्ष)',
    },
    shortTitle: { en: 'Kids (Ages 5–15)', te: 'పిల్లలు (5–15)', hi: 'बच्चे (5–15 वर्ष)' },
    summary: {
      en: 'Graceful flexibility, self-confidence, postural poise, study focus, and gentle hormonal transition support during early adolescence.',
      te: 'బాలికలలో సహజ వశ్యత, ఆత్మవిశ్వాసం, మంచి భంగిమ, చదువుపై ఏకాగ్రత మరియు కౌమారదశలో మృదువైన హార్మోన్ సమతుల్యత కోసం యోగ.',
      hi: 'बालिकाओं में प्राकृतिक लचीलापन, आत्मविश्वास, सही आसन, अध्ययन एकाग्रता और किशोरावस्था में सहज हार्मोन संतुलन के लिए योग।',
    },
    focusAreas: {
      en: ['Posture, confidence & body awareness', 'Focus & calm breath for academics', 'Gentle pelvic comfort & early cycle harmony', 'Creative posture games & restful sleep'],
      te: ['మంచి భంగిమ, ఆత్మవిశ్వాసం & శరీర అవగాహన', 'చదువు కోసం ఏకాగ్రత & ప్రశాంత శ్వాస', 'మృదువైన పెల్విక్ సౌకర్యం & రుతుచక్ర సమతుల్యత', 'సృజనాత్మక ఆసనాలు & ప్రశాంత నిద్ర'],
      hi: ['सही आसन, आत्मविश्वास एवं शरीर जागरूकता', 'अध्ययन हेतु एकाग्रता व शांत श्वास', 'किशोरावस्था में कोमल श्रोणि एवं चक्र संतुलन', 'रचनात्मक आसन एवं सुखद नींद'],
    },
    plannedSections: {
      en: ['Morning school-ready flexibility sequence', 'Study calm & gentle Bhramari breathing', 'Introductory cycle-comfort gentle poses'],
      te: ['ఉదయపు పాఠశాల అనుకూల వశ్యత క్రమం', 'చదువు ఏకాగ్రత & భ్రామరీ శ్వాస', 'రుతుసమయ సౌకర్యానికి మృదు ఆసనాలు'],
      hi: ['विद्यालय जाने से पूर्व सरल लचीलापन क्रम', 'अध्ययन शांति एवं भ्रामरी प्राणायाम', 'प्रारंभिक मासिक धर्म सहजता आसन'],
    },
    safetyNote: {
      en: 'Keep adolescent practice gentle, encouraging, and non-competitive; avoid forceful inversions during menstruation.',
      te: 'కౌమారదశలో సాధనను మృదువుగా, ప్రోత్సాహకరంగా ఉంచండి. రుతుసమయంలో తలకిందుల ఆసనాలను నివారించండి.',
      hi: 'किशोरावस्था में अभ्यास को कोमल, प्रोत्साहनपूर्ण और गैर-प्रतिस्पर्धी रखें। मासिक धर्म के दौरान उल्टे आसनों से बचें।',
    },
    placeholderNote: {
      en: 'Full illustrated routines and adolescent wellness guides will be published progressively in this section.',
      te: 'ఈ విభాగంలో చిత్రాలతో కూడిన పూర్తి సాధన క్రమాలు మరియు బాలికల ఆరోగ్య మార్గదర్శకాలు క్రమంగా జోడించబడతాయి.',
      hi: 'इस अनुभाग में विस्तृत सचित्र अभ्यास क्रम और किशोरी स्वास्थ्य मार्गदर्शिकाएँ शीघ्र प्रकाशित की जाएँगी।',
    },
  },
  {
    id: 'youth',
    gender: 'female',
    ageLabel: { en: 'Ages 16–25', te: 'వయస్సు 16–25', hi: 'आयु 16–25 वर्ष' },
    title: {
      en: 'Young Women Yoga (Ages 16–25)',
      te: 'యువతుల యోగ (వయస్సు 16–25)',
      hi: 'युवा महिला योग (आयु 16–25 वर्ष)',
    },
    shortTitle: { en: 'Youth (Ages 16–25)', te: 'యువత (16–25)', hi: 'युवा (16–25 वर्ष)' },
    summary: {
      en: 'Endocrine & menstrual harmony, PCOS prevention, emotional steadiness, stamina, and radiant calm through balanced Hatha and restorative practices.',
      te: 'హార్మోన్ & రుతుచక్ర సమతుల్యత, PCOS నివారణ, మానసిక స్థిరత్వం, శక్తి మరియు ప్రశాంత తేజస్సు కోసం యువతుల యోగ సాధన.',
      hi: 'अंतःस्रावी व मासिक धर्म संतुलन, PCOS रोकथाम, भावनात्मक स्थिरता, सहनशक्ति और शांत ऊर्जा के लिए युवा महिला योग।',
    },
    focusAreas: {
      en: ['Hormonal & menstrual cycle balance', 'PCOS/PCOD supportive pelvic mobility', 'Stress & anxiety resilience during college/career', 'Strength, posture & skin/vitality support'],
      te: ['హార్మోన్ & రుతుచక్ర సమతుల్యత', 'PCOS/PCOD నియంత్రణకు పెల్విక్ వ్యాయామాలు', 'విద్య/ఉద్యోగ ఒత్తిడి & ఆందోళన నిర్వహణ', 'బలం, భంగిమ & సహజ జీవశక్తి'],
      hi: ['हार्मोन एवं मासिक चक्र संतुलन', 'PCOS/PCOD हेतु सहायक श्रोणि गतिशीलता', 'शिक्षा/करियर के तनाव व चिंता से सुरक्षा', 'शक्ति, सुंदर मुद्रा एवं जीवनशक्ति'],
    },
    plannedSections: {
      en: ['Balanced weekly cycle-synced flow', 'PCOS-aware gentle core & pranayama', 'Evening calm for restful sleep'],
      te: ['రుతుచక్రానికి అనుకూల వారపు సాధన', 'PCOS అనుకూల కోర్ & ప్రాణాయామం', 'మంచి నిద్ర కోసం సాయంత్రం ప్రశాంతత'],
      hi: ['चक्र-अनुकूल साप्ताहिक संतुलित अभ्यास', 'PCOS-अनुकूल कोमल कोर एवं प्राणायाम', 'सुखद नींद के लिए सांयकालीन शांति'],
    },
    safetyNote: {
      en: 'During heavy menstrual days, favor restorative seated postures, gentle abdominal breath, and Shavasana over strenuous jumps or inversions.',
      te: 'రుతుసమయంలో అధిక రక్తస్రావం ఉన్న రోజుల్లో కఠిన వ్యాయామాలు, తలకిందుల ఆసనాలకు బదులు విశ్రాంతి ఆసనాలు మరియు శవాసనం చేయండి.',
      hi: 'मासिक धर्म के भारी दिनों में कठिन कूद या उल्टे आसनों के बजाय विश्रामदायक आसन, सहज श्वास और शवासन का अभ्यास करें।',
    },
    placeholderNote: {
      en: 'Cycle-aware lesson plans, calming pranayama guides, and educational articles for young women are coming soon.',
      te: 'యువతుల కోసం రుతుచక్ర ఆధారిత యోగ ప్రణాళికలు మరియు ప్రాణాయామ మార్గదర్శకాలు త్వరలో ప్రచురించబడతాయి.',
      hi: 'युवा महिलाओं के लिए चक्र-अनुकूल अभ्यास योजनाएँ और प्राणायाम मार्गदर्शिकाएँ शीघ्र प्रकाशित की जाएँगी।',
    },
  },
  {
    id: 'adults',
    gender: 'female',
    ageLabel: { en: 'Ages 26–45', te: 'వయస్సు 26–45', hi: 'आयु 26–45 वर्ष' },
    title: {
      en: 'Adult Women Yoga (Ages 26–45)',
      te: 'మహిళల యోగ (వయస్సు 26–45)',
      hi: 'वयस्क महिला योग (आयु 26–45 वर्ष)',
    },
    shortTitle: { en: 'Adults (Ages 26–45)', te: 'పెద్దలు (26–45)', hi: 'वयस्क (26–45 वर्ष)' },
    summary: {
      en: 'Sustaining thyroid & metabolic health, pelvic strength, career-family balance, bone density, and deep nervous system restoration.',
      te: 'థైరాయిడ్ & జీవక్రియ ఆరోగ్యం, పెల్విక్ బలం, కుటుంబ-ఉద్యోగ సమతుల్యత, ఎముకల దృఢత్వం మరియు నాడీ వ్యవస్థ విశ్రాంతి కోసం మహిళల యోగ.',
      hi: 'थायरॉइड व चयापचय स्वास्थ्य, श्रोणि शक्ति, कार्य-परिवार संतुलन, अस्थि मज़बूती और गहरे तंत्रिका विश्राम के लिए वयस्क महिला योग।',
    },
    focusAreas: {
      en: ['Thyroid, adrenal & iron-energy balance', 'Lower-back, shoulder & core stability', 'Stress-buffer pranayama & Yoga Nidra', 'Weight-bearing postures for bone health'],
      te: ['థైరాయిడ్ & శక్తి సమతుల్యత', 'నడుము, భుజాలు & కోర్ స్థిరత్వం', 'ఒత్తిడి నియంత్రణ ప్రాణాయామం & యోగ నిద్ర', 'ఎముకల బలం కోసం స్థిరమైన ఆసనాలు'],
      hi: ['थायरॉइड एवं ऊर्जा संतुलन', 'कमर, कंधों और कोर की स्थिरता', 'तनाव-निवारक प्राणायाम एवं योग निद्रा', 'अस्थि स्वास्थ्य हेतु भार-संतुलन आसन'],
    },
    plannedSections: {
      en: ['30-minute daily grounding routine', 'Thyroid & hormonal harmony sequence', 'Restorative evening recharge'],
      te: ['30 నిమిషాల రోజువారీ స్థిర సాధన', 'థైరాయిడ్ & హార్మోన్ సమతుల్యత క్రమం', 'సాయంత్రం పునరుత్తేజ విశ్రాంతి సాధన'],
      hi: ['30 मिनट का दैनिक संतुलित अभ्यास', 'थायरॉइड एवं हार्मोन सामंजस्य क्रम', 'सांयकालीन विश्राम एवं ऊर्जा पुनःप्राप्ति'],
    },
    safetyNote: {
      en: 'Listen to daily energy fluctuations across the month; prioritize steady consistency over exhausting intensity.',
      te: 'నెలవారీ శక్తి మార్పులను గమనిస్తూ సాధన చేయండి. అధిక అలసట కంటే నిరంతర క్రమబద్ధమైన సాధన ముఖ్యం.',
      hi: 'मासिक ऊर्जा परिवर्तनों का सम्मान करें; थका देने वाली तीव्रता की अपेक्षा नियमित और सहज अभ्यास अधिक लाभदायक है।',
    },
    placeholderNote: {
      en: 'Detailed weekly schedules, posture variations, and lifestyle guidance for adult women will populate here next.',
      te: 'మహిళల కోసం పూర్తి వారపు ప్రణాళికలు, ఆసన మార్పులు మరియు జీవనశైలి సూచనలు త్వరలో ఇక్కడ అందుబాటులోకి వస్తాయి.',
      hi: 'वयस्क महिलाओं के लिए विस्तृत साप्ताहिक समय-सारणी, आसन रूपांतरण और जीवनशैली मार्गदर्शन शीघ्र यहाँ जोड़ा जाएगा।',
    },
  },
  {
    id: 'pregnancy-postnatal',
    gender: 'female',
    ageLabel: { en: 'Maternal Care', te: 'మాతృత్వ సంరక్షణ', hi: 'मातृत्व देखभाल' },
    title: {
      en: 'Pregnancy & Postnatal Yoga',
      te: 'గర్భిణీ & ప్రసవానంతర యోగ',
      hi: 'गर्भावस्था एवं प्रसवोत्तर योग',
    },
    shortTitle: {
      en: 'Pregnancy & Postnatal Yoga',
      te: 'గర్భిణీ & ప్రసవానంతర యోగ',
      hi: 'गर्भावस्था एवं प्रसवोत्तर योग',
    },
    summary: {
      en: 'Trimester-aware gentle prenatal movement, pelvic floor comfort, soothing labor breathwork, and mindful postnatal recovery strictly guided by physician approval.',
      te: 'వైద్యుల అనుమతితో ప్రతి త్రైమాసికానికి తగిన మృదు గర్భిణీ సాధనలు, పెల్విక్ ఫ్లోర్ సౌకర్యం, ప్రశాంత శ్వాస మరియు ప్రసవానంతర పునరుద్ధరణ యోగ.',
      hi: 'चिकित्सक की अनुमति के साथ तिमाही-अनुसार कोमल गर्भावस्था अभ्यास, श्रोणि तल सहजता, शांत प्रसव श्वास और प्रसवोत्तर पुनर्प्राप्ति योग।',
    },
    focusAreas: {
      en: ['Gentle trimester-safe posture modifications', 'Calming breath (Nadi Shodhana, Bhramari, Dirgha)', 'Lower-back & ankle swelling comfort', 'Gradual postnatal core & pelvic restoration'],
      te: ['ప్రతి త్రైమాసికానికి సురక్షిత ఆసన మార్పులు', 'ప్రశాంత శ్వాస (నాడీ శోధన, భ్రామరీ, దీర్ఘ)', 'నడుము నొప్పి & కాళ్ల వాపు నుండి ఉపశమనం', 'ప్రసవానంతరం నెమ్మదిగా కోర్ & పెల్విక్ బలం'],
      hi: ['प्रत्येक तिमाही के सुरक्षित आसन रूपांतरण', 'शांत श्वास (नाड़ी शोधन, भ्रामरी, दीर्घ)', 'कमर दर्द और पैरों की सूजन में राहत', 'प्रसव के बाद धीरे-धीरे कोर व श्रोणि पुनर्स्थापन'],
    },
    plannedSections: {
      en: ['1st, 2nd & 3rd trimester safety overview', 'Comfort breathing for labor preparation', '6-week+ gentle postnatal recovery guide'],
      te: ['1, 2 & 3వ త్రైమాసిక భద్రతా వివరాలు', 'ప్రసవ సిద్ధత కోసం సుఖప్రదమైన శ్వాస', '6 వారాల తర్వాత మృదు ప్రసవానంతర పునరుద్ధరణ'],
      hi: ['पहली, दूसरी व तीसरी तिमाही सुरक्षा मार्गदर्शिका', 'प्रसव तैयारी हेतु सहज श्वास अभ्यास', '6 सप्ताह बाद कोमल प्रसवोत्तर पुनर्प्राप्ति क्रम'],
    },
    safetyNote: {
      en: 'MANDATORY MEDICAL GUIDANCE: Always obtain OB-GYN clearance before starting prenatal or postnatal yoga. Avoid deep twists, closed abdominal compressions, hot yoga, Kapalabhati, Bhastrika, and flat supine poses in late pregnancy.',
      te: 'తప్పనిసరి వైద్య సలహా: గర్భిణీ లేదా ప్రసవానంతర యోగ ప్రారంభించే ముందు మీ గైనకాలజిస్ట్ అనుమతి తప్పనిసరి. లోతైన ట్విస్టులు, ఉదర ఒత్తిడి ఆసనాలు, కపాలభాతి, భస్త్రిక మరియు చివరి నెలల్లో నేరుగా వెల్లకిలా పడుకునే ఆసనాలు పూర్తిగా నివారించండి.',
      hi: 'अनिवार्य चिकित्सकीय सलाह: गर्भावस्था या प्रसवोत्तर योग प्रारंभ करने से पहले अपनी स्त्री रोग विशेषज्ञ की अनुमति अवश्य लें। गहरे मोड़, पेट पर दबाव वाले आसन, कपालभाति, भस्त्रिका और अंतिम तिमाही में सीधे पीठ के बल लेटने से पूर्णतः बचें।',
    },
    placeholderNote: {
      en: 'Trimester-by-trimester illustrated prenatal modules and postnatal recovery checklists are under specialist editorial review.',
      te: 'త్రైమాసికాల వారీ గర్భిణీ సాధన వివరాలు మరియు ప్రసవానంతర చెక్‌లిస్టులు నిపుణుల సమీక్షలో ఉన్నాయి, త్వరలో ప్రచురించబడతాయి.',
      hi: 'तिमाही-अनुसार सचित्र गर्भावस्था मॉड्यूल और प्रसवोत्तर पुनर्प्राप्ति मार्गदर्शिकाएँ विशेषज्ञ समीक्षा में हैं और शीघ्र प्रकाशित होंगी।',
    },
  },
  {
    id: 'middle-age-menopause',
    gender: 'female',
    ageLabel: { en: 'Ages 46–60', te: 'వయస్సు 46–60', hi: 'आयु 46–60 वर्ष' },
    title: {
      en: 'Middle Age & Menopause Yoga (Ages 46–60)',
      te: 'మధ్య వయస్సు & మెనోపాజ్ యోగ (46–60)',
      hi: 'मध्यम आयु एवं रजोनिवृत्ति योग (आयु 46–60 वर्ष)',
    },
    shortTitle: {
      en: 'Middle Age & Menopause (Ages 46–60)',
      te: 'మధ్య వయస్సు & మెనోపాజ్ (46–60)',
      hi: 'मध्यम आयु एवं रजोनिवृत्ति (46–60 वर्ष)',
    },
    summary: {
      en: 'Cooling pranayama for hot flashes, bone-density protection, sleep restoration, joint ease, and steady emotional balance through perimenopause and menopause.',
      te: 'వేడి ఆవిర్లు తగ్గించే చల్లని ప్రాణాయామం, ఎముకల దృఢత్వం, ప్రశాంత నిద్ర, కీళ్ల సౌకర్యం మరియు మెనోపాజ్ దశలో భావోద్వేగ సమతుల్యత కోసం యోగ.',
      hi: 'गर्म झटकों (हॉट फ्लैश) हेतु शीतल प्राणायाम, अस्थि-घनत्व सुरक्षा, गहरी नींद, जोड़ों की सहजता और रजोनिवृत्ति के दौरान भावनात्मक संतुलन के लिए योग।',
    },
    focusAreas: {
      en: ['Cooling breathwork (Sheetali, Chandra Bhedana)', 'Weight-bearing bone & joint support', 'Pelvic floor tone & hormonal tranquility', 'Deep sleep & mood steadiness (Yoga Nidra)'],
      te: ['చల్లని శ్వాస (శీతలీ, చంద్ర భేదన)', 'ఎముకల సాంద్రత & కీళ్ల సంరక్షణ', 'పెల్విక్ ఫ్లోర్ బలం & హార్మోన్ ప్రశాంతత', 'గాఢ నిద్ర & మనస్సు స్థిరత్వం (యోగ నిద్ర)'],
      hi: ['शीतल श्वास (शीतली, चंद्र भेदन)', 'अस्थि एवं जोड़ों की मजबूती', 'श्रोणि तल टोन और हार्मोनल शांति', 'गहरी नींद एवं मनोदशा संतुलन (योग निद्रा)'],
    },
    plannedSections: {
      en: ['Cooling evening routine for hot flashes', 'Bone-healthy gentle standing sequence', 'Restorative sleep & emotional calm'],
      te: ['వేడి ఆవిర్ల ఉపశమనానికి చల్లని సాయంత్రం క్రమం', 'ఎముకల బలానికి మృదు నిలబడే ఆసనాలు', 'గాఢ నిద్ర & భావోద్వేగ ప్రశాంతత'],
      hi: ['हॉट फ्लैश राहत हेतु सांयकालीन शीतल क्रम', 'अस्थि स्वास्थ्य हेतु सौम्य खड़े होने वाले आसन', 'विश्रामपूर्ण नींद और भावनात्मक संतुलन'],
    },
    safetyNote: {
      en: 'Favor cooling, unhurried breathwork over overheating dynamic routines. Consult your physician for bone-health screening and individual cautions.',
      te: 'అధిక వేడిని కలిగించే వేగవంతమైన సాధనల కంటే చల్లని, ప్రశాంతమైన శ్వాసకు ప్రాధాన్యం ఇవ్వండి. ఎముకల ఆరోగ్యంపై వైద్యుల సలహా పొందండి.',
      hi: 'अधिक गर्मी बढ़ाने वाले तीव्र अभ्यासों के बजाय शीतल व सहज श्वास को प्राथमिकता दें। अस्थि-स्वास्थ्य जाँच हेतु चिकित्सक से मिलें।',
    },
    placeholderNote: {
      en: 'Comprehensive perimenopause and menopause yoga guides will be released progressively in our upcoming stage.',
      te: 'మెనోపాజ్ దశకు సంబంధించిన పూర్తి యోగ మార్గదర్శకాలు రాబోయే అప్‌డేట్‌లో క్రమంగా ప్రచురించబడతాయి.',
      hi: 'पेरिमेनोपॉज़ और रजोनिवृत्ति से जुड़े विस्तृत योग प्रोटोकॉल आगामी चरण में क्रमशः प्रकाशित किए जाएँगे।',
    },
  },
  {
    id: 'seniors',
    gender: 'female',
    ageLabel: { en: 'Ages 60+', te: 'వయస్సు 60+', hi: 'आयु 60+ वर्ष' },
    title: {
      en: 'Senior Women Yoga (Ages 60+)',
      te: 'వయోవృద్ధ మహిళల యోగ (60+)',
      hi: 'वरिष्ठ महिला योग (आयु 60+ वर्ष)',
    },
    shortTitle: { en: 'Seniors (Ages 60+)', te: 'సీనియర్స్ (60+)', hi: 'वरिष्ठ (60+ वर्ष)' },
    summary: {
      en: 'Gentle osteo-safe movement, chair-assisted balance, pelvic comfort, breathing vitality, memory clarity, and peaceful daily grace.',
      te: 'ఎముకలకు సురక్షితమైన మృదు కదలికలు, కుర్చీ సహాయంతో సమతుల్యత, పెల్విక్ సౌకర్యం, శ్వాస బలం, జ్ఞాపకశక్తి మరియు ప్రశాంత జీవనం కోసం వయోవృద్ధ మహిళల యోగ.',
      hi: 'अस्थि-सुरक्षित कोमल गतिशीलता, कुर्सी-आधारित संतुलन, श्रोणि आराम, श्वसन ऊर्जा, स्मरण स्पष्टता और शांत जीवन हेतु वरिष्ठ महिला योग।',
    },
    focusAreas: {
      en: ['Chair Yoga & osteoporosis-safe spine care', 'Balance stability & ankle strength', 'Calm lung capacity with gentle pranayama', 'Spiritual peace, gratitude & restful nights'],
      te: ['కుర్చీ యోగ & ఎముకల సురక్షిత వెన్నెముక సంరక్షణ', 'సమతుల్యత & చీలమండల బలం', 'మృదు ప్రాణాయామంతో ఊపిరితిత్తుల సామర్థ్యం', 'ఆధ్యాత్మిక ప్రశాంతత, కృతజ్ఞత & మంచి నిద్ర'],
      hi: ['चेयर योग व ऑस्टियोपोरोसिस-सुरक्षित रीढ़ देखभाल', 'संतुलन स्थिरता एवं टखनों की मज़बूती', 'सरल प्राणायाम से फेफड़ों की कार्यक्षमता', 'आध्यात्मिक शांति, कृतज्ञता एवं सुखद रातें'],
    },
    plannedSections: {
      en: ['15-minute chair-assisted daily mobility', 'Gentle balance & fall-prevention drills', 'Guided mantra & twilight calm'],
      te: ['15 నిమిషాల కుర్చీ ఆధారిత రోజువారీ సాధన', 'మృదు సమతుల్యత & భద్రతా అభ్యాసాలు', 'మంత్ర జపం & సాయంత్రం ప్రశాంతత'],
      hi: ['15 मिनट का कुर्सी-आधारित दैनिक अभ्यास', 'सरल संतुलन एवं गिरने से बचाव अभ्यास', 'मंत्र जप एवं संध्याकालीन शांति'],
    },
    safetyNote: {
      en: 'Avoid rounded-spine forward bends and twisting under load in osteoporosis. Practice slowly with stable support nearby.',
      te: 'ఆస్టియోపోరోసిస్ ఉన్నప్పుడు వెన్నెముక వంచి ముందు వంగడం మరియు భారంతో మెలితిప్పడం నివారించండి. స్థిరమైన ఆధారంతో నెమ్మదిగా సాధన చేయండి.',
      hi: 'ऑस्टियोपोरोसिस में पीठ झुकाकर आगे झुकने और भार सहित मोड़ से बचें। स्थिर सहारे के साथ धीरे-धीरे अभ्यास करें।',
    },
    placeholderNote: {
      en: 'Osteoporosis-friendly illustrated chair yoga routines for senior women are prepared for the upcoming content release.',
      te: 'వయోవృద్ధ మహిళల కోసం ఎముకలకు అనుకూల కుర్చీ యోగ క్రమాలు త్వరలో ప్రచురించబడతాయి.',
      hi: 'वरिष्ठ महिलाओं के लिए अस्थि-अनुकूल सचित्र चेयर योग क्रम अगले प्रकाशन में उपलब्ध कराए जाएँगे।',
    },
  },
];

export function getLifeStagesByGender(gender: LifeStageGender): LifeStageEntry[] {
  return LIFE_STAGE_ENTRIES.filter((entry) => entry.gender === gender);
}

export function findLifeStage(
  gender?: string,
  stageId?: string
): LifeStageEntry | undefined {
  return LIFE_STAGE_ENTRIES.find((e) => e.gender === gender && e.id === stageId);
}

export function pickText(text: LocalizedText, lang: LanguageCode): string {
  return text[lang] || text.en;
}

export function pickList(list: LocalizedList, lang: LanguageCode): string[] {
  return list[lang] || list.en;
}
