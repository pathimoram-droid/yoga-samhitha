import { LanguageCode } from './i18n';
import { LocalizedList, LocalizedText, pickText } from './lifeStageData';
import type { DiagramKey } from '../components/TherapyDiagrams';

export type TherapyTabId = 'conditions' | 'goals' | 'allied';

export interface TherapyTabMeta {
  id: TherapyTabId;
  label: LocalizedText;
  description: LocalizedText;
}

export const THERAPY_TABS: TherapyTabMeta[] = [
  {
    id: 'conditions',
    label: {
      en: 'Health Conditions & Therapy',
      te: 'ఆరోగ్య సమస్యలు & యోగ చికిత్స',
      hi: 'स्वास्थ्य समस्याएँ एवं चिकित्सा',
    },
    description: {
      en: 'Structured 5-step yoga therapy guides covering blood pressure, stress, diabetes, respiratory, digestive, spine, joint, hormonal, and neurological wellness.',
      te: 'రక్తపోటు, ఒత్తిడి, మధుమేహం, శ్వాసకోశ, జీర్ణ, వెన్నెముక, కీళ్లు, హార్మోన్ మరియు నాడీ ఆరోగ్యానికి 5-దశల యోగ చికిత్సా మార్గదర్శకాలు.',
      hi: 'रक्तचाप, तनाव, मधुमेह, श्वसन, पाचन, रीढ़, जोड़, हार्मोन एवं तंत्रिका स्वास्थ्य हेतु 5-चरणीय योग चिकित्सा मार्गदर्शिकाएँ।',
    },
  },
  {
    id: 'goals',
    label: {
      en: 'Specialized Yoga & Wellness Goals',
      te: 'ప్రత్యేక యోగ & ఆరోగ్య లక్ష్యాలు',
      hi: 'विशेष योग एवं स्वास्थ्य लक्ष्य',
    },
    description: {
      en: 'Targeted programs for pranayama, meditation, Yoga Nidra, beginners, weight management, women’s life stages, toning, face yoga, and Surya Namaskara.',
      te: 'ప్రాణాయామం, ధ్యానం, యోగ నిద్ర, బిగినర్స్, బరువు నిర్వహణ, మహిళల దశలు, టోనింగ్, ఫేస్ యోగ మరియు సూర్య నమస్కారాలు.',
      hi: 'प्राणायाम, ध्यान, योग निद्रा, शुरुआती योग, वज़न प्रबंधन, महिला स्वास्थ्य, टोनिंग, फेस योग एवं सूर्य नमस्कार।',
    },
  },
  {
    id: 'allied',
    label: {
      en: 'Allied Fitness & Lifestyle Support',
      te: 'సహాయక ఫిట్‌నెస్ & జీవనశైలి మద్దతు',
      hi: 'सहायक फिटनेस एवं जीवनशैली सहयोग',
    },
    description: {
      en: 'Complementary movement, physiotherapy, strength coaching, clinical nutrition, and counselling disciplines supporting holistic living.',
      te: 'జుంబా, ఫిజియోథెరపీ, ఫిట్‌నెస్ కోచింగ్, ఆహార నిపుణులు మరియు మానసిక కౌన్సెలింగ్ మార్గదర్శకాలు.',
      hi: 'ज़ुम्बा, फ़िज़ियोथेरेपी, फिटनेस कोचिंग, आहार विशेषज्ञ एवं मनोवैज्ञानिक परामर्श मार्गदर्शन।',
    },
  },
];

export interface PranayamaStepItem {
  name: LocalizedText;
  diagram: DiagramKey;
  what: LocalizedText;
  why: LocalizedText;
  how: LocalizedText;
  when: LocalizedText;
  whoAndPrecautions: LocalizedText;
}

export interface MudraStepItem {
  name: LocalizedText;
  diagram: DiagramKey;
  what: LocalizedText;
  why: LocalizedText;
  how: LocalizedText;
  duration: LocalizedText;
  precautions: LocalizedText;
}

export interface AsanaStepItem {
  name: LocalizedText;
  diagram: DiagramKey;
  what: LocalizedText;
  why: LocalizedText;
  how: LocalizedText;
  when?: LocalizedText;
  precautions: LocalizedText;
}

export interface FiveStepContent {
  step1Overview: LocalizedText;
  step2Pranayamas: PranayamaStepItem[];
  step2ContraindicationNote?: LocalizedText;
  step3Mudras: MudraStepItem[];
  step4Asanas: AsanaStepItem[];
  step4SafetyNote?: LocalizedText;
  step5Relaxation: LocalizedText;
  step5LifestyleTips: LocalizedList;
}

export interface TherapyTopic {
  id: string;
  index: number;
  tab: TherapyTabId;
  title: LocalizedText;
  shortDesc: LocalizedText;
  hasBmiCalculator?: boolean;
  /** True when the full 5-step batch content has been populated */
  isComplete?: boolean;
  /** Links to rich legacy record inside diseasesData.ts if applicable */
  legacyDiseaseId?: string;
  content?: FiveStepContent;
}

// =========================================================================
// COMPLETE 5-STEP CONTENT: YOGA FOR BP (BLOOD PRESSURE)
// =========================================================================
const HIGH_BP_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'High Blood Pressure (Hypertension) occurs when blood flows against artery walls with elevated force, often driven by chronic stress, sympathetic nervous system overactivity, and sedentary habits. Therapeutic yoga activates the parasympathetic nervous system, lowers cortisol, and gently improves vascular elasticity.',
    te: 'అధిక రక్తపోటు (హైపర్‌టెన్షన్) అంటే రక్తం ధమనుల గోడలపై అధిక ఒత్తిడితో ప్రవహించే స్థితి. దీర్ఘకాలిక ఒత్తిడి, నాడీ వ్యవస్థ అతి చురుకుదనం మరియు శారీరక శ్రమ లేకపోవడం దీనికి ప్రధాన కారణాలు. యోగ చికిత్స పారాసింపథెటిక్ నాడీ వ్యవస్థను ఉత్తేజపరిచి, కార్టిసాల్‌ను తగ్గించి, రక్తనాళాల స్థితిస్థాపకతను మృదువుగా మెరుగుపరుస్తుంది.',
    hi: 'उच्च रक्तचाप (हाइपरटेंशन) तब होता है जब रक्त धमनियों की दीवारों पर सामान्य से अधिक दबाव डालता है। दीर्घकालिक तनाव, तंत्रिका तंत्र की अतिसक्रियता और निष्क्रिय दिनचर्या इसके प्रमुख कारण हैं। योग चिकित्सा पैरासिम्पेथेटिक तंत्र को सक्रिय करती है, कॉर्टिसोल घटाती है और रक्तवाहिनियों की लोच सुधारती है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Chandra Bhedana (Left Nostril Breathing)',
        te: '1) చంద్ర భేదన (ఎడమ నాసికా శ్వాస)',
        hi: '1) चंद्र भेदन (बाईं नासिका श्वसन)',
      },
      diagram: 'chandra-bhedana',
      what: {
        en: 'Inhaling exclusively through the left nostril (Ida Nadi) and exhaling through the right.',
        te: 'ఎడమ నాసికా రంధ్రం (ఇడా నాడి) ద్వారా మాత్రమే శ్వాస తీసుకుని, కుడి నాసికా రంధ్రం ద్వారా వదలడం.',
        hi: 'केवल बाईं नासिका (इड़ा नाड़ी) से श्वास लेकर दाईं नासिका से छोड़ने का अभ्यास।',
      },
      why: {
        en: 'Cools the body, calms the sympathetic nervous system, and lowers systolic/diastolic pressure.',
        te: 'శరీరాన్ని చల్లబరిచి, సింపథెటిక్ నాడీ వ్యవస్థను శాంతపరిచి, సిస్టోలిక్ మరియు డయాస్టోలిక్ రక్తపోటును తగ్గిస్తుంది.',
        hi: 'शरीर को शीतलता प्रदान कर तनाव तंत्र को शांत करता है और रक्तचाप संतुलित करने में सहायक है।',
      },
      how: {
        en: 'Close right nostril with right thumb, inhale slowly through left (4 counts), close left with ring finger, exhale slowly through right (6–8 counts) for 10 rounds.',
        te: 'కుడి బొటనవేలుతో కుడి ముక్కును మూసి, ఎడమ ముక్కుతో 4 కౌంట్లు నెమ్మదిగా శ్వాస తీసుకోండి. ఉంగరపు వేలుతో ఎడమ ముక్కును మూసి కుడి ముక్కుతో 6–8 కౌంట్లు వదలండి (10 రౌండ్లు).',
        hi: 'दाएँ अंगूठे से दाईं नासिका बंद कर बाएँ से 4 गिनती श्वास लें, फिर अनामिका से बाईं बंद कर दाएँ से 6–8 गिनती धीरे-धीरे छोड़ें (10 चक्र)।',
      },
      when: {
        en: 'Morning or evening on an empty stomach.',
        te: 'ఉదయం లేదా సాయంత్రం ఖాళీ కడుపుతో.',
        hi: 'प्रातः या संध्या खाली पेट।',
      },
      whoAndPrecautions: {
        en: 'Ideal for high BP and stress; avoid if you have severe low BP, active cold/sinus congestion, or asthma triggered by cold air.',
        te: 'అధిక బీపీ & ఒత్తిడికి అత్యుత్తమం. తీవ్రమైన లో-బీపీ, జలుబు/సైనస్ లేదా చలి వల్ల పెరిగే ఆస్తమా ఉన్నవారు నివారించండి.',
        hi: 'उच्च रक्तचाप व तनाव के लिए उत्तम। अत्यधिक कम बीपी, ज़ुकाम/साइनस या ठंड से बढ़ने वाले अस्थमा में न करें।',
      },
    },
    {
      name: {
        en: '2) Anulom Vilom (Alternate Nostril Breathing)',
        te: '2) అనులోమ విలోమ (నాడీ శోధన ప్రాణాయామం)',
        hi: '2) अनुलोम विलोम (नाड़ी शोधन प्राणायाम)',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Balanced alternate breathing without breath retention (Kumbhaka).',
        te: 'శ్వాసను ఆపకుండా (కుంభకం లేకుండా) రెండు నాసికా రంధ్రాల మధ్య చేసే సమతుల్య శ్వాస.',
        hi: 'बिना श्वास रोके (कुंभक रहित) दोनों नासिकाओं से बारी-बारी किया जाने वाला संतुलित श्वसन।',
      },
      why: {
        en: 'Harmonizes brain hemispheres and steadies heart rate.',
        te: 'మెదడులోని రెండు అర్ధగోళాలను సమన్వయం చేసి హృదయ స్పందనను స్థిరపరుస్తుంది.',
        hi: 'मस्तिष्क के दोनों भागों में संतुलन लाता है और हृदय गति स्थिर करता है।',
      },
      how: {
        en: 'Alternate left-in / right-out and right-in / left-out smoothly for 5–10 minutes.',
        te: 'ఎడమ-లోపలికి / కుడి-బయటకు, కుడి-లోపలికి / ఎడమ-బయటకు 5–10 నిమిషాల పాటు నెమ్మదిగా సాధన చేయండి.',
        hi: 'बाएँ से अंदर–दाएँ से बाहर, फिर दाएँ से अंदर–बाएँ से बाहर 5–10 मिनट सहजता से करें।',
      },
      when: {
        en: 'Twice daily before meals.',
        te: 'రోజుకు రెండుసార్లు భోజనానికి ముందు.',
        hi: 'प्रतिदिन दो बार भोजन से पूर्व।',
      },
      whoAndPrecautions: {
        en: 'Safe for everyone; strictly avoid holding the breath (Kumbhaka) if you have hypertension.',
        te: 'అందరికీ సురక్షితం. అధిక బీపీ ఉన్నవారు శ్వాసను బంధించకూడదు (కుంభకం వద్దు).',
        hi: 'सभी के लिए सुरक्षित। उच्च रक्तचाप में श्वास रोकना (कुंभक) पूर्णतः वर्जित रखें।',
      },
    },
    {
      name: {
        en: '3) Bhramari Pranayama (Humming Bee Breath)',
        te: '3) భ్రామరీ ప్రాణాయామం',
        hi: '3) भ्रामरी प्राणायाम',
      },
      diagram: 'bhramari',
      what: {
        en: 'Gentle exhalation producing a steady humming vibration.',
        te: 'శ్వాస వదులుతూ మృదువైన తుమ్మెద ఝుంకారం (హమ్మింగ్) చేసే ప్రశాంత శ్వాస.',
        hi: 'धीमे उच्छ्वास के साथ कोमल भौंरे जैसी गुंजन ध्वनि उत्पन्न करने का अभ्यास।',
      },
      why: {
        en: 'Stimulates the vagus nerve and releases mental tension immediately.',
        te: 'వేగస్ నాడిని ఉత్తేజపరిచి మానసిక ఒత్తిడిని తక్షణమే తగ్గిస్తుంది.',
        hi: 'वेगस तंत्रिका को शांत कर मानसिक तनाव तुरंत कम करने में सहायक।',
      },
      how: {
        en: 'Close ears gently with thumbs, place fingers softly over closed eyes, inhale deeply, and hum smoothly on exhalation for 5–7 rounds.',
        te: 'బొటనవేళ్లతో చెవులను మృదువుగా మూసి, వేళ్లను కనురెప్పలపై తేలికగా ఉంచి, లోతుగా శ్వాసించి వదులుతూ 5–7 సార్లు హమ్మింగ్ చేయండి.',
        hi: 'अंगूठों से कान कोमलता से बंद करें, उँगलियाँ बंद आँखों पर हल्के रखें, गहरी श्वास लेकर 5–7 बार सहज गुंजन के साथ छोड़ें।',
      },
      when: {
        en: 'Anytime stress rises or before sleep.',
        te: 'ఒత్తిడి అనిపించినప్పుడల్లా లేదా నిద్రకు ముందు.',
        hi: 'जब भी तनाव बढ़े या सोने से पहले।',
      },
      whoAndPrecautions: {
        en: 'Avoid lying flat while doing this if dizzy; do not press hard on eyeballs or ears.',
        te: 'తల తిరుగుతుంటే పడుకుని చేయవద్దు. కనుగుడ్లపై లేదా చెవులపై గట్టిగా ఒత్తవద్దు.',
        hi: 'चक्कर आने पर लेटकर न करें; आँखों या कानों पर अधिक दबाव न डालें।',
      },
    },
  ],
  step2ContraindicationNote: {
    en: 'Strict Contraindication Note for BP: Strictly avoid Kapalbhati, Bhastrika, and Surya Bhedana as rapid breathing and breath retention spike blood pressure.',
    te: 'బీపీకి కఠిన హెచ్చరిక: కపాలభాతి, భస్త్రికా మరియు సూర్య భేదన ప్రాణాయామాలను ఖచ్చితంగా నివారించండి — వేగవంతమైన శ్వాస మరియు కుంభకం రక్తపోటును పెంచుతాయి.',
    hi: 'बीपी हेतु सख्त सावधानी: कपालभाति, भस्त्रिका और सूर्य भेदन से पूर्णतः बचें, क्योंकि तेज़ श्वसन एवं श्वास रोकना रक्तचाप को अचानक बढ़ा सकता है।',
  },
  step3Mudras: [
    {
      name: {
        en: '1) Apana Vayu Mudra (Hridaya Mudra)',
        te: '1) అపాన వాయు ముద్ర (హృదయ ముద్ర)',
        hi: '1) अपान वायु मुद्रा (हृदय मुद्रा)',
      },
      diagram: 'apana-vayu-mudra',
      what: {
        en: 'Index finger tip touches the base of the thumb, while the tips of the middle and ring fingers touch the tip of the thumb; little finger stays straight.',
        te: 'చూపుడు వేలు కొనను బొటనవేలు మొదలులో ఉంచి, మధ్య మరియు ఉంగరపు వేళ్ల కొనలను బొటనవేలు కొనకు తాకించడం; చిటికెన వేలు నిటారుగా ఉంచాలి.',
        hi: 'तर्जनी का सिरा अंगूठे के आधार पर रखें तथा मध्यमा व अनामिका के सिरों को अंगूठे के सिरे से मिलाएँ; कनिष्ठा सीधी रखें।',
      },
      why: {
        en: 'Known as the heart-calming mudra, it regulates blood pressure and reduces palpitations.',
        te: 'హృదయ శాంతి ముద్రగా ప్రసిద్ధి చెందింది — రక్తపోటును నియంత్రించి గుండె దడను తగ్గిస్తుంది.',
        hi: 'हृदय को शांत करने वाली मुद्रा के रूप में प्रसिद्ध; रक्तचाप संतुलित करने व धड़कन शांत करने में सहायक।',
      },
      how: {
        en: 'Practice with both hands resting on thighs while seated comfortably.',
        te: 'సౌకర్యవంతంగా కూర్చుని రెండు చేతులను తొడలపై ఉంచి సాధన చేయండి.',
        hi: 'सुविधापूर्वक बैठकर दोनों हाथों को जांघों पर टिकाकर अभ्यास करें।',
      },
      duration: {
        en: '15 minutes twice daily',
        te: 'రోజుకు రెండుసార్లు 15 నిమిషాలు',
        hi: 'प्रतिदिन दो बार 15 मिनट',
      },
      precautions: {
        en: 'Practice gently without straining fingers.',
        te: 'వేళ్లపై ఎక్కువ ఒత్తిడి లేకుండా మృదువుగా పట్టుకోండి.',
        hi: 'उँगलियों पर तनाव डाले बिना कोमलता से धारण करें।',
      },
    },
    {
      name: {
        en: '2) Gyan / Chin Mudra',
        te: '2) జ్ఞాన / చిన్ ముద్ర',
        hi: '2) ज्ञान / चिन मुद्रा',
      },
      diagram: 'gyan-mudra',
      what: {
        en: 'Tip of index finger gently touches tip of thumb with other three fingers relaxed and straight.',
        te: 'చూపుడు వేలు కొనను బొటనవేలు కొనకు మృదువుగా తాకించి మిగిలిన మూడు వేళ్లను విశ్రాంతిగా ఉంచడం.',
        hi: 'तर्जनी और अंगूठे के सिरों को कोमलता से मिलाकर शेष तीन उँगलियाँ सहज सीधी रखना।',
      },
      why: {
        en: 'Induces mental stillness and lowers stress-induced BP spikes.',
        te: 'మానసిక స్థిరత్వాన్ని పెంచి ఒత్తిడి వల్ల కలిగే బీపీ హెచ్చుతగ్గులను తగ్గిస్తుంది.',
        hi: 'मानसिक शांति प्रदान करती है और तनाव-जनित बीपी बढ़ने से बचाव में सहायक है।',
      },
      how: {
        en: 'Rest palms facing upward on knees during pranayama or quiet seated rest.',
        te: 'ప్రాణాయామం లేదా ధ్యాన సమయంలో అరచేతులు పైకి చూసేలా మోకాళ్లపై ఉంచండి.',
        hi: 'प्राणायाम अथवा ध्यान के दौरान हथेलियाँ ऊपर की ओर रखकर घुटनों पर टिकाएँ।',
      },
      duration: {
        en: '15–20 minutes during pranayama or meditation',
        te: 'ప్రాణాయామం లేదా ధ్యానంలో 15–20 నిమిషాలు',
        hi: 'प्राणायाम या ध्यान के दौरान 15–20 मिनट',
      },
      precautions: {
        en: 'Keep wrists and shoulders completely relaxed.',
        te: 'మణికట్లు మరియు భుజాలను పూర్తిగా విశ్రాంతిగా ఉంచండి.',
        hi: 'कलाइयों और कंधों को पूर्णतः शिथिल रखें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Sukhasana / Vajrasana (Seated Grounding Postures)',
        te: '1) సుఖాసనం / వజ్రాసనం (స్థిర ఆసనాలు)',
        hi: '1) सुखासन / वज्रासन (स्थिर बैठक आसन)',
      },
      diagram: 'sukhasana',
      what: {
        en: 'Upright cross-legged or kneeling seat.',
        te: 'నిటారుగా కాళ్లు మడిచి కూర్చునే సుఖాసనం లేదా మోకాళ్లపై కూర్చునే వజ్రాసనం.',
        hi: 'सीधी रीढ़ के साथ पालथी या घुटनों के बल बैठने की स्थिर मुद्रा।',
      },
      why: {
        en: 'Encourages steady diaphragmatic breathing and mental calm.',
        te: 'స్థిరమైన ఉదర శ్వాస మరియు మానసిక ప్రశాంతతను ప్రోత్సహిస్తుంది.',
        hi: 'नियमित उदर श्वसन एवं मानसिक शांति को प्रोत्साहित करता है।',
      },
      how: {
        en: 'Sit tall with spine straight, shoulders relaxed, hands in Apana Vayu Mudra for 3–5 minutes.',
        te: 'వెన్నెముక నిటారుగా, భుజాలు విశ్రాంతిగా ఉంచి, అపాన వాయు ముద్రలో 3–5 నిమిషాలు కూర్చోండి.',
        hi: 'रीढ़ सीधी और कंधे ढीले रखकर अपान वायु मुद्रा में 3–5 मिनट बैठें।',
      },
      precautions: {
        en: 'Use a cushion under hips or chair if knees hurt.',
        te: 'మోకాళ్ల నొప్పి ఉంటే నడుము కింద దిండు లేదా కుర్చీ ఉపయోగించండి.',
        hi: 'घुटनों में दर्द होने पर कूल्हों के नीचे कुशन या कुर्सी का उपयोग करें।',
      },
    },
    {
      name: {
        en: '2) Marjaryasana–Bitilasana (Gentle Cat–Cow Stretch)',
        te: '2) మార్జారీ–బితిలాసనం (క్యాట్–కౌ స్ట్రెచ్)',
        hi: '2) मार्जारी–बितिलासन (कैट–काऊ स्ट्रेच)',
      },
      diagram: 'cat-cow',
      what: {
        en: 'Slow spinal flexion and extension synchronized with breath.',
        te: 'శ్వాసతో సమన్వయం చేస్తూ నెమ్మదిగా వెన్నెముకను వంచి మరియు విస్తరించే కదలిక.',
        hi: 'श्वास के साथ रीढ़ को धीरे-धीरे मोड़ने एवं फैलाने का सौम्य अभ्यास।',
      },
      why: {
        en: 'Releases upper-back and neck tension without raising heart rate.',
        te: 'గుండె వేగాన్ని పెంచకుండా పై వీపు మరియు మెడ ఒత్తిడిని తగ్గిస్తుంది.',
        hi: 'हृदय गति बढ़ाए बिना ऊपरी पीठ व गर्दन का तनाव मुक्त करता है।',
      },
      how: {
        en: 'On hands and knees, inhale looking slightly forward, exhale rounding the spine gently for 6–8 slow rounds.',
        te: 'చేతులు మరియు మోకాళ్లపై నిలబడి, శ్వాస తీసుకుంటూ కొద్దిగా ముందుకు చూడండి; వదులుతూ వీపును మృదువుగా గుండ్రంగా వంచండి (6–8 రౌండ్లు).',
        hi: 'हाथों व घुटनों के बल आकर श्वास लेते समय हल्का आगे देखें और छोड़ते हुए पीठ को कोमलता से गोल करें (6–8 चक्र)।',
      },
      precautions: {
        en: 'Pad knees if sensitive; move slowly.',
        te: 'మోకాళ్లు సున్నితంగా ఉంటే మెత్తటి దుప్పటి ఉంచండి; చాలా నెమ్మదిగా కదలండి.',
        hi: 'घुटनों की सुरक्षा हेतु नरम चटाई रखें; गति धीमी रखें।',
      },
    },
    {
      name: {
        en: '3) Balasana (Supported Child’s Pose)',
        te: '3) బాలాసనం (ఆధారిత శిశు భంగిమ)',
        hi: '3) बालासन (समर्थित शिशु मुद्रा)',
      },
      diagram: 'balasana',
      what: {
        en: 'Forward resting pose with forehead supported on a folded blanket or pillow.',
        te: 'నుదురు మడిచిన దుప్పటి లేదా దిండుపై విశ్రాంతి తీసుకునేలా ముందుకు వంగే భంగిమ.',
        hi: 'माथे को मुड़े कंबल या तकिये पर टिकाकर की जाने वाली शांत विश्राम मुद्रा।',
      },
      why: {
        en: 'Signals safety to the nervous system and rests the heart.',
        te: 'నాడీ వ్యవస్థకు భద్రత సంకేతం పంపి హృదయానికి విశ్రాంతినిస్తుంది.',
        hi: 'तंत्रिका तंत्र को शांत कर हृदय को गहरा आराम प्रदान करता है।',
      },
      how: {
        en: 'Kneel, sit back toward heels, fold forward resting forehead on a cushion so the head is not lower than the heart; hold 1–2 minutes.',
        te: 'మోకాళ్లపై మడమల వైపు కూర్చుని, తల గుండె స్థాయి కంటే కిందకు వెళ్లకుండా నుదుటి కింద దిండు ఉంచి 1–2 నిమిషాలు విశ్రాంతి తీసుకోండి.',
        hi: 'एड़ियों पर बैठकर आगे झुकें और माथे के नीचे तकिया रखें ताकि सिर हृदय से नीचे न जाए; 1–2 मिनट रुकें।',
      },
      precautions: {
        en: 'Keep head elevated on a bolster/pillow so blood does not rush to the head; avoid with severe knee injury.',
        te: 'తలపై రక్త ప్రసరణ ఒత్తిడి పడకుండా దిండు ఎత్తుగా ఉంచండి. తీవ్ర మోకాళ్ల గాయం ఉంటే నివారించండి.',
        hi: 'रक्त का दबाव सिर पर न आए इसके लिए तकिया रखें; गंभीर घुटने की चोट में न करें।',
      },
    },
    {
      name: {
        en: '4) Viparita Karani (Gentle Legs-Up-the-Wall — Mild Elevation)',
        te: '4) విపరీత కరణి (గోడపై కాళ్లు ఉంచే సౌమ్య విశ్రాంతి)',
        hi: '4) विपरीत करणी (दीवार के सहारे पैर उठाना)',
      },
      diagram: 'viparita-karani',
      what: {
        en: 'Resting supine with legs resting vertically on a wall.',
        te: 'వెల్లకిలా పడుకుని కాళ్లను గోడకు ఆనించి మృదువుగా పైకి ఉంచే విశ్రాంతి భంగిమ.',
        hi: 'पीठ के बल लेटकर पैरों को दीवार के सहारे ऊपर टिकाने की सौम्य मुद्रा।',
      },
      why: {
        en: 'Enhances venous return and deeply relaxes the cardiovascular system.',
        te: 'రక్త ప్రసరణను సులభతరం చేసి హృదయ నాళ వ్యవస్థకు గాఢ విశ్రాంతినిస్తుంది.',
        hi: 'रक्त वापसी को सहज बनाता है और हृदय-संचार तंत्र को गहरा विश्राम देता है।',
      },
      how: {
        en: 'Lie on back with hips 6–8 inches from the wall, legs resting comfortably upward for 5–8 minutes.',
        te: 'గోడకు 6–8 అంగుళాల దూరంలో నడుము ఉంచి, కాళ్లను గోడపై సౌకర్యంగా 5–8 నిమిషాలు ఆనించి విశ్రాంతి తీసుకోండి.',
        hi: 'कूल्हों को दीवार से 6–8 इंच दूर रखकर 5–8 मिनट पैरों को आराम से ऊपर टिकाएँ।',
      },
      precautions: {
        en: 'Avoid if you have glaucoma, severe uncontrolled BP, or neck strain; exit slowly by rolling to the side.',
        te: 'గ్లాకోమా, తీవ్ర అనియంత్రిత బీపీ లేదా మెడ నొప్పి ఉన్నవారు నివారించండి; పక్కకు తిరిగి నెమ్మదిగా లేవండి.',
        hi: 'ग्लूकोमा, अत्यधिक अनियंत्रित बीपी या गर्दन दर्द में न करें; करवट लेकर धीरे उठें।',
      },
    },
  ],
  step4SafetyNote: {
    en: 'Asana Safety Note: Avoid deep inversions (Sirsasana, Sarvangasana) and prolonged breath-holding postures.',
    te: 'ఆసన భద్రతా సూచన: తీవ్రమైన తలకిందులు ఆసనాలు (శీర్షాసనం, సర్వాంగాసనం) మరియు ఎక్కువ సేపు శ్వాస ఆపే భంగిమలను నివారించండి.',
    hi: 'आसन सुरक्षा सूचना: गहरे उल्टे आसनों (शीर्षासन, सर्वांगासन) तथा लंबे समय तक श्वास रोकने वाले अभ्यासों से बचें।',
  },
  step5Relaxation: {
    en: '10-minute Shavasana (Corpse Pose) with slow abdominal breathing and body-scan awareness (Yoga Nidra style).',
    te: 'నెమ్మదైన ఉదర శ్వాస మరియు శరీర పరిశీలన అవగాహనతో (యోగ నిద్ర శైలి) 10 నిమిషాల శవాసనం సాధన చేయండి.',
    hi: 'धीमे उदर श्वसन और शरीर के अंग-निरीक्षण (योग निद्रा शैली) के साथ 10 मिनट शवासन का अभ्यास करें।',
  },
  step5LifestyleTips: {
    en: [
      'Reduce refined table salt and processed snacks.',
      'Include potassium-rich foods such as banana, tender coconut water, and fresh leafy greens.',
      'Maintain a fixed sleep schedule and enjoy a calm 20-minute evening walk.',
      'Continue prescribed BP medication and always consult your physician before modifying dosages.',
    ],
    te: [
      'శుద్ధి చేసిన ఉప్పు మరియు ప్రాసెస్ చేసిన స్నాక్స్ వినియోగాన్ని తగ్గించండి.',
      'అరటిపండు, కొబ్బరి నీరు మరియు తాజా ఆకుకూరల వంటి పొటాషియం సమృద్ధ ఆహారాన్ని చేర్చుకోండి.',
      'నిర్దిష్ట నిద్ర సమయాన్ని పాటిస్తూ సాయంత్రం 20 నిమిషాల ప్రశాంత నడక చేయండి.',
      'డాక్టర్ సూచించిన బీపీ మందులను కొనసాగించి, మోతాదు మార్పులకు ముందు వైద్యుడిని సంప్రదించండి.',
    ],
    hi: [
      'रिफाइंड नमक और पैकेटबंद तले-भुने खाद्य पदार्थों का सेवन कम करें।',
      'केला, नारियल पानी और ताज़ी हरी पत्तेदार सब्ज़ियों जैसे पोटैशियम युक्त आहार लें।',
      'नियमित निद्रा समय अपनाएँ और संध्या को 20 मिनट शांत टहलने की आदत डालें।',
      'निर्धारित बीपी दवा नियमित जारी रखें और खुराक में बदलाव से पूर्व चिकित्सक से परामर्श लें।',
    ],
  },
};

