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
// COMPLETE 5-STEP CONTENT: BATCH 2 (REMAINING 8 TAB 1 HEALTH CONDITIONS)
// =========================================================================

const HEADACHE_MIGRAINE_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Tension headaches and migraines are frequently linked to cervical muscle tightness, sensory overload, irregular sleep, and autonomic nervous system imbalance. Gentle cooling breathwork, neck release, and restorative poses reduce frequency and intensity between episodes.',
    te: 'టెన్షన్ తలనొప్పి మరియు మైగ్రేన్ తరచుగా మెడ కండరాల బిగుతు, ఇంద్రియ అలసట, అనియమిత నిద్ర మరియు నాడీ వ్యవస్థ అసమతుల్యతతో ముడిపడి ఉంటాయి. మృదువైన చల్లబరిచే శ్వాస, మెడ విశ్రాంతి మరియు సౌమ్య భంగిమలు నొప్పి తరచుదనాన్ని మరియు తీవ్రతను తగ్గిస్తాయి.',
    hi: 'तनाव सिरदर्द और माइग्रेन प्रायः गर्दन की मांसपेशियों की जकड़न, संवेदी थकान, अनियमित नींद और तंत्रिका असंतुलन से जुड़े होते हैं। सौम्य शीतल श्वसन, गर्दन विश्राम व पुनर्योजी आसन दौरों की आवृत्ति व तीव्रता कम करते हैं।',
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
        en: 'Slow alternate nostril breathing without breath retention.',
        te: 'శ్వాసను ఆపకుండా రెండు నాసికా రంధ్రాల ద్వారా నెమ్మదిగా చేసే శ్వాస.',
        hi: 'बिना श्वास रोके दोनों नासिकाओं से बारी-बारी किया जाने वाला धीमा श्वसन।',
      },
      why: {
        en: 'Balances cranial blood flow and calms overstimulated nerves.',
        te: 'తలలో రక్త ప్రవాహాన్ని సమతుల్యం చేసి అతి ఉద్దీపిత నాడులను శాంతపరుస్తుంది.',
        hi: 'सिर में रक्त प्रवाह संतुलित कर अति-सक्रिय तंत्रिकाओं को शांत करता है।',
      },
      how: {
        en: '8–10 minutes with a soft, unforced rhythm.',
        te: 'ఒత్తిడి లేకుండా మృదువైన లయతో 8–10 నిమిషాలు సాధన చేయండి.',
        hi: 'बिना ज़ोर लगाए सहज लय में 8–10 मिनट अभ्यास करें।',
      },
      when: {
        en: 'Morning or at the earliest sign of tension.',
        te: 'ఉదయం లేదా తలనొప్పి/ఒత్తిడి ప్రారంభ సూచన కనిపించిన వెంటనే.',
        hi: 'प्रातः या तनाव का पहला संकेत मिलते ही।',
      },
      whoAndPrecautions: {
        en: 'Safe for all; do not practice during severe nausea or acute vomiting.',
        te: 'అందరికీ సురక్షితం; తీవ్ర వికారం లేదా వాంతులు ఉన్నప్పుడు సాధన చేయవద్దు.',
        hi: 'सभी के लिए सुरक्षित; गंभीर मतली या तेज़ उल्टी के समय न करें।',
      },
    },
    {
      name: {
        en: '2) Sheetali Pranayama (Cooling Breath)',
        te: '2) శీతలీ ప్రాణాయామం (చల్లబరిచే శ్వాస)',
        hi: '2) शीतली प्राणायाम (शीतल श्वसन)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Inhaling gently through a rolled tongue and exhaling through the nose.',
        te: 'చుట్టిన నాలుక ద్వారా నెమ్మదిగా శ్వాస తీసుకుని ముక్కు ద్వారా వదలడం.',
        hi: 'मुड़ी जीभ से धीमी श्वास लेकर नाक से छोड़ना।',
      },
      why: {
        en: 'Cools excess Pitta heat associated with throbbing migraines.',
        te: 'కొట్టుకునే మైగ్రేన్ నొప్పితో సంబంధం ఉన్న అధిక పిత్త వేడిని చల్లబరుస్తుంది.',
        hi: 'धड़कते माइग्रेन से जुड़ी अतिरिक्त पित्त ऊष्मा को शांत करता है।',
      },
      how: {
        en: 'Practice 6–8 gentle rounds.',
        te: '6–8 మృదువైన రౌండ్లు సాధన చేయండి.',
        hi: '6–8 सौम्य चक्र करें।',
      },
      when: {
        en: 'Morning or midday during warm weather.',
        te: 'ఉదయం లేదా వేడి సమయంలో.',
        hi: 'प्रातः या गर्म मौसम में।',
      },
      whoAndPrecautions: {
        en: 'Avoid in cold weather, low BP, or sinus congestion.',
        te: 'చలి కాలంలో, లో-బీపీ లేదా సైనస్ అడ్డంకి ఉన్నప్పుడు నివారించండి.',
        hi: 'ठंड के मौसम, कम बीपी अथवा साइनस जमाव में न करें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Mahasirs Mudra (Headache Relief Mudra)',
        te: '1) మహాశీర్ష ముద్ర (తలనొప్పి ఉపశమన ముద్ర)',
        hi: '1) महाशीर्ष मुद्रा (सिरदर्द राहत मुद्रा)',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Tips of thumb, index, and middle fingers touch together; ring finger bends lightly into the palm; little finger stays extended.',
        te: 'బొటనవేలు, చూపుడు మరియు మధ్య వేళ్ల కొనలు ఒకదానికొకటి తాకుతాయి; ఉంగరపు వేలు మృదువుగా అరచేతిలోకి మడుస్తుంది; చిటికెన వేలు నిటారుగా ఉంటుంది.',
        hi: 'अंगूठे, तर्जनी और मध्यमा के सिरे मिलते हैं; अनामिका हल्के से हथेली में मुड़ती है; कनिष्ठा सीधी रहती है।',
      },
      why: {
        en: 'Specifically relieves cranial tension, sinus pressure, and migraine pain.',
        te: 'తల ఒత్తిడి, సైనస్ భారం మరియు మైగ్రేన్ నొప్పి నుండి ప్రత్యేక ఉపశమనం ఇస్తుంది.',
        hi: 'सिर के तनाव, साइनस दबाव व माइग्रेन दर्द से विशेष राहत देती है।',
      },
      how: {
        en: 'Hold gently with both hands seated upright with closed eyes.',
        te: 'కళ్లు మూసుకుని నిటారుగా కూర్చుని రెండు చేతులతో మృదువుగా పట్టుకోండి.',
        hi: 'आँखें बंद कर सीधे बैठें और दोनों हाथों से कोमलता से धारण करें।',
      },
      duration: {
        en: '10–15 minutes twice daily.',
        te: 'రోజుకు రెండుసార్లు 10–15 నిమిషాలు.',
        hi: 'प्रतिदिन दो बार 10–15 मिनट।',
      },
      precautions: {
        en: 'Keep fingers, jaw, and forehead completely soft.',
        te: 'వేళ్లు, దవడ మరియు నుదుటిని పూర్తిగా విశ్రాంతిగా ఉంచండి.',
        hi: 'उँगलियाँ, जबड़ा व माथा पूरी तरह शिथिल रखें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Greeva Sanchalana (Gentle Neck Rolls & Tilts)',
        te: '1) గ్రీవ సంచాలనం (సౌమ్య మెడ కదలికలు)',
        hi: '1) ग्रीवा संचालन (सौम्य गर्दन गति)',
      },
      diagram: 'sukhasana',
      what: {
        en: 'Slow, mindful ear-to-shoulder and chin-to-chest movements synchronized with breath.',
        te: 'శ్వాసతో సమన్వయం చేస్తూ చెవిని భుజం వైపు, గడ్డాన్ని ఛాతీ వైపు నెమ్మదిగా వంచే కదలికలు.',
        hi: 'श्वास के साथ कान को कंधे की ओर व ठुड्डी को छाती की ओर धीरे ले जाने की गति।',
      },
      why: {
        en: 'Releases suboccipital and trapezius tension that triggers headaches.',
        te: 'తలనొప్పికి కారణమయ్యే మెడ వెనుక మరియు భుజాల కండరాల బిగుతును తగ్గిస్తుంది.',
        hi: 'सिरदर्द बढ़ाने वाले गर्दन व ऊपरी कंधों के खिंचाव को मुक्त करता है।',
      },
      how: {
        en: '5 slow repetitions per direction.',
        te: 'ప్రతి దిశలో 5 నెమ్మదైన పునరావృతులు.',
        hi: 'प्रत्येक दिशा में 5 धीमी आवृत्तियाँ।',
      },
      precautions: {
        en: 'Never roll the head aggressively backward.',
        te: 'తలను ఎప్పుడూ వెనుకకు గట్టిగా తిప్పవద్దు.',
        hi: 'सिर को पीछे की ओर तेज़ी या ज़ोर से कभी न घुमाएँ।',
      },
    },
    {
      name: {
        en: '2) Balasana (Supported Child’s Pose)',
        te: '2) బాలాసనం (ఆధారిత శిశు భంగిమ)',
        hi: '2) बालासन (समर्थित शिशु मुद्रा)',
      },
      diagram: 'balasana',
      what: {
        en: 'Kneeling forward fold with forehead resting on a folded blanket or bolster.',
        te: 'మడిచిన దుప్పటి లేదా దిండుపై నుదురు ఉంచి ముందుకు వంగి విశ్రాంతి తీసుకోవడం.',
        hi: 'मुड़े कंबल या बोल्स्टर पर माथा टिकाकर आगे झुकने की विश्राम मुद्रा।',
      },
      why: {
        en: 'Relieves eye strain and calms sensory overload.',
        te: 'కళ్ల అలసటను తగ్గించి ఇంద్రియ అలజడిని శాంతపరుస్తుంది.',
        hi: 'आँखों का तनाव कम कर संवेदी थकान को शांत करता है।',
      },
      how: {
        en: 'Hold 2 minutes in a dimly lit room.',
        te: 'మసక వెలుతురు ఉన్న గదిలో 2 నిమిషాలు ఉండండి.',
        hi: 'मंद प्रकाश वाले शांत कमरे में 2 मिनट रुकें।',
      },
      precautions: {
        en: 'Keep head supported so blood does not rush downward.',
        te: 'తలపై రక్త ఒత్తిడి పడకుండా తలకు తగిన ఆధారం ఉంచండి.',
        hi: 'सिर की ओर रक्त दबाव न बढ़े इसके लिए माथे को ऊँचा सहारा दें।',
      },
    },
    {
      name: {
        en: '3) Viparita Karani (Gentle Legs-Up-the-Wall)',
        te: '3) విపరీత కరణి (గోడపై కాళ్లు ఉంచే సౌమ్య భంగిమ)',
        hi: '3) विपरीत करणी (दीवार के सहारे पैर)',
      },
      diagram: 'viparita-karani',
      what: {
        en: 'Resting supine with legs elevated comfortably on a wall.',
        te: 'వెల్లకిలా పడుకుని కాళ్లను గోడపై సౌకర్యంగా ఆనించి విశ్రాంతి తీసుకోవడం.',
        hi: 'पीठ के बल लेटकर पैरों को दीवार के सहारे आराम से ऊपर रखना।',
      },
      why: {
        en: 'Improves venous circulation and eases nervous fatigue.',
        te: 'రక్త ప్రసరణను మెరుగుపరిచి నాడీ అలసటను తగ్గిస్తుంది.',
        hi: 'रक्त वापसी सुधारता है और तंत्रिका थकान दूर करता है।',
      },
      how: {
        en: 'Rest for 5–8 minutes.',
        te: '5–8 నిమిషాలు విశ్రాంతి తీసుకోండి.',
        hi: '5–8 मिनट विश्राम करें।',
      },
      precautions: {
        en: 'Avoid during an active throbbing migraine if inversion increases head pressure.',
        te: 'తీవ్రమైన మైగ్రేన్ నొప్పి సమయంలో తలపై ఒత్తిడి పెరిగితే నివారించండి.',
        hi: 'सक्रिय धड़कते माइग्रेन में सिर का दबाव बढ़ने पर न करें।',
      },
    },
  ],
  step5Relaxation: {
    en: '15-minute Shavasana with a cool, dark eye pillow placed gently over closed eyes.',
    te: 'మూసిన కళ్లపై చల్లని, చీకటి ఐ-పిల్లో ఉంచి 15 నిమిషాల శవాసనం సాధన చేయండి.',
    hi: 'बंद आँखों पर ठंडा व हल्का आई-पिलो रखकर 15 मिनट शवासन का अभ्यास करें।',
  },
  step5LifestyleTips: {
    en: [
      'Stay well hydrated throughout the day.',
      'Avoid skipping meals and maintain regular sleep hours.',
      'Minimize bright screen glare and harsh overhead lighting.',
      'Identify personal food triggers (such as aged cheese, excess caffeine, or MSG).',
    ],
    te: [
      'రోజంతా తగినంత నీరు త్రాగుతూ హైడ్రేటెడ్‌గా ఉండండి.',
      'భోజనాన్ని ఎప్పుడూ మానేయవద్దు మరియు నిర్దిష్ట నిద్ర సమయాన్ని పాటించండి.',
      'ప్రకాశవంతమైన స్క్రీన్ కాంతిని తగ్గించండి.',
      'తలనొప్పిని ప్రేరేపించే ఆహారాలను (పాత చీజ్, అధిక కెఫిన్, MSG మొదలైనవి) గుర్తించి నివారించండి.',
    ],
    hi: [
      'दिन भर पर्याप्त पानी पीते हुए शरीर को हाइड्रेटेड रखें।',
      'भोजन न छोड़ें और नियमित नींद का समय बनाए रखें।',
      'तेज़ स्क्रीन की चमक से बचें।',
      'व्यक्तिगत ट्रिगर खाद्य पदार्थों (जैसे पुराना चीज़, अधिक कैफीन, MSG) को पहचानकर उनसे बचें।',
    ],
  },
};

const SPONDYLITIS_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Cervical and lumbar spondylitis involve spinal disc wear, stiffness, and nerve-root irritation caused by poor posture and prolonged screen/desk work. Gentle spinal extension, shoulder opening, and isometric neck strengthening decompress vertebrae safely.',
    te: 'సెర్వికల్ మరియు లంబార్ స్పాండిలైటిస్ సమస్యల్లో తప్పుడు భంగిమ మరియు ఎక్కువసేపు డెస్క్/స్క్రీన్ పని వల్ల డిస్క్ అరుగుదల, బిగుతు మరియు నాడీ ఒత్తిడి కనిపిస్తాయి. మృదువైన వెన్నెముక విస్తరణ, భుజాల తెరుపు మరియు మెడ బలోపేత సాధనలు వెన్నుపూసల ఒత్తిడిని సురక్షితంగా తగ్గిస్తాయి.',
    hi: 'सर्वाइकल और लंबर स्पॉन्डिलाइटिस में खराब मुद्रा व लंबे डेस्क कार्य के कारण डिस्क घिसाव, जकड़न और नस पर दबाव आता है। सौम्य रीढ़ विस्तार, कंधों का खुलना और गर्दन मजबूती के अभ्यास कशेरुकाओं को सुरक्षित राहत देते हैं।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Ujjayi Pranayama (Gentle Victorious Breath — Soft Throat Sound)',
        te: '1) ఉజ్జాయీ ప్రాణాయామం (మృదువైన కంఠ శ్వాస)',
        hi: '1) उज्जायी प्राणायाम (सौम्य कंठ ध्वनि श्वसन)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Slow nasal breathing with a mild, whisper-like throat constriction.',
        te: 'గొంతు వద్ద అత్యంత మృదువైన శబ్దంతో ముక్కు ద్వారా నెమ్మదిగా చేసే శ్వాస.',
        hi: 'गले में हल्के कोमल संकुचन व धीमी ध्वनि के साथ नाक से श्वसन।',
      },
      why: {
        en: 'Lengthens the spine naturally with each inhalation and eases chronic pain tension.',
        te: 'ప్రతి ఉచ్ఛ్వాసంతో వెన్నెముకను సహజంగా నిటారుగా చేసి దీర్ఘకాలిక నొప్పి ఒత్తిడిని తగ్గిస్తుంది.',
        hi: 'प्रत्येक श्वास के साथ रीढ़ को सहजता से लंबा करता है और दीर्घकालिक दर्द तनाव कम करता है।',
      },
      how: {
        en: '6–8 minutes seated tall.',
        te: 'నిటారుగా కూర్చుని 6–8 నిమిషాలు సాధన చేయండి.',
        hi: 'सीधे बैठकर 6–8 मिनट अभ्यास करें।',
      },
      when: {
        en: 'Morning or evening on an empty stomach.',
        te: 'ఉదయం లేదా సాయంత్రం ఖాళీ కడుపుతో.',
        hi: 'प्रातः या संध्या खाली पेट।',
      },
      whoAndPrecautions: {
        en: 'Keep the throat sound whisper-soft without straining the neck.',
        te: 'మెడపై ఒత్తిడి లేకుండా శబ్దాన్ని అత్యంత మృదువుగా ఉంచండి.',
        hi: 'गर्दन पर तनाव डाले बिना ध्वनि को अत्यंत हल्का रखें।',
      },
    },
    {
      name: {
        en: '2) Anulom Vilom (Alternate Nostril Breathing)',
        te: '2) అనులోమ విలోమ ప్రాణాయామం',
        hi: '2) अनुलोम विलोम प्राणायाम',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Balanced alternate nostril breathing without retention.',
        te: 'కుంభకం లేకుండా రెండు నాసికా రంధ్రాల ద్వారా సమతుల్య శ్వాస.',
        hi: 'बिना श्वास रोके संतुलित वैकल्पिक नासिका श्वसन।',
      },
      why: {
        en: 'Calms nerve irritation and protective muscle guarding.',
        te: 'నాడీ అసహనాన్ని మరియు కండరాల బిగుతును శాంతపరుస్తుంది.',
        hi: 'नस की उत्तेजना व मांसपेशियों की जकड़न शांत करता है।',
      },
      how: {
        en: '8–10 minutes daily.',
        te: 'ప్రతిరోజూ 8–10 నిమిషాలు.',
        hi: 'प्रतिदिन 8–10 मिनट।',
      },
      when: {
        en: 'Daily morning or evening.',
        te: 'ప్రతిరోజూ ఉదయం లేదా సాయంత్రం.',
        hi: 'प्रतिदिन प्रातः या संध्या।',
      },
      whoAndPrecautions: {
        en: 'Sit supported on a chair if needed to keep the head aligned over the spine.',
        te: 'తల వెన్నెముకకు సమాంతరంగా ఉండేలా అవసరమైతే కుర్చీ ఆధారం తీసుకోండి.',
        hi: 'सिर को रीढ़ की सीध में रखने हेतु आवश्यकता होने पर कुर्सी पर बैठें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Merudanda Mudra (Spinal Mudra)',
        te: '1) మేరుదండ ముద్ర (వెన్నెముక ముద్ర)',
        hi: '1) मेरुदंड मुद्रा (रीढ़ मुद्रा)',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Fingers curled gently into the palms with both thumbs pointing straight upward.',
        te: 'వేళ్లను మృదువుగా అరచేతుల్లోకి మడిచి రెండు బొటనవేళ్లను నిటారుగా పైకి ఉంచడం.',
        hi: 'उँगलियों को कोमलता से हथेली में मोड़कर दोनों अंगूठे सीधे ऊपर रखना।',
      },
      why: {
        en: 'Directs subtle awareness and pranic alignment along the entire vertebral column.',
        te: 'వెన్నెముక మొత్తం పొడవునా ప్రశాంత అవగాహన మరియు ప్రాణ సమతుల్యతను అందిస్తుంది.',
        hi: 'संपूर्ण मेरुदंड में सूक्ष्म सजगता एवं प्राणिक संतुलन स्थापित करती है।',
      },
      how: {
        en: 'Hold hands gently on thighs with relaxed shoulders.',
        te: 'భుజాలు విశ్రాంతిగా ఉంచి చేతులను తొడలపై మృదువుగా ఉంచండి.',
        hi: 'कंधे शिथिल रखकर हाथों को जांघों पर टिकाएँ।',
      },
      duration: {
        en: '10–15 minutes daily.',
        te: 'రోజుకు 10–15 నిమిషాలు.',
        hi: 'प्रतिदिन 10–15 मिनट।',
      },
      precautions: {
        en: 'Do not clench fists tightly.',
        te: 'పిడికిళ్లను గట్టిగా బిగించవద్దు.',
        hi: 'मुट्ठियों को कसकर न भींचें।',
      },
    },
    {
      name: {
        en: '2) Vayu Mudra',
        te: '2) వాయు ముద్ర',
        hi: '2) वायु मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Index finger bent to the thumb base, lightly pressed by the thumb.',
        te: 'చూపుడు వేలును బొటనవేలు మొదలుకు మడిచి బొటనవేలుతో తేలికగా నొక్కడం.',
        hi: 'तर्जनी अंगूठे के आधार पर मोड़कर अंगूठे से हल्के से दबाना।',
      },
      why: {
        en: 'Eases nerve stiffness and radiating shoulder/neck aches.',
        te: 'నాడీ బిగుతు మరియు భుజం/మెడకు వ్యాపించే నొప్పులను తగ్గిస్తుంది.',
        hi: 'नस की जकड़न व गर्दन-कंधे के दर्द से राहत देती है।',
      },
      how: {
        en: 'Practice comfortably seated upright.',
        te: 'నిటారుగా కూర్చుని సౌకర్యంగా సాధన చేయండి.',
        hi: 'सीधे बैठकर आराम से धारण करें।',
      },
      duration: {
        en: '15 minutes twice daily.',
        te: 'రోజుకు రెండుసార్లు 15 నిమిషాలు.',
        hi: 'प्रतिदिन दो बार 15 मिनट।',
      },
      precautions: {
        en: 'Keep wrists and neck tension-free.',
        te: 'మణికట్లు మరియు మెడపై ఒత్తిడి లేకుండా ఉంచండి.',
        hi: 'कलाइयाँ व गर्दन तनावमुक्त रखें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Bhujangasana (Gentle Cobra Pose)',
        te: '1) భుజంగాసనం (సౌమ్య నాగ భంగిమ)',
        hi: '1) भुजंगासन (सौम्य सर्प मुद्रा)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Prone chest lift using back muscles rather than pushing hard with arms.',
        te: 'చేతులతో గట్టిగా నెట్టకుండా వీపు కండరాల బలంతో ఛాతీని మృదువుగా పైకి ఎత్తడం.',
        hi: 'हाथों पर अधिक ज़ोर दिए बिना पीठ की मांसपेशियों से छाती को हल्का उठाना।',
      },
      why: {
        en: 'Strengthens paraspinal extensors and counteracts forward-slouch posture.',
        te: 'వెన్నెముక కండరాలను బలోపేతం చేసి ముందుకు వంగి కూర్చునే భంగిమను సరిచేస్తుంది.',
        hi: 'रीढ़ की सहारा देने वाली मांसपेशियों को मजबूत कर आगे झुकने की आदत सुधारता है।',
      },
      how: {
        en: 'Hold 15–20 seconds, 3 rounds, keeping gaze slightly forward (do not crunch the back of the neck).',
        te: 'మెడ వెనుక భాగాన్ని నొక్కకుండా చూపును కొద్దిగా ముందుకు ఉంచి 15–20 సెకన్లు, 3 రౌండ్లు చేయండి.',
        hi: 'गर्दन के पीछे दबाव डाले बिना दृष्टि हल्की आगे रखकर 15–20 सेकंड के 3 चक्र करें।',
      },
      precautions: {
        en: 'Avoid with acute slip disc or pregnancy.',
        te: 'తీవ్రమైన స్లిప్ డిస్క్ లేదా గర్భధారణ సమయంలో నివారించండి.',
        hi: 'गंभीर स्लिप डिस्क अथवा गर्भावस्था में न करें।',
      },
    },
    {
      name: {
        en: '2) Marjaryasana–Bitilasana (Gentle Cat–Cow)',
        te: '2) మార్జారీ–బితిలాసనం (సౌమ్య క్యాట్–కౌ)',
        hi: '2) मार्जारी–बितिलासन (सौम्य कैट–काऊ)',
      },
      diagram: 'cat-cow',
      what: {
        en: 'Controlled spinal articulation on hands and knees.',
        te: 'చేతులు మరియు మోకాళ్లపై నియంత్రిత వెన్నెముక కదలిక.',
        hi: 'हाथों व घुटनों के बल नियंत्रित मेरुदंड गति।',
      },
      why: {
        en: 'Maintains intervertebral mobility without axial load.',
        te: 'వెన్నెముకపై నిలువు భారం లేకుండా కీళ్ల చలనాన్ని కాపాడుతుంది.',
        hi: 'रीढ़ पर सीधा भार डाले बिना लचीलापन बनाए रखता है।',
      },
      how: {
        en: '8 slow rounds.',
        te: '8 నెమ్మదైన రౌండ్లు.',
        hi: '8 धीमे चक्र।',
      },
      precautions: {
        en: 'Pad knees; avoid extreme neck drop.',
        te: 'మోకాళ్ల కింద దుప్పటి ఉంచండి; తలను మరీ కిందకు వేలాడదీయవద్దు.',
        hi: 'घुटनों के नीचे नरम चटाई रखें; गर्दन को अधिक नीचे न गिराएँ।',
      },
    },
    {
      name: {
        en: '3) Gomukhasana Arms / Shoulder Blade Squeezes',
        te: '3) గోముఖాసన హస్తాలు / భుజాల పలకల సడలింపు',
        hi: '3) गोमुखासन भुजाएँ / कंधे संकुचन अभ्यास',
      },
      diagram: 'sukhasana',
      what: {
        en: 'Clasping hands behind the back or using a strap while seated upright.',
        te: 'నిటారుగా కూర్చుని చేతులను వీపు వెనుక కలపడం లేదా టవల్/స్ట్రాప్ ఉపయోగించడం.',
        hi: 'सीधे बैठकर पीठ के पीछे हाथ पकड़ना या स्ट्रैप का उपयोग करना।',
      },
      why: {
        en: 'Opens rounded shoulders and relieves upper-thoracic stiffness.',
        te: 'ముందుకు వాలిన భుజాలను తెరిచి పై వీపు బిగుతును తగ్గిస్తుంది.',
        hi: 'झुके कंधों को खोलकर ऊपरी पीठ की जकड़न दूर करता है।',
      },
      how: {
        en: 'Hold 20–30 seconds per side.',
        te: 'ప్రతి వైపు 20–30 సెకన్లు ఉండండి.',
        hi: 'प्रत्येक ओर 20–30 सेकंड रुकें।',
      },
      precautions: {
        en: 'Keep head upright; never pull the neck forward.',
        te: 'తలను నిటారుగా ఉంచండి; మెడను ముందుకు లాగవద్దు.',
        hi: 'सिर सीधा रखें; गर्दन आगे न झुकाएँ।',
      },
    },
  ],
  step4SafetyNote: {
    en: 'Strict Contraindication Note: Strictly avoid forward bending with a rounded spine, plow pose (Halasana), and shoulder stand (Sarvangasana) in cervical spondylitis.',
    te: 'కఠిన హెచ్చరిక: సెర్వికల్ స్పాండిలైటిస్ ఉన్నవారు వీపు గుండ్రంగా ముందుకు వంగే భంగిమలు, హలాసనం మరియు సర్వాంగాసనాలను ఖచ్చితంగా నివారించండి.',
    hi: 'सख्त सावधानी: सर्वाइकल स्पॉन्डिलाइटिस में गोल पीठ से आगे झुकने वाले आसनों, हलासन और सर्वांगासन से पूर्णतः बचें।',
  },
  step5Relaxation: {
    en: '10-minute Shavasana using a thin, supportive neck roll (avoid thick pillows).',
    te: 'మెడ కింద సన్నటి ఆధార రోల్ ఉంచి (మందపాటి దిండ్లు వద్దు) 10 నిమిషాల శవాసనం సాధన చేయండి.',
    hi: 'मोटे तकिये से बचकर गर्दन के नीचे पतला रोल रखते हुए 10 मिनट शवासन करें।',
  },
  step5LifestyleTips: {
    en: [
      'Keep computer screens and phones at eye level.',
      'Take brief posture and shoulder-roll breaks every 30 minutes.',
      'Apply gentle warm compresses to stiff neck or upper-back muscles.',
    ],
    te: [
      'కంప్యూటర్ స్క్రీన్ మరియు ఫోన్‌లను కంటి స్థాయిలో ఉంచుకోండి.',
      'ప్రతి 30 నిమిషాలకు ఒకసారి చిన్న భంగిమ విరామం తీసుకుని భుజాలను సడలించండి.',
      'బిగుతుగా ఉన్న మెడ/వీపు కండరాలపై వెచ్చని కాపడం పెట్టండి.',
    ],
    hi: [
      'कंप्यूटर स्क्रीन व मोबाइल को आँखों के स्तर पर रखें।',
      'हर 30 मिनट में संक्षिप्त मुद्रा विश्राम एवं कंधों की हल्की स्ट्रेचिंग लें।',
      'जकड़ी हुई मांसपेशियों पर हल्की गर्म सिकाई करें।',
    ],
  },
};

const ARTHRITIS_KNEE_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Osteoarthritis and joint stiffness benefit from low-impact, non-weight-bearing joint mobilization (Pawanmuktasana Series 1) and quadriceps strengthening, which lubricate synovial joints and reduce mechanical load on the knees.',
    te: 'ఆస్టియో ఆర్థరైటిస్ మరియు కీళ్ల బిగుతుకు బరువు పడని సున్నిత కీళ్ల వ్యాయామాలు (పవనముక్తాసనం సిరీస్ 1) మరియు తొడ కండరాల బలోపేతం ఎంతో మేలు చేస్తాయి; ఇవి కీళ్ల ద్రవాన్ని పెంచి మోకాళ్లపై భారాన్ని తగ్గిస్తాయి.',
    hi: 'ऑस्टियोआर्थराइटिस और जोड़ों की जकड़न में बिना भार वाले सौम्य संधि संचालन (पवनमुक्तासन भाग 1) व जांघों की मजबूती से सिनोवियल द्रव सक्रिय होता है और घुटनों का दबाव घटता है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Nadi Shodhana (Alternate Nostril Breathing)',
        te: '1) నాడీ శోధన ప్రాణాయామం',
        hi: '1) नाड़ी शोधन प्राणायाम',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Slow alternate nostril breathing seated comfortably on a chair.',
        te: 'కుర్చీలో సౌకర్యంగా కూర్చుని నెమ్మదిగా చేసే ప్రత్యామ్నాయ నాసికా శ్వాస.',
        hi: 'कुर्सी पर आराम से बैठकर किया जाने वाला धीमा वैकल्पिक नासिका श्वसन।',
      },
      why: {
        en: 'Lowers systemic inflammatory stress and eases pain perception.',
        te: 'శరీర వాపు ఒత్తిడిని తగ్గించి నొప్పి తీవ్రత భావనను శాంతపరుస్తుంది.',
        hi: 'सूजन-संबंधी तनाव कम कर दर्द की अनुभूति घटाता है।',
      },
      how: {
        en: '8–10 minutes daily.',
        te: 'ప్రతిరోజూ 8–10 నిమిషాలు.',
        hi: 'प्रतिदिन 8–10 मिनट।',
      },
      when: {
        en: 'Morning or evening on an empty stomach.',
        te: 'ఉదయం లేదా సాయంత్రం ఖాళీ కడుపుతో.',
        hi: 'प्रातः या संध्या खाली पेट।',
      },
      whoAndPrecautions: {
        en: 'Keep back supported; no breath retention required.',
        te: 'వీపుకు ఆధారం ఇచ్చి కుంభకం లేకుండా సాధన చేయండి.',
        hi: 'पीठ को सहारा देकर बिना श्वास रोके अभ्यास करें।',
      },
    },
    {
      name: {
        en: '2) Bhramari Pranayama (Humming Bee Breath)',
        te: '2) భ్రామరీ ప్రాణాయామం',
        hi: '2) भ्रामरी प्राणायाम',
      },
      diagram: 'bhramari',
      what: {
        en: 'Gentle humming exhalation.',
        te: 'శ్వాస వదులుతూ మృదువైన హమ్మింగ్ ధ్వని చేయడం.',
        hi: 'उच्छ्वास के साथ कोमल गुंजन ध्वनि।',
      },
      why: {
        en: 'Soothes chronic pain fatigue and improves sleep quality.',
        te: 'దీర్ఘకాలిక నొప్పి అలసటను శాంతపరిచి నిద్ర నాణ్యతను మెరుగుపరుస్తుంది.',
        hi: 'दीर्घकालिक दर्द की थकान शांत कर नींद सुधारता है।',
      },
      how: {
        en: '6–8 slow rounds before bed.',
        te: 'నిద్రకు ముందు 6–8 నెమ్మదైన రౌండ్లు.',
        hi: 'सोने से पूर्व 6–8 धीमे चक्र।',
      },
      when: {
        en: 'Evening or before sleep.',
        te: 'సాయంత్రం లేదా రాత్రి నిద్రకు ముందు.',
        hi: 'संध्या में या सोने से पहले।',
      },
      whoAndPrecautions: {
        en: 'Do not press tightly on eyes or ears.',
        te: 'కళ్లపై లేదా చెవులపై గట్టిగా ఒత్తవద్దు.',
        hi: 'आँखों या कानों पर दबाव न डालें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Sandhi Mudra (Joint Mudra)',
        te: '1) సంధి ముద్ర (కీళ్ల ముద్ర)',
        hi: '1) संधि मुद्रा (जोड़ मुद्रा)',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Right hand: thumb tip touches ring fingertip; Left hand: thumb tip touches middle fingertip.',
        te: 'కుడి చేతిలో బొటనవేలు కొన ఉంగరపు వేలు కొనను తాకుతుంది; ఎడమ చేతిలో బొటనవేలు కొన మధ్య వేలు కొనను తాకుతుంది.',
        hi: 'दाएँ हाथ में अंगूठा व अनामिका मिलें; बाएँ हाथ में अंगूठा व मध्यमा के सिरे मिलें।',
      },
      why: {
        en: 'Classical mudra for joint lubrication and cartilage support; balances Vata and Kapha in the joints.',
        te: 'కీళ్లలో వాత, కఫ దోషాలను సమతుల్యం చేసి బిగుతును తగ్గించే సంప్రదాయ ముద్ర.',
        hi: 'जोड़ों में वात-कफ संतुलित कर जकड़न कम करने वाली पारंपरिक मुद्रा।',
      },
      how: {
        en: 'Practice comfortably seated on a chair or mat.',
        te: 'కుర్చీ లేదా మ్యాట్‌పై సౌకర్యంగా కూర్చుని సాధన చేయండి.',
        hi: 'कुर्सी या चटाई पर आराम से बैठकर धारण करें।',
      },
      duration: {
        en: '15 minutes twice daily.',
        te: 'రోజుకు రెండుసార్లు 15 నిమిషాలు.',
        hi: 'प्रतिदिन दो बार 15 मिनट।',
      },
      precautions: {
        en: 'Keep finger pressure very light.',
        te: 'వేళ్ల మధ్య ఒత్తిడిని చాలా తేలికగా ఉంచండి.',
        hi: 'उँगलियों पर हल्का स्पर्श रखें।',
      },
    },
    {
      name: {
        en: '2) Vayu Mudra',
        te: '2) వాయు ముద్ర',
        hi: '2) वायु मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Index finger folded under the thumb.',
        te: 'చూపుడు వేలును బొటనవేలు కింద మడిచి ఉంచడం.',
        hi: 'तर्जनी को अंगूठे के नीचे मोड़कर दबाना।',
      },
      why: {
        en: 'Relieves joint aches and morning stiffness.',
        te: 'కీళ్ల నొప్పులు మరియు ఉదయం పూట బిగుతును తగ్గిస్తుంది.',
        hi: 'जोड़ों के दर्द और सुबह की जकड़न से राहत देती है।',
      },
      how: {
        en: 'Rest palms gently on thighs.',
        te: 'అరచేతులను మృదువుగా తొడలపై ఉంచండి.',
        hi: 'हथेलियों को आराम से जांघों पर टिकाएँ।',
      },
      duration: {
        en: '10–15 minutes daily.',
        te: 'రోజుకు 10–15 నిమిషాలు.',
        hi: 'प्रतिदिन 10–15 मिनट।',
      },
      precautions: {
        en: 'Hold gently without stiffening the hands.',
        te: 'చేతులను బిగించకుండా మృదువుగా ఉంచండి.',
        hi: 'हाथों को तनावमुक्त रखें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Janu Naman & Ankle Rotations (Seated Joint Mobilization)',
        te: '1) జాను నమన్ & చీలమండల భ్రమణాలు',
        hi: '1) जानु नमन एवं टखना घुमाव (बैठा संधि संचालन)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Sitting with legs extended (or on a chair), gently bending/straightening knees and rotating ankles in sync with breath.',
        te: 'కాళ్లు చాపి కూర్చుని (లేదా కుర్చీపై) శ్వాసతో మోకాళ్లను మృదువుగా వంచి-సరిచేస్తూ చీలమండలను తిప్పడం.',
        hi: 'पैर फैलाकर (या कुर्सी पर) बैठकर श्वास के साथ घुटनों को धीरे मोड़ना-सीधा करना व टखने घुमाना।',
      },
      why: {
        en: 'Stimulates synovial fluid circulation without bearing body weight.',
        te: 'శరీర బరువు పడకుండా కీళ్ల ద్రవ ప్రసరణను ఉత్తేజపరుస్తుంది.',
        hi: 'बिना शरीर के भार के सिनोवियल द्रव संचार सक्रिय करता है।',
      },
      how: {
        en: '10 slow repetitions per leg.',
        te: 'ప్రతి కాలితో 10 నెమ్మదైన పునరావృతులు.',
        hi: 'प्रत्येक पैर से 10 धीमी आवृत्तियाँ।',
      },
      precautions: {
        en: 'Move within a pain-free range; never jerk the joint.',
        te: 'నొప్పి లేని పరిధిలోనే నెమ్మదిగా కదిలించండి.',
        hi: 'दर्दरहित सीमा में ही गति करें; झटका न दें।',
      },
    },
    {
      name: {
        en: '2) Isometric Quadriceps Press (Towel Under Knee)',
        te: '2) ఐసోమెట్రిక్ క్వాడ్రిసెప్స్ ప్రెస్ (మోకాలి కింద టవల్)',
        hi: '2) आइसोमेट्रिक क्वाड्रिसेप्स प्रेस (घुटने के नीचे तौलिया)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Sitting with legs straight, placing a rolled towel under one knee and pressing the back of the knee gently into the towel for 5 seconds.',
        te: 'కాళ్లు నిటారుగా ఉంచి మోకాలి కింద చుట్టిన టవల్ పెట్టి మోకాలి వెనుక భాగాన్ని టవల్‌పైకి 5 సెకన్లు మృదువుగా నొక్కడం.',
        hi: 'पैर सीधे रखकर एक घुटने के नीचे मुड़ा तौलिया रखें और 5 सेकंड तक हल्का दबाएँ।',
      },
      why: {
        en: 'Strengthens the vastus medialis muscle that stabilizes the kneecap.',
        te: 'మోకాలి చిప్పకు స్థిరత్వం ఇచ్చే లోపలి తొడ కండరాన్ని బలోపేతం చేస్తుంది.',
        hi: 'घुटने की टोपी को स्थिर रखने वाली जांघ मांसपेशी को मजबूत बनाता है।',
      },
      how: {
        en: '10 repetitions per leg.',
        te: 'ప్రతి కాలితో 10 సార్లు.',
        hi: 'प्रत्येक पैर से 10 बार।',
      },
      precautions: {
        en: 'Breathe normally during each 5-second hold; do not hold your breath.',
        te: '5 సెకన్ల సమయంలో సహజంగా శ్వాసిస్తూ ఉండండి; శ్వాసను ఆపవద్దు.',
        hi: '5 सेकंड दबाव के दौरान सामान्य श्वास लेते रहें।',
      },
    },
    {
      name: {
        en: '3) Setu Bandhasana (Gentle Bridge Pose)',
        te: '3) సేతు బంధాసనం (సౌమ్య వంతెన భంగిమ)',
        hi: '3) सेतु बंधासन (सौम्य सेतु मुद्रा)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Supine pelvic lift with feet hip-width apart.',
        te: 'పాదాలను నడుము వెడల్పులో ఉంచి వెల్లకిలా తుంటిని మృదువుగా పైకి ఎత్తడం.',
        hi: 'पैरों को कूल्हों की चौड़ाई में रखकर कमर को कोमलता से ऊपर उठाना।',
      },
      why: {
        en: 'Builds glute and hamstring support to offload knee stress.',
        te: 'మోకాళ్లపై ఒత్తిడి తగ్గించేందుకు పిరుదులు మరియు తొడ వెనుక కండరాలకు బలాన్ని ఇస్తుంది.',
        hi: 'घुटनों का भार घटाने हेतु नितंब और हैमस्ट्रिंग को मजबूत बनाता है।',
      },
      how: {
        en: 'Hold 15–20 seconds for 3 rounds.',
        te: '15–20 సెకన్ల చొప్పున 3 రౌండ్లు.',
        hi: '15–20 सेकंड के 3 चक्र।',
      },
      precautions: {
        en: 'Keep knees aligned with toes; do not let knees splay outward.',
        te: 'మోకాళ్లను కాలి వేళ్ల సరళరేఖలో ఉంచండి; బయటకు వాలకుండా చూసుకోండి.',
        hi: 'घुटनों को पंजों की सीध में रखें; बाहर न फैलने दें।',
      },
    },
  ],
  step4SafetyNote: {
    en: 'Strict Contraindication Note: Avoid deep squats, Vajrasana, Padmasana, and high-impact jumps during active knee swelling or pain.',
    te: 'కఠిన హెచ్చరిక: మోకాళ్ల వాపు లేదా నొప్పి ఉన్న సమయంలో లోతైన స్క్వాట్స్, వజ్రాసనం, పద్మాసనం మరియు జంపింగ్ వ్యాయామాలను ఖచ్చితంగా నివారించండి.',
    hi: 'सख्त सावधानी: घुटनों में सूजन या दर्द रहने पर गहरे स्क्वाट, वज्रासन, पद्मासन तथा तेज़ उछल-कूद से पूर्णतः बचें।',
  },
  step5Relaxation: {
    en: '10-minute Shavasana with a rolled bolster resting gently under the knees.',
    te: 'మోకాళ్ల కింద మృదువైన రోల్/దిండు ఉంచి 10 నిమిషాల శవాసనం సాధన చేయండి.',
    hi: 'घुटनों के नीचे नरम रोल रखकर 10 मिनट शवासन का अभ्यास करें।',
  },
  step5LifestyleTips: {
    en: [
      'Include anti-inflammatory foods such as turmeric, ginger, sesame/walnuts, and leafy greens.',
      'Maintain a healthy body weight to reduce mechanical load on knee joints.',
      'Use supportive, cushioned footwear during daily walking.',
    ],
    te: [
      'పసుపు, అల్లం, నువ్వులు/వాల్‌నట్స్ మరియు ఆకుకూరలు వంటి వాపు నిరోధక ఆహారాలను చేర్చుకోండి.',
      'మోకాళ్లపై భారం తగ్గడానికి ఆరోగ్యకరమైన శరీర బరువును కాపాడుకోండి.',
      'నడక సమయంలో కుషన్ ఉన్న సౌకర్యవంతమైన పాదరక్షలు ధరించండి.',
    ],
    hi: [
      'हल्दी, अदरक, तिल/अखरोट व हरी पत्तेदार सब्ज़ियों जैसे सूजन-रोधी आहार लें।',
      'घुटनों पर भार कम रखने हेतु संतुलित शारीरिक वज़न बनाए रखें।',
      'टहलते समय आरामदायक व कुशन वाले जूते पहनें।',
    ],
  },
};

const EYESIGHT_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Digital eye strain, dry eyes, and accommodation fatigue arise from prolonged close-up screen focus. Eye-muscle exercises (Netra Vyayamam), palming warmth, and distant gazing relax the ciliary muscles and refresh ocular circulation.',
    te: 'ఎక్కువసేపు దగ్గరగా స్క్రీన్‌లను చూడటం వల్ల కళ్ల అలసట, పొడి కళ్లు మరియు దృష్టి ఒత్తిడి కలుగుతాయి. నేత్ర వ్యాయామం, పామింగ్ వెచ్చదనం మరియు దూరపు వీక్షణ కంటి కండరాలను సడలించి రక్త ప్రసరణను తాజాపరుస్తాయి.',
    hi: 'लंबे समय तक पास से स्क्रीन देखने के कारण आँखों की थकान, सूखापन व तनाव होता है। नेत्र व्यायाम, पामिंग की गर्माहट और दूर दृष्टि अभ्यास नेत्र मांसपेशियों को आराम देकर रक्तसंचार ताज़ा करते हैं।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Anulom Vilom (Alternate Nostril Breathing)',
        te: '1) అనులోమ విలోమ ప్రాణాయామం',
        hi: '1) अनुलोम विलोम प्राणायाम',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Gentle alternate nostril breathing without retention.',
        te: 'కుంభకం లేకుండా మృదువైన ప్రత్యామ్నాయ నాసికా శ్వాస.',
        hi: 'बिना श्वास रोके सौम्य वैकल्पिक नासिका श्वसन।',
      },
      why: {
        en: 'Enhances oxygenation to the optic nerve and relieves mental eye fatigue.',
        te: 'ఆప్టిక్ నాడికి ఆక్సిజన్ సరఫరాను పెంచి మానసిక కంటి అలసటను తగ్గిస్తుంది.',
        hi: 'ऑप्टिक नस में ऑक्सीजन प्रवाह बढ़ाकर आँखों की थकान कम करता है।',
      },
      how: {
        en: '8 minutes daily with closed eyes.',
        te: 'కళ్లు మూసుకుని ప్రతిరోజూ 8 నిమిషాలు.',
        hi: 'आँखें बंद रखकर प्रतिदिन 8 मिनट।',
      },
      when: {
        en: 'Morning or after screen-heavy work.',
        te: 'ఉదయం లేదా ఎక్కువ స్క్రీన్ పని తర్వాత.',
        hi: 'प्रातः या लंबे स्क्रीन कार्य के बाद।',
      },
      whoAndPrecautions: {
        en: 'Safe for all; keep forehead and eyelids completely relaxed.',
        te: 'అందరికీ సురక్షితం; నుదురు మరియు కనురెప్పలను పూర్తిగా విశ్రాంతిగా ఉంచండి.',
        hi: 'सभी के लिए सुरक्षित; माथा व पलकें पूरी तरह शिथिल रखें।',
      },
    },
    {
      name: {
        en: '2) Sheetali Pranayama (Cooling Breath)',
        te: '2) శీతలీ ప్రాణాయామం (చల్లబరిచే శ్వాస)',
        hi: '2) शीतली प्राणायाम (शीतल श्वसन)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Cooling breath inhaled through a rolled tongue and exhaled through the nose.',
        te: 'చుట్టిన నాలుక ద్వారా చల్లని శ్వాస తీసుకుని ముక్కు ద్వారా వదలడం.',
        hi: 'मुड़ी जीभ से शीतल श्वास लेकर नाक से छोड़ना।',
      },
      why: {
        en: 'Soothes burning, tired, or heat-irritated eyes.',
        te: 'కళ్ల మంట, అలసట మరియు వేడి చికాకును శాంతపరుస్తుంది.',
        hi: 'आँखों की जलन, थकान और गर्मी से आराम देता है।',
      },
      how: {
        en: '6 gentle rounds.',
        te: '6 మృదువైన రౌండ్లు.',
        hi: '6 सौम्य चक्र।',
      },
      when: {
        en: 'Midday or evening in warm weather.',
        te: 'మధ్యాహ్నం లేదా వేడి సమయంలో.',
        hi: 'दोपहर या गर्म वातावरण में।',
      },
      whoAndPrecautions: {
        en: 'Avoid in cold weather or sinusitis.',
        te: 'చలి కాలంలో లేదా సైనసైటిస్ ఉన్నవారు నివారించండి.',
        hi: 'ठंड के मौसम अथवा साइनसाइटिस में न करें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Prana Mudra (Mudra of Life & Vision)',
        te: '1) ప్రాణ ముద్ర (దృష్టి & జీవశక్తి ముద్ర)',
        hi: '1) प्राण मुद्रा (दृष्टि एवं जीवनशक्ति मुद्रा)',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Tips of ring and little fingers touch the tip of the thumb; index and middle fingers remain extended.',
        te: 'ఉంగరపు మరియు చిటికెన వేళ్ల కొనలు బొటనవేలు కొనను తాకుతాయి; చూపుడు మరియు మధ్య వేళ్లు నిటారుగా ఉంటాయి.',
        hi: 'अनामिका और कनिष्ठा के सिरे अंगूठे के सिरे को छूते हैं; तर्जनी व मध्यमा सीधी रहती हैं।',
      },
      why: {
        en: 'Traditionally revered for strengthening optic nerve vitality and reducing visual fatigue.',
        te: 'ఆప్టిక్ నాడి శక్తిని పెంచి కంటి అలసటను తగ్గించేందుకు సంప్రదాయంగా గౌరవింపబడే ముద్ర.',
        hi: 'ऑप्टिक नस की ऊर्जा बढ़ाने और दृष्टि थकान घटाने हेतु पारंपरिक रूप से प्रसिद्ध मुद्रा।',
      },
      how: {
        en: 'Hold comfortably with both hands palms upward.',
        te: 'రెండు అరచేతులను పైకి ఉంచి సౌకర్యంగా పట్టుకోండి.',
        hi: 'दोनों हथेलियाँ ऊपर रखकर आराम से धारण करें।',
      },
      duration: {
        en: '15 minutes daily.',
        te: 'రోజుకు 15 నిమిషాలు.',
        hi: 'प्रतिदिन 15 मिनट।',
      },
      precautions: {
        en: 'Avoid right before sleep if it feels overly energizing.',
        te: 'అధిక ఉత్తేజంగా అనిపిస్తే నిద్రకు ముందు కాకుండా పగటిపూట సాధన చేయండి.',
        hi: 'यदि बहुत ऊर्जावान महसूस हो तो सोने से तुरंत पहले न करें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Netra Vyayamam (Eye Movements + Near–Far Focusing)',
        te: '1) నేత్ర వ్యాయామం (కంటి కదలికలు & దగ్గర–దూరం ఫోకసింగ్)',
        hi: '1) नेत्र व्यायाम (दिशा गति एवं निकट–दूर फ़ोकस)',
      },
      diagram: 'sukhasana',
      what: {
        en: 'Up-down, side-to-side, diagonal, and circular eye movements keeping the head still, followed by shifting focus between thumb tip and a distant horizon object.',
        te: 'తలను స్థిరంగా ఉంచి కనుగుడ్లను పైకి–కిందకు, పక్కలకు, కర్ణంగా, గుండ్రంగా కదిలించి, ఆపై బొటనవేలు కొన నుండి దూరపు వస్తువుకు ఫోకస్ మార్చడం.',
        hi: 'सिर स्थिर रखकर आँखों को ऊपर-नीचे, दाएँ-बाएँ, तिरछा व गोलाकार घुमाना, फिर अंगूठे व दूर स्थित वस्तु पर बारी-बारी ध्यान लगाना।',
      },
      why: {
        en: 'Improves flexibility of extraocular and ciliary muscles.',
        te: 'కంటి బాహ్య మరియు సిలియరీ కండరాల సరళత్వాన్ని మెరుగుపరుస్తుంది.',
        hi: 'नेत्र मांसपेशियों के लचीलेपन और समायोजन क्षमता को सुधारता है।',
      },
      how: {
        en: '5 rounds per direction, followed immediately by Palming.',
        te: 'ప్రతి దిశలో 5 రౌండ్లు చేసి, వెంటనే పామింగ్ చేయండి.',
        hi: 'प्रत्येक दिशा में 5 चक्र करें और तुरंत बाद पामिंग करें।',
      },
      precautions: {
        en: 'Remove spectacles/contact lenses; stop if dizzy or after recent eye surgery.',
        te: 'కళ్లద్దాలు/కాంటాక్ట్ లెన్స్ తీసివేయండి; తల తిరిగితే లేదా ఇటీవల కంటి శస్త్రచికిత్స జరిగితే నివారించండి.',
        hi: 'चश्मा/लेंस उतार दें; चक्कर आने या हाल की नेत्र सर्जरी के बाद न करें।',
      },
    },
    {
      name: {
        en: '2) Palming (Hasta Sparsha)',
        te: '2) పామింగ్ (హస్త స్పర్శ విశ్రాంతి)',
        hi: '2) पामिंग (हस्त स्पर्श नेत्र विश्राम)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Rubbing palms briskly until warm and cupping them gently over closed eyes without pressing eyeballs.',
        te: 'అరచేతులను వేడి అయ్యే వరకు రుద్ది, కనుగుడ్లపై ఒత్తిడి లేకుండా మూసిన కళ్లపై కప్పుకోవడం.',
        hi: 'हथेलियों को गर्म होने तक रगड़कर बिना दबाव डाले बंद आँखों पर हल्के से ढकना।',
      },
      why: {
        en: 'Darkness and warmth immediately relax optic nerve tension.',
        te: 'చీకటి మరియు వెచ్చదనం తక్షణమే ఆప్టిక్ నాడి ఒత్తిడిని సడలిస్తాయి.',
        hi: 'अंधकार और गर्माहट तुरंत ऑप्टिक नस का तनाव शांत करते हैं।',
      },
      how: {
        en: '3–4 rounds of 30 seconds each.',
        te: '30 సెకన్ల చొప్పున 3–4 రౌండ్లు.',
        hi: '30 सेकंड के 3–4 चक्र।',
      },
      precautions: {
        en: 'Keep palms cupped so eyelids can blink freely; zero pressure on eyes.',
        te: 'కళ్లపై ఏమాత్రం ఒత్తిడి పడకుండా అరచేతులను గిన్నెలా ఉంచండి.',
        hi: 'आँखों पर बिल्कुल दबाव न डालें।',
      },
    },
    {
      name: {
        en: '3) Tadasana & Trikonasana (Gentle Open-Eye Gaze / Drishti)',
        te: '3) తాడాసనం & త్రికోణాసనం (స్థిర దృష్టితో)',
        hi: '3) ताड़ासन एवं त्रिकोणासन (स्थिर दृष्टि सहित)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Grounded standing postures with a steady, soft focal gaze.',
        te: 'మృదువైన, స్థిరమైన చూపుతో నిలబడి చేసే భంగిమలు.',
        hi: 'कोमल एवं स्थिर दृष्टि के साथ किए जाने वाले खड़े आसन।',
      },
      why: {
        en: 'Coordinates visual balance and body posture.',
        te: 'దృష్టి సమతుల్యతను మరియు శరీర భంగిమను సమన్వయం చేస్తుంది.',
        hi: 'दृष्टि संतुलन और शारीरिक मुद्रा का समन्वय करता है।',
      },
      how: {
        en: 'Hold 20–30 seconds per side.',
        te: 'ప్రతి వైపు 20–30 సెకన్లు ఉండండి.',
        hi: 'प्रत्येक ओर 20–30 सेकंड रुकें।',
      },
      precautions: {
        en: 'Avoid blinking suppression; keep eyes relaxed and soft.',
        te: 'కనురెప్పలు వేయడం ఆపవద్దు; చూపును మృదువుగా ఉంచండి.',
        hi: 'आँखों को तनावमुक्त रखें और सामान्य रूप से पलकें झपकाएँ।',
      },
    },
  ],
  step5Relaxation: {
    en: '10-minute Shavasana with cool cotton pads or warm palms gently resting over closed eyes.',
    te: 'మూసిన కళ్లపై చల్లని కాటన్ ప్యాడ్‌లు లేదా అరచేతులు ఉంచి 10 నిమిషాల శవాసనం సాధన చేయండి.',
    hi: 'बंद आँखों पर ठंडी रुई के पैड या कोमल हथेलियाँ रखकर 10 मिनट शवासन करें।',
  },
  step5LifestyleTips: {
    en: [
      'Follow the 20-20-20 rule: every 20 minutes of screen work, look 20 feet away for 20 seconds.',
      'Splash clean room-temperature water gently on open eyes each morning.',
      'Eat vitamin A and lutein-rich foods such as carrots, spinach, and amla.',
    ],
    te: [
      '20-20-20 నియమాన్ని పాటించండి: ప్రతి 20 నిమిషాలకు 20 అడుగుల దూరంలోని వస్తువును 20 సెకన్లు చూడండి.',
      'ప్రతిరోజూ ఉదయం శుభ్రమైన సాధారణ ఉష్ణోగ్రత నీటితో కళ్లను సున్నితంగా కడగండి.',
      'విటమిన్ ఎ మరియు ల్యూటిన్ సమృద్ధిగా ఉండే క్యారెట్, పాలకూర మరియు ఉసిరిని ఆహారంలో చేర్చుకోండి.',
    ],
    hi: [
      '20-20-20 नियम अपनाएँ: हर 20 मिनट में 20 फीट दूर 20 सेकंड देखें।',
      'सुबह सामान्य तापमान के स्वच्छ जल से आँखों को कोमलता से धोएँ।',
      'विटामिन A और ल्यूटिन युक्त गाजर, पालक व आँवला आहार में शामिल करें।',
    ],
  },
};

const HEART_HEALTH_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Holistic cardiac wellness combines gentle aerobic mobility, arterial relaxation, cholesterol-supporting metabolism, and deep emotional calm to strengthen myocardial efficiency safely.',
    te: 'సమగ్ర హృదయ ఆరోగ్యం మృదువైన కదలికలు, రక్తనాళాల విశ్రాంతి, కొలెస్ట్రాల్ సమతుల్యత మరియు లోతైన భావోద్వేగ ప్రశాంతతను కలిపి గుండె పనితీరును సురక్షితంగా బలోపేతం చేస్తుంది.',
    hi: 'समग्र हृदय स्वास्थ्य सौम्य गतिशीलता, रक्तवाहिनी विश्राम, चयापचय संतुलन और गहरी भावनात्मक शांति के मेल से हृदय की कार्यक्षमता सुरक्षित रूप से बढ़ाता है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Nadi Shodhana (Alternate Nostril Breathing — No Retention)',
        te: '1) నాడీ శోధన ప్రాణాయామం (కుంభకం లేకుండా)',
        hi: '1) नाड़ी शोधन प्राणायाम (कुंभक रहित)',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Smooth, unhurried alternate nostril breathing.',
        te: 'తొందరలేని, మృదువైన ప్రత్యామ్నాయ నాసికా శ్వాస.',
        hi: 'धीमा एवं सहज वैकल्पिक नासिका श्वसन।',
      },
      why: {
        en: 'Improves heart rate variability (HRV) and lowers sympathetic stress load on the heart.',
        te: 'హృదయ స్పందన వైవిధ్యాన్ని (HRV) మెరుగుపరిచి గుండెపై ఒత్తిడిని తగ్గిస్తుంది.',
        hi: 'हृदय गति परिवर्तनशीलता सुधारकर हृदय पर तनाव भार कम करता है।',
      },
      how: {
        en: '10 minutes twice daily.',
        te: 'రోజుకు రెండుసార్లు 10 నిమిషాలు.',
        hi: 'प्रतिदिन दो बार 10 मिनट।',
      },
      when: {
        en: 'Morning and evening before meals.',
        te: 'ఉదయం మరియు సాయంత్రం భోజనానికి ముందు.',
        hi: 'प्रातः एवं संध्या भोजन से पहले।',
      },
      whoAndPrecautions: {
        en: 'Never hold the breath (no Kumbhaka).',
        te: 'శ్వాసను ఎప్పుడూ బంధించవద్దు (కుంభకం చేయకూడదు).',
        hi: 'श्वास कभी न रोकें (कुंभक पूर्णतः वर्जित)।',
      },
    },
    {
      name: {
        en: '2) Bhramari Pranayama (Humming Bee Breath)',
        te: '2) భ్రామరీ ప్రాణాయామం',
        hi: '2) भ्रामरी प्राणायाम',
      },
      diagram: 'bhramari',
      what: {
        en: 'Soft humming exhalation.',
        te: 'మృదువైన హమ్మింగ్ నిశ్వాసం.',
        hi: 'कोमल गुंजन ध्वनि के साथ उच्छ्वास।',
      },
      why: {
        en: 'Stimulates parasympathetic vagal tone and lowers resting pulse rate.',
        te: 'పారాసింపథెటిక్ వేగల్ టోన్‌ను పెంచి విశ్రాంతి నాడి వేగాన్ని శాంతపరుస్తుంది.',
        hi: 'वेगस तंत्रिका को शांत कर विश्राम नाड़ी गति को संतुलित करता है।',
      },
      how: {
        en: '7 steady rounds daily.',
        te: 'ప్రతిరోజూ 7 స్థిరమైన రౌండ్లు.',
        hi: 'प्रतिदिन 7 स्थिर चक्र।',
      },
      when: {
        en: 'Morning, evening, or before sleep.',
        te: 'ఉదయం, సాయంత్రం లేదా నిద్రకు ముందు.',
        hi: 'प्रातः, संध्या या सोने से पूर्व।',
      },
      whoAndPrecautions: {
        en: 'Sit upright comfortably; avoid pressing firmly on eyes.',
        te: 'సౌకర్యంగా నిటారుగా కూర్చుని చేయండి; కళ్లపై గట్టిగా ఒత్తవద్దు.',
        hi: 'आराम से सीधे बैठें; आँखों पर दबाव न डालें।',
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
        en: 'Index finger to thumb base; middle and ring fingertips to thumb tip; little finger straight.',
        te: 'చూపుడు వేలు బొటనవేలు మొదలులో; మధ్య మరియు ఉంగరపు వేళ్ల కొనలు బొటనవేలు కొనకు; చిటికెన వేలు నిటారుగా.',
        hi: 'तर्जनी अंगूठे के आधार पर; मध्यमा व अनामिका अंगूठे के सिरे से मिलती हैं; कनिष्ठा सीधी।',
      },
      why: {
        en: 'Classical cardiac support mudra used to calm palpitations and chest tension.',
        te: 'గుండె దడ మరియు ఛాతీ ఒత్తిడిని శాంతపరిచే శాస్త్రీయ హృదయ సంరక్షణ ముద్ర.',
        hi: 'धड़कन व छाती के तनाव को शांत करने वाली शास्त्रीय हृदय-सहायक मुद्रा।',
      },
      how: {
        en: 'Hold gently with both hands resting on thighs.',
        te: 'రెండు చేతులను తొడలపై ఉంచి మృదువుగా పట్టుకోండి.',
        hi: 'दोनों हाथों को जांघों पर टिकाकर कोमलता से धारण करें।',
      },
      duration: {
        en: '15 minutes twice daily.',
        te: 'రోజుకు రెండుసార్లు 15 నిమిషాలు.',
        hi: 'प्रतिदिन दो बार 15 मिनट।',
      },
      precautions: {
        en: 'Not a replacement for emergency cardiac care; seek urgent help for chest pain.',
        te: 'అత్యవసర ఛాతీ నొప్పికి వెంటనే వైద్య సహాయం పొందండి.',
        hi: 'सीने में दर्द या आपात स्थिति में तुरंत चिकित्सकीय सहायता लें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Tadasana & Urdhva Hastasana (Mountain Pose with Arm Lift)',
        te: '1) తాడాసనం & ఊర్ధ్వ హస్తాసనం (చేతులు ఎత్తే భంగిమ)',
        hi: '1) ताड़ासन एवं ऊर्ध्व हस्तासन',
      },
      diagram: 'default-asana',
      what: {
        en: 'Inhaling arms smoothly overhead and exhaling arms down slowly.',
        te: 'శ్వాస తీసుకుంటూ చేతులను పైకి ఎత్తి, వదులుతూ నెమ్మదిగా కిందకు దించడం.',
        hi: 'श्वास लेते हुए भुजाएँ ऊपर उठाना व छोड़ते हुए धीरे नीचे लाना।',
      },
      why: {
        en: 'Synchronizes breath with gentle upper-body circulation without spiking heart rate.',
        te: 'గుండె వేగాన్ని పెంచకుండా శ్వాసతో మృదువైన రక్త ప్రసరణను సమన్వయం చేస్తుంది.',
        hi: 'हृदय गति बढ़ाए बिना श्वास व ऊपरी रक्तसंचार का समन्वय करता है।',
      },
      how: {
        en: '6–8 slow rounds.',
        te: '6–8 నెమ్మదైన రౌండ్లు.',
        hi: '6–8 धीमे चक्र।',
      },
      precautions: {
        en: 'Stop arms at shoulder height if overhead reach feels breathless.',
        te: 'చేతులు పైకి ఎత్తితే ఆయాసం అనిపిస్తే భుజాల స్థాయి వరకే ఆపండి.',
        hi: 'साँस फूलने लगे तो भुजाएँ कंधों की ऊँचाई तक ही उठाएँ।',
      },
    },
    {
      name: {
        en: '2) Virabhadrasana I (Gentle Warrior I — Short Stance)',
        te: '2) వీరభద్రాసనం I (సౌమ్య చిన్న అడుగు)',
        hi: '2) वीरभद्रासन I (सौम्य छोटा कदम)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Mild lunging stance with chest open and hands on hips or raised softly.',
        te: 'ఛాతీని తెరిచి, చేతులను నడుముపై ఉంచి చేసే మృదువైన చిన్న అడుగు భంగిమ.',
        hi: 'छाती खोलकर व हाथ कमर पर रखकर सौम्य खड़े रहने की मुद्रा।',
      },
      why: {
        en: 'Builds stamina and peripheral circulation safely.',
        te: 'సహనశక్తిని మరియు కాళ్లు–చేతుల్లో రక్త ప్రసరణను సురక్షితంగా పెంచుతుంది.',
        hi: 'सुरक्षित रूप से सहनशक्ति एवं रक्तसंचार बढ़ाता है।',
      },
      how: {
        en: 'Hold 15–20 seconds per side.',
        te: 'ప్రతి వైపు 15–20 సెకన్లు ఉండండి.',
        hi: 'प्रत्येक ओर 15–20 सेकंड रुकें।',
      },
      precautions: {
        en: 'Keep stance comfortable; lower arms if heart rate rises rapidly.',
        te: 'గుండె వేగం ఎక్కువైతే చేతులను కిందకు దించి విశ్రాంతి తీసుకోండి.',
        hi: 'हृदय गति तेज़ हो तो भुजाएँ नीचे लाएँ और विश्राम करें।',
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
        en: 'Lying back over a lengthwise bolster with soles of feet together.',
        te: 'వీపు కింద నిలువుగా దిండు ఉంచి పాదాల అడుగులను కలుపుకుని విశ్రాంతి తీసుకోవడం.',
        hi: 'लंबाई में रखे बोल्स्टर पर लेटकर तलवों को मिलाने की मुद्रा।',
      },
      why: {
        en: 'Gently opens the chest cavity and promotes deep cardiac rest.',
        te: 'ఛాతీ భాగాన్ని మృదువుగా తెరిచి గుండెకు గాఢ విశ్రాంతిని అందిస్తుంది.',
        hi: 'छाती को कोमलता से खोलकर हृदय को गहरा आराम देता है।',
      },
      how: {
        en: 'Rest peacefully for 3–5 minutes.',
        te: '3–5 నిమిషాలు ప్రశాంతంగా విశ్రాంతి తీసుకోండి.',
        hi: '3–5 मिनट शांति से विश्राम करें।',
      },
      precautions: {
        en: 'Place soft cushions beneath both knees for hip ease.',
        te: 'తుంటి సౌకర్యం కోసం మోకాళ్ల కింద దిండ్లు ఉంచండి.',
        hi: 'सहारे हेतु घुटनों के नीचे कुशन रखें।',
      },
    },
  ],
  step5Relaxation: {
    en: '12-minute Shavasana with calm abdominal breathing.',
    te: 'ప్రశాంతమైన ఉదర శ్వాసతో 12 నిమిషాల శవాసనం సాధన చేయండి.',
    hi: 'शांत उदर श्वसन के साथ 12 मिनट शवासन करें।',
  },
  step5LifestyleTips: {
    en: [
      'Engage in 30 minutes of moderate daily walking.',
      'Eat fiber-rich whole foods, omega-3 seeds (flax/walnuts), and fresh vegetables.',
      'Avoid tobacco and trans fats.',
      'Consult a cardiologist before starting any new exercise routine.',
    ],
    te: [
      'ప్రతిరోజూ 30 నిమిషాల మితమైన నడక చేయండి.',
      'పీచుపదార్థం సమృద్ధిగా ఉండే సంపూర్ణ ఆహారాలు, ఒమేగా-3 విత్తనాలు (అవిసె/వాల్‌నట్స్) మరియు తాజా కూరగాయలు తీసుకోండి.',
      'పొగాకు మరియు ట్రాన్స్ ఫ్యాట్స్ పూర్తిగా నివారించండి.',
      'ఏ కొత్త వ్యాయామ క్రమాన్నైనా ప్రారంభించే ముందు హృదయ వైద్యుడిని సంప్రదించండి.',
    ],
    hi: [
      'प्रतिदिन 30 मिनट मध्यम गति से टहलें।',
      'फाइबर युक्त साबुत अनाज, ओमेगा-3 बीज (अलसी/अखरोट) एवं ताज़ी सब्ज़ियाँ खाएँ।',
      'तंबाकू व ट्रांस फैट से पूर्णतः बचें।',
      'कोई भी नया अभ्यास आरंभ करने से पूर्व हृदय रोग विशेषज्ञ से परामर्श लें।',
    ],
  },
};

const PCOD_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Polycystic Ovarian Syndrome/Disease (PCOD/PCOS) involves insulin resistance, hormonal imbalance, and pelvic congestion. Pelvic-opening asanas, abdominal circulation postures, and stress-lowering pranayama support endocrine harmony and regular menstrual cycles.',
    te: 'పీసీఓడీ/పీసీఓఎస్ సమస్యలో ఇన్సులిన్ నిరోధకత, హార్మోన్ల అసమతుల్యత మరియు కటి రక్త అడ్డంకి ఉంటాయి. కటిని తెరిచే ఆసనాలు, ఉదర ప్రసరణ భంగిమలు మరియు ఒత్తిడిని తగ్గించే ప్రాణాయామం హార్మోన్ సమతుల్యతకు మరియు క్రమమైన నెలసరికి తోడ్పడతాయి.',
    hi: 'पीसीओडी/पीसीओएस में इंसुलिन प्रतिरोध, हार्मोनल असंतुलन व श्रोणि जमाव होता है। श्रोणि खोलने वाले आसन, उदर रक्तसंचार मुद्राएँ एवं तनाव-रोधी प्राणायाम हार्मोन संतुलन और नियमित मासिक चक्र में सहायक होते हैं।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Kapalbhati (Gentle Cleansing Breath — Non-Menstruating Days Only)',
        te: '1) కపాలభాతి (రుతుక్రమం లేని రోజుల్లో మాత్రమే)',
        hi: '1) कपालभाति (केवल गैर-मासिक दिनों में)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Light, rhythmic abdominal exhalations on an empty stomach.',
        te: 'ఖాళీ కడుపుతో తేలికపాటి, లయబద్ధమైన ఉదర నిశ్వాసాలు.',
        hi: 'खाली पेट हल्के व लयबद्ध उदर उच्छ्वास।',
      },
      why: {
        en: 'Improves pelvic blood flow and insulin sensitivity.',
        te: 'కటి రక్త ప్రవాహాన్ని మరియు ఇన్సులిన్ సున్నితత్వాన్ని మెరుగుపరుస్తుంది.',
        hi: 'श्रोणि रक्त प्रवाह व इंसुलिन संवेदनशीलता सुधारता है।',
      },
      how: {
        en: '30–40 gentle strokes, 2–3 rounds on an empty stomach.',
        te: 'ఖాళీ కడుపుతో 30–40 మృదువైన స్ట్రోకులు, 2–3 రౌండ్లు.',
        hi: 'खाली पेट 30–40 सौम्य आवृत्तियाँ, 2–3 चक्र।',
      },
      when: {
        en: 'Early morning on non-menstruating days.',
        te: 'రుతుక్రమం లేని రోజుల్లో ఉదయాన్నే.',
        hi: 'मासिक दिनों को छोड़कर प्रातःकाल।',
      },
      whoAndPrecautions: {
        en: 'Strictly avoid during menstruation, pregnancy, or high BP.',
        te: 'నెలసరి సమయంలో, గర్భధారణ లేదా అధిక బీపీ ఉన్నవారు ఖచ్చితంగా నివారించండి.',
        hi: 'मासिक धर्म, गर्भावस्था अथवा उच्च बीपी में पूर्णतः वर्जित रखें।',
      },
    },
    {
      name: {
        en: '2) Anulom Vilom & Bhramari (Safe All Month)',
        te: '2) అనులోమ విలోమ & భ్రామరీ (నెలంతా సురక్షితం)',
        hi: '2) अनुलोम विलोम एवं भ्रामरी (पूरे माह सुरक्षित)',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Alternate nostril breathing followed by soft humming bee breath.',
        te: 'ప్రత్యామ్నాయ నాసికా శ్వాస తర్వాత మృదువైన భ్రామరీ హమ్మింగ్ శ్వాస.',
        hi: 'वैकल्पिक नासिका श्वसन के बाद कोमल भ्रामरी गुंजन।',
      },
      why: {
        en: 'Regulates the Hypothalamic–Pituitary–Ovarian (HPO) stress axis.',
        te: 'హైపోథాలమిక్–పిట్యూటరీ–ఒవేరియన్ (HPO) హార్మోన్ అక్షాన్ని సమతుల్యం చేస్తుంది.',
        hi: 'हाइपोथैलेमिक-पिट्यूटरी-ओवेरियन (HPO) तनाव तंत्र को संतुलित करता है।',
      },
      how: {
        en: '10 minutes daily (safe throughout the month).',
        te: 'ప్రతిరోజూ 10 నిమిషాలు (నెలంతా సురక్షితం).',
        hi: 'प्रतिदिन 10 मिनट (पूरे महीने सुरक्षित)।',
      },
      when: {
        en: 'Morning or evening before meals.',
        te: 'ఉదయం లేదా సాయంత్రం భోజనానికి ముందు.',
        hi: 'प्रातः या संध्या भोजन से पहले।',
      },
      whoAndPrecautions: {
        en: 'Practice without breath holds.',
        te: 'శ్వాసను బంధించకుండా సాధన చేయండి.',
        hi: 'बिना श्वास रोके अभ्यास करें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Yoni Mudra',
        te: '1) యోని ముద్ర',
        hi: '1) योनि मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Thumbs pressed together pointing upward, index fingers pressed together pointing downward, remaining fingers interlocked.',
        te: 'బొటనవేళ్లు పైకి చూస్తూ, చూపుడు వేళ్లు కిందకు చూస్తూ కలిసి ఉండి మిగిలిన వేళ్లు పెనవేసుకోవడం.',
        hi: 'दोनों अंगूठे ऊपर की ओर व तर्जनियाँ नीचे की ओर मिली हुईं और शेष उँगलियाँ परस्पर जुड़ी हों।',
      },
      why: {
        en: 'Traditionally stabilizes pelvic energy and reproductive hormone balance.',
        te: 'కటి శక్తిని మరియు పునరుత్పత్తి హార్మోన్ల సమతుల్యతను సంప్రదాయంగా స్థిరపరుస్తుంది.',
        hi: 'श्रोणि ऊर्जा और प्रजनन हार्मोन संतुलन को स्थिर करने में सहायक मानी जाती है।',
      },
      how: {
        en: 'Hold calmly in front of the lower abdomen during seated breathwork.',
        te: 'కూర్చున్న శ్వాస సాధనలో పొత్తికడుపు ముందు ప్రశాంతంగా పట్టుకోండి.',
        hi: 'बैठकर निचले उदर के सामने शांत भाव से धारण करें।',
      },
      duration: {
        en: '10–15 minutes daily.',
        te: 'రోజుకు 10–15 నిమిషాలు.',
        hi: 'प्रतिदिन 10–15 मिनट।',
      },
      precautions: {
        en: 'Hold softly without shoulder tension.',
        te: 'భుజాల ఒత్తిడి లేకుండా మృదువుగా పట్టుకోండి.',
        hi: 'कंधों में तनाव न रखें।',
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
        te: 'మధ్య మరియు ఉంగరపు వేళ్ల కొనలు బొటనవేలు కొనను తాకుతాయి.',
        hi: 'मध्यमा एवं अनामिका के सिरे अंगूठे के सिरे से मिलते हैं।',
      },
      why: {
        en: 'Supports healthy downward pelvic flow and cycle regularity.',
        te: 'ఆరోగ్యకరమైన కటి ప్రవాహానికి మరియు క్రమమైన రుతుచక్రానికి తోడ్పడుతుంది.',
        hi: 'स्वस्थ श्रोणि प्रवाह व नियमित मासिक चक्र में सहायक है।',
      },
      how: {
        en: 'Rest palms upward on knees.',
        te: 'అరచేతులను పైకి ఉంచి మోకాళ్లపై విశ్రాంతిగా ఉంచండి.',
        hi: 'हथेलियाँ ऊपर रखकर घुटनों पर टिकाएँ।',
      },
      duration: {
        en: '15 minutes daily.',
        te: 'రోజుకు 15 నిమిషాలు.',
        hi: 'प्रतिदिन 15 मिनट।',
      },
      precautions: {
        en: 'Keep fingers gently touching without pressing.',
        te: 'వేళ్లను గట్టిగా నొక్కకుండా మృదువుగా తాకించండి.',
        hi: 'उँगलियों को कोमलता से मिलाकर रखें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Baddha Konasana (Butterfly / Bound Angle Pose)',
        te: '1) బద్ధ కోణాసనం (సీతాకోకచిలుక భంగిమ)',
        hi: '1) बद्ध कोणासन (तितली मुद्रा)',
      },
      diagram: 'sukhasana',
      what: {
        en: 'Sitting with soles of feet together and gently fluttering or holding knees relaxed.',
        te: 'పాదాల అడుగులను కలుపుకుని కూర్చుని మోకాళ్లను మృదువుగా కదిలించడం లేదా విశ్రాంతిగా ఉంచడం.',
        hi: 'दोनों तलवे मिलाकर बैठना व घुटनों को कोमलता से हिलाना या शिथिल रखना।',
      },
      why: {
        en: 'Increases blood circulation to the ovaries and pelvic floor.',
        te: 'అండాశయాలు మరియు కటి వలయానికి రక్త ప్రసరణను పెంచుతుంది.',
        hi: 'अंडाशय और पेल्विक फ्लोर में रक्तसंचार बढ़ाता है।',
      },
      how: {
        en: 'Practice comfortably for 1–2 minutes.',
        te: '1–2 నిమిషాలు సౌకర్యంగా సాధన చేయండి.',
        hi: '1–2 मिनट आराम से अभ्यास करें।',
      },
      precautions: {
        en: 'Place cushions under knees if hips are tight.',
        te: 'తుంటి బిగుతుగా ఉంటే మోకాళ్ల కింద దిండ్లు ఉంచండి.',
        hi: 'कूल्हे सख्त हों तो घुटनों के नीचे कुशन रखें।',
      },
    },
    {
      name: {
        en: '2) Malasana (Garland / Yogic Squat — With Support if Needed)',
        te: '2) మాలాసనం (ఆధారిత యోగ స్క్వాట్)',
        hi: '2) मलासन (आवश्यक सहारे सहित योगिक स्क्वाट)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Deep squat with elbows gently pressing inner knees apart.',
        te: 'మోచేతులతో లోపలి మోకాళ్లను మృదువుగా పక్కకు తెరుస్తూ కూర్చునే స్క్వాట్ భంగిమ.',
        hi: 'कोहनियों से घुटनों को हल्के से बाहर की ओर खोलकर बैठना।',
      },
      why: {
        en: 'Releases pelvic congestion and tones pelvic floor muscles.',
        te: 'కటి ఒత్తిడిని తగ్గించి కటి కండరాలను బలోపేతం చేస్తుంది.',
        hi: 'श्रोणि जमाव दूर कर पेल्विक फ्लोर मांसपेशियों को मजबूत करता है।',
      },
      how: {
        en: 'Hold 30–45 seconds (use a block or folded blanket under hips if needed).',
        te: '30–45 సెకన్లు ఉండండి (అవసరమైతే బ్లాక్/దుప్పటి ఆధారం తీసుకోండి).',
        hi: '30–45 सेकंड रुकें (आवश्यकता होने पर ब्लॉक का सहारा लें)।',
      },
      precautions: {
        en: 'Avoid during heavy menstrual bleeding or severe knee pain.',
        te: 'అధిక రుతుస్రావం లేదా తీవ్ర మోకాళ్ల నొప్పి ఉన్నప్పుడు నివారించండి.',
        hi: 'अधिक मासिक रक्तस्राव अथवा गंभीर घुटने के दर्द में न करें।',
      },
    },
    {
      name: {
        en: '3) Bhujangasana (Cobra) & Setu Bandhasana (Bridge Pose)',
        te: '3) భుజంగాసనం & సేతు బంధాసనం',
        hi: '3) भुजंगासन एवं सेतु बंधासन',
      },
      diagram: 'default-asana',
      what: {
        en: 'Gentle prone backbend paired with supine pelvic lift.',
        te: 'మృదువైన వెనుకకు వంగే భుజంగాసనం మరియు తుంటి ఎత్తే సేతు బంధాసనం.',
        hi: 'सौम्य बैकबेंड और पीठ के बल श्रोणि उठाने का अभ्यास।',
      },
      why: {
        en: 'Stimulates thyroid and ovarian endocrine feedback loops.',
        te: 'థైరాయిడ్ మరియు అండాశయ హార్మోన్ సమన్వయాన్ని ఉత్తేజపరుస్తుంది.',
        hi: 'थायरॉइड एवं अंडाशय के हार्मोनल समन्वय को सक्रिय करता है।',
      },
      how: {
        en: 'Hold 20 seconds each for 3 rounds.',
        te: 'ప్రతి భంగిమను 20 సెకన్లు, 3 రౌండ్లు చేయండి.',
        hi: 'प्रत्येक को 20 सेकंड, 3 चक्र करें।',
      },
      precautions: {
        en: 'Keep effort gentle and avoid back strain.',
        te: 'వీపుపై ఒత్తిడి లేకుండా మృదువుగా సాధన చేయండి.',
        hi: 'पीठ पर तनाव डाले बिना कोमलता से करें।',
      },
    },
  ],
  step5Relaxation: {
    en: '12-minute guided Yoga Nidra for hormonal calm and restorative sleep.',
    te: 'హార్మోన్ల ప్రశాంతత మరియు గాఢ నిద్ర కోసం 12 నిమిషాల యోగ నిద్ర సాధన చేయండి.',
    hi: 'हार्मोनल शांति व गहरी नींद हेतु 12 मिनट निर्देशित योग निद्रा करें।',
  },
  step5LifestyleTips: {
    en: [
      'Prioritize protein- and fiber-rich low-glycemic meals.',
      'Minimize refined sugar and ultra-processed foods.',
      'Maintain consistent sleep hours every night.',
      'Practice gentle restorative poses only during active menstruation.',
    ],
    te: [
      'ప్రోటీన్ మరియు పీచుపదార్థం సమృద్ధిగా ఉండే లో-గ్లైసెమిక్ ఆహారానికి ప్రాధాన్యత ఇవ్వండి.',
      'శుద్ధి చేసిన చక్కెర మరియు ప్రాసెస్ చేసిన ఆహారాలను తగ్గించండి.',
      'ప్రతిరోజూ నిర్దిష్ట సమయానికి నిద్రపోండి.',
      'నెలసరి రోజుల్లో సౌమ్య విశ్రాంతి భంగిమలను మాత్రమే సాధన చేయండి.',
    ],
    hi: [
      'प्रोटीन और फाइबर युक्त लो-ग्लाइसेमिक भोजन को प्राथमिकता दें।',
      'रिफाइंड चीनी एवं अल्ट्रा-प्रोसेस्ड खाद्य पदार्थ कम करें।',
      'नियमित समय पर पूरी नींद लें।',
      'सक्रिय मासिक धर्म के दौरान केवल सौम्य विश्रामकारी आसनों का ही अभ्यास करें।',
    ],
  },
};

const HORMONAL_BALANCE_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Endocrine balance across the thyroid, adrenals, pancreas, and reproductive glands relies on healthy neuro-endocrine signaling. Throat-stimulating poses, gentle inversions, and restorative breathwork harmonize hormone secretion naturally.',
    te: 'థైరాయిడ్, అడ్రినల్, క్లోమం మరియు పునరుత్పత్తి గ్రంథుల హార్మోన్ సమతుల్యత ఆరోగ్యకరమైన నాడీ–హార్మోన్ సంకేతాలపై ఆధారపడుతుంది. కంఠ ఉత్తేజ భంగిమలు, సౌమ్య విపరీత ఆసనాలు మరియు విశ్రాంతి శ్వాస హార్మోన్ల స్రావాన్ని సహజంగా సమన్వయం చేస్తాయి.',
    hi: 'थायरॉइड, एड्रेनल, अग्न्याशय और प्रजनन ग्रंथियों का संतुलन स्वस्थ न्यूरो-एंडोक्राइन संकेत प्रणाली पर निर्भर करता है। कंठ-उत्तेजक आसन, सौम्य विपरीत मुद्राएँ एवं विश्रामकारी श्वसन हार्मोन स्राव को प्राकृतिक रूप से संतुलित करते हैं।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Ujjayi Pranayama (Gentle Throat Breath)',
        te: '1) ఉజ్జాయీ ప్రాణాయామం (సౌమ్య కంఠ శ్వాస)',
        hi: '1) उज्जायी प्राणायाम (सौम्य कंठ श्वसन)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Soft ocean-sounding nasal breath with light throat awareness.',
        te: 'కంఠం వద్ద మృదువైన సముద్రపు అల వంటి శబ్దంతో చేసే నాసికా శ్వాస.',
        hi: 'कंठ में हल्की कोमल ध्वनि के साथ धीमा नासिका श्वसन।',
      },
      why: {
        en: 'Gently stimulates the thyroid/parathyroid region and calms adrenal cortisol output.',
        te: 'థైరాయిడ్/పారాథైరాయిడ్ ప్రాంతాన్ని మృదువుగా ఉత్తేజపరిచి కార్టిసాల్‌ను శాంతపరుస్తుంది.',
        hi: 'थायरॉइड क्षेत्र को सौम्य रूप से सक्रिय कर कॉर्टिसोल तनाव शांत करता है।',
      },
      how: {
        en: '6–8 minutes daily.',
        te: 'ప్రతిరోజూ 6–8 నిమిషాలు.',
        hi: 'प्रतिदिन 6–8 मिनट।',
      },
      when: {
        en: 'Morning or evening on an empty stomach.',
        te: 'ఉదయం లేదా సాయంత్రం ఖాళీ కడుపుతో.',
        hi: 'प्रातः या संध्या खाली पेट।',
      },
      whoAndPrecautions: {
        en: 'Keep throat soft and relaxed; never force sound.',
        te: 'గొంతును మృదువుగా ఉంచండి; బలవంతపు శబ్దం చేయవద్దు.',
        hi: 'गले पर दबाव डाले बिना ध्वनि को कोमल रखें।',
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
        en: 'Balanced alternate nostril breathing without retention.',
        te: 'కుంభకం లేకుండా సమతుల్య ప్రత్యామ్నాయ నాసికా శ్వాస.',
        hi: 'बिना श्वास रोके संतुलित वैकल्पिक नासिका श्वसन।',
      },
      why: {
        en: 'Balances sympathetic and parasympathetic endocrine rhythms.',
        te: 'సింపథెటిక్ మరియు పారాసింపథెటిక్ హార్మోన్ లయలను సమతుల్యం చేస్తుంది.',
        hi: 'तंत्रिका एवं अंतःस्रावी लय को संतुलित करता है।',
      },
      how: {
        en: '10 minutes daily.',
        te: 'ప్రతిరోజూ 10 నిమిషాలు.',
        hi: 'प्रतिदिन 10 मिनट।',
      },
      when: {
        en: 'Morning and evening.',
        te: 'ఉదయం మరియు సాయంత్రం.',
        hi: 'प्रातः एवं संध्या।',
      },
      whoAndPrecautions: {
        en: 'Safe for all; breathe smoothly.',
        te: 'అందరికీ సురక్షితం; శ్వాసను మృదువుగా ఉంచండి.',
        hi: 'सभी के लिए सुरक्षित; श्वास सहज रखें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Shankh Mudra (Conch Mudra — For Thyroid & Throat)',
        te: '1) శంఖ ముద్ర (థైరాయిడ్ & కంఠ సమతుల్యత)',
        hi: '1) शंख मुद्रा (थायरॉइड एवं कंठ संतुलन)',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Left thumb wrapped inside right fingers while right thumb touches the extended left middle finger.',
        te: 'ఎడమ బొటనవేలును కుడి చేతి వేళ్లతో చుట్టి, కుడి బొటనవేలును నిటారుగా ఉన్న ఎడమ మధ్య వేలుకు తాకించడం.',
        hi: 'बाएँ अंगूठे को दाएँ हाथ की उँगलियों से घेरकर दाएँ अंगूठे को फैली बाईं मध्यमा से मिलाना।',
      },
      why: {
        en: 'Harmonizes Vishuddhi chakra and supports thyroid balance.',
        te: 'విశుద్ధి చక్రాన్ని సమన్వయం చేసి థైరాయిడ్ సమతుల్యతకు తోడ్పడుతుంది.',
        hi: 'विशुद्धि चक्र को संतुलित कर थायरॉइड स्वास्थ्य में सहायक है।',
      },
      how: {
        en: 'Hold gently near the sternum while breathing calmly.',
        te: 'ఛాతీ మధ్యలో మృదువుగా పట్టుకుని ప్రశాంతంగా శ్వాసించండి.',
        hi: 'छाती के मध्य कोमलता से धारण कर शांत श्वसन करें।',
      },
      duration: {
        en: '10–15 minutes daily.',
        te: 'రోజుకు 10–15 నిమిషాలు.',
        hi: 'प्रतिदिन 10–15 मिनट।',
      },
      precautions: {
        en: 'Keep wrists and shoulders relaxed.',
        te: 'మణికట్లు మరియు భుజాలను విశ్రాంతిగా ఉంచండి.',
        hi: 'कलाइयों व कंधों को शिथिल रखें।',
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
        en: 'Ring fingertip gently touches the thumb tip.',
        te: 'ఉంగరపు వేలు కొన బొటనవేలు కొనను మృదువుగా తాకుతుంది.',
        hi: 'अनामिका का सिरा अंगूठे के सिरे को छूता है।',
      },
      why: {
        en: 'Builds metabolic steadiness and emotional resilience during hormonal fluctuations.',
        te: 'హార్మోన్ మార్పుల సమయంలో జీవక్రియ స్థిరత్వం మరియు భావోద్వేగ ధైర్యాన్ని పెంచుతుంది.',
        hi: 'हार्मोनल उतार-चढ़ाव में चयापचय स्थिरता एवं भावनात्मक संतुलन प्रदान करती है।',
      },
      how: {
        en: 'Rest palms upward on knees.',
        te: 'అరచేతులను పైకి చూసేలా మోకాళ్లపై ఉంచండి.',
        hi: 'हथेलियाँ ऊपर रखकर घुटनों पर टिकाएँ।',
      },
      duration: {
        en: '15 minutes daily.',
        te: 'రోజుకు 15 నిమిషాలు.',
        hi: 'प्रतिदिन 15 मिनट।',
      },
      precautions: {
        en: 'Hold gently without pressing fingers.',
        te: 'వేళ్లను గట్టిగా నొక్కకుండా ఉంచండి.',
        hi: 'उँगलियों पर दबाव न डालें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Matsyasana (Supported Fish Pose)',
        te: '1) మత్స్యాసనం (ఆధారిత భంగిమ)',
        hi: '1) मत्स्यासन (समर्थित मत्स्य मुद्रा)',
      },
      diagram: 'shavasana',
      what: {
        en: 'Lying back over a rolled blanket under the upper back with throat gently open.',
        te: 'పై వీపు కింద చుట్టిన దుప్పటి ఉంచి గొంతును మృదువుగా తెరిచి వెల్లకిలా విశ్రాంతి తీసుకోవడం.',
        hi: 'ऊपरी पीठ के नीचे मुड़ा कंबल रखकर गले को कोमलता से खोलते हुए लेटना।',
      },
      why: {
        en: 'Enhances circulation to the thyroid and pituitary axis without neck compression.',
        te: 'మెడపై ఒత్తిడి లేకుండా థైరాయిడ్ మరియు పిట్యూటరీ ప్రాంతానికి రక్త ప్రసరణను పెంచుతుంది.',
        hi: 'गर्दन दबाए बिना थायरॉइड एवं पिट्यूटरी क्षेत्र में रक्तसंचार बढ़ाता है।',
      },
      how: {
        en: 'Hold 1–2 minutes.',
        te: '1–2 నిమిషాలు ఉండండి.',
        hi: '1–2 मिनट रुकें।',
      },
      precautions: {
        en: 'Keep crown of head resting comfortably on a cushion if neck feels strained.',
        te: 'మెడపై ఒత్తిడి అనిపిస్తే తల కింద మెత్తటి దిండు ఉంచండి.',
        hi: 'गर्दन में तनाव लगे तो सिर के नीचे तकिया रखें।',
      },
    },
    {
      name: {
        en: '2) Setu Bandhasana (Bridge Pose)',
        te: '2) సేతు బంధాసనం',
        hi: '2) सेतु बंधासन',
      },
      diagram: 'default-asana',
      what: {
        en: 'Supine hip lift bringing the chin gently toward the chest (mild Jalandhara lock).',
        te: 'వెల్లకిలా తుంటిని ఎత్తి గడ్డాన్ని ఛాతీ వైపు మృదువుగా తీసుకువచ్చే భంగిమ.',
        hi: 'पीठ के बल कूल्हे उठाते हुए ठुड्डी को हल्के से छाती की ओर लाना।',
      },
      why: {
        en: 'Stimulates thyroid circulation and pelvic endocrine organs.',
        te: 'థైరాయిడ్ రక్త ప్రసరణ మరియు కటి హార్మోన్ గ్రంథులను ఉత్తేజపరుస్తుంది.',
        hi: 'थायरॉइड रक्तसंचार व श्रोणि अंतःस्रावी अंगों को सक्रिय करता है।',
      },
      how: {
        en: 'Hold 20–30 seconds for 3 rounds.',
        te: '20–30 సెకన్ల చొప్పున 3 రౌండ్లు.',
        hi: '20–30 सेकंड के 3 चक्र।',
      },
      precautions: {
        en: 'Keep shoulders flat and avoid turning the head while hips are lifted.',
        te: 'తుంటి పైకి ఎత్తినప్పుడు తలను పక్కలకు తిప్పవద్దు.',
        hi: 'कूल्हे उठे होने पर गर्दन इधर-उधर न घुमाएँ।',
      },
    },
    {
      name: {
        en: '3) Halasana (Half Plow / Viparita Karani Legs-Up-the-Wall)',
        te: '3) విపరీత కరణి (గోడపై కాళ్లు ఉంచే సౌమ్య భంగిమ)',
        hi: '3) विपरीत करणी (दीवार के सहारे पैर)',
      },
      diagram: 'viparita-karani',
      what: {
        en: 'Gentle leg elevation resting against a wall.',
        te: 'గోడకు ఆనించి కాళ్లను మృదువుగా పైకి ఉంచే విశ్రాంతి భంగిమ.',
        hi: 'दीवार के सहारे पैरों को आराम से ऊपर रखने की मुद्रा।',
      },
      why: {
        en: 'Refreshes venous return and soothes adrenal fatigue.',
        te: 'రక్త ప్రసరణను తాజాపరిచి అడ్రినల్ అలసటను శాంతపరుస్తుంది.',
        hi: 'रक्त वापसी सुधारकर एड्रेनल थकान को शांत करता है।',
      },
      how: {
        en: 'Rest peacefully for 5–8 minutes.',
        te: '5–8 నిమిషాలు విశ్రాంతి తీసుకోండి.',
        hi: '5–8 मिनट विश्राम करें।',
      },
      precautions: {
        en: 'Avoid full inversions with neck injury or uncontrolled BP.',
        te: 'మెడ గాయం లేదా అనియంత్రిత బీపీ ఉన్నవారు పూర్తి తలకిందులు భంగిమలను నివారించండి.',
        hi: 'गर्दन चोट अथवा अनियंत्रित बीपी में पूर्ण उल्टे आसन न करें।',
      },
    },
  ],
  step5Relaxation: {
    en: '15-minute Yoga Nidra to support circadian and hormonal restoration.',
    te: 'హార్మోన్ల పునరుద్ధరణ మరియు దినచర్య సమతుల్యత కోసం 15 నిమిషాల యోగ నిద్ర సాధన చేయండి.',
    hi: 'जैव-घड़ी और हार्मोन संतुलन के लिए 15 मिनट योग निद्रा का अभ्यास करें।',
  },
  step5LifestyleTips: {
    en: [
      'Ensure 7–8 hours of sleep every night for circadian hormone repair.',
      'Include selenium, zinc, and healthy fats from nuts, seeds, and legumes.',
      'Avoid chronic late-night screen exposure.',
    ],
    te: [
      'హార్మోన్ల మరమ్మత్తు కోసం ప్రతి రాత్రి 7–8 గంటల నిద్ర పొందండి.',
      'సెలీనియం, జింక్ మరియు ఆరోగ్యకరమైన కొవ్వులు లభించే గింజలు, విత్తనాలు మరియు పప్పుధాన్యాలను తీసుకోండి.',
      'రాత్రిపూట ఆలస్యంగా స్క్రీన్ చూడటం మానుకోండి.',
    ],
    hi: [
      'हार्मोन मरम्मत हेतु प्रतिदिन 7–8 घंटे की अच्छी नींद लें।',
      'सूखे मेवे, बीज व दालों से सेलेनियम, ज़िंक और स्वस्थ वसा आहार में शामिल करें।',
      'देर रात तक स्क्रीन के उपयोग से बचें।',
    ],
  },
};

const HYPERACTIVITY_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Hyperactivity and restlessness (in children, teens, or adults) involve excess nervous energy and difficulty sustaining attention. Channeling movement first through structured rhythmic poses followed by humming breath and grounding mudras builds calm focus.',
    te: 'హైపర్‌యాక్టివిటీ మరియు అస్థిరత (పిల్లలు, యువత లేదా పెద్దలలో) అధిక నాడీ శక్తి మరియు ఏకాగ్రత నిలపలేకపోవడంతో కూడి ఉంటాయి. ముందుగా లయబద్ధ భంగిమలతో శక్తిని మళ్లించి, ఆపై హమ్మింగ్ శ్వాస మరియు స్థిర ముద్రలను సాధన చేయడం వల్ల ప్రశాంత ఏకాగ్రత ఏర్పడుతుంది.',
    hi: 'अतिसक्रियता व बेचैनी (बच्चों, किशोरों या वयस्कों में) अतिरिक्त तंत्रिका ऊर्जा और एकाग्रता की कठिनाई से जुड़ी होती है। पहले लयबद्ध आसनों से ऊर्जा को दिशा देकर फिर गुंजन श्वसन व स्थिर मुद्राएँ अपनाने से शांत एकाग्रता बढ़ती है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Bhramari Pranayama (Humming Bee Breath)',
        te: '1) భ్రామరీ ప్రాణాయామం (తుమ్మెద ఝుంకార శ్వాస)',
        hi: '1) भ्रामरी प्राणायाम (गुंजन श्वसन)',
      },
      diagram: 'bhramari',
      what: {
        en: 'Closing ears gently and humming like a bee on exhalation.',
        te: 'చెవులను మృదువుగా మూసి శ్వాస వదులుతూ తుమ్మెదలా హమ్మింగ్ చేయడం.',
        hi: 'कानों को हल्के बंद कर उच्छ्वास के साथ भौंरे जैसी गुंजन ध्वनि।',
      },
      why: {
        en: 'Immediately channels restless sensory energy inward and calms impulsive agitation.',
        te: 'చంచలమైన ఇంద్రియ శక్తిని వెంటనే అంతర్ముఖం చేసి ఆవేశం/అలజడిని శాంతపరుస్తుంది.',
        hi: 'चंचल ऊर्जा को तुरंत अंदर की ओर शांत कर उत्तेजना कम करता है।',
      },
      how: {
        en: '5–8 fun, steady rounds.',
        te: '5–8 ఉల్లాసకరమైన, స్థిరమైన రౌండ్లు.',
        hi: '5–8 सहज और स्थिर चक्र।',
      },
      when: {
        en: 'Before study, homework, or bedtime.',
        te: 'చదువుకు ముందు లేదా నిద్రకు ముందు.',
        hi: 'पढ़ाई, ध्यान या सोने से पहले।',
      },
      whoAndPrecautions: {
        en: 'Keep hands light on ears; make it playful and unforced.',
        te: 'చెవులపై చేతులను తేలికగా ఉంచండి; ఆనందంగా ఒత్తిడి లేకుండా చేయండి.',
        hi: 'कानों पर हल्का स्पर्श रखें; इसे सहज व आनंददायक रखें।',
      },
    },
    {
      name: {
        en: '2) Belly Balloon Breathing (Dirga Pranayama)',
        te: '2) బెలూన్ ఉదర శ్వాస (దీర్ఘ ప్రాణాయామం)',
        hi: '2) बैलून उदर श्वसन (दीर्घ प्राणायाम)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Placing hands on the belly to feel it expand like a balloon on inhale and soften on exhale.',
        te: 'చేతులను పొట్టపై ఉంచి శ్వాస తీసుకున్నప్పుడు బెలూన్‌లా ఉబ్బడం, వదిలినప్పుడు మెత్తపడటం గమనించడం.',
        hi: 'हाथ पेट पर रखकर श्वास में उसे गुब्बारे की तरह फूलते और उच्छ्वास में नरम होते महसूस करना।',
      },
      why: {
        en: 'Gives restless minds a tangible physical anchor.',
        te: 'చంచలమైన మనస్సుకు స్పష్టమైన భౌతిక ఆధారాన్ని అందిస్తుంది.',
        hi: 'चंचल मन को एक ठोस एवं सरल शारीरिक आधार देता है।',
      },
      how: {
        en: '5 calm minutes.',
        te: '5 ప్రశాంత నిమిషాలు.',
        hi: '5 शांत मिनट।',
      },
      when: {
        en: 'Anytime focus drifts or energy feels scattered.',
        te: 'ఏకాగ్రత చెదిరినప్పుడల్లా లేదా శక్తి అస్థిరంగా ఉన్నప్పుడు.',
        hi: 'जब भी ध्यान भटके या बेचैनी बढ़े।',
      },
      whoAndPrecautions: {
        en: 'Safe for children, teens, and adults.',
        te: 'పిల్లలు, యువత మరియు పెద్దలందరికీ సురక్షితం.',
        hi: 'बच्चों, किशोरों और वयस्कों सभी के लिए सुरक्षित।',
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
        en: 'Index fingertip touches the thumb tip gently.',
        te: 'చూపుడు వేలు కొన బొటనవేలు కొనను మృదువుగా తాకుతుంది.',
        hi: 'तर्जनी का सिरा अंगूठे के सिरे को कोमलता से छूता है।',
      },
      why: {
        en: 'Anchors scattered attention and supports calm concentration.',
        te: 'చెల్లాచెదురైన మనస్సును స్థిరపరిచి ప్రశాంత ఏకాగ్రతకు తోడ్పడుతుంది.',
        hi: 'बिखरे ध्यान को समेटकर शांत एकाग्रता बढ़ाती है।',
      },
      how: {
        en: 'Rest palms upward on knees while breathing slowly.',
        te: 'నెమ్మదిగా శ్వాసిస్తూ అరచేతులను పైకి ఉంచి మోకాళ్లపై ఉంచండి.',
        hi: 'धीमी श्वास के साथ हथेलियाँ ऊपर रखकर घुटनों पर टिकाएँ।',
      },
      duration: {
        en: '5–10 minutes.',
        te: '5–10 నిమిషాలు.',
        hi: '5–10 मिनट।',
      },
      precautions: {
        en: 'Keep touch gentle and shoulders relaxed.',
        te: 'తాకిడి మృదువుగా మరియు భుజాలు విశ్రాంతిగా ఉంచండి.',
        hi: 'स्पर्श हल्का व कंधे शिथिल रखें।',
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
        en: 'Touching all five fingertips of both hands together like a gentle tent.',
        te: 'రెండు చేతుల ఐదు వేళ్ల కొనలను గుడారంలా మృదువుగా కలిపి ఉంచడం.',
        hi: 'दोनों हाथों की पाँचों उँगलियों के सिरों को तंबू की तरह कोमलता से मिलाना।',
      },
      why: {
        en: 'Synchronizes left–right brain coordination and improves focus.',
        te: 'మెదడులోని ఎడమ–కుడి సమన్వయాన్ని పెంచి ఏకాగ్రతను మెరుగుపరుస్తుంది.',
        hi: 'मस्तिष्क के बाएँ-दाएँ समन्वय और एकाग्रता को बेहतर बनाती है।',
      },
      how: {
        en: 'Hold in front of the chest while taking slow nasal breaths.',
        te: 'నెమ్మదైన నాసికా శ్వాసతో ఛాతీ ముందు పట్టుకోండి.',
        hi: 'धीमी नासिका श्वास के साथ छाती के सामने धारण करें।',
      },
      duration: {
        en: '5 minutes before study or focused tasks.',
        te: 'చదువు లేదా ఏకాగ్రత పనులకు ముందు 5 నిమిషాలు.',
        hi: 'पढ़ाई अथवा एकाग्र कार्यों से पूर्व 5 मिनट।',
      },
      precautions: {
        en: 'Keep wrists soft and gaze steady.',
        te: 'మణికట్లను మృదువుగా మరియు చూపును స్థిరంగా ఉంచండి.',
        hi: 'कलाइयाँ शिथिल व दृष्टि स्थिर रखें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Vrikshasana (Tree Pose)',
        te: '1) వృక్షాసనం',
        hi: '1) वृक्षासन',
      },
      diagram: 'default-asana',
      what: {
        en: 'Balancing on one foot with the other foot placed on the calf or ankle and hands in Namaste.',
        te: 'ఒక కాలిపై సమతుల్యంగా నిలబడి రెండవ పాదాన్ని చీలమండ/పిక్క వద్ద ఉంచి నమస్కార ముద్రలో నిలబడటం.',
        hi: 'एक पैर पर संतुलन बनाकर दूसरा पैर टखने या पिंडली पर रखना और हाथ नमस्कार मुद्रा में।',
      },
      why: {
        en: 'Requires single-pointed visual focus (Drishti), which naturally stills physical restlessness.',
        te: 'ఏకాగ్ర దృష్టి అవసరం కావడంతో శారీరక అస్థిరత సహజంగానే శాంతపడుతుంది.',
        hi: 'एकबिंदु दृष्टि एकाग्रता की माँग करता है, जिससे शारीरिक चंचलता सहज ही शांत होती है।',
      },
      how: {
        en: 'Hold 20–30 seconds per leg.',
        te: 'ప్రతి కాలిపై 20–30 సెకన్లు ఉండండి.',
        hi: 'प्रत्येक पैर पर 20–30 सेकंड रुकें।',
      },
      precautions: {
        en: 'Stand near a wall for support if needed; avoid placing foot directly on the knee joint.',
        te: 'అవసరమైతే గోడ ఆధారం తీసుకోండి; పాదాన్ని నేరుగా మోకాలి కీలుపై ఉంచవద్దు.',
        hi: 'आवश्यकता होने पर दीवार का सहारा लें; पैर को सीधे घुटने के जोड़ पर न रखें।',
      },
    },
    {
      name: {
        en: '2) Marjaryasana–Bitilasana (Cat–Cow Breath Flow)',
        te: '2) మార్జారీ–బితిలాసనం (క్యాట్–కౌ శ్వాస ఫ్లో)',
        hi: '2) मार्जारी–बितिलासन (कैट–काऊ श्वास फ्लो)',
      },
      diagram: 'cat-cow',
      what: {
        en: 'Rhythmic spinal movement paired with slow breathing.',
        te: 'నెమ్మదైన శ్వాసతో జతచేసిన లయబద్ధ వెన్నెముక కదలిక.',
        hi: 'धीमे श्वसन के साथ जुड़ी लयबद्ध रीढ़ गति।',
      },
      why: {
        en: 'Releases excess physical energy in a structured, soothing way.',
        te: 'అధిక శారీరక శక్తిని క్రమబద్ధంగా మరియు ప్రశాంతంగా విడుదల చేస్తుంది.',
        hi: 'अतिरिक्त शारीरिक ऊर्जा को व्यवस्थित एवं शांत ढंग से संतुलित करता है।',
      },
      how: {
        en: '8 smooth rounds.',
        te: '8 మృదువైన రౌండ్లు.',
        hi: '8 सहज चक्र।',
      },
      precautions: {
        en: 'Move slowly in rhythm with the breath.',
        te: 'శ్వాస లయతో నెమ్మదిగా కదలండి.',
        hi: 'श्वास की लय में धीरे-धीरे गति करें।',
      },
    },
    {
      name: {
        en: '3) Balasana (Child’s Pose)',
        te: '3) బాలాసనం (శిశు భంగిమ)',
        hi: '3) बालासन (शिशु मुद्रा)',
      },
      diagram: 'balasana',
      what: {
        en: 'Folding forward with forehead resting softly on the mat.',
        te: 'ముందుకు వంగి నుదుటిని మ్యాట్‌పై మృదువుగా విశ్రాంతిగా ఉంచడం.',
        hi: 'आगे झुककर माथे को चटाई पर कोमलता से टिकाने की मुद्रा।',
      },
      why: {
        en: 'Provides deep-pressure sensory grounding that calms an overactive nervous system.',
        te: 'అతి చురుకైన నాడీ వ్యవస్థను శాంతపరిచే గాఢ స్థిరత్వ అనుభూతిని అందిస్తుంది.',
        hi: 'अति-सक्रिय तंत्रिका तंत्र को शांत करने वाला गहरा स्थिरता अनुभव प्रदान करता है।',
      },
      how: {
        en: 'Hold calmly for 1–2 minutes.',
        te: '1–2 నిమిషాలు ప్రశాంతంగా ఉండండి.',
        hi: '1–2 मिनट शांत भाव से रुकें।',
      },
      precautions: {
        en: 'Use a pillow under forehead or hips for comfort.',
        te: 'సౌకర్యం కోసం నుదురు లేదా తుంటి కింద దిండు ఉంచండి.',
        hi: 'आराम हेतु माथे या कूल्हों के नीचे तकिया रखें।',
      },
    },
  ],
  step5Relaxation: {
    en: '8–10 minute guided visualization relaxation (imagining floating on a calm cloud or resting in a quiet forest).',
    te: 'ప్రశాంతమైన మేఘంపై తేలుతున్నట్లు లేదా నిశ్శబ్ద అడవిలో విశ్రాంతి తీసుకుంటున్నట్లు ఊహిస్తూ 8–10 నిమిషాల గైడెడ్ రిలాక్సేషన్ సాధన చేయండి.',
    hi: 'शांत बादल पर तैरने या शांत वन में विश्राम की कल्पना करते हुए 8–10 मिनट निर्देशित विश्राम करें।',
  },
  step5LifestyleTips: {
    en: [
      'Reduce refined sugar and artificial food dyes.',
      'Establish calm, predictable daily routines.',
      'Encourage outdoor physical play before quiet study time.',
    ],
    te: [
      'శుద్ధి చేసిన చక్కెర మరియు కృత్రిమ ఆహార రంగులను తగ్గించండి.',
      'ప్రశాంతమైన, క్రమబద్ధమైన రోజువారీ దినచర్యను రూపొందించండి.',
      'చదువు సమయానికి ముందు బహిరంగ శారీరక ఆటలను ప్రోత్సహించండి.',
    ],
    hi: [
      'रिफाइंड चीनी और कृत्रिम खाद्य रंगों का सेवन कम करें।',
      'शांत व नियमित दैनिक दिनचर्या स्थापित करें।',
      'पढ़ाई के शांत समय से पहले बाहर खेलने व शारीरिक गतिविधि को प्रोत्साहित करें।',
    ],
  },
};

// =========================================================================
// COMPLETE 5-STEP CONTENT: TAB 2 — BATCH 1 (FIRST 8 WELLNESS GOALS)
// =========================================================================

const PRANAYAMA_TECHNIQUES_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Pranayama is the conscious regulation of vital life force (Prana) through rhythmic inhalation (Puraka), retention (Kumbhaka), and exhalation (Rechaka). Proper breathwork balances the autonomic nervous system, increases lung vital capacity, and anchors mental focus.',
    te: 'ప్రాణాయామం అనేది లయబద్ధమైన ఉచ్ఛ్వాసం (పూరకం), కుంభకం మరియు నిశ్వాసం (రేచకం) ద్వారా ప్రాణ శక్తిని స్పృహతో నియంత్రించే శాస్త్రం. సరైన శ్వాస సాధన నాడీ వ్యవస్థను సమతుల్యం చేసి, ఊపిరితిత్తుల సామర్థ్యాన్ని పెంచి, ఏకాగ్రతను స్థిరపరుస్తుంది.',
    hi: 'प्राणायाम लयबद्ध अंतःश्वास (पूरक), ठहराव (कुंभक) और उच्छ्वास (रेचक) द्वारा प्राण शक्ति का सचेत नियमन है। सही श्वसन स्वायत्त तंत्रिका तंत्र को संतुलित करता है, फेफड़ों की क्षमता बढ़ाता है और मानसिक एकाग्रता को स्थिर करता है।',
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
        en: 'Slow alternate breathing through left and right nostrils.',
        te: 'ఎడమ మరియు కుడి నాసికా రంధ్రాల ద్వారా నెమ్మదిగా చేసే ప్రత్యామ్నాయ శ్వాస.',
        hi: 'बाईं व दाईं नासिकाओं से बारी-बारी किया जाने वाला धीमा श्वसन।',
      },
      why: {
        en: 'Purifies subtle energy channels (Ida and Pingala) and calms brain activity.',
        te: 'సూక్ష్మ నాడులను (ఇడా, పింగళ) శుద్ధి చేసి మెదడు కార్యకలాపాలను శాంతపరుస్తుంది.',
        hi: 'सूक्ष्म नाड़ियों (इड़ा एवं पिंगला) की शुद्धि कर मस्तिष्क को शांत करता है।',
      },
      how: {
        en: 'Close right nostril with thumb, inhale left (4 counts), close left with ring finger, exhale right (6–8 counts), reverse for 8–10 minutes.',
        te: 'కుడి బొటనవేలుతో కుడి ముక్కు మూసి, ఎడమతో 4 కౌంట్లు శ్వాస తీసుకుని, ఉంగరపు వేలుతో ఎడమ ముక్కు మూసి కుడితో 6–8 కౌంట్లు వదలండి; ఇదే విధంగా 8–10 నిమిషాలు సాధన చేయండి.',
        hi: 'अंगूठे से दाईं नासिका बंद कर बाएँ से 4 गिनती श्वास लें, अनामिका से बाईं बंद कर दाएँ से 6–8 गिनती छोड़ें; इसी क्रम को 8–10 मिनट दोहराएँ।',
      },
      when: {
        en: 'Early morning or evening on an empty stomach.',
        te: 'ఉదయాన్నే లేదా సాయంత్రం ఖాళీ కడుపుతో.',
        hi: 'प्रातःकाल या संध्या को खाली पेट।',
      },
      whoAndPrecautions: {
        en: 'Safe for everyone; omit breath retention (Kumbhaka) if you have high BP or heart conditions.',
        te: 'అందరికీ సురక్షితం; అధిక బీపీ లేదా గుండె సమస్యలు ఉన్నవారు కుంభకాన్ని (శ్వాస ఆపడం) నివారించండి.',
        hi: 'सभी के लिए सुरक्षित; उच्च बीपी अथवा हृदय रोग में श्वास रोकना (कुंभक) न करें।',
      },
    },
    {
      name: {
        en: '2) Kapalbhati (Frontal Brain Cleansing Breath)',
        te: '2) కపాలభాతి (మస్తిష్క శుద్ధి శ్వాస)',
        hi: '2) कपालभाति (मस्तिष्क शुद्धि श्वसन)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Passive inhalation followed by active, rhythmic abdominal exhalations.',
        te: 'సహజ ఉచ్ఛ్వాసం తర్వాత చురుకైన, లయబద్ధమైన ఉదర నిశ్వాసాలు.',
        hi: 'सहज अंतःश्वास के बाद सक्रिय, लयबद्ध उदर उच्छ्वास।',
      },
      why: {
        en: 'Clears nasal passages, energizes the mind, and stimulates abdominal organs.',
        te: 'నాసికా మార్గాలను శుభ్రపరిచి, మనస్సుకు ఉత్సాహాన్నిచ్చి, ఉదర అవయవాలను ఉత్తేజపరుస్తుంది.',
        hi: 'नासिका मार्ग साफ़ कर मन में स्फूर्ति लाता है और उदर अंगों को सक्रिय करता है।',
      },
      how: {
        en: '30–50 gentle strokes per round for 2–3 rounds.',
        te: 'రౌండుకు 30–50 మృదువైన స్ట్రోకులు చొప్పున 2–3 రౌండ్లు.',
        hi: 'प्रति चक्र 30–50 सौम्य आवृत्तियाँ, 2–3 चक्र।',
      },
      when: {
        en: 'Early morning on an empty stomach.',
        te: 'ఉదయాన్నే ఖాళీ కడుపుతో.',
        hi: 'प्रातःकाल खाली पेट।',
      },
      whoAndPrecautions: {
        en: 'Strictly avoid during pregnancy, menstruation, high BP, hernia, or recent abdominal surgery.',
        te: 'గర్భధారణ, నెలసరి, అధిక బీపీ, హెర్నియా లేదా ఇటీవలి పొట్ట శస్త్రచికిత్స ఉన్నవారు ఖచ్చితంగా నివారించండి.',
        hi: 'गर्भावस्था, मासिक धर्म, उच्च बीपी, हर्निया अथवा हाल की उदर शल्यक्रिया में पूर्णतः वर्जित रखें।',
      },
    },
    {
      name: {
        en: '3) Bhramari Pranayama (Humming Bee Breath)',
        te: '3) భ్రామరీ ప్రాణాయామం (తుమ్మెద ఝుంకార శ్వాస)',
        hi: '3) भ्रामरी प्राणायाम (गुंजन श्वसन)',
      },
      diagram: 'bhramari',
      what: {
        en: 'Steady, soothing humming vibration during exhalation.',
        te: 'నిశ్వాస సమయంలో స్థిరమైన, ప్రశాంతమైన హమ్మింగ్ ప్రకంపన.',
        hi: 'उच्छ्वास के दौरान स्थिर एवं शांत गुंजन ध्वनि।',
      },
      why: {
        en: 'Stimulates the vagus nerve and relieves mental restlessness.',
        te: 'వేగస్ నాడిని ఉత్తేజపరిచి మానసిక అస్థిరతను తగ్గిస్తుంది.',
        hi: 'वेगस तंत्रिका को शांत कर मानसिक बेचैनी दूर करता है।',
      },
      how: {
        en: '7–9 rounds with ears lightly closed.',
        te: 'చెవులను తేలికగా మూసి 7–9 రౌండ్లు సాధన చేయండి.',
        hi: 'कान हल्के बंद कर 7–9 चक्र करें।',
      },
      when: {
        en: 'Morning, evening, or before sleep.',
        te: 'ఉదయం, సాయంత్రం లేదా నిద్రకు ముందు.',
        hi: 'प्रातः, संध्या या सोने से पूर्व।',
      },
      whoAndPrecautions: {
        en: 'Avoid pressing hard on ears or closed eyelids.',
        te: 'చెవులు లేదా కనురెప్పలపై గట్టిగా ఒత్తవద్దు.',
        hi: 'कानों या आँखों पर अधिक दबाव न डालें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Chin / Gyan Mudra',
        te: '1) చిన్ / జ్ఞాన ముద్ర',
        hi: '1) चिन / ज्ञान मुद्रा',
      },
      diagram: 'gyan-mudra',
      what: {
        en: 'Index fingertip touches thumb tip lightly while other three fingers stay relaxed and extended.',
        te: 'చూపుడు వేలు కొన బొటనవేలు కొనను మృదువుగా తాకుతూ మిగిలిన మూడు వేళ్లు నిటారుగా విశ్రాంతిగా ఉంటాయి.',
        hi: 'तर्जनी अंगूठे के सिरे को हल्के से छूती है और शेष तीन उँगलियाँ सहज सीधी रहती हैं।',
      },
      why: {
        en: 'Prevents downward energy dissipation and deepens meditative breath awareness.',
        te: 'శక్తి వృథా కాకుండా కాపాడి ధ్యాన శ్వాస అవగాహనను లోతుగా చేస్తుంది.',
        hi: 'ऊर्जा क्षय को रोककर ध्यानात्मक श्वास सजगता को गहरा करती है।',
      },
      how: {
        en: 'Rest palms gently on knees with upright spine.',
        te: 'వెన్నెముక నిటారుగా ఉంచి అరచేతులను మోకాళ్లపై మృదువుగా ఉంచండి.',
        hi: 'सीधी रीढ़ के साथ हथेलियाँ घुटनों पर टिकाएँ।',
      },
      duration: {
        en: 'Throughout pranayama practice (10–20 minutes).',
        te: 'ప్రాణాయామ సాధనంతా (10–20 నిమిషాలు).',
        hi: 'संपूर्ण प्राणायाम अभ्यास के दौरान (10–20 मिनट)।',
      },
      precautions: {
        en: 'Keep fingers and shoulders relaxed.',
        te: 'వేళ్లు మరియు భుజాలను విశ్రాంతిగా ఉంచండి.',
        hi: 'उँगलियाँ व कंधे शिथिल रखें।',
      },
    },
    {
      name: {
        en: '2) Prana Mudra',
        te: '2) ప్రాణ ముద్ర',
        hi: '2) प्राण मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Tips of ring and little fingers touch the thumb tip.',
        te: 'ఉంగరపు మరియు చిటికెన వేళ్ల కొనలు బొటనవేలు కొనను తాకుతాయి.',
        hi: 'अनामिका व कनिष्ठा के सिरे अंगूठे के सिरे को छूते हैं।',
      },
      why: {
        en: 'Awakens dormant pranic vitality and reduces fatigue.',
        te: 'ప్రాణశక్తిని జాగృతం చేసి అలసటను తగ్గిస్తుంది.',
        hi: 'सुप्त प्राण शक्ति जागृत कर थकान कम करती है।',
      },
      how: {
        en: 'Hold gently with both hands seated upright.',
        te: 'నిటారుగా కూర్చుని రెండు చేతులతో మృదువుగా పట్టుకోండి.',
        hi: 'सीधे बैठकर दोनों हाथों से कोमलता से धारण करें।',
      },
      duration: {
        en: '10–15 minutes daily.',
        te: 'రోజుకు 10–15 నిమిషాలు.',
        hi: 'प्रतिदिन 10–15 मिनट।',
      },
      precautions: {
        en: 'Avoid right before sleep if it feels overly stimulating.',
        te: 'అధిక ఉత్తేజంగా అనిపిస్తే నిద్రకు ముందు కాకుండా పగలు చేయండి.',
        hi: 'यदि अधिक ऊर्जावान महसूस हो तो सोने से तुरंत पहले न करें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Sukhasana / Siddhasana (Steady Seated Base)',
        te: '1) సుఖాసనం / సిద్ధాసనం (స్థిర ఆసనం)',
        hi: '1) सुखासन / सिद्धासन (स्थिर बैठक आधार)',
      },
      diagram: 'sukhasana',
      what: {
        en: 'Cross-legged seat with hips elevated on a cushion so knees rest below hip level.',
        te: 'మోకాళ్లు నడుము స్థాయి కంటే కిందకు ఉండేలా దిండుపై నడుము ఉంచి కూర్చునే భంగిమ.',
        hi: 'कुशन पर बैठकर घुटनों को कूल्हों के स्तर से नीचे रखने वाली स्थिर बैठक मुद्रा।',
      },
      why: {
        en: 'Keeps the lumbar and thoracic spine upright for unrestricted diaphragmatic expansion.',
        te: 'ఉదర శ్వాస స్వేచ్ఛగా విస్తరించడానికి వెన్నెముకను నిటారుగా ఉంచుతుంది.',
        hi: 'डायफ्राम के निर्बाध विस्तार हेतु रीढ़ को सीधा एवं सहज रखता है।',
      },
      how: {
        en: 'Sit comfortably for 10–15 minutes.',
        te: '10–15 నిమిషాలు సౌకర్యంగా కూర్చోండి.',
        hi: '10–15 मिनट आराम से बैठें।',
      },
      precautions: {
        en: 'Use a chair if sitting on the floor causes knee or back strain.',
        te: 'నేలపై కూర్చుంటే మోకాళ్లు లేదా వీపు నొప్పిగా ఉంటే కుర్చీ ఉపయోగించండి.',
        hi: 'फ़र्श पर बैठने से घुटनों या कमर में तनाव हो तो कुर्सी का प्रयोग करें।',
      },
    },
    {
      name: {
        en: '2) Bhujangasana (Cobra) & Ustrasana (Gentle Camel Pose)',
        te: '2) భుజంగాసనం & ఉష్ట్రాసనం (సౌమ్య ఒంటె భంగిమ)',
        hi: '2) भुजंगासन एवं उष्ट्रासन (सौम्य उष्ट्र मुद्रा)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Chest-opening backbends practiced prior to pranayama.',
        te: 'ప్రాణాయామానికి ముందు ఛాతీని తెరిచే మృదువైన వెనుకకు వంగే భంగిమలు.',
        hi: 'प्राणायाम से पूर्व छाती खोलने वाले सौम्य बैकबेंड।',
      },
      why: {
        en: 'Stretches intercostal muscles and expands anterior lung capacity.',
        te: 'పక్కటెముకల కండరాలను సాగదీసి ఊపిరితిత్తుల సామర్థ్యాన్ని విస్తరిస్తుంది.',
        hi: 'पसलियों की मांसपेशियों को फैलाकर फेफड़ों की क्षमता बढ़ाता है।',
      },
      how: {
        en: 'Hold 15–20 seconds each, 2–3 rounds.',
        te: 'ప్రతి ఒక్కటి 15–20 సెకన్లు, 2–3 రౌండ్లు.',
        hi: 'प्रत्येक को 15–20 सेकंड, 2–3 चक्र।',
      },
      precautions: {
        en: 'Avoid deep backbends with acute lumbar injury.',
        te: 'తీవ్ర నడుము గాయం ఉంటే లోతైన వెనుకకు వంగే భంగిమలు నివారించండి.',
        hi: 'गंभीर कमर चोट में गहरे बैकबेंड न करें।',
      },
    },
  ],
  step5Relaxation: {
    en: '8–10 minute Shavasana observing natural, effortless breath at the nostrils.',
    te: 'నాసికా రంధ్రాల వద్ద సహజ శ్వాసను గమనిస్తూ 8–10 నిమిషాల శవాసనం సాధన చేయండి.',
    hi: 'नासिका द्वार पर सहज व प्राकृतिक श्वास को देखते हुए 8–10 मिनट शवासन करें।',
  },
  step5LifestyleTips: {
    en: [
      'Practice pranayama on an empty stomach (at least 3 hours after meals).',
      'Choose a clean, quiet, and well-ventilated space.',
      'Build duration gradually and never force or strain the breath.',
    ],
    te: [
      'భోజనానికి కనీసం 3 గంటల తర్వాత ఖాళీ కడుపుతో ప్రాణాయామం సాధన చేయండి.',
      'శుభ్రమైన, నిశ్శబ్దమైన మరియు గాలి బాగా ఆడే ప్రదేశాన్ని ఎంచుకోండి.',
      'సమయాన్ని క్రమంగా పెంచండి మరియు శ్వాసను ఎప్పుడూ బలవంతం చేయవద్దు.',
    ],
    hi: [
      'भोजन के कम से कम 3 घंटे बाद खाली पेट प्राणायाम करें।',
      'स्वच्छ, शांत व हवादार स्थान का चयन करें।',
      'अभ्यास की अवधि धीरे-धीरे बढ़ाएँ और श्वास पर कभी ज़ोर न डालें।',
    ],
  },
};

const POWER_ADVANCED_YOGA_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Power and Vinyasa-based advanced yoga builds muscular endurance, core stability, cardiovascular stamina, and mental grit through dynamic breath-synchronized transitions and challenging balances.',
    te: 'పవర్ మరియు విన్యాస ఆధారిత అడ్వాన్స్‌డ్ యోగ లయబద్ధ శ్వాస కదలికలు మరియు సమతుల్య భంగిమల ద్వారా కండరాల సహనశక్తి, కోర్ స్థిరత్వం, హృదయ సామర్థ్యం మరియు మానసిక దృఢత్వాన్ని నిర్మిస్తుంది.',
    hi: 'पावर और विन्यास आधारित उन्नत योग श्वास-समन्वित गतिशील क्रमों व चुनौतीपूर्ण संतुलन मुद्राओं के माध्यम से मांसपेशियों की सहनशक्ति, कोर स्थिरता और मानसिक दृढ़ता बढ़ाता है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Ujjayi Pranayama (Victorious Ocean Breath)',
        te: '1) ఉజ్జాయీ ప్రాణాయామం (సముద్ర ధ్వని శ్వాస)',
        hi: '1) उज्जायी प्राणायाम (सागर ध्वनि श्वसन)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Rhythmic nasal breathing with a gentle glottal constriction creating a soft ocean sound.',
        te: 'గొంతు వద్ద మృదువైన సంకోచంతో సముద్రపు అల వంటి శబ్దం చేస్తూ లయబద్ధ నాసికా శ్వాస.',
        hi: 'कंठ में हल्के संकुचन के साथ कोमल सागर जैसी ध्वनि उत्पन्न करने वाला लयबद्ध नासिका श्वसन।',
      },
      why: {
        en: 'Generates internal heat (Tapas), regulates pacing during intense flows, and sustains focus.',
        te: 'అంతర్గత వేడిని (తపస్సు) పెంచి, తీవ్రమైన విన్యాసాలలో వేగాన్ని నియంత్రిస్తూ ఏకాగ్రతను నిలుపుతుంది.',
        hi: 'आंतरिक ऊष्मा (तप) बढ़ाता है, तीव्र क्रम में गति नियंत्रित करता है और एकाग्रता बनाए रखता है।',
      },
      how: {
        en: 'Maintain steadily throughout your vinyasa sequence.',
        te: 'మీ విన్యాస క్రమం అంతటా స్థిరంగా కొనసాగించండి.',
        hi: 'अपने संपूर्ण विन्यास क्रम में इसे निरंतर बनाए रखें।',
      },
      when: {
        en: 'Throughout dynamic asana practice.',
        te: 'డైనమిక్ ఆసన సాధన సమయంలో.',
        hi: 'गतिशील योगाभ्यास के दौरान।',
      },
      whoAndPrecautions: {
        en: 'Avoid straining the throat or holding breath during strenuous transitions.',
        te: 'కష్టమైన కదలికల్లో గొంతుపై ఒత్తిడి పెట్టవద్దు మరియు శ్వాసను బంధించవద్దు.',
        hi: 'कठिन संक्रमणों के दौरान गले पर ज़ोर न डालें और श्वास न रोकें।',
      },
    },
    {
      name: {
        en: '2) Bhastrika (Bellows Breath — Pre-Practice Energizer)',
        te: '2) భస్త్రికా ప్రాణాయామం (సాధనకు ముందు శక్తి ప్రేరణ)',
        hi: '2) भस्त्रिका प्राणायाम (अभ्यास-पूर्व ऊर्जा श्वसन)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Equal, forceful inhalations and exhalations.',
        te: 'సమానమైన, శక్తివంతమైన ఉచ్ఛ్వాస నిశ్వాసాలు.',
        hi: 'समान शक्ति के साथ सक्रिय अंतःश्वास एवं उच्छ्वास।',
      },
      why: {
        en: 'Rapidly oxygenates the body and awakens neuromuscular energy.',
        te: 'శరీరానికి వేగంగా ఆక్సిజన్‌ను అందించి నాడీ-కండరాల శక్తిని జాగృతం చేస్తుంది.',
        hi: 'शरीर में तुरंत ऑक्सीजन प्रवाह बढ़ाकर ऊर्जा जागृत करता है।',
      },
      how: {
        en: '15–20 strokes for 2 rounds before practice.',
        te: 'సాధనకు ముందు 15–20 స్ట్రోకుల చొప్పున 2 రౌండ్లు.',
        hi: 'अभ्यास से पूर्व 15–20 आवृत्तियों के 2 चक्र।',
      },
      when: {
        en: 'Pre-practice warm-up on an empty stomach.',
        te: 'ఖాళీ కడుపుతో సాధన ప్రారంభంలో.',
        hi: 'खाली पेट अभ्यास से पहले।',
      },
      whoAndPrecautions: {
        en: 'Avoid with high BP, heart issues, vertigo, or pregnancy.',
        te: 'అధిక బీపీ, గుండె సమస్యలు, తల తిరగడం లేదా గర్భధారణ ఉన్నవారు నివారించండి.',
        hi: 'उच्च बीपी, हृदय रोग, चक्कर अथवा गर्भावस्था में न करें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Rudra Mudra (Solar Plexus Strength Mudra)',
        te: '1) రుద్ర ముద్ర (మణిపూర శక్తి ముద్ర)',
        hi: '1) रुद्र मुद्रा (मणिपुर शक्ति मुद्रा)',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Tips of thumb, index, and ring fingers touch together; middle and little fingers remain extended.',
        te: 'బొటనవేలు, చూపుడు మరియు ఉంగరపు వేళ్ల కొనలు కలుస్తాయి; మధ్య మరియు చిటికెన వేళ్లు నిటారుగా ఉంటాయి.',
        hi: 'अंगूठे, तर्जनी व अनामिका के सिरे मिलते हैं; मध्यमा और कनिष्ठा सीधी रहती हैं।',
      },
      why: {
        en: 'Activates Manipura (core willpower) energy and physical endurance.',
        te: 'మణిపూర శక్తిని (ఇచ్ఛాశక్తి) మరియు శారీరక సహనశక్తిని ఉత్తేజపరుస్తుంది.',
        hi: 'मणिपुर चक्र की इच्छाशक्ति और शारीरिक सहनशक्ति को सक्रिय करती है।',
      },
      how: {
        en: 'Hold steadily seated before warm-up.',
        te: 'వార్మ్-అప్ ముందు స్థిరంగా కూర్చుని పట్టుకోండి.',
        hi: 'वार्म-अप से पूर्व स्थिर बैठकर धारण करें।',
      },
      duration: {
        en: '10 minutes before practice.',
        te: 'సాధనకు ముందు 10 నిమిషాలు.',
        hi: 'अभ्यास से पूर्व 10 मिनट।',
      },
      precautions: {
        en: 'Keep touch gentle; avoid if feeling lightheaded.',
        te: 'తాకిడి మృదువుగా ఉంచండి; తల తిరిగితే విశ్రాంతి తీసుకోండి.',
        hi: 'हल्का स्पर्श रखें; चक्कर आने पर विश्राम लें।',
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
        en: 'Interlocking all fingers with the left thumb pointing straight upward.',
        te: 'అన్ని వేళ్లను పెనవేసి ఎడమ బొటనవేలును నిటారుగా పైకి ఉంచడం.',
        hi: 'सभी उँगलियों को आपस में फँसाकर बाएँ अंगूठे को सीधा ऊपर रखना।',
      },
      why: {
        en: 'Boosts metabolic stamina and resilience.',
        te: 'జీవక్రియ సామర్థ్యం మరియు శారీరక దృఢత్వాన్ని పెంచుతుంది.',
        hi: 'चयापचय सहनशक्ति और ऊर्जा को बढ़ाती है।',
      },
      how: {
        en: 'Hold softly at chest level before flow.',
        te: 'ఫ్లో ముందు ఛాతీ స్థాయిలో మృదువుగా పట్టుకోండి.',
        hi: 'अभ्यास से पहले छाती के स्तर पर धारण करें।',
      },
      duration: {
        en: '5–10 minutes.',
        te: '5–10 నిమిషాలు.',
        hi: '5–10 मिनट।',
      },
      precautions: {
        en: 'Drink plenty of water; avoid if prone to overheating or high BP.',
        te: 'తగినంత నీరు త్రాగండి; అధిక వేడి లేదా అధిక బీపీ ఉన్నవారు నివారించండి.',
        hi: 'पर्याप्त जल पिएँ; अत्यधिक गर्मी या उच्च बीपी में न करें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Chaturanga Dandasana (Four-Limbed Staff Pose)',
        te: '1) చతురంగ దండాసనం',
        hi: '1) चतुरंग दंडासन',
      },
      diagram: 'default-asana',
      what: {
        en: 'Low plank hover with elbows hugging the ribs at 90 degrees.',
        te: 'మోచేతులను పక్కటెముకలకు దగ్గరగా 90 డిగ్రీల్లో ఉంచి చేసే లో-ప్లాంక్ భంగిమ.',
        hi: 'कोहनियों को पसलियों के पास 90 डिग्री में रखकर लो-प्लैंक में रुकना।',
      },
      why: {
        en: 'Builds triceps, shoulder girdle, and deep core strength.',
        te: 'చేతులు, భుజాలు మరియు లోతైన కోర్ బలాన్ని పెంచుతుంది.',
        hi: 'भुजाओं, कंधों एवं गहरी कोर शक्ति का निर्माण करता है।',
      },
      how: {
        en: 'Hold 3–5 breaths or transition smoothly into Urdhva Mukha Svanasana.',
        te: '3–5 శ్వాసలు ఉండండి లేదా మృదువుగా ఊర్ధ్వ ముఖ శ్వానాసనంలోకి మారండి.',
        hi: '3–5 श्वास रुकें अथवा सहजता से ऊर्ध्व मुख श्वानासन में जाएँ।',
      },
      precautions: {
        en: 'Avoid with wrist carpal tunnel or rotator cuff injuries.',
        te: 'మణికట్టు లేదా భుజం గాయాలు ఉంటే నివారించండి.',
        hi: 'कलाई या कंधे की चोट होने पर न करें।',
      },
    },
    {
      name: {
        en: '2) Bakasana (Crow / Crane Arm Balance)',
        te: '2) బకాసనం (క్రేన్ ఆర్మ్ బ్యాలెన్స్)',
        hi: '2) बकासन (आर्म बैलेंस मुद्रा)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Balancing knees onto the backs of upper arms while lifting feet off the floor.',
        te: 'మోకాళ్లను పై చేతుల వెనుక భాగంపై ఆనించి పాదాలను నేల నుండి పైకి ఎత్తుతూ సమతుల్యం చేయడం.',
        hi: 'घुटनों को ऊपरी बाहों पर टिकाकर पैरों को भूमि से ऊपर उठाते हुए संतुलन बनाना।',
      },
      why: {
        en: 'Develops core compression, wrist strength, and fearless concentration.',
        te: 'కోర్ బలం, మణికట్టు దృఢత్వం మరియు నిర్భయ ఏకాగ్రతను పెంచుతుంది.',
        hi: 'कोर शक्ति, कलाई की मजबूती और अडिग एकाग्रता विकसित करता है।',
      },
      how: {
        en: 'Hold steadily for 3–5 breaths.',
        te: '3–5 శ్వాసల పాటు స్థిరంగా ఉండండి.',
        hi: '3–5 श्वास स्थिर रहें।',
      },
      precautions: {
        en: 'Place a folded cushion in front of your face while learning.',
        te: 'నేర్చుకునే సమయంలో ముందు భాగంలో మడిచిన దిండును భద్రతగా ఉంచండి.',
        hi: 'सीखते समय सुरक्षा के लिए सामने मुड़ा कुशन रखें।',
      },
    },
    {
      name: {
        en: '3) Virabhadrasana III (Warrior III) & Natarajasana (Dancer Pose)',
        te: '3) వీరభద్రాసనం III & నటరాజాసనం',
        hi: '3) वीरभद्रासन III एवं नटराजासन',
      },
      diagram: 'default-asana',
      what: {
        en: 'Dynamic single-leg balance postures.',
        te: 'ఒక కాలిపై నిలబడి చేసే డైనమిక్ సమతుల్య భంగిమలు.',
        hi: 'एक पैर पर संतुलन वाली गतिशील मुद्राएँ।',
      },
      why: {
        en: 'Strengthens stabilizer muscles and proprioception.',
        te: 'సహాయక కండరాలను మరియు శరీర సమతుల్య గ్రహణశక్తిని బలోపేతం చేస్తుంది.',
        hi: 'संतुलन मांसपेशियों और शारीरिक समन्वय को मजबूत करता है।',
      },
      how: {
        en: 'Hold 20–30 seconds per side.',
        te: 'ప్రతి వైపు 20–30 సెకన్లు ఉండండి.',
        hi: 'प्रत्येक ओर 20–30 सेकंड रुकें।',
      },
      precautions: {
        en: 'Use a wall or blocks lightly for balance while building stability.',
        te: 'స్థిరత్వం పెరిగే వరకు గోడ లేదా బ్లాక్స్ సహాయం తీసుకోండి.',
        hi: 'स्थिरता विकसित होने तक दीवार या ब्लॉक का हल्का सहारा लें।',
      },
    },
  ],
  step5Relaxation: {
    en: '10–12 minute deep Shavasana to cool down heart rate and allow muscles to recover.',
    te: 'హృదయ వేగం సాధారణ స్థితికి రావడానికి మరియు కండరాలు పునరుద్ధరించబడటానికి 10–12 నిమిషాల గాఢ శవాసనం సాధన చేయండి.',
    hi: 'हृदय गति शांत करने व मांसपेशियों की रिकवरी हेतु 10–12 मिनट गहरा शवासन करें।',
  },
  step5LifestyleTips: {
    en: [
      'Prioritize adequate hydration and natural electrolytes.',
      'Fuel recovery with protein-rich whole foods.',
      'Include at least 1 rest or restorative yoga day per week to prevent overtraining.',
    ],
    te: [
      'తగినంత నీరు మరియు సహజ ఎలక్ట్రోలైట్లకు ప్రాధాన్యత ఇవ్వండి.',
      'ప్రోటీన్ సమృద్ధిగా ఉండే సంపూర్ణ ఆహారంతో శరీర పునరుద్ధరణకు తోడ్పడండి.',
      'అధిక అలసట నివారించడానికి వారానికి కనీసం 1 రోజు విశ్రాంతి లేదా రిస్టోరేటివ్ యోగ తీసుకోండి.',
    ],
    hi: [
      'पर्याप्त जल एवं प्राकृतिक इलेक्ट्रोलाइट्स को प्राथमिकता दें।',
      'रिकवरी के लिए प्रोटीन युक्त साबुत आहार लें।',
      'ओवरट्रेनिंग से बचने हेतु सप्ताह में कम से कम 1 दिन विश्राम या सौम्य योग रखें।',
    ],
  },
};

const CHAIR_YOGA_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Chair Yoga adapts classical yoga postures using a sturdy armless chair for support, making yoga accessible, safe, and effective for seniors, desk workers, pregnant women, and individuals recovering from injuries or limited mobility.',
    te: 'చైర్ యోగ స్థిరమైన చేతులు లేని కుర్చీ సహాయంతో శాస్త్రీయ యోగాసనాలను సులభతరం చేస్తుంది. వయోవృద్ధులు, ఆఫీస్ ఉద్యోగులు, గర్భిణులు మరియు కదలిక పరిమితులు ఉన్నవారికి ఇది సురక్షితమైన, ప్రభావవంతమైన సాధన.',
    hi: 'चेयर योग मज़बूत बिना हत्थे वाली कुर्सी के सहारे शास्त्रीय आसनों को सरल बनाता है। यह वरिष्ठ नागरिकों, कार्यालय कर्मियों, गर्भवती महिलाओं व सीमित गतिशीलता वाले लोगों के लिए सुरक्षित एवं प्रभावी है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Dirga Pranayama (Three-Part Seated Breath)',
        te: '1) దీర్ఘ ప్రాణాయామం (కూర్చుని చేసే మూడు భాగాల శ్వాస)',
        hi: '1) दीर्घ प्राणायाम (कुर्सी पर त्रि-स्तरीय श्वसन)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Expanding abdomen, ribs, and chest while seated tall with feet flat on the floor.',
        te: 'పాదాలు నేలపై సమంగా ఉంచి నిటారుగా కూర్చుని పొట్ట, పక్కటెముకలు మరియు ఛాతీని విస్తరిస్తూ శ్వాసించడం.',
        hi: 'पैर फ़र्श पर टिकाकर सीधे बैठते हुए पेट, पसलियों और छाती को क्रम से फैलाना।',
      },
      why: {
        en: 'Improves lung capacity without balance fatigue.',
        te: 'సమతుల్యత అలసట లేకుండా ఊపిరితిత్తుల సామర్థ్యాన్ని పెంచుతుంది.',
        hi: 'संतुलन की थकान के बिना फेफड़ों की क्षमता बढ़ाता है।',
      },
      how: {
        en: '6–8 minutes daily.',
        te: 'ప్రతిరోజూ 6–8 నిమిషాలు.',
        hi: 'प्रतिदिन 6–8 मिनट।',
      },
      when: {
        en: 'Morning, evening, or during work breaks.',
        te: 'ఉదయం, సాయంత్రం లేదా ఆఫీస్ విరామ సమయంలో.',
        hi: 'प्रातः, संध्या या कार्य अवकाश में।',
      },
      whoAndPrecautions: {
        en: 'Safe for all ages and mobility levels.',
        te: 'అన్ని వయసుల వారికి మరియు అందరికీ సురక్షితం.',
        hi: 'सभी आयु वर्गों के लिए सुरक्षित।',
      },
    },
    {
      name: {
        en: '2) Anulom Vilom (Alternate Nostril Breathing)',
        te: '2) అనులోమ విలోమ ప్రాణాయామం',
        hi: '2) अनुलोम विलोम प्राणायाम',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Gentle alternate nostril breathing without retention.',
        te: 'కుంభకం లేకుండా మృదువైన ప్రత్యామ్నాయ నాసికా శ్వాస.',
        hi: 'बिना श्वास रोके सौम्य वैकल्पिक नासिका श्वसन।',
      },
      why: {
        en: 'Enhances circulation and mental clarity.',
        te: 'రక్త ప్రసరణను మరియు మానసిక స్పష్టతను పెంచుతుంది.',
        hi: 'रक्तसंचार व मानसिक स्पष्टता बढ़ाता है।',
      },
      how: {
        en: '8 minutes daily.',
        te: 'ప్రతిరోజూ 8 నిమిషాలు.',
        hi: 'प्रतिदिन 8 मिनट।',
      },
      when: {
        en: 'Anytime on a light stomach.',
        te: 'తేలికపాటి కడుపుతో ఎప్పుడైనా.',
        hi: 'हल्के पेट किसी भी समय।',
      },
      whoAndPrecautions: {
        en: 'Rest elbow lightly against torso if shoulder tires.',
        te: 'భుజం అలసిపోతే మోచేతిని శరీరానికి దగ్గరగా ఉంచండి.',
        hi: 'कंधा थकने पर कोहनी को शरीर के पास टिकाएँ।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Gyan Mudra',
        te: '1) జ్ఞాన ముద్ర',
        hi: '1) ज्ञान मुद्रा',
      },
      diagram: 'gyan-mudra',
      what: {
        en: 'Index fingertip touches thumb tip while palms rest comfortably on thighs.',
        te: 'అరచేతులను తొడలపై సౌకర్యంగా ఉంచి చూపుడు వేలు కొనను బొటనవేలు కొనకు తాకించడం.',
        hi: 'हथेलियाँ जांघों पर टिकाकर तर्जनी व अंगूठे के सिरों को मिलाना।',
      },
      why: {
        en: 'Grounds posture and calms the mind.',
        te: 'భంగిమకు స్థిరత్వాన్ని ఇచ్చి మనస్సును శాంతపరుస్తుంది.',
        hi: 'मुद्रा को स्थिर रखकर मन को शांत करती है।',
      },
      how: {
        en: 'Hold calmly during seated breathing.',
        te: 'కూర్చున్న శ్వాస సాధనలో ప్రశాంతంగా పట్టుకోండి.',
        hi: 'बैठकर श्वसन के दौरान कोमलता से धारण करें।',
      },
      duration: {
        en: '10–15 minutes.',
        te: '10–15 నిమిషాలు.',
        hi: '10–15 मिनट।',
      },
      precautions: {
        en: 'Relax fingers and shoulders.',
        te: 'వేళ్లు మరియు భుజాలను విశ్రాంతిగా ఉంచండి.',
        hi: 'उँगलियाँ व कंधे शिथिल रखें।',
      },
    },
    {
      name: {
        en: '2) Vayu Mudra',
        te: '2) వాయు ముద్ర',
        hi: '2) वायु मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Index finger folded gently under the thumb.',
        te: 'చూపుడు వేలును బొటనవేలు కింద మృదువుగా మడిచి ఉంచడం.',
        hi: 'तर्जनी को अंगूठे के नीचे हल्के से मोड़ना।',
      },
      why: {
        en: 'Relieves joint stiffness from prolonged sitting.',
        te: 'ఎక్కువసేపు కూర్చోవడం వల్ల కలిగే కీళ్ల బిగుతును తగ్గిస్తుంది.',
        hi: 'देर तक बैठने से हुई जोड़ों की जकड़न कम करती है।',
      },
      how: {
        en: 'Hold gently on thighs during breaks.',
        te: 'విరామ సమయాల్లో తొడలపై మృదువుగా పట్టుకోండి.',
        hi: 'विराम में जांघों पर टिकाकर धारण करें।',
      },
      duration: {
        en: '10 minutes.',
        te: '10 నిమిషాలు.',
        hi: '10 मिनट।',
      },
      precautions: {
        en: 'Hold softly without finger strain.',
        te: 'వేళ్లపై ఒత్తిడి లేకుండా పట్టుకోండి.',
        hi: 'उँगलियों पर तनाव न रखें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Seated Cat–Cow (Chair Marjaryasana–Bitilasana)',
        te: '1) చైర్ క్యాట్–కౌ (కూర్చున్న మార్జారీ–బితిలాసనం)',
        hi: '1) चेयर कैट–काऊ (कुर्सी पर मार्जारी–बितिलासन)',
      },
      diagram: 'cat-cow',
      what: {
        en: 'Hands on knees, inhaling to arch chest forward, exhaling to round upper back.',
        te: 'చేతులను మోకాళ్లపై ఉంచి, శ్వాస తీసుకుంటూ ఛాతీని ముందుకు విస్తరించి, వదులుతూ పై వీపును గుండ్రంగా వంచడం.',
        hi: 'घुटनों पर हाथ रखकर श्वास में छाती आगे खोलना व उच्छ्वास में ऊपरी पीठ गोल करना।',
      },
      why: {
        en: 'Relieves desk-related spinal stiffness safely.',
        te: 'డెస్క్ పని వల్ల కలిగే వెన్నెముక బిగుతును సురక్షితంగా తగ్గిస్తుంది.',
        hi: 'डेस्क कार्य से हुई रीढ़ की जकड़न सुरक्षित रूप से दूर करता है।',
      },
      how: {
        en: '8–10 slow rounds.',
        te: '8–10 నెమ్మదైన రౌండ్లు.',
        hi: '8–10 धीमे चक्र।',
      },
      precautions: {
        en: 'Move within comfortable spinal range.',
        te: 'సౌకర్యవంతమైన పరిధిలోనే నెమ్మదిగా కదలండి.',
        hi: 'सहज सीमा में ही गति करें।',
      },
    },
    {
      name: {
        en: '2) Seated Spinal Twist (Chair Bharadvajasana)',
        te: '2) చైర్ భరద్వాజాసనం (కూర్చున్న వెన్నెముక మెలిక)',
        hi: '2) चेयर भारद्वाजासन (कुर्सी पर मेरुदंड मोड़)',
      },
      diagram: 'sukhasana',
      what: {
        en: 'Sitting sideways or front-facing, holding the chair backrest to gently rotate the torso.',
        te: 'కుర్చీ వెనుక భాగాన్ని పట్టుకుని నడుమును మృదువుగా ఒక వైపుకు తిప్పడం.',
        hi: 'कुर्सी की पीठ पकड़कर धड़ को कोमलता से घुमाना।',
      },
      why: {
        en: 'Improves spinal mobility and digestion.',
        te: 'వెన్నెముక చలనాన్ని మరియు జీర్ణక్రియను మెరుగుపరుస్తుంది.',
        hi: 'रीढ़ की गतिशीलता और पाचन सुधारता है।',
      },
      how: {
        en: 'Hold 20 seconds each side.',
        te: 'ప్రతి వైపు 20 సెకన్లు ఉండండి.',
        hi: 'प्रत्येक ओर 20 सेकंड रुकें।',
      },
      precautions: {
        en: 'Keep both sitting bones grounded; twist from the mid-back without jerking the neck.',
        te: 'రెండు తుంటి ఎముకలు కుర్చీపైనే ఉంచి, మెడను కదల్చకుండా మధ్య వీపు నుండి తిరగండి.',
        hi: 'दोनों कूल्हे स्थिर रखकर गर्दन को झटका दिए बिना मध्य पीठ से मुड़ें।',
      },
    },
    {
      name: {
        en: '3) Seated Eagle Arms & Ankle/Knee Extensions',
        te: '3) గరుడాసన హస్తాలు & చీలమండ/మోకాలి విస్తరణలు',
        hi: '3) गरुड़ासन भुजाएँ एवं टखना/घुटना विस्तार',
      },
      diagram: 'default-asana',
      what: {
        en: 'Wrapping arms in Garudasana and extending one leg straight forward with flexed foot.',
        te: 'చేతులను గరుడాసనంలో మడిచి, ఒక కాలిని పాదం వంచి ముందుకు నిటారుగా చాచడం.',
        hi: 'भुजाओं को गरुड़ासन में मोड़कर एक पैर को आगे सीधा फैलाना।',
      },
      why: {
        en: 'Releases shoulder tension and strengthens quadriceps.',
        te: 'భుజాల ఒత్తిడిని తగ్గించి తొడ కండరాలను బలోపేతం చేస్తుంది.',
        hi: 'कंधों का तनाव मुक्त कर जांघ की मांसपेशियाँ मजबूत करता है।',
      },
      how: {
        en: 'Hold 5 slow breaths per side.',
        te: 'ప్రతి వైపు 5 నెమ్మదైన శ్వాసలు ఉండండి.',
        hi: 'प्रत्येक ओर 5 धीमी श्वास रुकें।',
      },
      precautions: {
        en: 'Avoid locking knees rigidly.',
        te: 'మోకాళ్లను మరీ గట్టిగా లాక్ చేయవద్దు.',
        hi: 'घुटनों को कठोरता से लॉक न करें।',
      },
    },
  ],
  step5Relaxation: {
    en: '5–8 minute Seated Shavasana resting back comfortably against the chair with eyes closed and hands relaxed in the lap.',
    te: 'కళ్లు మూసుకుని చేతులను ఒడిలో విశ్రాంతిగా ఉంచి కుర్చీకి ఆనుకుని 5–8 నిమిషాల సీటెడ్ శవాసనం సాధన చేయండి.',
    hi: 'आँखें बंद कर व हाथ गोद में शिथिल रखकर कुर्सी के सहारे 5–8 मिनट सीटेड शवासन करें।',
  },
  step5LifestyleTips: {
    en: [
      'Always use a sturdy, non-slip chair without wheels.',
      'Take a 3-minute chair stretch every hour during desk work.',
      'Keep feet planted firmly on the floor or a footrest.',
    ],
    te: [
      'ఎల్లప్పుడూ చక్రాలు లేని, జారని స్థిరమైన కుర్చీని మాత్రమే ఉపయోగించండి.',
      'డెస్క్ పనిలో ప్రతి గంటకు 3 నిమిషాల చైర్ స్ట్రెచ్ చేయండి.',
      'పాదాలు నేలపై లేదా ఫుట్‌రెస్ట్‌పై స్థిరంగా ఉండేలా కూర్చోండి.',
    ],
    hi: [
      'सदैव बिना पहियों वाली मज़बूत व न फिसलने वाली कुर्सी उपयोग करें।',
      'डेस्क कार्य के दौरान हर घंटे 3 मिनट का कुर्सी स्ट्रेच करें।',
      'पैरों को फ़र्श या फ़ुटरेस्ट पर स्थिर टिकाकर बैठें।',
    ],
  },
};

const MEDITATION_YOGA_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Meditation Yoga integrates gentle preparatory postures (Asana) and breath regulation (Pranayama) to settle physical restlessness so the practitioner can transition effortlessly into Pratyahara (sense withdrawal) and Dhyana (effortless meditation).',
    te: 'ధ్యాన యోగ శారీరక చంచలత్వాన్ని శాంతపరచడానికి మృదువైన ఆసనాలు మరియు ప్రాణాయామాన్ని సమన్వయం చేస్తుంది; దీనివల్ల సాధకుడు సహజంగా ప్రత్యాహారం (ఇంద్రియ నిగ్రహం) మరియు ధ్యానంలోకి ప్రవేశించగలుగుతాడు.',
    hi: 'ध्यान योग शारीरिक चंचलता शांत करने हेतु सौम्य आसन और प्राणायाम को जोड़ता है, जिससे साधक सहजता से प्रत्याहार एवं ध्यान की अवस्था में प्रवेश कर सकता है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Nadi Shodhana (Alternate Nostril Breathing)',
        te: '1) నాడీ శోధన ప్రాణాయామం',
        hi: '1) नाड़ी शोधन प्राणायाम',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Smooth, silent alternate nostril breathing without retention.',
        te: 'కుంభకం లేని మృదువైన, నిశ్శబ్ద ప్రత్యామ్నాయ నాసికా శ్వాస.',
        hi: 'बिना श्वास रोके सहज व मौन वैकल्पिक नासिका श्वसन।',
      },
      why: {
        en: 'Quietens fluctuating thoughts (Chitta Vritti) and prepares the brain for stillness.',
        te: 'మనస్సులోని ఆలోచనల అలలను (చిత్త వృత్తులు) శాంతపరిచి ధ్యాన స్థిరత్వానికి సిద్ధం చేస్తుంది.',
        hi: 'चंचल विचारों (चित्त वृत्तियों) को शांत कर मस्तिष्क को स्थिरता के लिए तैयार करता है।',
      },
      how: {
        en: '8–10 minutes right before meditation.',
        te: 'ధ్యానానికి సరిగ్గా ముందు 8–10 నిమిషాలు.',
        hi: 'ध्यान से ठीक पहले 8–10 मिनट।',
      },
      when: {
        en: 'Brahma Muhurta (early morning) or dusk.',
        te: 'బ్రహ్మ ముహూర్తంలో (ఉదయాన్నే) లేదా సాయంసంధ్యలో.',
        hi: 'ब्रह्म मुहूर्त (प्रातः) या संध्या काल में।',
      },
      whoAndPrecautions: {
        en: 'Safe for everyone; keep breathing silent and unforced.',
        te: 'అందరికీ సురక్షితం; శ్వాసను నిశ్శబ్దంగా మరియు సహజంగా ఉంచండి.',
        hi: 'सभी के लिए सुरक्षित; श्वसन को मौन एवं सहज रखें।',
      },
    },
    {
      name: {
        en: '2) Bhramari Pranayama (Humming Bee Breath)',
        te: '2) భ్రామరీ ప్రాణాయామం',
        hi: '2) भ्रामरी प्राणायाम',
      },
      diagram: 'bhramari',
      what: {
        en: 'Soft humming exhalation drawing the senses inward.',
        te: 'ఇంద్రియాలను అంతర్ముఖం చేసే మృదువైన హమ్మింగ్ నిశ్వాసం.',
        hi: 'इंद्रियों को अंतर्मुखी करने वाला कोमल गुंजन उच्छ्वास।',
      },
      why: {
        en: 'Draws awareness inward away from external sounds.',
        te: 'బయటి శబ్దాల నుండి అవగాహనను లోపలికి మళ్లిస్తుంది.',
        hi: 'बाहरी ध्वनियों से ध्यान हटाकर भीतर स्थिर करता है।',
      },
      how: {
        en: '5–7 calm rounds.',
        te: '5–7 ప్రశాంతమైన రౌండ్లు.',
        hi: '5–7 शांत चक्र।',
      },
      when: {
        en: 'Just before silent sitting.',
        te: 'మౌన ధ్యానానికి ముందు.',
        hi: 'मौन ध्यान से पूर्व।',
      },
      whoAndPrecautions: {
        en: 'Keep hands light and jaw relaxed.',
        te: 'చేతులను తేలికగా మరియు దవడను విశ్రాంతిగా ఉంచండి.',
        hi: 'हाथ हल्के व जबड़ा शिथिल रखें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Dhyana Mudra (Meditation Gesture)',
        te: '1) ధ్యాన ముద్ర',
        hi: '1) ध्यान मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Right hand resting palm-up inside the left palm, with tips of both thumbs touching lightly to form a subtle triangle.',
        te: 'ఎడమ అరచేతిలో కుడి చేతిని పైకి చూసేలా ఉంచి, రెండు బొటనవేళ్ల కొనలను మృదువుగా కలిపి చిన్న త్రిభుజం ఏర్పరచడం.',
        hi: 'बाएँ हाथ की हथेली में दाएँ हाथ को ऊपर की ओर रखकर दोनों अंगूठों के सिरों को हल्के से मिलाना।',
      },
      why: {
        en: 'Creates a closed circuit of stillness and deep inner absorption.',
        te: 'నిశ్చలత్వం మరియు లోతైన అంతర్గత లీనతకు సహజ శక్తి వలయాన్ని ఏర్పరుస్తుంది.',
        hi: 'स्थिरता और गहन आंतरिक लीनता का शांत ऊर्जा चक्र बनाती है।',
      },
      how: {
        en: 'Rest hands calmly in the lap below the navel.',
        te: 'చేతులను నాభి క్రింద ఒడిలో ప్రశాంతంగా ఉంచండి.',
        hi: 'हाथों को नाभि के नीचे गोद में शांत रखें।',
      },
      duration: {
        en: '15–30 minutes during seated meditation.',
        te: 'కూర్చున్న ధ్యాన సమయంలో 15–30 నిమిషాలు.',
        hi: 'ध्यान में बैठकर 15–30 मिनट।',
      },
      precautions: {
        en: 'Keep shoulders dropped away from ears.',
        te: 'భుజాలను చెవుల నుండి కిందకు విశ్రాంతిగా ఉంచండి.',
        hi: 'कंधों को शिथिल व नीचे रखें।',
      },
    },
    {
      name: {
        en: '2) Chin Mudra',
        te: '2) చిన్ ముద్ర',
        hi: '2) चिन मुद्रा',
      },
      diagram: 'gyan-mudra',
      what: {
        en: 'Index fingertip touches thumb tip, palms facing upward on knees.',
        te: 'అరచేతులు పైకి చూసేలా మోకాళ్లపై ఉంచి చూపుడు వేలు కొనను బొటనవేలు కొనకు తాకించడం.',
        hi: 'हथेलियाँ ऊपर रखकर घुटनों पर टिकाएँ व तर्जनी को अंगूठे के सिरे से मिलाएँ।',
      },
      why: {
        en: 'Cultivates receptivity and alertness without drowsiness.',
        te: 'నిద్రలేకుండా స్పష్టమైన జాగృతి మరియు స్వీకరణ భావాన్ని పెంచుతుంది.',
        hi: 'उनींदेपन के बिना सजगता एवं ग्रहणशीलता बढ़ाती है।',
      },
      how: {
        en: 'Hold gently during pranayama or silent meditation.',
        te: 'ప్రాణాయామం లేదా మౌన ధ్యాన సమయంలో మృదువుగా పట్టుకోండి.',
        hi: 'प्राणायाम या मौन ध्यान में सहजता से धारण करें।',
      },
      duration: {
        en: '15–20 minutes.',
        te: '15–20 నిమిషాలు.',
        hi: '15–20 मिनट।',
      },
      precautions: {
        en: 'Maintain gentle fingertip contact only.',
        te: 'వేళ్ల కొనల తాకిడి మృదువుగా ఉంచండి.',
        hi: 'उँगलियों का स्पर्श कोमल रखें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Sukhasana / Ardha Padmasana (Comfortable Meditative Seat)',
        te: '1) సుఖాసనం / అర్ధ పద్మాసనం (సౌకర్యవంతమైన ధ్యాన ఆసనం)',
        hi: '1) सुखासन / अर्ध पद्मासन (सुखद ध्यान आसन)',
      },
      diagram: 'sukhasana',
      what: {
        en: 'Cross-legged posture with pelvis slightly elevated on a meditation cushion (Zafu).',
        te: 'ధ్యాన దిండుపై నడుము కొద్దిగా ఎత్తుగా ఉంచి కాళ్లు మడిచి కూర్చునే భంగిమ.',
        hi: 'ध्यान कुशन (ज़ाफ़ू) पर कूल्हों को हल्का ऊँचा रखकर पालथी मारकर बैठना।',
      },
      why: {
        en: 'Allows the spine to stack naturally without muscular strain.',
        te: 'కండరాల ఒత్తిడి లేకుండా వెన్నెముక సహజంగా నిటారుగా ఉండేలా చేస్తుంది.',
        hi: 'मांसपेशियों के तनाव बिना रीढ़ को सहज सीध में रखता है।',
      },
      how: {
        en: 'Hold calmly for 15–30 minutes.',
        te: '15–30 నిమిషాలు ప్రశాంతంగా కూర్చోండి.',
        hi: '15–30 मिनट शांत बैठें।',
      },
      precautions: {
        en: 'Never force knees into Lotus (Padmasana) if hips or ankles hurt.',
        te: 'తుంటి లేదా చీలమండలు నొప్పిగా ఉంటే పద్మాసనం కోసం మోకాళ్లను బలవంతం చేయవద్దు.',
        hi: 'कूल्हों या टखनों में दर्द हो तो पद्मासन के लिए घुटनों पर ज़ोर न डालें।',
      },
    },
    {
      name: {
        en: '2) Marjaryasana–Bitilasana & Gentle Seated Side Bends',
        te: '2) మార్జారీ–బితిలాసనం & సౌమ్య పక్కకు వంగే కదలికలు',
        hi: '2) मार्जारी–बितिलासन एवं सौम्य पार्श्व झुकाव',
      },
      diagram: 'cat-cow',
      what: {
        en: '3–5 minutes of slow spinal loosening before sitting still.',
        te: 'నిశ్చలంగా కూర్చునే ముందు 3–5 నిమిషాల నెమ్మదైన వెన్నెముక సడలింపు.',
        hi: 'स्थिर बैठने से पूर्व 3–5 मिनट धीमी रीढ़ ढीली करने वाली गतियाँ।',
      },
      why: {
        en: 'Releases physical tension so the body remains motionless during meditation.',
        te: 'ధ్యాన సమయంలో శరీరం నిశ్చలంగా ఉండేందుకు శారీరక ఒత్తిడిని తగ్గిస్తుంది.',
        hi: 'शारीरिक तनाव हटाकर ध्यान में स्थिर बैठने में सहायता करता है।',
      },
      how: {
        en: 'Move smoothly with slow inhalations and exhalations.',
        te: 'నెమ్మదైన శ్వాసతో మృదువుగా కదలండి.',
        hi: 'धीमे श्वसन के साथ कोमलता से अभ्यास करें।',
      },
      precautions: {
        en: 'Keep movements gentle and unhurried.',
        te: 'కదలికలను సౌమ్యంగా మరియు నెమ్మదిగా ఉంచండి.',
        hi: 'गति सौम्य एवं शांत रखें।',
      },
    },
  ],
  step5Relaxation: {
    en: 'Transition from seated meditation into 5 minutes of quiet gratitude or Shavasana.',
    te: 'కూర్చున్న ధ్యానం తర్వాత 5 నిమిషాల మౌన కృతజ్ఞత లేదా శవాసనంలోకి మృదువుగా మారండి.',
    hi: 'ध्यान से 5 मिनट की मौन कृतज्ञता या शवासन में सहज रूप से विश्राम करें।',
  },
  step5LifestyleTips: {
    en: [
      'Meditate at the same time every day (Brahma Muhurta or dusk works best).',
      'Dedicate a clean, quiet corner solely for your daily practice.',
      'Build consistency steadily—even 10 calm minutes daily transforms focus.',
    ],
    te: [
      'ప్రతిరోజూ ఒకే సమయానికి (బ్రహ్మ ముహూర్తం లేదా సాయంసంధ్య ఉత్తమం) ధ్యానం చేయండి.',
      'మీ సాధన కోసం శుభ్రమైన, నిశ్శబ్దమైన ఒక చిన్న స్థలాన్ని కేటాయించండి.',
      'నిరంతరతను పాటించండి—రోజుకు 10 నిమిషాల ప్రశాంత ధ్యానం గొప్ప మార్పు తెస్తుంది.',
    ],
    hi: [
      'प्रतिदिन एक ही समय (ब्रह्म मुहूर्त या संध्या सर्वोत्तम) पर ध्यान करें।',
      'अपने दैनिक अभ्यास हेतु एक स्वच्छ व शांत कोना निर्धारित रखें।',
      'नियमितता बनाए रखें—प्रतिदिन 10 मिनट का शांत ध्यान भी मन को स्थिर बनाता है।',
    ],
  },
};

const BEGINNERS_YOGA_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Designed for complete newcomers, Beginner Yoga introduces foundational alignment, breath–body coordination, and joint mobility at an unhurried pace—building flexibility, strength, and confidence without intimidation.',
    te: 'కొత్తగా యోగ ప్రారంభించేవారి కోసం రూపొందించిన ఈ మార్గదర్శి ప్రాథమిక భంగిమలు, శ్వాస–శరీర సమన్వయం మరియు కీళ్ల చలనాన్ని తొందరలేకుండా నేర్పుతుంది—భయం లేకుండా సరళత్వం, బలం మరియు ఆత్మవిశ్వాసాన్ని పెంచుతుంది.',
    hi: 'पूर्णतः नए साधकों के लिए निर्मित यह मार्गदर्शन आधारभूत संरेखण, श्वास-शरीर समन्वय और संधि गतिशीलता को सहज गति से सिखाता है—जिससे लचीलापन, शक्ति एवं आत्मविश्वास बढ़ता है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Natural Breath Awareness & Dirga Pranayama',
        te: '1) సహజ శ్వాస అవగాహన & దీర్ఘ ప్రాణాయామం',
        hi: '1) प्राकृतिक श्वास सजगता एवं दीर्घ प्राणायाम',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Observing normal nasal breathing, then gradually deepening into belly–rib–chest breaths.',
        te: 'సహజ నాసికా శ్వాసను గమనిస్తూ, క్రమంగా పొట్ట–పక్కటెముకలు–ఛాతీ లోతైన శ్వాసలోకి వెళ్లడం.',
        hi: 'सामान्य नासिका श्वास का अवलोकन कर धीरे-धीरे पेट-पसली-छाती के गहरे श्वसन का अभ्यास।',
      },
      why: {
        en: 'Teaches fundamental breath awareness before advancing to deeper techniques.',
        te: 'లోతైన పద్ధతులకు వెళ్లే ముందు ప్రాథమిక శ్వాస అవగాహనను నేర్పుతుంది.',
        hi: 'उन्नत अभ्यासों से पूर्व मूलभूत श्वास जागरूकता सिखाता है।',
      },
      how: {
        en: '5 minutes at the start of practice.',
        te: 'సాధన ప్రారంభంలో 5 నిమిషాలు.',
        hi: 'अभ्यास के आरंभ में 5 मिनट।',
      },
      when: {
        en: 'Start of every daily session.',
        te: 'ప్రతిరోజూ సాధన ప్రారంభంలో.',
        hi: 'प्रत्येक दैनिक सत्र की शुरुआत में।',
      },
      whoAndPrecautions: {
        en: 'Safe for all beginners; breathe without forcing.',
        te: 'కొత్త వారందరికీ సురక్షితం; శ్వాసను బలవంతం చేయవద్దు.',
        hi: 'सभी शुरुआती साधकों के लिए सुरक्षित; बिना ज़ोर लगाए श्वास लें।',
      },
    },
    {
      name: {
        en: '2) Anulom Vilom (Basic Alternate Nostril)',
        te: '2) అనులోమ విలోమ (ప్రాథమిక ప్రత్యామ్నాయ నాసికా శ్వాస)',
        hi: '2) अनुलोम विलोम (सरल वैकल्पिक नासिका श्वसन)',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Simple 4-count inhale, 4-count exhale alternating nostrils without holding.',
        te: 'శ్వాస ఆపకుండా 4 కౌంట్ల ఉచ్ఛ్వాసం, 4 కౌంట్ల నిశ్వాసంతో సరళ ప్రత్యామ్నాయ నాసికా శ్వాస.',
        hi: 'बिना श्वास रोके 4 गिनती श्वास लेना और 4 गिनती छोड़ना।',
      },
      why: {
        en: 'Calms beginner nervousness and balances energy.',
        te: 'మొదట్లో ఉండే సంకోచాన్ని శాంతపరిచి శక్తిని సమతుల్యం చేస్తుంది.',
        hi: 'शुरुआती घबराहट शांत कर ऊर्जा संतुलित करता है।',
      },
      how: {
        en: '5 minutes calmly.',
        te: '5 నిమిషాలు ప్రశాంతంగా.',
        hi: '5 मिनट शांत भाव से।',
      },
      when: {
        en: 'Morning or quiet evening.',
        te: 'ఉదయం లేదా ప్రశాంతమైన సాయంత్రం.',
        hi: 'प्रातः या शांत संध्या में।',
      },
      whoAndPrecautions: {
        en: 'No breath retention needed.',
        te: 'కుంభకం (శ్వాస ఆపడం) అవసరం లేదు.',
        hi: 'श्वास रोकने की आवश्यकता नहीं है।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Anjali Mudra (Namaste Heart Center Gesture)',
        te: '1) అంజలి ముద్ర (నమస్కార హృదయ ముద్ర)',
        hi: '1) अंजलि मुद्रा (हृदय केंद्र नमस्कार)',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Palms pressed gently together at the sternum.',
        te: 'రెండు అరచేతులను ఛాతీ మధ్యలో మృదువుగా కలిపి ఉంచడం.',
        hi: 'दोनों हथेलियों को छाती के मध्य कोमलता से मिलाना।',
      },
      why: {
        en: 'Centers intention, balance, and mind–body connection.',
        te: 'సంకల్పాన్ని, సమతుల్యతను మరియు మనస్సు–శరీర అనుసంధానాన్ని కేంద్రీకరిస్తుంది.',
        hi: 'संकल्प, संतुलन व मन-शरीर समन्वय को केंद्रित करती है।',
      },
      how: {
        en: 'Close eyes briefly and take 3 slow breaths.',
        te: 'కళ్లు మూసుకుని 3 నెమ్మదైన శ్వాసలు తీసుకోండి.',
        hi: 'आँखें बंद कर 3 धीमी श्वास लें।',
      },
      duration: {
        en: 'At the beginning and end of every session.',
        te: 'ప్రతి సాధన ప్రారంభంలో మరియు ముగింపులో.',
        hi: 'प्रत्येक सत्र के आरंभ एवं अंत में।',
      },
      precautions: {
        en: 'Relax shoulders downward away from ears.',
        te: 'భుజాలను చెవుల నుండి కిందకు విశ్రాంతిగా ఉంచండి.',
        hi: 'कंधे शिथिल रखें।',
      },
    },
    {
      name: {
        en: '2) Gyan Mudra',
        te: '2) జ్ఞాన ముద్ర',
        hi: '2) ज्ञान मुद्रा',
      },
      diagram: 'gyan-mudra',
      what: {
        en: 'Index fingertip touching thumb tip lightly.',
        te: 'చూపుడు వేలు కొన బొటనవేలు కొనను మృదువుగా తాకుతుంది.',
        hi: 'तर्जनी का सिरा अंगूठे के सिरे को हल्के से छूता है।',
      },
      why: {
        en: 'Easy, foundational hand gesture for seated breathing.',
        te: 'కూర్చుని చేసే శ్వాస సాధనకు సులభమైన, ప్రాథమిక ముద్ర.',
        hi: 'बैठकर श्वसन हेतु सरल एवं आधारभूत मुद्रा।',
      },
      how: {
        en: 'Rest palms facing upward on knees.',
        te: 'అరచేతులను పైకి ఉంచి మోకాళ్లపై ఉంచండి.',
        hi: 'हथेलियाँ ऊपर रखकर घुटनों पर टिकाएँ।',
      },
      duration: {
        en: '5–10 minutes during breathing.',
        te: 'శ్వాస సాధనలో 5–10 నిమిషాలు.',
        hi: 'श्वसन अभ्यास में 5–10 मिनट।',
      },
      precautions: {
        en: 'Keep hands completely relaxed.',
        te: 'చేతులను పూర్తిగా విశ్రాంతిగా ఉంచండి.',
        hi: 'हाथ पूरी तरह शिथिल रखें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Tadasana (Mountain Pose)',
        te: '1) తాడాసనం (పర్వత భంగిమ)',
        hi: '1) ताड़ासन (पर्वत मुद्रा)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Standing tall with weight balanced evenly across both feet.',
        te: 'రెండు పాదాలపై బరువును సమానంగా ఉంచి నిటారుగా నిలబడటం.',
        hi: 'दोनों पैरों पर समान संतुलन रखकर सीधे खड़े होना।',
      },
      why: {
        en: 'Establishes proper posture and body awareness for all standing poses.',
        te: 'అన్ని నిలబడే భంగిమలకు సరైన శరీర అవగాహన మరియు పునాదిని అందిస్తుంది.',
        hi: 'सभी खड़े आसनों हेतु सही मुद्रा एवं शरीर सजगता की नींव रखता है।',
      },
      how: {
        en: 'Hold 30 seconds breathing steadily.',
        te: 'స్థిరంగా శ్వాసిస్తూ 30 సెకన్లు ఉండండి.',
        hi: 'स्थिर श्वास के साथ 30 सेकंड रुकें।',
      },
      precautions: {
        en: 'Keep knees softly unlocked.',
        te: 'మోకాళ్లను గట్టిగా బిగించకుండా సహజంగా ఉంచండి.',
        hi: 'घुटनों को कठोरता से लॉक न करें।',
      },
    },
    {
      name: {
        en: '2) Marjaryasana–Bitilasana (Cat–Cow) & Balasana (Child’s Pose)',
        te: '2) క్యాట్–కౌ & బాలాసనం (శిశు భంగిమ)',
        hi: '2) कैट–काऊ एवं बालासन (शिशु मुद्रा)',
      },
      diagram: 'balasana',
      what: {
        en: 'Gentle spinal warm-up paired with a calming resting posture.',
        te: 'మృదువైన వెన్నెముక సడలింపు మరియు ప్రశాంత విశ్రాంతి భంగిమ.',
        hi: 'सौम्य रीढ़ वार्म-अप और शांत विश्राम मुद्रा।',
      },
      why: {
        en: 'Builds spinal flexibility and teaches beginners how to rest anytime during practice.',
        te: 'వెన్నెముక సరళత్వాన్ని పెంచి, సాధనలో ఎప్పుడైనా విశ్రాంతి తీసుకునే విధానాన్ని నేర్పుతుంది.',
        hi: 'रीढ़ का लचीलापन बढ़ाकर अभ्यास के बीच आराम करने का सही तरीका सिखाता है।',
      },
      how: {
        en: '6 rounds of Cat–Cow followed by 1 minute in Child’s Pose.',
        te: '6 రౌండ్ల క్యాట్–కౌ, ఆ తర్వాత 1 నిమిషం బాలాసనం.',
        hi: '6 चक्र कैट–काऊ और फिर 1 मिनट बालासन।',
      },
      precautions: {
        en: 'Pad knees with a blanket if the floor feels firm.',
        te: 'నేల గట్టిగా అనిపిస్తే మోకాళ్ల కింద దుప్పటి ఉంచండి.',
        hi: 'फ़र्श कठोर लगे तो घुटनों के नीचे कंबल रखें।',
      },
    },
    {
      name: {
        en: '3) Bhujangasana (Baby Cobra) & Setu Bandhasana (Bridge Pose)',
        te: '3) భుజంగాసనం (సౌమ్యం) & సేతు బంధాసనం',
        hi: '3) भुजंगासन (सौम्य) एवं सेतु बंधासन',
      },
      diagram: 'cat-cow',
      what: {
        en: 'Foundational gentle back-strengthening poses.',
        te: 'వీపును బలోపేతం చేసే ప్రాథమిక సౌమ్య భంగిమలు.',
        hi: 'पीठ को मजबूत करने वाले आधारभूत सौम्य आसन।',
      },
      why: {
        en: 'Counteracts daily sitting posture safely.',
        te: 'రోజువారీ కూర్చునే భంగిమ వల్ల కలిగే ఒత్తిడిని సురక్షితంగా సరిచేస్తుంది.',
        hi: 'दैनिक बैठने की मुद्रा के तनाव को सुरक्षित रूप से संतुलित करता है।',
      },
      how: {
        en: 'Hold 15 seconds each for 2 rounds.',
        te: 'ప్రతి ఒక్కటి 15 సెకన్లు, 2 రౌండ్లు.',
        hi: 'प्रत्येक को 15 सेकंड, 2 चक्र।',
      },
      precautions: {
        en: 'Stop immediately if any sharp back or neck pain occurs.',
        te: 'తీవ్రమైన వీపు లేదా మెడ నొప్పి వస్తే వెంటనే ఆపండి.',
        hi: 'तेज़ कमर या गर्दन दर्द महसूस होने पर तुरंत रुकें।',
      },
    },
  ],
  step5Relaxation: {
    en: '8–10 minute Shavasana at the end of every practice (never skip Shavasana).',
    te: 'ప్రతి సాధన చివరిలో 8–10 నిమిషాల శవాసనం తప్పనిసరిగా చేయండి (ఎప్పుడూ మానేయవద్దు).',
    hi: 'प्रत्येक अभ्यास के अंत में 8–10 मिनट शवासन अवश्य करें (इसे कभी न छोड़ें)।',
  },
  step5LifestyleTips: {
    en: [
      'Practice on a non-slip yoga mat in comfortable, breathable clothing.',
      'Avoid comparing your flexibility to others—honor your own pace.',
      'Focus on steady, relaxed breathing rather than how deep a pose looks.',
    ],
    te: [
      'జారని యోగ మ్యాట్‌పై సౌకర్యవంతమైన, గాలి ఆడే దుస్తుల్లో సాధన చేయండి.',
      'మీ సరళత్వాన్ని ఇతరులతో పోల్చుకోకండి—మీ సహజ వేగాన్ని గౌరవించండి.',
      'భంగిమ ఎంత లోతుగా కనిపిస్తోందనే దానికంటే స్థిరమైన, ప్రశాంత శ్వాసపై దృష్టి పెట్టండి.',
    ],
    hi: [
      'न फिसलने वाली योग चटाई पर आरामदायक व ढीले कपड़ों में अभ्यास करें।',
      'अपने लचीलेपन की तुलना दूसरों से न करें—अपनी गति का सम्मान करें।',
      'आसन कितना गहरा दिखता है इसके बजाय स्थिर व सहज श्वास पर ध्यान दें।',
    ],
  },
};

const MEDITATION_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Meditation (Dhyana) is the effortless, sustained flow of non-judgmental awareness toward a single anchor—such as the breath, a mantra, or inner stillness—training the mind to respond calmly rather than react impulsively.',
    te: 'ధ్యానం అనేది శ్వాస, మంత్రం లేదా అంతర్గత ప్రశాంతత వంటి ఒకే ఆధారంతో తీర్పుల్లేని అవగాహనను సహజంగా, నిరంతరంగా కొనసాగించడం—ఆవేశంగా స్పందించకుండా ప్రశాంతంగా వ్యవహరించేలా మనస్సును శిక్షణ ఇస్తుంది.',
    hi: 'ध्यान श्वास, मंत्र अथवा आंतरिक शांति जैसे एक आधार पर सहज व निष्पक्ष सजगता का निरंतर प्रवाह है—जो मन को आवेगी प्रतिक्रिया के बजाय शांत उत्तर देने हेतु प्रशिक्षित करता है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Sama Vritti (Equal Count Breathing)',
        te: '1) సమ వృత్తి (సమాన కౌంట్ శ్వాస)',
        hi: '1) सम वृत्ति (समान गिनती श्वसन)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Inhaling for 4 counts and exhaling for 4 counts smoothly.',
        te: '4 కౌంట్లు మృదువుగా శ్వాస తీసుకుని 4 కౌంట్లు వదలడం.',
        hi: '4 गिनती सहज श्वास लेना और 4 गिनती छोड़ना।',
      },
      why: {
        en: 'Slows brainwave patterns from busy Beta toward calm Alpha states.',
        te: 'మెదడు తరంగాలను చంచల బీటా స్థితి నుండి ప్రశాంత ఆల్ఫా స్థితికి నెమ్మదిగా మారుస్తుంది.',
        hi: 'मस्तिष्क तरंगों को व्यस्त बीटा से शांत अल्फा अवस्था की ओर ले जाता है।',
      },
      how: {
        en: '3–5 minutes as a bridge into silence.',
        te: 'మౌన ధ్యానంలోకి ప్రవేశించే వంతెనగా 3–5 నిమిషాలు.',
        hi: 'मौन की ओर सहज सेतु के रूप में 3–5 मिनट।',
      },
      when: {
        en: 'Right before silent meditation.',
        te: 'మౌన ధ్యానానికి ముందు.',
        hi: 'मौन ध्यान से ठीक पहले।',
      },
      whoAndPrecautions: {
        en: 'Safe for all; never force breath length.',
        te: 'అందరికీ సురక్షితం; శ్వాస పొడవును బలవంతం చేయవద్దు.',
        hi: 'सभी के लिए सुरक्षित; श्वास की लंबाई पर ज़ोर न डालें।',
      },
    },
    {
      name: {
        en: '2) So–Ham Breath Awareness',
        te: '2) సో–హం శ్వాస అవగాహన',
        hi: '2) सो–हं श्वास सजगता',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Mentally hearing “So” on natural inhalation and “Ham” on natural exhalation without controlling the breath.',
        te: 'శ్వాసను నియంత్రించకుండా సహజ ఉచ్ఛ్వాసంలో “సో” అని, నిశ్వాసంలో “హం” అని మనస్సులో వినడం.',
        hi: 'श्वास को नियंत्रित किए बिना स्वाभाविक अंतःश्वास में “सो” और उच्छ्वास में “हं” का मानसिक श्रवण।',
      },
      why: {
        en: 'Gives the wandering mind a gentle, effortless anchor.',
        te: 'తిరిగే మనస్సుకు మృదువైన, సహజమైన ఆధారాన్ని అందిస్తుంది.',
        hi: 'भटकते मन को कोमल व सहज आधार प्रदान करता है।',
      },
      how: {
        en: '10–20 minutes quietly seated.',
        te: 'ప్రశాంతంగా కూర్చుని 10–20 నిమిషాలు.',
        hi: 'शांत बैठकर 10–20 मिनट।',
      },
      when: {
        en: 'Morning or evening daily.',
        te: 'ప్రతిరోజూ ఉదయం లేదా సాయంత్రం.',
        hi: 'प्रतिदिन प्रातः या संध्या।',
      },
      whoAndPrecautions: {
        en: 'When thoughts arise, gently return to the sound without self-criticism.',
        te: 'ఆలోచనలు వచ్చినప్పుడు విసుక్కోకుండా మృదువుగా శ్వాస వైపు తిరిగి రండి.',
        hi: 'विचार आने पर बिना झुँझलाए कोमलता से वापस श्वास पर लौट आएँ।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Dhyana Mudra',
        te: '1) ధ్యాన ముద్ర',
        hi: '1) ध्यान मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Right hand resting over left hand in the lap, thumb tips lightly touching.',
        te: 'ఒడిలో ఎడమ అరచేతిపై కుడి చేతిని ఉంచి బొటనవేళ్ల కొనలను మృదువుగా తాకించడం.',
        hi: 'गोद में बाएँ हाथ के ऊपर दायाँ हाथ रखकर अंगूठों के सिरों को हल्के से मिलाना।',
      },
      why: {
        en: 'Traditional posture of deep meditative equilibrium.',
        te: 'లోతైన ధ్యాన సమతుల్యతను అందించే సంప్రదాయ ముద్ర.',
        hi: 'गहन ध्यान संतुलन की पारंपरिक मुद्रा।',
      },
      how: {
        en: 'Rest softly in the lap below the navel.',
        te: 'నాభి క్రింద ఒడిలో మృదువుగా ఉంచండి.',
        hi: 'नाभि के नीचे गोद में कोमलता से रखें।',
      },
      duration: {
        en: '15–30 minutes.',
        te: '15–30 నిమిషాలు.',
        hi: '15–30 मिनट।',
      },
      precautions: {
        en: 'Relax upper arms and shoulders.',
        te: 'భుజాలు మరియు పై చేతులను విశ్రాంతిగా ఉంచండి.',
        hi: 'बाहों एवं कंधों को शिथिल रखें।',
      },
    },
    {
      name: {
        en: '2) Bhairava / Bhairavi Mudra',
        te: '2) భైరవ / భైరవీ ముద్ర',
        hi: '2) भैरव / भैरवी मुद्रा',
      },
      diagram: 'gyan-mudra',
      what: {
        en: 'Hands resting palm-up one over the other in the lap.',
        te: 'అరచేతులు పైకి చూసేలా ఒకదానిపై ఒకటి ఒడిలో ఉంచడం.',
        hi: 'हथेलियाँ ऊपर की ओर रखते हुए एक हाथ को दूसरे पर गोद में टिकाना।',
      },
      why: {
        en: 'Promotes effortless relaxation of shoulders and arms during long sittings.',
        te: 'ఎక్కువసేపు కూర్చునేటప్పుడు భుజాలు మరియు చేతులకు సహజ విశ్రాంతినిస్తుంది.',
        hi: 'लंबे ध्यान सत्रों में कंधों व बाहों को सहज विश्राम देती है।',
      },
      how: {
        en: 'Allow forearms to settle comfortably on thighs.',
        te: 'ముంజేతులను తొడలపై సౌకర్యంగా ఉంచండి.',
        hi: 'भुजाओं को जांघों पर आराम से टिकाएँ।',
      },
      duration: {
        en: '10–30 minutes.',
        te: '10–30 నిమిషాలు.',
        hi: '10–30 मिनट।',
      },
      precautions: {
        en: 'Let elbows drop naturally to the sides.',
        te: 'మోచేతులు సహజంగా పక్కలకు విశ్రాంతిగా ఉండేలా చూడండి.',
        hi: 'कोहनियों को सहज रूप से शिथिल रखें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Vajrasana or Sukhasana (Aligned Upright Posture)',
        te: '1) వజ్రాసనం లేదా సుఖాసనం (నిటారుగా స్థిర భంగిమ)',
        hi: '1) वज्रासन अथवा सुखासन (सधी सीधी मुद्रा)',
      },
      diagram: 'sukhasana',
      what: {
        en: 'Sitting with spine tall, chin parallel to the floor, and shoulders dropped away from ears.',
        te: 'వెన్నెముక నిటారుగా, గడ్డం నేలకు సమాంతరంగా, భుజాలు విశ్రాంతిగా ఉంచి కూర్చోవడం.',
        hi: 'रीढ़ सीधी, ठुड्डी भूमि के समांतर और कंधे कानों से दूर शिथिल रखकर बैठना।',
      },
      why: {
        en: 'An alert, upright spine keeps drowsiness away while relaxed muscles prevent restlessness.',
        te: 'నిటారుగా ఉన్న వెన్నెముక నిద్రను దూరం చేస్తూ, విశ్రాంతిగా ఉన్న కండరాలు చంచలత్వాన్ని నివారిస్తాయి.',
        hi: 'सीधी रीढ़ आलस्य दूर रखती है जबकि शिथिल मांसपेशियाँ बेचैनी रोकती हैं।',
      },
      how: {
        en: 'Sit steadily for 15–30 minutes.',
        te: '15–30 నిమిషాలు స్థిరంగా కూర్చోండి.',
        hi: '15–30 मिनट स्थिर बैठें।',
      },
      precautions: {
        en: 'Back support against a wall or chair is completely acceptable for beginners.',
        te: 'కొత్తవారు గోడ లేదా కుర్చీ ఆధారం తీసుకోవడం పూర్తిగా సరైనదే.',
        hi: 'शुरुआती साधकों के लिए दीवार या कुर्सी का सहारा पूर्णतः उचित है।',
      },
    },
  ],
  step5Relaxation: {
    en: 'Gently rub palms together and place them over closed eyes before slowly opening them after meditation.',
    te: 'ధ్యానం పూర్తయిన తర్వాత అరచేతులను మృదువుగా రుద్ది మూసిన కళ్లపై ఉంచి, ఆపై నెమ్మదిగా కళ్లు తెరవండి.',
    hi: 'ध्यान समाप्त कर हथेलियों को कोमलता से रगड़कर बंद आँखों पर रखें और धीरे-धीरे आँखें खोलें।',
  },
  step5LifestyleTips: {
    en: [
      'Start with just 10 minutes daily rather than irregular 1-hour sessions.',
      'Keep a small journal to note reflections and moments of clarity.',
      'Practice digital minimalism in the hour before bed.',
    ],
    te: [
      'అనియమిత 1 గంట సాధన కంటే ప్రతిరోజూ 10 నిమిషాల క్రమబద్ధ సాధనతో ప్రారంభించండి.',
      'అనుభవాలను మరియు స్పష్టమైన ఆలోచనలను నమోదు చేసుకోవడానికి చిన్న డైరీని నిర్వహించండి.',
      'నిద్రకు ముందు గంట సమయంలో డిజిటల్ స్క్రీన్‌లను తగ్గించండి.',
    ],
    hi: [
      'अनियमित 1 घंटे के बजाय प्रतिदिन 10 मिनट के नियमित अभ्यास से शुरुआत करें।',
      'स्पष्टता व अनुभव लिखने के लिए एक छोटी डायरी रखें।',
      'सोने से एक घंटे पहले डिजिटल स्क्रीन से दूरी बनाए रखें।',
    ],
  },
};

const YOGA_NIDRA_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Known as “Yogic Sleep,” Yoga Nidra is a systematic guided relaxation practiced lying in Shavasana that brings the practitioner to the hypnagogic threshold between wakefulness and sleep—releasing deep physical, emotional, and subconscious tension.',
    te: '“యోగ నిద్ర”గా ప్రసిద్ధి చెందిన ఈ క్రమబద్ధమైన గైడెడ్ విశ్రాంతి సాధనను శవాసనంలో పడుకుని చేస్తారు. ఇది మెలకువ మరియు నిద్ర మధ్య ప్రశాంత స్థితికి తీసుకెళ్లి లోతైన శారీరక, భావోద్వేగ మరియు ఉపచేతన ఒత్తిడిని తొలగిస్తుంది.',
    hi: '“योगिक निद्रा” के नाम से प्रसिद्ध यह क्रमिक निर्देशित विश्राम अभ्यास शवासन में लेटकर किया जाता है, जो जागृति व नींद के बीच की शांत अवस्था में गहरे शारीरिक, भावनात्मक और अवचेतन तनाव को मुक्त करता है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Abdominal Breath Counting (Reverse Count 27 to 1)',
        te: '1) ఉదర శ్వాస లెక్కింపు (27 నుండి 1 వరకు వెనుకకు)',
        hi: '1) उदर श्वास गणना (27 से 1 उल्टी गिनती)',
      },
      diagram: 'shavasana',
      what: {
        en: 'Observing natural navel rise and fall while counting backward mentally from 27 to 1.',
        te: 'సహజంగా నాభి పైకి–కిందకు కదలడాన్ని గమనిస్తూ మనస్సులో 27 నుండి 1 వరకు వెనుకకు లెక్కించడం.',
        hi: 'नाभि के स्वाभाविक उठने-गिरने को देखते हुए मन में 27 से 1 तक उल्टी गिनती करना।',
      },
      why: {
        en: 'Anchors waking consciousness so you stay aware without falling into dull sleep.',
        te: 'నిద్రలోకి జారిపోకుండా మేల్కొన్న అవగాహనను స్థిరంగా నిలుపుతుంది.',
        hi: 'सचेत जागरूकता को स्थिर रखता है ताकि साधक सुस्त नींद में न जाए।',
      },
      how: {
        en: '5 calm minutes during the Yoga Nidra sequence.',
        te: 'యోగ నిద్ర క్రమంలో 5 ప్రశాంత నిమిషాలు.',
        hi: 'योग निद्रा क्रम के दौरान 5 शांत मिनट।',
      },
      when: {
        en: 'Afternoon reset or evening before bed.',
        te: 'మధ్యాహ్నం విశ్రాంతి లేదా రాత్రి నిద్రకు ముందు.',
        hi: 'दोपहर विश्राम अथवा रात सोने से पूर्व।',
      },
      whoAndPrecautions: {
        en: 'If you lose count, simply begin again peacefully at 27.',
        te: 'లెక్క తప్పితే ఏమాత్రం ఆందోళన లేకుండా మళ్లీ 27 నుండి ప్రారంభించండి.',
        hi: 'यदि गिनती भूल जाएँ तो शांत भाव से पुनः 27 से शुरू करें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Shavasana Open-Palm Receptivity (or Chin Mudra)',
        te: '1) శవాసన విశ్రాంతి హస్తం (లేదా చిన్ ముద్ర)',
        hi: '1) शवासन खुली हथेली (या चिन मुद्रा)',
      },
      diagram: 'gyan-mudra',
      what: {
        en: 'Arms resting slightly away from the torso with palms facing upward and fingers naturally curled.',
        te: 'చేతులను శరీరానికి కొద్దిగా దూరంగా ఉంచి అరచేతులు పైకి చూస్తూ వేళ్లు సహజంగా వాలి ఉండటం.',
        hi: 'बाहों को शरीर से थोड़ा दूर, हथेलियाँ ऊपर और उँगलियाँ स्वाभाविक रूप से ढीली रखना।',
      },
      why: {
        en: 'Relaxes shoulder tension and encourages deep parasympathetic surrender.',
        te: 'భుజాల ఒత్తిడిని సడలించి గాఢ విశ్రాంతి ప్రతిస్పందనను ప్రోత్సహిస్తుంది.',
        hi: 'कंधों का तनाव मुक्त कर गहरे विश्राम में सहायक होती है।',
      },
      how: {
        en: 'Allow the entire arm to feel heavy and warm on the mat.',
        te: 'చేతులన్నీ బరువుగా, విశ్రాంతిగా మ్యాట్‌పై విడిచిపెట్టండి.',
        hi: 'संपूर्ण भुजाओं को चटाई पर भारी व शिथिल छोड़ दें।',
      },
      duration: {
        en: '20–30 minutes.',
        te: '20–30 నిమిషాలు.',
        hi: '20–30 मिनट।',
      },
      precautions: {
        en: 'Keep room temperature comfortable so hands stay warm.',
        te: 'చేతులు చల్లబడకుండా గది ఉష్ణోగ్రత సౌకర్యంగా ఉంచుకోండి.',
        hi: 'हाथ ठंडे न पड़ें इसके लिए आरामदायक कंबल रखें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Shavasana (Corpse Pose — Propped for Total Comfort)',
        te: '1) శవాసనం (పూర్తి సౌకర్యంతో ఆధారిత విశ్రాంతి)',
        hi: '1) शवासन (पूर्ण आराम हेतु समर्थित मुद्रा)',
      },
      diagram: 'shavasana',
      what: {
        en: 'Lying flat on the back with a thin folded blanket under the head, bolster under knees, and light shawl over the body.',
        te: 'తల కింద పల్చని దుప్పటి, మోకాళ్ల కింద దిండు మరియు శరీరంపై తేలికపాటి శాలువా కప్పుకుని వెల్లకిలా పడుకోవడం.',
        hi: 'सिर के नीचे पतला कंबल, घुटनों के नीचे बोल्स्टर व शरीर पर हल्की चादर ओढ़कर पीठ के बल लेटना।',
      },
      why: {
        en: 'Eliminates every micro-distraction so the body can become completely still (body temperature drops slightly during deep relaxation).',
        te: 'గాఢ విశ్రాంతిలో శరీర ఉష్ణోగ్రత తగ్గుతుంది; ఆధారం వల్ల చిన్న అసౌకర్యం కూడా లేకుండా శరీరం పూర్తిగా నిశ్చలంగా ఉంటుంది.',
        hi: 'हर छोटे अवरोध को हटाता है जिससे शरीर पूर्णतः स्थिर रह सके (गहरे विश्राम में तापमान थोड़ा घटता है)।',
      },
      how: {
        en: 'Rest undisturbed for 20–35 minutes.',
        te: '20–35 నిమిషాలు ఎలాంటి అంతరాయం లేకుండా విశ్రాంతి తీసుకోండి.',
        hi: '20–35 मिनट निर्बाध विश्राम करें।',
      },
      precautions: {
        en: 'Pregnant women (2nd/3rd trimester) should practice in a supported left-side-lying posture (Parsva Shavasana).',
        te: 'గర్భిణులు (2/3వ త్రైమాసికం) దిండ్ల ఆధారంతో ఎడమ వైపు తిరిగి (పార్శ్వ శవాసనం) సాధన చేయాలి.',
        hi: 'गर्भवती महिलाएँ (दूसरी/तीसरी तिमाही) तकिये के सहारे बाईं करवट (पार्श्व शवासन) में अभ्यास करें।',
      },
    },
    {
      name: {
        en: '2) Pawanmuktasana (Pre-Nidra Gentle Release)',
        te: '2) పవనముక్తాసనం (నిద్రకు ముందు సౌమ్య సడలింపు)',
        hi: '2) पवनमुक्तासन (योग निद्रा से पूर्व सौम्य मुक्ति)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Hugging knees to chest and a gentle supine spinal twist for 2 minutes before lying flat.',
        te: 'నేలపై సమాంతరంగా పడుకునే ముందు మోకాళ్లను ఛాతీకి లాగి 2 నిమిషాలు మృదువుగా మెలిక వేయడం.',
        hi: 'सीधे लेटने से पूर्व 2 मिनट घुटनों को छाती से लगाकर सौम्य घुमाव।',
      },
      why: {
        en: 'Releases lower-back tightness so lying still feels effortless.',
        te: 'నడుము బిగుతును తగ్గించి నిశ్చలంగా పడుకోవడం సులభతరం చేస్తుంది.',
        hi: 'निचली कमर की जकड़न दूर कर स्थिर लेटना सहज बनाता है।',
      },
      how: {
        en: '2 relaxed minutes before Yoga Nidra.',
        te: 'యోగ నిద్రకు ముందు 2 విశ్రాంతి నిమిషాలు.',
        hi: 'योग निद्रा से पूर्व 2 सहज मिनट।',
      },
      precautions: {
        en: 'Keep shoulders flat on the mat during the gentle twist.',
        te: 'మెలిక సమయంలో భుజాలను మ్యాట్‌పైనే ఉంచండి.',
        hi: 'घुमाव के समय कंधों को चटाई पर ही रखें।',
      },
    },
  ],
  step5Relaxation: {
    en: 'Complete the session with a positive personal resolve (Sankalpa) repeated mentally three times with conviction, followed by slow finger/toe movement before sitting up.',
    te: 'సాధనను ఒక సానుకూల సంకల్పంతో (3 సార్లు దృఢంగా మనస్సులో తలచుకుంటూ) ముగించి, వేళ్లను నెమ్మదిగా కదిలించి ఆపై కూర్చోండి.',
    hi: 'सत्र को सकारात्मक संकल्प (मन में विश्वास के साथ 3 बार दोहराकर) पूर्ण करें, फिर धीरे-धीरे उँगलियाँ हिलाकर उठें।',
  },
  step5LifestyleTips: {
    en: [
      'A single 30-minute Yoga Nidra session offers deep restorative rest.',
      'Use a quiet, dimly lit room with phones on silent mode.',
      'Keep the same clear, positive Sankalpa until it manifests naturally.',
    ],
    te: [
      '30 నిమిషాల యోగ నిద్ర అనేక గంటల అస్తవ్యస్త నిద్రకు సమానమైన విశ్రాంతిని అందిస్తుంది.',
      'ఫోన్‌లను సైలెంట్‌లో ఉంచి మసక వెలుతురు ఉన్న నిశ్శబ్ద గదిని ఉపయోగించండి.',
      'మీ సానుకూల సంకల్పాన్ని ఫలించే వరకు మార్చకుండా కొనసాగించండి.',
    ],
    hi: [
      '30 मिनट का एक योग निद्रा सत्र गहरी पुनर्प्राप्ति विश्राम प्रदान करता है।',
      'मोबाइल साइलेंट रखकर शांत एवं मंद प्रकाश वाले कमरे का प्रयोग करें।',
      'अपने स्पष्ट सकारात्मक संकल्प को निरंतर बनाए रखें।',
    ],
  },
};

const CONCENTRATION_MEMORY_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Designed for students, professionals, and older adults, this protocol improves prefrontal blood oxygenation, hemispheric brain synchronization, and single-pointed attention (Dharana) through balancing poses, humming breath, and focus mudras.',
    te: 'విద్యార్థులు, ఉద్యోగులు మరియు వయోవృద్ధుల కోసం రూపొందించిన ఈ క్రమం సమతుల్య భంగిమలు, హమ్మింగ్ శ్వాస మరియు ఏకాగ్రత ముద్రల ద్వారా మెదడుకు ఆక్సిజన్ సరఫరా, రెండు అర్ధగోళాల సమన్వయం మరియు ధారణ ఏకాగ్రతను పెంచుతుంది.',
    hi: 'विद्यार्थियों, पेशेवरों व वरिष्ठों के लिए यह क्रम संतुलन आसनों, गुंजन श्वसन और ध्यान मुद्राओं के माध्यम से मस्तिष्क में ऑक्सीजन प्रवाह, दोनों गोलार्धों का समन्वय एवं धारणा एकाग्रता बढ़ाता है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: '1) Nadi Shodhana (Alternate Nostril Breathing)',
        te: '1) నాడీ శోధన ప్రాణాయామం',
        hi: '1) नाड़ी शोधन प्राणायाम',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Rhythmic alternate nostril breathing without strain.',
        te: 'ఒత్తిడి లేని లయబద్ధ ప్రత్యామ్నాయ నాసికా శ్వాస.',
        hi: 'सहज व लयबद्ध वैकल्पिक नासिका श्वसन।',
      },
      why: {
        en: 'Synchronizes left-hemisphere analytical logic with right-hemisphere spatial creativity.',
        te: 'ఎడమ మెదడు తార్కిక శక్తిని మరియు కుడి మెదడు సృజనాత్మకతను సమన్వయం చేస్తుంది.',
        hi: 'बाएँ मस्तिष्क के तर्क व दाएँ मस्तिष्क की रचनात्मकता का समन्वय करता है।',
      },
      how: {
        en: '10 minutes before study or mentally demanding work.',
        te: 'చదువు లేదా ఏకాగ్రతతో కూడిన పనికి ముందు 10 నిమిషాలు.',
        hi: 'पढ़ाई अथवा एकाग्र मानसिक कार्य से पूर्व 10 मिनट।',
      },
      when: {
        en: 'Morning or prior to study blocks.',
        te: 'ఉదయం లేదా చదువు సమయానికి ముందు.',
        hi: 'प्रातः या अध्ययन सत्र से पहले।',
      },
      whoAndPrecautions: {
        en: 'Safe for all; omit retention if managing high BP.',
        te: 'అందరికీ సురక్షితం; అధిక బీపీ ఉన్నవారు కుంభకం నివారించండి.',
        hi: 'सभी के लिए सुरक्षित; उच्च बीपी में श्वास न रोकें।',
      },
    },
    {
      name: {
        en: '2) Bhramari Pranayama (with Shanmukhi Mudra)',
        te: '2) భ్రామరీ ప్రాణాయామం (షణ్ముఖీ ముద్రతో)',
        hi: '2) भ्रामरी प्राणायाम (षण्मुखी मुद्रा सहित)',
      },
      diagram: 'bhramari',
      what: {
        en: 'Humming bee breath while gently closing the outer sensory gates.',
        te: 'బాహ్య ఇంద్రియ ద్వారాలను మృదువుగా మూస్తూ చేసే హమ్మింగ్ శ్వాస.',
        hi: 'बाहरी संवेदी द्वारों को कोमलता से बंद करते हुए गुंजन उच्छ्वास।',
      },
      why: {
        en: 'Blocks external distractions and sharpens auditory and mental recall.',
        te: 'బయటి అంతరాయాలను తగ్గించి జ్ఞాపకశక్తి మరియు శ్రవణ గ్రహణశక్తిని పదును పెడుతుంది.',
        hi: 'बाहरी भटकाव रोककर स्मरण शक्ति व एकाग्रता तीक्ष्ण करता है।',
      },
      how: {
        en: '7 steady rounds.',
        te: '7 స్థిరమైన రౌండ్లు.',
        hi: '7 स्थिर चक्र।',
      },
      when: {
        en: 'Before study, revision, or important meetings.',
        te: 'చదువు, రివిజన్ లేదా ముఖ్య సమావేశాలకు ముందు.',
        hi: 'अध्ययन, दोहराव या महत्वपूर्ण बैठकों से पूर्व।',
      },
      whoAndPrecautions: {
        en: 'Touch face gently without pressing eyes.',
        te: 'కళ్లపై ఒత్తిడి లేకుండా ముఖాన్ని మృదువుగా తాకండి.',
        hi: 'आँखों पर बिना दबाव डाले हल्का स्पर्श रखें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: '1) Hakini Mudra (Mudra of Brain Power & Memory)',
        te: '1) హాకినీ ముద్ర (మెదడు శక్తి & జ్ఞాపకశక్తి ముద్ర)',
        hi: '1) हाकिनी मुद्रा (स्मृति एवं एकाग्रता मुद्रा)',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Touching all five fingertips of the right hand to the corresponding fingertips of the left hand at chest level.',
        te: 'ఛాతీ స్థాయిలో కుడి చేతి ఐదు వేళ్ల కొనలను ఎడమ చేతి సంబంధిత వేళ్ల కొనలకు మృదువుగా తాకించడం.',
        hi: 'छाती के स्तर पर दोनों हाथों की पाँचों उँगलियों के सिरों को परस्पर कोमलता से मिलाना।',
      },
      why: {
        en: 'Activates communication across the corpus callosum, improving memory recall and focus.',
        te: 'మెదడులోని రెండు భాగాల మధ్య సమన్వయాన్ని పెంచి జ్ఞాపకశక్తిని మరియు ఏకాగ్రతను మెరుగుపరుస్తుంది.',
        hi: 'दोनों मस्तिष्क गोलार्धों के समन्वय को सक्रिय कर स्मरण शक्ति व ध्यान बढ़ाती है।',
      },
      how: {
        en: 'Hold gently while taking slow, deep nasal breaths.',
        te: 'నెమ్మదైన నాసికా శ్వాస తీసుకుంటూ మృదువుగా పట్టుకోండి.',
        hi: 'धीमी नासिका श्वास लेते हुए कोमलता से धारण करें।',
      },
      duration: {
        en: '5–10 minutes before exams or meetings.',
        te: 'పరీక్షలు లేదా సమావేశాలకు ముందు 5–10 నిమిషాలు.',
        hi: 'परीक्षा अथवा बैठकों से पूर्व 5–10 मिनट।',
      },
      precautions: {
        en: 'Keep elbows and shoulders soft.',
        te: 'మోచేతులు మరియు భుజాలను విశ్రాంతిగా ఉంచండి.',
        hi: 'कोहनियाँ व कंधे शिथिल रखें।',
      },
    },
    {
      name: {
        en: '2) Gyan Mudra',
        te: '2) జ్ఞాన ముద్ర',
        hi: '2) ज्ञान मुद्रा',
      },
      diagram: 'gyan-mudra',
      what: {
        en: 'Index fingertip gently touches the thumb tip.',
        te: 'చూపుడు వేలు కొన బొటనవేలు కొనను మృదువుగా తాకుతుంది.',
        hi: 'तर्जनी का सिरा अंगूठे के सिरे को हल्के से छूता है।',
      },
      why: {
        en: 'Enhances cognitive clarity and memory retention.',
        te: 'మేధో స్పష్టత మరియు విషయ గ్రహణశక్తిని పెంచుతుంది.',
        hi: 'संज्ञानात्मक स्पष्टता और स्मरण क्षमता बढ़ाती है।',
      },
      how: {
        en: 'Rest palms upward on knees while seated upright.',
        te: 'నిటారుగా కూర్చుని అరచేతులను పైకి ఉంచి మోకాళ్లపై ఉంచండి.',
        hi: 'सीधे बैठकर हथेलियाँ ऊपर रखकर घुटनों पर टिकाएँ।',
      },
      duration: {
        en: '15 minutes daily.',
        te: 'రోజుకు 15 నిమిషాలు.',
        hi: 'प्रतिदिन 15 मिनट।',
      },
      precautions: {
        en: 'Avoid pressing fingers hard together.',
        te: 'వేళ్లను గట్టిగా నొక్కవద్దు.',
        hi: 'उँगलियों को कसकर न दबाएँ।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: '1) Vrikshasana (Tree) & Garudasana (Eagle Pose)',
        te: '1) వృక్షాసనం & గరుడాసనం',
        hi: '1) वृक्षासन एवं गरुड़ासन',
      },
      diagram: 'default-asana',
      what: {
        en: 'Single-leg standing balance postures with steady visual gaze (Drishti).',
        te: 'స్థిరమైన దృష్టితో ఒక కాలిపై నిలబడి చేసే సమతుల్య భంగిమలు.',
        hi: 'स्थिर दृष्टि के साथ एक पैर पर संतुलन वाली मुद्राएँ।',
      },
      why: {
        en: 'Trains the brain to hold unwavering attention—if the mind wanders, balance wobbles immediately.',
        te: 'మనస్సు స్థిరంగా ఉంటేనే సమతుల్యత నిలుస్తుంది కాబట్టి అస్థిరతను తగ్గించి ఏకాగ్రతను శిక్షణ ఇస్తుంది.',
        hi: 'मन भटकते ही संतुलन डगमगाता है, जिससे अडिग एकाग्रता का अभ्यास होता है।',
      },
      how: {
        en: 'Hold 30 seconds per side.',
        te: 'ప్రతి వైపు 30 సెకన్లు ఉండండి.',
        hi: 'प्रत्येक ओर 30 सेकंड रुकें।',
      },
      precautions: {
        en: 'Stand near a wall lightly for support while learning.',
        te: 'నేర్చుకునే సమయంలో గోడ ఆధారం తీసుకోండి.',
        hi: 'शुरुआत में दीवार का हल्का सहारा लें।',
      },
    },
    {
      name: {
        en: '2) Padahastasana / Uttanasana (Standing Forward Fold)',
        te: '2) పాదహస్తాసనం / ఉత్తానాసనం',
        hi: '2) पादहस्तासन / उत्तानासन',
      },
      diagram: 'default-asana',
      what: {
        en: 'Folding forward from the hips with knees softly bent.',
        te: 'మోకాళ్లను మృదువుగా వంచి నడుము నుండి ముందుకు వంగే భంగిమ.',
        hi: 'घुटनों को हल्का मोड़कर कूल्हों से आगे झुकने की मुद्रा।',
      },
      why: {
        en: 'Increases fresh oxygenated blood flow to the brain.',
        te: 'మెదడుకు తాజా ఆక్సిజన్ యుక్త రక్త ప్రసరణను పెంచుతుంది.',
        hi: 'मस्तिष्क में ताज़े ऑक्सीजन युक्त रक्त का प्रवाह बढ़ाता है।',
      },
      how: {
        en: 'Hold 20–30 seconds.',
        te: '20–30 సెకన్లు ఉండండి.',
        hi: '20–30 सेकंड रुकें।',
      },
      precautions: {
        en: 'Rise slowly; avoid with uncontrolled high BP or vertigo.',
        te: 'నెమ్మదిగా పైకి లేవండి; అనియంత్రిత అధిక బీపీ లేదా తల తిరిగే సమస్య ఉంటే నివారించండి.',
        hi: 'धीरे-धीरे उठें; अनियंत्रित उच्च बीपी या चक्कर आने पर न करें।',
      },
    },
    {
      name: {
        en: '3) Trataka (Candle / Dot Gazing — Kriya)',
        te: '3) త్రాటకం (దీపం / బిందు వీక్షణ క్రియ)',
        hi: '3) त्राटक (ज्योति / बिंदु दर्शन क्रिया)',
      },
      diagram: 'sukhasana',
      what: {
        en: 'Gazing steadily at a single point or candle flame at eye level without blinking until eyes water slightly, then closing eyes to visualize the afterimage.',
        te: 'కంటి స్థాయిలో ఉన్న ఒక బిందువు లేదా దీపాన్ని రెప్పవేయకుండా చూసి, కళ్లలో తేమ వచ్చిన తర్వాత కళ్లు మూసుకుని ఆ ప్రతిబింబాన్ని అంతర్గతంగా గమనించడం.',
        hi: 'आँखों के स्तर पर स्थित बिंदु या ज्योति को बिना पलक झपकाए देखना और फिर आँखें बंद कर उसके प्रकाश की अनुभूति करना।',
      },
      why: {
        en: 'Classical yogic practice for sharp memory and laser concentration.',
        te: 'తీక్షణమైన జ్ఞాపకశక్తి మరియు అచంచల ఏకాగ్రతకు శాస్త్రీయ యోగ క్రియ.',
        hi: 'तीक्ष्ण स्मरण शक्ति और अडिग एकाग्रता के लिए शास्त्रीय योग क्रिया।',
      },
      how: {
        en: '3–5 minutes in a calm, draft-free room.',
        te: 'గాలి తగలని ప్రశాంత గదిలో 3–5 నిమిషాలు.',
        hi: 'हवा-रहित शांत कमरे में 3–5 मिनट।',
      },
      precautions: {
        en: 'Avoid if you have glaucoma, severe dry eyes, or epilepsy.',
        te: 'గ్లాకోమా, తీవ్ర పొడి కళ్లు లేదా మూర్ఛ సమస్య ఉన్నవారు నివారించండి.',
        hi: 'ग्लूकोमा, गंभीर सूखी आँखें अथवा मिर्गी होने पर न करें।',
      },
    },
  ],
  step5Relaxation: {
    en: '10-minute Yoga Nidra or Shavasana to consolidate learning and calm mental fatigue.',
    te: 'నేర్చుకున్న విషయాలు స్థిరపడటానికి మరియు మానసిక అలసట తగ్గడానికి 10 నిమిషాల యోగ నిద్ర లేదా శవాసనం సాధన చేయండి.',
    hi: 'सीखे गए ज्ञान के एकीकरण और मानसिक थकान मुक्ति हेतु 10 मिनट योग निद्रा या शवासन करें।',
  },
  step5LifestyleTips: {
    en: [
      'Study or work in 45-minute focused blocks with 5-minute breathing breaks.',
      'Include brain-nourishing foods (walnuts, soaked almonds, pumpkin seeds, Brahmi/gotu kola, berries).',
      'Prioritize deep, uninterrupted sleep for memory consolidation.',
    ],
    te: [
      '45 నిమిషాల ఏకాగ్ర అధ్యయనం తర్వాత 5 నిమిషాల శ్వాస విరామం తీసుకోండి.',
      'వాల్‌నట్స్, నానబెట్టిన బాదం, గుమ్మడి గింజలు, బ్రాహ్మీ మరియు బెర్రీల వంటి మెదడుకు బలాన్నిచ్చే ఆహారాలు తీసుకోండి.',
      'జ్ఞాపకశక్తి స్థిరపడటానికి గాఢ, నిరంతర నిద్రకు ప్రాధాన్యత ఇవ్వండి.',
    ],
    hi: [
      '45 मिनट के एकाग्र अध्ययन के बाद 5 मिनट का श्वसन विराम लें।',
      'अखरोट, भिगोए बादाम, कद्दू के बीज, ब्राह्मी एवं बेरीज़ जैसे मस्तिष्क-पोषक आहार शामिल करें।',
      'स्मृति सुदृढ़ीकरण हेतु गहरी व पर्याप्त नींद को प्राथमिकता दें।',
    ],
  },
};

const WEIGHT_LOSS_YOGA_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Sustainable weight management through yoga combines dynamic calorie-burning sequences, metabolic thyroid/digestive stimulation, and cortisol reduction—helping curb stress eating while building lean muscle tone.',
    te: 'యోగ ద్వారా స్థిరమైన బరువు నిర్వహణలో క్యాలరీలు కరిగించే గతిశీల క్రమాలు, థైరాయిడ్/జీర్ణ జీవక్రియ ఉద్దీపన మరియు కార్టిసాల్ తగ్గింపు కలుస్తాయి. ఇది ఒత్తిడి వల్ల ఎక్కువగా తినడాన్ని నియంత్రిస్తూ సన్నని కండర బలాన్ని నిర్మిస్తుంది.',
    hi: 'योग द्वारा स्थायी वज़न प्रबंधन में गतिशील कैलोरी-बर्निंग क्रम, थायरॉइड व पाचन चयापचय उत्तेजना तथा कोर्टिसोल में कमी सम्मिलित होती है—जो तनाव के कारण अधिक खाने की आदत कम करते हुए सुडौल मांसपेशियाँ बनाती है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: 'Kapalbhati (Frontal Brain Cleansing Breath)',
        te: 'కపాలభాతి (మస్తిష్క శుద్ధి శ్వాస)',
        hi: 'कपालभाति (मस्तिष्क शुद्धि श्वास)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Passive inhalation with brisk, rhythmic abdominal exhalations.',
        te: 'సహజమైన ఉచ్ఛ్వాసంతో పాటు వేగవంతమైన, లయబద్ధమైన ఉదర నిచ్ఛ్వాసాలు.',
        hi: 'सहज श्वास-प्रवेश के साथ तेज़ एवं लयबद्ध उदर रेचन।',
      },
      why: {
        en: 'Ignites digestive fire (Agni), stimulates abdominal metabolism, and tones core muscles.',
        te: 'జీర్ణాగ్నిని ప్రజ్వలింపజేస్తుంది, ఉదర జీవక్రియను ప్రేరేపిస్తుంది మరియు కోర్ కండరాలను బలపరుస్తుంది.',
        hi: 'जठराग्नि को प्रज्वलित करता है, उदर चयापचय बढ़ाता है एवं कोर मांसपेशियों को सुडौल बनाता है।',
      },
      how: {
        en: '40–50 strokes per round for 3 rounds on an empty stomach.',
        te: 'ఖాళీ కడుపుతో ఒక్కో రౌండ్‌కు 40–50 స్ట్రోక్స్ చొప్పున 3 రౌండ్లు చేయండి.',
        hi: 'खाली पेट प्रति चक्र 40–50 स्ट्रोक के 3 चक्र करें।',
      },
      when: {
        en: 'Early morning on an empty stomach before asanas.',
        te: 'ఉదయం ఖాళీ కడుపుతో ఆసనాలకు ముందు.',
        hi: 'प्रातः खाली पेट आसनों से पूर्व।',
      },
      whoAndPrecautions: {
        en: 'Avoid with high BP, heart issues, hernia, pregnancy, or menstruation.',
        te: 'అధిక రక్తపోటు, గుండె సమస్యలు, హెర్నియా, గర్భధారణ లేదా రుతుస్రావ సమయంలో చేయకూడదు.',
        hi: 'उच्च रक्तचाप, हृदय रोग, हर्निया, गर्भावस्था या मासिक धर्म में वर्जित।',
      },
    },
    {
      name: {
        en: 'Surya Bhedana (Right Nostril Breathing)',
        te: 'సూర్య భేదన (కుడి నాసికా శ్వాస)',
        hi: 'सूर्य भेदन (दाएँ नथुने का श्वास)',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Inhaling exclusively through the right nostril (Pingala Nadi) and exhaling through the left.',
        te: 'కుడి నాసికా రంధ్రం (పింగళ నాడి) ద్వారానే శ్వాస తీసుకుని ఎడమ నాసికా రంధ్రం ద్వారా వదలడం.',
        hi: 'केवल दाएँ नथुने (पिंगला नाड़ी) से श्वास लेकर बाएँ से छोड़ना।',
      },
      why: {
        en: 'Increases metabolic heat and energy expenditure.',
        te: 'జీవక్రియ ఉష్ణాన్ని మరియు శక్తి వ్యయాన్ని పెంచుతుంది.',
        hi: 'चयापचय ऊष्मा और ऊर्जा व्यय को बढ़ाता है।',
      },
      how: {
        en: '8–10 slow rounds in the morning.',
        te: 'ఉదయం 8–10 నెమ్మదైన రౌండ్లు చేయండి.',
        hi: 'सुबह 8–10 धीमे चक्र करें।',
      },
      when: {
        en: 'Cool morning hours on an empty stomach.',
        te: 'చల్లని ఉదయపు వేళలో ఖాళీ కడుపుతో.',
        hi: 'सुबह के शांत समय में खाली पेट।',
      },
      whoAndPrecautions: {
        en: 'Avoid in summer heat, high BP, or hyperthyroidism.',
        te: 'వేసవి ఎండలో, అధిక రక్తపోటు లేదా హైపర్‌థైరాయిడిజం ఉన్నవారు నివారించండి.',
        hi: 'गर्म मौसम, उच्च रक्तचाप या हाइपरथायरॉइडिज़्म में न करें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: 'Surya Mudra (Weight & Metabolism Mudra)',
        te: 'సూర్య ముద్ర (బరువు & జీవక్రియ ముద్ర)',
        hi: 'सूर्य मुद्रा (वज़न एवं चयापचय मुद्रा)',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Ring finger folded to touch the base of the thumb, pressed gently by the thumb while other fingers stay straight.',
        te: 'ఉంగరపు వేలును మడిచి బొటనవేలు మూలానికి తాకించి బొటనవేలితో సున్నితంగా నొక్కండి; మిగిలిన వేళ్లు నిటారుగా ఉంచండి.',
        hi: 'अनामिका उंगली को अंगूठे के आधार पर मोड़कर अंगूठे से हल्के से दबाएँ; बाकी उंगलियाँ सीधी रखें।',
      },
      why: {
        en: 'Stimulates the fire element (Agni) to support healthy fat metabolism and sluggish digestion.',
        te: 'అగ్ని తత్వాన్ని ప్రేరేపించి ఆరోగ్యకరమైన కొవ్వు జీవక్రియ మరియు మందగించిన జీర్ణక్రియకు తోడ్పడుతుంది.',
        hi: 'अग्नि तत्व को सक्रिय कर स्वस्थ वसा चयापचय और सुस्त पाचन को सुधारती है।',
      },
      how: {
        en: 'Hold steadily on both hands with a straight spine and calm breathing.',
        te: 'వెన్నెముక నిటారుగా ఉంచి రెండు చేతులతో ప్రశాంత శ్వాసతో ఈ ముద్రను పట్టుకోండి.',
        hi: 'रीढ़ सीधी रखकर दोनों हाथों से शांत श्वास के साथ धारण करें।',
      },
      duration: {
        en: '15 minutes morning and evening.',
        te: 'ఉదయం మరియు సాయంత్రం 15 నిమిషాలు.',
        hi: 'सुबह और शाम 15–15 मिनट।',
      },
      precautions: {
        en: 'Drink adequate water; avoid if underweight or experiencing excess body heat.',
        te: 'తగినంత నీరు త్రాగండి; తక్కువ బరువు లేదా అధిక శరీర ఉష్ణం ఉన్నవారు నివారించండి.',
        hi: 'पर्याप्त पानी पिएँ; कम वज़न या अधिक शारीरिक गर्मी में न करें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: 'Surya Namaskara (Dynamic Sun Salutation Flow)',
        te: 'సూర్య నమస్కారాలు (గతిశీల క్రమం)',
        hi: 'सूर्य नमस्कार (गतिशील क्रम)',
      },
      diagram: 'default-asana',
      what: {
        en: '12-posture continuous flow synchronized with breath.',
        te: 'శ్వాసతో సమన్వయం చేస్తూ చేసే 12 ఆసనాల నిరంతర క్రమం.',
        hi: 'श्वास के साथ तालमेल में किया जाने वाला 12 आसनों का निरंतर प्रवाह।',
      },
      why: {
        en: 'Engages every major muscle group and elevates heart rate safely.',
        te: 'ప్రతి ప్రధాన కండర సమూహాన్ని చురుకుగా ఉంచి హృదయ స్పందనను సురక్షితంగా పెంచుతుంది.',
        hi: 'सभी प्रमुख मांसपेशियों को सक्रिय करता है और हृदय गति को सुरक्षित रूप से बढ़ाता है।',
      },
      how: {
        en: '6–12 rounds at a steady pace.',
        te: 'స్థిరమైన వేగంతో 6–12 రౌండ్లు చేయండి.',
        hi: 'स्थिर गति से 6–12 चक्र करें।',
      },
      precautions: {
        en: 'Modify jump-backs with step-backs if wrists or knees are sensitive.',
        te: 'మణికట్లు లేదా మోకాళ్లు సున్నితంగా ఉంటే దూకడానికి బదులు మెల్లగా అడుగు వెనక్కి వేయండి.',
        hi: 'कलाई या घुटनों में संवेदनशीलता हो तो कूदने के बजाय कदम पीछे रखें।',
      },
    },
    {
      name: {
        en: 'Utkatasana (Chair Pose) & Phalakasana (Plank Pose)',
        te: 'ఉత్కటాసనం (కుర్చీ ఆసనం) & ఫలకాసనం (ప్లాంక్)',
        hi: 'उत्कटासन (चेयर पोज़) एवं फलकासन (प्लैंक पोज़)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Isometric lower-body and core endurance holds.',
        te: 'కాళ్లు మరియు కోర్ కండరాల స్థిర బల సాధన ఆసనాలు.',
        hi: 'निचले शरीर और कोर की सहनशक्ति बढ़ाने वाले स्थिर आसन।',
      },
      why: {
        en: 'Builds large-muscle metabolic demand in thighs, glutes, and abdominals.',
        te: 'తొడలు, పిరుదులు మరియు పొట్ట కండరాలలో జీవక్రియ డిమాండ్‌ను పెంచుతుంది.',
        hi: 'जांघों, ग्लूट्स और पेट की बड़ी मांसपेशियों में चयापचय सक्रियता बढ़ाता है।',
      },
      how: {
        en: 'Hold 20–30 seconds each, 3 rounds.',
        te: 'ఒక్కో ఆసనాన్ని 20–30 సెకన్లు చొప్పున 3 రౌండ్లు నిలపండి.',
        hi: 'प्रत्येक को 20–30 सेकंड तक 3 चक्रों में रोकें।',
      },
      precautions: {
        en: 'Keep knees behind toes in Chair Pose and avoid sagging hips in Plank.',
        te: 'ఉత్కటాసనంలో మోకాళ్లను కాలి వేళ్ల వెనుక ఉంచండి; ప్లాంక్‌లో నడుమును కిందకు వంచకండి.',
        hi: 'उत्कटासन में घुटने पंजों से पीछे रखें और प्लैंक में कमर न झुकने दें।',
      },
    },
    {
      name: {
        en: 'Naukasana (Boat Pose)',
        te: 'నౌకాసనం (పడవ ఆసనం)',
        hi: 'नौकासन (बोट पोज़)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Balancing on sitting bones with torso and legs lifted in a V-shape.',
        te: 'పిరుదుల ఎముకలపై సమతుల్యంగా ఉంటూ మొండెం మరియు కాళ్లను V ఆకారంలో ఎత్తడం.',
        hi: 'नितंबों पर संतुलन बनाते हुए धड़ और पैरों को V आकार में उठाना।',
      },
      why: {
        en: 'Targets deep abdominal muscles and core stamina.',
        te: 'లోతైన ఉదర కండరాలను మరియు కోర్ సహనశక్తిని లక్ష్యంగా చేసుకుంటుంది.',
        hi: 'गहरी उदर मांसपेशियों और कोर की सहनशक्ति को सुदृढ़ करता है।',
      },
      how: {
        en: 'Hold 15–20 seconds, 3 rounds.',
        te: '15–20 సెకన్లు చొప్పున 3 రౌండ్లు నిలపండి.',
        hi: '15–20 सेकंड तक 3 चक्र करें।',
      },
      precautions: {
        en: 'Support hands behind thighs if lower back feels strained.',
        te: 'నడుములో ఒత్తిడి అనిపిస్తే చేతులతో తొడల వెనుక మద్దతు తీసుకోండి.',
        hi: 'कमर में खिंचाव महसूस हो तो हाथों से जांघों के पीछे सहारा दें।',
      },
    },
  ],
  step5Relaxation: {
    en: 'Practice 10-minute Shavasana to lower post-workout cortisol and support metabolic recovery.',
    te: 'వ్యాయామం తర్వాత కార్టిసాల్‌ను తగ్గించి జీవక్రియ పునరుద్ధరణకు తోడ్పడటానికి 10 నిమిషాలు శవాసనం చేయండి.',
    hi: 'अभ्यास के बाद कोर्टिसोल कम करने और चयापचय पुनर्प्राप्ति के लिए 10 मिनट शवासन करें।',
  },
  step5LifestyleTips: {
    en: [
      'Pair daily yoga with a balanced whole-food calorie deficit.',
      'Prioritize high protein and fiber intake at every meal to curb cravings.',
      'Drink 2.5–3 liters of water daily and avoid late-night heavy meals.',
    ],
    te: [
      'రోజువారీ యోగను సమతుల్య సంపూర్ణ ఆహార క్యాలరీ నియంత్రణతో జత చేయండి.',
      'ఆకలి కోరికలను తగ్గించడానికి ప్రతి భోజనంలో తగినంత ప్రోటీన్ మరియు ఫైబర్ తీసుకోండి.',
      'రోజుకు 2.5–3 లీటర్ల నీరు త్రాగండి మరియు రాత్రిపూట ఆలస్యంగా బరువైన భోజనాన్ని నివారించండి.',
    ],
    hi: [
      'दैनिक योग को संतुलित संपूर्ण आहार और मध्यम कैलोरी नियंत्रण के साथ जोड़ें।',
      'बार-बार भूख रोकने के लिए हर भोजन में प्रोटीन और फाइबर को प्राथमिकता दें।',
      'प्रतिदिन 2.5–3 लीटर पानी पिएँ और देर रात भारी भोजन से बचें।',
    ],
  },
};

const BODY_TONING_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Targeted body-sculpting yoga uses isometric holds, controlled eccentric transitions, and core-integrated balances to strengthen and tone the rectus/transverse abdominis, quadriceps/hamstrings, and deltoid/scapular stabilizers without heavy joint impact.',
    te: 'లక్ష్యిత బాడీ-స్కల్ప్టింగ్ యోగ స్థిరమైన హోల్డ్స్, నియంత్రిత మార్పులు మరియు కోర్ సమతుల్య భంగిమలతో కీళ్లపై అధిక భారం లేకుండా పొట్ట, తొడలు మరియు భుజాల కండరాలను బలంగా, సుడౌల్‌గా మారుస్తుంది.',
    hi: 'लक्षित बॉडी-टोनिंग योग स्थिर होल्ड, नियंत्रित संक्रमण और कोर-संतुलन द्वारा जोड़ों पर बिना अधिक दबाव डाले पेट, जांघों तथा कंधों की मांसपेशियों को मज़बूत व सुडौल बनाता है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: 'Ujjayi Pranayama (Victorious Breath)',
        te: 'ఉజ్జాయి ప్రాణాయామం (విజయ శ్వాస)',
        hi: 'उज्जायी प्राणायाम (विजयी श्वास)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Controlled throat-constricted nasal breath.',
        te: 'గొంతును సున్నితంగా సంకోచించి ముక్కు ద్వారా తీసుకునే నియంత్రిత శ్వాస.',
        hi: 'गले को हल्का संकुचित करके नाक से ली जाने वाली नियंत्रित श्वास।',
      },
      why: {
        en: 'Sustains core engagement (Uddiyana Bandha) and muscular endurance during isometric holds.',
        te: 'స్థిర ఆసనాల సమయంలో కోర్ బలాన్ని (ఉడ్డియాన బంధం) మరియు కండరాల సహనశక్తిని నిలుపుతుంది.',
        hi: 'स्थिर आसनों में कोर सक्रियता (उड्डियान बंध) और मांसपेशी सहनशक्ति बनाए रखता है।',
      },
      how: {
        en: 'Maintain continuously throughout toning postures.',
        te: 'టోనింగ్ ఆసనాలంతటా ఈ శ్వాసను నిరంతరం కొనసాగించండి.',
        hi: 'टोनिंग आसनों के दौरान इसे निरंतर बनाए रखें।',
      },
      when: {
        en: 'During strength and toning sequences.',
        te: 'బలం మరియు టోనింగ్ సాధన సమయంలో.',
        hi: 'शक्ति एवं टोनिंग अभ्यास के दौरान।',
      },
      whoAndPrecautions: {
        en: 'Safe for most practitioners; keep throat soft without harsh strain.',
        te: 'చాలా మందికి సురక్షితం; గొంతుపై కఠిన ఒత్తిడి లేకుండా మృదువుగా చేయండి.',
        hi: 'अधिकांश लोगों के लिए सुरक्षित; गले पर कठोर तनाव न डालें।',
      },
    },
    {
      name: {
        en: 'Bhastrika (Gentle Bellows Breath)',
        te: 'భస్త్రిక (సౌమ్య శ్వాస)',
        hi: 'भस्त्रिका (सौम्य धौंकनी श्वास)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Crisp, equal inhales and exhales.',
        te: 'సమానమైన, స్పష్టమైన ఉచ్ఛ్వాస మరియు నిచ్ఛ్వాసాలు.',
        hi: 'समान एवं स्पष्ट श्वास-प्रवेश और रेचन।',
      },
      why: {
        en: 'Oxygenates working muscles prior to strength holds.',
        te: 'బల సాధన ఆసనాలకు ముందు కండరాలకు తగినంత ఆక్సిజన్‌ను అందిస్తుంది.',
        hi: 'शक्ति होल्ड से पहले कार्यरत मांसपेशियों को ऑक्सीजन देता है।',
      },
      how: {
        en: '15 rounds before practice.',
        te: 'సాధనకు ముందు 15 రౌండ్లు చేయండి.',
        hi: 'अभ्यास से पूर्व 15 चक्र करें।',
      },
      when: {
        en: 'At the start of your toning routine on an empty stomach.',
        te: 'ఖాళీ కడుపుతో టోనింగ్ సాధన ప్రారంభంలో.',
        hi: 'खाली पेट टोनिंग अभ्यास की शुरुआत में।',
      },
      whoAndPrecautions: {
        en: 'Avoid with high BP or dizziness.',
        te: 'అధిక రక్తపోటు లేదా తలతిరగడం ఉన్నవారు నివారించండి.',
        hi: 'उच्च रक्तचाप या चक्कर आने की स्थिति में न करें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: 'Rudra Mudra',
        te: 'రుద్ర ముద్ర',
        hi: 'रुद्र मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Tips of thumb, index, and ring fingers touch together.',
        te: 'బొటనవేలు, చూపుడువేలు మరియు ఉంగరపు వేలు చివరలను ఒకదానికొకటి తాకించండి.',
        hi: 'अंगूठे, तर्जनी और अनामिका उंगली के अग्रभाग को आपस में मिलाएँ।',
      },
      why: {
        en: 'Directs focused strength and stability to the solar plexus (core center).',
        te: 'సౌరమండల కేంద్రానికి (కోర్ భాగానికి) ఏకాగ్ర శక్తిని మరియు స్థిరత్వాన్ని అందిస్తుంది.',
        hi: 'मणिपुर चक्र (कोर केंद्र) में केंद्रित शक्ति एवं स्थिरता का संचार करती है।',
      },
      how: {
        en: 'Sit upright with palms resting upward on thighs.',
        te: 'నిటారుగా కూర్చుని అరచేతులను తొడలపై పైకి ఉండేలా ఉంచండి.',
        hi: 'सीधे बैठकर हथेलियाँ जांघों पर ऊपर की ओर रखें।',
      },
      duration: {
        en: '10 minutes before practice.',
        te: 'సాధనకు ముందు 10 నిమిషాలు.',
        hi: 'अभ्यास से पूर्व 10 मिनट।',
      },
      precautions: {
        en: 'Release gently if hands feel tense or numb.',
        te: 'చేతులలో బిగుతు లేదా తిమ్మిరి అనిపిస్తే మెల్లగా వదలండి.',
        hi: 'हाथों में खिंचाव या सुन्नपन हो तो धीरे से छोड़ दें।',
      },
    },
    {
      name: {
        en: 'Prithvi Mudra',
        te: 'పృథ్వీ ముద్ర',
        hi: 'पृथ्वी मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Ring fingertip touches thumb tip.',
        te: 'ఉంగరపు వేలు చివరను బొటనవేలు చివరకు తాకించండి.',
        hi: 'अनामिका के अग्रभाग को अंगूठे के अग्रभाग से स्पर्श कराएँ।',
      },
      why: {
        en: 'Supports muscular tissue nourishment and physical steadiness.',
        te: 'కండర కణజాల పోషణకు మరియు శారీరక స్థిరత్వానికి తోడ్పడుతుంది.',
        hi: 'मांसपेशीय ऊतकों के पोषण और शारीरिक स्थिरता में सहायक है।',
      },
      how: {
        en: 'Keep other three fingers straight and relaxed.',
        te: 'మిగిలిన మూడు వేళ్లను నిటారుగా మరియు ప్రశాంతంగా ఉంచండి.',
        hi: 'बाकी तीन उंगलियों को सीधा और शिथिल रखें।',
      },
      duration: {
        en: '10 minutes daily.',
        te: 'రోజుకు 10 నిమిషాలు.',
        hi: 'प्रतिदिन 10 मिनट।',
      },
      precautions: {
        en: 'Apply light touch only; no heavy pressure needed.',
        te: 'సున్నితమైన స్పర్శ చాలు; ఎక్కువ ఒత్తిడి అవసరం లేదు.',
        hi: 'केवल हल्का स्पर्श रखें; अधिक दबाव न डालें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: 'For Belly (Core): Kumbhakasana to Vasisthasana & Naukasana',
        te: 'పొట్ట (కోర్) కోసం: కుంభకాసనం, వసిష్ఠాసనం & నౌకాసనం',
        hi: 'पेट (कोर) हेतु: कुंभकासन, वसिष्ठासन एवं नौकासन',
      },
      diagram: 'default-asana',
      what: {
        en: 'Isometric front plank, side plank, and Boat Pose core holds.',
        te: 'ముందు ప్లాంక్, సైడ్ ప్లాంక్ మరియు నౌకాసన స్థిర కోర్ హోల్డ్స్.',
        hi: 'फ्रंट प्लैंक, साइड प्लैंक और नौकासन के स्थिर कोर होल्ड।',
      },
      why: {
        en: 'Tightens the entire front, oblique, and deep abdominal corset.',
        te: 'ముందు, పక్క మరియు లోతైన పొట్ట కండరాలను పూర్తిగా బిగుతుగా చేస్తుంది.',
        hi: 'संपूर्ण अग्र, तिरछी एवं गहरी उदर मांसपेशियों को सुडौल बनाता है।',
      },
      how: {
        en: 'Hold 20–30 seconds per side, 3 rounds.',
        te: 'ఒక్కో వైపు 20–30 సెకన్లు చొప్పున 3 రౌండ్లు నిలపండి.',
        hi: 'प्रत्येक ओर 20–30 सेकंड तक 3 चक्र करें।',
      },
      precautions: {
        en: 'Drop bottom knee in Side Plank if wrist or balance feels unstable.',
        te: 'మణికట్టు లేదా సమతుల్యత అసౌకర్యంగా ఉంటే సైడ్ ప్లాంక్‌లో కింది మోకాలు నేలపై ఉంచండి.',
        hi: 'संतुलन या कलाई में असुविधा हो तो साइड प्लैंक में निचला घुटना ज़मीन पर टिकाएँ।',
      },
    },
    {
      name: {
        en: 'For Thighs & Glutes: Virabhadrasana II & Utkata Konasana',
        te: 'తొడలు & పిరుదుల కోసం: వీరభద్రాసనం II & ఉత్కట కోణాసనం',
        hi: 'जांघों व ग्लूट्स हेतु: वीरभद्रासन II एवं उत्कट कोणासन',
      },
      diagram: 'default-asana',
      what: {
        en: 'Wide-legged deep knee-bent Warrior II and Goddess Squat stances.',
        te: 'కాళ్లను వెడల్పుగా పెట్టి మోకాళ్లను వంచి చేసే వీరభద్రాసనం II మరియు దేవీ స్క్వాట్ భంగిమలు.',
        hi: 'चौड़े पैरों के साथ घुटने मोड़कर किए जाने वाले वीरभद्रासन II व गॉडेस स्क्वाट।',
      },
      why: {
        en: 'Sculpts inner thighs, quadriceps, and glutes.',
        te: 'లోపలి తొడలు, ముందు తొడలు మరియు పిరుదుల కండరాలను సుందరంగా తీర్చిదిద్దుతుంది.',
        hi: 'भीतरी जांघों, क्वाड्रिसेप्स और ग्लूट्स को सुडौल बनाता है।',
      },
      how: {
        en: 'Hold 30 seconds each, 3 rounds.',
        te: 'ఒక్కో భంగిమను 30 సెకన్లు చొప్పున 3 రౌండ్లు నిలపండి.',
        hi: 'प्रत्येक आसन 30 सेकंड तक 3 चक्रों में करें।',
      },
      precautions: {
        en: 'Keep knees tracking directly over second toes.',
        te: 'మోకాళ్లు ఎప్పుడూ రెండవ కాలి వేలికి నేరుగా ఉండేలా చూసుకోండి.',
        hi: 'घुटनों को सीधे दूसरे पैर की उंगली की सीध में रखें।',
      },
    },
    {
      name: {
        en: 'For Shoulders & Arms: Adho Mukha Svanasana to Chaturanga / Dolphin Plank',
        te: 'భుజాలు & చేతుల కోసం: అధోముఖ శ్వానాసనం నుండి చతురంగ / డాల్ఫిన్ ప్లాంక్',
        hi: 'कंधों व भुजाओं हेतु: अधोमुख श्वानासन से चतुरंग / डॉल्फ़िन प्लैंक',
      },
      diagram: 'default-asana',
      what: {
        en: 'Weight-bearing upper-body holds on palms or forearms.',
        te: 'అరచేతులు లేదా మోచేతులపై శరీర బరువును మోస్తూ చేసే పైభాగ కండర హోల్డ్స్.',
        hi: 'हथेलियों या अग्रबाहुओं पर शरीर का भार सँभालते हुए ऊपरी शरीर के होल्ड।',
      },
      why: {
        en: 'Tones deltoids, triceps, and upper-back posture muscles.',
        te: 'భుజాలు, చేతుల వెనుక భాగం మరియు పై వీపు భంగిమ కండరాలను బలపరుస్తుంది.',
        hi: 'डेल्टॉइड्स, ट्राइसेप्स और ऊपरी पीठ की मांसपेशियों को टोन करता है।',
      },
      how: {
        en: 'Hold 5 breaths, 3 rounds.',
        te: '5 శ్వాసలు చొప్పున 3 రౌండ్లు నిలపండి.',
        hi: '5 श्वासों तक 3 चक्र करें।',
      },
      precautions: {
        en: 'Avoid with acute shoulder impingement or wrist injury.',
        te: 'తీవ్ర భుజ నొప్పి లేదా మణికట్టు గాయం ఉన్నవారు నివారించండి.',
        hi: 'गंभीर कंधे के दर्द या कलाई की चोट में न करें।',
      },
    },
  ],
  step5Relaxation: {
    en: 'End with 10-minute Shavasana plus gentle supine twists to release tight hip flexors and shoulders.',
    te: 'తొడ కీళ్లు మరియు భుజాల బిగుతును వదలడానికి సౌమ్య సుపైన్ ట్విస్టులతో పాటు 10 నిమిషాల శవాసనం చేయండి.',
    hi: 'जकड़े हुए हिप फ्लेक्सर्स और कंधों को ढीला करने हेतु सौम्य सुपाइन ट्विस्ट और 10 मिनट शवासन करें।',
  },
  step5LifestyleTips: {
    en: [
      'Include adequate plant or dairy protein to support lean muscle recovery.',
      'Alternate strength-focused toning days with gentle stretching and mobility work.',
      'Prioritize consistent hydration and posture awareness throughout the day.',
    ],
    te: [
      'కండరాల పునరుద్ధరణకు సరిపడా మొక్కల లేదా పాల ఆధారిత ప్రోటీన్‌ను ఆహారంలో చేర్చండి.',
      'బల సాధన రోజులకు ప్రత్యామ్నాయంగా సౌమ్య స్ట్రెచింగ్ మరియు మొబిలిటీ సాధన చేయండి.',
      'రోజంతా తగినంత నీరు త్రాగుతూ సరియైన శరీర భంగిమపై శ్రద్ధ ఉంచండి.',
    ],
    hi: [
      'मांसपेशियों की रिकवरी के लिए पर्याप्त प्लांट या डेयरी प्रोटीन शामिल करें।',
      'शक्ति-आधारित टोनिंग दिनों के बीच सौम्य स्ट्रेचिंग व मोबिलिटी का दिन रखें।',
      'दिनभर पर्याप्त जल सेवन और सही शारीरिक मुद्रा बनाए रखें।',
    ],
  },
};

const PRENATAL_YOGA_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Tailored safely for expecting mothers (with obstetrician clearance), Prenatal Yoga eases lower-back and pelvic pressure, improves circulation, reduces pregnancy anxiety, and builds pelvic-floor elasticity and breath stamina for childbirth.',
    te: 'వైద్యుల అనుమతితో గర్భిణీ స్త్రీలకు సురక్షితంగా రూపొందించిన ప్రీనేటల్ యోగ నడుము మరియు కటి ఒత్తిడిని తగ్గిస్తుంది, రక్త ప్రసరణను మెరుగుపరుస్తుంది, ఆందోళనను తగ్గించి ప్రసవానికి అవసరమైన శ్వాస శక్తి మరియు కటి సాగుబాటును పెంచుతుంది.',
    hi: 'चिकित्सक की अनुमति से गर्भवती माताओं के लिए सुरक्षित रूप से तैयार प्रीनेटल योग कमर व श्रोणि के दबाव को कम करता है, रक्त संचार सुधारता है, चिंता घटाता है और प्रसव हेतु श्रोणि-तल लचीलापन व श्वास सहनशक्ति बढ़ाता है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: 'Dirga Pranayama (Gentle Three-Part Breath)',
        te: 'దీర్ఘ ప్రాణాయామం (సౌమ్య త్రి-భాగ శ్వాస)',
        hi: 'दीर्घ प्राणायाम (सौम्य त्रि-भाग श्वास)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Slow, unforced expansion of belly and side ribs.',
        te: 'బలవంతం లేకుండా నెమ్మదిగా పొట్ట మరియు పక్కటెముకలను విస్తరిస్తూ చేసే శ్వాస.',
        hi: 'बिना किसी ज़ोर के पेट और पसलियों का धीमा, सहज विस्तार।',
      },
      why: {
        en: 'Maximizes oxygen delivery for mother and baby and calms nervous tension.',
        te: 'తల్లి మరియు బిడ్డకు గరిష్ట ఆక్సిజన్ సరఫరాను అందించి నాడీ ఒత్తిడిని ప్రశాంతపరుస్తుంది.',
        hi: 'माँ और शिशु को भरपूर ऑक्सीजन पहुँचाता है और मानसिक तनाव शांत करता है।',
      },
      how: {
        en: '5–8 minutes seated comfortably on a cushion.',
        te: 'కుషన్‌పై హాయిగా కూర్చుని 5–8 నిమిషాలు సాధన చేయండి.',
        hi: 'कुशन पर आराम से बैठकर 5–8 मिनट अभ्यास करें।',
      },
      when: {
        en: 'Morning or evening whenever seated calmly.',
        te: 'ఉదయం లేదా సాయంత్రం ప్రశాంతంగా కూర్చున్నప్పుడు.',
        hi: 'सुबह या शाम शांत समय में।',
      },
      whoAndPrecautions: {
        en: 'Keep breath soft and completely natural; never strain or hold breath.',
        te: 'శ్వాసను సహజంగా మరియు మృదువుగా ఉంచండి; ఎప్పుడూ బలవంతం చేయకండి లేదా ఆపకండి.',
        hi: 'श्वास को बिल्कुल सहज रखें; कभी ज़ोर न लगाएँ या न रोकें।',
      },
    },
    {
      name: {
        en: 'Nadi Shodhana & Bhramari (No Breath Retention)',
        te: 'నాడీ శోధన & భ్రామరీ (కుంభకం లేకుండా)',
        hi: 'नाड़ी शोधन एवं भ्रामरी (बिना कुंभक)',
      },
      diagram: 'bhramari',
      what: {
        en: 'Gentle alternate nostril breathing and humming bee breath.',
        te: 'సౌమ్య ప్రత్యామ్నాయ నాసికా శ్వాస మరియు ఝుంకార శ్వాస.',
        hi: 'सौम्य अनुलोम-विलोम और भ्रामरी गुंजन श्वास।',
      },
      why: {
        en: 'Relieves pregnancy insomnia, mood swings, and blood pressure fluctuations.',
        te: 'గర్భధారణ నిద్రలేమి, భావోద్వేగ మార్పులు మరియు రక్తపోటు హెచ్చుతగ్గులను తగ్గిస్తుంది.',
        hi: 'गर्भावस्था की अनिद्रा, मूड स्विंग और रक्तचाप के उतार-चढ़ाव को शांत करता है।',
      },
      how: {
        en: '5–7 minutes daily with zero breath retention.',
        te: 'శ్వాసను ఆపకుండా రోజుకు 5–7 నిమిషాలు చేయండి.',
        hi: 'बिना श्वास रोके प्रतिदिन 5–7 मिनट करें।',
      },
      when: {
        en: 'Evening or before bedtime for restful sleep.',
        te: 'హాయిగా నిద్రపట్టేందుకు సాయంత్రం లేదా నిద్రకు ముందు.',
        hi: 'सुखद नींद हेतु शाम या सोने से पहले।',
      },
      whoAndPrecautions: {
        en: 'Ensure obstetrician approval; avoid if feeling dizzy or short of breath.',
        te: 'వైద్యుల అనుమతి నిర్ధారించుకోండి; తలతిరగడం లేదా శ్వాసలో అసౌకర్యం ఉంటే ఆపండి.',
        hi: 'चिकित्सकीय अनुमति लें; चक्कर या सांस फूलने पर तुरंत रुकें।',
      },
    },
  ],
  step2ContraindicationNote: {
    en: 'Strict Contraindication Note: Strictly avoid Kapalbhati, Bhastrika, breath retention (Kumbhaka), and rapid breathing during pregnancy.',
    te: 'కఠిన హెచ్చరిక: గర్భధారణ సమయంలో కపాలభాతి, భస్త్రిక, శ్వాస నిలుపుదల (కుంభకం) మరియు వేగవంతమైన శ్వాసను పూర్తిగా నివారించండి.',
    hi: 'सख्त सावधानी: गर्भावस्था के दौरान कपालभाति, भस्त्रिका, श्वास रोकना (कुंभक) और तेज़ श्वास-प्रक्रिया से पूरी तरह बचें।',
  },
  step3Mudras: [
    {
      name: {
        en: 'Yoni Mudra (Gentle Pelvic Calm)',
        te: 'యోని ముద్ర (సౌమ్య కటి ప్రశాంతత)',
        hi: 'योनि मुद्रा (सौम्य श्रोणि शांति)',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Thumbs and index fingers joined softly in a downward-pointing triangle over the lower belly/lap.',
        te: 'బొటనవేళ్లు మరియు చూపుడువేళ్లను దిగువ పొట్ట/ఒడిపై కిందికి చూపే త్రికోణాకారంలో సున్నితంగా కలపండి.',
        hi: 'अंगूठे और तर्जनी उंगलियों को निचले पेट/गोद पर नीचे की ओर त्रिकोण बनाते हुए हल्के से मिलाएँ।',
      },
      why: {
        en: 'Fosters maternal bonding and pelvic relaxation.',
        te: 'మాతృ బంధాన్ని మరియు కటి భాగం విశ్రాంతిని పెంపొందిస్తుంది.',
        hi: 'मातृत्व जुड़ाव और श्रोणि विश्राम को बढ़ावा देती है।',
      },
      how: {
        en: 'Rest hands softly with relaxed shoulders and gentle breath awareness.',
        te: 'భుజాలను వదులు చేసి మృదువైన శ్వాస ధ్యాసతో చేతులను హాయిగా ఉంచండి.',
        hi: 'कंधे ढीले रखकर शांत श्वास के साथ हाथ आराम से टिकाएँ।',
      },
      duration: {
        en: '10 minutes daily.',
        te: 'రోజుకు 10 నిమిషాలు.',
        hi: 'प्रतिदिन 10 मिनट।',
      },
      precautions: {
        en: 'Avoid pressing against the abdomen; keep palms lightly resting.',
        te: 'పొట్టపై ఒత్తిడి పెట్టకండి; అరచేతులను సున్నితంగా ఉంచండి.',
        hi: 'पेट पर दबाव न डालें; हाथों को हल्के से रखें।',
      },
    },
    {
      name: {
        en: 'Gyan Mudra',
        te: 'జ్ఞాన ముద్ర',
        hi: 'ज्ञान मुद्रा',
      },
      diagram: 'gyan-mudra',
      what: {
        en: 'Index fingertip touches thumb tip.',
        te: 'చూపుడువేలు చివరను బొటనవేలు చివరకు తాకించండి.',
        hi: 'तर्जनी के अग्रभाग को अंगूठे के अग्रभाग से स्पर्श कराएँ।',
      },
      why: {
        en: 'Promotes emotional serenity.',
        te: 'భావోద్వేగ ప్రశాంతతను కలిగిస్తుంది.',
        hi: 'भावनात्मक शांति प्रदान करती है।',
      },
      how: {
        en: 'Sit supported against a wall or bolster while holding both hands gently.',
        te: 'గోడ లేదా బోల్స్టర్ ఆసరాతో కూర్చుని రెండు చేతులతో సున్నితంగా పట్టుకోండి.',
        hi: 'दीवार या तकिए के सहारे बैठकर दोनों हाथों से हल्के से धारण करें।',
      },
      duration: {
        en: '10 minutes.',
        te: '10 నిమిషాలు.',
        hi: '10 मिनट।',
      },
      precautions: {
        en: 'Safe for daily practice in all trimesters.',
        te: 'మూడు త్రైమాసికాలలోనూ రోజువారీ సాధనకు సురక్షితం.',
        hi: 'तीनों तिमाहियों में दैनिक अभ्यास हेतु सुरक्षित।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: 'Marjaryasana–Bitilasana (Gentle Cat-Cow)',
        te: 'మార్జార్యాసనం–బిటిలాసనం (సౌమ్య పిల్లి–ఆవు భంగిమ)',
        hi: 'मार्जारासन–बितिलासन (सौम्य कैट-काउ)',
      },
      diagram: 'cat-cow',
      what: {
        en: 'Hands-and-knees spinal mobility without deep belly drop.',
        te: 'పొట్టను ఎక్కువగా కిందికి వంచకుండా అరచేతులు మరియు మోకాళ్లపై వెన్నెముక కదలిక.',
        hi: 'पेट को अधिक नीचे झुकाए बिना हाथों व घुटनों के बल रीढ़ की सौम्य गतिशीलता।',
      },
      why: {
        en: 'Relieves lumbar pressure and encourages optimal fetal positioning.',
        te: 'నడుము ఒత్తిడిని తగ్గించి శిశువు సరియైన స్థితిలో ఉండటానికి తోడ్పడుతుంది.',
        hi: 'कमर का दबाव कम करता है और शिशु की सही स्थिति में सहायक होता है।',
      },
      how: {
        en: '6–8 slow rounds.',
        te: '6–8 నెమ్మదైన రౌండ్లు చేయండి.',
        hi: '6–8 धीमे चक्र करें।',
      },
      precautions: {
        en: 'Pad knees with a folded blanket and keep belly supported gently.',
        te: 'మోకాళ్ల కింద మడతపెట్టిన దుప్పటి ఉంచండి మరియు పొట్టకు సౌమ్య నియంత్రణ ఇవ్వండి.',
        hi: 'घुटनों के नीचे कंबल रखें और पेट को अधिक न लटकाएँ।',
      },
    },
    {
      name: {
        en: 'Baddha Konasana (Supported Butterfly Pose)',
        te: 'బద్ధ కోణాసనం (ఆసరాతో సీతాకోకచిలుక ఆసనం)',
        hi: 'बद्ध कोणासन (सहारे के साथ तितली आसन)',
      },
      diagram: 'sukhasana',
      what: {
        en: 'Sitting on a folded blanket with soles of feet together and cushions under knees.',
        te: 'మడతపెట్టిన దుప్పటిపై కూర్చుని పాదాల అడుగుభాగాలను కలిపి, మోకాళ్ల కింద కుషన్లు ఉంచడం.',
        hi: 'मुड़े हुए कंबल पर बैठकर तलवे मिलाएँ और घुटनों के नीचे तकिया रखें।',
      },
      why: {
        en: 'Gently opens hips and improves pelvic circulation.',
        te: 'తుంటి కీళ్లను సున్నితంగా తెరిచి కటి భాగంలో రక్త ప్రసరణను మెరుగుపరుస్తుంది.',
        hi: 'कूल्हों को हल्के से खोलता है और श्रोणि क्षेत्र में रक्त संचार सुधारता है।',
      },
      how: {
        en: 'Hold comfortably for 1–2 minutes.',
        te: '1–2 నిమిషాలు హాయిగా నిలపండి.',
        hi: '1–2 मिनट आराम से रोकें।',
      },
      precautions: {
        en: 'Always support knees with cushions to avoid ligament overstretching.',
        te: 'లిగమెంట్ల అధిక సాగుదలను నివారించడానికి మోకాళ్ల కింద తప్పనిసరిగా కుషన్లు ఉంచండి.',
        hi: 'अधिक खिंचाव से बचने के लिए घुटनों के नीचे हमेशा सहारा रखें।',
      },
    },
    {
      name: {
        en: 'Virabhadrasana II (Modified Warrior II — Chair/Wall Nearby)',
        te: 'వీరభద్రాసనం II (కుర్చీ/గోడ ఆసరాతో సవరించిన భంగిమ)',
        hi: 'वीरभद्रासन II (कुर्सी/दीवार के सहारे संशोधित रूप)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Wide-legged supportive stance near a chair or wall.',
        te: 'కుర్చీ లేదా గోడ దగ్గర వెడల్పుగా కాళ్లు పెట్టి చేసే ఆసరా భంగిమ.',
        hi: 'कुर्सी या दीवार के पास चौड़े पैरों वाली सहारायुक्त मुद्रा।',
      },
      why: {
        en: 'Strengthens legs and stamina for labor while easing pelvic heaviness.',
        te: 'కటి బరువును తగ్గిస్తూ ప్రసవానికి అవసరమైన కాళ్ల బలాన్ని మరియు సహనశక్తిని పెంచుతుంది.',
        hi: 'श्रोणि का भारीपन कम करते हुए प्रसव हेतु पैरों की शक्ति व सहनशक्ति बढ़ाता है।',
      },
      how: {
        en: 'Hold 15–20 seconds per side.',
        te: 'ఒక్కో వైపు 15–20 సెకన్లు నిలపండి.',
        hi: 'प्रत्येक ओर 15–20 सेकंड रोकें।',
      },
      precautions: {
        en: 'Use a shorter stance and keep one hand near wall/chair for balance.',
        te: 'సమతుల్యత కోసం కాళ్ల మధ్య దూరం తక్కువ ఉంచి ఒక చేతిని గోడ/కుర్చీ దగ్గర ఉంచండి.',
        hi: 'संतुलन के लिए दूरी सीमित रखें और एक हाथ दीवार या कुर्सी के पास रखें।',
      },
    },
  ],
  step4SafetyNote: {
    en: 'Strict Contraindication Note: Avoid lying flat on the back (supine) after the first trimester, deep closed twists, prone belly-down poses, inversions, and overstretching (due to relaxin hormone).',
    te: 'కఠిన హెచ్చరిక: మొదటి త్రైమాసికం తర్వాత వెల్లకిలా పడుకునే ఆసనాలు, లోతైన మలుపులు (ట్విస్టులు), బోర్లా పడుకునే ఆసనాలు, తలకిందులుగా చేసే ఆసనాలు మరియు అధిక సాగుదల (రిలాక్సిన్ హార్మోన్ కారణంగా) పూర్తిగా నివారించండి.',
    hi: 'सख्त सावधानी: पहली तिमाही के बाद पीठ के बल सीधे लेटना, गहरे बंद ट्विस्ट, पेट के बल वाले आसन, शीर्षासन जैसे उल्टे आसन और अधिक खिंचाव (रिलैक्सिन हार्मोन के कारण) से पूरी तरह बचें।',
  },
  step5Relaxation: {
    en: 'Practice 12–15 minute Parsva Shavasana (Left-Side-Lying Relaxation) with a pillow between the knees and under the head/belly.',
    te: 'మోకాళ్ల మధ్య మరియు తల/పొట్ట కింద దిండు ఉంచుకుని 12–15 నిమిషాలు పార్శ్వ శవాసనం (ఎడమ వైపు తిరిగి విశ్రాంతి) చేయండి.',
    hi: 'घुटनों के बीच तथा सिर/पेट के नीचे तकिया रखकर 12–15 मिनट पार्श्व शवासन (बाईं करवट विश्राम) करें।',
  },
  step5LifestyleTips: {
    en: [
      'Stay well hydrated throughout the day with water and natural fluids.',
      'Eat small, frequent, nutrient-dense meals to support maternal and fetal health.',
      'Always practice under obstetrician approval and prenatal-certified guidance.',
    ],
    te: [
      'రోజంతా నీరు మరియు సహజ ద్రవాలతో తగినంత హైడ్రేషన్ నిర్వహించండి.',
      'తల్లి మరియు శిశువు ఆరోగ్యం కోసం చిన్నచిన్న, పోషకాలతో నిండిన భోజనాలను సమయానికి తీసుకోండి.',
      'ఎల్లప్పుడూ వైద్యుల అనుమతి మరియు ప్రీనేటల్ ధృవీకరణ పొందిన శిక్షకుల మార్గదర్శనంలోనే సాధన చేయండి.',
    ],
    hi: [
      'दिनभर पानी व प्राकृतिक तरल पदार्थों से शरीर को हाइड्रेटेड रखें।',
      'माँ व शिशु के पोषण हेतु छोटे, पौष्टिक और संतुलित भोजन समय पर लें।',
      'हमेशा चिकित्सक की अनुमति एवं प्रमाणित प्रीनेटल प्रशिक्षक के मार्गदर्शन में अभ्यास करें।',
    ],
  },
};

const POSTNATAL_YOGA_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Practiced gently after postpartum medical clearance (typically 6 weeks after vaginal delivery or 8–12 weeks after C-section), Postnatal Yoga safely rehabilitates the pelvic floor, heals diastasis recti (abdominal separation), relieves nursing-related upper-back tension, and restores maternal energy.',
    te: 'ప్రసవానంతర వైద్య అనుమతి తర్వాత (సాధారణంగా సహజ ప్రసవం తర్వాత 6 వారాలు లేదా సిజేరియన్ తర్వాత 8–12 వారాలు) సౌమ్యంగా సాధన చేసే పోస్ట్‌నేటల్ యోగ కటి భాగాన్ని పునరుద్ధరిస్తుంది, ఉదర కండరాల విడదీతను నయం చేస్తుంది, పాలిచ్చే సమయంలో వచ్చే పై వీపు ఒత్తిడిని తగ్గించి మాతృ శక్తిని తిరిగి అందిస్తుంది.',
    hi: 'प्रसवोत्तर चिकित्सकीय अनुमति के बाद (सामान्य प्रसव के 6 सप्ताह या सी-सेक्शन के 8–12 सप्ताह बाद) सौम्य रूप से किया जाने वाला पोस्टनेटल योग श्रोणि-तल को सुरक्षित रूप से मज़बूत करता है, डायस्टेसिस रेक्टी (उदर विभाजन) सुधारता है, स्तनपान संबंधी ऊपरी पीठ तनाव घटाता है और ऊर्जा लौटाता है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: 'Diaphragmatic Pelvic-Floor Breath (Exhale Engage)',
        te: 'డయాఫ్రాగ్మాటిక్ పెల్విక్-ఫ్లోర్ శ్వాస',
        hi: 'डायाफ्रामैटिक पेल्विक-फ्लोर श्वास',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Inhaling softly to relax the belly and pelvic floor, exhaling while gently lifting the pelvic floor (Mula Bandha) and drawing the lower belly inward.',
        te: 'పొట్ట మరియు కటి భాగాన్ని వదులు చేస్తూ సున్నితంగా శ్వాస తీసుకొని, నిచ్ఛ్వాస సమయంలో కటి భాగాన్ని (మూల బంధం) మెల్లగా పైకి ఎత్తి దిగువ పొట్టను లోపలికి లాగడం.',
        hi: 'धीमे श्वास-प्रवेश से पेट व श्रोणि-तल को शिथिल करें और रेचन पर हल्के से श्रोणि-तल (मूल बंध) ऊपर उठाते हुए निचले पेट को अंदर खींचें।',
      },
      why: {
        en: 'Reconnects deep transverse abdominis and pelvic floor muscles safely.',
        te: 'లోతైన ఉదర కండరాలు మరియు కటి భాగ కండరాలను సురక్షితంగా తిరిగి అనుసంధానిస్తుంది.',
        hi: 'गहरी उदर और श्रोणि-तल मांसपेशियों को सुरक्षित रूप से पुनः जोड़ता है।',
      },
      how: {
        en: '10 slow breaths, 2–3 times daily.',
        te: 'రోజుకు 2–3 సార్లు 10 నెమ్మదైన శ్వాసలు చేయండి.',
        hi: 'प्रतिदिन 2–3 बार 10 धीमी श्वास लें।',
      },
      when: {
        en: 'Anytime comfortably seated or lying supine with bent knees.',
        te: 'హాయిగా కూర్చుని లేదా మోకాళ్లను వంచి పడుకున్నప్పుడు ఎప్పుడైనా.',
        hi: 'आराम से बैठकर या घुटने मोड़कर लेटकर कभी भी।',
      },
      whoAndPrecautions: {
        en: 'Keep lift gentle and never bear down or cause stitch discomfort.',
        te: 'ఎత్తివేత సున్నితంగా ఉండాలి; కుట్లు ఉన్నచోట అసౌకర్యం కలిగితే ఆపండి.',
        hi: 'संकुचन बहुत हल्का रखें; टांकों में असुविधा होने पर तुरंत रुकें।',
      },
    },
    {
      name: {
        en: 'Anulom Vilom & Bhramari',
        te: 'అనులోమ విలోమ & భ్రామరీ',
        hi: 'अनुलोम-विलोम एवं भ्रामरी',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Restorative alternate nostril and humming bee breath.',
        te: 'పునరుజ్జీవనాన్నిచ్చే ప్రత్యామ్నాయ నాసికా శ్వాస మరియు ఝుంకార శ్వాస.',
        hi: 'पुनर्स्थापनात्मक अनुलोम-विलोम और भ्रामरी गुंजन श्वास।',
      },
      why: {
        en: 'Combats postpartum sleep deprivation, fatigue, and emotional overwhelm.',
        te: 'ప్రసవానంతర నిద్రలేమి, అలసట మరియు భావోద్వేగ ఒత్తిడిని తగ్గిస్తుంది.',
        hi: 'प्रसवोत्तर नींद की कमी, थकान और मानसिक दबाव को दूर करता है।',
      },
      how: {
        en: '8 minutes daily.',
        te: 'రోజుకు 8 నిమిషాలు చేయండి.',
        hi: 'प्रतिदिन 8 मिनट करें।',
      },
      when: {
        en: 'Quiet afternoon nap window or before night rest.',
        te: 'మధ్యాహ్నం విశ్రాంతి సమయంలో లేదా రాత్రి నిద్రకు ముందు.',
        hi: 'दोपहर के शांत समय में या रात को सोने से पूर्व।',
      },
      whoAndPrecautions: {
        en: 'Safe for nursing mothers; omit breath retention.',
        te: 'పాలిచ్చే తల్లులకు సురక్షితం; శ్వాస నిలుపుదల చేయకండి.',
        hi: 'स्तनपान कराने वाली माताओं के लिए सुरक्षित; श्वास न रोकें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: 'Prana Mudra',
        te: 'ప్రాణ ముద్ర',
        hi: 'प्राण मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Ring and little fingertips touch thumb tip.',
        te: 'ఉంగరపు మరియు చిటికెన వేళ్ల చివరలను బొటనవేలు చివరకు తాకించండి.',
        hi: 'अनामिका व कनिष्ठा उंगलियों के अग्रभाग को अंगूठे के सिरे से मिलाएँ।',
      },
      why: {
        en: 'Replenishes depleted physical vitality and postpartum fatigue.',
        te: 'తగ్గిపోయిన శారీరక చైతన్యాన్ని తిరిగి నింపి ప్రసవానంతర అలసటను తగ్గిస్తుంది.',
        hi: 'खोई हुई शारीरिक ऊर्जा लौटाती है और प्रसवोत्तर थकान कम करती है।',
      },
      how: {
        en: 'Hold effortlessly while resting or sitting with back support.',
        te: 'వీపు ఆసరాతో కూర్చుని లేదా విశ్రాంతి తీసుకుంటున్నప్పుడు హాయిగా పట్టుకోండి.',
        hi: 'पीठ के सहारे बैठकर या विश्राम करते समय सहजता से धारण करें।',
      },
      duration: {
        en: '15 minutes daily.',
        te: 'రోజుకు 15 నిమిషాలు.',
        hi: 'प्रतिदिन 15 मिनट।',
      },
      precautions: {
        en: 'Gentle daily practice; avoid overexertion.',
        te: 'సౌమ్యంగా సాధన చేయండి; అధిక శ్రమ తీసుకోకండి.',
        hi: 'सौम्य रूप से अभ्यास करें; अधिक थकान से बचें।',
      },
    },
    {
      name: {
        en: 'Apana Vayu Mudra',
        te: 'అపాన వాయు ముద్ర',
        hi: 'अपान वायु मुद्रा',
      },
      diagram: 'apana-vayu-mudra',
      what: {
        en: 'Index finger to thumb base; middle and ring fingertips to thumb tip.',
        te: 'చూపుడువేలును బొటనవేలు మూలానికి; మధ్య మరియు ఉంగరపు వేళ్ల చివరలను బొటనవేలు చివరకు తాకించండి.',
        hi: 'तर्जनी अंगूठे के आधार पर; मध्यमा व अनामिका अंगूठे के अग्रभाग पर रखें।',
      },
      why: {
        en: 'Calms nervous exhaustion and supports pelvic recovery.',
        te: 'నాడీ అలసటను ప్రశాంతపరిచి కటి భాగ పునరుద్ధరణకు తోడ్పడుతుంది.',
        hi: 'तंत्रिका थकान को शांत करती है और श्रोणि पुनर्प्राप्ति में सहायक है।',
      },
      how: {
        en: 'Practice seated or reclined with gentle breathing.',
        te: 'సౌమ్య శ్వాసతో కూర్చుని లేదా వాలి కూర్చుని సాధన చేయండి.',
        hi: 'सौम्य श्वास के साथ बैठकर या अर्ध-लेटकर अभ्यास करें।',
      },
      duration: {
        en: '10 minutes.',
        te: '10 నిమిషాలు.',
        hi: '10 मिनट।',
      },
      precautions: {
        en: 'Stop if any hand discomfort occurs.',
        te: 'చేతుల్లో ఏదైనా అసౌకర్యం కలిగితే ఆపండి.',
        hi: 'हाथ में असुविधा हो तो रोक दें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: 'Setu Bandhasana (Gentle Pelvic Tilts & Bridge Pose)',
        te: 'సేతు బంధాసనం (సౌమ్య పెల్విక్ టిల్ట్స్ & వంతెన ఆసనం)',
        hi: 'सेतु बंधासन (सौम्य पेल्विक टिल्ट्स एवं ब्रिज पोज़)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Supine slow pelvic tilts progressing into a low bridge with a soft block/pillow between thighs.',
        te: 'తొడల మధ్య మృదువైన దిండు ఉంచి నెమ్మదైన పెల్విక్ టిల్ట్స్ నుండి చిన్న వంతెన ఆసనానికి వెళ్లడం.',
        hi: 'जांघों के बीच नरम तकिया रखकर धीमे पेल्विक टिल्ट्स से छोटे ब्रिज पोज़ तक जाना।',
      },
      why: {
        en: 'Strengthens glutes, lower back, and pelvic floor without straining abdominal stitches.',
        te: 'ఉదర కుట్లపై ఒత్తిడి లేకుండా పిరుదులు, నడుము మరియు కటి భాగాన్ని బలపరుస్తుంది.',
        hi: 'पेट के टांकों पर तनाव डाले बिना ग्लूट्स, कमर और श्रोणि-तल को मज़बूत करता है।',
      },
      how: {
        en: '6–8 slow lifts coordinated with exhales.',
        te: 'నిచ్ఛ్వాసతో సమన్వయం చేస్తూ 6–8 నెమ్మదైన లిఫ్టులు చేయండి.',
        hi: 'रेचन के साथ तालमेल में 6–8 धीमे उठाव करें।',
      },
      precautions: {
        en: 'Keep lift low and begin only after full postpartum medical clearance.',
        te: 'పైకి తక్కువ ఎత్తండి మరియు వైద్య అనుమతి తర్వాతే ప్రారంభించండి.',
        hi: 'ऊँचाई कम रखें और चिकित्सकीय अनुमति के बाद ही शुरू करें।',
      },
    },
    {
      name: {
        en: 'Gomukhasana Arms & Garuda Arms (Seated Chest & Upper-Back Opener)',
        te: 'గోముఖాసనం & గరుడాసనం చేతుల భంగిమలు',
        hi: 'गोमुखासन एवं गरुड़ासन भुजा मुद्राएँ',
      },
      diagram: 'sukhasana',
      what: {
        en: 'Opening chest and stretching between shoulder blades while seated.',
        te: 'కూర్చున్న స్థితిలో ఛాతీని తెరవడం మరియు భుజాల మధ్య భాగాన్ని సాగదీయడం.',
        hi: 'बैठे हुए छाती खोलना और कंधों के बीच की मांसपेशियों को खींचना।',
      },
      why: {
        en: 'Counteracts rounded posture from feeding and carrying the baby.',
        te: 'బిడ్డను ఎత్తుకోవడం మరియు పాలివ్వడం వల్ల కలిగే వంగిన భంగిమను సరిచేస్తుంది.',
        hi: 'शिशु को गोद में लेने व स्तनपान से होने वाली झुकी हुई मुद्रा को सुधारता है।',
      },
      how: {
        en: 'Hold 20 seconds each side.',
        te: 'ఒక్కో వైపు 20 సెకన్లు నిలపండి.',
        hi: 'प्रत्येक ओर 20 सेकंड रोकें।',
      },
      precautions: {
        en: 'Use a strap or towel in Gomukhasana arms if shoulders feel tight.',
        te: 'భుజాలు బిగుతుగా ఉంటే గోముఖాసనంలో టవల్ లేదా బెల్ట్ ఉపయోగించండి.',
        hi: 'कंधे जकड़े हों तो गोमुखासन में तौलिया या बेल्ट का सहारा लें।',
      },
    },
    {
      name: {
        en: "Balasana (Supported Child's Pose)",
        te: 'బాలాసనం (ఆసరాతో శిశు ఆసనం)',
        hi: 'बालासन (सहारे के साथ शिशु आसन)',
      },
      diagram: 'balasana',
      what: {
        en: 'Kneeling rest with forehead supported on a bolster.',
        te: 'బోల్స్టర్‌పై నుదురు ఆనించి మోకాళ్లపై విశ్రాంతి తీసుకోవడం.',
        hi: 'बोल्स्टर पर माथा टिकाकर घुटनों के बल विश्राम।',
      },
      why: {
        en: 'Releases lower-back ache and offers quiet mental recovery.',
        te: 'నడుము నొప్పిని తగ్గించి ప్రశాంత మానసిక విశ్రాంతిని అందిస్తుంది.',
        hi: 'कमर दर्द दूर करता है और शांत मानसिक पुनर्प्राप्ति देता है।',
      },
      how: {
        en: 'Hold 1–2 minutes.',
        te: '1–2 నిమిషాలు నిలపండి.',
        hi: '1–2 मिनट रुकें।',
      },
      precautions: {
        en: 'Widen knees generously so chest and belly stay completely comfortable.',
        te: 'ఛాతీ మరియు పొట్ట హాయిగా ఉండేలా మోకాళ్లను వెడల్పుగా ఉంచండి.',
        hi: 'छाती और पेट के आराम के लिए घुटनों को चौड़ा रखें।',
      },
    },
  ],
  step4SafetyNote: {
    en: 'Strict Contraindication Note: Avoid traditional crunches, full planks, and intense Kapalbhati until diastasis recti has closed and pelvic floor strength is restored.',
    te: 'కఠిన హెచ్చరిక: డయాస్టేసిస్ రెక్టీ పూర్తిగా తగ్గి, కటి భాగం బలం తిరిగి వచ్చే వరకు సాధారణ క్రంచ్‌లు, పూర్తి ప్లాంక్‌లు మరియు తీవ్ర కపాలభాతిని నివారించండి.',
    hi: 'सख्त सावधानी: डायस्टेसिस रेक्टी बंद होने और श्रोणि-तल की शक्ति लौटने तक पारंपरिक क्रंच, पूर्ण प्लैंक और तीव्र कपालभाति से बचें।',
  },
  step5Relaxation: {
    en: 'Practice 10-minute Yoga Nidra or supported Shavasana whenever the baby sleeps.',
    te: 'బిడ్డ నిద్రిస్తున్న సమయంలో 10 నిమిషాలు యోగ నిద్ర లేదా ఆసరాతో శవాసనం చేయండి.',
    hi: 'जब शिशु सो रहा हो, तब 10 मिनट योग निद्रा या सहारायुक्त शवासन करें।',
  },
  step5LifestyleTips: {
    en: [
      'Prioritize warm, nourishing foods rich in iron, calcium, and healthy fats.',
      'Stay well hydrated throughout the day to support energy and lactation.',
      'Honor gradual, compassionate recovery without rushing intense fitness goals.',
    ],
    te: [
      'ఇనుము, కాల్షియం మరియు ఆరోగ్యకరమైన కొవ్వులు సమృద్ధిగా ఉన్న వెచ్చని, పోషకమైన ఆహారాలను తీసుకోండి.',
      'శక్తి మరియు పాల ఉత్పత్తికి తోడ్పడటానికి రోజంతా తగినంత నీరు త్రాగండి.',
      'తీవ్ర ఫిట్‌నెస్ లక్ష్యాల కోసం తొందరపడకుండా దశలవారీగా, దయతో పునరుద్ధరణను స్వీకరించండి.',
    ],
    hi: [
      'आयरन, कैल्शियम और स्वस्थ वसा से भरपूर गर्म, पौष्टिक भोजन को प्राथमिकता दें।',
      'ऊर्जा और दुग्ध पोषण हेतु दिनभर पर्याप्त जल व तरल पदार्थ लें।',
      'जल्दबाज़ी के बजाय धैर्य और करुणा के साथ क्रमिक स्वास्थ्य लाभ को अपनाएँ।',
    ],
  },
};

const FACE_YOGA_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Face Yoga uses targeted isometric exercises, acupressure, and lymphatic drainage movements for the 50+ muscles of the face and neck—boosting microcirculation, collagen elasticity, jawline definition, and relieving TMJ/jaw tension naturally.',
    te: 'ఫేస్ యోగ ముఖం మరియు మెడలోని 50+ కండరాలకు లక్ష్యిత వ్యాయామాలు, ఆక్యుప్రెషర్ మరియు లింఫాటిక్ డ్రైనేజ్ కదలికలను ఉపయోగిస్తుంది. ఇది రక్త ప్రసరణ, చర్మ సాగుబాటు, దవడ ఆకృతిని మెరుగుపరుస్తూ దవడ ఒత్తిడిని సహజంగా తగ్గిస్తుంది.',
    hi: 'फेस योग चेहरे और गर्दन की 50+ मांसपेशियों हेतु लक्षित आइसोमेट्रिक अभ्यास, एक्यूप्रेशर और लिम्फैटिक ड्रेनेज का उपयोग करता है—जो सूक्ष्म रक्त संचार, कोलेजन लचीलापन, जॉलाइन निखार और जबड़े के तनाव से प्राकृतिक राहत देता है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: "Simhasana (Lion's Breath)",
        te: 'సింహాసనం (సింహ గర్జన శ్వాస)',
        hi: 'सिंहासन (सिंह श्वास)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Inhaling deeply through the nose, opening the mouth wide, stretching the tongue downward toward the chin, and exhaling with a soft "Haaa" sound while gazing upward.',
        te: 'ముక్కు ద్వారా లోతుగా శ్వాస తీసుకుని, నోరు వెడల్పుగా తెరిచి, నాలుకను గడ్డం వైపు చాచి, పైకి చూస్తూ మృదువైన "హా..." శబ్దంతో నిచ్ఛ్వాసం చేయడం.',
        hi: 'नाक से गहरी श्वास लेकर मुँह चौड़ा खोलें, जीभ ठोड़ी की ओर निकालें और ऊपर देखते हुए हल्की "हा..." ध्वनि के साथ श्वास छोड़ें।',
      },
      why: {
        en: 'Stretches all facial, jaw, and platysma neck muscles simultaneously and releases facial tension.',
        te: 'ముఖం, దవడ మరియు మెడ కండరాలన్నింటినీ ఒకేసారి సాగదీసి ముఖ ఒత్తిడిని వదులుతుంది.',
        hi: 'चेहरे, जबड़े और गर्दन की मांसपेशियों को एक साथ खींचकर तनाव मुक्त करता है।',
      },
      how: {
        en: '4–5 rounds.',
        te: '4–5 రౌండ్లు చేయండి.',
        hi: '4–5 चक्र करें।',
      },
      when: {
        en: 'Morning skincare routine or after long screen hours.',
        te: 'ఉదయపు చర్మ సంరక్షణ సమయంలో లేదా ఎక్కువసేపు స్క్రీన్ చూసిన తర్వాత.',
        hi: 'सुबह की दिनचर्या में या लंबे स्क्रीन समय के बाद।',
      },
      whoAndPrecautions: {
        en: 'Relax face softly between rounds; avoid straining the jaw if TMJ is acutely inflamed.',
        te: 'రౌండ్ల మధ్య ముఖాన్ని వదులు చేయండి; దవడ వాపు తీవ్రంగా ఉంటే బలవంతం చేయకండి.',
        hi: 'चक्रों के बीच चेहरा ढीला रखें; तीव्र जबड़ा दर्द में ज़ोर न डालें।',
      },
    },
    {
      name: {
        en: 'Anulom Vilom',
        te: 'అనులోమ విలోమ',
        hi: 'अनुलोम-विलोम',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Balanced alternate nostril breathing.',
        te: 'సమతుల్య ప్రత్యామ్నాయ నాసికా శ్వాస.',
        hi: 'संतुलित नाड़ी शोधन श्वास।',
      },
      why: {
        en: 'Enhances cellular oxygenation for natural skin radiance.',
        te: 'సహజ చర్మ కాంతి కోసం కణాల ఆక్సిజన్ సరఫరాను పెంచుతుంది.',
        hi: 'त्वचा की प्राकृतिक चमक हेतु कोशिकीय ऑक्सीजनेशन बढ़ाता है।',
      },
      how: {
        en: '5–8 minutes daily.',
        te: 'రోజుకు 5–8 నిమిషాలు చేయండి.',
        hi: 'प्रतिदिन 5–8 मिनट करें।',
      },
      when: {
        en: 'Morning or evening calm hour.',
        te: 'ఉదయం లేదా సాయంత్రం ప్రశాంత సమయంలో.',
        hi: 'सुबह या शाम शांत समय में।',
      },
      whoAndPrecautions: {
        en: 'Safe for all; keep forehead and brows completely relaxed.',
        te: 'అందరికీ సురక్షితం; నుదురు మరియు కనుబొమ్మలను పూర్తిగా ప్రశాంతంగా ఉంచండి.',
        hi: 'सभी के लिए सुरक्षित; माथा और भौंहें पूर्णतः शांत रखें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: 'Varun Mudra (Hydration & Skin Glow Mudra)',
        te: 'వరుణ ముద్ర (తేమ & చర్మ కాంతి ముద్ర)',
        hi: 'वरुण मुद्रा (हाइड्रेशन एवं त्वचा चमक मुद्रा)',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Little fingertip gently touches thumb tip while other three fingers stay straight.',
        te: 'చిటికెన వేలు చివరను బొటనవేలు చివరకు సున్నితంగా తాకించి మిగిలిన మూడు వేళ్లను నిటారుగా ఉంచండి.',
        hi: 'कनिष्ठा उंगली के अग्रभाग को अंगूठे के सिरे से हल्के से मिलाएँ; बाकी तीन उंगलियाँ सीधी रखें।',
      },
      why: {
        en: 'Balances the water element (Jala) in the body, supporting skin hydration and elasticity.',
        te: 'శరీరంలోని జల తత్వాన్ని సమతుల్యం చేసి చర్మ తేమ మరియు సాగుబాటుకు తోడ్పడుతుంది.',
        hi: 'शरीर में जल तत्व को संतुलित कर त्वचा की नमी और लचीलेपन में सहायक होती है।',
      },
      how: {
        en: 'Hold gently with both hands seated calmly.',
        te: 'ప్రశాంతంగా కూర్చుని రెండు చేతులతో సున్నితంగా పట్టుకోండి.',
        hi: 'शांत बैठकर दोनों हाथों से हल्के से धारण करें।',
      },
      duration: {
        en: '15 minutes daily.',
        te: 'రోజుకు 15 నిమిషాలు.',
        hi: 'प्रतिदिन 15 मिनट।',
      },
      precautions: {
        en: 'Avoid excess pressure; do not overdo if experiencing severe cold or fluid retention.',
        te: 'ఎక్కువ ఒత్తిడి వద్దు; తీవ్ర జలుబు లేదా నీరు నిల్వ ఉన్నప్పుడు తక్కువగా చేయండి.',
        hi: 'अधिक दबाव न डालें; गंभीर सर्दी या सूजन में सीमित अभ्यास करें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: 'Cheek Lifter & Balloon Puff (Mid-Face Toning)',
        te: 'చీక్ లిఫ్టర్ & బెలూన్ పఫ్ (బుగ్గల టోనింగ్)',
        hi: 'चीक लिफ़्टर एवं बैलून पफ़ (गालों की टोनिंग)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Smiling wide with lips closed to lift cheek muscles, or puffing air gently from cheek to cheek for 5 seconds per side.',
        te: 'పెదవులను మూసి వెడల్పుగా నవ్వి బుగ్గ కండరాలను పైకి ఎత్తడం, లేదా గాలిని ఒక్కో బుగ్గకు 5 సెకన్ల పాటు మెల్లగా మార్చడం.',
        hi: 'होंठ बंद करके चौड़ी मुस्कान से गालों की मांसपेशियाँ उठाना या प्रत्येक गाल में 5 सेकंड तक हवा भरना।',
      },
      why: {
        en: 'Lifts nasolabial folds and tones zygomatic muscles.',
        te: 'నవ్వు ముడతలను తగ్గించి బుగ్గ కండరాలను టోన్ చేస్తుంది.',
        hi: 'नासोलैबियल रेखाओं को उभारता है और गालों की मांसपेशियों को टोन करता है।',
      },
      how: {
        en: '8–10 repetitions.',
        te: '8–10 సార్లు పునరావృతం చేయండి.',
        hi: '8–10 बार दोहराएँ।',
      },
      precautions: {
        en: 'Avoid wrinkling the eye corners while lifting cheeks.',
        te: 'బుగ్గలను ఎత్తేటప్పుడు కళ్ల మూలల్లో ముడతలు పడకుండా చూసుకోండి.',
        hi: 'गाल उठाते समय आँखों के किनारों पर सिलवटें न पड़ने दें।',
      },
    },
    {
      name: {
        en: 'Forehead Smoother & Brow Lift (Acupressure Release)',
        te: 'ఫోర్‌హెడ్ స్మూతర్ & బ్రో లిఫ్ట్ (ఆక్యుప్రెషర్ రిలీజ్)',
        hi: 'फ़ोरहेड स्मूथर एवं ब्रो लिफ़्ट (एक्यूप्रेशर रिलीज़)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Placing fingertips lightly above eyebrows, gently lifting while resisting softly with forehead muscles.',
        te: 'కనుబొమ్మల పైన వేళ్ల చివరలను సున్నితంగా ఉంచి, నుదురు కండరాలతో మృదువుగా ప్రతిఘటిస్తూ పైకి ఎత్తడం.',
        hi: 'भौंहों के ठीक ऊपर उंगलियों के सिरे रखकर माथे की मांसपेशियों से हल्का प्रतिरोध करते हुए ऊपर उठाना।',
      },
      why: {
        en: 'Relaxes horizontal frown lines and eye strain.',
        te: 'నుదుటిపై అడ్డు ముడతలను మరియు కంటి ఒత్తిడిని తగ్గిస్తుంది.',
        hi: 'माथे की आड़ी रेखाओं और आँखों की थकान को शांत करता है।',
      },
      how: {
        en: 'Hold 5 seconds, 5 rounds.',
        te: '5 సెకన్లు నిలిపి 5 రౌండ్లు చేయండి.',
        hi: '5 सेकंड रोककर 5 चक्र करें।',
      },
      precautions: {
        en: 'Use clean hands and light oil/moisturizer so skin glides without tugging.',
        te: 'చర్మం లాగకుండా శుభ్రమైన చేతులతో కొద్దిగా సహజ నూనె లేదా మాయిశ్చరైజర్ ఉపయోగించండి.',
        hi: 'त्वचा खिंचने से बचने हेतु साफ हाथों और हल्के तेल/मॉइश्चराइज़र का उपयोग करें।',
      },
    },
    {
      name: {
        en: 'Neck & Jawline Sculptor (Sky Kiss / Chin Lift)',
        te: 'నెక్ & జాలైన్ స్కల్ప్టర్ (చిన్ లిఫ్ట్)',
        hi: 'नेक एवं जॉलाइन स्कल्प्टर (चिन लिफ़्ट)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Tilting chin slightly upward and puckering lips toward the ceiling for 5 seconds.',
        te: 'గడ్డాన్ని కొద్దిగా పైకి ఎత్తి పెదవులను పైకప్పు వైపు 5 సెకన్లు చుట్టడం.',
        hi: 'ठोड़ी हल्की ऊपर झुकाकर होंठों को छत की ओर 5 सेकंड तक समेटना।',
      },
      why: {
        en: 'Tones the jawline and anterior neck.',
        te: 'దవడ ఆకృతిని మరియు మెడ ముందు భాగాన్ని టోన్ చేస్తుంది.',
        hi: 'जॉलाइन और गर्दन के अगले भाग को सुडौल बनाता है।',
      },
      how: {
        en: '8 repetitions.',
        te: '8 సార్లు చేయండి.',
        hi: '8 बार दोहराएँ।',
      },
      precautions: {
        en: 'Move gently if you have neck spondylitis; avoid over-tilting the head back.',
        te: 'మెడ స్పాండిలైటిస్ ఉంటే సున్నితంగా చేయండి; తలను మరీ వెనక్కి వంచకండి.',
        hi: 'गर्दन के स्पॉन्डिलाइटिस में बहुत हल्के से करें; सिर अधिक पीछे न झुकाएँ।',
      },
    },
  ],
  step5Relaxation: {
    en: 'Finish with a 2-minute gentle lymphatic drainage massage (sweeping fingertips from center of face outward toward ears and down the sides of the neck) followed by 5-minute Shavasana.',
    te: 'ముఖ మధ్య భాగం నుండి చెవుల వైపు మరియు మెడ పక్కల కిందికి వేళ్లతో 2 నిమిషాల సౌమ్య లింఫాటిక్ డ్రైనేజ్ మసాజ్ చేసి, 5 నిమిషాలు శవాసనం చేయండి.',
    hi: 'चेहरे के केंद्र से कानों की ओर और गर्दन के किनारों से नीचे तक 2 मिनट की हल्की लिम्फैटिक ड्रेनेज मसाज कर 5 मिनट शवासन करें।',
  },
  step5LifestyleTips: {
    en: [
      'Stay well hydrated throughout the day for supple, glowing skin.',
      'Get 7–8 hours of restorative sleep for natural cellular repair.',
      'Protect your skin daily from harsh UV exposure.',
    ],
    te: [
      'కాంతివంతమైన, మృదువైన చర్మం కోసం రోజంతా తగినంత నీరు త్రాగండి.',
      'సహజ కణ పునరుద్ధరణకు 7–8 గంటల గాఢ నిద్ర పొందండి.',
      'కఠిన సూర్యరశ్మి (UV) నుండి చర్మాన్ని ప్రతిరోజూ రక్షించుకోండి.',
    ],
    hi: [
      'निखरी और कोमल त्वचा के लिए दिनभर पर्याप्त पानी पिएँ।',
      'प्राकृतिक कोशिका मरम्मत हेतु 7–8 घंटे की गहरी नींद लें।',
      'तेज़ धूप व हानिकारक UV किरणों से त्वचा की नियमित सुरक्षा करें।',
    ],
  },
};

const YOGA_FOR_FITNESS_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Yoga for Fitness integrates strength, mobility, cardiovascular endurance, balance, and flexibility into a complete daily conditioning routine—enhancing athletic performance, injury resilience, and functional longevity.',
    te: 'ఫిట్‌నెస్ కోసం యోగ బలం, కీళ్ల చలనం, హృదయ సహనశక్తి, సమతుల్యత మరియు సాగుబాటును ఒకే రోజువారీ సాధనలో మేళవించి శారీరక పనితీరు, గాయాల నుండి రక్షణ మరియు దీర్ఘాయు ఆరోగ్యాన్ని పెంపొందిస్తుంది.',
    hi: 'फिटनेस के लिए योग शक्ति, गतिशीलता, हृदय सहनशक्ति, संतुलन और लचीलेपन को एक संपूर्ण दैनिक अभ्यास में जोड़ता है—जो एथलेटिक प्रदर्शन, चोट से बचाव और दीर्घकालीन स्वास्थ्य बढ़ाता है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: 'Ujjayi & Kapalbhati (Energizing Breath Duo)',
        te: 'ఉజ్జాయి & కపాలభాతి (శక్తివంతమైన శ్వాస ద్వయం)',
        hi: 'उज्जायी एवं कपालभाति (ऊर्जादायक श्वास युगल)',
      },
      diagram: 'default-pranayama',
      what: {
        en: '2 rounds of brisk Kapalbhati (30 strokes) followed by rhythmic Ujjayi breathing during movement.',
        te: 'వేగవంతమైన కపాలభాతి 2 రౌండ్లు (30 స్ట్రోక్స్), ఆపై కదలికల సమయంలో లయబద్ధ ఉజ్జాయి శ్వాస.',
        hi: 'कपालभाति के 2 तेज़ चक्र (30 स्ट्रोक) और तत्पश्चात गति के साथ लयबद्ध उज्जायी श्वास।',
      },
      why: {
        en: 'Awakens respiratory efficiency and core stamina.',
        te: 'శ్వాసకోశ సామర్థ్యాన్ని మరియు కోర్ సహనశక్తిని మేల్కొలుపుతుంది.',
        hi: 'श्वसन क्षमता और कोर सहनशक्ति को जाग्रत करता है।',
      },
      how: {
        en: '5 minutes warm-up before asanas.',
        te: 'ఆసనాలకు ముందు 5 నిమిషాలు వార్మ్-అప్‌గా చేయండి.',
        hi: 'आसनों से पहले 5 मिनट वार्म-अप के रूप में करें।',
      },
      when: {
        en: 'Early morning or before workout on an empty stomach.',
        te: 'ఉదయం లేదా వ్యాయామానికి ముందు ఖాళీ కడుపుతో.',
        hi: 'सुबह या अभ्यास से पहले खाली पेट।',
      },
      whoAndPrecautions: {
        en: 'Skip Kapalbhati if you have high BP or pregnancy.',
        te: 'అధిక రక్తపోటు లేదా గర్భధారణ ఉన్నవారు కపాలభాతిని మానేయండి.',
        hi: 'उच्च रक्तचाप या गर्भावस्था में कपालभाति न करें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: 'Prana Mudra',
        te: 'ప్రాణ ముద్ర',
        hi: 'प्राण मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Ring and little fingertips touch thumb tip.',
        te: 'ఉంగరపు మరియు చిటికెన వేళ్ల చివరలను బొటనవేలు చివరకు తాకించండి.',
        hi: 'अनामिका व कनिष्ठा के अग्रभाग को अंगूठे के सिरे से मिलाएँ।',
      },
      why: {
        en: 'Boosts physical stamina and post-exercise recovery.',
        te: 'శారీరక సహనశక్తిని మరియు వ్యాయామానంతర పునరుద్ధరణను పెంచుతుంది.',
        hi: 'शारीरिक सहनशक्ति और व्यायाम के बाद रिकवरी बढ़ाती है।',
      },
      how: {
        en: 'Sit upright with calm deep nasal breathing.',
        te: 'నిటారుగా కూర్చుని ప్రశాంతమైన లోతైన నాసికా శ్వాసతో చేయండి.',
        hi: 'सीधे बैठकर गहरी व शांत नासिक श्वास के साथ करें।',
      },
      duration: {
        en: '10 minutes daily.',
        te: 'రోజుకు 10 నిమిషాలు.',
        hi: 'प्रतिदिन 10 मिनट।',
      },
      precautions: {
        en: 'Keep shoulders and wrists relaxed.',
        te: 'భుజాలు మరియు మణికట్లను వదులుగా ఉంచండి.',
        hi: 'कंधे और कलाई शिथिल रखें।',
      },
    },
    {
      name: {
        en: 'Apana Vayu Mudra',
        te: 'అపాన వాయు ముద్ర',
        hi: 'अपान वायु मुद्रा',
      },
      diagram: 'apana-vayu-mudra',
      what: {
        en: 'Index finger to thumb base; middle and ring fingertips to thumb tip.',
        te: 'చూపుడువేలును బొటనవేలు మూలానికి; మధ్య మరియు ఉంగరపు వేళ్ల చివరలను బొటనవేలు చివరకు తాకించండి.',
        hi: 'तर्जनी अंगूठे के आधार पर; मध्यमा व अनामिका अंगूठे के अग्रभाग पर मिलाएँ।',
      },
      why: {
        en: 'Supports cardiovascular endurance.',
        te: 'హృదయ సహనశక్తికి తోడ్పడుతుంది.',
        hi: 'हृदय-श्वसन सहनशक्ति में सहायक होती है।',
      },
      how: {
        en: 'Hold calmly on both hands after practice.',
        te: 'సాధన తర్వాత రెండు చేతులతో ప్రశాంతంగా పట్టుకోండి.',
        hi: 'अभ्यास के बाद दोनों हाथों से शांत होकर धारण करें।',
      },
      duration: {
        en: '10 minutes.',
        te: '10 నిమిషాలు.',
        hi: '10 मिनट।',
      },
      precautions: {
        en: 'Comfortable light touch only.',
        te: 'సున్నితమైన స్పర్శతో మాత్రమే పట్టుకోండి.',
        hi: 'केवल हल्के स्पर्श से धारण करें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: 'Surya Namaskara (6 Rounds Dynamic Flow)',
        te: 'సూర్య నమస్కారాలు (6 రౌండ్లు గతిశీల క్రమం)',
        hi: 'सूर्य नमस्कार (6 चक्र गतिशील क्रम)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Full-body cardiovascular and mobility warm-up.',
        te: 'పూర్తి శరీర కార్డియో మరియు కీళ్ల చలన వార్మ్-అప్.',
        hi: 'संपूर्ण शरीर का कार्डियो एवं मोबिलिटी वार्म-अप।',
      },
      why: {
        en: 'Lubricates every joint and builds rhythmic endurance.',
        te: 'ప్రతి కీలును సులభతరం చేసి లయబద్ధమైన సహనశక్తిని నిర్మిస్తుంది.',
        hi: 'हर जोड़ को लचीला बनाता है और लयबद्ध सहनशक्ति बढ़ाता है।',
      },
      how: {
        en: 'Perform 6 smooth breath-linked rounds.',
        te: 'శ్వాసతో జత చేస్తూ 6 మృదువైన రౌండ్లు చేయండి.',
        hi: 'श्वास के साथ तालमेल में 6 सहज चक्र करें।',
      },
      precautions: {
        en: 'Pace breathing steadily and step gently if wrists are fatigued.',
        te: 'శ్వాస వేగాన్ని స్థిరంగా ఉంచి మణికట్లు అలసిపోతే నెమ్మదిగా అడుగు వేయండి.',
        hi: 'श्वास स्थिर रखें और कलाइयों की थकान पर धीमे कदम रखें।',
      },
    },
    {
      name: {
        en: 'Virabhadrasana I & II + Trikonasana',
        te: 'వీరభద్రాసనం I & II + త్రికోణాసనం',
        hi: 'वीरभद्रासन I & II + त्रिकोणासन',
      },
      diagram: 'default-asana',
      what: {
        en: 'Standing Warrior and Triangle poses linked smoothly with breath.',
        te: 'శ్వాసతో అనుసంధానించి నిలబడి చేసే వీరభద్రాసనం మరియు త్రికోణాసనాలు.',
        hi: 'श्वास से जुड़े खड़े होकर किए जाने वाले वीरभद्रासन और त्रिकोणासन।',
      },
      why: {
        en: 'Builds lower-body power, hip mobility, and lateral spinal strength.',
        te: 'కాళ్ల బలం, తుంటి చలనం మరియు వెన్నెముక పక్క బలాన్ని పెంచుతుంది.',
        hi: 'निचले शरीर की शक्ति, कूल्हों की गतिशीलता व रीढ़ का पार्श्व बल बढ़ाता है।',
      },
      how: {
        en: 'Hold 5 breaths per pose on each side.',
        te: 'ఒక్కో వైపు ప్రతి ఆసనాన్ని 5 శ్వాసలు నిలపండి.',
        hi: 'प्रत्येक ओर हर आसन 5 श्वासों तक रोकें।',
      },
      precautions: {
        en: 'Align front knee over ankle and keep chest open.',
        te: 'ముందు మోకాలిని చీలమండ పైనే ఉంచి ఛాతీని తెరిచి ఉంచండి.',
        hi: 'अगले घुटने को टखने के ऊपर रखें और छाती खुली रखें।',
      },
    },
    {
      name: {
        en: 'Adho Mukha Svanasana (Downward Dog) & Bhujangasana (Cobra)',
        te: 'అధోముఖ శ్వానాసనం & భుజంగాసనం',
        hi: 'अधोमुख श्वानासन एवं भुजंगासन',
      },
      diagram: 'default-asana',
      what: {
        en: 'Upper-body strength and spinal extension pairing.',
        te: 'పై శరీర బలం మరియు వెన్నెముక విస్తరణ జంట ఆసనాలు.',
        hi: 'ऊपरी शरीर की शक्ति और रीढ़ विस्तार का युगल अभ्यास।',
      },
      why: {
        en: 'Balances pushing/pulling shoulder stability and posterior chain flexibility.',
        te: 'భుజాల స్థిరత్వాన్ని మరియు వీపు-కాళ్ల వెనుక భాగ సాగుబాటును సమతుల్యం చేస్తుంది.',
        hi: 'कंधों की स्थिरता और पीठ-पैरों के पिछले हिस्से के लचीलेपन को संतुलित करता है।',
      },
      how: {
        en: '3 alternating rounds.',
        te: 'ప్రత్యామ్నాయంగా 3 రౌండ్లు చేయండి.',
        hi: 'बारी-बारी से 3 चक्र करें।',
      },
      precautions: {
        en: 'Keep elbows softly bent in Cobra without compressing the lower back.',
        te: 'భుజంగాసనంలో నడుముపై ఒత్తిడి లేకుండా మోచేతులను కొద్దిగా వంచి ఉంచండి.',
        hi: 'भुजंगासन में कमर दबाए बिना कोहनियों को हल्का मोड़े रखें।',
      },
    },
  ],
  step5Relaxation: {
    en: 'Complete with 10-minute Shavasana to transition the nervous system from workout mode into cellular repair.',
    te: 'నాడీ వ్యవస్థను వ్యాయామ స్థితి నుండి కణ పునరుద్ధరణ స్థితికి మార్చడానికి 10 నిమిషాల శవాసనం చేయండి.',
    hi: 'तंत्रिका तंत्र को व्यायाम स्थिति से कोशिका मरम्मत स्थिति में लाने हेतु 10 मिनट शवासन करें।',
  },
  step5LifestyleTips: {
    en: [
      'Combine yoga with daily brisk walking for active cardiovascular health.',
      'Fuel workouts with balanced whole-food nutrition and proper hydration.',
      'Maintain consistent sleep hygiene to support recovery and daytime energy.',
    ],
    te: [
      'హృదయ ఆరోగ్యం కోసం యోగను రోజువారీ వేగవంతమైన నడకతో జత చేయండి.',
      'సమతుల్య సంపూర్ణ ఆహారం మరియు తగినంత నీటితో శరీరానికి శక్తినివ్వండి.',
      'పునరుద్ధరణ మరియు పగటి ఉత్సాహం కోసం నియమిత నిద్ర అలవాట్లను పాటించండి.',
    ],
    hi: [
      'सक्रिय हृदय स्वास्थ्य के लिए योग को दैनिक तेज़ सैर के साथ जोड़ें।',
      'संतुलित संपूर्ण आहार और पर्याप्त जल सेवन से शरीर को ऊर्जा दें।',
      'रिकवरी और दिनभर की स्फूर्ति हेतु नियमित नींद की आदतें अपनाएँ।',
    ],
  },
};

const SURYA_NAMASKARA_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Surya Namaskara (Sun Salutation) is a classical 12-posture sequential flow harmonizing physical movement, breath synchronization (inhalation on expansion/backbends, exhalation on forward folds), and solar mindfulness—delivering a complete body-mind tune-up in minutes.',
    te: 'సూర్య నమస్కారం అనేది శారీరక కదలిక, శ్వాస సమన్వయం (విస్తరణ/వెనక్కి వంగేటప్పుడు ఉచ్ఛ్వాసం, ముందుకు వంగేటప్పుడు నిచ్ఛ్వాసం) మరియు సూర్య ధ్యానాన్ని మేళవించే 12 ఆసనాల సంప్రదాయ క్రమం. ఇది నిమిషాల్లోనే శరీరానికి, మనస్సుకు సంపూర్ణ చైతన్యాన్ని ఇస్తుంది.',
    hi: 'सूर्य नमस्कार 12 आसनों का एक शास्त्रीय क्रम है जो शारीरिक गति, श्वास समन्वय (विस्तार/पीछे झुकते समय श्वास लेना, आगे झुकते समय छोड़ना) और सूर्य-चेतना को जोड़ता है—जो कुछ ही मिनटों में तन-मन को पूर्ण ऊर्जा देता है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: 'Breath-Synchronized Flow (12-Count Breath Rhythm)',
        te: 'శ్వాస-సమన్వయ క్రమం (12 దశల శ్వాస లయ)',
        hi: 'श्वास-समन्वित क्रम (12-चरणीय श्वास लय)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Coordinating all 12 postures with breath: 1. Pranamasana (Exhale), 2. Hasta Uttanasana (Inhale), 3. Padahastasana (Exhale), 4. Ashwa Sanchalanasana (Inhale), 5. Dandasana/Parvatasana (Exhale), 6. Ashtanga Namaskara (Breath held out / normal), 7. Bhujangasana (Inhale), 8. Parvatasana (Exhale), 9. Ashwa Sanchalanasana (Inhale), 10. Padahastasana (Exhale), 11. Hasta Uttanasana (Inhale), 12. Pranamasana (Exhale).',
        te: '12 ఆసనాలను శ్వాసతో సమన్వయం చేయడం: 1. ప్రణామాసనం (నిచ్ఛ్వాసం), 2. హస్త ఉత్తానాసనం (ఉచ్ఛ్వాసం), 3. పాదహస్తాసనం (నిచ్ఛ్వాసం), 4. అశ్వ సంచాలనాసనం (ఉచ్ఛ్వాసం), 5. దండాసనం/పర్వతాసనం (నిచ్ఛ్వాసం), 6. అష్టాంగ నమస్కారం (బహిర్ కుంభకం/సహజ శ్వాస), 7. భుజంగాసనం (ఉచ్ఛ్వాసం), 8. పర్వతాసనం (నిచ్ఛ్వాసం), 9. అశ్వ సంచాలనాసనం (ఉచ్ఛ్వాసం), 10. పాదహస్తాసనం (నిచ్ఛ్వాసం), 11. హస్త ఉత్తానాసనం (ఉచ్ఛ్వాసం), 12. ప్రణామాసనం (నిచ్ఛ్వాసం).',
        hi: '12 आसनों का श्वास से तालमेल: 1. प्रणामासन (छोड़ें), 2. हस्त उत्तानासन (लें), 3. पादहस्तासन (छोड़ें), 4. अश्व संचालनासन (लें), 5. दंडासन/पर्वतासन (छोड़ें), 6. अष्टांग नमस्कार (श्वास बाहर रोकें/सामान्य), 7. भुजंगासन (लें), 8. पर्वतासन (छोड़ें), 9. अश्व संचालनासन (लें), 10. पादहस्तासन (छोड़ें), 11. हस्त उत्तानासन (लें), 12. प्रणामासन (छोड़ें)।',
      },
      why: {
        en: 'Turns physical exercise into moving pranayama and triples oxygenation efficiency.',
        te: 'శారీరక వ్యాయామాన్ని కదిలే ప్రాణాయామంగా మార్చి ఆక్సిజన్ సామర్థ్యాన్ని మూడు రెట్లు పెంచుతుంది.',
        hi: 'शारीरिक व्यायाम को चलायमान प्राणायाम में बदलता है और ऑक्सीजन दक्षता को कई गुना बढ़ाता है।',
      },
      how: {
        en: 'Let every transition be led smoothly by inhalation or exhalation.',
        te: 'ప్రతి భంగిమ మార్పును ఉచ్ఛ్వాసం లేదా నిచ్ఛ్వాసం ద్వారానే మృదువుగా నడిపించండి.',
        hi: 'हर आसन परिवर्तन को सहज रूप से श्वास-प्रवेश या रेचन के साथ जोड़ें।',
      },
      when: {
        en: 'Sunrise facing east on an empty stomach.',
        te: 'సూర్యోదయ వేళ తూర్పు ముఖంగా ఖాళీ కడుపుతో.',
        hi: 'सूर्योदय के समय पूर्व दिशा की ओर खाली पेट।',
      },
      whoAndPrecautions: {
        en: 'Never hold breath forcefully in step 6 if you have high BP or feel dizzy; breathe normally.',
        te: 'అధిక రక్తపోటు లేదా తలతిరగడం ఉంటే 6వ దశలో శ్వాసను ఆపకుండా సహజంగానే తీసుకోండి.',
        hi: 'उच्च रक्तचाप या चक्कर होने पर चरण 6 में श्वास न रोकें; सामान्य श्वास लें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: 'Anjali Mudra (Pranamasana Prayer Gesture)',
        te: 'అంజలి ముద్ర (ప్రణామాసన నమస్కార ముద్ర)',
        hi: 'अंजलि मुद्रा (प्रणामासन नमस्कार मुद्रा)',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Palms joined evenly at the heart center at the start and completion of every round.',
        te: 'ప్రతి రౌండ్ ప్రారంభం మరియు ముగింపులో అరచేతులను హృదయ కేంద్రం వద్ద సమంగా కలపడం.',
        hi: 'हर चक्र के प्रारंभ और अंत में हथेलियों को हृदय केंद्र पर समान रूप से जोड़ना।',
      },
      why: {
        en: 'Balances right (solar/Pingala) and left (lunar/Ida) hemispheres and centers gratitude.',
        te: 'కుడి (సూర్య/పింగళ) మరియు ఎడమ (చంద్ర/ఇడా) శక్తులను సమతుల్యం చేసి కృతజ్ఞతా భావాన్ని నింపుతుంది.',
        hi: 'दाईं (सूर्य/पिंगला) और बाईं (चंद्र/इड़ा) नाड़ियों को संतुलित कर कृतज्ञता जगाती है।',
      },
      how: {
        en: 'Lightly press thumbs to sternum and soften shoulders downward.',
        te: 'బొటనవేళ్లను ఛాతీ ఎముకకు సున్నితంగా తాకించి భుజాలను కిందికి వదులు చేయండి.',
        hi: 'अंगूठों को वक्षस्थल पर हल्के से टिकाएँ और कंधे ढीले छोड़ दें।',
      },
      duration: {
        en: 'Held briefly at the start and end of every round.',
        te: 'ప్రతి రౌండ్ ప్రారంభం మరియు ముగింపులో క్షణకాలం నిలపండి.',
        hi: 'प्रत्येक चक्र के आरंभ व अंत में क्षणभर धारण करें।',
      },
      precautions: {
        en: 'Safe for all ages and levels.',
        te: 'అన్ని వయసుల వారికి మరియు స్థాయిల వారికి సురక్షితం.',
        hi: 'सभी आयु वर्गों और स्तरों के लिए सुरक्षित।',
      },
    },
    {
      name: {
        en: 'Surya Mudra',
        te: 'సూర్య ముద్ర',
        hi: 'सूर्य मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Ring finger folded under thumb tip (practiced before or after rounds).',
        te: 'రౌండ్లకు ముందు లేదా తర్వాత ఉంగరపు వేలును బొటనవేలు కింద మడిచి పట్టుకోవడం.',
        hi: 'चक्रों से पहले या बाद में अनामिका को अंगूठे से हल्के दबाकर मोड़ना।',
      },
      why: {
        en: 'Harmonizes solar vitality and digestion.',
        te: 'సూర్య తేజాన్ని మరియు జీర్ణశక్తిని సమన్వయం చేస్తుంది.',
        hi: 'सौर ऊर्जा और पाचन शक्ति में संतुलन लाती है।',
      },
      how: {
        en: 'Hold calmly seated upright with straight spine.',
        te: 'వెన్నెముక నిటారుగా ఉంచి ప్రశాంతంగా కూర్చుని పట్టుకోండి.',
        hi: 'रीढ़ सीधी रखकर शांत भाव से बैठकर धारण करें।',
      },
      duration: {
        en: '10 minutes.',
        te: '10 నిమిషాలు.',
        hi: '10 मिनट।',
      },
      precautions: {
        en: 'Avoid if feeling excess body heat or fever.',
        te: 'అధిక శరీర ఉష్ణం లేదా జ్వరం ఉన్నప్పుడు నివారించండి.',
        hi: 'अधिक शारीरिक गर्मी या बुखार में न करें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: 'Slow Mindful Rounds (3–4 Rounds)',
        te: 'నెమ్మదైన ఏకాగ్ర రౌండ్లు (3–4 రౌండ్లు)',
        hi: 'धीमे सजग चक्र (3–4 चक्र)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Holding each of the 12 postures for 2–3 breaths to refine alignment, spinal extension, and hamstring flexibility.',
        te: 'భంగిమ అమరిక, వెన్నెముక విస్తరణ మరియు కండరాల సాగుబాటును మెరుగుపరుచుకోవడానికి ప్రతి ఆసనాన్ని 2–3 శ్వాసలు నిలపడం.',
        hi: 'संरेखण, रीढ़ विस्तार और हैमस्ट्रिंग लचीलेपन को निखारने हेतु प्रत्येक आसन को 2–3 श्वास रोकना।',
      },
      why: {
        en: 'Builds deep body awareness, joint safety, and foundational strength.',
        te: 'లోతైన శరీర అవగాహన, కీళ్ల భద్రత మరియు ప్రాథమిక బలాన్ని నిర్మిస్తుంది.',
        hi: 'गहरी शारीरिक जागरूकता, जोड़ों की सुरक्षा और आधारभूत शक्ति बनाता है।',
      },
      how: {
        en: 'Perform 3–4 unhurried rounds at the start of practice.',
        te: 'సాధన ప్రారంభంలో తొందరపడకుండా 3–4 రౌండ్లు చేయండి.',
        hi: 'अभ्यास की शुरुआत में शांति से 3–4 चक्र करें।',
      },
      precautions: {
        en: 'Bend knees slightly in Padahastasana if lower back or hamstrings are tight; step knees down in Ashtanga Namaskara.',
        te: 'నడుము లేదా తొడల వెనుక భాగం బిగుతుగా ఉంటే పాదహస్తాసనంలో మోకాళ్లను కొద్దిగా వంచండి.',
        hi: 'कमर या हैमस्ट्रिंग जकड़े हों तो पादहस्तासन में घुटने हल्के मोड़ें और अष्टांग नमस्कार में घुटने पहले टिकाएँ।',
      },
    },
    {
      name: {
        en: 'Medium-Paced Flow Rounds (4–8 Rounds)',
        te: 'మధ్యస్థ వేగపు ప్రవాహ రౌండ్లు (4–8 రౌండ్లు)',
        hi: 'मध्यम गति के प्रवाह चक्र (4–8 चक्र)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Flowing smoothly at 1 breath per posture through the 12 steps.',
        te: 'ప్రతి ఆసనానికి ఒక శ్వాస చొప్పున 12 దశలలో మృదువుగా సాగే క్రమం.',
        hi: 'प्रत्येक आसन पर एक श्वास के साथ 12 चरणों का सहज प्रवाह।',
      },
      why: {
        en: 'Builds cardiovascular stamina, core strength, and metabolic warmth.',
        te: 'హృదయ సహనశక్తి, కోర్ బలం మరియు జీవక్రియ ఉష్ణాన్ని పెంచుతుంది.',
        hi: 'हृदय सहनशक्ति, कोर शक्ति और चयापचय ऊष्मा बढ़ाता है।',
      },
      how: {
        en: 'Complete 4–8 continuous rounds alternating leading leg each round.',
        te: 'ప్రతి రౌండ్‌లో ముందు వేసే కాలును మారుస్తూ 4–8 నిరంతర రౌండ్లు పూర్తి చేయండి.',
        hi: 'हर चक्र में अगला पैर बदलते हुए 4–8 निरंतर चक्र पूर्ण करें।',
      },
      precautions: {
        en: 'Avoid fast rounds with uncontrolled high BP, hernia, pregnancy, or acute back/wrist injury.',
        te: 'నియంత్రణ లేని అధిక రక్తపోటు, హెర్నియా, గర్భధారణ లేదా తీవ్ర వెన్ను/మణికట్టు గాయం ఉంటే వేగవంతమైన రౌండ్లను నివారించండి.',
        hi: 'अनियंत्रित उच्च रक्तचाप, हर्निया, गर्भावस्था या गंभीर पीठ/कलाई चोट में तेज़ चक्र न करें।',
      },
    },
  ],
  step5Relaxation: {
    en: 'Take a mandatory 5–10 minute Shavasana immediately after completing Surya Namaskara until heart rate and breath return completely to baseline.',
    te: 'హృదయ స్పందన మరియు శ్వాస సాధారణ స్థితికి వచ్చే వరకు సూర్య నమస్కారాలు ముగించిన వెంటనే తప్పనిసరిగా 5–10 నిమిషాలు శవాసనం చేయండి.',
    hi: 'सूर्य नमस्कार पूर्ण होने के तुरंत बाद हृदय गति और श्वास सामान्य होने तक अनिवार्य रूप से 5–10 मिनट शवासन करें।',
  },
  step5LifestyleTips: {
    en: [
      'Best practiced at sunrise facing east for natural solar rhythm.',
      'Always practice on an empty stomach (at least 3–4 hours after a meal).',
      'Increase round counts gradually over weeks to honor joint comfort.',
    ],
    te: [
      'సహజ సూర్య లయ కోసం సూర్యోదయ వేళ తూర్పు ముఖంగా సాధన చేయడం ఉత్తమం.',
      'ఎల్లప్పుడూ ఖాళీ కడుపుతో (భోజనం తర్వాత కనీసం 3–4 గంటలకు) సాధన చేయండి.',
      'కీళ్ల సౌకర్యాన్ని గౌరవిస్తూ వారాల్లో దశలవారీగా రౌండ్ల సంఖ్యను పెంచుకోండి.',
    ],
    hi: [
      'प्राकृतिक सौर लय हेतु सूर्योदय के समय पूर्व दिशा की ओर अभ्यास करना सर्वोत्तम है।',
      'हमेशा खाली पेट (भोजन के कम से कम 3–4 घंटे बाद) अभ्यास करें।',
      'जोड़ों के आराम का ध्यान रखते हुए सप्ताह दर सप्ताह चक्रों की संख्या धीरे-धीरे बढ़ाएँ।',
    ],
  },
};

const ZUMBA_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Zumba is a high-energy, dance-based aerobic fitness program combining Latin and international rhythms with interval cardio choreography—boosting cardiovascular stamina, calorie expenditure, coordination, and endorphin mood elevation. Pairing Zumba with yogic breathwork and cool-down stretches prevents muscle soreness and overstimulation.',
    te: 'జుంబా అనేది లాటిన్ మరియు అంతర్జాతీయ లయలను ఇంటర్వెల్ కార్డియో నృత్యంతో మేళవించే శక్తివంతమైన ఏరోబిక్ ఫిట్‌నెస్ కార్యక్రమం. ఇది హృదయ సహనశక్తి, క్యాలరీ వ్యయం, శరీర సమన్వయం మరియు మానసిక ఉల్లాసాన్ని పెంచుతుంది. దీన్ని యోగ శ్వాస మరియు కూల్-డౌన్ స్ట్రెచ్‌లతో జత చేయడం వల్ల కండరాల నొప్పి మరియు అధిక ఉత్తేజం తగ్గుతాయి.',
    hi: 'ज़ुम्बा एक ऊर्जावान नृत्य-आधारित एरोबिक फिटनेस कार्यक्रम है जो लैटिन एवं अंतरराष्ट्रीय लय को इंटरवल कार्डियो नृत्य के साथ जोड़ता है—जो हृदय सहनशक्ति, कैलोरी व्यय, समन्वय और मानसिक उत्साह बढ़ाता है। इसे योगिक श्वास और कूल-डाउन स्ट्रेच के साथ जोड़ने से मांसपेशियों की जकड़न व अति-उत्तेजना नहीं होती।',
  },
  step2Pranayamas: [
    {
      name: {
        en: 'Sheetali / Slow Nasal Recovery Breathing (Post-Session Cool-Down)',
        te: 'శీతలీ / నెమ్మదైన నాసికా విశ్రాంతి శ్వాస (కూల్-డౌన్)',
        hi: 'शीतली / धीमी नासिक पुनर्प्राप्ति श्वास (कूल-डाउन)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Inhaling slowly through the nose (or rolled tongue in warm weather) and lengthening exhalations after dancing.',
        te: 'నృత్యం తర్వాత ముక్కు ద్వారా (లేదా వేడి వాతావరణంలో చుట్టిన నాలుక ద్వారా) నెమ్మదిగా శ్వాస తీసుకుని నిచ్ఛ్వాసాన్ని దీర్ఘంగా వదలడం.',
        hi: 'नृत्य के बाद नाक से (या गर्म मौसम में मुड़ी जीभ से) धीरे श्वास लेकर रेचन को लंबा करना।',
      },
      why: {
        en: 'Gradually lowers elevated heart rate and cools internal body heat generated during cardio.',
        te: 'పెరిగిన హృదయ స్పందనను క్రమంగా తగ్గించి, కార్డియో వల్ల కలిగిన శరీర ఉష్ణాన్ని చల్లబరుస్తుంది.',
        hi: 'बढ़ी हुई हृदय गति को धीरे-धीरे सामान्य करता है और कार्डियो से उत्पन्न आंतरिक गर्मी शांत करता है।',
      },
      how: {
        en: '5–6 minutes seated comfortably once breathing settles.',
        te: 'శ్వాస స్థిరపడిన తర్వాత హాయిగా కూర్చుని 5–6 నిమిషాలు చేయండి.',
        hi: 'श्वास स्थिर होने के बाद आराम से बैठकर 5–6 मिनट करें।',
      },
      when: {
        en: 'Immediately after your Zumba cool-down walk.',
        te: 'జుంబా కూల్-డౌన్ నడక ముగిసిన వెంటనే.',
        hi: 'ज़ुम्बा कूल-डाउन वॉक के तुरंत बाद।',
      },
      whoAndPrecautions: {
        en: 'Never practice rapid breathwork immediately while out of breath; avoid Sheetali in cold weather or asthma.',
        te: 'ఆయాసంగా ఉన్నప్పుడు వేగవంతమైన శ్వాస చేయకండి; చల్లని వాతావరణంలో లేదా ఆస్తమా ఉంటే శీతలీ నివారించండి.',
        hi: 'हाँफते समय तेज़ श्वास अभ्यास न करें; ठंडे मौसम या अस्थमा में शीतली से बचें।',
      },
    },
    {
      name: {
        en: 'Dirga Pranayama (Three-Part Belly-Rib Breath)',
        te: 'దీర్ఘ ప్రాణాయామం (త్రి-భాగ శ్వాస)',
        hi: 'दीर्घ प्राणायाम (त्रि-भाग श्वास)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Deep diaphragmatic breathing before warm-up.',
        te: 'వార్మ్-అప్‌కు ముందు చేసే లోతైన ఉదర శ్వాస.',
        hi: 'वार्म-अप से पूर्व किया जाने वाला गहरा डायाफ्रामैटिक श्वास।',
      },
      why: {
        en: 'Expands aerobic lung capacity for sustained dance stamina.',
        te: 'నిరంతర నృత్య సహనశక్తి కోసం ఊపిరితిత్తుల సామర్థ్యాన్ని పెంచుతుంది.',
        hi: 'निरंतर नृत्य सहनशक्ति हेतु फेफड़ों की एरोबिक क्षमता बढ़ाता है।',
      },
      how: {
        en: '3–5 minutes before starting.',
        te: 'ప్రారంభించే ముందు 3–5 నిమిషాలు చేయండి.',
        hi: 'शुरू करने से पहले 3–5 मिनट करें।',
      },
      when: {
        en: 'Before warm-up tracks.',
        te: 'వార్మ్-అప్ పాటలకు ముందు.',
        hi: 'वार्म-अप से पहले।',
      },
      whoAndPrecautions: {
        en: 'Safe for all; breathe smoothly without force.',
        te: 'అందరికీ సురక్షితం; బలవంతం లేకుండా మృదువుగా శ్వాసించండి.',
        hi: 'सभी के लिए सुरक्षित; बिना ज़ोर डाले सहज श्वास लें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: 'Apana Vayu Mudra',
        te: 'అపాన వాయు ముద్ర',
        hi: 'अपान वायु मुद्रा',
      },
      diagram: 'apana-vayu-mudra',
      what: {
        en: 'Index finger to thumb base; middle and ring fingertips to thumb tip.',
        te: 'చూపుడువేలును బొటనవేలు మూలానికి; మధ్య మరియు ఉంగరపు వేళ్ల చివరలను బొటనవేలు చివరకు తాకించండి.',
        hi: 'तर्जनी अंगूठे के आधार पर; मध्यमा व अनामिका अंगूठे के अग्रभाग पर मिलाएँ।',
      },
      why: {
        en: 'Supports healthy cardiovascular recovery after vigorous aerobic exercise.',
        te: 'చురుకైన ఏరోబిక్ వ్యాయామం తర్వాత హృదయ పునరుద్ధరణకు తోడ్పడుతుంది.',
        hi: 'तेज़ एरोबिक व्यायाम के बाद हृदय पुनर्प्राप्ति में सहायक होती है।',
      },
      how: {
        en: 'Hold calmly on both hands while seated after dancing.',
        te: 'నృత్యం తర్వాత కూర్చుని రెండు చేతులతో ప్రశాంతంగా పట్టుకోండి.',
        hi: 'नृत्य के बाद बैठकर दोनों हाथों से शांत भाव से धारण करें।',
      },
      duration: {
        en: '5–10 minutes during cool-down.',
        te: 'కూల్-డౌన్ సమయంలో 5–10 నిమిషాలు.',
        hi: 'कूल-डाउन के दौरान 5–10 मिनट।',
      },
      precautions: {
        en: 'Keep hands relaxed with gentle fingertip contact.',
        te: 'వేళ్ల స్పర్శ సున్నితంగా ఉంచి చేతులను వదులు చేయండి.',
        hi: 'उंगलियों का स्पर्श हल्का और हाथ शिथिल रखें।',
      },
    },
    {
      name: {
        en: 'Prana Mudra',
        te: 'ప్రాణ ముద్ర',
        hi: 'प्राण मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Tips of ring and little fingers touch thumb tip.',
        te: 'ఉంగరపు మరియు చిటికెన వేళ్ల చివరలను బొటనవేలు చివరకు తాకించండి.',
        hi: 'अनामिका और कनिष्ठा उंगलियों के अग्रभाग को अंगूठे के सिरे से मिलाएँ।',
      },
      why: {
        en: 'Replenishes physical vitality and reduces post-cardio fatigue.',
        te: 'శారీరక చైతన్యాన్ని నింపి కార్డియో అనంతర అలసటను తగ్గిస్తుంది.',
        hi: 'शारीरिक ऊर्जा लौटाती है और कार्डियो के बाद की थकान घटाती है।',
      },
      how: {
        en: 'Rest palms upward on thighs with easy breathing.',
        te: 'సులభ శ్వాసతో అరచేతులను తొడలపై పైకి ఉంచి విశ్రాంతి తీసుకోండి.',
        hi: 'सहज श्वास के साथ हथेलियाँ जांघों पर ऊपर रखकर बैठें।',
      },
      duration: {
        en: '10 minutes.',
        te: '10 నిమిషాలు.',
        hi: '10 मिनट।',
      },
      precautions: {
        en: 'Safe for regular post-cardio recovery.',
        te: 'కార్డియో అనంతర విశ్రాంతికి నిరంతరం సురక్షితం.',
        hi: 'नियमित कार्डियो रिकवरी हेतु सुरक्षित।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: 'Dynamic Warm-Up & Low-Impact Rhythmic Steps (Core Routine)',
        te: 'డైనమిక్ వార్మ్-అప్ & తక్కువ ఒత్తిడి లయబద్ధ అడుగులు',
        hi: 'डायनामिक वार्म-अप एवं लो-इम्पैक्ट लयबद्ध कदम',
      },
      diagram: 'default-asana',
      what: {
        en: '5-minute joint mobility and basic step-touch/march intervals before high-tempo tracks, keeping knees soft and core engaged.',
        te: 'వేగవంతమైన పాటలకు ముందు మోకాళ్లను మృదువుగా ఉంచి, కోర్‌ను చురుకుగా ఉంచుతూ 5 నిమిషాల కీళ్ల కదలిక మరియు స్టెప్-టచ్/మార్చ్ సాధన.',
        hi: 'तेज़ संगीत से पहले घुटनों को हल्का मोड़कर व कोर सक्रिय रखते हुए 5 मिनट की जोड़-गतिशीलता और स्टेप-टच/मार्च अभ्यास।',
      },
      why: {
        en: 'Protects ankles, knees, and lower back during pivots and turns.',
        te: 'తిరిగేటప్పుడు చీలమండలు, మోకాళ్లు మరియు నడుమును రక్షిస్తుంది.',
        hi: 'घूमने व मुड़ने के दौरान टखनों, घुटनों और कमर की सुरक्षा करता है।',
      },
      how: {
        en: 'Build intensity gradually during the first 5 minutes of every session.',
        te: 'ప్రతి సెషన్ మొదటి 5 నిమిషాలలో వేగాన్ని క్రమంగా పెంచండి.',
        hi: 'हर सत्र के शुरुआती 5 मिनट में तीव्रता धीरे-धीरे बढ़ाएँ।',
      },
      precautions: {
        en: 'Wear supportive cross-training sneakers during Zumba; modify jumps if you have knee pain or high BP.',
        te: 'జుంబా సమయంలో మద్దతునిచ్చే స్పోర్ట్స్ షూస్ ధరించండి; మోకాలి నొప్పి లేదా అధిక రక్తపోటు ఉంటే దూకడాన్ని తగ్గించండి.',
        hi: 'ज़ुम्बा के दौरान सपोर्टिव स्पोर्ट्स जूते पहनें; घुटने के दर्द या उच्च रक्तचाप में कूद वाले स्टेप बदलें।',
      },
    },
    {
      name: {
        en: 'Post-Zumba Yoga Cool-Down Stretches (Adho Mukha Svanasana, Trikonasana & Supta Matsyendrasana)',
        te: 'జుంబా అనంతర యోగ కూల్-డౌన్ స్ట్రెచెస్ (అధోముఖ శ్వానాసనం, త్రికోణాసనం & సుప్త మత్స్యేంద్రాసనం)',
        hi: 'ज़ुम्बा के बाद योग कूल-डाउन (अधोमुख श्वानासन, त्रिकोणासन एवं सुप्त मत्स्येंद्रासन)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Downward-Facing Dog for calves/hamstrings, Triangle Pose for lateral waist, and Supine Spinal Twist for lumbar release.',
        te: 'పిక్కలు/తొడల వెనుక భాగానికి అధోముఖ శ్వానాసనం, నడుము పక్కలకు త్రికోణాసనం, మరియు వెన్నెముక విశ్రాంతికి సుప్త మత్స్యేంద్రాసనం.',
        hi: 'पिंडलियों व हैमस्ट्रिंग के लिए अधोमुख श्वानासन, कमर के पार्श्व भाग हेतु त्रिकोणासन और रीढ़ मुक्ति हेतु सुप्त मत्स्येंद्रासन।',
      },
      why: {
        en: 'Prevents lactic acid stiffness and lengthens tightened dance muscles.',
        te: 'లాక్టిక్ యాసిడ్ బిగుతును తగ్గించి, బిగుసుకున్న నృత్య కండరాలను సాగదీస్తుంది.',
        hi: 'लैक्टिक एसिड की जकड़न रोकता है और तनी हुई मांसपेशियों को लंबा करता है।',
      },
      how: {
        en: 'Hold each stretch 20–30 seconds per side on a barefoot yoga mat.',
        te: 'చెప్పులు లేకుండా యోగ మ్యాట్‌పై ఒక్కో వైపు 20–30 సెకన్లు నిలపండి.',
        hi: 'योग मैट पर नंगे पैर प्रत्येक ओर 20–30 सेकंड तक रोकें।',
      },
      precautions: {
        en: 'Move into twists gently and never bounce during cool-down stretches.',
        te: 'ట్విస్టులలో మెల్లగా వెళ్లండి మరియు స్ట్రెచింగ్ సమయంలో ఎప్పుడూ బౌన్స్ చేయకండి.',
        hi: 'ट्विस्ट में धीरे जाएं और स्ट्रेच के दौरान झटके न लगाएँ।',
      },
    },
  ],
  step5Relaxation: {
    en: 'Practice 8–10 minute Shavasana after stretching so the nervous system shifts from sympathetic excitement to parasympathetic repair.',
    te: 'స్ట్రెచింగ్ తర్వాత నాడీ వ్యవస్థ ఉత్తేజం నుండి పునరుద్ధరణ స్థితికి మారేందుకు 8–10 నిమిషాలు శవాసనం చేయండి.',
    hi: 'स्ट्रेचिंग के बाद तंत्रिका तंत्र को उत्तेजना से पुनर्प्राप्ति अवस्था में लाने हेतु 8–10 मिनट शवासन करें।',
  },
  step5LifestyleTips: {
    en: [
      'Hydrate with water and natural electrolytes before and after Zumba sessions.',
      'Wear cushioned, supportive footwear for dance cardio and switch to barefoot only on the yoga mat.',
      'Balance high-energy dance days with calm restorative yoga days.',
    ],
    te: [
      'జుంబా సెషన్లకు ముందు మరియు తర్వాత నీరు, సహజ ఎలక్ట్రోలైట్లతో హైడ్రేషన్ నిర్వహించండి.',
      'డాన్స్ కార్డియోకు మద్దతునిచ్చే షూస్ ధరించి, కూల్-డౌన్ యోగ మ్యాట్‌పై మాత్రమే చెప్పులు తీయండి.',
      'శక్తివంతమైన నృత్య రోజులను ప్రశాంతమైన పునరుద్ధరణ యోగ రోజులతో సమతుల్యం చేయండి.',
    ],
    hi: [
      'ज़ुम्बा सत्र से पहले और बाद में पानी व प्राकृतिक इलेक्ट्रोलाइट्स लें।',
      'डांस कार्डियो में कुशन वाले जूते पहनें और केवल योग मैट पर नंगे पैर अभ्यास करें।',
      'ऊर्जावान नृत्य दिनों को शांत रेस्टोरेटिव योग दिनों के साथ संतुलित रखें।',
    ],
  },
};

const PHYSIOTHERAPY_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Physiotherapy focuses on evidence-based musculoskeletal and neurological rehabilitation—restoring joint range of motion, neuromuscular control, and pain-free functional strength after injuries, surgeries, or chronic postural strain. Integrating yogic breath awareness and gentle mudras accelerates tissue healing and lowers pain-guarding tension.',
    te: 'ఫిజియోథెరపీ గాయాలు, శస్త్రచికిత్సలు లేదా దీర్ఘకాలిక భంగిమ ఒత్తిడి తర్వాత కీళ్ల కదలిక, నాడీ-కండర నియంత్రణ మరియు నొప్పి లేని శక్తిని పునరుద్ధరించే శాస్త్రీయ పునరావాస విధానం. దీనికి యోగ శ్వాస మరియు సౌమ్య ముద్రలను జోడించడం వల్ల కణజాలం త్వరగా నయమై నొప్పి వల్ల కలిగే బిగుతు తగ్గుతుంది.',
    hi: 'फ़िज़ियोथेरेपी चोट, शल्य-चिकित्सा या दीर्घकालिक मुद्रा तनाव के बाद जोड़ों की गति, न्यूरोमस्कुलर नियंत्रण और दर्दरहित शक्ति लौटाने पर केंद्रित है। योगिक श्वास जागरूकता और सौम्य मुद्राओं को जोड़ने से ऊतक मरम्मत तेज़ होती है और दर्द-जनित जकड़न कम होती है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: 'Diaphragmatic Relaxation Breathing (4-Count Inhale, 6-Count Exhale)',
        te: 'డయాఫ్రాగ్మాటిక్ విశ్రాంతి శ్వాస (4 కౌంట్లు ఉచ్ఛ్వాసం, 6 కౌంట్లు నిచ్ఛ్వాసం)',
        hi: 'डायाफ्रामैटिक विश्राम श्वास (4 गिनती लेना, 6 गिनती छोड़ना)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Slow abdominal breathing synchronized with gentle rehabilitation movements.',
        te: 'సౌమ్య పునరావాస కదలికలతో సమన్వయం చేస్తూ చేసే నెమ్మదైన ఉదర శ్వాస.',
        hi: 'सौम्य पुनर्वास अभ्यासों के साथ तालमेल में की जाने वाली धीमी उदर श्वास।',
      },
      why: {
        en: 'Reduces protective muscle spasm (guarding) around injured joints and improves local blood oxygenation.',
        te: 'గాయపడిన కీళ్ల చుట్టూ ఉండే రక్షణాత్మక కండరాల బిగుతును తగ్గించి, స్థానిక ఆక్సిజన్ రక్త ప్రసరణను మెరుగుపరుస్తుంది.',
        hi: 'चोटिल जोड़ों के आसपास सुरक्षात्मक मांसपेशी जकड़न घटाता है और स्थानीय रक्त ऑक्सीजन सुधारता है।',
      },
      how: {
        en: '5–8 minutes before and during rehab exercises.',
        te: 'పునరావాస వ్యాయామాలకు ముందు మరియు సమయంలో 5–8 నిమిషాలు.',
        hi: 'रिहैब अभ्यास से पूर्व और दौरान 5–8 मिनट।',
      },
      when: {
        en: 'Before every physiotherapy session and during gentle holds.',
        te: 'ప్రతి ఫిజియోథెరపీ సెషన్‌కు ముందు మరియు సౌమ్య హోల్డ్స్ సమయంలో.',
        hi: 'प्रत्येक फ़िज़ियोथेरेपी सत्र से पूर्व और अभ्यास के दौरान।',
      },
      whoAndPrecautions: {
        en: 'Safe for all rehab stages; exhale slowly during the challenging phase of movement.',
        te: 'అన్ని పునరావాస దశలలో సురక్షితం; కదలిక కష్టమైన సమయంలో నెమ్మదిగా నిచ్ఛ్వాసం చేయండి.',
        hi: 'सभी पुनर्वास चरणों में सुरक्षित; कठिन गति के समय धीरे श्वास छोड़ें।',
      },
    },
    {
      name: {
        en: 'Nadi Shodhana (Alternate Nostril Breathing)',
        te: 'నాడీ శోధన (ప్రత్యామ్నాయ నాసికా శ్వాస)',
        hi: 'नाड़ी शोधन (अनुलोम-विलोम)',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Calm alternate nostril breathing without breath retention.',
        te: 'కుంభకం లేకుండా ప్రశాంతంగా చేసే ప్రత్యామ్నాయ నాసికా శ్వాస.',
        hi: 'बिना श्वास रोके शांत भाव से किया जाने वाला अनुलोम-विलोम।',
      },
      why: {
        en: 'Eases frustration, sleep disruption, and nervous sensitivity during physical recovery.',
        te: 'పునరుద్ధరణ సమయంలో కలిగే అసహనం, నిద్ర ఆటంకం మరియు నాడీ సున్నితత్వాన్ని తగ్గిస్తుంది.',
        hi: 'शारीरिक रिकवरी के दौरान मानसिक बेचैनी, नींद की समस्या और तंत्रिका संवेदनशीलता शांत करता है।',
      },
      how: {
        en: '8 minutes daily.',
        te: 'రోజుకు 8 నిమిషాలు చేయండి.',
        hi: 'प्रतिदिन 8 मिनट करें।',
      },
      when: {
        en: 'Morning or before bedtime.',
        te: 'ఉదయం లేదా నిద్రకు ముందు.',
        hi: 'सुबह या सोने से पहले।',
      },
      whoAndPrecautions: {
        en: 'Support arm on a pillow if shoulder surgery limits lifting.',
        te: 'భుజం శస్త్రచికిత్స ఉంటే చేయి కింద దిండు ఆసరా తీసుకోండి.',
        hi: 'कंधे की शल्य-चिकित्सा में हाथ को तकिए का सहारा दें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: 'Sandhi Mudra (Joint Recovery Mudra)',
        te: 'సంధి ముద్ర (కీళ్ల పునరుద్ధరణ ముద్ర)',
        hi: 'संधि मुद्रा (जोड़ पुनर्प्राप्ति मुद्रा)',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Right thumb tip touches ring fingertip; left thumb tip touches middle fingertip.',
        te: 'కుడి బొటనవేలు చివరను ఉంగరపు వేలు చివరకు; ఎడమ బొటనవేలు చివరను మధ్య వేలు చివరకు తాకించండి.',
        hi: 'दाएँ अंगूठे के सिरे को अनामिका से और बाएँ अंगूठे के सिरे को मध्यमा से मिलाएँ।',
      },
      why: {
        en: 'Traditionally supports joint lubrication and tissue recovery.',
        te: 'సంప్రదాయకంగా కీళ్ల తేమకు మరియు కణజాల పునరుద్ధరణకు తోడ్పడుతుంది.',
        hi: 'पारंपरिक रूप से जोड़ों के स्नेहन और ऊतक पुनर्प्राप्ति में सहायक मानी जाती है।',
      },
      how: {
        en: 'Hold gently while seated or lying comfortably supported.',
        te: 'ఆసరాతో కూర్చుని లేదా పడుకుని సున్నితంగా పట్టుకోండి.',
        hi: 'सहारे के साथ बैठकर या लेटकर हल्के से धारण करें।',
      },
      duration: {
        en: '15 minutes twice daily.',
        te: 'రోజుకు రెండుసార్లు 15 నిమిషాలు.',
        hi: 'प्रतिदिन दो बार 15–15 मिनट।',
      },
      precautions: {
        en: 'Complementary support only; continue prescribed clinical physiotherapy.',
        te: 'ఇది సహాయక సాధన మాత్రమే; వైద్యులు సూచించిన ఫిజియోథెరపీని కొనసాగించండి.',
        hi: 'यह सहायक अभ्यास है; चिकित्सकीय फ़िज़ियोथेरेपी नियमित जारी रखें।',
      },
    },
    {
      name: {
        en: 'Vayu Mudra',
        te: 'వాయు ముద్ర',
        hi: 'वायु मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Index finger folded under the thumb.',
        te: 'చూపుడువేలును బొటనవేలు కింద మడిచి సున్నితంగా పట్టుకోండి.',
        hi: 'तर्जनी उंगली को अंगूठे के नीचे हल्के से मोड़ें।',
      },
      why: {
        en: 'Calms nerve irritation, stiffness, and localized musculoskeletal aches.',
        te: 'నరాల చిరాకు, బిగుతు మరియు కండరాల నొప్పులను శాంతింపజేస్తుంది.',
        hi: 'तंत्रिका उत्तेजना, जकड़न और स्थानीय मांसपेशीय दर्द को शांत करती है।',
      },
      how: {
        en: 'Keep other three fingers straight and comfortable.',
        te: 'మిగిలిన మూడు వేళ్లను నిటారుగా మరియు హాయిగా ఉంచండి.',
        hi: 'अन्य तीन उंगलियाँ सीधी और आरामदायक रखें।',
      },
      duration: {
        en: '10–15 minutes.',
        te: '10–15 నిమిషాలు.',
        hi: '10–15 मिनट।',
      },
      precautions: {
        en: 'Release gently if fingers feel stiff or numb.',
        te: 'వేళ్లలో బిగుతు లేదా తిమ్మిరి అనిపిస్తే మెల్లగా వదలండి.',
        hi: 'उंगलियों में जकड़न या सुन्नपन हो तो धीरे छोड़ दें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: 'Isometric Activation & Joint Mobilization (Pawanmuktasana Series 1)',
        te: 'ఐసోమెట్రిక్ యాక్టివేషన్ & కీళ్ల కదలిక (పవనముక్తాసన శ్రేణి 1)',
        hi: 'आइसोमेट्रिक सक्रियता एवं जोड़ संचलन (पवनमुक्तासन शृंखला 1)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Non-weight-bearing ankle pumps, heel slides, isometric quadriceps/glute sets, and gentle scapular retractions.',
        te: 'బరువు లేని యాంకిల్ పంప్స్, హీల్ స్లైడ్స్, స్థిర తొడ/పిరుదు కండర సంకోచాలు మరియు సౌమ్య భుజ వెనుక కదలికలు.',
        hi: 'बिना भार डाले एंकल पंप, हील स्लाइड, स्थिर क्वाड्रिसेप्स/ग्लूट संकुचन और सौम्य कंधा रिट्रैक्शन।',
      },
      why: {
        en: 'Maintains muscle tone and synovial circulation without stressing healing tissues.',
        te: 'నయమవుతున్న కణజాలంపై ఒత్తిడి లేకుండా కండర బలాన్ని మరియు కీళ్ల ద్రవ ప్రసరణను కాపాడుతుంది.',
        hi: 'ठीक हो रहे ऊतकों पर दबाव डाले बिना मांसपेशी शक्ति और सिनोवियल संचार बनाए रखता है।',
      },
      how: {
        en: '10 slow repetitions, 1–2 sets daily as prescribed.',
        te: 'సూచించిన విధంగా రోజుకు 1–2 సెట్లలో 10 నెమ్మదైన పునరావృతాలు చేయండి.',
        hi: 'परामर्श अनुसार प्रतिदिन 1–2 सेट में 10 धीमी आवृत्तियाँ करें।',
      },
      precautions: {
        en: 'Stop immediately if sharp, shooting, or pinching pain occurs.',
        te: 'తీవ్రమైన లేదా సూదితో గుచ్చినట్లు నొప్పి కలిగితే వెంటనే ఆపండి.',
        hi: 'तेज़, चुभने वाला या झनझनाता दर्द होने पर तुरंत रुकें।',
      },
    },
    {
      name: {
        en: 'Supported Restorative Alignments (Salamba Setu Bandhasana & Wall-Supported Postures)',
        te: 'ఆసరాతో పునరుద్ధరణ ఆసనాలు (సాలంబ సేతు బంధాసనం & గోడ ఆసరా భంగిమలు)',
        hi: 'सहारायुक्त पुनर्स्थापनात्मक आसन (सालंब सेतु बंधासन एवं दीवार-समर्थित मुद्राएँ)',
      },
      diagram: 'viparita-karani',
      what: {
        en: 'Using bolsters, straps, and chairs to support weak or recovering limbs safely.',
        te: 'బలహీనమైన లేదా కోలుకుంటున్న అవయవాలకు సురక్షిత ఆసరా కోసం బోల్స్టర్లు, స్ట్రాప్స్ మరియు కుర్చీలను ఉపయోగించడం.',
        hi: 'कमज़ोर या ठीक हो रहे अंगों को सुरक्षित सहारा देने हेतु बोल्स्टर, स्ट्रैप और कुर्सी का उपयोग।',
      },
      why: {
        en: 'Bridges the gap between clinical physiotherapy and independent daily movement.',
        te: 'క్లినికల్ ఫిజియోథెరపీ మరియు స్వతంత్ర రోజువారీ కదలికల మధ్య వారధిగా పనిచేస్తుంది.',
        hi: 'क्लिनिकल फ़िज़ियोथेरेपी और स्वतंत्र दैनिक गतिविधि के बीच सुरक्षित सेतु बनाता है।',
      },
      how: {
        en: 'Hold supported postures comfortably for 1–3 minutes with calm breathing.',
        te: 'ప్రశాంత శ్వాసతో ఆసరా భంగిమలను 1–3 నిమిషాలు హాయిగా నిలపండి.',
        hi: 'शांत श्वास के साथ सहारायुक्त आसनों को 1–3 मिनट आराम से रोकें।',
      },
      precautions: {
        en: "Strictly follow your physiotherapist's range-of-motion limits.",
        te: 'మీ ఫిజియోథెరపిస్ట్ సూచించిన కదలిక పరిమితులను ఖచ్చితంగా పాటించండి.',
        hi: 'अपने फ़िज़ियोथेरेपिस्ट की निर्धारित गति सीमाओं का सख्ती से पालन करें।',
      },
    },
  ],
  step5Relaxation: {
    en: 'End with 10-minute propped Shavasana, placing pillows to support the injured joint in a neutral, pain-free angle.',
    te: 'గాయపడిన కీలుకు నొప్పి లేని సహజ కోణంలో దిండ్ల ఆసరా ఇస్తూ 10 నిమిషాలు శవాసనం చేయండి.',
    hi: 'चोटिल जोड़ को आरामदायक व दर्दरहित कोण में तकिए का सहारा देते हुए 10 मिनट शवासन करें।',
  },
  step5LifestyleTips: {
    en: [
      'Consistency with gentle daily prescribed repetitions matters far more than intensity.',
      'Ensure adequate protein, vitamin D, and calcium for tissue and bone repair.',
      'Favor anti-inflammatory whole foods and report any swelling or worsening pain promptly.',
    ],
    te: [
      'తీవ్రత కంటే సూచించిన సౌమ్య వ్యాయామాలను ప్రతిరోజూ నిరంతరంగా చేయడం ఎంతో ముఖ్యం.',
      'కణజాలం మరియు ఎముకల పునరుద్ధరణకు తగినంత ప్రోటీన్, విటమిన్ D మరియు కాల్షియం తీసుకోండి.',
      'వాపు తగ్గించే సంపూర్ణ ఆహారాలను ఎంచుకోండి; నొప్పి లేదా వాపు పెరిగితే వెంటనే వైద్యునికి తెలియజేయండి.',
    ],
    hi: [
      'तीव्रता की तुलना में निर्धारित सौम्य अभ्यासों की दैनिक निरंतरता अधिक लाभदायक होती है।',
      'ऊतक व हड्डी की मरम्मत के लिए पर्याप्त प्रोटीन, विटामिन D और कैल्शियम लें।',
      'सूजन-रोधी संपूर्ण आहार अपनाएँ और दर्द या सूजन बढ़ने पर तुरंत चिकित्सक को सूचित करें।',
    ],
  },
};

const FITNESS_GYM_COACH_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Structured strength and resistance training builds lean muscle mass, bone mineral density, resting metabolic rate, and functional power. Combining gym workouts with yogic mobility, core bracing breathwork, and Shavasana prevents joint stiffness, lowers post-lifting cortisol, and accelerates muscular recovery.',
    te: 'వ్యవస్థీకృత స్ట్రెంగ్త్ మరియు రెసిస్టెన్స్ శిక్షణ కండర బలం, ఎముక సాంద్రత, జీవక్రియ రేటు మరియు దైనందిన శక్తిని పెంచుతుంది. జిమ్ వ్యాయామాలను యోగ మొబిలిటీ, కోర్ బ్రీతింగ్ మరియు శవాసనంతో జత చేయడం వల్ల కీళ్ల బిగుతు తగ్గి, కార్టిసాల్ నియంత్రణలో ఉండి కండరాల పునరుద్ధరణ వేగవంతమవుతుంది.',
    hi: 'संरचित शक्ति और प्रतिरोध प्रशिक्षण मांसपेशी द्रव्यमान, अस्थि घनत्व, चयापचय दर और कार्यात्मक शक्ति बढ़ाता है। जिम वर्कआउट को योगिक मोबिलिटी, कोर ब्रेसिंग श्वास और शवासन से जोड़ने पर जोड़ों की जकड़न नहीं होती, कोर्टिसोल घटता है और रिकवरी तेज़ होती है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: 'Intra-Abdominal Bracing & Ujjayi Recovery Breath',
        te: 'కోర్ బ్రేసింగ్ & ఉజ్జాయి విశ్రాంతి శ్వాస',
        hi: 'इंट्रा-एब्डॉमिनल ब्रेसिंग एवं उज्जायी रिकवरी श्वास',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Engaging 360-degree diaphragmatic core pressure before heavy lifts (never holding breath excessively to dizziness), followed by slow Ujjayi nasal breathing between sets.',
        te: 'బరువు ఎత్తే ముందు 360-డిగ్రీల ఉదర కోర్ బలాన్ని స్థిరపరచి (తలతిరిగేలా ఎక్కువసేపు శ్వాస ఆపకుండా), సెట్ల మధ్య నెమ్మదిగా ఉజ్జాయి నాసికా శ్వాస చేయడం.',
        hi: 'भारी लिफ़्ट से पहले 360-डिग्री कोर दबाव सक्रिय करें (चक्कर आने तक श्वास न रोकें) और सेट के बीच धीमी उज्जायी नासिक श्वास लें।',
      },
      why: {
        en: 'Protects the lumbar spine under load and speeds heart-rate recovery between sets.',
        te: 'బరువు ఉన్నప్పుడు నడుము వెన్నెముకను రక్షిస్తుంది మరియు సెట్ల మధ్య హృదయ స్పందనను త్వరగా స్థిరపరుస్తుంది.',
        hi: 'भार उठाते समय कमर की रीढ़ की रक्षा करता है और सेट के बीच हृदय गति जल्दी सामान्य करता है।',
      },
      how: {
        en: '4–5 slow nasal breaths between sets.',
        te: 'సెట్ల మధ్య 4–5 నెమ్మదైన నాసికా శ్వాసలు చేయండి.',
        hi: 'सेट के बीच 4–5 धीमी नासिक श्वास लें।',
      },
      when: {
        en: 'Throughout resistance training sessions.',
        te: 'రెసిస్టెన్స్ శిక్షణ సెషన్ అంతటా.',
        hi: 'संपूर्ण स्ट्रेंथ ट्रेनिंग सत्र के दौरान।',
      },
      whoAndPrecautions: {
        en: 'Avoid prolonged Valsalva breath-holding if you have high BP or cardiovascular risk.',
        te: 'అధిక రక్తపోటు లేదా గుండె సమస్యల ప్రమాదం ఉన్నవారు శ్వాసను ఎక్కువసేపు ఆపివేయడం (వాల్సల్వా) నివారించండి.',
        hi: 'उच्च रक्तचाप या हृदय जोखिम में लंबे समय तक श्वास रोकने (वालसल्वा) से बचें।',
      },
    },
    {
      name: {
        en: 'Bhramari Pranayama (Post-Workout Nervous Down-Regulation)',
        te: 'భ్రామరీ ప్రాణాయామం (వ్యాయామానంతర ప్రశాంతత)',
        hi: 'भ्रामरी प्राणायाम (वर्कआउट के बाद तंत्रिका शांति)',
      },
      diagram: 'bhramari',
      what: {
        en: 'Soft humming exhalation after training.',
        te: 'శిక్షణ తర్వాత మృదువైన ఝుంకార శబ్దంతో నిచ్ఛ్వాసం చేయడం.',
        hi: 'प्रशिक्षण के बाद हल्की गुंजन ध्वनि के साथ श्वास छोड़ना।',
      },
      why: {
        en: 'Shifts the body out of post-workout adrenaline mode into anabolic recovery.',
        te: 'శరీరాన్ని వ్యాయామ అడ్రినలిన్ స్థితి నుండి కండర నిర్మాణ పునరుద్ధరణ స్థితికి మారుస్తుంది.',
        hi: 'शरीर को एड्रेनालाईन स्थिति से एनाबॉलिक पुनर्प्राप्ति अवस्था में लाता है।',
      },
      how: {
        en: '5–7 rounds after training.',
        te: 'శిక్షణ తర్వాత 5–7 రౌండ్లు చేయండి.',
        hi: 'प्रशिक्षण के बाद 5–7 चक्र करें।',
      },
      when: {
        en: 'Right after your post-lift stretching.',
        te: 'పోస్ట్-లిఫ్ట్ స్ట్రెచింగ్ తర్వాత వెంటనే.',
        hi: 'पोस्ट-लिफ़्ट स्ट्रेचिंग के तुरंत बाद।',
      },
      whoAndPrecautions: {
        en: 'Safe for all fitness levels.',
        te: 'అన్ని ఫిట్‌నెస్ స్థాయిల వారికి సురక్షితం.',
        hi: 'सभी फिटनेस स्तरों के लिए सुरक्षित।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: 'Rudra Mudra',
        te: 'రుద్ర ముద్ర',
        hi: 'रुद्र मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Tips of thumb, index, and ring fingers touch together.',
        te: 'బొటనవేలు, చూపుడువేలు మరియు ఉంగరపు వేలు చివరలను ఒకదానికొకటి తాకించండి.',
        hi: 'अंगूठे, तर्जनी और अनामिका उंगलियों के अग्रभाग को आपस में मिलाएँ।',
      },
      why: {
        en: 'Enhances core focus, willpower, and mind-muscle connection.',
        te: 'కోర్ ఏకాగ్రత, సంకల్ప శక్తి మరియు మనసు-కండర అనుసంధానాన్ని పెంచుతుంది.',
        hi: 'कोर एकाग्रता, इच्छाशक्ति और माइंड-मसल कनेक्शन को बेहतर बनाती है।',
      },
      how: {
        en: 'Sit upright quietly before starting your gym session.',
        te: 'జిమ్ సెషన్ ప్రారంభించే ముందు నిటారుగా ప్రశాంతంగా కూర్చుని పట్టుకోండి.',
        hi: 'जिम सत्र शुरू करने से पहले सीधे बैठकर शांत भाव से धारण करें।',
      },
      duration: {
        en: '5–10 minutes before training.',
        te: 'శిక్షణకు ముందు 5–10 నిమిషాలు.',
        hi: 'प्रशिक्षण से पूर्व 5–10 मिनट।',
      },
      precautions: {
        en: 'Maintain relaxed jaw and shoulders while holding.',
        te: 'పట్టుకున్నప్పుడు దవడ మరియు భుజాలను వదులుగా ఉంచండి.',
        hi: 'धारण करते समय जबड़ा और कंधे ढीले रखें।',
      },
    },
    {
      name: {
        en: 'Prana Mudra',
        te: 'ప్రాణ ముద్ర',
        hi: 'प्राण मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Ring and little fingertips touch thumb tip.',
        te: 'ఉంగరపు మరియు చిటికెన వేళ్ల చివరలను బొటనవేలు చివరకు తాకించండి.',
        hi: 'अनामिका और कनिष्ठा उंगलियों के अग्रभाग को अंगूठे के सिरे से मिलाएँ।',
      },
      why: {
        en: 'Combats post-training fatigue and supports cellular stamina.',
        te: 'శిక్షణ అనంతర అలసటను తగ్గించి కణ శక్తిని పెంచుతుంది.',
        hi: 'प्रशिक्षण के बाद की थकान दूर करती है और कोशिकीय सहनशक्ति बढ़ाती है।',
      },
      how: {
        en: 'Hold calmly after lifting or during cool-down.',
        te: 'బరువులు ఎత్తిన తర్వాత లేదా కూల్-డౌన్ సమయంలో ప్రశాంతంగా పట్టుకోండి.',
        hi: 'वर्कआउट के बाद या कूल-डाउन में शांत होकर धारण करें।',
      },
      duration: {
        en: '10 minutes post-workout.',
        te: 'వ్యాయామం తర్వాత 10 నిమిషాలు.',
        hi: 'वर्कआउट के बाद 10 मिनट।',
      },
      precautions: {
        en: 'No intense pressure needed on fingertips.',
        te: 'వేళ్ల చివరలపై అధిక ఒత్తిడి అవసరం లేదు.',
        hi: 'उंगलियों पर अधिक दबाव आवश्यक नहीं है।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: 'Pre-Lift Mobility Sequence (Marjaryasana–Bitilasana, Adho Mukha Svanasana & Anjaneyasana)',
        te: 'ప్రీ-లిఫ్ట్ మొబిలిటీ క్రమం (మార్జార్యాసనం–బిటిలాసనం, అధోముఖ శ్వానాసనం & అంజనేయాసనం)',
        hi: 'प्री-लिफ़्ट मोबिलिटी क्रम (मार्जारासन–बितिलासन, अधोमुख श्वानासन एवं अंजनेयासन)',
      },
      diagram: 'cat-cow',
      what: {
        en: '8-minute dynamic thoracic, hip-flexor, and shoulder mobility routine before touching weights.',
        te: 'బరువులు ఎత్తడానికి ముందు 8 నిమిషాల ఛాతీ, తుంటి మరియు భుజాల కీళ్ల మొబిలిటీ క్రమం.',
        hi: 'भार उठाने से पहले 8 मिनट का गतिशील वक्ष, हिप-फ्लेक्सर और कंधा मोबिलिटी अभ्यास।',
      },
      why: {
        en: 'Unlocks tight hips and thoracic spine so squats, deadlifts, and overhead presses stay joint-safe.',
        te: 'బిగుసుకున్న తుంటి మరియు పై వీపును తెరిచి స్క్వాట్స్, డెడ్‌లిఫ్ట్‌లు మరియు ఓవర్‌హెడ్ ప్రెస్‌లు సురక్షితంగా ఉండేలా చేస్తుంది.',
        hi: 'जकड़े कूल्हों व ऊपरी रीढ़ को खोलता है जिससे स्क्वाट, डेडलिफ़्ट और ओवरहेड प्रेस जोड़ों के लिए सुरक्षित रहते हैं।',
      },
      how: {
        en: 'Move smoothly for 8 minutes prior to working sets.',
        te: 'వర్కింగ్ సెట్లకు ముందు 8 నిమిషాలు మృదువుగా చేయండి.',
        hi: 'मुख्य सेट्स से पूर्व 8 मिनट सहजता से करें।',
      },
      precautions: {
        en: 'Avoid exhausting static holds right before heavy maximal lifts.',
        te: 'భారీ లిఫ్టులకు సరిగ్గా ముందు అలసిపోయేలా దీర్ఘ స్ట్రెచెస్ చేయకండి.',
        hi: 'भारी लिफ़्ट से ठीक पहले लंबे थकाने वाले होल्ड न करें।',
      },
    },
    {
      name: {
        en: 'Post-Lift Deep Fascial Release (Gomukhasana Arms, Supta Kapotasana & Supine Twist)',
        te: 'పోస్ట్-లిఫ్ట్ డీప్ రిలీజ్ (గోముఖాసనం చేతులు, సుప్త కపోతాసనం & సుప్త ట్విస్ట్)',
        hi: 'पोस्ट-लिफ़्ट डीप फ़ेशियल रिलीज़ (गोमुखासन भुजाएँ, सुप्त कपोतासन एवं सुपाइन ट्विस्ट)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Targeted stretches for tight pectorals, lats, hip flexors, and glutes after resistance training.',
        te: 'రెసిస్టెన్స్ శిక్షణ తర్వాత ఛాతీ, వీపు, తుంటి మరియు పిరుదుల కండరాలకు లక్ష్యిత స్ట్రెచెస్.',
        hi: 'प्रतिरोध प्रशिक्षण के बाद छाती, लैट्स, हिप-फ्लेक्सर्स और ग्लूट्स के लिए लक्षित स्ट्रेच।',
      },
      why: {
        en: 'Restores resting muscle length and prevents postural rounding.',
        te: 'కండరాల సహజ పొడవును పునరుద్ధరించి భుజాలు ముందుకు వంగిపోకుండా కాపాడుతుంది.',
        hi: 'मांसपेशियों की प्राकृतिक लंबाई लौटाता है और झुकी हुई मुद्रा रोकता है।',
      },
      how: {
        en: 'Hold 30–45 seconds per side.',
        te: 'ఒక్కో వైపు 30–45 సెకన్లు నిలపండి.',
        hi: 'प्रत्येक ओर 30–45 सेकंड रोकें।',
      },
      precautions: {
        en: 'Prioritize strict form over ego-lifting; schedule at least 1–2 rest/yoga-mobility days weekly.',
        te: 'అధిక బరువు కంటే సరియైన ఫామ్‌కు ప్రాధాన్యత ఇవ్వండి; వారానికి కనీసం 1–2 విశ్రాంతి/యోగ-మొబిలిటీ రోజులు ఉంచండి.',
        hi: 'दिखावे के भारी वज़न के बजाय सही तकनीक को प्राथमिकता दें; सप्ताह में कम से कम 1–2 विश्राम/योग-मोबिलिटी दिन रखें।',
      },
    },
  ],
  step5Relaxation: {
    en: 'Take 8–10 minute Shavasana after lifting to lower cortisol and initiate muscle protein synthesis.',
    te: 'కార్టిసాల్‌ను తగ్గించి కండరాల ప్రోటీన్ సంశ్లేషణను ప్రారంభించేందుకు వ్యాయామం తర్వాత 8–10 నిమిషాలు శవాసనం చేయండి.',
    hi: 'कोर्टिसोल कम करने और मांसपेशी प्रोटीन संश्लेषण शुरू करने हेतु लिफ़्टिंग के बाद 8–10 मिनट शवासन करें।',
  },
  step5LifestyleTips: {
    en: [
      'Consume balanced whole-food protein and complex carbohydrates within 1–2 hours post-workout.',
      'Stay consistently hydrated throughout the day with electrolytes around sweaty sessions.',
      'Get 7.5–8 hours of quality sleep every night for optimal strength and recovery.',
    ],
    te: [
      'వ్యాయామం తర్వాత 1–2 గంటలలోపు సమతుల్య సంపూర్ణ ఆహార ప్రోటీన్ మరియు కాంప్లెక్స్ కార్బోహైడ్రేట్లు తీసుకోండి.',
      'చెమట ఎక్కువగా పట్టే సెషన్ల సమయంలో నీరు మరియు ఎలక్ట్రోలైట్లతో హైడ్రేషన్ నిర్వహించండి.',
      'అత్యుత్తమ బలం మరియు పునరుద్ధరణ కోసం ప్రతి రాత్రి 7.5–8 గంటల గాఢ నిద్ర పొందండి.',
    ],
    hi: [
      'वर्कआउट के 1–2 घंटे के भीतर संतुलित संपूर्ण प्रोटीन और जटिल कार्बोहाइड्रेट लें।',
      'पसीने वाले सत्रों के आसपास पानी और इलेक्ट्रोलाइट्स से हाइड्रेशन बनाए रखें।',
      'सर्वोत्तम शक्ति और रिकवरी हेतु प्रतिरात 7.5–8 घंटे की गुणवत्तापूर्ण नींद लें।',
    ],
  },
};

const DIETICIAN_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Therapeutic nutrition and Sattvic-balanced meal planning work hand in hand with yoga—providing clean cellular energy, stabilizing blood sugar and gut microbiome health, reducing systemic inflammation, and supporting sustainable weight and hormonal balance without crash dieting.',
    te: 'చికిత్సా పోషకాహారం మరియు సాత్విక సమతుల్య భోజన ప్రణాళిక యోగతో కలిసి పనిచేస్తాయి. కఠిన డైటింగ్ లేకుండానే ఇవి స్వచ్ఛమైన కణ శక్తిని అందించి, రక్తంలో చక్కెర మరియు జీర్ణ ఆరోగ్యాన్ని స్థిరపరిచి, శరీరంలోని వాపును తగ్గించి స్థిరమైన బరువు మరియు హార్మోన్ సమతుల్యతకు తోడ్పడతాయి.',
    hi: 'चिकित्सीय पोषण और सात्विक संतुलित आहार योजना योग के साथ मिलकर काम करती हैं—जो बिना क्रैश डाइटिंग के स्वच्छ कोशिकीय ऊर्जा देती हैं, रक्त शर्करा व आंतों के स्वास्थ्य को स्थिर रखती हैं, सूजन घटाती हैं और स्थायी वज़न व हार्मोनल संतुलन बनाती हैं।',
  },
  step2Pranayamas: [
    {
      name: {
        en: 'Pre-Meal Mindful Pause (3 Deep Belly Breaths) & Nadi Shodhana',
        te: 'భోజనానికి ముందు ఏకాగ్ర శ్వాస & నాడీ శోధన',
        hi: 'भोजन से पूर्व सजग श्वास एवं नाड़ी शोधन',
      },
      diagram: 'anulom-vilom',
      what: {
        en: 'Taking 3–5 slow, calm nasal breaths before eating and practicing Nadi Shodhana morning/evening.',
        te: 'తినే ముందు 3–5 నెమ్మదైన, ప్రశాంత నాసికా శ్వాసలు తీసుకోవడం మరియు ఉదయం/సాయంత్రం నాడీ శోధన చేయడం.',
        hi: 'भोजन से पूर्व 3–5 धीमी, शांत नासिक श्वास लेना और सुबह/शाम नाड़ी शोधन का अभ्यास करना।',
      },
      why: {
        en: 'Activates the parasympathetic "rest-and-digest" response, optimizing digestive enzyme secretion and preventing stress-driven overeating.',
        te: 'పారాసింపథెటిక్ "విశ్రాంతి-జీర్ణ" ప్రతిస్పందనను సక్రియం చేసి, జీర్ణ ఎంజైమ్‌ల విడుదలను మెరుగుపరిచి ఒత్తిడి వల్ల ఎక్కువగా తినడాన్ని నివారిస్తుంది.',
        hi: 'पैरासिम्पेथेटिक "विश्राम एवं पाचन" प्रतिक्रिया सक्रिय कर पाचक एंज़ाइम स्राव बढ़ाता है और तनाव में अधिक खाने से रोकता है।',
      },
      how: {
        en: '1 minute before meals; 8 minutes Nadi Shodhana daily.',
        te: 'భోజనానికి ముందు 1 నిమిషం; రోజుకు 8 నిమిషాల నాడీ శోధన.',
        hi: 'भोजन से पूर्व 1 मिनट; प्रतिदिन 8 मिनट नाड़ी शोधन।',
      },
      when: {
        en: 'Right before meals and on an empty stomach morning/evening.',
        te: 'భోజనానికి సరిగ్గా ముందు మరియు ఉదయం/సాయంత్రం ఖాళీ కడుపుతో.',
        hi: 'भोजन से ठीक पहले तथा सुबह/शाम खाली पेट।',
      },
      whoAndPrecautions: {
        en: 'Safe for all ages; avoid deep straining breaths immediately after eating.',
        te: 'అన్ని వయసుల వారికి సురక్షితం; తిన్న వెంటనే బలవంతపు శ్వాసలు చేయకండి.',
        hi: 'सभी के लिए सुरक्षित; भोजन के तुरंत बाद गहरे ज़ोरदार श्वास न लें।',
      },
    },
    {
      name: {
        en: 'Sheetali Pranayama (For Excess Acidity / Pitta Heat)',
        te: 'శీతలీ ప్రాణాయామం (అధిక ఆమ్లత్వం / పిత్త ఉష్ణానికి)',
        hi: 'शीतली प्राणायाम (अतिरिक्त अम्लता / पित्त गर्मी हेतु)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Cooling breath practiced gently on an empty stomach.',
        te: 'ఖాళీ కడుపుతో సున్నితంగా చేసే శీతల శ్వాస.',
        hi: 'खाली पेट सौम्यता से किया जाने वाला शीतल श्वास।',
      },
      why: {
        en: 'Soothes digestive heat and sugar or spice cravings.',
        te: 'జీర్ణక్రియ వేడిని మరియు తీపి/కారం కోరికలను శాంతింపజేస్తుంది.',
        hi: 'पाचन की गर्मी तथा मीठे/तीखे खाने की लालसा शांत करता है।',
      },
      how: {
        en: '6 slow rounds.',
        te: '6 నెమ్మదైన రౌండ్లు చేయండి.',
        hi: '6 धीमे चक्र करें।',
      },
      when: {
        en: 'Morning or mid-afternoon on an empty stomach.',
        te: 'ఉదయం లేదా మధ్యాహ్నం ఖాళీ కడుపుతో.',
        hi: 'सुबह या दोपहर खाली पेट।',
      },
      whoAndPrecautions: {
        en: 'Avoid in cold weather or respiratory congestion.',
        te: 'చల్లని వాతావరణం లేదా జలుబు/దగ్గు ఉన్నప్పుడు నివారించండి.',
        hi: 'ठंडे मौसम या श्वसन जमाव/सर्दी में न करें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: 'Pushan Mudra (Digestive Harmony Mudra)',
        te: 'పూషణ్ ముద్ర (జీర్ణ సమతుల్య ముద్ర)',
        hi: 'पूषण मुद्रा (पाचन संतुलन मुद्रा)',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Right hand: thumb tip touches index & middle fingertips; Left hand: thumb tip touches middle & ring fingertips.',
        te: 'కుడి చేతిలో బొటనవేలు చివరను చూపుడు & మధ్య వేళ్ల చివరలకు; ఎడమ చేతిలో బొటనవేలు చివరను మధ్య & ఉంగరపు వేళ్ల చివరలకు తాకించండి.',
        hi: 'दाएँ हाथ में अंगूठे से तर्जनी व मध्यमा मिलाएँ; बाएँ हाथ में अंगूठे से मध्यमा व अनामिका मिलाएँ।',
      },
      why: {
        en: 'Harmonizes nutrient assimilation (Samana Vayu) and healthy elimination (Apana Vayu).',
        te: 'పోషకాల శోషణ (సమాన వాయు) మరియు ఆరోగ్యకర విసర్జనను (అపాన వాయు) సమన్వయం చేస్తుంది.',
        hi: 'पोषक तत्व अवशोषण (समान वायु) और स्वस्थ निष्कासन (अपान वायु) में संतुलन लाती है।',
      },
      how: {
        en: 'Sit upright calmly in Vajrasana or a chair after eating.',
        te: 'తిన్న తర్వాత వజ్రాసనంలో లేదా కుర్చీలో ప్రశాంతంగా కూర్చుని పట్టుకోండి.',
        hi: 'भोजन के बाद वज्रासन या कुर्सी पर शांत बैठकर धारण करें।',
      },
      duration: {
        en: '10–15 minutes after meals.',
        te: 'భోజనం తర్వాత 10–15 నిమిషాలు.',
        hi: 'भोजन के बाद 10–15 मिनट।',
      },
      precautions: {
        en: 'Safe for daily digestive comfort; keep fingertip contact gentle.',
        te: 'రోజువారీ జీర్ణ సౌకర్యానికి సురక్షితం; వేళ్ల స్పర్శ సున్నితంగా ఉంచండి.',
        hi: 'दैनिक पाचन आराम के लिए सुरक्षित; स्पर्श हल्का रखें।',
      },
    },
    {
      name: {
        en: 'Apana Mudra',
        te: 'అపాన ముద్ర',
        hi: 'अपान मुद्रा',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Middle and ring fingertips touch thumb tip.',
        te: 'మధ్య మరియు ఉంగరపు వేళ్ల చివరలను బొటనవేలు చివరకు తాకించండి.',
        hi: 'मध्यमा और अनामिका उंगलियों के अग्रभाग को अंगूठे के सिरे से मिलाएँ।',
      },
      why: {
        en: 'Supports gut motility and metabolic detoxification.',
        te: 'జీర్ణాశయ కదలికలకు మరియు జీవక్రియ శుద్ధికి తోడ్పడుతుంది.',
        hi: 'आंतों की गतिशीलता और चयापचय शुद्धि में सहायक होती है।',
      },
      how: {
        en: 'Hold effortlessly on both hands seated straight.',
        te: 'నిటారుగా కూర్చుని రెండు చేతులతో హాయిగా పట్టుకోండి.',
        hi: 'सीधे बैठकर दोनों हाथों से सहज रूप से धारण करें।',
      },
      duration: {
        en: '15 minutes daily.',
        te: 'రోజుకు 15 నిమిషాలు.',
        hi: 'प्रतिदिन 15 मिनट।',
      },
      precautions: {
        en: 'Avoid excess pressure; hydrate well with warm water.',
        te: 'ఎక్కువ ఒత్తిడి వద్దు; తగినంత గోరువెచ్చని నీరు త్రాగండి.',
        hi: 'अधिक दबाव न डालें; पर्याप्त गुनगुना पानी पिएँ।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: 'Balanced Yogic Plate Framework (Core Nutritional Guideline)',
        te: 'సమతుల్య యోగ ఆహార పళ్లెం (ప్రధాన పోషకాహార మార్గదర్శకం)',
        hi: 'संतुलित योगिक थाली ढाँचा (प्रमुख पोषण मार्गदर्शन)',
      },
      diagram: 'sukhasana',
      what: {
        en: 'Structuring main meals around 50% colorful seasonal vegetables/greens, 25% clean protein (lentils, legumes, sprouts, paneer/curd, nuts/seeds, or lean options), and 25% complex unrefined grains (millets, brown/hand-pounded rice, whole wheat) with healthy cold-pressed fats.',
        te: 'ప్రధాన భోజనాలను 50% రంగురంగుల కాలానుగుణ కూరగాయలు/ఆకుకూరలు, 25% స్వచ్ఛమైన ప్రోటీన్ (పప్పులు, చిక్కుళ్లు, మొలకలు, పనీర్/పెరుగు, గింజలు), మరియు 25% ముడి సంపూర్ణ ధాన్యాలు (చిరుధాన్యాలు, ముడి బియ్యం, సంపూర్ణ గోధుమలు) మరియు ఆరోగ్యకరమైన కోల్డ్-ప్రెస్డ్ కొవ్వులతో రూపొందించడం.',
        hi: 'मुख्य भोजन को 50% मौसमी रंगीन सब्ज़ियाँ/पत्तेदार साग, 25% स्वच्छ प्रोटीन (दाल, फलियां, अंकुरित अनाज, पनीर/दही, मेवे/बीज) और 25% साबुत अनाज (मिलेट्स, ब्राउन/हाथ-कुटा चावल, साबुत गेहूँ) व स्वस्थ कोल्ड-प्रेस्ड वसा के साथ संतुलित करना।',
      },
      why: {
        en: 'Stabilizes blood glucose, nourishes gut health, and sustains steady energy all day.',
        te: 'రక్తంలోని గ్లూకోజ్‌ను స్థిరపరచి, జీర్ణ ఆరోగ్యాన్ని పోషించి రోజంతా స్థిరమైన శక్తిని ఇస్తుంది.',
        hi: 'रक्त शर्करा स्थिर रखता है, आंतों को पोषण देता है और दिनभर निरंतर ऊर्जा प्रदान करता है।',
      },
      how: {
        en: 'Apply consistently to lunch and dinner with fresh, home-cooked foods.',
        te: 'మధ్యాహ్నం మరియు రాత్రి తాజా ఇంటి భోజనాలలో దీన్ని నిరంతరం పాటించండి.',
        hi: 'दोपहर व रात के ताज़े घर के भोजन में इसे नियमित रूप से अपनाएँ।',
      },
      precautions: {
        en: 'Avoid extreme fasting or unverified fad supplements; personalize calories and macros for diabetes, renal, or thyroid conditions with a qualified dietician.',
        te: 'అతిగా ఉపవాసం ఉండకండి లేదా ధృవీకరించని సప్లిమెంట్లను వాడకండి; మధుమేహం, కిడ్నీ లేదా థైరాయిడ్ సమస్యలకు అర్హత గల డైటీషియన్‌ను సంప్రదించండి.',
        hi: 'अत्यधिक उपवास या अप्रमाणित सप्लीमेंट्स से बचें; मधुमेह, गुर्दे या थायरॉइड रोगों के लिए योग्य आहार विशेषज्ञ से व्यक्तिगत योजना लें।',
      },
    },
    {
      name: {
        en: 'Post-Meal Vajrasana & Morning Gut-Motility Asanas (Pawanmuktasana & Malasana)',
        te: 'భోజనానంతర వజ్రాసనం & ఉదయపు జీర్ణ ఆసనాలు (పవనముక్తాసనం & మాలాసనం)',
        hi: 'भोजन उपरांत वज्रासन एवं प्रातः पाचन आसन (पवनमुक्तासन एवं मलासन)',
      },
      diagram: 'default-asana',
      what: {
        en: 'Sitting in Vajrasana for 5–10 minutes right after lunch/dinner, plus gentle morning abdominal twists.',
        te: 'మధ్యాహ్నం/రాత్రి భోజనం చేసిన వెంటనే 5–10 నిమిషాలు వజ్రాసనంలో కూర్చోవడం మరియు ఉదయం సౌమ్య ఉదర ఆసనాలు చేయడం.',
        hi: 'दोपहर/रात के भोजन के तुरंत बाद 5–10 मिनट वज्रासन में बैठना तथा सुबह सौम्य उदर आसन करना।',
      },
      why: {
        en: 'Enhances nutrient absorption, prevents post-meal glucose spikes, and relieves bloating.',
        te: 'పోషకాల శోషణను పెంచి, భోజనం తర్వాత షుగర్ పెరుగుదలను తగ్గించి, కడుపు ఉబ్బరాన్ని తొలగిస్తుంది.',
        hi: 'पोषक अवशोषण बढ़ाता है, भोजन के बाद शुगर उछाल रोकता है और गैस/फूलने से राहत देता है।',
      },
      how: {
        en: 'Sit upright in Vajrasana on a cushioned mat for 5–10 minutes post-meal.',
        te: 'మృదువైన మ్యాట్‌పై భోజనం తర్వాత 5–10 నిమిషాలు నిటారుగా వజ్రాసనంలో కూర్చోండి.',
        hi: 'भोजन के बाद नरम मैट पर सीधे बैठकर 5–10 मिनट वज्रासन करें।',
      },
      precautions: {
        en: 'Use a folded blanket under ankles/knees if uncomfortable, or sit upright on a chair.',
        te: 'మోకాళ్లు లేదా చీలమండలలో అసౌకర్యం ఉంటే దుప్పటి ఆసరా తీసుకోండి లేదా కుర్చీలో నిటారుగా కూర్చోండి.',
        hi: 'टखनों या घुटनों में असुविधा हो तो कंबल का सहारा लें या कुर्सी पर सीधे बैठें।',
      },
    },
  ],
  step5Relaxation: {
    en: 'Practice mindful eating without phones or television, chew food thoroughly (20–25 times per bite), and unwind calmly after meals.',
    te: 'ఫోన్ లేదా టీవీ లేకుండా ఏకాగ్రంగా భోజనం చేయండి, ప్రతి ముద్దను బాగా నమలండి (20–25 సార్లు), మరియు భోజనం తర్వాత ప్రశాంతంగా ఉండండి.',
    hi: 'फ़ोन या टीवी के बिना सजग होकर भोजन करें, हर निवाला अच्छी तरह चबाएँ (20–25 बार) और भोजन के बाद शांत रहें।',
  },
  step5LifestyleTips: {
    en: [
      'Finish dinner at least 2.5–3 hours before bedtime for restorative sleep and digestion.',
      'Drink 2.5–3 liters of water spaced steadily throughout the day.',
      'Avoid large gulps of ice-cold water during meals to protect digestive fire.',
    ],
    te: [
      'గాఢ నిద్ర మరియు మంచి జీర్ణక్రియ కోసం రాత్రి భోజనాన్ని నిద్రకు కనీసం 2.5–3 గంటల ముందే ముగించండి.',
      'రోజుకు 2.5–3 లీటర్ల నీటిని రోజంతా కొద్దికొద్దిగా త్రాగండి.',
      'జీర్ణాగ్నిని కాపాడుకునేందుకు భోజన సమయంలో అతి చల్లని నీటిని ఎక్కువగా త్రాగకండి.',
    ],
    hi: [
      'सुखद नींद और उत्तम पाचन हेतु रात्रि भोजन सोने से कम से कम 2.5–3 घंटे पहले समाप्त करें।',
      'दिनभर में थोड़े-थोड़े अंतराल पर 2.5–3 लीटर पानी पिएँ।',
      'जठराग्नि की रक्षा हेतु भोजन के दौरान अधिक बर्फ-ठंडा पानी पीने से बचें।',
    ],
  },
};

const PSYCHOLOGICAL_COUNSELLING_CONTENT: FiveStepContent = {
  step1Overview: {
    en: 'Psychological counselling provides a confidential, non-judgmental therapeutic space to process emotional distress, trauma, burnout, relationship challenges, and unhelpful thought patterns using evidence-based approaches (such as CBT, mindfulness-based therapy, and somatic grounding). Combining counselling with yoga bridges cognitive insight with somatic nervous-system regulation.',
    te: 'సైకలాజికల్ కౌన్సెలింగ్ భావోద్వేగ ఒత్తిడి, ట్రామా, బర్నౌట్, సంబంధాల సవాళ్లు మరియు అసహాయక ఆలోచనల విధానాలను శాస్త్రీయ పద్ధతులతో (CBT, మైండ్‌ఫుల్‌నెస్, సోమాటిక్ గ్రౌండింగ్) సురక్షితంగా, గోప్యంగా ఎదుర్కోవడానికి సహాయపడుతుంది. కౌన్సెలింగ్‌ను యోగతో జత చేయడం మానసిక అవగాహనను మరియు నాడీ వ్యవస్థ స్థిరత్వాన్ని అనుసంధానిస్తుంది.',
    hi: 'मनोवैज्ञानिक परामर्श भावनात्मक तनाव, आघात, बर्नआउट, संबंधों की चुनौतियों और असहायक विचारों को साक्ष्य-आधारित पद्धतियों (जैसे CBT, माइंडफुलनेस और सोमैटिक ग्राउंडिंग) द्वारा सुरक्षित व गोपनीय रूप से समझने का मंच प्रदान करता है। इसे योग से जोड़ना मानसिक समझ और तंत्रिका तंत्र नियंत्रण के बीच सेतु बनाता है।',
  },
  step2Pranayamas: [
    {
      name: {
        en: 'Extended-Exhale Grounding Breath (Inhale 4 Counts, Exhale 6–8 Counts)',
        te: 'దీర్ఘ నిచ్ఛ్వాస గ్రౌండింగ్ శ్వాస (ఉచ్ఛ్వాసం 4, నిచ్ఛ్వాసం 6–8)',
        hi: 'दीर्घ रेचन ग्राउंडिंग श्वास (श्वास लें 4, छोड़ें 6–8)',
      },
      diagram: 'default-pranayama',
      what: {
        en: 'Gentle nasal inhalation followed by a longer, unforced exhalation without breath retention.',
        te: 'శ్వాస ఆపకుండా సున్నితంగా ముక్కు ద్వారా ఉచ్ఛ్వాసం చేసి, అంతకంటే దీర్ఘంగా మరియు సహజంగా నిచ్ఛ్వాసం వదలడం.',
        hi: 'बिना श्वास रोके हल्के नासिक श्वास-प्रवेश के बाद लंबा, सहज रेचन।',
      },
      why: {
        en: 'Sends an immediate physiological safety signal via the vagus nerve during emotional overwhelm or panic.',
        te: 'భావోద్వేగ ఒత్తిడి లేదా భయాందోళన సమయంలో వేగస్ నరం ద్వారా తక్షణ భద్రతా సంకేతాన్ని పంపుతుంది.',
        hi: 'भावनात्मक दबाव या घबराहट के दौरान वेगस तंत्रिका के माध्यम से तुरंत सुरक्षा का संकेत भेजता है।',
      },
      how: {
        en: '6–10 rounds whenever distressed.',
        te: 'మనసు కలత చెందినప్పుడల్లా 6–10 రౌండ్లు చేయండి.',
        hi: 'असुविधा या तनाव महसूस होने पर 6–10 चक्र करें।',
      },
      when: {
        en: 'Anytime feeling anxious, overwhelmed, or before difficult conversations.',
        te: 'ఆందోళనగా ఉన్నప్పుడైనా లేదా కఠినమైన సంభాషణలకు ముందు.',
        hi: 'जब भी बेचैनी महसूस हो या किसी कठिन बातचीत से पहले।',
      },
      whoAndPrecautions: {
        en: 'Keep breath completely unforced; if counting feels stressful, simply lengthen your exhale softly.',
        te: 'శ్వాసపై బలవంతం వద్దు; లెక్కించడం ఒత్తిడిగా అనిపిస్తే నిచ్ఛ్వాసాన్ని సహజంగా పొడిగించండి.',
        hi: 'श्वास को बिल्कुल सहज रखें; गिनती तनावपूर्ण लगे तो केवल रेचन को आराम से लंबा करें।',
      },
    },
    {
      name: {
        en: 'Bhramari Pranayama (Humming Bee Breath)',
        te: 'భ్రామరీ ప్రాణాయామం (ఝుంకార శ్వాస)',
        hi: 'भ्रामरी प्राणायाम (गुंजन श्वास)',
      },
      diagram: 'bhramari',
      what: {
        en: 'Soft humming sound on exhalation with eyes closed.',
        te: 'కళ్లు మూసుకుని నిచ్ఛ్వాస సమయంలో మృదువైన ఝుంకార శబ్దం చేయడం.',
        hi: 'आँखें बंद करके रेचन के साथ हल्की गुंजन ध्वनि।',
      },
      why: {
        en: 'Quiets repetitive anxious rumination and creates a soothing internal sanctuary.',
        te: 'మనసులో పదేపదే తిరిగే ఆందోళన ఆలోచనలను ఆపి అంతర్గత ప్రశాంతతను కలిగిస్తుంది.',
        hi: 'बार-बार आने वाले चिंताजनक विचारों को शांत कर आंतरिक सुकून देता है।',
      },
      how: {
        en: '5–7 rounds daily.',
        te: 'రోజుకు 5–7 రౌండ్లు చేయండి.',
        hi: 'प्रतिदिन 5–7 चक्र करें।',
      },
      when: {
        en: 'Evening unwind or before sleep.',
        te: 'సాయంత్రం విశ్రాంతి సమయంలో లేదా నిద్రకు ముందు.',
        hi: 'शाम को विश्राम के समय या सोने से पहले।',
      },
      whoAndPrecautions: {
        en: 'Keep eyes open if closing eyes triggers trauma-related discomfort; focus on a steady point on the floor instead.',
        te: 'కళ్లు మూసుకోవడం అసౌకర్యాన్ని కలిగిస్తే కళ్లు తెరిచి నేలపై ఒక స్థిర బిందువును చూడండి.',
        hi: 'आँखें बंद करने से असुविधा हो तो आँखें खुली रखकर फर्श पर एक स्थिर बिंदु देखें।',
      },
    },
  ],
  step3Mudras: [
    {
      name: {
        en: 'Prithvi Mudra (Emotional Grounding Mudra)',
        te: 'పృథ్వీ ముద్ర (భావోద్వేగ స్థిరత్వ ముద్ర)',
        hi: 'पृथ्वी मुद्रा (भावनात्मक स्थिरता मुद्रा)',
      },
      diagram: 'default-mudra',
      what: {
        en: 'Tip of ring finger touches tip of thumb lightly while other fingers rest comfortably.',
        te: 'ఉంగరపు వేలు చివరను బొటనవేలు చివరకు సున్నితంగా తాకించి మిగిలిన వేళ్లను హాయిగా ఉంచండి.',
        hi: 'अनामिका के अग्रभाग को अंगूठे के सिरे से हल्के से मिलाएँ और अन्य उंगलियाँ आराम से रखें।',
      },
      why: {
        en: 'Anchors scattered or overwhelmed emotions back into physical stability.',
        te: 'చెల్లాచెదురైన లేదా అధికమైన భావోద్వేగాలను శారీరక స్థిరత్వానికి తిరిగి అనుసంధానిస్తుంది.',
        hi: 'बिखरी हुई या भारी भावनाओं को पुनः शारीरिक स्थिरता से जोड़ती है।',
      },
      how: {
        en: 'Hold softly while sitting with both feet grounded firmly on the floor.',
        te: 'రెండు పాదాలను నేలపై స్థిరంగా ఆనించి కూర్చుని సున్నితంగా పట్టుకోండి.',
        hi: 'दोनों पैर फर्श पर मजबूती से टिकाकर बैठें और हल्के से धारण करें।',
      },
      duration: {
        en: '10–15 minutes.',
        te: '10–15 నిమిషాలు.',
        hi: '10–15 मिनट।',
      },
      precautions: {
        en: 'Safe for daily grounding and emotional steadiness.',
        te: 'రోజువారీ స్థిరత్వం మరియు ప్రశాంతత కోసం సురక్షితం.',
        hi: 'दैनिक ग्राउंडिंग और भावनात्मक संतुलन के लिए सुरक्षित।',
      },
    },
    {
      name: {
        en: 'Abhaya / Hridaya Mudra (Heart Comfort & Fearlessness Gesture)',
        te: 'అభయ / హృదయ ముద్ర (హృదయ ఓదార్పు & ధైర్య ముద్ర)',
        hi: 'अभय / हृदय मुद्रा (हृदय शांति एवं निर्भयता मुद्रा)',
      },
      diagram: 'apana-vayu-mudra',
      what: {
        en: 'Placing right palm gently over the center of the chest (or Apana Vayu Mudra resting in the lap).',
        te: 'కుడి అరచేతిని ఛాతీ మధ్య భాగంపై సున్నితంగా ఉంచడం (లేదా ఒడిలో అపాన వాయు ముద్రను ఉంచడం).',
        hi: 'दाईं हथेली को छाती के केंद्र पर हल्के से रखना (या गोद में अपान वायु मुद्रा धारण करना)।',
      },
      why: {
        en: 'Cultivates self-compassion and emotional safety during grief or stress.',
        te: 'బాధ లేదా ఒత్తిడి సమయంలో ఆత్మ-కరుణ మరియు భావోద్వేగ భద్రతా భావాన్ని పెంపొందిస్తుంది.',
        hi: 'शोक या तनाव के समय आत्म-करुणा और भावनात्मक सुरक्षा की भावना जगाती है।',
      },
      how: {
        en: 'Feel the gentle warmth of your palm while taking slow, reassuring breaths.',
        te: 'నెమ్మదైన, ఓదార్పునిచ్చే శ్వాస తీసుకుంటూ అరచేతి వెచ్చదనాన్ని అనుభవించండి.',
        hi: 'धीमी, आश्वस्त करने वाली श्वास लेते हुए हथेली की हल्की गर्माहट महसूस करें।',
      },
      duration: {
        en: '5–10 minutes.',
        te: '5–10 నిమిషాలు.',
        hi: '5–10 मिनट।',
      },
      precautions: {
        en: 'Practice gently at your own comfort level.',
        te: 'మీ సౌకర్యాన్ని బట్టి సున్నితంగా సాధన చేయండి.',
        hi: 'अपनी सुविधा के अनुसार सौम्य रूप से अभ्यास करें।',
      },
    },
  ],
  step4Asanas: [
    {
      name: {
        en: 'Somatic Grounding & Tension-Release Postures (Tadasana, Balasana & Marjaryasana–Bitilasana)',
        te: 'సోమాటిక్ గ్రౌండింగ్ & ఒత్తిడి నివారణ ఆసనాలు (తాడాసనం, బాలాసనం & మార్జార్యాసనం–బిటిలాసనం)',
        hi: 'सोमैटिक ग्राउंडिंग एवं तनाव-मुक्ति आसन (ताड़ासन, बालासन एवं मार्जारासन–बितिलासन)',
      },
      diagram: 'balasana',
      what: {
        en: "Feeling feet firmly planted on the floor in Mountain Pose, gentle Cat-Cow spinal movement, and supported Child's Pose.",
        te: 'తాడాసనంలో పాదాలను నేలపై స్థిరంగా అనుభూతి చెందడం, సౌమ్య పిల్లి-ఆవు వెన్నెముక కదలిక మరియు ఆసరాతో శిశు ఆసనం.',
        hi: 'ताड़ासन में पैरों की ज़मीन पर पकड़ महसूस करना, सौम्य कैट-काउ रीढ़ गति और सहारायुक्त शिशु आसन।',
      },
      why: {
        en: 'Helps release stored emotional stress held in the jaw, shoulders, chest, and hips.',
        te: 'దవడ, భుజాలు, ఛాతీ మరియు తుంటి కండరాలలో దాగి ఉన్న భావోద్వేగ ఒత్తిడిని వదలడానికి తోడ్పడుతుంది.',
        hi: 'जबड़े, कंधों, छाती और कूल्हों में संचित भावनात्मक तनाव को मुक्त करने में सहायता करता है।',
      },
      how: {
        en: '10–15 minutes at a slow, self-paced rhythm.',
        te: 'మీ సొంత వేగంతో నెమ్మదిగా 10–15 నిమిషాలు సాధన చేయండి.',
        hi: 'अपनी सुविधा के अनुसार धीमी गति में 10–15 मिनट करें।',
      },
      precautions: {
        en: 'Adapt postures freely and pause anytime you need stillness.',
        te: 'ఆసనాలను మీ సౌకర్యానుసారం మార్చుకోండి మరియు అవసరమైనప్పుడు విశ్రాంతి తీసుకోండి.',
        hi: 'अपनी सुविधा से आसन समायोजित करें और ज़रूरत होने पर कभी भी रुक जाएँ।',
      },
    },
    {
      name: {
        en: 'Emotional Hygiene & Journaling Practice (Core Guideline)',
        te: 'భావోద్వేగ పరిశుభ్రత & జర్నలింగ్ సాధన (ప్రధాన మార్గదర్శకం)',
        hi: 'भावनात्मक स्वच्छता एवं जर्नलिंग अभ्यास (प्रमुख मार्गदर्शन)',
      },
      diagram: 'sukhasana',
      what: {
        en: 'Daily 5-minute thought-dump journaling, naming emotions without judgment, and maintaining healthy interpersonal boundaries.',
        te: 'రోజుకు 5 నిమిషాలు మనసులోని ఆలోచనలను రాయడం, భావోద్వేగాలను తీర్పు లేకుండా గుర్తించడం మరియు ఆరోగ్యకరమైన వ్యక్తిగత సరిహద్దులను పాటించడం.',
        hi: 'प्रतिदिन 5 मिनट विचारों को कागज़ पर लिखना, भावनाओं को बिना निर्णय के पहचानना और स्वस्थ पारस्परिक सीमाएँ बनाए रखना।',
      },
      why: {
        en: 'Reduces mental overload and strengthens emotional clarity and self-awareness.',
        te: 'మానసిక భారాన్ని తగ్గించి భావోద్వేగ స్పష్టత మరియు స్వీయ అవగాహనను బలపరుస్తుంది.',
        hi: 'मानसिक बोझ कम करता है और भावनात्मक स्पष्टता व आत्म-जागरूकता बढ़ाता है।',
      },
      how: {
        en: 'Write freely for 5 minutes each evening before unwinding.',
        te: 'ప్రతి సాయంత్రం విశ్రాంతికి ముందు 5 నిమిషాలు స్వేచ్ఛగా రాయండి.',
        hi: 'प्रत्येक शाम विश्राम से पहले 5 मिनट मुक्त रूप से लिखें।',
      },
      precautions: {
        en: 'Yoga and breathwork complement—but never replace—professional psychiatric or psychological care for severe depression, trauma, or acute emotional crises; seek qualified professional support promptly when needed.',
        te: 'తీవ్ర నిరాశ, ట్రామా లేదా మానసిక సంక్షోభాలలో యోగ మరియు శ్వాస సాధనలు వృత్తిపరమైన మానసిక వైద్య చికిత్సకు సహాయకం మాత్రమే, ప్రత్యామ్నాయం కాదు; అవసరమైతే వెంటనే అర్హత గల నిపుణుల సహాయం పొందండి.',
        hi: 'गंभीर अवसाद, आघात या मानसिक संकट में योग व श्वास अभ्यास पेशेवर मनोचिकित्सा या परामर्श के पूरक हैं—विकल्प नहीं; आवश्यकता पड़ने पर तुरंत योग्य विशेषज्ञ की सहायता लें।',
      },
    },
  ],
  step5Relaxation: {
    en: 'Practice 15-minute Yoga Nidra with a compassionate self-affirmation (Sankalpa such as "I am safe, grounded, and resilient").',
    te: '"నేను సురక్షితంగా, స్థిరంగా మరియు ధైర్యంగా ఉన్నాను" వంటి కరుణామయ సంకల్పంతో 15 నిమిషాల యోగ నిద్ర సాధన చేయండి.',
    hi: '"मैं सुरक्षित, स्थिर और सशक्त हूँ" जैसे करुणामय संकल्प के साथ 15 मिनट योग निद्रा का अभ्यास करें।',
  },
  step5LifestyleTips: {
    en: [
      'Maintain consistent sleep-wake times to stabilize mood and nervous-system rhythms.',
      'Stay connected with trusted, supportive friends, family, or professional counsellors.',
      'Spend time in natural sunlight daily and approach personal healing with patience.',
    ],
    te: [
      'మానసిక స్థితి మరియు నాడీ లయను స్థిరపరచడానికి నియమిత నిద్ర-మేల్కొలుపు సమయాలను పాటించండి.',
      'నమ్మకమైన స్నేహితులు, కుటుంబ సభ్యులు లేదా వృత్తిపరమైన కౌన్సెలర్లతో సంప్రదింపు కొనసాగించండి.',
      'రోజూ సహజ సూర్యరశ్మిలో కొంత సమయం గడపండి మరియు ఓర్పుతో మీ స్వస్థతను స్వీకరించండి.',
    ],
    hi: [
      'मूड और तंत्रिका लय को स्थिर रखने हेतु नियमित सोने-जागने का समय बनाए रखें।',
      'विश्वसनीय मित्रों, परिवार या योग्य परामर्शदाताओं से जुड़ाव बनाए रखें।',
      'प्रतिदिन प्राकृतिक धूप में समय बिताएँ और धैर्य के साथ अपनी स्वस्थ होने की यात्रा अपनाएँ।',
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
    isComplete: true,
    title: { en: 'Yoga for Headache & Migraine', te: 'తలనొప్పి & మైగ్రేన్ కోసం యోగ', hi: 'सिरदर्द एवं माइग्रेन के लिए योग' },
    shortDesc: { en: 'Cooling breathwork and neck-shoulder tension release for calm clarity.', te: 'చల్లని శ్వాస & మెడ-భుజాల ఒత్తిడి తగ్గింపు సాధనలు.', hi: 'शीतल श्वसन एवं गर्दन-कंधे तनाव मुक्ति अभ्यास।' },
    content: HEADACHE_MIGRAINE_CONTENT,
  },
  {
    id: 'spondylitis',
    index: 11,
    tab: 'conditions',
    isComplete: true,
    title: { en: 'Yoga for Spondylitis', te: 'స్పాండిలైటిస్ కోసం యోగ', hi: 'स्पॉन्डिलाइटिस के लिए योग' },
    shortDesc: { en: 'Posture restoration and gentle cervical–thoracic mobility without strain.', te: 'భంగిమ సవరణ & మెడ కదలికల సురక్షిత సాధనలు.', hi: 'मुद्रा सुधार एवं ग्रीवा-वक्ष की सौम्य गतिशीलता।' },
    content: SPONDYLITIS_CONTENT,
  },
  {
    id: 'arthritis-joint-pain',
    index: 12,
    tab: 'conditions',
    legacyDiseaseId: 'arthritis-joint-pain',
    isComplete: true,
    title: { en: 'Yoga for Arthritis & Knee Pain', te: 'ఆర్థరైటిస్ & మోకాళ్ల నొప్పికి యోగ', hi: 'गठिया एवं घुटनों के दर्द के लिए योग' },
    shortDesc: { en: 'Low-impact joint loosening and gentle stability support.', te: 'కీళ్ల కదలికల సున్నిత వ్యాయామాలు & స్థిరత్వం.', hi: 'निम्न-प्रभाव संधि संचालन एवं स्थिरता सहयोग।' },
    content: ARTHRITIS_KNEE_CONTENT,
  },
  {
    id: 'eyesight',
    index: 13,
    tab: 'conditions',
    isComplete: true,
    title: { en: 'Yoga for Eyesight', te: 'కంటి చూపు కోసం యోగ', hi: 'दृष्टि सुधार के लिए योग' },
    shortDesc: { en: 'Ocular relaxation, warm palming, and visual fatigue recovery.', te: 'కంటి కండరాల వ్యాయామాలు & పామింగ్ విశ్రాంతి.', hi: 'नेत्र व्यायाम, पामिंग विश्राम एवं स्क्रीन थकान मुक्ति।' },
    content: EYESIGHT_CONTENT,
  },
  {
    id: 'heart-problems',
    index: 14,
    tab: 'conditions',
    legacyDiseaseId: 'heart-problems',
    isComplete: true,
    title: { en: 'Yoga for Heart Health', te: 'గుండె ఆరోగ్యానికి యోగ', hi: 'हृदय स्वास्थ्य के लिए योग' },
    shortDesc: { en: 'Gentle restorative cardiac yoga and parasympathetic recovery.', te: 'సౌమ్య హృదయ సంరక్షణ & విశ్రాంతి సాధనలు.', hi: 'सौम्य हृदय संरक्षण एवं विश्राम योगाभ्यास।' },
    content: HEART_HEALTH_CONTENT,
  },
  {
    id: 'pcos-pcod',
    index: 15,
    tab: 'conditions',
    legacyDiseaseId: 'pcos-pcod',
    isComplete: true,
    title: { en: 'Yoga for PCOD & Irregular Periods', te: 'పీసీఓడీ & అనియమిత నెలసరికి యోగ', hi: 'पीसीओडी एवं अनियमित मासिक धर्म के लिए योग' },
    shortDesc: { en: 'Pelvic circulation and calm endocrine harmony for women.', te: 'కటి రక్త ప్రసరణ & హార్మోన్ సమతుల్యత సాధనలు.', hi: 'श्रोणि रक्तसंचार एवं हार्मोनल संतुलन योग।' },
    content: PCOD_CONTENT,
  },
  {
    id: 'thyroid-general',
    index: 16,
    tab: 'conditions',
    legacyDiseaseId: 'thyroid-general',
    isComplete: true,
    title: { en: 'Yoga for Hormonal Balance', te: 'హార్మోన్ల సమతుల్యతకు యోగ', hi: 'हार्मोनल संतुलन के लिए योग' },
    shortDesc: { en: 'Endocrine-friendly gentle breathwork, neck ease, and daily rhythm.', te: 'హార్మోన్ల సమతుల్యతకు తోడ్పడే శ్వాస & దినచర్య.', hi: 'अंतःस्रावी संतुलन हेतु सौम्य श्वसन व दिनचर्या।' },
    content: HORMONAL_BALANCE_CONTENT,
  },
  {
    id: 'hyperactivity',
    index: 17,
    tab: 'conditions',
    isComplete: true,
    title: { en: 'Yoga for Hyperactivity', te: 'హైపర్‌యాక్టివిటీ కోసం యోగ', hi: 'अतिसक्रियता के लिए योग' },
    shortDesc: { en: 'Grounding balance poses and calming rhythm breath for steady focus.', te: 'స్థిరమైన సమతుల్య భంగిమలు & ప్రశాంత ఏకాగ్రత సాధనలు.', hi: 'संतुलनकारी आसन एवं शांत एकाग्रता अभ्यास।' },
    content: HYPERACTIVITY_CONTENT,
  },

  // TAB 2: SPECIALIZED YOGA & WELLNESS GOALS (15 Topics)
  {
    id: 'breathing-pranayama',
    index: 18,
    tab: 'goals',
    isComplete: true,
    title: { en: 'Breathing Techniques (Pranayama)', te: 'శ్వాస పద్ధతులు (ప్రాణాయామం)', hi: 'श्वसन तकनीकें (प्राणायाम)' },
    shortDesc: { en: 'Classical diaphragmatic, balancing, and cooling breath techniques.', te: 'శాస్త్రీయ సమతుల్య & చల్లబరిచే ప్రాణాయామ పద్ధతులు.', hi: 'शास्त्रीय संतुलनकारी एवं शीतल प्राणायाम अभ्यास।' },
    content: PRANAYAMA_TECHNIQUES_CONTENT,
  },
  {
    id: 'power-advanced-yoga',
    index: 19,
    tab: 'goals',
    isComplete: true,
    title: { en: 'Power & Advanced Yoga', te: 'పవర్ & అడ్వాన్స్‌డ్ యోగ', hi: 'पावर एवं उन्नत योग' },
    shortDesc: { en: 'Dynamic strength, balance, and breath-linked vinyasa sequences.', te: 'కండరాల శక్తి & సమతుల్య డైనమిక్ సాధనలు.', hi: 'शक्ति, संतुलन एवं श्वास-समन्वित गतिशील क्रम।' },
    content: POWER_ADVANCED_YOGA_CONTENT,
  },
  {
    id: 'chair-yoga',
    index: 20,
    tab: 'goals',
    isComplete: true,
    title: { en: 'Chair Yoga', te: 'చైర్ యోగ', hi: 'चेयर योग' },
    shortDesc: { en: 'Accessible seated stretches for seniors, desks, and gentle recovery.', te: 'వయోవృద్ధులు & ఆఫీస్ ఉద్యోగులకు సులభ కూర్చున్న యోగ.', hi: 'वरिष्ठ नागरिकों व कार्यालय कर्मियों हेतु सरल कुर्सी योग।' },
    content: CHAIR_YOGA_CONTENT,
  },
  {
    id: 'meditation-yoga',
    index: 21,
    tab: 'goals',
    isComplete: true,
    title: { en: 'Meditation Yoga', te: 'ధ్యాన యోగ', hi: 'ध्यान योग' },
    shortDesc: { en: 'Integration of posture, breath withdrawal, and meditative absorption.', te: 'ఆసనం, ప్రాణాయామం & ధ్యానం సమన్వయ సాధన.', hi: 'आसन, प्रत्याहार एवं ध्यान का संतुलित समन्वय।' },
    content: MEDITATION_YOGA_CONTENT,
  },
  {
    id: 'yoga-for-beginners',
    index: 22,
    tab: 'goals',
    isComplete: true,
    title: { en: 'Yoga for Beginners', te: 'బిగినర్స్ కోసం యోగ', hi: 'शुरुआती लोगों के लिए योग' },
    shortDesc: { en: 'Foundational posture alignment, safe breathing, and steady routines.', te: 'ప్రాథమిక భంగిమలు & సురక్షిత శ్వాస పునాదులు.', hi: 'आधारभूत मुद्राएँ एवं सुरक्षित श्वसन शुरुआत।' },
    content: BEGINNERS_YOGA_CONTENT,
  },
  {
    id: 'meditation',
    index: 23,
    tab: 'goals',
    isComplete: true,
    title: { en: 'Meditation', te: 'ధ్యానం', hi: 'ध्यान (मेडिटेशन)' },
    shortDesc: { en: 'Breath observation, mantra japa, and mindful silence.', te: 'శ్వాస పరిశీలన, మంత్ర జపం & మౌన ధ్యానం.', hi: 'श्वास अवलोकन, मंत्र जप एवं शांत सजगता।' },
    content: MEDITATION_CONTENT,
  },
  {
    id: 'yoga-nidra',
    index: 24,
    tab: 'goals',
    isComplete: true,
    title: { en: 'Yoga Nidra', te: 'యోగ నిద్ర', hi: 'योग निद्रा' },
    shortDesc: { en: 'Guided conscious rest restoring nervous-system clarity.', te: 'గాఢ విశ్రాంతి & శక్తి పునరుద్ధరణ యోగ నిద్ర.', hi: 'गहरे विश्राम एवं स्पष्टता हेतु निर्देशित योग निद्रा।' },
    content: YOGA_NIDRA_CONTENT,
  },
  {
    id: 'concentration-memory',
    index: 25,
    tab: 'goals',
    isComplete: true,
    title: { en: 'Yoga for Concentration & Memory', te: 'ఏకాగ్రత & జ్ఞాపకశక్తి కోసం యోగ', hi: 'एकाग्रता एवं स्मृति के लिए योग' },
    shortDesc: { en: 'Balance, alternate breathing, and Dharana focus practices.', te: 'సమతుల్య ఆసనాలు & ధారణ ఏకాగ్రత సాధనలు.', hi: 'संतुलन, नाड़ी शोधन एवं धारणा ध्यान अभ्यास।' },
    content: CONCENTRATION_MEMORY_CONTENT,
  },
  {
    id: 'obesity',
    index: 26,
    tab: 'goals',
    isComplete: true,
    hasBmiCalculator: true,
    legacyDiseaseId: 'obesity',
    title: { en: 'Weight Loss Yoga', te: 'బరువు తగ్గడానికి యోగ', hi: 'वज़न प्रबंधन योग' },
    shortDesc: { en: 'Metabolic flows, BMI calculator, and mindful eating habits.', te: 'జీవక్రియ సాధన, BMI లెక్కింపు & మితాహార మార్గదర్శకం.', hi: 'चयापचय अभ्यास, बीएमआई गणना एवं संतुलित आहार।' },
    content: WEIGHT_LOSS_YOGA_CONTENT,
  },
  {
    id: 'body-toning',
    index: 27,
    tab: 'goals',
    isComplete: true,
    title: { en: 'Yoga for Belly, Thighs & Shoulder Toning', te: 'పొట్ట, తొడలు & భుజాల టోనింగ్ యోగ', hi: 'पेट, जांघों एवं कंधों की टोनिंग योग' },
    shortDesc: { en: 'Functional core, lower-body, and upper-body strength flows.', te: 'కోర్, తొడలు & భుజాల బలోపేత యోగ సాధన.', hi: 'कोर, निचले शरीर एवं कंधों की मजबूती हेतु क्रम।' },
    content: BODY_TONING_CONTENT,
  },
  {
    id: 'prenatal-yoga',
    index: 28,
    tab: 'goals',
    isComplete: true,
    title: { en: 'Prenatal Yoga', te: 'గర్భధారణ యోగ (ప్రీనేటల్)', hi: 'प्रसवपूर्व योग (प्रीनेटल)' },
    shortDesc: { en: 'Physician-approved gentle pelvic preparation and calm breathwork.', te: 'వైద్యుల అనుమతితో సురక్షిత గర్భధారణ యోగ సాధన.', hi: 'चिकित्सकीय अनुमति से सुरक्षित प्रसवपूर्व योग।' },
    content: PRENATAL_YOGA_CONTENT,
  },
  {
    id: 'postnatal-yoga',
    index: 29,
    tab: 'goals',
    isComplete: true,
    title: { en: 'Postnatal Yoga', te: 'ప్రసవానంతర యోగ (పోస్ట్‌నేటల్)', hi: 'प्रसवोत्तर योग (पोस्टनेटल)' },
    shortDesc: { en: 'Gentle pelvic recovery, posture relief, and maternal rest.', te: 'ప్రసవానంతర శక్తి పునరుద్ధరణ & సౌమ్య సాధన.', hi: 'प्रसव के बाद ऊर्जा पुनर्प्राप्ति एवं सौम्य योग।' },
    content: POSTNATAL_YOGA_CONTENT,
  },
  {
    id: 'face-yoga',
    index: 30,
    tab: 'goals',
    isComplete: true,
    title: { en: 'Face Yoga', te: 'ఫేస్ యోగ', hi: 'फेस योग' },
    shortDesc: { en: 'Facial muscle relaxation, jaw-tension release, and glowing breath.', te: 'ముఖ కండరాల విశ్రాంతి & సహజ తేజస్సు సాధనలు.', hi: 'मुख मांसपेशी आराम एवं जबड़ा तनाव मुक्ति।' },
    content: FACE_YOGA_CONTENT,
  },
  {
    id: 'yoga-for-fitness',
    index: 31,
    tab: 'goals',
    isComplete: true,
    title: { en: 'Yoga for Fitness', te: 'ఫిట్‌నెస్ కోసం యోగ', hi: 'फिटनेस के लिए योग' },
    shortDesc: { en: 'Daily stamina, joint mobility, and balanced restorative recovery.', te: 'రోజువారీ శక్తి, కీళ్ల చలనం & ఫిట్‌నెస్ యోగ.', hi: 'दैनिक सहनशक्ति, गतिशीलता एवं फिटनेस योग।' },
    content: YOGA_FOR_FITNESS_CONTENT,
  },
  {
    id: 'surya-namaskara',
    index: 32,
    tab: 'goals',
    isComplete: true,
    title: { en: 'Surya Namaskara', te: 'సూర్య నమస్కారాలు', hi: 'सूर्य नमस्कार' },
    shortDesc: { en: '12-step dynamic salutation uniting spine, breath, and focus.', te: '12 దశల శాస్త్రీయ సూర్య నమస్కార క్రమం.', hi: 'रीढ़, श्वास व ध्यान जोड़ने वाला 12-चरणीय सूर्य नमस्कार।' },
    content: SURYA_NAMASKARA_CONTENT,
  },

  // TAB 3: ALLIED FITNESS & LIFESTYLE SUPPORT (5 Topics)
  {
    id: 'zumba',
    index: 33,
    tab: 'allied',
    isComplete: true,
    title: { en: 'Zumba', te: 'జుంబా', hi: 'ज़ुम्बा' },
    shortDesc: { en: 'Joyful rhythmic cardio dance paired safely with recovery stretching.', te: 'ఆనందకరమైన లయబద్ధ నృత్య ఫిట్‌నెస్.', hi: 'आनंददायक लयबद्ध कार्डियो नृत्य फिटनेस।' },
    content: ZUMBA_CONTENT,
  },
  {
    id: 'physiotherapy',
    index: 34,
    tab: 'allied',
    isComplete: true,
    title: { en: 'Physiotherapy', te: 'ఫిజియోథెరపీ', hi: 'फ़िज़ियोथेरेपी' },
    shortDesc: { en: 'Clinical mobility rehabilitation integrated with gentle yoga.', te: 'సురక్షిత కదలికల పునరావాస మార్గదర్శనం.', hi: 'सुरक्षित गतिशीलता पुनर्प्राप्ति मार्गदर्शन।' },
    content: PHYSIOTHERAPY_CONTENT,
  },
  {
    id: 'fitness-gym-coach',
    index: 35,
    tab: 'allied',
    isComplete: true,
    title: { en: 'Fitness & Gym Coach', te: 'ఫిట్‌నెస్ & జిమ్ కోచ్', hi: 'फिटनेस एवं जिम कोच' },
    shortDesc: { en: 'Progressive resistance training balanced with restorative yoga.', te: 'కండరాల శక్తి & యోగ సమన్వయ శిక్షణ.', hi: 'शक्ति प्रशिक्षण एवं योग का संतुलित समन्वय।' },
    content: FITNESS_GYM_COACH_CONTENT,
  },
  {
    id: 'dietician',
    index: 36,
    tab: 'allied',
    isComplete: true,
    title: { en: 'Dietician', te: 'డైటీషియన్', hi: 'आहार विशेषज्ञ (डाइटिशियन)' },
    shortDesc: { en: 'Clinical nutrition harmonized with classical yogic Mitahara.', te: 'పోషకాహార శాస్త్రం & యోగ మితాహార సమన్వయం.', hi: 'पोषण विज्ञान एवं योगिक मिताहार का समन्वय।' },
    content: DIETICIAN_CONTENT,
  },
  {
    id: 'psychological-counselling',
    index: 37,
    tab: 'allied',
    isComplete: true,
    title: { en: 'Psychological Counselling', te: 'సైకలాజికల్ కౌన్సెలింగ్', hi: 'मनोवैज्ञानिक परामर्श' },
    shortDesc: { en: 'Compassionate emotional wellness complementing daily meditation.', te: 'భావోద్వేగ ఆరోగ్యం & ధ్యాన సహాయక మార్గదర్శనం.', hi: 'भावनात्मक स्वास्थ्य एवं ध्यान का सहयोग।' },
    content: PSYCHOLOGICAL_COUNSELLING_CONTENT,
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
