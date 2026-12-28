import { LanguageCode } from './i18n';
import { LocalizedList, LocalizedText, pickList, pickText } from './lifeStageData';

export type PoseGuideCategory = 'pranayama' | 'mudras' | 'asanas';
export type AsanaPostureType = 'standing' | 'sitting' | 'supine' | 'prone';

export type PoseImageKey =
  | 'pranayama-nadi'
  | 'mudra-gyan'
  | 'standing-tadasana'
  | 'sitting-padmasana'
  | 'supine-setu-bandha'
  | 'prone-bhujangasana';

export interface PoseGuideCategoryMeta {
  id: PoseGuideCategory;
  label: LocalizedText;
  description: LocalizedText;
}

export interface AsanaPostureTypeMeta {
  id: AsanaPostureType;
  label: LocalizedText;
  shortLabel: LocalizedText;
  description: LocalizedText;
}

export interface PoseGuideEntry {
  id: string;
  category: PoseGuideCategory;
  postureType?: AsanaPostureType;
  name: LocalizedText;
  sanskritName: string;
  difficulty: LocalizedText;
  imageKey?: PoseImageKey;
  /** Optional external/public image path for future additions */
  imageUrl?: string;
  alignmentCue: LocalizedText;
  what: LocalizedText;
  whySummary: LocalizedText;
  benefits: LocalizedList;
  howSteps: LocalizedList;
  bestTimeAndDuration: LocalizedText;
  whoAndPrecautions: LocalizedText;
}

export const POSE_GUIDE_CATEGORIES: PoseGuideCategoryMeta[] = [
  {
    id: 'pranayama',
    label: {
      en: 'Pranayama',
      te: 'ప్రాణాయామం',
      hi: 'प्राणायाम',
    },
    description: {
      en: 'Structured breath-regulation practices with anatomical posture cues, rhythmic counts, benefits, and safety limits.',
      te: 'శారీరక భంగిమ సూచనలు, శ్వాస లయ, ప్రయోజనాలు మరియు భద్రతా పరిమితులతో కూడిన ప్రాణాయామ మార్గదర్శకాలు.',
      hi: 'सटीक मुद्रा, श्वास लय, लाभ और सुरक्षा सावधानियों सहित व्यवस्थित प्राणायाम मार्गदर्शिकाएँ।',
    },
  },
  {
    id: 'mudras',
    label: {
      en: 'Hasta Mudras',
      te: 'ముద్రలు',
      hi: 'मुद्राएँ',
    },
    description: {
      en: 'Classical hand gestures with close-up finger placement guidance, duration, energetic focus, and precautions.',
      te: 'వేళ్ల అమరిక దృశ్య మార్గదర్శనం, సమయం, శక్తి దృష్టి మరియు జాగ్రత్తలతో కూడిన సంప్రదాయ హస్త ముద్రలు.',
      hi: 'उंगलियों की सटीक स्थिति, अवधि, ऊर्जा संतुलन और सावधानियों सहित शास्त्रीय हस्त मुद्राएँ।',
    },
  },
  {
    id: 'asanas',
    label: {
      en: 'Asanas',
      te: 'ఆసనాలు',
      hi: 'आसन',
    },
    description: {
      en: 'Visual posture library organized across Standing, Sitting, Supine, and Prone alignments for safe practice.',
      te: 'నిలబడి, కూర్చుని, వెల్లకిలా మరియు బోర్లా పడుకుని చేసే 4 వర్గాలలో సురక్షిత ఆసనాల దృశ్య మార్గదర్శి.',
      hi: 'खड़े, बैठे, पीठ के बल तथा पेट के बल किए जाने वाले 4 स्पष्ट वर्गों में सुरक्षित आसन मार्गदर्शिका।',
    },
  },
];

export const ASANA_POSTURE_TYPES: AsanaPostureTypeMeta[] = [
  {
    id: 'standing',
    label: {
      en: 'Standing Asanas',
      te: 'నిలబడి చేసే ఆసనాలు',
      hi: 'खड़े होकर किए जाने वाले आसन',
    },
    shortLabel: {
      en: 'Standing',
      te: 'నిలబడేవి',
      hi: 'खड़े आसन',
    },
    description: {
      en: 'Grounding postures that build leg strength, balance, spinal length, and confident postural alignment.',
      te: 'కాళ్ల బలం, సమతుల్యత, వెన్నెముక పొడవు మరియు సరియైన భంగిమను పెంపొందించే నిలబడే ఆసనాలు.',
      hi: 'पैरों की शक्ति, संतुलन, रीढ़ की लंबाई और सही मुद्रा विकसित करने वाले खड़े आसन।',
    },
  },
  {
    id: 'sitting',
    label: {
      en: 'Sitting Asanas',
      te: 'కూర్చుని చేసే ఆసనాలు',
      hi: 'बैठकर किए जाने वाले आसन',
    },
    shortLabel: {
      en: 'Sitting',
      te: 'కూర్చునేవి',
      hi: 'बैठे आसन',
    },
    description: {
      en: 'Seated meditative and hip-opening alignments that stabilize the pelvis and cultivate calm upright awareness.',
      te: 'కటి భాగాన్ని స్థిరపరిచి ప్రశాంతమైన నిటారు అవగాహనను పెంచే కూర్చుని చేసే ధ్యాన మరియు తుంటి ఆసనాలు.',
      hi: 'श्रोणि को स्थिर कर शांत व सीधी जागरूकता विकसित करने वाले बैठे ध्यान व हिप-ओपनिंग आसन।',
    },
  },
  {
    id: 'supine',
    label: {
      en: 'Supine Asanas',
      te: 'వెల్లకిలా పడుకుని చేసే ఆసనాలు',
      hi: 'पीठ के बल लेटकर किए जाने वाले आसन',
    },
    shortLabel: {
      en: 'Supine',
      te: 'వెల్లకిలా',
      hi: 'पीठ के बल',
    },
    description: {
      en: 'Back-lying postures that decompress the spine, strengthen the posterior chain, and soothe the nervous system.',
      te: 'వెన్నెముక ఒత్తిడిని తగ్గించి, వెనుక భాగ కండరాలను బలపరిచి నాడీ వ్యవస్థను ప్రశాంతపరిచే వెల్లకిలా ఆసనాలు.',
      hi: 'रीढ़ का दबाव कम करने, पृष्ठ मांसपेशियाँ मजबूत करने व तंत्रिका तंत्र शांत करने वाले पीठ के बल आसन।',
    },
  },
  {
    id: 'prone',
    label: {
      en: 'Prone Asanas',
      te: 'బోర్లా పడుకుని చేసే ఆసనాలు',
      hi: 'पेट के बल लेटकर किए जाने वाले आसन',
    },
    shortLabel: {
      en: 'Prone',
      te: 'బోర్లా',
      hi: 'पेट के बल',
    },
    description: {
      en: 'Belly-down backbends and chest openers that invigorate the spine, strengthen back extensors, and deepen breath.',
      te: 'వెన్నెముకను చైతన్యపరిచి, వీపు కండరాలను బలపరిచి శ్వాసను లోతుగా చేసే బోర్లా పడుకునే ఆసనాలు.',
      hi: 'रीढ़ को ऊर्जावान बनाने, पीठ की मांसपेशियाँ मजबूत करने व श्वास गहरा करने वाले पेट के बल आसन।',
    },
  },
];

/**
 * Modular Pose & Practice Guide catalog.
 * Append additional curated Pranayamas, Hasta Mudras, and Standing/Sitting/Supine/Prone
 * Asanas directly into this array — routes, filters, search, and sitemap update automatically.
 */