// =========================================================================
// COMPLETE 5-STEP CONTENT: BATCH 1 (8 TAB 1 HEALTH CONDITIONS)
// =========================================================================

const STRESS_RELIEF_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Chronic mental stress keeps the body locked in "fight-or-flight" mode, raising cortisol and muscle tension. Yogic breathwork and restorative postures activate the vagus nerve and restore emotional equilibrium.',
    te: 'దీర్ఘకాలిక మానసిక ఒత్తిడి శరీరాన్ని నిరంతరం "ఫైట్-ఆర్-ఫ్లైట్" స్థితిలో ఉంచి, కార్టిసాల్ మరియు కండరాల ఉద్రిక్తతను పెంచుతుంది. యోగ శ్వాస సాధనలు మరియు విశ్రాంతి భంగిమలు వేగస్ నాడిని ఉత్తేజపరిచి భావోద్వేగ సమతుల్యతను పునరుద్ధరిస్తాయి.',
    hi: 'दीर्घकालिक मानसिक तनाव शरीर को लगातार "फाइट-ऑर-फ्लाइट" अवस्था में रखकर कॉर्टिसोल और मांसपेशियों का खिंचाव बढ़ाता है। योगिक श्वसन और विश्रामकारी आसन वेगस तंत्रिका को सक्रिय कर भावनात्मक संतुलन लौटाते हैं।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Nadi Shodhana (Alternate Nostril Breathing)',
        te: '1) నాడీ శోధన ప్రాణాయామం (ప్రత్యామ్నాయ నాసికా శ్వాస)',
        hi: '1) नाड़ी शोधन प्राणायाम (वैकल्पिक नासिका श्वसन)',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Slow alternate nostril breathing without retention.',
        te: 'శ్వాసను ఆపకుండా (కుంభకం లేకుండా) రెండు నాసికా రంధ్రాల ద్వారా నెమ్మదిగా చేసే శ్వాస.',
        hi: 'बिना श्वास रोके (कुंभक रहित) दोनों नासिकाओं से बारी-बारी किया जाने वाला धीमा श्वसन।',
      },
      why: {
        en: 'Balances left and right brain hemispheres and calms racing thoughts.',
        te: 'మెదడులోని ఎడమ, కుడి అర్ధగోళాలను సమతుల్యం చేసి అతి ఆలోచనలను శాంతపరుస్తుంది.',
        hi: 'मस्तिष्क के बाएँ व दाएँ भाग में संतुलन लाकर तेज़ विचारों को शांत करता है।',
      },
      how: {
        en: 'Inhale left (4 counts), exhale right (6 counts), inhale right (4 counts), exhale left (6 counts) for 8–10 minutes.',
        te: 'ఎడమ ముక్కుతో 4 కౌంట్లు శ్వాస తీసుకుని కుడి ముక్కుతో 6 కౌంట్లు వదలండి; కుడి ముక్కుతో 4 కౌంట్లు తీసుకుని ఎడమ ముక్కుతో 6 కౌంట్లు వదలండి. 8–10 నిమిషాలు చేయండి.',
        hi: 'बाईं से 4 गिनती श्वास लें, दाईं से 6 गिनती छोड़ें; दाईं से 4 गिनती लें, बाईं से 6 गिनती छोड़ें। 8–10 मिनट अभ्यास करें।',
      },
      when: {
        en: 'Morning or after work.',
        te: 'ఉదయం లేదా పని తర్వాత సాయంత్రం.',
        hi: 'प्रातः या कार्य के बाद संध्या में।',
      },
      whoAndPrecautions: {
        en: 'Safe for all; keep breath smooth without strain.',
        te: 'అందరికీ సురక్షితం; ఒత్తిడి లేకుండా శ్వాసను మృదువుగా ఉంచండి.',
        hi: 'सभी के लिए सुरक्षित; बिना ज़ोर लगाए श्वास को सहज रखें।',
      },
    },
    {
      name: {
        en: '2) Bhramari Pranayama (Humming Bee Breath)',
        te: '2) భ్రామరీ ప్రాణాయామం (తుమ్మెద ఝుంకార శ్వాస)',
        hi: '2) भ्रामरी प्राणायाम (गुंजन श्वसन)',
      },
      diagram: 'bhramari',
      what: {
        en: 'Gentle humming sound on exhalation with ears softly closed.',
        te: 'చెవులను మృదువుగా మూసి, శ్వాస వదులుతూ హమ్మింగ్ (ఝుంకార) శబ్దం చేయడం.',
        hi: 'कानों को कोमलता से बंद कर उच्छ्वास के साथ मधुर गुंजन ध्वनि उत्पन्न करना।',
      },
      why: {
        en: 'Instantly quiets mental chatter and lowers stress hormones.',
        te: 'మానసిక అలజడిని తక్షణమే తగ్గించి ఒత్తిడి హార్మోన్లను నియంత్రిస్తుంది.',
        hi: 'मानसिक कोलाहल तुरंत शांत करता है और तनाव हार्मोन कम करता है।',
      },
      how: {
        en: 'Practice 7–9 slow rounds on an empty stomach.',
        te: 'ఖాళీ కడుపుతో 7–9 నెమ్మదైన రౌండ్లు సాధన చేయండి.',
        hi: 'खाली पेट 7–9 धीमे चक्रों का अभ्यास करें।',
      },
      when: {
        en: 'Morning, evening, or before sleep when feeling tense.',
        te: 'ఉదయం, సాయంత్రం లేదా ఒత్తిడి అనిపించినప్పుడు నిద్రకు ముందు.',
        hi: 'प्रातः, संध्या या तनाव महसूस होने पर सोने से पूर्व।',
      },
      whoAndPrecautions: {
        en: 'Avoid pressing hard on eyes or ears.',
        te: 'కళ్లపై లేదా చెవులపై గట్టిగా ఒత్తవద్దు.',
        hi: 'आँखों या कानों पर अधिक दबाव न डालें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Gyan / Chin Mudra',
        te: '1) జ్ఞాన / చిన్ ముద్ర',
        hi: '1) ज्ञान / चिन मुद्रा',
      },
      diagram: 'gyan-mudra',
      what: {
        en: 'Index fingertip touches thumb tip while other fingers remain extended.',
        te: 'చూపుడు వేలు కొన బొటనవేలు కొనను తాకుతూ, మిగిలిన వేళ్లు నిటారుగా ఉంటాయి.',
        hi: 'तर्जनी का सिरा अंगूठे के सिरे को छूता है और शेष उँगलियाँ सीधी रहती हैं।',
      },
      why: {
        en: 'Promotes mental clarity and inner stillness.',
        te: 'మానసిక స్పష్టత మరియు అంతర్గత ప్రశాంతతను పెంచుతుంది.',
        hi: 'मानसिक स्पष्टता एवं आंतरिक स्थिरता बढ़ाती है।',
      },
      how: {
        en: 'Rest palms gently upward on thighs or knees during quiet sitting.',
        te: 'ప్రశాంతంగా కూర్చుని అరచేతులను పైకి చూసేలా తొడలు లేదా మోకాళ్లపై ఉంచండి.',
        hi: 'शांत बैठकर हथेलियों को ऊपर की ओर जांघों या घुटनों पर टिकाएँ।',
      },
      duration: {
        en: '15 minutes during meditation.',
        te: 'ధ్యాన సమయంలో 15 నిమిషాలు.',
        hi: 'ध्यान के दौरान 15 मिनट।',
      },
      precautions: {
        en: 'Keep fingers and shoulders relaxed without pressing tightly.',
        te: 'వేళ్లను గట్టిగా నొక్కకుండా భుజాలను విశ్రాంతిగా ఉంచండి.',
        hi: 'उँगलियों पर दबाव डाले बिना कंधे शिथिल रखें।',
      },
    },
    {
      name: {
        en: '2) Hakini Mudra',
        te: '2) హాకినీ ముద్ర',
        hi: '2) हाकिनी मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'All five fingertips of both hands touch each other gently in front of the chest.',
        te: 'రెండు చేతుల ఐదు వేళ్ల కొనలను ఛాతీ ముందు మృదువుగా ఒకదానికొకటి తాకించడం.',
        hi: 'दोनों हाथों की पाँचों उँगलियों के सिरों को छाती के सामने कोमलता से मिलाना।',
      },
      why: {
        en: 'Harmonizes focus and relieves mental overwhelm.',
        te: 'ఏకాగ్రతను సమన్వయం చేసి మానసిక భారాన్ని తగ్గిస్తుంది.',
        hi: 'एकाग्रता को संतुलित कर मानसिक उलझन एवं थकान कम करती है।',
      },
      how: {
        en: 'Hold lightly at heart level while breathing slowly through the nose.',
        te: 'హృదయ స్థాయిలో వేళ్లను తేలికగా పట్టుకుని ముక్కు ద్వారా నెమ్మదిగా శ్వాసించండి.',
        hi: 'हृदय स्तर पर हल्के से धारण कर नाक से धीमी श्वास लें।',
      },
      duration: {
        en: '5–10 minutes anytime.',
        te: 'ఎప్పుడైనా 5–10 నిమిషాలు.',
        hi: 'किसी भी समय 5–10 मिनट।',
      },
      precautions: {
        en: 'Keep elbows soft and wrists free of tension.',
        te: 'మోచేతులు మరియు మణికట్లను ఒత్తిడి లేకుండా ఉంచండి.',
        hi: 'कोहनियाँ एवं कलाइयाँ तनावमुक्त रखें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Balasana (Child’s Pose)',
        te: '1) బాలాసనం (శిశు భంగిమ)',
        hi: '1) बालासन (शिशु मुद्रा)',
      },
      diagram: 'balasana',
      what: {
        en: 'Kneeling forward fold resting forehead on a mat or cushion.',
        te: 'మోకాళ్లపై ముందుకు వంగి నుదుటిని మ్యాట్ లేదా దిండుపై విశ్రాంతిగా ఉంచడం.',
        hi: 'घुटनों के बल आगे झुककर माथे को चटाई या कुशन पर टिकाने की मुद्रा।',
      },
      why: {
        en: 'Releases back, shoulder, and mental tension.',
        te: 'వీపు, భుజాలు మరియు మానసిక ఉద్రిక్తతను తగ్గిస్తుంది.',
        hi: 'पीठ, कंधों एवं मानसिक तनाव को मुक्त करता है।',
      },
      how: {
        en: 'Hold 1–2 minutes breathing deeply into the back ribs.',
        te: 'వీపు పక్కటెముకల్లోకి లోతుగా శ్వాసిస్తూ 1–2 నిమిషాలు ఉండండి.',
        hi: 'पीठ की पसलियों में गहरी श्वास भरते हुए 1–2 मिनट रुकें।',
      },
      precautions: {
        en: 'Use a pillow under hips or forehead if knees or neck feel tight.',
        te: 'మోకాళ్లు లేదా మెడ బిగుతుగా ఉంటే తుంటి లేదా నుదుటి కింద దిండు ఉంచండి.',
        hi: 'घुटनों या गर्दन में जकड़न हो तो कूल्हों या माथे के नीचे तकिया रखें।',
      },
    },
    {
      name: {
        en: '2) Marjaryasana–Bitilasana (Cat–Cow Flow)',
        te: '2) మార్జారీ–బితిలాసనం (క్యాట్–కౌ ఫ్లో)',
        hi: '2) मार्जारी–बितिलासन (कैट–काऊ फ्लो)',
      },
      diagram: 'cat-cow',
      what: {
        en: 'Gentle rhythmic spinal movement synchronized with breath.',
        te: 'శ్వాసతో సమన్వయం చేస్తూ చేసే మృదువైన లయబద్ధ వెన్నెముక కదలిక.',
        hi: 'श्वास के साथ तालमेल बनाकर की जाने वाली लयबद्ध रीढ़ की गति।',
      },
      why: {
        en: 'Melts stress stored along the spine.',
        te: 'వెన్నెముక పొడవునా పేరుకున్న ఒత్తిడిని కరిగిస్తుంది.',
        hi: 'रीढ़ के आसपास जमा तनाव को पिघलाकर राहत देता है।',
      },
      how: {
        en: 'Move through 8 slow breath-linked rounds.',
        te: 'శ్వాసతో కలిపి 8 నెమ్మదైన రౌండ్లు చేయండి.',
        hi: 'श्वास के साथ 8 धीमे चक्र करें।',
      },
      precautions: {
        en: 'Move gently if wrist discomfort exists.',
        te: 'మణికట్టు అసౌకర్యం ఉంటే చాలా మృదువుగా కదలండి.',
        hi: 'कलाई में असुविधा होने पर कोमलता से अभ्यास करें।',
      },
    },
    {
      name: {
        en: '3) Viparita Karani (Legs-Up-the-Wall)',
        te: '3) విపరీత కరణి (గోడపై కాళ్లు ఉంచే భంగిమ)',
        hi: '3) विपरीत करणी (दीवार के सहारे पैर उठाना)',
      },
      diagram: 'viparita-karani',
      what: {
        en: 'Supine resting posture with legs elevated vertically on a wall.',
        te: 'వెల్లకిలా పడుకుని కాళ్లను గోడకు ఆనించి నిలువుగా ఉంచే విశ్రాంతి భంగిమ.',
        hi: 'पीठ के बल लेटकर पैरों को दीवार के सहारे ऊपर रखने की विश्राम मुद्रा।',
      },
      why: {
        en: 'Calms nervous exhaustion and refreshes tired legs.',
        te: 'నాడీ అలసటను శాంతపరిచి అలసిన కాళ్లకు తాజాదనాన్ని ఇస్తుంది.',
        hi: 'तंत्रिका थकान को शांत कर थके पैरों को तरोताज़ा करता है।',
      },
      how: {
        en: 'Hold peacefully for 5–10 minutes.',
        te: '5–10 నిమిషాలు ప్రశాంతంగా విశ్రాంతి తీసుకోండి.',
        hi: '5–10 मिनट शांत भाव से बने रहें।',
      },
      precautions: {
        en: 'Avoid with uncontrolled high BP or glaucoma.',
        te: 'అనియంత్రిత అధిక బీపీ లేదా గ్లాకోమా ఉన్నవారు నివారించండి.',
        hi: 'अनियंत्रित उच्च बीपी अथवा ग्लूकोमा में न करें।',
      },
    },
  ],
  step5Relaxation: {
    en: '15-minute guided Yoga Nidra or Shavasana with soft attention on slow exhalations.',
    te: 'నెమ్మదైన ఉచ్ఛ్వాస నిశ్వాసాలపై అవగాహనతో 15 నిమిషాల గైడెడ్ యోగ నిద్ర లేదా శవాసనం సాధన చేయండి.',
    hi: 'धीमे उच्छ्वास पर कोमल सजगता के साथ 15 मिनट निर्देशित योग निद्रा या शवासन करें।',
  },
  step5LifestyleTips: {
    en: [
      'Limit screen exposure at least 1 hour before sleep.',
      'Avoid excess caffeine after 4 PM.',
      'Spend 15 minutes outdoors in nature daily.',
    ],
    te: [
      'నిద్రకు కనీసం 1 గంట ముందు స్క్రీన్ (ఫోన్/టీవీ) వాడకాన్ని తగ్గించండి.',
      'సాయంత్రం 4 గంటల తర్వాత అధిక కెఫిన్ (టీ/కాఫీ) నివారించండి.',
      'ప్రతిరోజూ ప్రకృతిలో బహిరంగ ప్రదేశంలో కనీసం 15 నిమిషాలు గడపండి.',
    ],
    hi: [
      'सोने से कम से कम 1 घंटा पहले स्क्रीन का उपयोग सीमित करें।',
      'शाम 4 बजे के बाद अधिक कैफीन (चाय/कॉफ़ी) लेने से बचें।',
      'प्रतिदिन कम से कम 15 मिनट प्रकृति के बीच खुले वातावरण में बिताएँ।',
    ],
  },
};

const HYPERTENSION_HEART_HEALTH_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Combines gentle cardiovascular conditioning with deep nervous-system relaxation to support healthy arterial pressure, steady heart rhythm, and improved circulation without cardiac strain.',
    te: 'గుండెపై ఎలాంటి ఒత్తిడి లేకుండా ఆరోగ్యకరమైన రక్తపోటు, స్థిరమైన హృదయ లయ మరియు మెరుగైన రక్త ప్రసరణ కోసం సౌమ్య హృదయ సంరక్షణ మరియు నాడీ వ్యవస్థ విశ్రాంతిని ఇది సమన్వయం చేస్తుంది.',
    hi: 'हृदय पर बिना दबाव डाले स्वस्थ रक्तचाप, स्थिर हृदय गति और बेहतर रक्तसंचार हेतु सौम्य हृदय-अनुकूल अभ्यास एवं गहरे तंत्रिका विश्राम का समन्वय।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Chandra Bhedana (Left Nostril Breathing)',
        te: '1) చంద్ర భేదన (ఎడమ నాసికా శ్వాస)',
        hi: '1) चंद्र भेदन (बाईं नासिका श्वसन)',
      },
      diagram: 'chandra-bhedana',
      what: {
        en: 'Inhale exclusively through the left nostril and exhale through the right nostril.',
        te: 'ఎడమ నాసికా రంధ్రం ద్వారా శ్వాస తీసుకుని కుడి నాసికా రంధ్రం ద్వారా వదలడం.',
        hi: 'केवल बाईं नासिका से श्वास लेकर दाईं नासिका से छोड़ना।',
      },
      why: {
        en: 'Cools excess internal heat and gently lowers blood pressure.',
        te: 'శరీరంలోని అధిక వేడిని చల్లబరిచి రక్తపోటును మృదువుగా తగ్గిస్తుంది.',
        hi: 'अतिरिक्त आंतरिक ऊष्मा को शांत कर रक्तचाप संतुलित करता है।',
      },
      how: {
        en: 'Practice 8–10 slow, unhurried rounds without retention.',
        te: 'కుంభకం లేకుండా 8–10 నెమ్మదైన రౌండ్లు సాధన చేయండి.',
        hi: 'बिना श्वास रोके 8–10 धीमे चक्र करें।',
      },
      when: {
        en: 'Morning or evening in a calm seated position.',
        te: 'ఉదయం లేదా సాయంత్రం ప్రశాంతంగా కూర్చుని.',
        hi: 'प्रातः या संध्या शांत बैठकर।',
      },
      whoAndPrecautions: {
        en: 'Avoid if prone to low BP or severe cold.',
        te: 'లో-బీపీ లేదా తీవ్ర జలుబు ఉన్నవారు నివారించండి.',
        hi: 'कम बीपी अथवा गंभीर ज़ुकाम में न करें।',
      },
    },
    {
      name: {
        en: '2) Sama Vritti (Equal Ratio Breath)',
        te: '2) సమ వృత్తి ప్రాణాయామం (సమాన నిష్పత్తి శ్వాస)',
        hi: '2) सम वृत्ति प्राणायाम (समान अनुपात श्वसन)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Inhaling and exhaling for equal counts (4:4 or 5:5) without holding.',
        te: 'శ్వాస ఆపకుండా సమాన సమయం (4:4 లేదా 5:5 కౌంట్లు) శ్వాస తీసుకోవడం మరియు వదలడం.',
        hi: 'बिना रोके समान गिनती (4:4 या 5:5) में श्वास लेना और छोड़ना।',
      },
      why: {
        en: 'Stabilizes heart rate variability and promotes steady cardiac calm.',
        te: 'హృదయ స్పందన వైవిధ్యాన్ని (HRV) స్థిరపరిచి గుండెకు ప్రశాంతతను ఇస్తుంది.',
        hi: 'हृदय गति परिवर्तनशीलता को स्थिर कर हृदय को शांति देता है।',
      },
      how: {
        en: 'Practice smoothly for 5 minutes twice daily.',
        te: 'రోజుకు రెండుసార్లు 5 నిమిషాల పాటు మృదువుగా సాధన చేయండి.',
        hi: 'प्रतिदिन दो बार 5 मिनट सहजता से करें।',
      },
      when: {
        en: 'Morning and evening before meals.',
        te: 'ఉదయం మరియు సాయంత్రం భోజనానికి ముందు.',
        hi: 'प्रातः एवं संध्या भोजन से पहले।',
      },
      whoAndPrecautions: {
        en: 'Never force lung capacity or retain breath.',
        te: 'ఊపిరితిత్తులపై ఒత్తిడి పెట్టవద్దు మరియు శ్వాసను బంధించవద్దు.',
        hi: 'फेफड़ों पर ज़ोर न डालें और श्वास बिल्कुल न रोकें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Apana Vayu Mudra (Hridaya Mudra)',
        te: '1) అపాన వాయు ముద్ర (హృదయ ముద్ర)',
        hi: '1) अपान वायु मुद्रा (हृदय मुद्रा)',
      },
      diagram: 'apana-vayu-mudra',
      what: {
        en: 'Index finger touches thumb base; middle and ring fingertips meet the thumb tip.',
        te: 'చూపుడు వేలు బొటనవేలు మొదలులో, మధ్య మరియు ఉంగరపు వేళ్ల కొనలు బొటనవేలు కొనకు తాకించాలి.',
        hi: 'तर्जनी अंगूठे के आधार पर तथा मध्यमा व अनामिका के सिरे अंगूठे के सिरे से मिलते हैं।',
      },
      why: {
        en: 'Directly supports cardiac calm and blood pressure regulation.',
        te: 'హృదయ ప్రశాంతతకు మరియు రక్తపోటు నియంత్రణకు నేరుగా తోడ్పడుతుంది.',
        hi: 'हृदय शांति और रक्तचाप संतुलन में सीधे सहायक है।',
      },
      how: {
        en: 'Sit upright with hands resting comfortably on thighs.',
        te: 'నిటారుగా కూర్చుని చేతులను తొడలపై సౌకర్యంగా ఉంచండి.',
        hi: 'सीधे बैठकर दोनों हाथों को जांघों पर आराम से टिकाएँ।',
      },
      duration: {
        en: '15 minutes twice daily.',
        te: 'రోజుకు రెండుసార్లు 15 నిమిషాలు.',
        hi: 'प्रतिदिन दो बार 15 मिनट।',
      },
      precautions: {
        en: 'Hold gently without tensing the fingers or forearms.',
        te: 'వేళ్లు లేదా ముంజేతులను బిగించకుండా మృదువుగా ఉంచండి.',
        hi: 'उँगलियों व हाथों में तनाव न रखें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Tadasana (Mountain Pose — Gentle Alignment)',
        te: '1) తాడాసనం (సౌమ్య నిలబడే భంగిమ)',
        hi: '1) ताड़ासन (सौम्य संरेखण)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Grounded upright standing posture with relaxed shoulders.',
        te: 'భుజాలు విశ్రాంతిగా ఉంచి స్థిరంగా నిటారుగా నిలబడే భంగిమ.',
        hi: 'कंधे शिथिल रखकर स्थिर सीधे खड़े होने की मुद्रा।',
      },
      why: {
        en: 'Improves posture and opens thoracic breathing space.',
        te: 'భంగిమను మెరుగుపరిచి ఛాతీలో శ్వాస స్థలాన్ని విస్తరిస్తుంది.',
        hi: 'शारीरिक मुद्रा सुधारता है और वक्षीय श्वसन का स्थान खोलता है।',
      },
      how: {
        en: 'Hold 30–60 seconds with slow, even breaths.',
        te: 'నెమ్మదైన సమతుల్య శ్వాసతో 30–60 సెకన్లు ఉండండి.',
        hi: 'धीमी समान श्वास के साथ 30–60 सेकंड रुकें।',
      },
      precautions: {
        en: 'Keep feet hip-width apart if balance feels unsteady.',
        te: 'సమతుల్యత తక్కువగా అనిపిస్తే పాదాలను నడుము వెడల్పులో ఉంచండి.',
        hi: 'संतुलन डगमगाने पर पैरों को कूल्हों की चौड़ाई में रखें।',
      },
    },
    {
      name: {
        en: '2) Setu Bandhasana (Supported Bridge Pose)',
        te: '2) సేతు బంధాసనం (ఆధారిత వంతెన భంగిమ)',
        hi: '2) सेतु बंधासन (समर्थित सेतु मुद्रा)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Gentle pelvic lift with a folded blanket or bolster under the sacrum.',
        te: 'నడుము (సేక్రమ్) కింద మడిచిన దుప్పటి లేదా దిండు ఉంచి చేసే మృదువైన తుంటి ఎత్తు భంగిమ.',
        hi: 'कमर के निचले हिस्से के नीचे मुड़ा कंबल या बोल्स्टर रखकर किया जाने वाला सौम्य उभार।',
      },
      why: {
        en: 'Opens the chest gently without straining the heart.',
        te: 'గుండెపై ఒత్తిడి లేకుండా ఛాతీని మృదువుగా తెరుస్తుంది.',
        hi: 'हृदय पर तनाव डाले बिना छाती को कोमलता से खोलता है।',
      },
      how: {
        en: 'Hold comfortably for 1–2 minutes breathing calmly.',
        te: 'ప్రశాంతంగా శ్వాసిస్తూ 1–2 నిమిషాలు విశ్రాంతిగా ఉండండి.',
        hi: 'शांत श्वास लेते हुए 1–2 मिनट बने रहें।',
      },
      precautions: {
        en: 'Avoid high backbends or neck pressure; keep chin neutral.',
        te: 'ఎక్కువ వెనుకకు వంగడం లేదా మెడపై ఒత్తిడి నివారించండి; గడ్డం సహజ స్థితిలో ఉంచండి.',
        hi: 'अधिक बैकबेंड या गर्दन पर दबाव न डालें; ठुड्डी सहज रखें।',
      },
    },
    {
      name: {
        en: '3) Supta Baddha Konasana (Supported Reclining Bound Angle)',
        te: '3) సుప్త బద్ధ కోణాసనం (ఆధారిత విశ్రాంతి భంగిమ)',
        hi: '3) सुप्त बद्ध कोणासन (समर्थित विश्राम मुद्रा)',
      },
      diagram: 'shavasana',
      what: {
        en: 'Lying back over a bolster with soles of feet together.',
        te: 'వీపు కింద దిండు ఉంచి పాదాల అడుగులను కలుపుకుని వెల్లకిలా విశ్రాంతి తీసుకోవడం.',
        hi: 'बोल्स्टर पर पीठ के बल लेटकर दोनों तलवों को मिलाने की मुद्रा।',
      },
      why: {
        en: 'Gently opens the chest and lowers cardiac workload.',
        te: 'ఛాతీని మృదువుగా విస్తరించి గుండెపై పనిభారాన్ని తగ్గిస్తుంది.',
        hi: 'छाती को कोमलता से खोलकर हृदय पर कार्यभार कम करता है।',
      },
      how: {
        en: 'Rest peacefully for 3–5 minutes.',
        te: '3–5 నిమిషాలు ప్రశాంతంగా విశ్రాంతి తీసుకోండి.',
        hi: '3–5 मिनट शांति से विश्राम करें।',
      },
      precautions: {
        en: 'Place cushions under outer knees for joint support.',
        te: 'కీళ్ల భద్రత కోసం బయటి మోకాళ్ల కింద దిండ్లు ఉంచండి.',
        hi: 'जोड़ों के सहारे हेतु घुटनों के बाहर तकिये रखें।',
      },
    },
  ],
  step5Relaxation: {
    en: '10-minute Shavasana with soft awareness on the heart center.',
    te: 'హృదయ కేంద్రంపై మృదువైన అవగాహనతో 10 నిమిషాల శవాసనం సాధన చేయండి.',
    hi: 'हृदय केंद्र पर कोमल सजगता के साथ 10 मिनट शवासन का अभ्यास करें।',
  },
  step5LifestyleTips: {
    en: [
      'Follow a heart-healthy diet low in refined salt and trans fats.',
      'Prioritize 7–8 hours of restful sleep every night.',
      'Never discontinue prescribed cardiac medications without medical advice.',
    ],
    te: [
      'శుద్ధి చేసిన ఉప్పు మరియు ట్రాన్స్ ఫ్యాట్స్ తక్కువగా ఉండే హృదయ హితకర ఆహారం తీసుకోండి.',
      'ప్రతి రాత్రి 7–8 గంటల గాఢ నిద్రకు ప్రాధాన్యత ఇవ్వండి.',
      'వైద్యుల సలహా లేకుండా సూచించిన గుండె సంబంధిత మందులను ఎప్పటికీ ఆపవద్దు.',
    ],
    hi: [
      'रिफाइंड नमक और ट्रांस फैट से कम हृदय-अनुकूल आहार लें।',
      'प्रतिदिन 7–8 घंटे की गहरी नींद को प्राथमिकता दें।',
      'चिकित्सीय सलाह के बिना निर्धारित हृदय दवाएँ कभी बंद न करें।',
    ],
  },
};

const DIABETES_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Diabetes management benefits from postures that gently massage abdominal organs (pancreas and liver), improve peripheral insulin sensitivity, and reduce stress-induced blood glucose spikes.',
    te: 'పొట్టలోని అవయవాలకు (క్లోమం మరియు కాలేయం) మృదువైన మసాజ్ అందించే భంగిమలు, ఇన్సులిన్ సున్నితత్వాన్ని మెరుగుపరచడం మరియు ఒత్తిడి వల్ల కలిగే రక్త చక్కెర పెరుగుదలను తగ్గించడం మధుమేహ నిర్వహణకు ఎంతో సహాయపడతాయి.',
    hi: 'उदर अंगों (अग्न्याशय एवं यकृत) की सौम्य मालिश करने वाले आसन, इंसुलिन संवेदनशीलता में सुधार और तनाव-जनित शर्करा वृद्धि में कमी मधुमेह प्रबंधन में सहायक होते हैं।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Kapalbhati (Gentle Frontal Brain Cleansing)',
        te: '1) కపాలభాతి (సౌమ్య శ్వాస శోధన)',
        hi: '1) कपालभाति (सौम्य उदर श्वसन क्रिया)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Passive inhalation with light, rhythmic abdominal exhalations.',
        te: 'సహజ ఉచ్ఛ్వాసంతో తేలికపాటి, లయబద్ధమైన ఉదర నిశ్వాసాలు.',
        hi: 'सहज अंतःश्वास के साथ हल्के, लयबद्ध उदर उच्छ्वास।',
      },
      why: {
        en: 'Stimulates abdominal circulation and metabolic efficiency.',
        te: 'ఉదర రక్త ప్రసరణను మరియు జీవక్రియ సామర్థ్యాన్ని ఉత్తేజపరుస్తుంది.',
        hi: 'उदर रक्तसंचार एवं चयापचय क्षमता को सक्रिय करता है।',
      },
      how: {
        en: '30–40 gentle strokes per round for 2–3 rounds on an empty stomach.',
        te: 'ఖాళీ కడుపుతో రౌండుకు 30–40 మృదువైన స్ట్రోకులు చొప్పున 2–3 రౌండ్లు చేయండి.',
        hi: 'खाली पेट प्रति चक्र 30–40 सौम्य आवृत्तियाँ, 2–3 चक्र करें।',
      },
      when: {
        en: 'Early morning on an empty stomach.',
        te: 'ఉదయాన్నే ఖాళీ కడుపుతో.',
        hi: 'प्रातःकाल खाली पेट।',
      },
      whoAndPrecautions: {
        en: 'Strictly avoid if you have uncontrolled high BP, heart disease, hernia, recent abdominal surgery, or pregnancy.',
        te: 'అనియంత్రిత అధిక బీపీ, గుండె జబ్బులు, హెర్నియా, ఇటీవలి పొట్ట శస్త్రచికిత్స లేదా గర్భధారణ ఉన్నవారు ఖచ్చితంగా నివారించండి.',
        hi: 'अनियंत्रित उच्च बीपी, हृदय रोग, हर्निया, हाल की उदर शल्यक्रिया अथवा गर्भावस्था में सख्ती से वर्जित रखें।',
      },
    },
    {
      name: {
        en: '2) Anulom Vilom (Alternate Nostril Breathing)',
        te: '2) అనులోమ విలోమ (నాడీ శోధన ప్రాణాయామం)',
        hi: '2) अनुलोम विलोम (नाड़ी शोधन प्राणायाम)',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Alternate nostril breathing without breath retention.',
        te: 'శ్వాస ఆపకుండా చేసే ప్రత్యామ్నాయ నాసికా శ్వాస.',
        hi: 'बिना श्वास रोके वैकल्पिक नासिका श्वसन।',
      },
      why: {
        en: 'Lowers cortisol, which directly helps stabilize blood sugar.',
        te: 'కార్టిసాల్‌ను తగ్గించి రక్తంలో చక్కెర స్థాయిలను స్థిరపరచడానికి నేరుగా సహాయపడుతుంది.',
        hi: 'कॉर्टिसोल घटाता है, जो रक्त शर्करा स्थिर रखने में सीधे सहायक है।',
      },
      how: {
        en: 'Practice calmly for 10 minutes morning and evening.',
        te: 'ఉదయం మరియు సాయంత్రం 10 నిమిషాల పాటు ప్రశాంతంగా చేయండి.',
        hi: 'प्रातः एवं संध्या 10 मिनट शांत भाव से करें।',
      },
      when: {
        en: 'Morning and evening before meals.',
        te: 'ఉదయం మరియు సాయంత్రం భోజనానికి ముందు.',
        hi: 'प्रातः और संध्या भोजन से पहले।',
      },
      whoAndPrecautions: {
        en: 'Safe for all; avoid retention if managing high BP.',
        te: 'అందరికీ సురక్షితం; అధిక బీపీ ఉంటే శ్వాసను బంధించవద్దు.',
        hi: 'सभी के लिए सुरक्षित; उच्च बीपी में श्वास न रोकें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Surya Mudra',
        te: '1) సూర్య ముద్ర',
        hi: '1) सूर्य मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Ring finger bent to touch the base of the thumb, pressed lightly by the thumb.',
        te: 'ఉంగరపు వేలును బొటనవేలు మొదలుకు మడిచి, బొటనవేలుతో తేలికగా నొక్కడం.',
        hi: 'अनामिका को अंगूठे के आधार पर मोड़कर अंगूठे से हल्के से दबाना।',
      },
      why: {
        en: 'Stimulates metabolic fire (Agni) and supports healthy glucose metabolism.',
        te: 'జీవక్రియ అగ్నిని (అగ్ని) ఉత్తేజపరిచి ఆరోగ్యకరమైన గ్లూకోజ్ జీవక్రియకు తోడ్పడుతుంది.',
        hi: 'पाचन अग्नि को सक्रिय कर स्वस्थ ग्लूकोज़ चयापचय में सहायक है।',
      },
      how: {
        en: 'Hold gently with both hands seated upright.',
        te: 'నిటారుగా కూర్చుని రెండు చేతులతో మృదువుగా పట్టుకోండి.',
        hi: 'सीधे बैठकर दोनों हाथों से कोमलता से धारण करें।',
      },
      duration: {
        en: '10–15 minutes in the morning.',
        te: 'ఉదయం 10–15 నిమిషాలు.',
        hi: 'प्रातः 10–15 मिनट।',
      },
      precautions: {
        en: 'Avoid in extreme summer heat or if underweight/dehydrated.',
        te: 'తీవ్రమైన ఎండ/వేడిలో లేదా తక్కువ బరువు/డీహైడ్రేషన్ ఉన్నప్పుడు నివారించండి.',
        hi: 'अत्यधिक गर्मी में अथवा कम वज़न व निर्जलीकरण की स्थिति में न करें।',
      },
    },
    {
      name: {
        en: '2) Apana Mudra',
        te: '2) అపాన ముద్ర',
        hi: '2) अपान मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Tips of middle and ring fingers touch the tip of the thumb.',
        te: 'మధ్య మరియు ఉంగరపు వేళ్ల కొనలను బొటనవేలు కొనకు తాకించడం.',
        hi: 'मध्यमा एवं अनामिका के सिरों को अंगूठे के सिरे से मिलाना।',
      },
      why: {
        en: 'Aids digestion and healthy elimination.',
        te: 'జీర్ణక్రియ మరియు మల విసర్జన సజావుగా జరిగేందుకు తోడ్పడుతుంది.',
        hi: 'पाचन एवं शरीर की शुद्धि क्रिया में सहायक है।',
      },
      how: {
        en: 'Rest palms upward on knees during seated breath practice.',
        te: 'కూర్చున్న శ్వాస సాధన సమయంలో అరచేతులను పైకి చూసేలా మోకాళ్లపై ఉంచండి.',
        hi: 'बैठकर हथेलियाँ ऊपर रखते हुए घुटनों पर टिकाएँ।',
      },
      duration: {
        en: '15 minutes daily.',
        te: 'రోజుకు 15 నిమిషాలు.',
        hi: 'प्रतिदिन 15 मिनट।',
      },
      precautions: {
        en: 'Hold gently without finger strain.',
        te: 'వేళ్లపై ఒత్తిడి లేకుండా మృదువుగా ఉంచండి.',
        hi: 'उँगलियों पर तनाव न डालें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Ardha Matsyendrasana (Seated Half Spinal Twist)',
        te: '1) అర్ధ మత్స్యేంద్రాసనం (కూర్చున్న వెన్నెముక మెలిక)',
        hi: '1) अर्ध मत्स्येन्द्रासन (अर्ध मेरुदंड वक्रासन)',
      },
      diagram: 'sukhasana',
      what: {
        en: 'Gentle seated twist compressing and releasing the abdomen.',
        te: 'పొట్టపై మృదువైన ఒత్తిడిని కలిగిస్తూ చేసే కూర్చున్న మెలిక భంగిమ.',
        hi: 'उदर पर सौम्य संपीड़न एवं विश्राम देने वाला बैठा हुआ मोड़।',
      },
      why: {
        en: 'Stimulates pancreatic and hepatic circulation.',
        te: 'క్లోమం (ప్యాంక్రియాస్) మరియు కాలేయ రక్త ప్రసరణను ఉత్తేజపరుస్తుంది.',
        hi: 'अग्न्याशय एवं यकृत के रक्तसंचार को सक्रिय करता है।',
      },
      how: {
        en: 'Hold 20–30 seconds on each side with steady breathing.',
        te: 'స్థిరమైన శ్వాసతో ప్రతి వైపు 20–30 సెకన్లు ఉండండి.',
        hi: 'स्थिर श्वास के साथ दोनों ओर 20–30 सेकंड रुकें।',
      },
      precautions: {
        en: 'Avoid deep twists during pregnancy or acute slip disc.',
        te: 'గర్భధారణ లేదా తీవ్రమైన స్లిప్ డిస్క్ ఉన్నవారు లోతైన మెలికలు నివారించండి.',
        hi: 'गर्भावस्था या गंभीर स्लिप डिस्क में गहरा मोड़ न दें।',
      },
    },
    {
      name: {
        en: '2) Mandukasana (Frog Pose — Seated Fist Compression)',
        te: '2) మండూకాసనం (వజ్రాసనంలో పిడికిలి వత్తి ముందుకు వంగడం)',
        hi: '2) मंडूकासन (मुट्ठी उदर दबाव सहित अग्र झुकाव)',
      },
      diagram: 'balasana',
      what: {
        en: 'Sitting in Vajrasana and folding forward with fists placed gently beside the navel.',
        te: 'వజ్రాసనంలో కూర్చుని నాభికి ఇరువైపులా పిడికిళ్లు ఉంచి ముందుకు వంగడం.',
        hi: 'वज्रासन में बैठकर नाभि के दोनों ओर मुट्ठियाँ रखकर आगे झुकना।',
      },
      why: {
        en: 'Traditionally practiced to stimulate pancreatic function.',
        te: 'క్లోమ పనితీరును ఉత్తేజపరిచేందుకు సంప్రదాయంగా సాధన చేస్తారు.',
        hi: 'पारंपरिक रूप से अग्न्याशय कार्यक्षमता बढ़ाने हेतु अभ्यास किया जाता है।',
      },
      how: {
        en: 'Exhale and fold forward; hold 20–30 seconds for 3 rounds.',
        te: 'శ్వాస వదులుతూ ముందుకు వంగి 20–30 సెకన్లు ఉండండి (3 రౌండ్లు).',
        hi: 'श्वास छोड़ते हुए आगे झुकें और 20–30 सेकंड रुकें (3 चक्र)।',
      },
      precautions: {
        en: 'Avoid if you have severe knee pain, peptic ulcer, or high BP.',
        te: 'తీవ్ర మోకాళ్ల నొప్పి, పెప్టిక్ అల్సర్ లేదా అధిక బీపీ ఉన్నవారు నివారించండి.',
        hi: 'गंभीर घुटने के दर्द, पेप्टिक अल्सर अथवा उच्च बीपी में न करें।',
      },
    },
    {
      name: {
        en: '3) Dhanurasana (Gentle Bow Pose) or Bhujangasana (Cobra Pose)',
        te: '3) ధనురాసనం (సౌమ్యం) లేదా భుజంగాసనం',
        hi: '3) धनुरासन (सौम्य) अथवा भुजंगासन',
      },
      diagram: 'default-asana',
      what: {
        en: 'Prone backbend stretching the anterior abdomen.',
        te: 'బోర్లా పడుకుని పొట్ట ముందు భాగాన్ని సాగదీసే వెనుకకు వంగే భంగిమ.',
        hi: 'पेट के बल लेटकर उदर के अग्र भाग को खींचने वाला बैकबेंड।',
      },
      why: {
        en: 'Enhances abdominal blood flow and core strength.',
        te: 'ఉదర రక్త ప్రవాహాన్ని మరియు కోర్ బలాన్ని పెంచుతుంది.',
        hi: 'उदर रक्त प्रवाह एवं कोर शक्ति बढ़ाता है।',
      },
      how: {
        en: 'Hold 15–20 seconds for 3 gentle rounds.',
        te: '15–20 సెకన్ల చొప్పున 3 మృదువైన రౌండ్లు చేయండి.',
        hi: '15–20 सेकंड के 3 सौम्य चक्र करें।',
      },
      precautions: {
        en: 'Avoid with hernia, pregnancy, or severe lower-back injury.',
        te: 'హెర్నియా, గర్భధారణ లేదా తీవ్ర నడుము గాయం ఉన్నవారు నివారించండి.',
        hi: 'हर्निया, गर्भावस्था या गंभीर कमर चोट में न करें।',
      },
    },
  ],
  step5Relaxation: {
    en: '10-minute Shavasana followed by a 15–20 minute brisk walk 30 minutes after meals.',
    te: '10 నిమిషాల శవాసనం సాధన చేయండి మరియు భోజనం తర్వాత 30 నిమిషాలకు 15–20 నిమిషాల వేగవంతమైన నడక చేయండి.',
    hi: '10 मिनट शवासन करें तथा भोजन के 30 मिनट बाद 15–20 मिनट तेज़ टहलें।',
  },
  step5LifestyleTips: {
    en: [
      'Eat high-fiber whole grains, millets, and bitter/leafy vegetables.',
      'Monitor blood sugar regularly to avoid hypoglycemia.',
      'Take a gentle 15–20 minute walk after main meals.',
    ],
    te: [
      'పీచుపదార్థం ఎక్కువగా ఉండే తృణధాన్యాలు, చిరుధాన్యాలు, చేదు మరియు ఆకుకూరలను తీసుకోండి.',
      'లో-షుగర్ (హైపోగ్లైసీమియా) రాకుండా రక్తంలో చక్కెర స్థాయిలను క్రమం తప్పకుండా పరీక్షించుకోండి.',
      'ప్రధాన భోజనాల తర్వాత 15–20 నిమిషాల నడక అలవాటు చేసుకోండి.',
    ],
    hi: [
      'उच्च फाइबर युक्त साबुत अनाज, मोटे अनाज (मिलेट्स) व कड़वी/हरी पत्तेदार सब्ज़ियाँ खाएँ।',
      'हाइपोग्लाइसीमिया से बचने हेतु नियमित रक्त शर्करा की जाँच करें।',
      'मुख्य भोजन के बाद 15–20 मिनट टहलने की आदत बनाए रखें।',
    ],
  },
};