export const POSE_GUIDE_ITEMS: PoseGuideEntry[] = [
  // 1. Pranayama
  {
    id: 'nadi-shodhana',
    category: 'pranayama',
    name: {
      en: 'Nadi Shodhana (Alternate Nostril Breathing)',
      te: 'నాడీ శోధన ప్రాణాయామం',
      hi: 'नाड़ी शोधन प्राणायाम (अनुलोम-विलोम)',
    },
    sanskritName: 'नाडी शोधन प्राणायाम',
    difficulty: { en: 'Beginner · Gentle', te: 'ప్రారంభ స్థాయి · సౌమ్యం', hi: 'शुरुआती स्तर · सौम्य' },
    imageKey: 'pranayama-nadi',
    alignmentCue: {
      en: 'Keep the spine tall, shoulders soft, right hand in Vishnu Mudra at the nostrils, and left hand resting calmly in Gyan Mudra.',
      te: 'వెన్నెముక నిటారుగా, భుజాలు వదులుగా ఉంచి, కుడి చేతిని విష్ణు ముద్రలో ముక్కు దగ్గర, ఎడమ చేతిని జ్ఞాన ముద్రలో మోకాలిపై ఉంచండి.',
      hi: 'रीढ़ सीधी, कंधे ढीले रखें; दायाँ हाथ विष्णु मुद्रा में नासिका पर और बायाँ हाथ ज्ञान मुद्रा में घुटने पर टिकाएँ।',
    },
    what: {
      en: 'Nadi Shodhana is a slow, rhythmic alternate nostril breathing technique performed without force to purify and balance the subtle energy channels (Ida and Pingala Nadis).',
      te: 'నాడీ శోధన అనేది బలవంతం లేకుండా నెమ్మదిగా, లయబద్ధంగా ఎడమ మరియు కుడి నాసికా రంధ్రాల ద్వారా చేసే ప్రాణాయామం. ఇది ఇడా మరియు పింగళ నాడులను శుద్ధి చేసి సమతుల్యం చేస్తుంది.',
      hi: 'नाड़ी शोधन बिना किसी ज़ोर के धीरे और लयबद्ध रूप से दोनों नथुनों से बारी-बारी की जाने वाली श्वास तकनीक है, जो इड़ा और पिंगला नाड़ियों को शुद्ध व संतुलित करती है।',
    },
    whySummary: {
      en: 'Balances sympathetic and parasympathetic nervous activity, calms racing thoughts, lowers stress hormones, and prepares the mind for steady meditation.',
      te: 'నాడీ వ్యవస్థను సమతుల్యం చేసి, వేగవంతమైన ఆలోచనలను ప్రశాంతపరిచి, ఒత్తిడి హార్మోన్లను తగ్గించి ధ్యానానికి మనసును సిద్ధం చేస్తుంది.',
      hi: 'स्वायत्त तंत्रिका तंत्र को संतुलित कर विचारों की चंचलता शांत करता है, तनाव हार्मोन घटाता है और ध्यान के लिए मन तैयार करता है।',
    },
    benefits: {
      en: [
        'Harmonizes left and right brain hemispheres for clearer mental focus.',
        'Supports healthy blood pressure regulation and calmer heart rate variability.',
        'Relieves anxiety, mental fatigue, and pre-sleep restlessness.',
        'Gently improves nasal airflow awareness and diaphragmatic efficiency.',
      ],
      te: [
        'స్పష్టమైన ఏకాగ్రత కోసం మెదడు యొక్క ఎడమ మరియు కుడి భాగాలను సమన్వయం చేస్తుంది.',
        'ఆరోగ్యకరమైన రక్తపోటు నియంత్రణకు మరియు ప్రశాంత హృదయ స్పందనకు తోడ్పడుతుంది.',
        'ఆందోళన, మానసిక అలసట మరియు నిద్రకు ముందు అశాంతిని తగ్గిస్తుంది.',
        'ముక్కు శ్వాస అవగాహనను మరియు ఉదర శ్వాస సామర్థ్యాన్ని మెరుగుపరుస్తుంది.',
      ],
      hi: [
        'स्पष्ट एकाग्रता के लिए मस्तिष्क के बाएँ और दाएँ गोलार्ध में संतुलन लाता है।',
        'स्वस्थ रक्तचाप नियंत्रण और शांत हृदय गति बनाए रखने में सहायक है।',
        'चिंता, मानसिक थकान और सोने से पूर्व बेचैनी को दूर करता है।',
        'नासिक श्वास जागरूकता और डायाफ्रामैटिक क्षमता को बढ़ाता है।',
      ],
    },
    howSteps: {
      en: [
        'Sit comfortably in Sukhasana, Ardha Padmasana, or on a straight-backed chair with spine tall and eyes softly closed.',
        'Rest your left hand on your left knee in Gyan Mudra. Raise your right hand into Vishnu Mudra (fold index and middle fingers inward).',
        'Gently close the right nostril with your right thumb and inhale slowly through the left nostril for 4 calm counts.',
        'Close the left nostril with your ring finger, release the thumb, and exhale softly through the right nostril for 6 counts.',
        'Inhale through the right nostril for 4 counts, close it with the thumb, release the left, and exhale through the left nostril for 6 counts. This completes 1 round.',
      ],
      te: [
        'సుఖాసనం, అర్ధ పద్మాసనం లేదా నిటారు కుర్చీలో వెన్నెముక నిటారుగా ఉంచి కళ్లు సున్నితంగా మూసుకోండి.',
        'ఎడమ చేతిని జ్ఞాన ముద్రలో ఎడమ మోకాలిపై ఉంచండి. కుడి చేతిని విష్ణు ముద్రలో (చూపుడు, మధ్య వేళ్లను మడిచి) ఉంచండి.',
        'కుడి బొటనవేలితో కుడి నాసికా రంధ్రాన్ని మెల్లగా మూసి ఎడమ నాసికా రంధ్రం ద్వారా 4 కౌంట్లలో నెమ్మదిగా శ్వాస తీసుకోండి.',
        'ఉంగరపు వేలితో ఎడమ నాసికను మూసి, బొటనవేలు వదిలి కుడి నాసిక ద్వారా 6 కౌంట్లలో సున్నితంగా వదలండి.',
        'కుడి నాసిక ద్వారా 4 కౌంట్లు శ్వాస తీసుకుని, మూసి, ఎడమ నాసిక ద్వారా 6 కౌంట్లలో వదలండి. ఇది 1 రౌండ్ అవుతుంది.',
      ],
      hi: [
        'सुखासन, अर्ध पद्मासन या सीधी कुर्सी पर रीढ़ सीधी कर बैठें और आँखें हल्के से बंद करें।',
        'बाएँ हाथ को ज्ञान मुद्रा में घुटने पर रखें। दाएँ हाथ से विष्णु मुद्रा (तर्जनी व मध्यमा को मोड़कर) बनाएँ।',
        'दाएँ अंगूठे से दायाँ नथुना हल्के बंद कर बाएँ से 4 गिनती में धीमी श्वास लें।',
        'अनामिका से बायाँ नथुना बंद करें, अंगूठा हटाएँ और दाएँ से 6 गिनती में सहज रेचन करें।',
        'अब दाएँ से 4 गिनती में श्वास लें, उसे बंद कर बाएँ से 6 गिनती में छोड़ें। यह 1 चक्र पूरा होता है।',
      ],
    },
    bestTimeAndDuration: {
      en: 'Early morning at sunrise or evening on an empty stomach. Practice 8–12 slow rounds (5–10 minutes daily) before meditation.',
      te: 'ఉదయం సూర్యోదయ వేళ లేదా సాయంత్రం ఖాళీ కడుపుతో. ధ్యానానికి ముందు రోజుకు 8–12 నెమ్మదైన రౌండ్లు (5–10 నిమిషాలు) సాధన చేయండి.',
      hi: 'प्रातः सूर्योदय के समय या शाम को खाली पेट। ध्यान से पहले प्रतिदिन 8–12 धीमे चक्र (5–10 मिनट) अभ्यास करें।',
    },
    whoAndPrecautions: {
      en: 'Safe for beginners, elders, and most therapeutic groups when practiced without breath retention (Kumbhaka). Avoid forceful sniffing or holding breath if you have high BP, heart conditions, or are pregnant; wait if nostrils are severely blocked.',
      te: 'కుంభకం (శ్వాస ఆపడం) లేకుండా సాధన చేసినప్పుడు ప్రారంభకులు, వృద్ధులు మరియు చాలా మందికి సురక్షితం. అధిక రక్తపోటు, గుండె సమస్యలు లేదా గర్భధారణలో శ్వాసను ఆపకండి. ముక్కు పూర్తిగా మూసుకుపోయినప్పుడు బలవంతం చేయకండి.',
      hi: 'बिना कुंभक (श्वास रोके) किए जाने पर यह शुरुआती लोगों व वरिष्ठों सभी के लिए सुरक्षित है। उच्च रक्तचाप, हृदय रोग या गर्भावस्था में श्वास न रोकें। नाक अधिक बंद होने पर ज़ोर न लगाएँ।',
    },
  },

  // 2. Hasta Mudra
  {
    id: 'gyan-mudra',
    category: 'mudras',
    name: {
      en: 'Gyan Mudra (Seal of Wisdom)',
      te: 'జ్ఞాన ముద్ర',
      hi: 'ज्ञान मुद्रा (चिन्मय बोध मुद्रा)',
    },
    sanskritName: 'ज्ञान मुद्रा',
    difficulty: { en: 'Beginner · All Ages', te: 'ప్రారంభ స్థాయి · అందరికీ', hi: 'शुरुआती स्तर · सभी आयु' },
    imageKey: 'mudra-gyan',
    alignmentCue: {
      en: 'Lightly join the tip of each thumb and index finger in a soft circle; keep the middle, ring, and little fingers straight and relaxed with palms facing upward.',
      te: 'రెండు చేతుల బొటనవేలు మరియు చూపుడువేలు చివరలను మృదువైన వృత్తంలా తాకించండి; మిగిలిన మూడు వేళ్లను వదులుగా నిటారుగా ఉంచి అరచేతులను పైకి తిప్పండి.',
      hi: 'दोनों हाथों में अंगूठे और तर्जनी के सिरों को हल्के वृत्त में मिलाएँ; शेष तीनों उंगलियाँ सीधी व शिथिल रखें तथा हथेलियाँ ऊपर की ओर रखें।',
    },
    what: {
      en: 'Gyan Mudra is the foundational classical Hasta Mudra symbolizing the gentle union of individual awareness (index finger / Vayu element) with universal consciousness (thumb / Agni element).',
      te: 'జ్ఞాన ముద్ర అనేది జీవాత్మ (చూపుడువేలు / వాయు తత్వం) మరియు పరమాత్మ (బొటనవేలు / అగ్ని తత్వం)ల సామరస్య ఐక్యతను సూచించే ప్రాథమిక హస్త ముద్ర.',
      hi: 'ज्ञान मुद्रा एक मूलभूत शास्त्रीय हस्त मुद्रा है जो व्यक्तिगत चेतना (तर्जनी / वायु तत्व) और सार्वभौमिक चेतना (अंगूठा / अग्नि तत्व) के शांत मिलन का प्रतीक है।',
    },
    whySummary: {
      en: 'Calms mental agitation, sharpens memory and concentration, eases mild insomnia, and stabilizes focus during pranayama or quiet sitting.',
      te: 'మానసిక చంచలత్వాన్ని శాంతింపజేసి, జ్ఞాపకశక్తి మరియు ఏకాగ్రతను పెంచి, నిద్రలేమిని తగ్గించి ప్రాణాయామం మరియు ధ్యానంలో స్థిరత్వాన్ని ఇస్తుంది.',
      hi: 'मानसिक चंचलता को शांत करती है, स्मृति व एकाग्रता बढ़ाती है, अनिद्रा में आराम देती है और प्राणायाम व ध्यान में स्थिरता लाती है।',
    },
    benefits: {
      en: [
        'Enhances clarity, retention, and steady attention for students and thinkers.',
        'Soothes nervous irritability, anger, and mild mental fatigue.',
        'Supports deeper, calmer meditation posture without wrist strain.',
        'Easy to pair safely with slow breathing practices like Nadi Shodhana and Bhramari.',
      ],
      te: [
        'విద్యార్థులకు మరియు మేధావులకు స్పష్టత, జ్ఞాపకశక్తి మరియు స్థిర ఏకాగ్రతను పెంచుతుంది.',
        'మానసిక చిరాకు, కోపం మరియు అలసటను శాంతింపజేస్తుంది.',
        'మణికట్లపై ఒత్తిడి లేకుండా ధ్యాన భంగిమను స్థిరపరుస్తుంది.',
        'నాడీ శోధన మరియు భ్రామరీ వంటి సౌమ్య శ్వాస సాధనలతో సులభంగా జత చేయవచ్చు.',
      ],
      hi: [
        'विद्यार्थियों और चिंतकों के लिए स्पष्टता, स्मरणशक्ति व एकाग्रता बढ़ाती है।',
        'मानसिक चिड़चिड़ापन, क्रोध और हल्की थकान को शांत करती है।',
        'कलाइयों पर तनाव के बिना ध्यान मुद्रा को स्थिर करती है।',
        'नाड़ी शोधन और भ्रामरी जैसे सौम्य प्राणायाम के साथ सहजता से जुड़ी जा सकती है।',
      ],
    },
    howSteps: {
      en: [
        'Sit upright in a comfortable meditation pose or on a chair with feet resting flat on the floor.',
        'Place the backs of both hands lightly onto your knees or thighs with palms facing upward.',
        'Bring the tip of the index finger to gently touch the tip of the thumb on both hands — avoid pressing hard.',
        'Extend the middle, ring, and little fingers softly together without tension.',
        'Close your eyes softly, relax the shoulders and jaw, and observe your natural breath.',
      ],
      te: [
        'హాయిగా ఉండే ధ్యాన భంగిమలో లేదా పాదాలు నేలపై ఆనించి కుర్చీలో నిటారుగా కూర్చోండి.',
        'రెండు అరచేతులు పైకి ఉండేలా చేతుల వెనుక భాగాన్ని మోకాళ్లు లేదా తొడలపై మృదువుగా ఉంచండి.',
        'చూపుడువేలు చివరను బొటనవేలు చివరకు సున్నితంగా తాకించండి — గట్టిగా నొక్కకండి.',
        'మధ్య, ఉంగరపు మరియు చిటికెన వేళ్లను ఒత్తిడి లేకుండా నిటారుగా ఉంచండి.',
        'కళ్లు మూసుకుని, భుజాలు మరియు దవడను వదులు చేసి సహజ శ్వాసను గమనించండి.',
      ],
      hi: [
        'आरामदायक ध्यान आसन में या पैर ज़मीन पर टिकाकर कुर्सी पर सीधे बैठें।',
        'दोनों हाथों के पिछले हिस्से को घुटनों या जांघों पर टिकाएँ और हथेलियाँ ऊपर रखें।',
        'दोनों हाथों में तर्जनी के अग्रभाग को अंगूठे के सिरे से हल्के से स्पर्श कराएँ — ज़ोर न दबाएँ।',
        'मध्यमा, अनामिका और कनिष्ठा उंगलियों को बिना तनाव के सीधा रखें।',
        'आँखें बंद करें, कंधे व जबड़ा ढीला छोड़ें और सहज श्वास का निरीक्षण करें।',
      ],
    },
    bestTimeAndDuration: {
      en: 'Ideal during morning meditation, study breaks, or evening relaxation. Hold for 15–30 minutes daily (or split into 10-minute sessions).',
      te: 'ఉదయపు ధ్యానం, చదువు విరామాలు లేదా సాయంత్రం విశ్రాంతికి అనుకూలం. రోజుకు 15–30 నిమిషాలు (లేదా 10 నిమిషాల సెషన్లుగా) సాధన చేయండి.',
      hi: 'प्रातः ध्यान, अध्ययन विराम या शाम के विश्राम में उत्तम। प्रतिदिन 15–30 मिनट (या 10–10 मिनट के सत्रों में) अभ्यास करें।',
    },
    whoAndPrecautions: {
      en: 'Suitable for all age groups including children, students, pregnant women, and seniors. Keep the finger touch feather-light; release gently if hands feel cold, tense, or numb.',
      te: 'పిల్లలు, విద్యార్థులు, గర్భిణీలు మరియు వృద్ధులతో సహా అన్ని వయసుల వారికి సురక్షితం. వేళ్ల స్పర్శను చాలా సున్నితంగా ఉంచండి; చేతుల్లో బిగుతు లేదా తిమ్మిరి అనిపిస్తే మెల్లగా వదలండి.',
      hi: 'बच्चों, विद्यार्थियों, गर्भवती महिलाओं व वरिष्ठों सभी के लिए उपयुक्त। उंगलियों का स्पर्श बिल्कुल हल्का रखें; झुनझुनी या खिंचाव लगे तो धीरे से छोड़ दें।',
    },
  },

  // 3. Standing Asana
  {
    id: 'tadasana',
    category: 'asanas',
    postureType: 'standing',
    name: {
      en: 'Tadasana (Mountain Pose)',
      te: 'తాడాసనం (పర్వత ఆసనం)',
      hi: 'ताड़ासन (पर्वत आसन)',
    },
    sanskritName: 'ताडासन',
    difficulty: { en: 'Beginner · Foundational', te: 'ప్రారంభ స్థాయి · ప్రాథమికం', hi: 'शुरुआती स्तर · आधारभूत' },
    imageKey: 'standing-tadasana',
    alignmentCue: {
      en: 'Root evenly through all four corners of each foot, lift the kneecaps softly, keep the pelvis neutral, draw shoulders back and down, and lengthen the crown upward.',
      te: 'పాదాల నాలుగు మూలలా సమంగా బరువు ఉంచి, కటిని స్థిరంగా ఉంచి, భుజాలను వెనక్కి-కిందికి వదులు చేసి తల శిఖరాన్ని పైకి సాగదీయండి.',
      hi: 'दोनों पैरों पर समान भार रखें, श्रोणि को तटस्थ रखें, कंधे पीछे व नीचे शिथिल करें और सिर का शीर्ष ऊपर की ओर लंबा करें।',
    },
    what: {
      en: 'Tadasana is the blueprint for all standing yoga postures — an active, grounded vertical alignment that awakens proprioception, spinal length, and quiet poise.',
      te: 'తాడాసనం నిలబడి చేసే అన్ని యోగాసనాలకు మూల భంగిమ. ఇది శరీర అవగాహన, వెన్నెముక పొడవు మరియు నిశ్చల సమతుల్యతను మేల్కొలుపుతుంది.',
      hi: 'ताड़ासन सभी खड़े योगासनों का आधारभूत स्वरूप है — जो शारीरिक संतुलन, रीढ़ की लंबाई और स्थिर जागरूकता को जाग्रत करता है।',
    },
    whySummary: {
      en: 'Corrects slouching, strengthens arches and postural stabilizers, enhances balance, and creates effortless vertical space for deeper breathing.',
      te: 'వంగిన భంగిమను సరిచేసి, పాదాల ఆర్చ్‌లు మరియు భంగిమ కండరాలను బలపరిచి, సమతుల్యతను మరియు లోతైన శ్వాస సామర్థ్యాన్ని పెంచుతుంది.',
      hi: 'झुकी हुई मुद्रा सुधारता है, पैरों और मुख्य मुद्रा मांसपेशियों को मज़बूत करता है, संतुलन बढ़ाता है और गहरी श्वास हेतु स्थान बनाता है।',
    },
    benefits: {
      en: [
        'Builds awareness of healthy upright posture for desk workers and students.',
        'Engages thighs, core, and upper back subtly without joint strain.',
        'Improves balance, grounding, and steadiness of gaze (Drishti).',
        'Serves as a calm centering reset between dynamic standing flows.',
      ],
      te: [
        'డెస్క్ ఉద్యోగులు మరియు విద్యార్థులకు ఆరోగ్యకరమైన నిటారు భంగిమపై అవగాహన పెంచుతుంది.',
        'కీళ్లపై ఒత్తిడి లేకుండా తొడలు, కోర్ మరియు పై వీపు కండరాలను చురుకుగా ఉంచుతుంది.',
        'సమతుల్యత, స్థిరత్వం మరియు దృష్టి ఏకాగ్రతను (దృష్టి) మెరుగుపరుస్తుంది.',
        'గతిశీల ఆసనాల మధ్య ప్రశాంతమైన విరామ భంగిమగా ఉపయోగపడుతుంది.',
      ],
      hi: [
        'डेस्क कार्य करने वालों और विद्यार्थियों में सही सीधी मुद्रा की समझ बढ़ाता है।',
        'जोड़ों पर बिना तनाव डाले जांघों, कोर और ऊपरी पीठ को सक्रिय करता है।',
        'संतुलन, स्थिरता और दृष्टि एकाग्रता को बेहतर बनाता है।',
        'गतिशील खड़े आसनों के बीच शांत विश्राम व संतुलन मुद्रा के रूप में कार्य करता है।',
      ],
    },
    howSteps: {
      en: [
        'Stand tall on a yoga mat with big toes touching and heels slightly apart (or feet hip-width apart for extra stability).',
        'Lift and spread all ten toes, then lower them softly to distribute weight evenly across heels and balls of the feet.',
        'Gently firm the thighs, lengthen the tailbone slightly toward the floor, and draw the lower belly softly inward.',
        'Broaden the collarbones, relax shoulders down away from the ears, and let arms hang naturally beside the thighs.',
        'Keep chin parallel to the floor, gaze softly forward, and hold for 5–10 steady, deep nasal breaths.',
      ],
      te: [
        'యోగ మ్యాట్‌పై కాలి బొటనవేళ్లు తాకేలా, మడమలు కొద్దిగా దూరంగా (లేదా స్థిరత్వం కోసం నడుము వెడల్పున) నిటారుగా నిలబడండి.',
        'పది కాలి వేళ్లను పైకి ఎత్తి విస్తరించి, తర్వాత మడమలు మరియు పాదాల ముందు భాగంపై సమంగా బరువు పడేలా నేలపై ఉంచండి.',
        'తొడలను సున్నితంగా దృఢంగా ఉంచి, వెన్నెముక చివరి భాగాన్ని కొద్దిగా కిందికి మరియు దిగువ పొట్టను మెల్లగా లోపలికి లాగండి.',
        'భుజాలను చెవుల నుండి దూరంగా కిందికి వదులు చేసి, చేతులను తొడల పక్కన సహజంగా ఉంచండి.',
        'గడ్డాన్ని నేలకు సమాంతరంగా ఉంచి, ముందుకు ప్రశాంతంగా చూస్తూ 5–10 లోతైన నాసికా శ్వాసలు నిలపండి.',
      ],
      hi: [
        'योग मैट पर पैरों के अंगूठे मिलाकर व एड़ियाँ हल्की अलग कर (या स्थिरता हेतु कूल्हे जितनी दूरी पर) सीधे खड़े हों।',
        'दसों उंगलियों को हल्का उठाकर फैलाएँ और फिर समान भार देते हुए मैट पर सहज टिकाएँ।',
        'जांघों को हल्का सक्रिय करें, टेलबोन नीचे की ओर लंबी रखें और निचले पेट को सहज अंदर सँभालें।',
        'कंधों को कानों से दूर नीचे व पीछे शिथिल रखें तथा भुजाओं को जांघों के बगल में प्राकृतिक लटकने दें।',
        'ठोड़ी को ज़मीन के समानांतर रखकर सामने स्थिर दृष्टि से 5–10 गहरी नासिक श्वास तक रुकें।',
      ],
    },
    bestTimeAndDuration: {
      en: 'Anytime during morning warm-up, between standing postures, or as a 2-minute midday posture reset. Hold 30–60 seconds (5–10 slow breaths).',
      te: 'ఉదయపు వార్మ్-అప్‌లో, ఆసనాల మధ్య లేదా మధ్యాహ్నం 2 నిమిషాల భంగిమ విరామంగా ఎప్పుడైనా. 30–60 సెకన్లు (5–10 నెమ్మదైన శ్వాసలు) నిలపండి.',
      hi: 'सुबह के वार्म-अप, आसनों के बीच या दोपहर में 2 मिनट की मुद्रा-सुधार विराम के रूप में कभी भी। 30–60 सेकंड (5–10 धीमी श्वास) रुकें।',
    },
    whoAndPrecautions: {
      en: 'Safe for nearly everyone, including beginners and seniors. Widen feet to hip-width or stand near a wall if you experience dizziness, vertigo, or low blood pressure; avoid locking knees backward.',
      te: 'ప్రారంభకులు మరియు వృద్ధులతో సహా దాదాపు అందరికీ సురక్షితం. తలతిరగడం లేదా తక్కువ రక్తపోటు ఉంటే పాదాలను వెడల్పుగా ఉంచి లేదా గోడ దగ్గర నిలబడండి; మోకాళ్లను వెనక్కి లాక్ చేయకండి.',
      hi: 'शुरुआती लोगों और वरिष्ठों सहित लगभग सभी के लिए सुरक्षित। चक्कर या निम्न रक्तचाप होने पर पैर चौड़े रखें या दीवार के पास खड़े हों; घुटनों को पीछे की ओर लॉक न करें।',
    },
  },

  // 4. Sitting Asana
  {
    id: 'padmasana',
    category: 'asanas',
    postureType: 'sitting',
    name: {
      en: 'Ardha Padmasana / Padmasana (Half-Lotus / Lotus Pose)',
      te: 'అర్ధ పద్మాసనం / పద్మాసనం',
      hi: 'अर्ध पद्मासन / पद्मासन',
    },
    sanskritName: 'पद्मासन',
    difficulty: { en: 'Beginner–Intermediate', te: 'ప్రారంభ–మధ్యస్థ స్థాయి', hi: 'शुरुआती–मध्यम स्तर' },
    imageKey: 'sitting-padmasana',
    alignmentCue: {
      en: 'Elevate sitting bones on a folded blanket so hips sit slightly higher than knees; lengthen evenly through both sides of the waist with relaxed shoulders.',
      te: 'తుంటి మోకాళ్ల కంటే కొద్దిగా ఎత్తుగా ఉండేలా మడతపెట్టిన దుప్పటిపై కూర్చుని, భుజాలను వదులు చేస్తూ వెన్నెముకను నిటారుగా ఉంచండి.',
      hi: 'कूल्हों को घुटनों से हल्का ऊँचा रखने हेतु मुड़े कंबल पर बैठें; दोनों पार्श्वों को समान लंबा करते हुए कंधे शिथिल रखें।',
    },
    what: {
      en: 'Padmasana (and its accessible counterpart Ardha Padmasana) is the classical seated meditation posture anchoring the pelvis firmly to support effortless upright stillness during pranayama and dhyana.',
      te: 'పద్మాసనం (మరియు సులభరూపమైన అర్ధ పద్మాసనం) ప్రాణాయామం మరియు ధ్యాన సమయంలో కటిని స్థిరపరచి నిశ్చల నిటారు స్థితిని ఇచ్చే సంప్రదాయ ధ్యాన ఆసనం.',
      hi: 'पद्मासन (तथा इसका सहज रूप अर्ध पद्मासन) प्राणायाम और ध्यान के दौरान श्रोणि को स्थिर कर सहज निश्चलता देने वाला शास्त्रीय ध्यान आसन है।',
    },
    whySummary: {
      en: 'Creates a wide, stable triangle base that minimizes lower-back fatigue, gently opens external hip rotation, and anchors inward concentration.',
      te: 'నడుము అలసటను తగ్గించే స్థిరమైన ఆధారాన్ని ఏర్పరచి, తుంటి కీళ్లను సున్నితంగా తెరిచి అంతర్గత ఏకాగ్రతను స్థిరపరుస్తుంది.',
      hi: 'कमर की थकान कम करने वाला स्थिर आधार बनाता है, कूल्हों का बाह्य घुमाव सौम्य रूप से खोलता है और आंतरिक एकाग्रता गहरा करता है।',
    },
    benefits: {
      en: [
        'Stabilizes the spine effortlessly for extended pranayama and meditation.',
        'Encourages external hip mobility and gentle ankle/foot awareness.',
        'Redirects circulation gently toward the abdominal and pelvic regions.',
        'Fosters emotional calm, steadiness, and grounded stillness.',
      ],
      te: [
        'దీర్ఘ ప్రాణాయామం మరియు ధ్యానం కోసం వెన్నెముకను సులభంగా స్థిరపరుస్తుంది.',
        'తుంటి కీళ్ల చలనాన్ని మరియు చీలమండల సౌమ్య సాగుబాటును పెంపొందిస్తుంది.',
        'ఉదర మరియు కటి భాగాలకు రక్త ప్రసరణను సమతుల్యం చేస్తుంది.',
        'భావోద్వేగ ప్రశాంతత, స్థిరత్వం మరియు నిశ్చలతను కలిగిస్తుంది.',
      ],
      hi: [
        'लंबे प्राणायाम और ध्यान हेतु रीढ़ को सहज रूप से स्थिर रखता है।',
        'कूल्हों की गतिशीलता और टखनों की सौम्य लचक को बढ़ावा देता है।',
        'उदर व श्रोणि क्षेत्र में रक्त संचार को संतुलित करता है।',
        'भावनात्मक शांति, स्थिरता और गहरी निश्चलता जगाता है।',
      ],
    },
    howSteps: {
      en: [
        'Sit on a folded cotton blanket or firm cushion with both legs extended forward in Dandasana.',
        'Bend the right knee and draw the right heel close to the pelvis, placing the outer edge of the foot softly onto the left upper thigh crease (or tuck beneath the left shin for Sukhasana).',
        'For Ardha Padmasana, tuck the left foot comfortably beneath the right thigh. For full Padmasana (only if knees stay pain-free), lift the left foot onto the right thigh.',
        'Ground both sitting bones evenly, stack ears over shoulders and shoulders over hips, and rest hands softly on knees in Gyan Mudra.',
        'Breathe smoothly through the nose and alternate which leg is on top in the next session.',
      ],
      te: [
        'మడతపెట్టిన దుప్పటి లేదా కుషన్‌పై దండాసనంలో కాళ్లను ముందుకు చాచి కూర్చోండి.',
        'కుడి మోకాలిని వంచి మడమను కటి దగ్గరకు తెచ్చి, పాదం అంచును ఎడమ తొడపై సున్నితంగా ఉంచండి.',
        'అర్ధ పద్మాసనంలో ఎడమ పాదాన్ని కుడి తొడ కింద ఉంచండి. మోకాళ్లలో నొప్పి లేకుంటేనే పూర్తి పద్మాసనంలో ఎడమ పాదాన్ని కుడి తొడపై ఉంచండి.',
        'రెండు పిరుదుల ఎముకలను సమంగా నేలపై ఆనించి, భుజాలను వదులు చేసి చేతులను జ్ఞాన ముద్రలో మోకాళ్లపై ఉంచండి.',
        'ముక్కు ద్వారా మృదువుగా శ్వాసిస్తూ తదుపరి సాధనలో పైన ఉంచే కాలును మార్చండి.',
      ],
      hi: [
        'मुड़े हुए कंबल या कुशन पर दंडासन में दोनों पैर आगे फैलाकर बैठें।',
        'दायाँ घुटना मोड़कर एड़ी को श्रोणि के पास लाएँ और दायाँ पैर बाईं जांघ के ऊपरी हिस्से पर हल्के से रखें।',
        'अर्ध पद्मासन में बायाँ पैर दाईं जांघ के नीचे रखें। घुटनों में कोई दर्द न हो तभी पूर्ण पद्मासन में बायाँ पैर दाईं जांघ पर रखें।',
        'दोनों सीटिंग बोन्स को समान टिकाएँ, रीढ़ सीधी रखें और हाथ ज्ञान मुद्रा में घुटनों पर विश्राम दें।',
        'नाक से शांत श्वास लें और अगले अभ्यास में ऊपर वाले पैर को बदलें।',
      ],
    },
    bestTimeAndDuration: {
      en: 'Early morning or quiet evening before/during pranayama and meditation. Hold 2–15 minutes comfortably (start with Sukhasana if hips feel tight).',
      te: 'ఉదయం లేదా సాయంత్రం ప్రాణాయామం మరియు ధ్యానానికి ముందు/సమయంలో. 2–15 నిమిషాలు హాయిగా నిలపండి (తుంటి బిగుతుగా ఉంటే సుఖాసనంతో ప్రారంభించండి).',
      hi: 'प्रातः या शांत संध्या में प्राणायाम व ध्यान के समय। आराम से 2–15 मिनट रुकें (कूल्हे जकड़े हों तो सुखासन से शुरुआत करें)।',
    },
    whoAndPrecautions: {
      en: 'Great for healthy hips and knees. Never force a knee toward the floor — stop immediately if you feel knee twisting or sharp pain; choose Sukhasana or chair sitting with knee injuries, severe sciatica, or advanced arthritis.',
      te: 'ఆరోగ్యకరమైన తుంటి మరియు మోకాళ్లు ఉన్నవారికి ఉత్తమం. మోకాలిని బలవంతంగా నేలపైకి నెట్టకండి — నొప్పి అనిపిస్తే వెంటనే ఆపండి; మోకాలి గాయాలు, తీవ్ర సయాటికా లేదా ఆర్థరైటిస్ ఉంటే సుఖాసనం లేదా కుర్చీని ఉపయోగించండి.',
      hi: 'स्वस्थ कूल्हों व घुटनों वालों के लिए उत्तम। घुटने को ज़मीन की ओर ज़बरदस्ती न दबाएँ — खिंचाव या दर्द होने पर तुरंत रुकें; घुटने की चोट, गंभीर साइटिका या आर्थराइटिस में सुखासन या कुर्सी चुनें।',
    },
  },

  // 5. Supine Asana
  {
    id: 'setu-bandhasana',
    category: 'asanas',
    postureType: 'supine',
    name: {
      en: 'Setu Bandhasana (Bridge Pose)',
      te: 'సేతు బంధాసనం (వంతెన ఆసనం)',
      hi: 'सेतु बंधासन (ब्रिज पोज़)',
    },
    sanskritName: 'सेतु बंधासन',
    difficulty: { en: 'Beginner · Gentle Backbend', te: 'ప్రారంభ స్థాయి · సౌమ్య వెనుక వంపు', hi: 'शुरुआती स्तर · सौम्य बैकबेंड' },
    imageKey: 'supine-setu-bandha',
    alignmentCue: {
      en: 'Keep knees aligned directly over ankles (hip-width apart), press evenly through heels, keep thighs parallel, and maintain natural space between chin and chest without turning the head.',
      te: 'మోకాళ్లను చీలమండలపై సరిగ్గా ఉంచి (తుంటి వెడల్పున), మడమలను నేలపై సమంగా నొక్కుతూ తల తిప్పకుండా మెడకు సహజ దూరం ఉంచండి.',
      hi: 'घुटनों को ठीक टखनों के ऊपर (कूल्हे जितनी दूरी पर) रखें, एड़ियों से समान दबाव दें और बिना सिर घुमाए गर्दन में स्वाभाविक स्थान बनाए रखें।',
    },
    what: {
      en: 'Setu Bandhasana is an accessible supine backbend that strengthens the glutes, hamstrings, and spinal extensors while opening the chest, shoulders, and hip flexors.',
      te: 'సేతు బంధాసనం వెల్లకిలా పడుకుని చేసే సులభమైన వెనుక వంపు ఆసనం. ఇది పిరుదులు, తొడల వెనుక భాగం మరియు వెన్నెముకను బలపరుస్తూ ఛాతీ మరియు భుజాలను తెరుస్తుంది.',
      hi: 'सेतु बंधासन पीठ के बल किया जाने वाला एक सहज बैकबेंड है जो ग्लूट्स, हैमस्ट्रिंग और रीढ़ को मजबूत करते हुए छाती, कंधों व हिप-फ्लेक्सर्स को खोलता है।',
    },
    whySummary: {
      en: 'Counteracts prolonged sitting posture, strengthens lower-back support muscles, stimulates gentle thyroid circulation, and eases mild stress and fatigue.',
      te: 'ఎక్కువసేపు కూర్చునే భంగిమ ప్రభావాన్ని తగ్గించి, నడుము మద్దతు కండరాలను బలపరిచి, ఒత్తిడి మరియు అలసటను తగ్గిస్తుంది.',
      hi: 'लंबे समय तक बैठने के प्रभाव को संतुलित करता है, कमर के सहायक अंगों को मजबूत बनाता है तथा हल्के तनाव व थकान से राहत देता है।',
    },
    benefits: {
      en: [
        'Strengthens glutes, hamstrings, and spinal stabilizers to support lower-back health.',
        'Opens tight hip flexors, chest wall, and rounded front shoulders.',
        'Gently encourages calmer breathing and reduces mild evening anxiety.',
        'Easily modified into a restorative pose by placing a yoga block beneath the sacrum.',
      ],
      te: [
        'నడుము ఆరోగ్యం కోసం పిరుదులు, తొడల వెనుక భాగం మరియు వెన్నెముక కండరాలను బలపరుస్తుంది.',
        'బిగుసుకున్న తుంటి ముందు భాగం, ఛాతీ మరియు వంగిన భుజాలను తెరుస్తుంది.',
        'శ్వాసను ప్రశాంతపరిచి సాయంత్రం వేళ కలిగే తేలికపాటి ఆందోళనను తగ్గిస్తుంది.',
        'నడుము కింద యోగ బ్లాక్ ఉంచి విశ్రాంతి భంగిమగా కూడా సులభంగా మార్చుకోవచ్చు.',
      ],
      hi: [
        'कमर स्वास्थ्य के लिए ग्लूट्स, हैमस्ट्रिंग और रीढ़ की सहायक मांसपेशियों को मजबूत करता है।',
        'जकड़े हिप-फ्लेक्सर्स, छाती और झुके हुए कंधों को खोलता है।',
        'श्वास को शांत कर शाम की हल्की बेचैनी घटाता है।',
        'सैक्रम के नीचे योग ब्लॉक रखकर इसे आरामदायक रेस्टोरेटिव आसन भी बनाया जा सकता है।',
      ],
    },
    howSteps: {
      en: [
        'Lie flat on your back (supine) on a yoga mat with knees bent and feet placed flat, hip-width apart near your sitting bones.',
        'Extend both arms along the sides of your torso with palms facing downward and shoulders grounded softly.',
        'Inhale deeply; pressing evenly through both heels and inner feet, smoothly lift your tailbone, hips, and lower/mid spine upward.',
        'Keep thighs parallel (imagine lightly holding a soft cushion between them) and avoid flaring knees outward.',
        'Hold gently for 5–8 slow breaths, keeping your gaze strictly upward; exhale slowly to roll the spine down vertebra by vertebra.',
      ],
      te: [
        'యోగ మ్యాట్‌పై వెల్లకిలా పడుకుని మోకాళ్లను వంచి, పాదాలను పిరుదుల దగ్గర తుంటి వెడల్పున నేలపై స్థిరంగా ఉంచండి.',
        'రెండు చేతులను శరీరానికి పక్కన అరచేతులు కిందికి ఉండేలా ఉంచి భుజాలను నేలపై విశ్రాంతినివ్వండి.',
        'లోతుగా శ్వాస తీసుకుంటూ, మడమలను నేలపై సమంగా నొక్కి కటిని మరియు వెన్నెముకను మెల్లగా పైకి ఎత్తండి.',
        'తొడలను సమాంతరంగా ఉంచండి; మోకాళ్లు బయటకు వెళ్లకుండా చూసుకోండి.',
        'తల తిప్పకుండా పైకి చూస్తూ 5–8 నెమ్మదైన శ్వాసలు నిలపండి; నిచ్ఛ్వాసతో వెన్నెముకను ఒక్కో పూసలా మెల్లగా కిందికి దించండి.',
      ],
      hi: [
        'योग मैट पर पीठ के बल लेटें, घुटने मोड़ें और पैर नितंबों के पास कूल्हे जितनी दूरी पर सीधे टिकाएँ।',
        'दोनों भुजाओं को शरीर के बगल में हथेलियाँ नीचे करके रखें और कंधे ज़मीन पर टिकाएँ।',
        'गहरी श्वास लेते हुए एड़ियों से समान दबाव डालकर कूल्हों और पीठ को धीरे-धीरे ऊपर उठाएँ।',
        'जांघों को समानांतर रखें और घुटनों को बाहर की ओर न फैलने दें।',
        'सिर घुमाए बिना ऊपर देखते हुए 5–8 धीमी श्वास रुकें; फिर रेचन के साथ रीढ़ को धीरे-धीरे नीचे उतारें।',
      ],
    },
    bestTimeAndDuration: {
      en: 'Morning or evening on an empty stomach, ideally toward the end of your asana flow before Shavasana. Hold 20–40 seconds, 2–3 gentle rounds.',
      te: 'ఉదయం లేదా సాయంత్రం ఖాళీ కడుపుతో, శవాసనానికి ముందు. ఒక్కో రౌండ్ 20–40 సెకన్లు చొప్పున 2–3 సౌమ్య రౌండ్లు చేయండి.',
      hi: 'सुबह या शाम खाली पेट, शवासन से पहले के भाग में। प्रत्येक चक्र 20–40 सेकंड के 2–3 सौम्य चक्र करें।',
    },
    whoAndPrecautions: {
      en: 'Helpful for desk workers, gentle postnatal recovery (with clearance), and mild fatigue. Never turn your head sideways while hips are lifted. Avoid high lifts with acute neck injury, severe lumbar disc herniation, or supine positioning after the first trimester of pregnancy.',
      te: 'డెస్క్ ఉద్యోగులు మరియు తేలికపాటి అలసటకు ఉపయోగకరం. కటి పైకి ఎత్తినప్పుడు తలను ఎప్పుడూ పక్కకు తిప్పకండి. తీవ్ర మెడ గాయం, తీవ్ర డిస్క్ సమస్య లేదా గర్భధారణ మొదటి త్రైమాసికం తర్వాత వెల్లకిలా ఎత్తే భంగిమలను నివారించండి.',
      hi: 'डेस्क कर्मियों व हल्की थकान में लाभकारी। कूल्हे उठे होने पर सिर कभी दाएँ-बाएँ न घुमाएँ। गंभीर गर्दन की चोट, तीव्र स्लिप डिस्क या पहली तिमाही के बाद गर्भावस्था में ऊँचे उठाव से बचें।',
    },
  },

  // 6. Prone Asana
  {
    id: 'bhujangasana',
    category: 'asanas',
    postureType: 'prone',
    name: {
      en: 'Bhujangasana (Cobra Pose)',
      te: 'భుజంగాసనం (నాగ ఆసనం)',
      hi: 'भुजंगासन (कोबरा पोज़)',
    },
    sanskritName: 'भुजंगासन',
    difficulty: { en: 'Beginner · Foundational Backbend', te: 'ప్రారంభ స్థాయి · ప్రాథమిక వెనుక వంపు', hi: 'शुरुआती स्तर · आधारभूत बैकबेंड' },
    imageKey: 'prone-bhujangasana',
    alignmentCue: {
      en: 'Ground tops of feet and pubic bone gently into the mat, keep elbows tucked near ribs with a soft bend, draw shoulders down away from ears, and lengthen the back of the neck.',
      te: 'పాదాల పైభాగాన్ని మరియు కటి ముందు భాగాన్ని మ్యాట్‌పై ఆనించి, మోచేతులను పక్కటెముకలకు దగ్గరగా ఉంచి, భుజాలను చెవుల నుండి దూరంగా కిందికి ఉంచండి.',
      hi: 'पैरों के ऊपरी हिस्से और पेल्विस को मैट पर टिकाएँ, कोहनियाँ पसलियों के पास हल्की मुड़ी रखें, कंधे कानों से दूर नीचे रखें और गर्दन लंबी बनाए रखें।',
    },
    what: {
      en: 'Bhujangasana is a classical prone heart-opening backbend that builds spinal extension strength, opens the anterior chest wall, and gently invigorates abdominal organs.',
      te: 'భుజంగాసనం బోర్లా పడుకుని చేసే సంప్రదాయ ఛాతీ తెరిచే వెనుక వంపు ఆసనం. ఇది వెన్నెముక బలాన్ని పెంచి ఉదర అవయవాలను చైతన్యపరుస్తుంది.',
      hi: 'भुजंगासन पेट के बल किया जाने वाला शास्त्रीय हृदय-विस्तारक बैकबेंड है जो रीढ़ की शक्ति बढ़ाता है और उदर अंगों को ऊर्जावान बनाता है।',
    },
    whySummary: {
      en: 'Strengthens deep back muscles, counteracts forward-hunching desk posture, expands lung capacity, and boosts gentle daytime vitality.',
      te: 'లోతైన వీపు కండరాలను బలపరిచి, ముందుకు వంగే భంగిమను సరిచేసి, ఊపిరితిత్తుల సామర్థ్యాన్ని మరియు దైనందిన ఉత్సాహాన్ని పెంచుతుంది.',
      hi: 'पीठ की गहरी मांसपेशियों को मजबूत करता है, झुकी हुई मुद्रा को सुधारता है, फेफड़ों की क्षमता और दैनिक स्फूर्ति बढ़ाता है।',
    },
    benefits: {
      en: [
        'Tones the erector spinae muscles along the full length of the spine.',
        'Opens the chest and shoulders to encourage fuller thoracic breathing.',
        'Gently stretches abdominal muscles and massages digestive organs.',
        'Helps relieve mild upper-back stiffness and midday sluggishness.',
      ],
      te: [
        'వెన్నెముక పొడవునా ఉండే మద్దతు కండరాలను బలపరుస్తుంది.',
        'పూర్తి స్థాయి శ్వాస కోసం ఛాతీ మరియు భుజాలను విస్తరిస్తుంది.',
        'ఉదర కండరాలను సున్నితంగా సాగదీసి జీర్ణ అవయవాలకు మసాజ్ ఇస్తుంది.',
        'పై వీపు బిగుతు మరియు మధ్యాహ్నపు అలసటను తగ్గించడంలో సహాయపడుతుంది.',
      ],
      hi: [
        'रीढ़ की संपूर्ण लंबाई की सहायक मांसपेशियों को मजबूत करता है।',
        'गहरी श्वास के लिए छाती और कंधों को खोलता है।',
        'पेट की मांसपेशियों को हल्का खींचता है और पाचन अंगों को सक्रिय करता है।',
        'ऊपरी पीठ की हल्की जकड़न और सुस्ती दूर करने में सहायक है।',
      ],
    },
    howSteps: {
      en: [
        'Lie flat on your belly (prone) with legs extended straight back, hip-width apart, and tops of the feet pressing softly down.',
        'Place palms flat on the mat beneath your shoulders with fingers pointing forward and elbows tucked gently against your ribs.',
        'Press the pubic bone lightly into the floor to protect the lower back and softly engage your thighs and glutes.',
        'Inhale smoothly and peel your forehead, chin, and upper chest forward and up using back strength rather than pushing hard into your hands.',
        'Keep elbows slightly bent, draw shoulders back away from ears, gaze gently forward, and hold for 3–5 slow breaths before lowering smoothly on an exhale.',
      ],
      te: [
        'బోర్లా పడుకుని కాళ్లను వెనక్కి నిటారుగా చాచి, పాదాల పైభాగాన్ని మ్యాట్‌పై సున్నితంగా ఆనించండి.',
        'అరచేతులను భుజాల కింద నేలపై ఉంచి, మోచేతులను పక్కటెముకలకు దగ్గరగా ఉంచండి.',
        'నడుము రక్షణ కోసం కటి ముందు భాగాన్ని నేలకు మృదువుగా నొక్కి, తొడలను సున్నితంగా దృఢంగా ఉంచండి.',
        'చేతులపై ఎక్కువ బరువు పెట్టకుండా వీపు బలంతోనే శ్వాస తీసుకుంటూ తల మరియు ఛాతీని మెల్లగా ముందుకు, పైకి ఎత్తండి.',
        'మోచేతులను కొద్దిగా వంచి భుజాలను చెవుల నుండి దూరంగా ఉంచి 3–5 నెమ్మదైన శ్వాసలు నిలపండి; నిచ్ఛ్వాసతో మెల్లగా కిందికి రండి.',
      ],
      hi: [
        'पेट के बल सीधे लेटें, पैर पीछे फैलाएँ और पंजों का ऊपरी भाग मैट पर हल्के टिकाएँ।',
        'हथेलियाँ कंधों के ठीक नीचे रखें और कोहनियाँ पसलियों के पास समेटकर रखें।',
        'कमर की सुरक्षा हेतु पेल्विस को हल्के से फर्श की ओर टिकाएँ व जांघें सक्रिय करें।',
        'हाथों पर ज़ोर देने के बजाय पीठ की शक्ति से श्वास लेते हुए सिर व छाती धीरे-धीरे आगे व ऊपर उठाएँ।',
        'कोहनियाँ हल्की मुड़ी रखें, कंधे कानों से दूर खींचें और 3–5 धीमी श्वास रुककर रेचन के साथ नीचे लौटें।',
      ],
    },
    bestTimeAndDuration: {
      en: 'Early morning on an empty stomach (also step 7 of Surya Namaskara). Hold 15–30 seconds per round for 2–3 smooth rounds, followed by Balasana.',
      te: 'ఉదయం ఖాళీ కడుపుతో (సూర్య నమస్కారంలో 7వ దశ). ఒక్కో రౌండ్ 15–30 సెకన్లు చొప్పున 2–3 రౌండ్లు చేసి తర్వాత బాలాసనం చేయండి.',
      hi: 'प्रातः खाली पेट (सूर्य नमस्कार का 7वाँ चरण)। प्रत्येक चक्र 15–30 सेकंड के 2–3 सहज चक्र करें, तत्पश्चात बालासन करें।',
    },
    whoAndPrecautions: {
      en: 'Beneficial for mild back stiffness and sedentary posture. Lift only to a low, pain-free Baby Cobra if your lower back feels compressed. Strictly avoid deep prone backbends during pregnancy, recent abdominal surgery, hernia, or acute lumbar disc injury.',
      te: 'తేలికపాటి వీపు బిగుతుకు మరియు కూర్చునే పని చేసే వారికి లాభకరం. నడుములో ఒత్తిడి అనిపిస్తే చిన్న బేబీ కోబ్రా వరకే ఎత్తండి. గర్భధారణ, ఇటీవలి ఉదర శస్త్రచికిత్స, హెర్నియా లేదా తీవ్ర డిస్క్ గాయంలో బోర్లా వెనుక వంపులను నివారించండి.',
      hi: 'हल्की पीठ जकड़न व डेस्क मुद्रा में लाभकारी। कमर में दबाव लगे तो केवल लो कोबरा तक ही उठें। गर्भावस्था, हाल की पेट की सर्जरी, हर्निया या तीव्र स्लिप डिस्क में पेट के बल गहरे बैकबेंड न करें।',
    },
  },
];

export function getPoseGuideCategoryMeta(category: PoseGuideCategory): PoseGuideCategoryMeta {
  return (
    POSE_GUIDE_CATEGORIES.find((c) => c.id === category) || POSE_GUIDE_CATEGORIES[0]
  );
}

export function getAsanaPostureTypeMeta(type: AsanaPostureType): AsanaPostureTypeMeta {
  return (
    ASANA_POSTURE_TYPES.find((t) => t.id === type) || ASANA_POSTURE_TYPES[0]
  );
}

export function getPoseGuideItems(
  category?: PoseGuideCategory,
  postureType?: AsanaPostureType
): PoseGuideEntry[] {
  return POSE_GUIDE_ITEMS.filter((item) => {
    if (category && item.category !== category) return false;
    if (category === 'asanas' && postureType && item.postureType !== postureType) {
      return false;
    }
    return true;
  });
}

export function findPoseGuideItem(id?: string): PoseGuideEntry | undefined {
  if (!id) return undefined;
  return POSE_GUIDE_ITEMS.find((item) => item.id === id);
}

export { pickList, pickText };
export type { LanguageCode, LocalizedList, LocalizedText };