const HYPERTENSION_ANXIETY_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Anxiety triggers acute adrenaline surges that spike blood pressure and heart rate. Slow, grounding, exhalation-focused practices interrupt panic loops and lower sympathetic arousal.',
    te: 'ఆందోళన ఆకస్మిక అడ్రినలిన్ పెరుగుదలను కలిగించి రక్తపోటు మరియు గుండె వేగాన్ని పెంచుతుంది. నెమ్మదైన, స్థిరమైన మరియు నిశ్వాస ఆధారిత సాధనలు భయాందోళన వలయాన్ని తగ్గించి నాడీ ఉద్రేకాన్ని శాంతపరుస్తాయి.',
    hi: 'चिंता अचानक एड्रेनालिन बढ़ाकर रक्तचाप व हृदय गति को तेज़ करती है। धीमे, स्थिर एवं उच्छ्वास-केंद्रित अभ्यास घबराहट के चक्र को रोककर तनाव तंत्र शांत करते हैं।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Dirga Pranayama (Three-Part Deep Belly Breathing)',
        te: '1) దీర్ఘ ప్రాణాయామం (మూడు భాగాల లోతైన ఉదర శ్వాస)',
        hi: '1) दीर्घ प्राणायाम (त्रि-स्तरीय गहरा उदर श्वसन)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Slow breathing expanding the abdomen, ribs, and upper chest sequentially.',
        te: 'పొట్ట, పక్కటెముకలు మరియు పై ఛాతీని వరుసగా విస్తరిస్తూ నెమ్మదిగా శ్వాసించడం.',
        hi: 'उदर, पसलियों और ऊपरी छाती को क्रम से फैलाते हुए धीमा श्वसन।',
      },
      why: {
        en: 'Stops shallow chest breathing linked to anxiety.',
        te: 'ఆందోళనతో కూడిన పైఛాతీ చిన్న శ్వాసను నివారిస్తుంది.',
        hi: 'चिंता से जुड़ी उथली वक्षीय श्वास को रोककर शांति लाता है।',
      },
      how: {
        en: 'Practice 6–8 minutes lying down or seated comfortably.',
        te: 'పడుకుని లేదా సౌకర్యంగా కూర్చుని 6–8 నిమిషాలు సాధన చేయండి.',
        hi: 'लेटकर अथवा आराम से बैठकर 6–8 मिनट अभ्यास करें।',
      },
      when: {
        en: 'Morning, evening, or anytime restlessness builds.',
        te: 'ఉదయం, సాయంత్రం లేదా ఆందోళన పెరిగినప్పుడల్లా.',
        hi: 'प्रातः, संध्या या जब भी बेचैनी महसूस हो।',
      },
      whoAndPrecautions: {
        en: 'Safe for all; breathe softly without forcing the chest.',
        te: 'అందరికీ సురక్షితం; ఛాతీపై ఒత్తిడి లేకుండా మృదువుగా శ్వాసించండి.',
        hi: 'सभी के लिए सुरक्षित; छाती पर ज़ोर डाले बिना सहज श्वास लें।',
      },
    },
    {
      name: {
        en: '2) Extended Exhale Breathing (1:2 Ratio, e.g., Inhale 4, Exhale 8)',
        te: '2) దీర్ఘ నిశ్వాస శ్వాస (1:2 నిష్పత్తి — 4 తీసుకొని 8 వదలడం)',
        hi: '2) दीर्घ उच्छ्वास श्वसन (1:2 अनुपात — श्वास 4, उच्छ्वास 8)',
      },
      diagram: 'chandra-bhedana',
      what: {
        en: 'Making exhalation twice as long as inhalation without breath retention.',
        te: 'శ్వాస ఆపకుండా ఉచ్ఛ్వాసం కంటే నిశ్వాసాన్ని రెట్టింపు సమయం చేయడం.',
        hi: 'बिना श्वास रोके उच्छ्वास को अंतःश्वास से दोगुना लंबा रखना।',
      },
      why: {
        en: 'Directly triggers parasympathetic relaxation.',
        te: 'పారాసింపథెటిక్ విశ్రాంతి ప్రతిస్పందనను నేరుగా ఉత్తేజపరుస్తుంది.',
        hi: 'पैरासिम्पेथेटिक विश्राम प्रणाली को सीधे सक्रिय करता है।',
      },
      how: {
        en: 'Practice 10–12 smooth rounds.',
        te: '10–12 మృదువైన రౌండ్లు సాధన చేయండి.',
        hi: '10–12 सहज चक्रों का अभ्यास करें।',
      },
      when: {
        en: 'Evening, before sleep, or during stressful moments.',
        te: 'సాయంత్రం, నిద్రకు ముందు లేదా ఒత్తిడి సమయంలో.',
        hi: 'संध्या में, सोने से पूर्व या तनाव के क्षणों में।',
      },
      whoAndPrecautions: {
        en: 'Do not strain if breathless; start gently with a 4:6 ratio.',
        te: 'ఊపిరాడక ఇబ్బందిగా అనిపిస్తే బలవంతం చేయవద్దు; 4:6 నిష్పత్తితో ప్రారంభించండి.',
        hi: 'साँस फूलने पर ज़ोर न डालें; शुरुआत 4:6 अनुपात से करें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Apana Vayu Mudra',
        te: '1) అపాన వాయు ముద్ర',
        hi: '1) अपान वायु मुद्रा',
      },
      diagram: 'apana-vayu-mudra',
      what: {
        en: 'Index finger to thumb base; middle and ring fingers to thumb tip.',
        te: 'చూపుడు వేలు బొటనవేలు మొదలులో; మధ్య మరియు ఉంగరపు వేళ్లు బొటనవేలు కొనకు.',
        hi: 'तर्जनी अंगूठे के आधार पर; मध्यमा व अनामिका अंगूठे के सिरे पर।',
      },
      why: {
        en: 'Calms racing heart and blood pressure simultaneously.',
        te: 'వేగవంతమైన గుండె దడ మరియు రక్తపోటును ఒకేసారి శాంతపరుస్తుంది.',
        hi: 'तेज़ हृदय गति व रक्तचाप को एक साथ शांत करती है।',
      },
      how: {
        en: 'Hold gently on thighs while seated upright.',
        te: 'నిటారుగా కూర్చుని తొడలపై మృదువుగా పట్టుకోండి.',
        hi: 'सीधे बैठकर जांघों पर कोमलता से धारण करें।',
      },
      duration: {
        en: '15 minutes twice daily.',
        te: 'రోజుకు రెండుసార్లు 15 నిమిషాలు.',
        hi: 'प्रतिदिन दो बार 15 मिनट।',
      },
      precautions: {
        en: 'Avoid pressing fingers hard together.',
        te: 'వేళ్లను గట్టిగా నొక్కకుండా సహజంగా ఉంచండి.',
        hi: 'उँगलियों को अधिक कसकर न दबाएँ।',
      },
    },
    {
      name: {
        en: '2) Prithvi Mudra',
        te: '2) పృథ్వీ ముద్ర',
        hi: '2) पृथ्वी मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Ring fingertip touches the thumb tip softly.',
        te: 'ఉంగరపు వేలు కొన బొటనవేలు కొనను మృదువుగా తాకుతుంది.',
        hi: 'अनामिका का सिरा अंगूठे के सिरे को कोमलता से छूता है।',
      },
      why: {
        en: 'Creates a strong sense of grounding and emotional stability during anxiety.',
        te: 'ఆందోళన సమయంలో బలమైన స్థిరత్వం మరియు భావోద్వేగ సమతుల్యతను అందిస్తుంది.',
        hi: 'चिंता के समय स्थिरता एवं भावनात्मक संतुलन प्रदान करती है।',
      },
      how: {
        en: 'Keep other three fingers straight and rest palms upward.',
        te: 'మిగిలిన మూడు వేళ్లను నిటారుగా ఉంచి అరచేతులను పైకి ఉంచండి.',
        hi: 'शेष तीन उँगलियाँ सीधी रखकर हथेलियाँ ऊपर की ओर रखें।',
      },
      duration: {
        en: '10–15 minutes daily.',
        te: 'రోజుకు 10–15 నిమిషాలు.',
        hi: 'प्रतिदिन 10–15 मिनट।',
      },
      precautions: {
        en: 'Relax wrists, jaw, and shoulders throughout.',
        te: 'మణికట్లు, దవడ మరియు భుజాలను పూర్తిగా విశ్రాంతిగా ఉంచండి.',
        hi: 'कलाइयाँ, जबड़ा व कंधे पूरे समय शिथिल रखें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Marjaryasana–Bitilasana (Slow Cat–Cow)',
        te: '1) మార్జారీ–బితిలాసనం (నెమ్మదైన క్యాట్–కౌ)',
        hi: '1) मार्जारी–बितिलासन (धीमा कैट–काऊ)',
      },
      diagram: 'cat-cow',
      what: {
        en: 'Breath-synchronized gentle spinal movement.',
        te: 'శ్వాసతో సమన్వయంగా చేసే మృదువైన వెన్నెముక కదలిక.',
        hi: 'श्वास-समन्वित सौम्य मेरुदंड गति।',
      },
      why: {
        en: 'Connects mind to physical sensation and releases chest tightness.',
        te: 'మనస్సును శరీర స్పందనతో అనుసంధానించి ఛాతీ బిగుతును తగ్గిస్తుంది.',
        hi: 'मन को शरीर की सजगता से जोड़ता है और छाती का भारीपन कम करता है।',
      },
      how: {
        en: 'Complete 8 slow, mindful rounds.',
        te: '8 నెమ్మదైన, అవగాహనతో కూడిన రౌండ్లు చేయండి.',
        hi: '8 धीमे व सजग चक्र पूर्ण करें।',
      },
      precautions: {
        en: 'Pad knees if sensitive and keep neck soft.',
        te: 'మోకాళ్లు సున్నితంగా ఉంటే మెత్తటి దుప్పటి ఉంచి మెడను మృదువుగా ఉంచండి.',
        hi: 'घुटनों के नीचे नरम चटाई रखें और गर्दन सहज रखें।',
      },
    },
    {
      name: {
        en: '2) Paschimottanasana (Gentle Supported Seated Forward Fold)',
        te: '2) పశ్చిమోత్తానాసనం (ఆధారిత సౌమ్య ముందుకు వంగే భంగిమ)',
        hi: '2) पश्चिमोत्तानासन (समर्थित सौम्य अग्र झुकाव)',
      },
      diagram: 'balasana',
      what: {
        en: 'Folding forward over a bolster placed on the thighs.',
        te: 'తొడలపై ఉంచిన దిండుపై మృదువుగా ముందుకు వంగి విశ్రాంతి తీసుకోవడం.',
        hi: 'जांघों पर रखे बोल्स्टर के सहारे कोमलता से आगे झुकना।',
      },
      why: {
        en: 'Introverts the senses (Pratyahara) and quiets anxiety.',
        te: 'ఇంద్రియాలను అంతర్ముఖం చేసి (ప్రత్యాహారం) ఆందోళనను శాంతపరుస్తుంది.',
        hi: 'इंद्रियों को शांत (प्रत्याहार) कर चिंता कम करता है।',
      },
      how: {
        en: 'Hold 1–2 minutes with a long, comfortable spine.',
        te: 'వెన్నెముకను నిటారుగా సౌకర్యంగా ఉంచి 1–2 నిమిషాలు ఉండండి.',
        hi: 'लंबी व सहज रीढ़ के साथ 1–2 मिनट रुकें।',
      },
      precautions: {
        en: 'Bend knees slightly if hamstrings are tight; avoid with acute disc herniation.',
        te: 'తొడ వెనుక కండరాలు బిగుతుగా ఉంటే మోకాళ్లను కొద్దిగా వంచండి; తీవ్ర డిస్క్ సమస్య ఉంటే నివారించండి.',
        hi: 'हैमस्ट्रिंग सख्त हो तो घुटने हल्के मोड़ें; गंभीर डिस्क समस्या में न करें।',
      },
    },
    {
      name: {
        en: '3) Viparita Karani (Legs-Up-the-Wall)',
        te: '3) విపరీత కరణి (గోడపై కాళ్లు ఉంచే భంగిమ)',
        hi: '3) विपरीत करणी (दीवार के सहारे पैर)',
      },
      diagram: 'viparita-karani',
      what: {
        en: 'Gentle inverted rest with legs vertical on a wall.',
        te: 'కాళ్లను గోడకు ఆనించి చేసే మృదువైన విశ్రాంతి భంగిమ.',
        hi: 'दीवार के सहारे पैरों को ऊपर रखने की सौम्य विश्राम मुद्रा।',
      },
      why: {
        en: 'Relieves nervous restlessness and gently lowers blood pressure.',
        te: 'నాడీ ఆందోళనను తగ్గించి రక్తపోటును మృదువుగా సమతుల్యం చేస్తుంది.',
        hi: 'तंत्रिका बेचैनी कम करता है और रक्तचाप शांत रखने में सहायक है।',
      },
      how: {
        en: 'Rest comfortably for 5–8 minutes.',
        te: '5–8 నిమిషాలు సౌకర్యంగా విశ్రాంతి తీసుకోండి.',
        hi: '5–8 मिनट आराम से विश्राम करें।',
      },
      precautions: {
        en: 'Avoid if BP is severely elevated or if feeling dizzy.',
        te: 'బీపీ చాలా ఎక్కువగా ఉంటే లేదా తల తిరుగుతుంటే నివారించండి.',
        hi: 'बीपी अत्यधिक बढ़ा हो या चक्कर आएँ तो न करें।',
      },
    },
  ],
  step5Relaxation: {
    en: '15-minute Yoga Nidra with focus on body heaviness and soothing warmth.',
    te: 'శరీరం బరువుగా, వెచ్చగా విశ్రాంతి తీసుకుంటుందన్న అవగాహనతో 15 నిమిషాల యోగ నిద్ర సాధన చేయండి.',
    hi: 'शरीर के भारीपन और सुखद गर्माहट पर ध्यान केंद्रित करते हुए 15 मिनट योग निद्रा करें।',
  },
  step5LifestyleTips: {
    en: [
      'Maintain steady, predictable meal times every day.',
      'Reduce stimulants such as excess tea, coffee, and refined sugar.',
      'Practice slow grounding breathwork whenever anxiety begins.',
    ],
    te: [
      'ప్రతిరోజూ నిర్దిష్ట సమయాల్లో క్రమం తప్పకుండా భోజనం చేయండి.',
      'టీ, కాఫీ మరియు శుద్ధి చేసిన చక్కెర వంటి ఉద్దీపనలను తగ్గించండి.',
      'ఆందోళన ప్రారంభమైన వెంటనే నెమ్మదైన శ్వాస సాధనను ప్రారంభించండి.',
    ],
    hi: [
      'प्रतिदिन भोजन का समय नियमित रखें।',
      'चाय, कॉफ़ी एवं रिफाइंड चीनी जैसे उत्तेजक पदार्थों को कम करें।',
      'चिंता शुरू होते ही धीमा व स्थिर श्वसन तुरंत अपनाएँ।',
    ],
  },
};

const GASTRITIS_INDIGESTION_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Gastritis, acidity, and sluggish digestion stem from irregular meals, stress, and excess Pitta (heat). Cooling breathwork and gentle abdominal postures improve gut motility and soothe gastric lining inflammation.',
    te: 'గ్యాస్ట్రిటిస్, యాసిడిటీ మరియు మందమైన జీర్ణక్రియ అనియమిత భోజన సమయాలు, ఒత్తిడి మరియు అధిక పిత్తం (వేడి) వల్ల కలుగుతాయి. చల్లబరిచే శ్వాస మరియు మృదువైన ఉదర భంగిమలు జీర్ణ చలనాన్ని మెరుగుపరిచి కడుపు మంటను శాంతపరుస్తాయి.',
    hi: 'गैस्ट्राइटिस, अम्लता और मंद पाचन अनियमित भोजन, तनाव व अतिरिक्त पित्त (गर्मी) से उत्पन्न होते हैं। शीतल श्वसन व सौम्य उदर आसन पाचन गति सुधारकर पेट की जलन शांत करते हैं।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Sheetali / Sheetkari Pranayama (Cooling Breath)',
        te: '1) శీతలీ / శీత్కారీ ప్రాణాయామం (చల్లబరిచే శ్వాస)',
        hi: '1) शीतली / शीतकारी प्राणायाम (शीतल श्वसन)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Inhaling slowly through a rolled tongue (or lightly clenched teeth) and exhaling through the nose.',
        te: 'చుట్టిన నాలుక (లేదా తేలికగా మూసిన దంతాల) ద్వారా నెమ్మదిగా శ్వాస తీసుకుని ముక్కు ద్వారా వదలడం.',
        hi: 'मुड़ी जीभ (अथवा हल्के बंद दाँतों) से धीमी श्वास लेकर नाक से छोड़ना।',
      },
      why: {
        en: 'Cools excess stomach heat and reduces acid reflux sensation.',
        te: 'కడుపులోని అధిక వేడిని చల్లబరిచి యాసిడ్ రిఫ్లక్స్/మంటను తగ్గిస్తుంది.',
        hi: 'पेट की अतिरिक्त गर्मी शांत कर एसिडिटी व जलन कम करता है।',
      },
      how: {
        en: 'Practice 6–8 slow rounds on an empty stomach.',
        te: 'ఖాళీ కడుపుతో 6–8 నెమ్మదైన రౌండ్లు సాధన చేయండి.',
        hi: 'खाली पेट 6–8 धीमे चक्र करें।',
      },
      when: {
        en: 'Morning or during warm weather before meals.',
        te: 'ఉదయం లేదా వేడి వాతావరణంలో భోజనానికి ముందు.',
        hi: 'प्रातः या गर्म मौसम में भोजन से पहले।',
      },
      whoAndPrecautions: {
        en: 'Avoid in cold weather, low BP, asthma, or chronic cough.',
        te: 'చలి కాలంలో, లో-బీపీ, ఆస్తమా లేదా దీర్ఘకాలిక దగ్గు ఉన్నవారు నివారించండి.',
        hi: 'ठंड के मौसम, कम बीपी, अस्थमा अथवा पुरानी खाँसी में न करें।',
      },
    },
    {
      name: {
        en: '2) Nadi Shodhana (Alternate Nostril Breathing)',
        te: '2) నాడీ శోధన ప్రాణాయామం',
        hi: '2) नाड़ी शोधन प्राणायाम',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Gentle balanced breathing through alternate nostrils.',
        te: 'రెండు నాసికా రంధ్రాల మధ్య మృదువైన సమతుల్య శ్వాస.',
        hi: 'दोनों नासिकाओं से सौम्य संतुलित श्वसन।',
      },
      why: {
        en: 'Calms the gut–brain axis and reduces stress-induced acidity.',
        te: 'జీర్ణ–మెదడు వ్యవస్థను శాంతపరిచి ఒత్తిడి వల్ల కలిగే యాసిడిటీని తగ్గిస్తుంది.',
        hi: 'गट-ब्रेन तंत्र को शांत कर तनाव-जनित अम्लता कम करता है।',
      },
      how: {
        en: 'Practice gently for 8 minutes daily.',
        te: 'ప్రతిరోజూ 8 నిమిషాలు మృదువుగా సాధన చేయండి.',
        hi: 'प्रतिदिन 8 मिनट सहज अभ्यास करें।',
      },
      when: {
        en: 'Morning or evening before meals.',
        te: 'ఉదయం లేదా సాయంత్రం భోజనానికి ముందు.',
        hi: 'प्रातः या संध्या भोजन से पूर्व।',
      },
      whoAndPrecautions: {
        en: 'Safe for everyone; avoid breath retention.',
        te: 'అందరికీ సురక్షితం; శ్వాసను బంధించవద్దు.',
        hi: 'सभी के लिए सुरक्षित; श्वास न रोकें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Pushan Mudra',
        te: '1) పూషన్ ముద్ర',
        hi: '1) पूषण मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Right hand: index & middle fingertips to thumb tip; Left hand: middle & ring fingertips to thumb tip.',
        te: 'కుడి చేతిలో చూపుడు & మధ్య వేళ్ల కొనలు బొటనవేలు కొనకు; ఎడమ చేతిలో మధ్య & ఉంగరపు వేళ్ల కొనలు బొటనవేలు కొనకు.',
        hi: 'दाएँ हाथ में तर्जनी व मध्यमा अंगूठे से मिलें; बाएँ हाथ में मध्यमा व अनामिका अंगूठे से मिलें।',
      },
      why: {
        en: 'Traditional digestive mudra balancing intake and elimination; relieves bloating, gas, and indigestion.',
        te: 'ఆహార స్వీకరణ మరియు విసర్జనను సమతుల్యం చేసి గ్యాస్, ఉబ్బరం మరియు అజీర్ణాన్ని తగ్గించే సంప్రదాయ ముద్ర.',
        hi: 'ग्रहण और उत्सर्जन को संतुलित कर गैस, अफारा व अपच से राहत देने वाली पारंपरिक मुद्रा।',
      },
      how: {
        en: 'Sit comfortably with spine upright after meals.',
        te: 'భోజనం తర్వాత వెన్నెముక నిటారుగా ఉంచి సౌకర్యంగా కూర్చోండి.',
        hi: 'भोजन के बाद सीधी रीढ़ के साथ आराम से बैठकर धारण करें।',
      },
      duration: {
        en: '10–15 minutes after meals.',
        te: 'భోజనం తర్వాత 10–15 నిమిషాలు.',
        hi: 'भोजन के बाद 10–15 मिनट।',
      },
      precautions: {
        en: 'Hold lightly without straining wrists.',
        te: 'మణికట్టుపై ఒత్తిడి లేకుండా మృదువుగా ఉంచండి.',
        hi: 'कलाइयों को तनावमुक्त रखें।',
      },
    },
    {
      name: {
        en: '2) Apana Mudra',
        te: '2) అపాన ముద్ర',
        hi: '2) अपान मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Middle and ring fingertips touch the thumb tip.',
        te: 'మధ్య మరియు ఉంగరపు వేళ్ల కొనలను బొటనవేలు కొనకు తాకించడం.',
        hi: 'मध्यमा एवं अनामिका के सिरे अंगूठे के सिरे को छूते हैं।',
      },
      why: {
        en: 'Supports downward elimination and relieves constipation.',
        te: 'మలబద్ధకాన్ని తగ్గించి సాఫీ విసర్జనకు సహాయపడుతుంది.',
        hi: 'अपान वायु संतुलित कर कब्ज़ से राहत दिलाती है।',
      },
      how: {
        en: 'Rest both hands palms upward on thighs.',
        te: 'రెండు అరచేతులను పైకి ఉంచి తొడలపై విశ్రాంతిగా ఉంచండి.',
        hi: 'दोनों हथेलियाँ ऊपर रखकर जांघों पर टिकाएँ।',
      },
      duration: {
        en: '15 minutes daily.',
        te: 'రోజుకు 15 నిమిషాలు.',
        hi: 'प्रतिदिन 15 मिनट।',
      },
      precautions: {
        en: 'Practice gently and stay well hydrated.',
        te: 'మృదువుగా సాధన చేస్తూ తగినంత నీరు త్రాగండి.',
        hi: 'कोमलता से अभ्यास करें और पर्याप्त पानी पिएँ।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Vajrasana (Thunderbolt / Diamond Pose)',
        te: '1) వజ్రాసనం',
        hi: '1) वज्रासन',
      },
      diagram: 'sukhasana',
      what: {
        en: 'Kneeling upright with buttocks resting comfortably on heels.',
        te: 'మడమలపై నడుము ఆనించి నిటారుగా కూర్చునే ఆసనం.',
        hi: 'एड़ियों पर बैठकर रीढ़ सीधी रखने वाली मुद्रा।',
      },
      why: {
        en: 'The only yoga posture recommended right after meals; directs blood flow to the digestive tract.',
        te: 'భోజనం చేసిన వెంటనే చేయదగిన ఏకైక యోగాసనం; జీర్ణ వ్యవస్థ వైపు రక్త ప్రసరణను పెంచుతుంది.',
        hi: 'भोजन के तुरंत बाद किया जाने वाला एकमात्र आसन; पाचन तंत्र की ओर रक्त प्रवाह बढ़ाता है।',
      },
      how: {
        en: 'Sit calmly for 5–10 minutes after lunch and dinner.',
        te: 'మధ్యాహ్నం మరియు రాత్రి భోజనం తర్వాత 5–10 నిమిషాలు ప్రశాంతంగా కూర్చోండి.',
        hi: 'दोपहर और रात के भोजन के बाद 5–10 मिनट शांत बैठें।',
      },
      precautions: {
        en: 'Place a folded towel under ankles or knees if uncomfortable.',
        te: 'చీలమండలు లేదా మోకాళ్లు అసౌకర్యంగా ఉంటే మడిచిన టవల్ ఉంచండి.',
        hi: 'टखनों या घुटनों में असुविधा होने पर मुड़ा तौलिया रखें।',
      },
    },
    {
      name: {
        en: '2) Pawanmuktasana (Wind-Relieving Pose)',
        te: '2) పవనముక్తాసనం',
        hi: '2) पवनमुक्तासन',
      },
      diagram: 'default-asana',
      what: {
        en: 'Lying on back and hugging one or both knees gently to the chest.',
        te: 'వెల్లకిలా పడుకుని ఒక మోకాలు లేదా రెండు మోకాళ్లను ఛాతీకి మృదువుగా దగ్గరకు లాక్కోవడం.',
        hi: 'पीठ के बल लेटकर एक या दोनों घुटनों को कोमलता से छाती से लगाना।',
      },
      why: {
        en: 'Releases trapped abdominal gas and massages the colon.',
        te: 'పొట్టలో నిలిచిన గ్యాస్‌ను బయటకు పంపి పెద్ద ప్రేగుకు మసాజ్ ఇస్తుంది.',
        hi: 'फँसी उदर गैस को बाहर निकालकर आंतों की मालिश करता है।',
      },
      how: {
        en: 'Hold 20–30 seconds per leg, then both legs together.',
        te: 'ఒక్కో కాలితో 20–30 సెకన్లు, ఆ తర్వాత రెండు కాళ్లతో కలిపి పట్టుకోండి.',
        hi: 'प्रत्येक पैर से 20–30 सेकंड, फिर दोनों पैरों से साथ करें।',
      },
      precautions: {
        en: 'Keep head on the mat if you have neck spondylitis.',
        te: 'మెడ స్పాండిలైటిస్ ఉంటే తలను మ్యాట్‌పైనే ఉంచండి.',
        hi: 'गर्दन स्पॉन्डिलाइटिस होने पर सिर चटाई पर ही रखें।',
      },
    },
    {
      name: {
        en: '3) Ardha Matsyendrasana (Gentle Seated Twist)',
        te: '3) అర్ధ మత్స్యేంద్రాసనం (సౌమ్య మెలిక)',
        hi: '3) अर्ध मत्स्येन्द्रासन (सौम्य मोड़)',
      },
      diagram: 'sukhasana',
      what: {
        en: 'Mild seated torso rotation.',
        te: 'కూర్చుని చేసే మృదువైన నడుము మెలిక.',
        hi: 'बैठकर धड़ का हल्का घुमाव।',
      },
      why: {
        en: 'Stimulates digestive enzymes and liver function.',
        te: 'జీర్ణ ఎంజైమ్‌లను మరియు కాలేయ పనితీరును ఉత్తేజపరుస్తుంది.',
        hi: 'पाचन एंजाइम एवं यकृत कार्य को सक्रिय करता है।',
      },
      how: {
        en: 'Hold gently for 20 seconds each side.',
        te: 'ప్రతి వైపు మృదువుగా 20 సెకన్లు ఉండండి.',
        hi: 'दोनों ओर 20 सेकंड कोमलता से रुकें।',
      },
      precautions: {
        en: 'Practice only on an empty stomach.',
        te: 'ఖాళీ కడుపుతో మాత్రమే సాధన చేయండి.',
        hi: 'केवल खाली पेट ही अभ्यास करें।',
      },
    },
  ],
  step5Relaxation: {
    en: '10-minute Shavasana lying slightly tilted on the left side (Vama Kukshi) after heavy meals if needed.',
    te: '10 నిమిషాల శవాసనం సాధన చేయండి; అవసరమైతే భారీ భోజనం తర్వాత ఎడమ వైపు తిరిగి (వామ కుక్షి) కాసేపు విశ్రాంతి తీసుకోండి.',
    hi: '10 मिनट शवासन करें; आवश्यक होने पर भारी भोजन के बाद बाईं करवट (वाम कुक्षि) थोड़ी देर विश्राम लें।',
  },
  step5LifestyleTips: {
    en: [
      'Eat warm, freshly cooked meals at fixed hours.',
      'Avoid spicy and fried foods late at night.',
      'Sip lukewarm water throughout the day.',
    ],
    te: [
      'నిర్దిష్ట సమయాల్లో వేడిగా, తాజాగా వండిన ఆహారం తీసుకోండి.',
      'రాత్రి వేళలో కారంగా మరియు నూనెలో వేయించిన ఆహారాలను నివారించండి.',
      'రోజంతా గోరువెచ్చని నీటిని కొద్దికొద్దిగా త్రాగండి.',
    ],
    hi: [
      'नियमित समय पर गर्म व ताज़ा पका भोजन करें।',
      'रात में देर से तीखा और तला हुआ भोजन करने से बचें।',
      'दिन भर गुनगुना पानी थोड़ा-थोड़ा पीते रहें।',
    ],
  },
};

const ASTHMA_SINUS_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Asthma and sinusitis involve airway sensitivity, mucus congestion, and shallow accessory breathing. Gentle thoracic expansion, humming vibrations, and nasal-clearing practices strengthen respiratory muscles and improve sinus drainage.',
    te: 'ఆస్తమా మరియు సైనసైటిస్ సమస్యల్లో శ్వాసనాళ సున్నితత్వం, కఫం అడ్డంకి మరియు తక్కువ శ్వాస కనిపిస్తాయి. మృదువైన ఛాతీ విస్తరణ, హమ్మింగ్ ప్రకంపనలు మరియు నాసికా శుద్ధి సాధనలు శ్వాస కండరాలను బలోపేతం చేసి సైనస్ మార్గాలను తెరుస్తాయి.',
    hi: 'दमा और साइनसाइटिस में श्वासनली संवेदनशीलता, बलगम जमाव और उथला श्वसन होता है। सौम्य वक्ष विस्तार, गुंजन कंपन एवं नासिका-शोधन अभ्यास श्वसन मांसपेशियों को मजबूत कर साइनस निकासी सुधारते हैं।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Anulom Vilom (Alternate Nostril Breathing)',
        te: '1) అనులోమ విలోమ (నాడీ శోధన ప్రాణాయామం)',
        hi: '1) अनुलोम विलोम (नाड़ी शोधन प्राणायाम)',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Slow alternate nostril breathing without retention.',
        te: 'కుంభకం లేకుండా నెమ్మదిగా చేసే ప్రత్యామ్నాయ నాసికా శ్వాస.',
        hi: 'बिना श्वास रोके धीमे वैकल्पिक नासिका श्वसन।',
      },
      why: {
        en: 'Clears nasal passages and improves bronchial airflow control.',
        te: 'నాసికా మార్గాలను శుభ్రపరిచి శ్వాసనాళ గాలి ప్రవాహ నియంత్రణను మెరుగుపరుస్తుంది.',
        hi: 'नासिका मार्ग साफ़ कर श्वासनली वायु नियंत्रण सुधारता है।',
      },
      how: {
        en: 'Practice gently for 10 minutes morning and evening.',
        te: 'ఉదయం మరియు సాయంత్రం 10 నిమిషాలు మృదువుగా సాధన చేయండి.',
        hi: 'प्रातः एवं संध्या 10 मिनट सहज अभ्यास करें।',
      },
      when: {
        en: 'Morning and evening in a clean, warm space.',
        te: 'ఉదయం మరియు సాయంత్రం శుభ్రమైన, వెచ్చని గదిలో.',
        hi: 'प्रातः व संध्या स्वच्छ एवं हल्के गर्म स्थान में।',
      },
      whoAndPrecautions: {
        en: 'Practice in a warm, dust-free room; never force blocked nostrils.',
        te: 'ధూళి లేని వెచ్చని గదిలో చేయండి; మూసుకుపోయిన నాసికా రంధ్రాలను బలవంతం చేయవద్దు.',
        hi: 'धूल-मुक्त गर्म कमरे में करें; बंद नासिका पर ज़ोर न डालें।',
      },
    },
    {
      name: {
        en: '2) Bhramari Pranayama (Humming Bee Breath)',
        te: '2) భ్రామరీ ప్రాణాయామం (తుమ్మెద ఝుంకార శ్వాస)',
        hi: '2) भ्रामरी प्राणायाम (गुंजन श्वसन)',
      },
      diagram: 'bhramari',
      what: {
        en: 'Steady humming exhalation creating gentle sinus resonance.',
        te: 'సైనస్ కుహరాల్లో మృదువైన ప్రకంపన కలిగించే స్థిరమైన హమ్మింగ్ నిశ్వాసం.',
        hi: 'साइनस में कोमल कंपन उत्पन्न करने वाला स्थिर गुंजन उच्छ्वास।',
      },
      why: {
        en: 'Increases endogenous nitric oxide in the paranasal sinuses, helping open blocked sinus cavities and relax bronchial smooth muscle.',
        te: 'సైనస్‌లో సహజ నైట్రిక్ ఆక్సైడ్‌ను పెంచి మూసుకుపోయిన సైనస్ మార్గాలను తెరుస్తుంది మరియు శ్వాసనాళ కండరాలను సడలిస్తుంది.',
        hi: 'साइनस में प्राकृतिक नाइट्रिक ऑक्साइड बढ़ाकर अवरुद्ध मार्ग खोलने और श्वासनली मांसपेशियों को शांत करने में सहायक है।',
      },
      how: {
        en: 'Practice 7–10 steady rounds daily.',
        te: 'ప్రతిరోజూ 7–10 స్థిరమైన రౌండ్లు సాధన చేయండి.',
        hi: 'प्रतिदिन 7–10 स्थिर चक्र करें।',
      },
      when: {
        en: 'Morning or evening on an empty stomach.',
        te: 'ఉదయం లేదా సాయంత్రం ఖాళీ కడుపుతో.',
        hi: 'प्रातः या संध्या खाली पेट।',
      },
      whoAndPrecautions: {
        en: 'Do not practice during an acute asthma attack; always keep your rescue inhaler nearby.',
        te: 'తీవ్ర ఆస్తమా దాడి సమయంలో సాధన చేయవద్దు; అత్యవసర ఇన్‌హేలర్‌ను ఎల్లప్పుడూ దగ్గర ఉంచుకోండి.',
        hi: 'दमे के तीव्र दौरे के समय न करें; अपना रेस्क्यू इनहेलर हमेशा पास रखें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Bronchial Mudra & Asthama Mudra',
        te: '1) బ్రోంకియల్ ముద్ర & ఆస్తమా ముద్ర',
        hi: '1) ब्रोंकियल मुद्रा एवं अस्थमा मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Bronchial Mudra (little finger at thumb base, ring finger on upper thumb joint, middle finger on thumb tip, index straight) followed by Asthama Mudra (middle fingernails pressed together).',
        te: 'బ్రోంకియల్ ముద్ర (చిటికెన వేలు బొటనవేలు మొదలులో, ఉంగరపు వేలు పై కీలుపై, మధ్య వేలు బొటనవేలు కొనపై, చూపుడు వేలు నిటారుగా) తర్వాత ఆస్తమా ముద్ర (రెండు మధ్య వేళ్ల గోళ్లను ఒకదానికొకటి నొక్కడం).',
        hi: 'ब्रोंकियल मुद्रा (कनिष्ठा अंगूठे के आधार पर, अनामिका ऊपरी जोड़ पर, मध्यमा सिरे पर, तर्जनी सीधी) के बाद अस्थमा मुद्रा (दोनों मध्यमा उँगलियों के नाखूनों को आपस में मिलाना)।',
      },
      why: {
        en: 'Classical respiratory mudras that open upper chest breathing and ease wheezing discomfort.',
        te: 'పై ఛాతీ శ్వాసను తెరిచి గురక/పిల్లికూతలు (వీజింగ్) అసౌకర్యాన్ని తగ్గించే శాస్త్రీయ శ్వాసకోశ ముద్రలు.',
        hi: 'ऊपरी छाती के श्वसन को खोलकर घरघराहट की असुविधा कम करने वाली शास्त्रीय मुद्राएँ।',
      },
      how: {
        en: 'Practice Bronchial Mudra first, then transition gently to Asthama Mudra while breathing steadily.',
        te: 'ముందుగా బ్రోంకియల్ ముద్ర, ఆపై స్థిర శ్వాసతో మృదువుగా ఆస్తమా ముద్ర సాధన చేయండి.',
        hi: 'पहले ब्रोंकियल मुद्रा और फिर स्थिर श्वास के साथ अस्थमा मुद्रा का अभ्यास करें।',
      },
      duration: {
        en: '5–10 minutes each.',
        te: 'ప్రతి ఒక్కటి 5–10 నిమిషాలు.',
        hi: 'प्रत्येक 5–10 मिनट।',
      },
      precautions: {
        en: 'Do not rely on mudras during acute breathlessness; seek prompt medical relief.',
        te: 'తీవ్రమైన శ్వాస ఆడకపోవడం సమయంలో వైద్య చికిత్స/ఇన్‌హేలర్ తీసుకోండి.',
        hi: 'तीव्र साँस फूलने पर तुरंत चिकित्सकीय सहायता या इनहेलर लें।',
      },
    },
    {
      name: {
        en: '2) Linga Mudra',
        te: '2) లింగ ముద్ర',
        hi: '2) लिंग मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Interlocking fingers of both hands with one thumb upright.',
        te: 'రెండు చేతుల వేళ్లను పెనవేసి ఒక బొటనవేలును నిటారుగా ఉంచడం.',
        hi: 'दोनों हाथों की उँगलियों को आपस में फँसाकर एक अंगूठा सीधा रखना।',
      },
      why: {
        en: 'Generates gentle internal warmth to help clear phlegm and sinus congestion.',
        te: 'కఫం మరియు సైనస్ అడ్డంకిని తొలగించేందుకు శరీరంలో మృదువైన వెచ్చదనాన్ని పెంచుతుంది.',
        hi: 'बलगम और साइनस जमाव साफ करने हेतु हल्की आंतरिक ऊष्मा उत्पन्न करती है।',
      },
      how: {
        en: 'Hold softly in front of the chest in cool weather.',
        te: 'చల్లటి వాతావరణంలో ఛాతీ ముందు మృదువుగా పట్టుకోండి.',
        hi: 'ठंडे मौसम में छाती के सामने कोमलता से धारण करें।',
      },
      duration: {
        en: '10 minutes in cool weather.',
        te: 'చల్లటి వాతావరణంలో 10 నిమిషాలు.',
        hi: 'ठंडे मौसम में 10 मिनट।',
      },
      precautions: {
        en: 'Drink adequate water; avoid in hot weather or high BP.',
        te: 'తగినంత నీరు త్రాగండి; వేడి వాతావరణం లేదా అధిక బీపీ ఉన్నవారు నివారించండి.',
        hi: 'पर्याप्त पानी पिएँ; गर्मी या उच्च बीपी में न करें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Bhujangasana (Cobra Pose)',
        te: '1) భుజంగాసనం',
        hi: '1) भुजंगासन',
      },
      diagram: 'default-asana',
      what: {
        en: 'Gentle prone chest opener.',
        te: 'బోర్లా పడుకుని ఛాతీని మృదువుగా తెరిచే భంగిమ.',
        hi: 'पेट के बल लेटकर छाती खोलने वाला सौम्य आसन।',
      },
      why: {
        en: 'Expands the anterior ribcage and strengthens intercostal muscles.',
        te: 'ముందు పక్కటెముకలను విస్తరించి శ్వాసకోశ కండరాలను బలోపేతం చేస్తుంది.',
        hi: 'पसलियों का अगला भाग फैलाकर श्वसन मांसपेशियों को मजबूत करता है।',
      },
      how: {
        en: 'Hold 15–20 seconds for 3 rounds.',
        te: '15–20 సెకన్ల చొప్పున 3 రౌండ్లు ఉండండి.',
        hi: '15–20 सेकंड के 3 चक्र करें।',
      },
      precautions: {
        en: 'Avoid with hernia or acute back injury.',
        te: 'హెర్నియా లేదా తీవ్ర వీపు గాయం ఉంటే నివారించండి.',
        hi: 'हर्निया या गंभीर पीठ चोट में न करें।',
      },
    },
    {
      name: {
        en: '2) Matsyasana (Supported Fish Pose)',
        te: '2) మత్స్యాసనం (ఆధారిత భంగిమ)',
        hi: '2) मत्स्यासन (समर्थित मत्स्य मुद्रा)',
      },
      diagram: 'shavasana',
      what: {
        en: 'Lying back with a folded towel under the upper shoulder blades.',
        te: 'పై భుజపు ఎముకల కింద మడిచిన టవల్ ఉంచి వెల్లకిలా విశ్రాంతి తీసుకోవడం.',
        hi: 'ऊपरी कंधों के नीचे मुड़ा तौलिया रखकर पीठ के बल लेटना।',
      },
      why: {
        en: 'Opens the throat, sinuses, and upper lungs deeply.',
        te: 'గొంతు, సైనస్‌లు మరియు పై ఊపిరితిత్తులను లోతుగా తెరుస్తుంది.',
        hi: 'गले, साइनस और ऊपरी फेफड़ों को गहराई से खोलता है।',
      },
      how: {
        en: 'Hold 1–2 minutes breathing slowly.',
        te: 'నెమ్మదిగా శ్వాసిస్తూ 1–2 నిమిషాలు ఉండండి.',
        hi: 'धीमी श्वास लेते हुए 1–2 मिनट रुकें।',
      },
      precautions: {
        en: 'Support the head comfortably so the neck is never strained.',
        te: 'మెడపై ఒత్తిడి పడకుండా తలకు తగిన ఆధారం ఉంచండి.',
        hi: 'गर्दन पर खिंचाव न आए इसके लिए सिर को सहारा दें।',
      },
    },
    {
      name: {
        en: '3) Gomukhasana Arms / Parvatasana (Seated Mountain Arms)',
        te: '3) గోముఖాసన హస్తాలు / పర్వతాసనం',
        hi: '3) गोमुखासन भुजाएँ / पर्वतासन',
      },
      diagram: 'sukhasana',
      what: {
        en: 'Raising arms overhead or clasping behind the back while seated.',
        te: 'కూర్చున్న స్థితిలో చేతులను తలపైకి ఎత్తడం లేదా వీపు వెనుక కలపడం.',
        hi: 'बैठकर भुजाएँ सिर के ऊपर उठाना या पीठ के पीछे पकड़ना।',
      },
      why: {
        en: 'Lifts the ribcage and prevents slouching that compresses the lungs.',
        te: 'పక్కటెముకలను పైకి ఎత్తి ఊపిరితిత్తులపై ఒత్తిడిని తగ్గిస్తుంది.',
        hi: 'पसलियों को ऊपर उठाकर फेफड़ों पर पड़ने वाला दबाव रोकता है।',
      },
      how: {
        en: 'Hold gently for 30 seconds each side.',
        te: 'ప్రతి వైపు 30 సెకన్లు మృదువుగా ఉండండి.',
        hi: 'प्रत्येक ओर 30 सेकंड सहजता से रुकें।',
      },
      precautions: {
        en: 'Use a strap or towel if shoulders are stiff.',
        te: 'భుజాలు బిగుతుగా ఉంటే టవల్ లేదా స్ట్రాప్ సహాయం తీసుకోండి.',
        hi: 'कंधों में जकड़न हो तो तौलिए या स्ट्रैप का उपयोग करें।',
      },
    },
  ],
  step5Relaxation: {
    en: '10-minute Shavasana with the chest slightly elevated on a bolster.',
    te: 'ఛాతీ కింద దిండు ఉంచి కొద్దిగా ఎత్తుగా 10 నిమిషాల శవాసనం సాధన చేయండి.',
    hi: 'बोल्स्टर पर छाती को हल्का ऊपर उठाकर 10 मिनट शवासन करें।',
  },
  step5LifestyleTips: {
    en: [
      'Practice Jal Neti (saline nasal irrigation) only under qualified guidance.',
      'Avoid cold drinks and heavy dust exposure.',
      'Always carry prescribed asthma medication.',
    ],
    te: [
      'జల నేతిని (ఉప్పునీటి నాసికా శుద్ధి) నిపుణుల పర్యవేక్షణలో మాత్రమే సాధన చేయండి.',
      'చల్లని పానీయాలు మరియు దుమ్ము/ధూళికి దూరంగా ఉండండి.',
      'వైద్యులు సూచించిన ఆస్తమా మందులను ఎల్లప్పుడూ మీ వెంట ఉంచుకోండి.',
    ],
    hi: [
      'जल नेति (नमक के पानी से नासिका शुद्धि) केवल योग्य प्रशिक्षक के मार्गदर्शन में ही करें।',
      'ठंडे पेय और धूल-मिट्टी के संपर्क से बचें।',
      'निर्धारित अस्थमा दवा और इनहेलर हमेशा साथ रखें।',
    ],
  },
};

const BACK_PAIN_SCIATICA_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Lower back pain and sciatica often arise from prolonged sitting, weak core stabilizers, and tight piriformis/hamstring muscles compressing the sciatic nerve. Gentle spinal decompression and core-stabilizing postures relieve nerve pressure safely.',
    te: 'నడుము నొప్పి మరియు సయాటికా ఎక్కువసేపు కూర్చోవడం, బలహీనమైన కోర్ కండరాలు మరియు బిగుతుగా ఉండే పిరిఫార్మిస్/హ్యామ్‌స్ట్రింగ్ కండరాలు సయాటిక్ నాడిపై ఒత్తిడి చేయడం వల్ల వస్తాయి. మృదువైన వెన్నెముక విశ్రాంతి మరియు కోర్ స్థిరత్వ భంగిమలు నాడీ ఒత్తిడిని సురక్షితంగా తగ్గిస్తాయి.',
    hi: 'कमर दर्द और साइटिका प्रायः देर तक बैठने, कमजोर कोर मांसपेशियों और तनी हुई पिरिफॉर्मिस/हैमस्ट्रिंग द्वारा साइटिक नस पर दबाव से होते हैं। सौम्य रीढ़ विश्राम व कोर स्थिरता आसन नस का दबाव सुरक्षित रूप से कम करते हैं।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Dirga Pranayama (Diaphragmatic Abdominal Breathing)',
        te: '1) దీర్ఘ ప్రాణాయామం (ఉదర శ్వాస)',
        hi: '1) दीर्घ प्राणायाम (उदर श्वसन)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Slow belly breathing while lying supine with knees bent.',
        te: 'మోకాళ్లు వంచి వెల్లకిలా పడుకుని నెమ్మదిగా పొట్టతో శ్వాసించడం.',
        hi: 'घुटने मोड़कर पीठ के बल लेटे हुए धीमा उदर श्वसन।',
      },
      why: {
        en: 'Relaxes protective lower-back muscle spasms and engages deep core stability.',
        te: 'నడుము కండరాల బిగుతును సడలించి లోతైన కోర్ స్థిరత్వాన్ని ఉత్తేజపరుస్తుంది.',
        hi: 'निचली कमर की ऐंठन शांत कर गहरी कोर स्थिरता सक्रिय करता है।',
      },
      how: {
        en: 'Practice calmly for 5–8 minutes.',
        te: '5–8 నిమిషాల పాటు ప్రశాంతంగా సాధన చేయండి.',
        hi: '5–8 मिनट शांत भाव से अभ्यास करें।',
      },
      when: {
        en: 'Morning, evening, or when back tightness increases.',
        te: 'ఉదయం, సాయంత్రం లేదా నడుము బిగుతుగా అనిపించినప్పుడు.',
        hi: 'प्रातः, संध्या या कमर में जकड़न महसूस होने पर।',
      },
      whoAndPrecautions: {
        en: 'Safe for all; support head lightly with a thin towel if needed.',
        te: 'అందరికీ సురక్షితం; అవసరమైతే తల కింద పల్చని టవల్ ఉంచండి.',
        hi: 'सभी के लिए सुरक्षित; आवश्यकतानुसार सिर के नीचे पतला तौलिया रखें।',
      },
    },
    {
      name: {
        en: '2) Nadi Shodhana (Alternate Nostril Breathing)',
        te: '2) నాడీ శోధన ప్రాణాయామం',
        hi: '2) नाड़ी शोधन प्राणायाम',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Gentle alternate nostril breathing without retention.',
        te: 'కుంభకం లేకుండా మృదువైన ప్రత్యామ్నాయ నాసికా శ్వాస.',
        hi: 'बिना श्वास रोके सौम्य वैकल्पिक नासिका श्वसन।',
      },
      why: {
        en: 'Reduces pain-related nervous tension.',
        te: 'నొప్పి వల్ల కలిగే నాడీ ఉద్రిక్తతను తగ్గిస్తుంది.',
        hi: 'दर्द से जुड़ा तंत्रिका तनाव कम करता है।',
      },
      how: {
        en: 'Practice for 8 minutes seated comfortably on a chair or cushion.',
        te: 'కుర్చీ లేదా దిండుపై సౌకర్యంగా కూర్చుని 8 నిమిషాలు సాధన చేయండి.',
        hi: 'कुर्सी या कुशन पर आराम से बैठकर 8 मिनट अभ्यास करें।',
      },
      when: {
        en: 'Daily morning or evening.',
        te: 'ప్రతిరోజూ ఉదయం లేదా సాయంత్రం.',
        hi: 'प्रतिदिन प्रातः या संध्या।',
      },
      whoAndPrecautions: {
        en: 'Keep posture upright with lumbar support; never slouch.',
        te: 'నడుముకు ఆధారం ఇస్తూ నిటారుగా కూర్చోండి; వంగి కూర్చోవద్దు.',
        hi: 'कमर को सहारा देकर सीधे बैठें; झुककर न बैठें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Vayu Mudra',
        te: '1) వాయు ముద్ర',
        hi: '1) वायु मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Index finger bent to the base of the thumb, pressed gently by the thumb.',
        te: 'చూపుడు వేలును బొటనవేలు మొదలుకు మడిచి, బొటనవేలుతో మృదువుగా నొక్కడం.',
        hi: 'तर्जनी को अंगूठे के आधार पर मोड़कर अंगूठे से कोमलता से दबाना।',
      },
      why: {
        en: 'Traditionally used to calm excess Vata (nerve pain, stiffness, and muscle spasms).',
        te: 'అధిక వాతం (నాడీ నొప్పి, బిగుతు మరియు కండరాల నొప్పులు) శాంతపరిచేందుకు సంప్రదాయంగా ఉపయోగిస్తారు.',
        hi: 'अतिरिक्त वात (नस दर्द, जकड़न व मांसपेशियों की ऐंठन) शांत करने हेतु पारंपरिक रूप से उपयोगी।',
      },
      how: {
        en: 'Hold gently with both hands while seated or reclining comfortably.',
        te: 'సౌకర్యంగా కూర్చుని లేదా పడుకుని రెండు చేతులతో మృదువుగా పట్టుకోండి.',
        hi: 'आराम से बैठकर अथवा लेटकर दोनों हाथों से धारण करें।',
      },
      duration: {
        en: '15 minutes twice daily.',
        te: 'రోజుకు రెండుసార్లు 15 నిమిషాలు.',
        hi: 'प्रतिदिन दो बार 15 मिनट।',
      },
      precautions: {
        en: 'Discontinue once discomfort settles or practice gently without strain.',
        te: 'ఒత్తిడి లేకుండా మృదువుగా సాధన చేయండి.',
        hi: 'बिना ज़ोर लगाए कोमलता से अभ्यास करें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Marjaryasana–Bitilasana (Gentle Cat–Cow)',
        te: '1) మార్జారీ–బితిలాసనం (సౌమ్య క్యాట్–కౌ)',
        hi: '1) मार्जारी–बितिलासन (सौम्य कैट–काऊ)',
      },
      diagram: 'cat-cow',
      what: {
        en: 'Slow pelvic tilt and spinal articulation on hands and knees.',
        te: 'చేతులు మరియు మోకాళ్లపై నెమ్మదైన కటి కదలిక మరియు వెన్నెముక సాగుదల.',
        hi: 'हाथों व घुटनों पर धीमा श्रोणि झुकाव एवं मेरुदंड गतिशीलता।',
      },
      why: {
        en: 'Lubricates lumbar discs safely without compression.',
        te: 'నడుము డిస్కులపై ఒత్తిడి లేకుండా కదలికలను సులభతరం చేస్తుంది.',
        hi: 'कमर के डिस्क पर दबाव डाले बिना सुरक्षित लचीलापन लाता है।',
      },
      how: {
        en: 'Move through 8 slow rounds.',
        te: '8 నెమ్మదైన రౌండ్లు సాధన చేయండి.',
        hi: '8 धीमे चक्र करें।',
      },
      precautions: {
        en: 'Keep movements small and completely pain-free.',
        te: 'కదలికలను చిన్నవిగా మరియు నొప్పి లేకుండా ఉంచండి.',
        hi: 'गति को छोटा और पूर्णतः दर्दरहित रखें।',
      },
    },
    {
      name: {
        en: '2) Salamba Bhujangasana (Sphinx Pose)',
        te: '2) సాలంబ భుజంగాసనం (స్ఫింక్స్ భంగిమ)',
        hi: '2) सालंब भुजंगासन (स्फिंक्स मुद्रा)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Gentle prone prop resting on the forearms.',
        te: 'ముంజేతులపై ఆధారపడి బోర్లా పడుకునే సౌమ్య భంగిమ.',
        hi: 'कोहनियों के सहारे पेट के बल लेटने की सौम्य मुद्रा।',
      },
      why: {
        en: 'Encourages the natural lumbar curve and relieves posterior disc pressure.',
        te: 'వెన్నెముక సహజ వంపును ప్రోత్సహించి డిస్క్ వెనుక ఒత్తిడిని తగ్గిస్తుంది.',
        hi: 'रीढ़ के प्राकृतिक वक्र को प्रोत्साहित कर डिस्क दबाव कम करता है।',
      },
      how: {
        en: 'Hold 30–45 seconds for 2–3 rounds.',
        te: '30–45 సెకన్ల చొప్పున 2–3 రౌండ్లు ఉండండి.',
        hi: '30–45 सेकंड के 2–3 चक्र करें।',
      },
      precautions: {
        en: 'Stop immediately if sharp radiating pain increases; avoid in pregnancy.',
        te: 'తీవ్రమైన నొప్పి కాల్లోకి వ్యాపిస్తే వెంటనే ఆపండి; గర్భధారణలో నివారించండి.',
        hi: 'तेज़ चुभता दर्द पैर तक जाए तो तुरंत रुकें; गर्भावस्था में न करें।',
      },
    },
    {
      name: {
        en: '3) Supta Kapotasana (Reclined Pigeon / Figure-Four Stretch)',
        te: '3) సుప్త కపోతాసనం (ఫిగర్-ఫోర్ స్ట్రెచ్)',
        hi: '3) सुप्त कपोतासन (फिगर-फोर स्ट्रेच)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Lying on back, crossing right ankle over left thigh and gently drawing left thigh toward chest.',
        te: 'వెల్లకిలా పడుకుని కుడి చీలమండను ఎడమ తొడపై ఉంచి ఎడమ తొడను ఛాతీ వైపు మృదువుగా లాగడం.',
        hi: 'पीठ के बल लेटकर दायाँ टखना बाईं जांघ पर रखकर बाईं जांघ को कोमलता से छाती की ओर खींचना।',
      },
      why: {
        en: 'Releases the piriformis muscle which frequently irritates the sciatic nerve.',
        te: 'సయాటిక్ నాడిపై ఒత్తిడి తెచ్చే పిరిఫార్మిస్ కండరాన్ని సడలిస్తుంది.',
        hi: 'साइटिक नस पर दबाव डालने वाली पिरिफॉर्मिस मांसपेशी को मुक्त करता है।',
      },
      how: {
        en: 'Hold 20–30 seconds per side.',
        te: 'ప్రతి వైపు 20–30 సెకన్లు ఉండండి.',
        hi: 'प्रत्येक ओर 20–30 सेकंड रुकें।',
      },
      precautions: {
        en: 'Keep head and shoulders relaxed on the mat.',
        te: 'తల మరియు భుజాలను మ్యాట్‌పై విశ్రాంతిగా ఉంచండి.',
        hi: 'सिर और कंधों को चटाई पर शिथिल रखें।',
      },
    },
    {
      name: {
        en: '4) Makarasana (Crocodile Pose)',
        te: '4) మకరాసనం',
        hi: '4) मकरासन',
      },
      diagram: 'shavasana',
      what: {
        en: 'Lying prone with forehead resting on stacked forearms and heels turned inward.',
        te: 'బోర్లా పడుకుని నుదుటిని చేతులపై ఉంచి మడమలను లోపలి వైపు తిప్పడం.',
        hi: 'पेट के बल लेटकर माथा मुड़ी बाहों पर टिकाना और एड़ियाँ अंदर की ओर रखना।',
      },
      why: {
        en: 'Deeply decompresses the lower lumbar spine.',
        te: 'నడుము క్రింది వెన్నెముకకు గాఢ విశ్రాంతిని అందిస్తుంది.',
        hi: 'निचली कमर की रीढ़ को गहरा आराम एवं विसंपीड़न देता है।',
      },
      how: {
        en: 'Rest quietly for 2–3 minutes.',
        te: '2–3 నిమిషాలు ప్రశాంతంగా విశ్రాంతి తీసుకోండి.',
        hi: '2–3 मिनट शांत भाव से विश्राम करें।',
      },
      precautions: {
        en: 'Adjust pillow under abdomen if lower back feels compressed.',
        te: 'నడుము నొప్పిగా ఉంటే పొట్ట కింద సన్నటి దిండు ఉంచండి.',
        hi: 'कमर में दबाव लगे तो पेट के नीचे पतला तकिया रखें।',
      },
    },
  ],
  step4SafetyNote: {
    en: 'Strict Contraindication Note: Strictly avoid deep standing forward bends (Uttanasana / Padahastasana) and heavy twisting during acute back pain or sciatica flare-ups.',
    te: 'కఠిన హెచ్చరిక: తీవ్రమైన నడుము నొప్పి లేదా సయాటికా సమయంలో నిలబడి లోతుగా ముందుకు వంగే భంగిమలు (ఉత్తానాసనం / పాదహస్తాసనం) మరియు బలమైన మెలికలను ఖచ్చితంగా నివారించండి.',
    hi: 'सख्त सावधानी: तीव्र कमर दर्द या साइटिका के समय खड़े होकर गहरे आगे झुकने (उत्तानासन / पादहस्तासन) और भारी मोड़ों से पूर्णतः बचें।',
  },
  step5Relaxation: {
    en: '10-minute Shavasana with a pillow or bolster placed under the knees so the lower back rests flat on the floor.',
    te: 'నడుము నేలపై సమాంతరంగా విశ్రాంతి తీసుకునేలా మోకాళ్ల కింద దిండు ఉంచి 10 నిమిషాల శవాసనం సాధన చేయండి.',
    hi: 'निचली कमर को समतल आराम देने हेतु घुटनों के नीचे तकिया या बोल्स्टर रखकर 10 मिनट शवासन करें।',
  },
  step5LifestyleTips: {
    en: [
      'Avoid sitting continuously for more than 40 minutes.',
      'Lift objects by bending your knees, never from the waist.',
      'Consult an orthopedist promptly if numbness or foot weakness occurs.',
    ],
    te: [
      'వరుసగా 40 నిమిషాల కంటే ఎక్కువసేపు ఒకే చోట కూర్చోవద్దు.',
      'వస్తువులను ఎత్తేటప్పుడు నడుము నుండి కాకుండా మోకాళ్లు వంచి ఎత్తండి.',
      'తిమ్మిరి లేదా కాలు బలహీనత కనిపిస్తే వెంటనే ఆర్థోపెడిక్ వైద్యుడిని సంప్రదించండి.',
    ],
    hi: [
      'लगातार 40 मिनट से अधिक एक स्थान पर न बैठें।',
      'कोई भी वस्तु कमर से नहीं बल्कि घुटने मोड़कर उठाएँ।',
      'सुन्नता या पैर में कमजोरी महसूस होने पर तुरंत अस्थि रोग विशेषज्ञ से परामर्श लें।',
    ],
  },
};

const PILES_FISTULA_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Hemorrhoids (piles) and anal fissures/fistula are aggravated by chronic constipation, pelvic venous congestion, and straining. Gentle pelvic-floor toning (Ashwini Mudra), digestive motility postures, and cooling breathwork ease pelvic pressure.',
    te: 'మొలలు (పైల్స్), ఫిషర్ మరియు ఫిస్టులా సమస్యలు దీర్ఘకాలిక మలబద్ధకం, కటి రక్తనాళాల ఒత్తిడి మరియు ముక్కడం వల్ల తీవ్రమవుతాయి. మృదువైన అశ్విని ముద్ర, జీర్ణ చలన భంగిమలు మరియు చల్లబరిచే శ్వాస కటి వలయ ఒత్తిడిని తగ్గిస్తాయి.',
    hi: 'बवासीर (पाइल्स), फिशर और भगंदर दीर्घकालिक कब्ज़, श्रोणि रक्तसंचार जमाव व ज़ोर लगाने से बढ़ते हैं। सौम्य अश्विनी मुद्रा, पाचन गतिशीलता आसन एवं शीतल श्वसन श्रोणि दबाव कम करते हैं।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Sheetali / Sheetkari Pranayama (Cooling Breath)',
        te: '1) శీతలీ / శీత్కారీ ప్రాణాయామం (చల్లబరిచే శ్వాస)',
        hi: '1) शीतली / शीतकारी प्राणायाम (शीतल श्वसन)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Cooling inhalation through the rolled tongue or lightly clenched teeth, followed by nasal exhalation.',
        te: 'నాలుక/దంతాల ద్వారా చల్లని శ్వాస తీసుకుని ముక్కు ద్వారా వదలడం.',
        hi: 'मुड़ी जीभ या हल्के बंद दाँतों से शीतल अंतःश्वास एवं नासिका से उच्छ्वास।',
      },
      why: {
        en: 'Reduces systemic heat and local inflammation.',
        te: 'శరీర వేడిని మరియు స్థానిక మంట/వాపును తగ్గిస్తుంది.',
        hi: 'आंतरिक गर्मी और स्थानीय सूजन को कम करता है।',
      },
      how: {
        en: 'Practice 6–8 slow rounds daily.',
        te: 'ప్రతిరోజూ 6–8 నెమ్మదైన రౌండ్లు సాధన చేయండి.',
        hi: 'प्रतिदिन 6–8 धीमे चक्र करें।',
      },
      when: {
        en: 'Morning on an empty stomach.',
        te: 'ఉదయం ఖాళీ కడుపుతో.',
        hi: 'प्रातः खाली पेट।',
      },
      whoAndPrecautions: {
        en: 'Avoid in cold weather or asthma.',
        te: 'చలి కాలంలో లేదా ఆస్తమా ఉన్నవారు నివారించండి.',
        hi: 'ठंड के मौसम अथवा अस्थमा में न करें।',
      },
    },
    {
      name: {
        en: '2) Anulom Vilom (Alternate Nostril Breathing)',
        te: '2) అనులోమ విలోమ (నాడీ శోధన)',
        hi: '2) अनुलोम विलोम (नाड़ी शोधन)',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Balanced alternate nostril breathing without retention.',
        te: 'కుంభకం లేని సమతుల్య ప్రత్యామ్నాయ నాసికా శ్వాస.',
        hi: 'बिना श्वास रोके संतुलित वैकल्पिक नासिका श्वसन।',
      },
      why: {
        en: 'Relaxes pelvic tension and supports healthy digestion.',
        te: 'కటి వలయ ఒత్తిడిని తగ్గించి ఆరోగ్యకరమైన జీర్ణక్రియకు తోడ్పడుతుంది.',
        hi: 'श्रोणि तनाव शांत कर स्वस्थ पाचन में सहायक है।',
      },
      how: {
        en: 'Practice gently for 8–10 minutes daily.',
        te: 'ప్రతిరోజూ 8–10 నిమిషాలు మృదువుగా సాధన చేయండి.',
        hi: 'प्रतिदिन 8–10 मिनट सहज अभ्यास करें।',
      },
      when: {
        en: 'Morning or evening before meals.',
        te: 'ఉదయం లేదా సాయంత్రం భోజనానికి ముందు.',
        hi: 'प्रातः या संध्या भोजन से पहले।',
      },
      whoAndPrecautions: {
        en: 'Sit on a soft cushion if perineal discomfort exists.',
        te: 'అసౌకర్యం ఉంటే మెత్తటి దిండుపై కూర్చోండి.',
        hi: 'असुविधा होने पर नरम कुशन पर बैठें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Apana Mudra',
        te: '1) అపాన ముద్ర',
        hi: '1) अपान मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Middle and ring fingertips touch the thumb tip.',
        te: 'మధ్య మరియు ఉంగరపు వేళ్ల కొనలను బొటనవేలు కొనకు తాకించడం.',
        hi: 'मध्यमा और अनामिका के सिरे अंगूठे के सिरे से मिलाना।',
      },
      why: {
        en: 'Regulates downward elimination (Apana Vayu) and prevents constipation without straining.',
        te: 'అపాన వాయువును సమతుల్యం చేసి ముక్కకుండా మలబద్ధకాన్ని నివారిస్తుంది.',
        hi: 'अपान वायु को नियंत्रित कर बिना ज़ोर लगाए कब्ज़ रोकने में सहायक है।',
      },
      how: {
        en: 'Hold comfortably with both hands palms upward.',
        te: 'అరచేతులను పైకి ఉంచి రెండు చేతులతో సౌకర్యంగా పట్టుకోండి.',
        hi: 'हथेलियाँ ऊपर रखकर दोनों हाथों से आराम से धारण करें।',
      },
      duration: {
        en: '15 minutes twice daily.',
        te: 'రోజుకు రెండుసార్లు 15 నిమిషాలు.',
        hi: 'प्रतिदिन दो बार 15 मिनट।',
      },
      precautions: {
        en: 'Practice gently with relaxed fingers.',
        te: 'వేళ్లను విశ్రాంతిగా ఉంచి మృదువుగా సాధన చేయండి.',
        hi: 'उँगलियाँ शिथिल रखते हुए कोमलता से करें।',
      },
    },
    {
      name: {
        en: '2) Ashwini Mudra (Pelvic Floor Practice)',
        te: '2) అశ్విని ముద్ర (కటి వలయ సాధన)',
        hi: '2) अश्विनी मुद्रा (पेल्विक फ्लोर अभ्यास)',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Gentle rhythmic contraction and relaxation of the anal sphincter muscles synchronized with breath.',
        te: 'శ్వాసతో సమన్వయం చేస్తూ మలద్వార కండరాలను మృదువుగా బిగించడం మరియు వదలడం.',
        hi: 'श्वास के साथ तालमेल बनाकर गुदा संवरणी मांसपेशियों का सौम्य संकुचन व विश्राम।',
      },
      why: {
        en: 'Improves venous return in the rectal area and strengthens pelvic floor tone.',
        te: 'మలద్వార ప్రాంతంలో రక్త ప్రసరణను మెరుగుపరిచి కటి కండరాలను బలోపేతం చేస్తుంది.',
        hi: 'मलाशय क्षेत्र में रक्त वापसी सुधारकर पेल्विक फ्लोर को मजबूत बनाती है।',
      },
      how: {
        en: '10–15 gentle contractions while lying down with knees bent.',
        te: 'మోకాళ్లు వంచి పడుకుని 10–15 మృదువైన సంకోచ-విశ్రాంతులు చేయండి.',
        hi: 'घुटने मोड़कर लेटे हुए 10–15 सौम्य चक्र करें।',
      },
      duration: {
        en: '10–15 gentle repetitions once or twice daily.',
        te: 'రోజుకు ఒకటి లేదా రెండుసార్లు 10–15 మృదువైన పునరావృతులు.',
        hi: 'प्रतिदिन एक या दो बार 10–15 सौम्य आवृत्तियाँ।',
      },
      precautions: {
        en: 'Do not practice during acute bleeding, severe pain, or active infection without medical approval.',
        te: 'తీవ్ర రక్తస్రావం, అధిక నొప్పి లేదా ఇన్ఫెక్షన్ ఉన్నప్పుడు వైద్యుల అనుమతి లేకుండా సాధన చేయవద్దు.',
        hi: 'तीव्र रक्तस्राव, अधिक दर्द अथवा सक्रिय संक्रमण में चिकित्सक की अनुमति बिना न करें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Pawanmuktasana (Wind-Relieving Pose)',
        te: '1) పవనముక్తాసనం',
        hi: '1) पवनमुक्तासन',
      },
      diagram: 'default-asana',
      what: {
        en: 'Supine knee-to-chest posture.',
        te: 'వెల్లకిలా పడుకుని మోకాళ్లను ఛాతీకి దగ్గరకు తీసుకునే భంగిమ.',
        hi: 'पीठ के बल लेटकर घुटनों को छाती की ओर लाने की मुद्रा।',
      },
      why: {
        en: 'Stimulates peristalsis and relieves bowel stagnation without pelvic strain.',
        te: 'కటిపై ఒత్తిడి లేకుండా ప్రేగుల చలనాన్ని ఉత్తేజపరుస్తుంది.',
        hi: 'श्रोणि पर दबाव डाले बिना आंतों की गतिशीलता बढ़ाकर कब्ज़ दूर करता है।',
      },
      how: {
        en: 'Hold gently for 20–30 seconds per side.',
        te: 'ప్రతి వైపు మృదువుగా 20–30 సెకన్లు ఉండండి.',
        hi: 'प्रत्येक ओर 20–30 सेकंड कोमलता से रुकें।',
      },
      precautions: {
        en: 'Do not strain the neck or press hard if acutely inflamed.',
        te: 'వాపు ఎక్కువగా ఉన్నప్పుడు గట్టిగా ఒత్తవద్దు మరియు మెడను పైకి ఎత్తవద్దు.',
        hi: 'सूजन अधिक होने पर ज़ोर न डालें और गर्दन पर दबाव न रखें।',
      },
    },
    {
      name: {
        en: '2) Viparita Karani (Legs-Up-the-Wall)',
        te: '2) విపరీత కరణి (గోడపై కాళ్లు ఉంచే భంగిమ)',
        hi: '2) विपरीत करणी (दीवार के सहारे पैर)',
      },
      diagram: 'viparita-karani',
      what: {
        en: 'Supine posture with legs elevated vertically on a wall.',
        te: 'వెల్లకిలా పడుకుని కాళ్లను గోడపై నిలువుగా ఉంచే భంగిమ.',
        hi: 'पीठ के बल लेटकर पैरों को दीवार के सहारे ऊपर रखने की मुद्रा।',
      },
      why: {
        en: 'Drains pooled venous blood from the pelvic and hemorrhoidal veins.',
        te: 'కటి మరియు మొలల రక్తనాళాల్లో పేరుకున్న రక్తం తిరిగి ప్రవహించడానికి తోడ్పడుతుంది.',
        hi: 'श्रोणि व बवासीर की शिराओं में जमा रक्त की वापसी आसान बनाता है।',
      },
      how: {
        en: 'Hold peacefully for 5–8 minutes daily.',
        te: 'ప్రతిరోజూ 5–8 నిమిషాలు ప్రశాంతంగా విశ్రాంతి తీసుకోండి.',
        hi: 'प्रतिदिन 5–8 मिनट शांति से बने रहें।',
      },
      precautions: {
        en: 'Avoid with uncontrolled high BP.',
        te: 'అనియంత్రిత అధిక బీపీ ఉన్నవారు నివారించండి.',
        hi: 'अनियंत्रित उच्च बीपी में न करें।',
      },
    },
    {
      name: {
        en: '3) Vajrasana (Thunderbolt Pose — With Cushion Support)',
        te: '3) వజ్రాసనం (దిండు ఆధారంతో)',
        hi: '3) वज्रासन (कुशन सहारे सहित)',
      },
      diagram: 'sukhasana',
      what: {
        en: 'Seated posture after meals with soft padding.',
        te: 'మెత్తటి ఆధారంతో భోజనం తర్వాత కూర్చునే వజ్రాసనం.',
        hi: 'भोजन के बाद नरम सहारे के साथ बैठने की मुद्रा।',
      },
      why: {
        en: 'Enhances digestion and prevents constipation.',
        te: 'జీర్ణక్రియను మెరుగుపరిచి మలబద్ధకాన్ని నివారిస్తుంది.',
        hi: 'पाचन बेहतर बनाकर कब्ज़ से बचाव करता है।',
      },
      how: {
        en: 'Sit comfortably for 5 minutes after meals.',
        te: 'భోజనం తర్వాత 5 నిమిషాలు సౌకర్యంగా కూర్చోండి.',
        hi: 'भोजन के बाद 5 मिनट आराम से बैठें।',
      },
      precautions: {
        en: 'Place a soft folded blanket under ankles/buttocks so there is zero direct pressure on the perineum.',
        te: 'మూల భాగంపై నేరుగా ఒత్తిడి పడకుండా మడమలు/నడుము కింద మెత్తటి దుప్పటి ఉంచండి.',
        hi: 'संवेदनशील स्थान पर सीधा दबाव न पड़े इसके लिए टखनों व कूल्हों के नीचे नरम कंबल रखें।',
      },
    },
  ],
  step4SafetyNote: {
    en: 'Strict Contraindication Note: Avoid Malasana (deep squatting) and heavy straining postures during active bleeding or acute swelling.',
    te: 'కఠిన హెచ్చరిక: రక్తస్రావం లేదా తీవ్ర వాపు ఉన్న సమయంలో మాలాసనం (లోతుగా గొంతు కూర్చోవడం) మరియు అధిక ఒత్తిడి భంగిమలను ఖచ్చితంగా నివారించండి.',
    hi: 'सख्त सावधानी: सक्रिय रक्तस्राव या तीव्र सूजन के समय मलासन (गहरा बैठना) एवं भारी ज़ोर वाले आसनों से पूर्णतः बचें।',
  },
  step5Relaxation: {
    en: '10-minute Shavasana with slow, softening abdominal breath.',
    te: 'నెమ్మదైన ఉదర శ్వాసతో 10 నిమిషాల ప్రశాంత శవాసనం సాధన చేయండి.',
    hi: 'धीमे एवं कोमल उदर श्वसन के साथ 10 मिनट शवासन करें।',
  },
  step5LifestyleTips: {
    en: [
      'Eat a high-fiber diet (fruits, vegetables, soaked raisins/figs, whole grains).',
      'Drink 2.5–3 liters of water daily.',
      'Avoid spicy/processed foods and prolonged sitting on hard surfaces.',
      'Seek prompt surgical/medical evaluation for persistent bleeding or fistula discharge.',
    ],
    te: [
      'పీచుపదార్థం సమృద్ధిగా ఉండే పండ్లు, కూరగాయలు, నానబెట్టిన ఎండుద్రాక్ష/అంజీర్ మరియు తృణధాన్యాలు తీసుకోండి.',
      'రోజుకు 2.5–3 లీటర్ల నీరు తప్పనిసరిగా త్రాగండి.',
      'కారంగా/ప్రాసెస్ చేసిన ఆహారాలు మరియు గట్టి నేలపై ఎక్కువసేపు కూర్చోవడాన్ని నివారించండి.',
      'నిరంతర రక్తస్రావం లేదా ఫిస్టులా స్రావం ఉంటే వెంటనే శస్త్రచికిత్స/వైద్య నిపుణులను సంప్రదించండి.',
    ],
    hi: [
      'उच्च फाइबर युक्त आहार (फल, सब्ज़ियाँ, भिगोई किशमिश/अंजीर, साबुत अनाज) लें।',
      'प्रतिदिन 2.5–3 लीटर पानी पिएँ।',
      'तीखे/प्रोसेस्ड भोजन एवं कठोर सतह पर देर तक बैठने से बचें।',
      'लगातार रक्तस्राव अथवा भगंदर स्राव होने पर तुरंत चिकित्सकीय/शल्य परीक्षण करवाएँ।',
    ],
  },
};

// =========================================================================
// ALL 37 TOPICS (17 Conditions + 15 Goals + 5 Allied Support)
// =========================================================================
export const THERAPY_TOPICS: TherapyTopic[] = [
  // TAB 1: HEALTH CONDITIONS & THERAPY (17 Topics)
  {
    id: 'stress-anxiety',
    index: 1,
    tab: 'conditions',
    legacyDiseaseId: 'stress-anxiety',
    isComplete: true,
    title: { en: 'Yoga for Stress Relief', te: 'ఒత్తిడి నివారణకు యోగ', hi: 'तनाव मुक्ति के लिए योग' },
    shortDesc: { en: 'Nervous-system calming breathwork, mudras, and gentle movement to ease daily tension.', te: 'రోజువారీ ఒత్తిడిని తగ్గించే శ్వాస, ముద్ర మరియు సౌమ్య యోగ సాధనలు.', hi: 'दैनिक तनाव घटाने हेतु शांत श्वसन, मुद्रा एवं सौम्य योगाभ्यास।' },
    content: STRESS_RELIEF_CONTENT,
  },
  {
    id: 'hypertension-heart-health',
    index: 2,
    tab: 'conditions',
    isComplete: true,
    title: { en: 'Yoga for Hypertension & Heart Health', te: 'హైపర్‌టెన్షన్ & గుండె ఆరోగ్యానికి యోగ', hi: 'उच्च रक्तचाप एवं हृदय स्वास्थ्य के लिए योग' },
    shortDesc: { en: 'Integrated vascular relaxation and heart-safe calming practices supporting cardiac wellness.', te: 'రక్తనాళాల విశ్రాంతి & గుండె భద్రతతో కూడిన ప్రశాంత సాధనలు.', hi: 'रक्तवाहिनियों के विश्राम एवं हृदय स्वास्थ्य हेतु सौम्य योग।' },
    content: HYPERTENSION_HEART_HEALTH_CONTENT,
  },
  {
    id: 'diabetes-mellitus',
    index: 3,
    tab: 'conditions',
    legacyDiseaseId: 'diabetes-mellitus',
    isComplete: true,
    title: { en: 'Yoga for Diabetic', te: 'మధుమేహానికి యోగ', hi: 'मधुमेह के लिए योग' },
    shortDesc: { en: 'Metabolic regulation, gentle abdominal stimulation, and stress-reducing daily routine.', te: 'జీవక్రియ సమతుల్యత మరియు ఒత్తిడి తగ్గింపుతో కూడిన మధుమేహ యోగ.', hi: 'चयापचय संतुलन एवं तनाव मुक्ति आधारित मधुमेह योग।' },
    content: DIABETES_CONTENT,
  },
  {
    id: 'hypertension-anxiety',
    index: 4,
    tab: 'conditions',
    isComplete: true,
    title: { en: 'Yoga for Hypertension & Anxiety', te: 'హైపర్‌టెన్షన్ & ఆందోళనకు యోగ', hi: 'उच्च रक्तचाप एवं चिंता के लिए योग' },
    shortDesc: { en: 'Dual calming sequences designed to ease nervous restlessness and support blood pressure.', te: 'నాడీ ఆందోళనను తగ్గించి రక్తపోటు సమతుల్యతకు తోడ్పడే సాధనలు.', hi: 'मानसिक व्याकुलता शांत कर रक्तचाप संतुलित करने वाला अभ्यास।' },
    content: HYPERTENSION_ANXIETY_CONTENT,
  },
  {
    id: 'high-bp',
    index: 5,
    tab: 'conditions',
    legacyDiseaseId: 'high-bp',
    isComplete: true,
    title: { en: 'Yoga for BP (Blood Pressure)', te: 'బీపీ (రక్తపోటు) కోసం యోగ', hi: 'बीपी (रक्तचाप) के लिए योग' },
    shortDesc: { en: 'Complete 5-step protocol with Chandra Bhedana, Anulom Vilom, Bhramari, Apana Vayu Mudra, safe asanas, and Shavasana.', te: 'చంద్ర భేదన, అనులోమ విలోమ, భ్రామరీ, అపాన వాయు ముద్ర, సురక్షిత ఆసనాలు & శవాసనంతో కూడిన పూర్తి 5-దశల మార్గదర్శి.', hi: 'चंद्र भेदन, अनुलोम विलोम, भ्रामरी, अपान वायु मुद्रा, सुरक्षित आसन व शवासन सहित संपूर्ण 5-चरणीय मार्गदर्शिका।' },
    content: HIGH_BP_CONTENT,
  },
  {
    id: 'gas-acidity-ibs',
    index: 6,
    tab: 'conditions',
    legacyDiseaseId: 'gas-acidity-ibs',
    isComplete: true,
    title: { en: 'Yoga for Gastritis & Indigestion', te: 'గ్యాస్ట్రిటిస్ & అజీర్ణానికి యోగ', hi: 'गैस्ट्राइटिस एवं अपच के लिए योग' },
    shortDesc: { en: 'Digestive harmony, acidity relief, and soothing gut–brain balance.', te: 'యాసిడిటీ, గ్యాస్ మరియు జీర్ణ సమస్యల ఉపశమన సాధనలు.', hi: 'अम्लता, गैस एवं पाचन संतुलन हेतु सौम्य योग।' },
    content: GASTRITIS_INDIGESTION_CONTENT,
  },
  {
    id: 'bronchial-asthma',
    index: 7,
    tab: 'conditions',
    legacyDiseaseId: 'bronchial-asthma',
    isComplete: true,
    title: { en: 'Yoga for Asthma & Sinus', te: 'ఆస్తమా & సైనస్ కోసం యోగ', hi: 'दमा एवं साइनस के लिए योग' },
    shortDesc: { en: 'Gentle respiratory expansion and sinus-clearing breath awareness.', te: 'శ్వాసకోశ విస్తరణ & సైనస్ ఉపశమన శ్వాస సాధనలు.', hi: 'श्वसन विस्तार एवं साइनस आराम हेतु कोमल प्राणायाम।' },
    content: ASTHMA_SINUS_CONTENT,
  },
  {
    id: 'low-back-pain-sciatica',
    index: 8,
    tab: 'conditions',
    legacyDiseaseId: 'low-back-pain-sciatica',
    isComplete: true,
    title: { en: 'Yoga for Back Pain & Sciatica', te: 'నడుము నొప్పి & సయాటికాకు యోగ', hi: 'कमर दर्द एवं साइटिका के लिए योग' },
    shortDesc: { en: 'Spinal decompression, safe hip mobility, and supportive core alignment.', te: 'వెన్నెముక ఉపశమనం & తుంటి కదలికల సురక్షిత సాధనలు.', hi: 'रीढ़ आराम एवं सुरक्षित कोर मजबूती हेतु योग।' },
    content: BACK_PAIN_SCIATICA_CONTENT,
  },
  {
    id: 'piles-fistula',
    index: 9,
    tab: 'conditions',
    isComplete: true,
    title: { en: 'Yoga for Piles & Fistula', te: 'పైల్స్ & ఫిస్టులా కోసం యోగ', hi: 'बवासीर एवं भगंदर के लिए योग' },
    shortDesc: { en: 'Pelvic-floor ease, bowel regularity support, and non-straining postures.', te: 'కటి వలయ విశ్రాంతి & ఒత్తిడి లేని సున్నిత ఆసనాలు.', hi: 'पेल्विक आराम एवं बिना दबाव वाले सौम्य अभ्यास।' },
    content: PILES_FISTULA_CONTENT,
  },
  {
    id: 'migraine-headache',
    index: 10,
    tab: 'conditions',
    legacyDiseaseId: 'migraine-headache',
    title: { en: 'Yoga for Headache & Migraine', te: 'తలనొప్పి & మైగ్రేన్ కోసం యోగ', hi: 'सिरदर्द एवं माइग्रेन के लिए योग' },
    shortDesc: { en: 'Cooling breathwork and neck-shoulder tension release for calm clarity.', te: 'చల్లని శ్వాస & మెడ-భుజాల ఒత్తిడి తగ్గింపు సాధనలు.', hi: 'शीतल श्वसन एवं गर्दन-कंधे तनाव मुक्ति अभ्यास।' },
  },
  {
    id: 'spondylitis',
    index: 11,
    tab: 'conditions',
    title: { en: 'Yoga for Spondylitis', te: 'స్పాండిలైటిస్ కోసం యోగ', hi: 'स्पॉन्डिलाइटिस के लिए योग' },
    shortDesc: { en: 'Posture restoration and gentle cervical–thoracic mobility without strain.', te: 'భంగిమ సవరణ & మెడ కదలికల సురక్షిత సాధనలు.', hi: 'मुद्रा सुधार एवं ग्रीवा-वक्ष की सौम्य गतिशीलता।' },
  },
  {
    id: 'arthritis-joint-pain',
    index: 12,
    tab: 'conditions',
    legacyDiseaseId: 'arthritis-joint-pain',
    title: { en: 'Yoga for Arthritis & Knee Pain', te: 'ఆర్థరైటిస్ & మోకాళ్ల నొప్పికి యోగ', hi: 'गठिया एवं घुटनों के दर्द के लिए योग' },
    shortDesc: { en: 'Low-impact joint loosening and gentle stability support.', te: 'కీళ్ల కదలికల సున్నిత వ్యాయామాలు & స్థిరత్వం.', hi: 'निम्न-प्रभाव संधि संचालन एवं स्थिरता सहयोग।' },
  },
  {
    id: 'eyesight',
    index: 13,
    tab: 'conditions',
    title: { en: 'Yoga for Eyesight', te: 'కంటి చూపు కోసం యోగ', hi: 'दृष्टि सुधार के लिए योग' },
    shortDesc: { en: 'Ocular relaxation, warm palming, and visual fatigue recovery.', te: 'కంటి కండరాల వ్యాయామాలు & పామింగ్ విశ్రాంతి.', hi: 'नेत्र व्यायाम, पामिंग विश्राम एवं स्क्रीन थकान मुक्ति।' },
  },
  {
    id: 'heart-problems',
    index: 14,
    tab: 'conditions',
    legacyDiseaseId: 'heart-problems',
    title: { en: 'Yoga for Heart Health', te: 'గుండె ఆరోగ్యానికి యోగ', hi: 'हृदय स्वास्थ्य के लिए योग' },
    shortDesc: { en: 'Gentle restorative cardiac yoga and parasympathetic recovery.', te: 'సౌమ్య హృదయ సంరక్షణ & విశ్రాంతి సాధనలు.', hi: 'सौम्य हृदय संरक्षण एवं विश्राम योगाभ्यास।' },
  },
  {
    id: 'pcos-pcod',
    index: 15,
    tab: 'conditions',
    legacyDiseaseId: 'pcos-pcod',
    title: { en: 'Yoga for PCOD & Irregular Periods', te: 'పీసీఓడీ & అనియమిత నెలసరికి యోగ', hi: 'पीसीओडी एवं अनियमित मासिक धर्म के लिए योग' },
    shortDesc: { en: 'Pelvic circulation and calm endocrine harmony for women.', te: 'కటి రక్త ప్రసరణ & హార్మోన్ సమతుల్యత సాధనలు.', hi: 'श्रोणि रक्तसंचार एवं हार्मोनल संतुलन योग।' },
  },
  {
    id: 'thyroid-general',
    index: 16,
    tab: 'conditions',
    legacyDiseaseId: 'thyroid-general',
    title: { en: 'Yoga for Hormonal Balance', te: 'హార్మోన్ల సమతుల్యతకు యోగ', hi: 'हार्मोनल संतुलन के लिए योग' },
    shortDesc: { en: 'Endocrine-friendly gentle breathwork, neck ease, and daily rhythm.', te: 'హార్మోన్ల సమతుల్యతకు తోడ్పడే శ్వాస & దినచర్య.', hi: 'अंतःस्रावी संतुलन हेतु सौम्य श्वसन व दिनचर्या।' },
  },
  {
    id: 'hyperactivity',
    index: 17,
    tab: 'conditions',
    title: { en: 'Yoga for Hyperactivity', te: 'హైపర్‌యాక్టివిటీ కోసం యోగ', hi: 'अतिसक्रियता के लिए योग' },
    shortDesc: { en: 'Grounding balance poses and calming rhythm breath for steady focus.', te: 'స్థిరమైన సమతుల్య భంగిమలు & ప్రశాంత ఏకాగ్రత సాధనలు.', hi: 'संतुलनकारी आसन एवं शांत एकाग्रता अभ्यास।' },
  },

  // TAB 2: SPECIALIZED YOGA & WELLNESS GOALS (15 Topics)
  {
    id: 'breathing-pranayama',
    index: 18,
    tab: 'goals',
    title: { en: 'Breathing Techniques (Pranayama)', te: 'శ్వాస పద్ధతులు (ప్రాణాయామం)', hi: 'श्वसन तकनीकें (प्राणायाम)' },
    shortDesc: { en: 'Classical diaphragmatic, balancing, and cooling breath techniques.', te: 'శాస్త్రీయ సమతుల్య & చల్లబరిచే ప్రాణాయామ పద్ధతులు.', hi: 'शास्त्रीय संतुलनकारी एवं शीतल प्राणायाम अभ्यास।' },
  },
  {
    id: 'power-advanced-yoga',
    index: 19,
    tab: 'goals',
    title: { en: 'Power & Advanced Yoga', te: 'పవర్ & అడ్వాన్స్‌డ్ యోగ', hi: 'पावर एवं उन्नत योग' },
    shortDesc: { en: 'Dynamic strength, balance, and breath-linked vinyasa sequences.', te: 'కండరాల శక్తి & సమతుల్య డైనమిక్ సాధనలు.', hi: 'शक्ति, संतुलन एवं श्वास-समन्वित गतिशील क्रम।' },
  },
  {
    id: 'chair-yoga',
    index: 20,
    tab: 'goals',
    title: { en: 'Chair Yoga', te: 'చైర్ యోగ', hi: 'चेयर योग' },
    shortDesc: { en: 'Accessible seated stretches for seniors, desks, and gentle recovery.', te: 'వయోవృద్ధులు & ఆఫీస్ ఉద్యోగులకు సులభ కూర్చున్న యోగ.', hi: 'वरिष्ठ नागरिकों व कार्यालय कर्मियों हेतु सरल कुर्सी योग।' },
  },
  {
    id: 'meditation-yoga',
    index: 21,
    tab: 'goals',
    title: { en: 'Meditation Yoga', te: 'ధ్యాన యోగ', hi: 'ध्यान योग' },
    shortDesc: { en: 'Integration of posture, breath withdrawal, and meditative absorption.', te: 'ఆసనం, ప్రాణాయామం & ధ్యానం సమన్వయ సాధన.', hi: 'आसन, प्रत्याहार एवं ध्यान का संतुलित समन्वय।' },
  },
  {
    id: 'yoga-for-beginners',
    index: 22,
    tab: 'goals',
    title: { en: 'Yoga for Beginners', te: 'బిగినర్స్ కోసం యోగ', hi: 'शुरुआती लोगों के लिए योग' },
    shortDesc: { en: 'Foundational posture alignment, safe breathing, and steady routines.', te: 'ప్రాథమిక భంగిమలు & సురక్షిత శ్వాస పునాదులు.', hi: 'आधारभूत मुद्राएँ एवं सुरक्षित श्वसन शुरुआत।' },
  },
  {
    id: 'meditation',
    index: 23,
    tab: 'goals',
    title: { en: 'Meditation', te: 'ధ్యానం', hi: 'ध्यान (मेडिटेशन)' },
    shortDesc: { en: 'Breath observation, mantra japa, and mindful silence.', te: 'శ్వాస పరిశీలన, మంత్ర జపం & మౌన ధ్యానం.', hi: 'श्वास अवलोकन, मंत्र जप एवं शांत सजगता।' },
  },
  {
    id: 'yoga-nidra',
    index: 24,
    tab: 'goals',
    title: { en: 'Yoga Nidra', te: 'యోగ నిద్ర', hi: 'योग निद्रा' },
    shortDesc: { en: 'Guided conscious rest restoring nervous-system clarity.', te: 'గాఢ విశ్రాంతి & శక్తి పునరుద్ధరణ యోగ నిద్ర.', hi: 'गहरे विश्राम एवं स्पष्टता हेतु निर्देशित योग निद्रा।' },
  },
  {
    id: 'concentration-memory',
    index: 25,
    tab: 'goals',
    title: { en: 'Yoga for Concentration & Memory', te: 'ఏకాగ్రత & జ్ఞాపకశక్తి కోసం యోగ', hi: 'एकाग्रता एवं स्मृति के लिए योग' },
    shortDesc: { en: 'Balance, alternate breathing, and Dharana focus practices.', te: 'సమతుల్య ఆసనాలు & ధారణ ఏకాగ్రత సాధనలు.', hi: 'संतुलन, नाड़ी शोधन एवं धारणा ध्यान अभ्यास।' },
  },
  {
    id: 'obesity',
    index: 26,
    tab: 'goals',
    hasBmiCalculator: true,
    legacyDiseaseId: 'obesity',
    title: { en: 'Weight Loss Yoga', te: 'బరువు తగ్గడానికి యోగ', hi: 'वज़न प्रबंधन योग' },
    shortDesc: { en: 'Metabolic flows, BMI calculator, and mindful eating habits.', te: 'జీవక్రియ సాధన, BMI లెక్కింపు & మితాహార మార్గదర్శకం.', hi: 'चयापचय अभ्यास, बीएमआई गणना एवं संतुलित आहार।' },
  },
  {
    id: 'body-toning',
    index: 27,
    tab: 'goals',
    title: { en: 'Yoga for Belly, Thighs & Shoulder Toning', te: 'పొట్ట, తొడలు & భుజాల టోనింగ్ యోగ', hi: 'पेट, जांघों एवं कंधों की टोनिंग योग' },
    shortDesc: { en: 'Functional core, lower-body, and upper-body strength flows.', te: 'కోర్, తొడలు & భుజాల బలోపేత యోగ సాధన.', hi: 'कोर, निचले शरीर एवं कंधों की मजबूती हेतु क्रम।' },
  },
  {
    id: 'prenatal-yoga',
    index: 28,
    tab: 'goals',
    title: { en: 'Prenatal Yoga', te: 'గర్భధారణ యోగ (ప్రీనేటల్)', hi: 'प्रसवपूर्व योग (प्रीनेटल)' },
    shortDesc: { en: 'Physician-approved gentle pelvic preparation and calm breathwork.', te: 'వైద్యుల అనుమతితో సురక్షిత గర్భధారణ యోగ సాధన.', hi: 'चिकित्सकीय अनुमति से सुरक्षित प्रसवपूर्व योग।' },
  },
  {
    id: 'postnatal-yoga',
    index: 29,
    tab: 'goals',
    title: { en: 'Postnatal Yoga', te: 'ప్రసవానంతర యోగ (పోస్ట్‌నేటల్)', hi: 'प्रसवोत्तर योग (पोस्टनेटल)' },
    shortDesc: { en: 'Gentle pelvic recovery, posture relief, and maternal rest.', te: 'ప్రసవానంతర శక్తి పునరుద్ధరణ & సౌమ్య సాధన.', hi: 'प्रसव के बाद ऊर्जा पुनर्प्राप्ति एवं सौम्य योग।' },
  },
  {
    id: 'face-yoga',
    index: 30,
    tab: 'goals',
    title: { en: 'Face Yoga', te: 'ఫేస్ యోగ', hi: 'फेस योग' },
    shortDesc: { en: 'Facial muscle relaxation, jaw-tension release, and glowing breath.', te: 'ముఖ కండరాల విశ్రాంతి & సహజ తేజస్సు సాధనలు.', hi: 'मुख मांसपेशी आराम एवं जबड़ा तनाव मुक्ति।' },
  },
  {
    id: 'yoga-for-fitness',
    index: 31,
    tab: 'goals',
    title: { en: 'Yoga for Fitness', te: 'ఫిట్‌నెస్ కోసం యోగ', hi: 'फिटनेस के लिए योग' },
    shortDesc: { en: 'Daily stamina, joint mobility, and balanced restorative recovery.', te: 'రోజువారీ శక్తి, కీళ్ల చలనం & ఫిట్‌నెస్ యోగ.', hi: 'दैनिक सहनशक्ति, गतिशीलता एवं फिटनेस योग।' },
  },
  {
    id: 'surya-namaskara',
    index: 32,
    tab: 'goals',
    title: { en: 'Surya Namaskara', te: 'సూర్య నమస్కారాలు', hi: 'सूर्य नमस्कार' },
    shortDesc: { en: '12-step dynamic salutation uniting spine, breath, and focus.', te: '12 దశల శాస్త్రీయ సూర్య నమస్కార క్రమం.', hi: 'रीढ़, श्वास व ध्यान जोड़ने वाला 12-चरणीय सूर्य नमस्कार।' },
  },

  // TAB 3: ALLIED FITNESS & LIFESTYLE SUPPORT (5 Topics)
  {
    id: 'zumba',
    index: 33,
    tab: 'allied',
    title: { en: 'Zumba', te: 'జుంబా', hi: 'ज़ुम्बा' },
    shortDesc: { en: 'Joyful rhythmic cardio dance paired safely with recovery stretching.', te: 'ఆనందకరమైన లయబద్ధ నృత్య ఫిట్‌నెస్.', hi: 'आनंददायक लयबद्ध कार्डियो नृत्य फिटनेस।' },
  },
  {
    id: 'physiotherapy',
    index: 34,
    tab: 'allied',
    title: { en: 'Physiotherapy', te: 'ఫిజియోథెరపీ', hi: 'फ़िज़ियोथेरेपी' },
    shortDesc: { en: 'Clinical mobility rehabilitation integrated with gentle yoga.', te: 'సురక్షిత కదలికల పునరావాస మార్గదర్శనం.', hi: 'सुरक्षित गतिशीलता पुनर्प्राप्ति मार्गदर्शन।' },
  },
  {
    id: 'fitness-gym-coach',
    index: 35,
    tab: 'allied',
    title: { en: 'Fitness & Gym Coach', te: 'ఫిట్‌నెస్ & జిమ్ కోచ్', hi: 'फिटनेस एवं जिम कोच' },
    shortDesc: { en: 'Progressive resistance training balanced with restorative yoga.', te: 'కండరాల శక్తి & యోగ సమన్వయ శిక్షణ.', hi: 'शक्ति प्रशिक्षण एवं योग का संतुलित समन्वय।' },
  },
  {
    id: 'dietician',
    index: 36,
    tab: 'allied',
    title: { en: 'Dietician', te: 'డైటీషియన్', hi: 'आहार विशेषज्ञ (डाइटिशियन)' },
    shortDesc: { en: 'Clinical nutrition harmonized with classical yogic Mitahara.', te: 'పోషకాహార శాస్త్రం & యోగ మితాహార సమన్వయం.', hi: 'पोषण विज्ञान एवं योगिक मिताहार का समन्वय।' },
  },
  {
    id: 'psychological-counselling',
    index: 37,
    tab: 'allied',
    title: { en: 'Psychological Counselling', te: 'సైకలాజికల్ కౌన్సెలింగ్', hi: 'मनोवैज्ञानिक परामर्श' },
    shortDesc: { en: 'Compassionate emotional wellness complementing daily meditation.', te: 'భావోద్వేగ ఆరోగ్యం & ధ్యాన సహాయక మార్గదర్శనం.', hi: 'भावनात्मक स्वास्थ्य एवं ध्यान का सहयोग।' },
  },
];

export function resolveTherapyContent(
  topic: TherapyTopic,
  language: LanguageCode
): FiveStepContent {
  if (topic.content) {
    return topic.content;
  }

  return {
    step1Overview: {
      en: `${topic.shortDesc.en} Full 5-step curated content for "${topic.title.en}" is structured and ready to be populated in our upcoming batch update.`,
      te: `${topic.shortDesc.te} "${topic.title.te}" కోసం పూర్తి 5-దశల వివరాలను తదుపరి అప్‌డేట్‌లో జోడించేందుకు ఈ నిర్మాణం సిద్ధంగా ఉంది.`,
      hi: `${topic.shortDesc.hi} "${topic.title.hi}" की संपूर्ण 5-चरणीय विस्तृत सामग्री अगले अपडेट में जोड़े जाने हेतु तैयार है।`,
    },
    step2Pranayamas: [
      {
        name: {
          en: 'Anulom Vilom (Alternate Nostril Breathing)',
          te: 'అనులోమ విలోమ (నాడీ శోధన)',
          hi: 'अनुलोम विलोम (नाड़ी शोधन)',
        },
        diagram: 'default-pranayama',
        what: {
          en: 'Gentle balanced breathing through alternate nostrils without retention.',
          te: 'శ్వాసను ఆపకుండా రెండు నాసికా రంధ్రాలతో చేసే నెమ్మదైన శ్వాస.',
          hi: 'बिना श्वास रोके दोनों नासिकाओं से किया जाने वाला सहज श्वसन।',
        },
        why: {
          en: 'Calms the nervous system and builds foundational breath awareness.',
          te: 'నాడీ వ్యవస్థను శాంతపరిచి ప్రాథమిక శ్వాస అవగాహనను పెంచుతుంది.',
          hi: 'तंत्रिका तंत्र को शांत कर श्वास जागरूकता बढ़ाता है।',
        },
        how: {
          en: 'Sit upright comfortably and breathe smoothly for 5–10 minutes.',
          te: 'నిటారుగా కూర్చుని 5–10 నిమిషాలు నెమ్మదిగా సాధన చేయండి.',
          hi: 'सीधे बैठकर 5–10 मिनट सहज अभ्यास करें।',
        },
        when: {
          en: 'Morning on an empty stomach or quiet evening.',
          te: 'ఉదయం ఖాళీ కడుపుతో లేదా సాయంత్రం.',
          hi: 'प्रातः खाली पेट या संध्या को।',
        },
        whoAndPrecautions: {
          en: 'Avoid breath holds if managing BP, pregnancy, or dizziness.',
          te: 'బీపీ, గర్భధారణ లేదా తల తిరుగుతున్నప్పుడు శ్వాసను బంధించవద్దు.',
          hi: 'बीपी, गर्भावस्था या चक्कर होने पर श्वास न रोकें।',
        },
      },
    ],
    step3Mudras: [
      {
        name: {
          en: 'Gyan / Chin Mudra',
          te: 'జ్ఞాన / చిన్ ముద్ర',
          hi: 'ज्ञान / चिन मुद्रा',
        },
        diagram: 'gyan-mudra',
        what: {
          en: 'Tip of index finger gently touches thumb tip with remaining fingers straight.',
          te: 'చూపుడు వేలు కొనను బొటనవేలు కొనకు మృదువుగా తాకించడం.',
          hi: 'तर्जनी एवं अंगूठे के सिरों को कोमलता से मिलाना।',
        },
        why: {
          en: 'Encourages calm concentration and steady breath.',
          te: 'ప్రశాంత ఏకాగ్రత మరియు స్థిర శ్వాసకు తోడ్పడుతుంది.',
          hi: 'शांत एकाग्रता और स्थिर श्वास में सहायक।',
        },
        how: {
          en: 'Rest palms upward on knees while seated comfortably.',
          te: 'అరచేతులు పైకి చూసేలా మోకాళ్లపై ఉంచి కూర్చోండి.',
          hi: 'हथेलियाँ ऊपर रखकर घुटनों पर टिकाएँ।',
        },
        duration: {
          en: '10–15 minutes daily',
          te: 'రోజుకు 10–15 నిమిషాలు',
          hi: 'प्रतिदिन 10–15 मिनट',
        },
        precautions: {
          en: 'Keep fingers, wrists, and shoulders relaxed.',
          te: 'వేళ్లు, మణికట్లు మరియు భుజాలను విశ్రాంతిగా ఉంచండి.',
          hi: 'उँगलियाँ, कलाइयाँ व कंधे सहज रखें।',
        },
      },
    ],
    step4Asanas: [
      {
        name: {
          en: 'Sukhasana (Seated Grounding Alignment)',
          te: 'సుఖాసనం (స్థిర ఆసనం)',
          hi: 'सुखासन (स्थिर बैठक मुद्रा)',
        },
        diagram: 'sukhasana',
        what: {
          en: 'Upright cross-legged seat supporting effortless breath awareness.',
          te: 'సహజ శ్వాస కోసం నిటారుగా కూర్చునే భంగిమ.',
          hi: 'सहज श्वसन हेतु सीधी रीढ़ वाली बैठक मुद्रा।',
        },
        why: {
          en: 'Cultivates calm posture and prepares body for deeper practices.',
          te: 'ప్రశాంత భంగిమను ఇచ్చి లోతైన సాధనకు శరీరాన్ని సిద్ధం చేస్తుంది.',
          hi: 'शांत मुद्रा प्रदान कर गहन अभ्यास की तैयारी करता है।',
        },
        how: {
          en: 'Sit tall on a mat or folded blanket for 3–5 minutes with relaxed jaw.',
          te: 'మ్యాట్ లేదా మడిచిన దుప్పటిపై 3–5 నిమిషాలు విశ్రాంతిగా కూర్చోండి.',
          hi: 'चटाई या मुड़े कंबल पर 3–5 मिनट सहजता से बैठें।',
        },
        when: {
          en: 'Start or end of daily practice.',
          te: 'సాధన ప్రారంభంలో లేదా చివరిలో.',
          hi: 'अभ्यास के आरंभ या अंत में।',
        },
        precautions: {
          en: 'Use cushion support under hips or sit in a chair if knees ache.',
          te: 'మోకాళ్ల నొప్పి ఉంటే దిండు లేదా కుర్చీని ఉపయోగించండి.',
          hi: 'घुटनों में दर्द होने पर कुशन या कुर्सी का सहारा लें।',
        },
      },
    ],
    step5Relaxation: {
      en: 'Close practice with 5–10 minutes of Shavasana or guided Yoga Nidra using slow abdominal breathing.',
      te: 'నెమ్మదైన ఉదర శ్వాసతో 5–10 నిమిషాల శవాసనం లేదా యోగ నిద్రతో సాధనను ముగించండి.',
      hi: 'धीमे उदर श्वसन के साथ 5–10 मिनट शवासन अथवा योग निद्रा से अभ्यास पूर्ण करें।',
    },
    step5LifestyleTips: {
      en: [
        'Follow warm, seasonal home-cooked Sattvic meals and regular hydration.',
        'Maintain a consistent sleep window and daily outdoor light exposure.',
        'Consult a qualified physician or specialist before modifying any ongoing medical care.',
      ],
      te: [
        'తాజా, కాలానుగుణ సాత్విక ఆహారం మరియు సరిపడా నీరు తీసుకోండి.',
        'నిర్దిష్ట నిద్ర సమయాన్ని మరియు రోజువారీ నడకను పాటించండి.',
        'కొనసాగుతున్న వైద్య చికిత్సలో మార్పుల కోసం ఎల్లప్పుడూ వైద్యుల సలహా తీసుకోండి.',
      ],
      hi: [
        'ताज़ा, मौसमी सात्विक भोजन एवं पर्याप्त जल सेवन अपनाएँ।',
        'नियमित निद्रा समय एवं दैनिक टहलने को दिनचर्या में रखें।',
        'किसी भी चिकित्सीय परिवर्तन से पूर्व योग्य चिकित्सक से परामर्श लें।',
      ],
    },
  };
}

export function getLocalizedTitle(topic: TherapyTopic, language: LanguageCode): string {
  return pickText(topic.title, language);
}
