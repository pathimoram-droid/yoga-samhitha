import { LanguageCode } from './i18n';
import { LocalizedText, pickText } from './lifeStageData';
import { DISEASES_DATA, DiseaseProtocol } from './diseasesData';
import { DISEASE_TRANSLATIONS, pickBi } from './translations/contentTranslations';

export const DEFAULT_STEP_IMAGES = {
  pranayama: '',
  mudra: '',
  asana: '',
};

export type WellnessTabId = 'conditions' | 'goals' | 'allied';

export interface WellnessTabMeta {
  id: WellnessTabId;
  label: LocalizedText;
  description: LocalizedText;
}

export const WELLNESS_TABS: WellnessTabMeta[] = [
  {
    id: 'conditions',
    label: {
      en: 'Health Conditions & Therapy',
      te: 'ఆరోగ్య సమస్యలు & యోగ చికిత్స',
      hi: 'स्वास्थ्य समस्याएँ एवं चिकित्सा',
    },
    description: {
      en: 'Classical IAYT-inspired yoga therapy protocols for chronic, metabolic, cardiovascular, respiratory, musculoskeletal, and nervous-system wellness.',
      te: 'జీవక్రియ, గుండె, శ్వాసకోశ, ఎముకలు & నాడీ వ్యవస్థ సంబంధిత సమస్యల కోసం IAYT ఆధారిత యోగ చికిత్సా మార్గదర్శకాలు.',
      hi: 'चयापचय, हृदय, श्वसन, अस्थि एवं तंत्रिका तंत्र से जुड़ी स्वास्थ्य स्थितियों हेतु IAYT आधारित योग चिकित्सा मार्गदर्शन।',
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
      en: 'Goal-oriented practices covering breathwork, strength, mindfulness, women’s life stages, toning, beginner foundations, and daily vitality.',
      te: 'ప్రాణాయామం, ధ్యానం, శక్తి, బరువు నిర్వహణ, మహిళల దశలు, బిగినర్స్ పునాదులు మరియు రోజువారీ ఆరోగ్యానికి ప్రత్యేక యోగ సాధనలు.',
      hi: 'प्राणायाम, ध्यान, शक्ति, वज़न प्रबंधन, महिला स्वास्थ्य, शुरुआती अभ्यास एवं दैनिक ऊर्जा हेतु लक्ष्य-आधारित योग साधनाएँ।',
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
      en: 'Complementary movement, clinical rehabilitation, nutrition, and mental wellness disciplines integrated alongside classical yogic living.',
      te: 'శాస్త్రీయ యోగ జీవనశైలికి అనుబంధంగా పనిచేసే జుంబా, ఫిజియోథెరపీ, ఫిట్‌నెస్ కోచింగ్, ఆహార నిపుణులు మరియు మానసిక కౌన్సెలింగ్ మార్గదర్శకాలు.',
      hi: 'शास्त्रीय योग जीवनशैली के साथ समन्वित ज़ुम्बा, फ़िज़ियोथेरेपी, फिटनेस कोचिंग, आहार मार्गदर्शन एवं मनोवैज्ञानिक परामर्श।',
    },
  },
];

export interface TopicStepTemplate {
  /** Optional custom per-topic images (drop in `/public/...` or ES imports anytime) */
  customImages?: {
    pranayama?: string;
    mudra?: string;
    asana?: string;
  };
  pranayama: {
    name: LocalizedText;
    what: LocalizedText;
    why: LocalizedText;
    how: LocalizedText;
    when: LocalizedText;
    whoAndContraindications: LocalizedText;
  };
  mudra: {
    name: LocalizedText;
    what: LocalizedText;
    why: LocalizedText;
    how: LocalizedText;
    duration: LocalizedText;
  };
  asanas: {
    intro: LocalizedText;
    items: {
      name: string;
      sanskrit?: string;
      hold: string;
      benefit: string;
    }[];
  };
  relaxation: {
    practice: LocalizedText;
    dietNote: LocalizedText;
    lifestyleNote: LocalizedText;
  };
}

export interface WellnessTopic {
  id: string;
  index: number;
  tab: WellnessTabId;
  title: LocalizedText;
  shortDesc: LocalizedText;
  /** Connects directly to rich legacy IAYT protocol in diseasesData.ts when merged */
  legacyDiseaseId?: string;
  hasBmiCalculator?: boolean;
  /** Flag indicating content is structured ready for deeper custom expansion */
  isPlaceholder?: boolean;
  customImages?: {
    pranayama?: string;
    mudra?: string;
    asana?: string;
  };
  template?: Partial<TopicStepTemplate>;
}

/**
 * Complete directory of Wellness & Therapy Topics across all 3 tabs:
 * - Tab 1 (`conditions`): 16 requested + 4 existing non-overlapping IAYT routes preserved = 20
 * - Tab 2 (`goals`): 15 requested (merges existing `obesity` route into Weight Loss Yoga)
 * - Tab 3 (`allied`): 5 requested
 * Total: 40 unique slugs (zero duplicates, zero broken existing routes or sitemap URLs).
 */
export const WELLNESS_TOPICS: WellnessTopic[] = [
  // =====================================================================
  // TAB 1: HEALTH CONDITIONS & THERAPY
  // =====================================================================
  {
    id: 'stress-anxiety',
    index: 1,
    tab: 'conditions',
    legacyDiseaseId: 'stress-anxiety',
    title: {
      en: 'Yoga for Stress Relief',
      te: 'ఒత్తిడి నివారణకు యోగ',
      hi: 'तनाव मुक्ति के लिए योग',
    },
    shortDesc: {
      en: 'Calms nervous-system overactivation, slows racing thoughts, and restores steady breath and emotional balance.',
      te: 'నాడీ వ్యవస్థను శాంతపరిచి, ఆలోచనల వేగాన్ని తగ్గించి, శ్వాస మరియు మానసిక సమతుల్యతను పునరుద్ధరిస్తుంది.',
      hi: 'तंत्रिका तंत्र को शांत कर विचारों की गति धीमी करता है और श्वास व मानसिक संतुलन लौटाता है।',
    },
    template: {
      pranayama: {
        name: { en: 'Nadi Shodhana & Bhramari', te: 'నాడీ శోధన & భ్రామరీ ప్రాణాయామం', hi: 'नाड़ी शोधन एवं भ्रामरी प्राणायाम' },
        what: {
          en: 'Gentle alternate-nostril breathing paired with soothing humming exhalations.',
          te: 'నాసికా రంధ్రాలను మార్చి మార్చి చేసే నెమ్మదైన శ్వాస మరియు మృదువైన హమ్మింగ్ ఉచ్ఛ్వాసం.',
          hi: 'नासिका बदलकर किया जाने वाला सौम्य श्वसन एवं कोमल गुंजन उच्छ्वास।',
        },
        why: {
          en: 'Activates the parasympathetic vagal response to reduce cortisol and ease mental tension.',
          te: 'పారాసింపథెటిక్ నాడీ వ్యవస్థను ఉత్తేజపరిచి కార్టిసాల్ మరియు మానసిక ఒత్తిడిని తగ్గిస్తుంది.',
          hi: 'पैरासिम्पेथेटिक प्रतिक्रिया सक्रिय कर कॉर्टिसोल और मानसिक तनाव को कम करता है।',
        },
        how: {
          en: 'Sit upright comfortably. Inhale left (4), exhale right (6), inhale right (4), exhale left (6). Finish with 7 gentle humming exhales.',
          te: 'నిటారుగా కూర్చుని ఎడమ ముక్కుతో 4 సెకన్లు శ్వాస తీసుకుని కుడి ముక్కుతో 6 సెకన్లు వదలండి. చివరగా 7 సార్లు భ్రామరీ చేయండి.',
          hi: 'सीधे बैठें। बाएँ से 4 सेकंड श्वास लें, दाएँ से 6 सेकंड छोड़ें; फिर दाएँ से लेकर बाएँ से छोड़ें। अंत में 7 भ्रामरी करें।',
        },
        when: {
          en: 'Early morning on an empty stomach, or evening after work before dinner.',
          te: 'ఉదయం ఖాళీ కడుపుతో లేదా సాయంత్రం విశ్రాంతి సమయంలో.',
          hi: 'प्रातः खाली पेट या संध्या को कार्य के उपरांत।',
        },
        whoAndContraindications: {
          en: 'Safe for most adults and seniors. Avoid breath retention (Kumbhaka) during acute anxiety or high BP.',
          te: 'చాలా మందికి సురక్షితం. తీవ్రమైన ఆందోళన లేదా అధిక బీపీ ఉన్నప్పుడు శ్వాసను బంధించవద్దు.',
          hi: 'अधिकांश व्यक्तियों के लिए सुरक्षित। तीव्र चिंता या उच्च रक्तचाप में कुंभक (श्वास रोकना) न करें।',
        },
      },
      mudra: {
        name: { en: 'Gyan / Chin Mudra', te: 'జ్ఞాన / చిన్ ముద్ర', hi: 'ज्ञान / चिन मुद्रा' },
        what: {
          en: 'Tip of the index finger gently touches the tip of the thumb while other fingers stay relaxed.',
          te: 'చూపుడు వేలు కొనను బొటనవేలు కొనకు మృదువుగా తాకించి మిగిలిన వేళ్లను నేరుగా ఉంచడం.',
          hi: 'तर्जनी के सिरे को अंगूठे के सिरे से कोमलतापूर्वक मिलाना और शेष उँगलियों को सीधा रखना।',
        },
        why: {
          en: 'Traditionally associated with grounding restless thoughts, enhancing calm alertness, and easing stress.',
          te: 'అస్థిరమైన ఆలోచనలను శాంతపరిచి ఏకాగ్రతను మరియు ప్రశాంతతను పెంచుతుంది.',
          hi: 'चंचल मन को स्थिर करने, शांत एकाग्रता बढ़ाने और तनाव घटाने में सहायक।',
        },
        how: {
          en: 'Rest wrists lightly on knees with palms facing upward; keep elbows relaxed and jaw soft.',
          te: 'చేతులను మోకాళ్లపై ఉంచి అరచేతులు పైకి చూసేలా ఉంచి మోచేతులను, దవడను విశ్రాంతిగా ఉంచండి.',
          hi: 'दोनों कलाइयों को घुटनों पर ऊपर की ओर रखकर कोहनियों व जबड़े को ढीला छोड़ें।',
        },
        duration: { en: '10–15 minutes once or twice daily', te: 'రోజుకు 1–2 సార్లు 10–15 నిమిషాలు', hi: 'प्रतिदिन 1–2 बार 10–15 मिनट' },
      },
    },
  },
  {
    id: 'heart-problems',
    index: 2,
    tab: 'conditions',
    legacyDiseaseId: 'heart-problems',
    title: {
      en: 'Hypertension & Heart Health',
      te: 'రక్తపోటు & గుండె ఆరోగ్యం',
      hi: 'उच्च रक्तचाप एवं हृदय स्वास्थ्य',
    },
    shortDesc: {
      en: 'Gentle restorative cardiac yoga emphasizing slow breathing, vascular relaxation, and stress protection under medical supervision.',
      te: 'వైద్య పర్యవేక్షణలో నెమ్మదైన శ్వాస, నాళాల విశ్రాంతి మరియు ఒత్తిడి తగ్గింపుపై దృష్టి సారించే సౌమ్య హృదయ సంరక్షణ యోగ.',
      hi: 'चिकित्सकीय मार्गदर्शन में धीमी श्वास, रक्तवाहिनियों के विश्राम और तनाव नियंत्रण पर केंद्रित सौम्य हृदय योग।',
    },
  },
  {
    id: 'diabetes-mellitus',
    index: 3,
    tab: 'conditions',
    legacyDiseaseId: 'diabetes-mellitus',
    title: {
      en: 'Diabetic (Diabetes Mellitus)',
      te: 'మధుమేహం (డయాబెటిస్)',
      hi: 'मधुमेह (डायबिटीज़)',
    },
    shortDesc: {
      en: 'Structured metabolic yoga integrating gentle abdominal stimulation, glucose-regulating movement, and stress reduction.',
      te: 'ఉదర అవయవాల ఉత్తేజం, గ్లూకోజ్ నియంత్రణ కదలికలు మరియు ఒత్తిడి తగ్గింపుతో కూడిన మధుమేహ యోగ చికిత్స.',
      hi: 'उदर अंगों की सौम्य मालिश, शर्करा संतुलन गतिविधि एवं तनाव मुक्ति आधारित मधुमेह योग अभ्यास।',
    },
  },
  {
    id: 'hypertension-anxiety',
    index: 4,
    tab: 'conditions',
    isPlaceholder: true,
    title: {
      en: 'Hypertension & Anxiety',
      te: 'హైపర్‌టెన్షన్ & ఆందోళన',
      hi: 'उच्च रक्तचाप एवं चिंता',
    },
    shortDesc: {
      en: 'Dual-focus calming protocol designed to soften nervous agitation, steady heart rhythm, and support healthy blood pressure.',
      te: 'నాడీ ఆందోళనను తగ్గించి, హృదయ స్పందనను స్థిరపరచి, ఆరోగ్యకరమైన రక్తపోటుకు తోడ్పడే ప్రశాంత సాధన.',
      hi: 'तंत्रिका उत्तेजना शांत कर हृदय गति स्थिर करने एवं स्वस्थ रक्तचाप में सहायक द्वैध-लक्ष्य अभ्यास।',
    },
    template: {
      pranayama: {
        name: { en: 'Chandra Bhedana & Extended Exhale', te: 'చంద్ర భేదన & దీర్ఘ ఉచ్ఛ్వాసం', hi: 'चंद्र भेदन एवं दीर्घ उच्छ्वास' },
        what: { en: 'Cooling left-nostril inhalation paired with slow, unhurried exhalations.', te: 'చల్లని ఎడమ నాసికా శ్వాసతో నెమ్మదైన దీర్ఘ ఉచ్ఛ్వాసం.', hi: 'शीतल बाईं नासिका से श्वास लेकर धीमे, लंबे उच्छ्वास का अभ्यास।' },
        why: { en: 'Helps settle adrenaline surges that simultaneously elevate heart rate and anxious thoughts.', te: 'గుండె వేగాన్ని మరియు ఆందోళన ఆలోచనలను ఒకేసారి పెంచే అడ్రినలిన్ ప్రభావాన్ని శాంతపరుస్తుంది.', hi: 'हृदय गति और चिंता को एक साथ बढ़ाने वाले तनाव हार्मोन को शांत करने में सहायक।' },
        how: { en: 'Inhale gently left (4 counts), exhale softly right (6–8 counts) for 8–10 quiet rounds.', te: 'ఎడమ ముక్కుతో 4 కౌంట్లు శ్వాస తీసుకుని కుడి ముక్కుతో 6–8 కౌంట్లు నెమ్మదిగా వదలండి.', hi: 'बाएँ से 4 गिनती श्वास लें और दाएँ से 6–8 गिनती कोमलता से छोड़ें।' },
        when: { en: 'Morning and late evening in a cool, quiet space.', te: 'ఉదయం మరియు సాయంత్రం ప్రశాంత వాతావరణంలో.', hi: 'प्रातः और संध्या शांत, हवादार स्थान पर।' },
        whoAndContraindications: { en: 'Avoid breath holds, Kapalabhati, Bhastrika, and strong inversions.', te: 'కుంభకం, కపాలభాతి, భస్త్రికా మరియు తలకిందులుగా చేసే ఆసనాలను నివారించండి.', hi: 'कुंभक, कपालभाति, भस्त्रिका और उल्टे आसनों से बचें।' },
      },
      mudra: {
        name: { en: 'Apana Vayu & Gyan Mudra', te: 'అపాన వాయు & జ్ఞాన ముద్ర', hi: 'अपान वायु एवं ज्ञान मुद्रा' },
        what: { en: 'Index finger curled to thumb base, middle and ring fingertips touching thumb tip.', te: 'చూపుడు వేలు బొటనవేలు మొదట్లో, మధ్య & ఉంగరపు వేళ్ల కొనలు బొటనవేలు కొనకు తాకించడం.', hi: 'तर्जनी को अंगूठे के आधार पर मोड़कर मध्यमा व अनामिका के सिरों को अंगूठे से मिलाना।' },
        why: { en: 'Historically practiced for heart calm, grounding, and soothing anxious restlessness.', te: 'గుండె ప్రశాంతత మరియు ఆందోళన తగ్గింపు కోసం సాంప్రదాయంగా అభ్యసించే ముద్ర.', hi: 'हृदय शांति और व्याकुलता कम करने हेतु परंपरागत रूप से प्रयुक्त मुद्रा।' },
        how: { en: 'Hold gently on both hands while seated upright with relaxed shoulders.', te: 'భుజాలను విశ్రాంతిగా ఉంచి రెండు చేతులతో మృదువుగా పట్టుకోండి.', hi: 'कंधों को ढीला रखते हुए दोनों हाथों से सहजता से धारण करें।' },
        duration: { en: '10–15 min morning and evening', te: 'ఉదయం, సాయంత్రం 10–15 నిమిషాలు', hi: 'प्रातः और संध्या 10–15 मिनट' },
      },
      asanas: {
        intro: {
          en: 'Low-strain restorative postures that keep the head at or above heart level.',
          te: 'తల గుండె స్థాయిలో లేదా పైన ఉండేలా చేసే తక్కువ శ్రమ విశ్రాంతి ఆసనాలు.',
          hi: 'सौम्य विश्रामदायक आसन जिनमें सिर हृदय के स्तर पर या उससे ऊपर रहता है।',
        },
        items: [
          { name: 'Sukhasana (Easy Seated Breathing)', sanskrit: 'सुखासन', hold: '3–5 min', benefit: 'Steadies pulse and lowers sensory overload' },
          { name: 'Marjaryasana–Bitilasana (Gentle Cat–Cow)', sanskrit: 'मार्जारी-बितिलासन', hold: '6 slow rounds', benefit: 'Eases thoracic tension without BP spikes' },
          { name: 'Supta Baddha Konasana (Supported Bound Angle)', sanskrit: 'सुप्त बद्ध कोणासन', hold: '3–5 min', benefit: 'Deep chest opening and calm parasympathetic rest' },
        ],
      },
    },
  },
  {
    id: 'high-bp',
    index: 5,
    tab: 'conditions',
    legacyDiseaseId: 'high-bp',
    title: {
      en: 'BP / Blood Pressure',
      te: 'బీపీ / రక్తపోటు నియంత్రణ',
      hi: 'रक्तचाप (बीपी) प्रबंधन',
    },
    shortDesc: {
      en: 'Safe, cooling, non-straining practices supporting healthy systolic/diastolic balance alongside prescribed medication.',
      te: 'సూచించిన మందులతో పాటు సురక్షితమైన, శరీరాన్ని చల్లబరిచే రక్తపోటు సమతుల్య సాధనలు.',
      hi: 'निर्धारित चिकित्सा के साथ सुरक्षित, शीतलतादायक एवं संतुलनकारी रक्तचाप योग अभ्यास।',
    },
  },
  {
    id: 'gas-acidity-ibs',
    index: 6,
    tab: 'conditions',
    legacyDiseaseId: 'gas-acidity-ibs',
    title: {
      en: 'Gastritis & Indigestion',
      te: 'గ్యాస్ట్రిటిస్ & అజీర్ణం',
      hi: 'गैस्ट्राइटिस एवं अपच',
    },
    shortDesc: {
      en: 'Digestive harmony protocol for acidity, bloating, sluggish metabolism, and gut–brain stress calming.',
      te: 'యాసిడిటీ, గ్యాస్, ఉబ్బరం మరియు జీర్ణ సమస్యలను తగ్గించి పేగు–మెదడు సమతుల్యతను పెంచే సాధన.',
      hi: 'अम्लता, गैस, अपच और पाचन तनाव को शांत कर आंत-मस्तिष्क संतुलन सुधारने वाला अभ्यास।',
    },
  },
  {
    id: 'bronchial-asthma',
    index: 7,
    tab: 'conditions',
    legacyDiseaseId: 'bronchial-asthma',
    title: {
      en: 'Asthma & Sinus',
      te: 'ఆస్తమా & సైనస్',
      hi: 'दमा (अस्थमा) एवं साइनस',
    },
    shortDesc: {
      en: 'Respiratory expansion, gentle thoracic opening, and soothing sinus-clearing breathwork routines.',
      te: 'ఛాతీ విస్తరణ, శ్వాసకోశ బలోపేతం మరియు సైనస్ ఉపశమన శ్వాస సాధనలు.',
      hi: 'वक्ष विस्तार, श्वसन क्षमता विकास एवं साइनस आराम हेतु सौम्य प्राणायाम व योग अभ्यास।',
    },
  },
  {
    id: 'low-back-pain-sciatica',
    index: 8,
    tab: 'conditions',
    legacyDiseaseId: 'low-back-pain-sciatica',
    title: {
      en: 'Back Pain & Sciatica',
      te: 'నడుము నొప్పి & సయాటికా',
      hi: 'कमर दर्द एवं साइटिका',
    },
    shortDesc: {
      en: 'Gentle spinal decompression, hip mobility, and core stabilization avoiding deep aggravating forward bends.',
      te: 'వెన్నెముకకు విశ్రాంతి, తుంటి కదలిక మరియు సురక్షిత కోర్ బలోపేత యోగ సాధన.',
      hi: 'मेरुदंड को हल्का करने, कूल्हों की गतिशीलता और सुरक्षित कोर मजबूती हेतु सौम्य योग।',
    },
  },
  {
    id: 'piles-fistula',
    index: 9,
    tab: 'conditions',
    isPlaceholder: true,
    title: {
      en: 'Piles & Fistula',
      te: 'పైల్స్ (మూలవ్యాధి) & ఫిస్టులా',
      hi: 'बवासीर (पाइल्स) एवं भगंदर',
    },
    shortDesc: {
      en: 'Gentle pelvic-floor relaxation, bowel regularity support, and cooling postures minimizing abdominal straining.',
      te: 'కటి వలయ కండరాల విశ్రాంతి, మలబద్ధక నివారణ మరియు ఒత్తిడి తగ్గించే సౌమ్య ఆసనాలు.',
      hi: 'पेल्विक फ्लोर को शिथिल करने, पाचन नियमित करने एवं तनाव घटाने वाले सौम्य अभ्यास।',
    },
    template: {
      mudra: {
        name: { en: 'Apana Mudra', te: 'అపాన ముద్ర', hi: 'अपान मुद्रा' },
        what: { en: 'Tips of middle and ring fingers touch the thumb tip; index and little fingers stay extended.', te: 'మధ్య మరియు ఉంగరపు వేళ్ల కొనలను బొటనవేలు కొనకు తాకించడం.', hi: 'मध्यमा व अनामिका के सिरों को अंगूठे के सिरे से मिलाना।' },
        why: { en: 'Supports gentle downward elimination energy (Apana Vayu) and digestive comfort.', te: 'జీర్ణ మరియు విసర్జన సమతుల్యతకు (అపాన వాయువు) తోడ్పడుతుంది.', hi: 'पाचन व मल-निष्कासन ऊर्जा (अपान वायु) को संतुलित करने में सहायक।' },
        how: { en: 'Practice seated comfortably without pelvic compression.', te: 'కటి భాగంపై ఒత్తిడి లేకుండా సౌకర్యంగా కూర్చుని సాధన చేయండి.', hi: 'पेल्विक हिस्से पर बिना दबाव डाले आराम से बैठकर करें।' },
        duration: { en: '10–15 min daily', te: 'రోజుకు 10–15 నిమిషాలు', hi: 'प्रतिदिन 10–15 मिनट' },
      },
      asanas: {
        intro: {
          en: 'Avoid deep straining squats or heavy pressure; consult your doctor before practicing during active flare-ups.',
          te: 'తీవ్రమైన బాధ ఉన్నప్పుడు ఎక్కువ ఒత్తిడి గల ఆసనాలు చేయవద్దు; వైద్య సలహాతో మాత్రమే సాధన చేయండి.',
          hi: 'तीव्र दर्द या सूजन में भारी दबाव वाले आसन न करें; चिकित्सकीय सलाह लें।',
        },
        items: [
          { name: 'Viparita Karani (Gentle Legs Up Wall)', sanskrit: 'विपरीत करणी', hold: '2–4 min', benefit: 'Eases venous congestion in lower pelvis' },
          { name: 'Malasana (Modified Supported Squat)', sanskrit: 'मलासन (సపోర్టెడ్)', hold: 'Only if pain-free', benefit: 'Supports comfortable alignment without strain' },
          { name: 'Pawanmuktasana (Gentle Knee-to-Chest)', sanskrit: 'पवनमुक्तासन', hold: '20–30 sec', benefit: 'Relieves gas and gentle bowel stiffness' },
        ],
      },
    },
  },
  {
    id: 'migraine-headache',
    index: 10,
    tab: 'conditions',
    legacyDiseaseId: 'migraine-headache',
    title: {
      en: 'Headache & Migraine',
      te: 'తలనొప్పి & మైగ్రేన్',
      hi: 'सिरदर्द एवं माइग्रेन',
    },
    shortDesc: {
      en: 'Cooling breathwork, neck-shoulder decompression, and sensory-resting sequences for tension and migraine relief.',
      te: 'మెడ-భుజాల ఒత్తిడి తగ్గింపు, చల్లని శ్వాస మరియు విశ్రాంతితో కూడిన మైగ్రేన్ ఉపశమన యోగ.',
      hi: 'गर्दन-कंधों का तनाव घटाने, शीतल श्वसन व विश्राम आधारित सिरदर्द-माइग्रेन योग।',
    },
  },
  {
    id: 'spondylitis',
    index: 11,
    tab: 'conditions',
    isPlaceholder: true,
    title: {
      en: 'Spondylitis',
      te: 'స్పాండిలైటిస్ (మెడ & వెన్నెముక నొప్పి)',
      hi: 'स्पॉन्डिलाइटिस (गर्दन व रीढ़ जकड़न)',
    },
    shortDesc: {
      en: 'Postural correction, gentle cervical and thoracic mobility, and nerve-calming alignment without forward jerks.',
      te: 'భంగిమ సవరణ, మెడ మరియు ఛాతీ భాగాల సున్నితమైన కదలికలు మరియు వెన్నెముక ఉపశమన సాధనలు.',
      hi: 'शारीरिक मुद्रा सुधार, ग्रीवा-वक्ष की सौम्य गतिशीलता एवं बिना झटके वाली रीढ़ साधना।',
    },
    template: {
      asanas: {
        intro: {
          en: 'Strictly avoid deep forward head drops and sudden neck rotations; focus on tall posture and gentle lengthening.',
          te: 'మెడను ముందుకు ఎక్కువగా వంచడం లేదా వేగంగా తిప్పడం మానండి; నిటారు భంగిమపై దృష్టి పెట్టండి.',
          hi: 'सिर को अचानक आगे झुकाने या तेज़ी से घुमाने से बचें; सीधी मुद्रा व सौम्य खिंचाव करें।',
        },
        items: [
          { name: 'Greeva Sanchalana (Gentle Neck Mobility)', sanskrit: 'ग्रीवा संचालन', hold: '5 slow rounds', benefit: 'Lubricates cervical joints without strain' },
          { name: 'Bhujangasana (Mild Cobra)', sanskrit: 'भुजंगासन (మృదువైన)', hold: '15–20 sec', benefit: 'Strengthens upper back and reverses slouching' },
          { name: 'Makarasana (Crocodile Pose)', sanskrit: 'मकरासन', hold: '2–3 min', benefit: 'Deep spinal release and calm neck support' },
        ],
      },
    },
  },
  {
    id: 'arthritis-joint-pain',
    index: 12,
    tab: 'conditions',
    legacyDiseaseId: 'arthritis-joint-pain',
    title: {
      en: 'Arthritis & Knee Pain',
      te: 'ఆర్థరైటిస్ & మోకాళ్ల నొప్పి',
      hi: 'गठिया (आर्थराइटिस) एवं घुटना दर्द',
    },
    shortDesc: {
      en: 'Gentle Pawanmuktasana joint-loosening, low-impact stability, and anti-inflammatory lifestyle rhythms.',
      te: 'కీళ్ల కదలికల సున్నిత వ్యాయామాలు (పవనముక్తాసన శ్రేణి), కండరాల బలం మరియు జీవనశైలి మార్గదర్శకం.',
      hi: 'सौम्य संधि संचालन अभ्यास, निम्न-प्रभाव स्थिरता और सूजन-रोधी जीवनशैली संतुलन।',
    },
  },
  {
    id: 'eyesight',
    index: 13,
    tab: 'conditions',
    isPlaceholder: true,
    title: {
      en: 'Eyesight',
      te: 'కంటి చూపు & నేత్ర ఆరోగ్యం',
      hi: 'दृष्टि एवं नेत्र स्वास्थ्य',
    },
    shortDesc: {
      en: 'Gentle ocular muscle exercises, warm palming relaxation, and screen-fatigue relief supporting visual comfort.',
      te: 'కంటి కండరాల సున్నిత వ్యాయామాలు, పామింగ్ విశ్రాంతి మరియు స్క్రీన్ అలసటను తగ్గించే సాధనలు.',
      hi: 'नेत्र मांसपेशियों के सौम्य अभ्यास, पामिंग विश्राम एवं स्क्रीन थकान दूर करने हेतु योग।',
    },
    template: {
      pranayama: {
        name: { en: 'Bhramari & Gentle Palming', te: 'భ్రామరీ & పామింగ్', hi: 'भ्रामरी एवं पामिंग' },
        what: { en: 'Soft humming breath paired with warm palms cupped gently over closed eyelids.', te: 'కళ్లు మూసి వెచ్చని అరచేతులను కంటిపై ఉంచి మృదువుగా శ్వాసించడం.', hi: 'बंद पलकों पर गर्म हथेलियों को कोमलता से रखकर शांत गुंजन श्वसन।' },
        why: { en: 'Relaxes strained optic muscles and lowers visual nervous fatigue from prolonged screen use.', te: 'స్క్రీన్ వల్ల కలిగే కంటి ఒత్తిడిని మరియు అలసటను తగ్గిస్తుంది.', hi: 'लंबे समय तक स्क्रीन देखने से हुई नेत्र थकान व तनाव को आराम देता है।' },
        how: { en: 'Rub palms briskly until warm, cup over closed eyes with zero pressure, inhale and hum softly 5 times.', te: 'అరచేతులను వెచ్చగా రుద్ది కళ్లపై ఒత్తిడి లేకుండా ఉంచి 5 సార్లు భ్రామరీ చేయండి.', hi: 'हथेलियों को गर्म कर बिना दबाव आँखों पर रखें और 5 सौम्य भ्रामरी करें।' },
        when: { en: 'Every 45–60 min during screen breaks and before sleep.', te: 'స్క్రీన్ విరామాలలో మరియు నిద్రకు ముందు.', hi: 'स्क्रीन कार्य के बीच विराम में और सोने से पहले।' },
        whoAndContraindications: { en: 'Avoid intense candle gazing (Trataka) during acute eye infection, glaucoma, or severe migraine.', te: 'కంటి ఇన్ఫెక్షన్ లేదా గ్లాకోమా ఉన్నప్పుడు త్రాటకం చేయవద్దు.', hi: 'नेत्र संक्रमण या ग्लूकोमा में तीव्र त्राटक अभ्यास न करें।' },
      },
      mudra: {
        name: { en: 'Prana Mudra', te: 'ప్రాణ ముద్ర', hi: 'प्राण मुद्रा' },
        what: { en: 'Ring and little fingertips gently touch the thumb tip; index and middle stay straight.', te: 'ఉంగరపు & చిటికెన వేళ్ల కొనలను బొటనవేలు కొనకు తాకించడం.', hi: 'अनामिका व कनिष्ठा के सिरों को अंगूठे के सिरे से मिलाना।' },
        why: { en: 'Classically associated with revitalizing energy, eye comfort, and reducing visual dryness/fatigue.', te: 'శక్తిని పెంచి కంటి అలసటను తగ్గించడానికి సాంప్రదాయంగా ఉపయోగించే ముద్ర.', hi: 'ऊर्जा बढ़ाने व नेत्र थकान को शांत करने हेतु परंपरागत रूप से उपयोगी।' },
        how: { en: 'Sit comfortably with upright spine, palms facing up resting on thighs.', te: 'నిటారుగా కూర్చుని అరచేతులు పైకి చూసేలా ఉంచండి.', hi: 'सीधे बैठकर हथेलियाँ ऊपर की ओर रखें।' },
        duration: { en: '10–15 min daily', te: 'రోజుకు 10–15 నిమిషాలు', hi: 'प्रतिदिन 10–15 मिनट' },
      },
      asanas: {
        intro: {
          en: 'Keep head completely still while moving eyes slowly without strain.',
          te: 'తలను కదపకుండా కళ్లను నెమ్మదిగా, ఒత్తిడి లేకుండా కదిలించండి.',
          hi: 'सिर स्थिर रखते हुए केवल आँखों को बिना तनाव धीरे-धीरे घुमाएँ।',
        },
        items: [
          { name: 'Netra Vyayama (Side, Up–Down & Diagonal)', sanskrit: 'नेत्र व्यायाम', hold: '5 rounds each', benefit: 'Maintains ocular muscle flexibility and focus' },
          { name: 'Near–Far Focus Shift', sanskrit: 'दृष्टि अभ्यास', hold: '8 gentle cycles', benefit: 'Eases accommodation fatigue from close reading' },
          { name: 'Restorative Palming', sanskrit: 'हस्त पामिंग', hold: '60–90 sec', benefit: 'Soothes retina and relaxes brows' },
        ],
      },
    },
  },
  {
    id: 'pcos-pcod',
    index: 14,
    tab: 'conditions',
    legacyDiseaseId: 'pcos-pcod',
    title: {
      en: 'PCOD & Irregular Periods',
      te: 'పీసీఓడీ & అనియమిత నెలసరి',
      hi: 'पीसीओडी एवं अनियमित मासिक धर्म',
    },
    shortDesc: {
      en: 'Pelvic circulation, insulin-sensitivity movement, and calm endocrine balance for menstrual wellness.',
      te: 'కటి రక్త ప్రసరణ, జీవక్రియ సమతుల్యత మరియు హార్మోన్ల ఆరోగ్యం కోసం ప్రత్యేక యోగ.',
      hi: 'श्रोणि रक्तसंचार, इंसुलिन संतुलन एवं शांत हार्मोनल स्वास्थ्य हेतु विशेष योग।',
    },
  },
  {
    id: 'thyroid-general',
    index: 15,
    tab: 'conditions',
    legacyDiseaseId: 'thyroid-general',
    title: {
      en: 'Hormonal Balance & Thyroid Health',
      te: 'హార్మోన్ల సమతుల్యత & థైరాయిడ్ ఆరోగ్యం',
      hi: 'हार्मोनल संतुलन एवं थायराइड स्वास्थ्य',
    },
    shortDesc: {
      en: 'Endocrine-friendly gentle neck opening, humming breathwork, and circadian rhythm restoration.',
      te: 'గొంతు ప్రాంత సున్నిత విస్తరణ, భ్రామరీ శ్వాస మరియు దినచర్య సమతుల్యతతో హార్మోన్ ఆరోగ్యం.',
      hi: 'सौम्य ग्रीवा विस्तार, भ्रामरी श्वसन एवं नियमित दिनचर्या द्वारा अंतःस्रावी संतुलन।',
    },
  },
  {
    id: 'hyperactivity',
    index: 16,
    tab: 'conditions',
    isPlaceholder: true,
    title: {
      en: 'Hyperactivity',
      te: 'హైపర్‌యాక్టివిటీ (అతి చంచలత)',
      hi: 'अतिसक्रियता (हाइपरएक्टिविटी)',
    },
    shortDesc: {
      en: 'Grounding balance poses, playful rhythm breathing, and short mindfulness pauses helping channel restless energy calmly.',
      te: 'స్థిరమైన సమతుల్య ఆసనాలు, లయబద్ధ శ్వాస మరియు చిన్న ధ్యాన విరామాలతో శక్తిని ప్రశాంతంగా మళ్లించే సాధన.',
      hi: 'संतुलनकारी आसनों, लयबद्ध श्वास और संक्षिप्त ध्यान अभ्यास द्वारा चंचल ऊर्जा को शांत दिशा देना।',
    },
    template: {
      pranayama: {
        name: { en: 'Bhramari (Humming Bee) & Belly Breath', te: 'భ్రామరీ & ఉదర శ్వాస', hi: 'भ्रामरी एवं उदर श्वसन' },
        what: { en: 'Playful gentle humming exhale and slow abdominal balloon breathing.', te: 'సులభమైన హమ్మింగ్ ఉచ్ఛ్వాసం మరియు నెమ్మదైన ఉదర శ్వాస.', hi: 'सरल गुंजन उच्छ्वास और धीमी पेट वाली श्वास।' },
        why: { en: 'Provides immediate soothing auditory feedback that settles impulsive restlessness.', te: 'మనస్సును తక్షణమే శాంతపరిచి ఏకాగ్రతను పెంచుతుంది.', hi: 'तत्काल शांत ध्वनि प्रभाव देकर मानसिक चंचलता को स्थिर करता है।' },
        how: { en: 'Practice 5–7 short fun rounds in a calm, low-distraction corner.', te: 'ప్రశాంతమైన మూలలో 5–7 చిన్న రౌండ్లు ఆనందంగా సాధన చేయండి.', hi: 'शांत स्थान पर 5–7 संक्षिप्त व सरल चक्र करें।' },
        when: { en: 'Before homework/study or wind-down bedtime routine.', te: 'చదువుకు ముందు లేదా నిద్రకు ముందు.', hi: 'अध्ययन से पहले या रात्रि विश्राम के समय।' },
        whoAndContraindications: { en: 'Suitable for children and adults; keep sessions playful and short without forcing stillness.', te: 'పిల్లలు మరియు పెద్దలకు సురక్షితం; బలవంతంగా కూర్చోబెట్టకుండా సరదాగా సాధన చేయండి.', hi: 'बच्चों व बड़ों के लिए उपयुक्त; ज़बरदस्ती स्थिर न बैठाएँ, सहज रखें।' },
      },
      asanas: {
        intro: {
          en: 'Short, engaging sequences ending with calm balance and deep quiet rest.',
          te: 'చిన్న, ఆసక్తికరమైన భంగిమలతో ప్రారంభించి ప్రశాంత విశ్రాంతితో ముగించండి.',
          hi: 'रोचक एवं संक्षिप्त क्रम के अंत में संतुलन और शांत विश्राम जोड़ें।',
        },
        items: [
          { name: 'Vrikshasana (Tree Pose)', sanskrit: 'वृक्षासन', hold: '20–30 sec/side', benefit: 'Builds steady physical & mental focus' },
          { name: 'Balasana (Child’s Pose)', sanskrit: 'बालसन', hold: '1–2 min', benefit: 'Provides calming sensory grounding' },
          { name: 'Garudasana (Eagle Pose)', sanskrit: 'गरुड़ासन', hold: '15–20 sec/side', benefit: 'Integrates coordination and quiet attention' },
        ],
      },
    },
  },
  // Existing 4 preserved non-overlapping IAYT routes (no broken links or sitemap entries!)
  {
    id: 'hyperthyroidism',
    index: 17,
    tab: 'conditions',
    legacyDiseaseId: 'hyperthyroidism',
    title: {
      en: 'Hyperthyroidism',
      te: 'హైపర్‌థైరాయిడిజం',
      hi: 'हाइपरथायरायडिज्म',
    },
    shortDesc: {
      en: 'Cooling, restorative, calming protocol tailored for overactive thyroid symptoms and elevated pulse.',
      te: 'అధిక థైరాయిడ్ లక్షణాలు మరియు వేగవంతమైన నాడి కోసం చల్లబరిచే, శాంతపరిచే యోగ చికిత్స.',
      hi: 'अतिसक्रिय थायराइड लक्षणों एवं बढ़ी धड़कन हेतु शीतल व शांत योग अभ्यास।',
    },
  },
  {
    id: 'hypothyroidism',
    index: 18,
    tab: 'conditions',
    legacyDiseaseId: 'hypothyroidism',
    title: {
      en: 'Hypothyroidism',
      te: 'హైపోథైరాయిడిజం',
      hi: 'हाइपोथायरायडिज्म',
    },
    shortDesc: {
      en: 'Gently energizing practices supporting sluggish metabolism, throat circulation, and steady stamina.',
      te: 'మందగించిన జీవక్రియను చురుకుగా ఉంచి, అలసట తగ్గించే సమతుల్య యోగ సాధన.',
      hi: 'धीमे चयापचय को सक्रिय कर थकान घटाने वाला संतुलित योग अभ्यास।',
    },
  },
  {
    id: 'depression',
    index: 19,
    tab: 'conditions',
    legacyDiseaseId: 'depression',
    title: {
      en: 'Depression & Low Mood',
      te: 'డిప్రెషన్ & మానసిక నిరుత్సాహం',
      hi: 'अवसाद एवं उदासी',
    },
    shortDesc: {
      en: 'Heart-opening, gently uplifting movement, rhythmic breathing, and compassionate mindfulness support.',
      te: 'మనసులో ఉత్సాహాన్ని, ఛాతీ విస్తరణను మరియు ఆత్మవిశ్వాసాన్ని పెంచే సౌమ్య సాధన.',
      hi: 'हृदय-विस्तार, कोमल ऊर्जावर्धक गति और सौम्य श्वसन आधारित मानसिक सहयोग।',
    },
  },
  {
    id: 'insomnia',
    index: 20,
    tab: 'conditions',
    legacyDiseaseId: 'insomnia',
    title: {
      en: 'Insomnia & Sleep Health',
      te: 'నిద్రలేమి & నిద్ర ఆరోగ్యం',
      hi: 'अनिद्रा एवं निद्रा स्वास्थ्य',
    },
    shortDesc: {
      en: 'Evening nervous-system wind-down, slow exhalations, and guided Yoga Nidra for deeper restorative sleep.',
      te: 'రాత్రి వేళ నాడీ వ్యవస్థను విశ్రాంతి పరిచి గాఢ నిద్రను అందించే యోగ నిద్ర & శ్వాస సాధన.',
      hi: 'रात्रिकालीन तंत्रिका विश्राम, धीमी श्वास व गहरी नींद हेतु योग निद्रा अभ्यास।',
    },
  },

  // =====================================================================
  // TAB 2: SPECIALIZED YOGA & WELLNESS GOALS (15 topics)
  // =====================================================================
  {
    id: 'breathing-pranayama',
    index: 21,
    tab: 'goals',
    isPlaceholder: true,
    title: { en: 'Breathing Techniques / Pranayama', te: 'శ్వాస పద్ధతులు / ప్రాణాయామం', hi: 'श्वसन तकनीकें / प्राणायाम' },
    shortDesc: {
      en: 'Systematic mastery of diaphragmatic, balancing, cooling, and energizing classical pranayama practices.',
      te: 'ఉదర శ్వాస, సమతుల్య, చల్లబరిచే మరియు శక్తినిచ్చే శాస్త్రీయ ప్రాణాయామ పద్ధతుల సాధన.',
      hi: 'उदर श्वसन, संतुलनकारी, शीतल एवं ऊर्जावर्धक शास्त्रीय प्राणायाम का क्रमबद्ध अभ्यास।',
    },
  },
  {
    id: 'power-advanced-yoga',
    index: 22,
    tab: 'goals',
    isPlaceholder: true,
    title: { en: 'Power & Advanced Yoga', te: 'పవర్ & అడ్వాన్స్‌డ్ యోగ', hi: 'पावर एवं उन्नत योग' },
    shortDesc: {
      en: 'Dynamic strength, mobility, arm balances, and disciplined breath-synchronized vinyasa sequences.',
      te: 'కండరాల శక్తి, ఫ్లెక్సిబిలిటీ మరియు శ్వాస సమన్వయంతో కూడిన డైనమిక్ యోగ సాధన.',
      hi: 'शक्ति, लचीलापन, संतुलन एवं श्वास-समन्वित गतिशील योग क्रम।',
    },
  },
  {
    id: 'chair-yoga',
    index: 23,
    tab: 'goals',
    isPlaceholder: true,
    title: { en: 'Chair Yoga', te: 'చైర్ యోగ (కుర్చీలో యోగ)', hi: 'चेयर योग (कुर्सी योग)' },
    shortDesc: {
      en: 'Accessible seated postures ideal for seniors, office workers, and gentle mobility recovery.',
      te: 'వయోవృద్ధులు, ఆఫీస్ ఉద్యోగులు మరియు సులభమైన కదలికల కోసం కూర్చొని చేసే సురక్షిత యోగ.',
      hi: 'वरिष्ठ नागरिकों, कार्यालय कर्मियों व सरल गतिशीलता हेतु सुरक्षित कुर्सी योग।',
    },
  },
  {
    id: 'meditation-yoga',
    index: 24,
    tab: 'goals',
    isPlaceholder: true,
    title: { en: 'Meditation Yoga', te: 'ధ్యాన యోగ', hi: 'ध्यान योग' },
    shortDesc: {
      en: 'Classical Pratyahara, Dharana, and Dhyana integration calming the body into effortless seated stillness.',
      te: 'ప్రత్యాహారం, ధారణ మరియు ధ్యానం ద్వారా శరీరాన్ని, మనస్సును నిశ్చల ప్రశాంతతలో నిలిపే సాధన.',
      hi: 'प्रत्याहार, धारणा एवं ध्यान के समन्वय से शरीर और मन की स्थिर शांति।',
    },
  },
  {
    id: 'yoga-for-beginners',
    index: 25,
    tab: 'goals',
    isPlaceholder: true,
    title: { en: 'Yoga for Beginners', te: 'బిగినర్స్ కోసం యోగ', hi: 'शुरुआती लोगों के लिए योग' },
    shortDesc: {
      en: 'Safe step-by-step introduction covering posture alignment, natural breathing, warm-ups, and daily habit building.',
      te: 'భంగిమ సవరణ, సహజ శ్వాస, వార్మ్-అప్ మరియు రోజువారీ అలవాటును నేర్పే ప్రాథమిక యోగ.',
      hi: 'सही मुद्रा, सहज श्वास, वार्म-अप और दैनिक अभ्यास नियम सिखाने वाला प्रारंभिक योग।',
    },
  },
  {
    id: 'meditation',
    index: 26,
    tab: 'goals',
    isPlaceholder: true,
    title: { en: 'Meditation', te: 'ధ్యానం (మెడిటేషన్)', hi: 'ध्यान (मेडिटेशन)' },
    shortDesc: {
      en: 'Structured awareness techniques including breath observation, mantra japa, and mindful silence.',
      te: 'శ్వాస పరిశీలన, మంత్ర జపం మరియు ప్రశాంత మౌన ధ్యాన పద్ధతులు.',
      hi: 'श्वास अवलोकन, मंत्र जप एवं शांत सजगता पर आधारित ध्यान तकनीकें।',
    },
  },
  {
    id: 'yoga-nidra',
    index: 27,
    tab: 'goals',
    isPlaceholder: true,
    title: { en: 'Yoga Nidra', te: 'యోగ నిద్ర', hi: 'योग निद्रा' },
    shortDesc: {
      en: 'Guided conscious yogic rest cultivating deep muscular release, emotional calm, and restorative clarity.',
      te: 'గాఢ విశ్రాంతి, మానసిక ప్రశాంతత మరియు శక్తి పునరుద్ధరణను అందించే యోగ నిద్ర.',
      hi: 'गहरे शारीरिक-मानसिक विश्राम एवं स्पष्टता प्रदान करने वाला निर्देशित योगिक विश्राम।',
    },
  },
  {
    id: 'concentration-memory',
    index: 28,
    tab: 'goals',
    isPlaceholder: true,
    title: { en: 'Yoga for Concentration & Memory', te: 'ఏకాగ్రత & జ్ఞాపకశక్తి కోసం యోగ', hi: 'एकाग्रता एवं स्मृति के लिए योग' },
    shortDesc: {
      en: 'Balancing postures, Nadi Shodhana, and steady Dharana practices supporting students and deep focus.',
      te: 'విద్యార్థులు మరియు వృత్తి నిపుణుల ఏకాగ్రత, జ్ఞాపకశక్తిని పెంచే సమతుల్య యోగ.',
      hi: 'विद्यार्थियों एवं गहन ध्यान हेतु संतुलन आसन, नाड़ी शोधन और धारणा अभ्यास।',
    },
  },
  {
    id: 'obesity',
    index: 29,
    tab: 'goals',
    legacyDiseaseId: 'obesity',
    hasBmiCalculator: true,
    title: {
      en: 'Weight Loss Yoga',
      te: 'బరువు తగ్గడానికి యోగ',
      hi: 'वज़न प्रबंधन योग',
    },
    shortDesc: {
      en: 'Sustainable metabolic conditioning, Surya Namaskara progression, BMI tracking, and mindful eating habits.',
      te: 'జీవక్రియ మెరుగుదల, సూర్య నమస్కార సాధన, BMI లెక్కింపు మరియు మితాహార మార్గదర్శకం.',
      hi: 'चयापचय सुधार, सूर्य नमस्कार अभ्यास, बीएमआई गणना एवं संतुलित आहार नियम।',
    },
  },
  {
    id: 'body-toning',
    index: 30,
    tab: 'goals',
    isPlaceholder: true,
    title: {
      en: 'Yoga for Belly, Thighs & Shoulder Toning',
      te: 'పొట్ట, తొడలు & భుజాల టోనింగ్ యోగ',
      hi: 'पेट, जांघों एवं कंधों की टोनिंग योग',
    },
    shortDesc: {
      en: 'Targeted core stability, lower-body strength, and upper-body alignment flows for functional muscle tone.',
      te: 'కోర్ బలం, తొడల స్థిరత్వం మరియు భుజాల ఆకృతిని మెరుగుపరిచే లక్ష్య సాధనలు.',
      hi: 'कोर स्थिरता, निचले शरीर की शक्ति एवं कंधों की सुडौलता हेतु लक्षित योग क्रम।',
    },
  },
  {
    id: 'prenatal-yoga',
    index: 31,
    tab: 'goals',
    isPlaceholder: true,
    title: { en: 'Prenatal Yoga', te: 'గర్భధారణ యోగ (ప్రీనేటల్)', hi: 'प्रसवपूर्व योग (प्रीनेटल)' },
    shortDesc: {
      en: 'Trimester-aware, physician-approved gentle pelvic preparation, cooling breathwork, and calm emotional support.',
      te: 'వైద్యుల అనుమతితో గర్భధారణ దశల వారీగా సురక్షిత కటి సన్నాహాలు & ప్రశాంత శ్వాస సాధనలు.',
      hi: 'चिकित्सकीय अनुमति से तिमाही-अनुसार सुरक्षित श्रोणि तैयारी, शीतल श्वसन व मानसिक शांति।',
    },
  },
  {
    id: 'postnatal-yoga',
    index: 32,
    tab: 'goals',
    isPlaceholder: true,
    title: { en: 'Postnatal Yoga', te: 'ప్రసవానంతర యోగ (పోస్ట్‌నేటల్)', hi: 'प्रसवोत्तर योग (पोस्टनेटल)' },
    shortDesc: {
      en: 'Gentle recovery sequence rebuilding pelvic floor awareness, posture, shoulder comfort, and maternal rest.',
      te: 'ప్రసవం తర్వాత భంగిమ, భుజాల సౌకర్యం మరియు శక్తిని తిరిగి పొందేందుకు సౌమ్య యోగ.',
      hi: 'प्रसव के उपरांत शारीरिक मुद्रा, कंधों के आराम एवं ऊर्जा पुनर्प्राप्ति हेतु सौम्य योग।',
    },
  },
  {
    id: 'face-yoga',
    index: 33,
    tab: 'goals',
    isPlaceholder: true,
    title: { en: 'Face Yoga', te: 'ఫేస్ యోగ (ముఖ యోగ)', hi: 'फेस योग (मुख योग)' },
    shortDesc: {
      en: 'Gentle facial muscle toning, jaw-tension release, circulation-friendly massage, and glowing breathwork.',
      te: 'ముఖ కండరాల సౌకర్యం, దవడ ఒత్తిడి తగ్గింపు మరియు సహజ తేజస్సును పెంచే సాధనలు.',
      hi: 'चेहरे की मांसपेशियों को सक्रिय करने, जबड़े का तनाव घटाने एवं सहज चमक हेतु योग।',
    },
  },
  {
    id: 'yoga-for-fitness',
    index: 34,
    tab: 'goals',
    isPlaceholder: true,
    title: { en: 'Yoga for Fitness', te: 'ఫిట్‌నెస్ కోసం యోగ', hi: 'फिटनेस के लिए योग' },
    shortDesc: {
      en: 'Balanced daily practice integrating strength, joint mobility, cardiovascular stamina, and restorative recovery.',
      te: 'శక్తి, కీళ్ల చలనం, సహనశక్తి మరియు విశ్రాంతిని సమన్వయం చేసే రోజువారీ ఫిట్‌నెస్ యోగ.',
      hi: 'शक्ति, गतिशीलता, सहनशक्ति और विश्राम का संतुलन बनाने वाला दैनिक फिटनेस योग।',
    },
  },
  {
    id: 'surya-namaskara',
    index: 35,
    tab: 'goals',
    isPlaceholder: true,
    title: { en: 'Surya Namaskara', te: 'సూర్య నమస్కారాలు', hi: 'सूर्य नमस्कार' },
    shortDesc: {
      en: 'Classical 12-posture dynamic salutation harmonizing spine mobility, breath cadence, and solar mindfulness.',
      te: 'వెన్నెముక కదలిక, శ్వాస లయ మరియు ఏకాగ్రతను కలిపే 12 దశల శాస్త్రీయ సూర్య నమస్కారం.',
      hi: 'रीढ़ की लचक, श्वास लय व एकाग्रता जोड़ने वाला 12 आसनों का शास्त्रीय सूर्य नमस्कार।',
    },
  },

  // =====================================================================
  // TAB 3: ALLIED FITNESS & LIFESTYLE SUPPORT (5 topics)
  // =====================================================================
  {
    id: 'zumba',
    index: 36,
    tab: 'allied',
    isPlaceholder: true,
    title: { en: 'Zumba', te: 'జుంబా (డ్యాన్స్ ఫిట్‌నెస్)', hi: 'ज़ुम्बा (डांस फिटनेस)' },
    shortDesc: {
      en: 'Joyful rhythmic cardio dance supporting stamina, coordination, mood lift, and balanced weekly fitness.',
      te: 'ఆనందకరమైన లయబద్ధ నృత్య వ్యాయామం — గుండె సామర్థ్యం, ఉత్సాహం & ఫిట్‌నెస్ కోసం.',
      hi: 'उत्साह, सहनशक्ति एवं समन्वय बढ़ाने वाला आनंददायक लयबद्ध कार्डियो नृत्य अभ्यास।',
    },
  },
  {
    id: 'physiotherapy',
    index: 37,
    tab: 'allied',
    isPlaceholder: true,
    title: { en: 'Physiotherapy', te: 'ఫిజియోథెరపీ', hi: 'फ़िज़ियोथेरेपी' },
    shortDesc: {
      en: 'Evidence-based clinical rehabilitation guiding safe post-injury mobility alongside gentle therapeutic yoga.',
      te: 'గాయాలు మరియు నొప్పుల అనంతరం సురక్షిత కదలికలను పునరుద్ధరించే వైద్య పునరావాస మార్గదర్శనం.',
      hi: 'चोट अथवा दर्द के उपरांत सुरक्षित गतिशीलता पुनर्प्राप्ति हेतु प्रमाण-आधारित मार्गदर्शन।',
    },
  },
  {
    id: 'fitness-gym-coach',
    index: 38,
    tab: 'allied',
    isPlaceholder: true,
    title: { en: 'Fitness & Gym Coach', te: 'ఫిట్‌నెస్ & జిమ్ కోచ్', hi: 'फिटनेस एवं जिम कोच' },
    shortDesc: {
      en: 'Progressive resistance training principles, recovery programming, and safe strength pairing with yoga.',
      te: 'కండరాల శక్తి, విశ్రాంతి ప్రణాళిక మరియు యోగతో సురక్షిత వ్యాయామ సమన్వయం.',
      hi: 'शक्ति प्रशिक्षण सिद्धांत, विश्राम योजना एवं योग के साथ सुरक्षित फिटनेस समन्वय।',
    },
  },
  {
    id: 'dietician',
    index: 39,
    tab: 'allied',
    isPlaceholder: true,
    title: { en: 'Dietician', te: 'డైటీషియన్ (ఆహార నిపుణులు)', hi: 'आहार विशेषज्ञ (डाइटिशियन)' },
    shortDesc: {
      en: 'Clinical nutrition fundamentals harmoniously aligned with classical yogic Mitahara and seasonal eating.',
      te: 'శాస్త్రీయ పోషకాహార సూత్రాలను యోగ మితాహారం మరియు ఋతు ఆహారంతో సమన్వయం చేయడం.',
      hi: 'आधुनिक पोषण विज्ञान और शास्त्रीय योगिक मिताहार का संतुलित समन्वय।',
    },
  },
  {
    id: 'psychological-counselling',
    index: 40,
    tab: 'allied',
    isPlaceholder: true,
    title: { en: 'Psychological Counselling', te: 'సైకలాజికల్ కౌన్సెలింగ్', hi: 'मनोवैज्ञानिक परामर्श' },
    shortDesc: {
      en: 'Compassionate emotional health support, stress literacy, and knowing when professional care complements meditation.',
      te: 'భావోద్వేగ ఆరోగ్యం, ఒత్తిడి నిర్వహణ మరియు అవసరమైనప్పుడు నిపుణుల సహాయం తీసుకునే అవగాహన.',
      hi: 'भावनात्मक स्वास्थ्य, तनाव समझ एवं ध्यान के साथ पेशेवर परामर्श के महत्व की जानकारी।',
    },
  },
];

export function getLegacyDisease(topic: WellnessTopic): DiseaseProtocol | undefined {
  if (!topic.legacyDiseaseId) return undefined;
  return DISEASES_DATA.find((d) => d.id === topic.legacyDiseaseId);
}

export function getTopicsByTab(tab: WellnessTabId): WellnessTopic[] {
  return WELLNESS_TOPICS.filter((t) => t.tab === tab);
}

export interface ResolvedFiveSteps {
  overview: {
    summary: string;
    howYogaHelps: string;
    notes: string[];
  };
  pranayama: {
    name: string;
    what: string;
    why: string;
    how: string;
    when: string;
    whoAndContraindications: string;
    image: string;
  };
  mudra: {
    name: string;
    what: string;
    why: string;
    how: string;
    duration: string;
    image: string;
  };
  asanas: {
    intro: string;
    items: { name: string; sanskrit?: string; hold: string; benefit: string }[];
    image: string;
  };
  relaxation: {
    practice: string;
    dietTips: string[];
    avoidTips: string[];
    lifestyleTip: string;
  };
}

/**
 * Resolves a complete standardized 5-step guide in EN / TE / HI for any of the 40 topics,
 * automatically inheriting rich clinical data from `DISEASES_DATA` whenever merged!
 */
export function resolveFiveStepGuide(
  topic: WellnessTopic,
  language: LanguageCode
): ResolvedFiveSteps {
  const legacy = getLegacyDisease(topic);
  const legacyT = legacy ? DISEASE_TRANSLATIONS[legacy.id] : undefined;
  const tpl = topic.template;
  const isAllied = topic.tab === 'allied';

  // Step 1: Overview & Understanding
  const overviewSummary = legacy
    ? pickBi(legacyT?.overview, legacy.overview, language)
    : pickText(topic.shortDesc, language);

  const howYogaHelps = isAllied
    ? pickText(
        {
          en: 'Integrates safely alongside classical Yoga, breath awareness, and restorative rest to build sustainable long-term wellness.',
          te: 'శాస్త్రీయ యోగ, శ్వాస అవగాహన మరియు విశ్రాంతితో సురక్షితంగా సమన్వయమై దీర్ఘకాలిక ఆరోగ్యాన్ని బలోపేతం చేస్తుంది.',
          hi: 'शास्त्रीय योग, श्वास जागरूकता और विश्राम के साथ मिलकर दीर्घकालिक स्वास्थ्य को मजबूत बनाता है।',
        },
        language
      )
    : pickText(
        {
          en: 'Works holistically across body, breath, mind, and daily rhythm (Panchakosha approach) to support balance and calm resilience.',
          te: 'శరీరం, శ్వాస, మనస్సు మరియు దినచర్యపై (పంచకోశ దృక్పథం) సమగ్రంగా పనిచేస్తూ సమతుల్యతను అందిస్తుంది.',
          hi: 'शरीर, श्वास, मन एवं दिनचर्या (पंचकोश दृष्टिकोण) पर समग्र रूप से संतुलन और स्थिरता प्रदान करता है।',
        },
        language
      );

  const notes = legacy ? legacy.causes : [];

  // Step 2: Pranayama / Breathwork
  const firstPrana = legacy?.pranayamaAndKriyas[0];
  const pranayama = {
    name: tpl?.pranayama
      ? pickText(tpl.pranayama.name, language)
      : firstPrana?.name ||
        pickText(
          {
            en: 'Nadi Shodhana & Deep Diaphragmatic Breathing',
            te: 'నాడీ శోధన & దీర్ఘ ఉదర శ్వాస',
            hi: 'नाड़ी शोधन एवं गहरा उदर श्वसन',
          },
          language
        ),
    what: tpl?.pranayama
      ? pickText(tpl.pranayama.what, language)
      : firstPrana?.instructions ||
        pickText(
          {
            en: 'Slow, rhythmic nasal breathing balancing left and right breath channels without strain.',
            te: 'ఎలాంటి ఒత్తిడి లేకుండా ఎడమ, కుడి నాసికా రంధ్రాల ద్వారా నెమ్మదిగా, లయబద్ధంగా చేసే శ్వాస.',
            hi: 'बिना तनाव के बाईं व दाईं नासिका से धीमा एवं लयबद्ध श्वसन अभ्यास।',
          },
          language
        ),
    why: tpl?.pranayama
      ? pickText(tpl.pranayama.why, language)
      : pickText(
          {
            en: 'Calms the nervous system, improves oxygen efficiency, and prepares body and mind for steady practice.',
            te: 'నాడీ వ్యవస్థను శాంతపరిచి, ఆక్సిజన్ ప్రసరణను మెరుగుపరిచి, మనస్సును స్థిరపరుస్తుంది.',
            hi: 'तंत्रिका तंत्र को शांत कर ऑक्सीजन प्रवाह बढ़ाता है और अभ्यास के लिए स्थिरता देता है।',
          },
          language
        ),
    how: tpl?.pranayama
      ? pickText(tpl.pranayama.how, language)
      : pickText(
          {
            en: 'Sit upright with relaxed shoulders. Breathe gently through the nose with slow, even inhalations and slightly longer exhalations.',
            te: 'భుజాలను విశ్రాంతిగా ఉంచి నిటారుగా కూర్చోండి. ముక్కు ద్వారా నెమ్మదిగా శ్వాసించి కొంచెం దీర్ఘంగా వదలండి.',
            hi: 'कंधों को ढीला रखकर सीधे बैठें। नासिका से सौम्य श्वास लें और हल्का लंबा उच्छ्वास करें।',
          },
          language
        ),
    when: tpl?.pranayama
      ? pickText(tpl.pranayama.when, language)
      : firstPrana?.duration ||
        pickText(
          {
            en: 'Morning on an empty stomach (5–10 minutes) or quiet evening break.',
            te: 'ఉదయం ఖాళీ కడుపుతో (5–10 నిమిషాలు) లేదా ప్రశాంత సాయంత్ర సమయంలో.',
            hi: 'प्रातः खाली पेट (5–10 मिनट) अथवा शांत संध्या विराम में।',
          },
          language
        ),
    whoAndContraindications: tpl?.pranayama
      ? pickText(tpl.pranayama.whoAndContraindications, language)
      : legacy?.contraindications[0] ||
        pickText(
          {
            en: 'Safe for most practitioners. Avoid breath holds (Kumbhaka) if pregnant, dizzy, or managing uncontrolled BP/cardiac issues.',
            te: 'చాలా మందికి సురక్షితం. గర్భధారణ, తల తిరగడం లేదా అనియంత్రిత బీపీ ఉన్నప్పుడు శ్వాసను బంధించవద్దు.',
            hi: 'अधिकांश लोगों के लिए सुरक्षित। गर्भावस्था, चक्कर अथवा अनियंत्रित बीपी में श्वास न रोकें।',
          },
          language
        ),
    image:
      topic.customImages?.pranayama ||
      tpl?.customImages?.pranayama ||
      DEFAULT_STEP_IMAGES.pranayama,
  };

  // Step 3: Hasta Mudras
  const mudra = {
    name: tpl?.mudra
      ? pickText(tpl.mudra.name, language)
      : pickText(
          { en: 'Gyan / Chin Mudra', te: 'జ్ఞాన / చిన్ ముద్ర', hi: 'ज्ञान / चिन मुद्रा' },
          language
        ),
    what: tpl?.mudra
      ? pickText(tpl.mudra.what, language)
      : pickText(
          {
            en: 'Gentle touching of the index fingertip and thumb tip with relaxed remaining fingers.',
            te: 'చూపుడు వేలు కొనను బొటనవేలు కొనకు మృదువుగా తాకించి మిగిలిన వేళ్లను నేరుగా ఉంచడం.',
            hi: 'तर्जनी और अंगूठे के सिरों को कोमलतापूर्वक मिलाते हुए शेष उँगलियाँ सीधी रखना।',
          },
          language
        ),
    why: tpl?.mudra
      ? pickText(tpl.mudra.why, language)
      : pickText(
          {
            en: 'Supports calm mental focus, breath awareness, and gentle internal stillness.',
            te: 'ప్రశాంత ఏకాగ్రత, శ్వాస అవగాహన మరియు అంతర్గత స్థిరత్వానికి తోడ్పడుతుంది.',
            hi: 'शांत एकाग्रता, श्वास जागरूकता और आंतरिक स्थिरता बढ़ाने में सहायक।',
          },
          language
        ),
    how: tpl?.mudra
      ? pickText(tpl.mudra.how, language)
      : pickText(
          {
            en: 'Rest both hands palms-up on the knees or thighs while sitting comfortably with natural breathing.',
            te: 'రెండు చేతులను మోకాళ్లపై అరచేతులు పైకి చూసేలా ఉంచి సహజ శ్వాసతో కూర్చోండి.',
            hi: 'दोनों हाथ घुटनों या जांघों पर ऊपर की ओर रखकर सहज श्वास के साथ बैठें।',
          },
          language
        ),
    duration: tpl?.mudra
      ? pickText(tpl.mudra.duration, language)
      : pickText(
          { en: '10–15 minutes daily', te: 'రోజుకు 10–15 నిమిషాలు', hi: 'प्रतिदिन 10–15 मिनट' },
          language
        ),
    image:
      topic.customImages?.mudra || tpl?.customImages?.mudra || DEFAULT_STEP_IMAGES.mudra,
  };

  // Step 4: Asanas / Core Practices (adapted gracefully for Allied topics)
  const asanas = {
    intro: tpl?.asanas
      ? pickText(tpl.asanas.intro, language)
      : isAllied
      ? pickText(
          {
            en: 'Core practical guidelines showing how this wellness discipline complements a balanced yogic routine.',
            te: 'ఈ సహాయక ఆరోగ్య విభాగం మీ యోగ దినచర్యతో ఎలా సమన్వయం అవుతుందో తెలిపే ముఖ్య సూచనలు.',
            hi: 'यह सहायक स्वास्थ्य विधा आपके योगिक अभ्यास के साथ कैसे संतुलित होती है, इसके मुख्य सूत्र।',
          },
          language
        )
      : pickText(
          {
            en: 'Practice slowly within a comfortable range, matching every movement to steady nasal breathing.',
            te: 'ప్రతి కదలికను నెమ్మదిగా, సౌకర్యవంతమైన పరిధిలో సహజ శ్వాసతో సమన్వయం చేస్తూ సాధన చేయండి.',
            hi: 'हर अभ्यास को धीरे-धीरे, सहज सीमा में रहते हुए नियमित श्वास के साथ करें।',
          },
          language
        ),
    items: tpl?.asanas
      ? tpl.asanas.items
      : legacy
      ? legacy.recommendedAsanas.map((a) => ({
          name: a.name,
          sanskrit: a.sanskritName,
          hold: a.holdDuration,
          benefit: a.benefit,
        }))
      : isAllied
      ? [
          {
            name: 'Warm-Up & Mobility Check',
            hold: '5–8 min',
            benefit: 'Prepares joints, muscles, and breathing before main session',
          },
          {
            name: 'Progressive Core Routine',
            hold: '20–30 min',
            benefit: 'Follow certified guidance tailored to current fitness level',
          },
          {
            name: 'Cool-Down & Mindful Recovery',
            hold: '5–10 min',
            benefit: 'Integrates gentle stretches and slow nasal breath',
          },
        ]
      : [
          {
            name: 'Tadasana (Mountain Alignment)',
            sanskrit: 'ताड़ासन',
            hold: '30–60 sec',
            benefit: 'Grounds posture, balance, and breath awareness',
          },
          {
            name: 'Marjaryasana–Bitilasana (Cat–Cow)',
            sanskrit: 'मार्जारी-बितिलासन',
            hold: '6–8 slow rounds',
            benefit: 'Mobilizes spine gently in sync with breath',
          },
          {
            name: 'Ardha Matsyendrasana (Gentle Seated Twist)',
            sanskrit: 'अर्ध मत्स्येन्द्रासन',
            hold: '30 sec each side',
            benefit: 'Supports spinal ease and abdominal circulation',
          },
        ],
    image:
      topic.customImages?.asana || tpl?.customImages?.asana || DEFAULT_STEP_IMAGES.asana,
  };

  // Step 5: Relaxation & Lifestyle Tips
  const relaxation = {
    practice: tpl?.relaxation
      ? pickText(tpl.relaxation.practice, language)
      : legacy?.panchakosha.manomaya ||
        pickText(
          {
            en: 'Close every session with 5–10 minutes of Shavasana or guided Yoga Nidra, allowing the breath and heartbeat to settle naturally.',
            te: 'ప్రతి సాధనను 5–10 నిమిషాల శవాసనం లేదా యోగ నిద్రతో ముగించి, శ్వాస మరియు హృదయ స్పందనను సహజంగా స్థిరపడనివ్వండి.',
            hi: 'प्रत्येक अभ्यास का समापन 5–10 मिनट के शवासन या योग निद्रा से करें ताकि श्वास व हृदय गति सहज रूप से स्थिर हो।',
          },
          language
        ),
    dietTips: legacy
      ? legacy.yogicDiet.pathya
      : [
          pickText(
            {
              en: 'Favor warm, fresh, seasonal home-cooked Sattvic meals and steady hydration.',
              te: 'తాజా, వెచ్చని, కాలానుగుణ సాత్విక ఆహారం మరియు సరిపడా నీరు తీసుకోండి.',
              hi: 'ताज़ा, गर्म, मौसमी सात्विक आहार और पर्याप्त जल सेवन अपनाएँ।',
            },
            language
          ),
          pickText(
            {
              en: 'Maintain regular meal timings and finish dinner 2–3 hours before sleep.',
              te: 'సమయపాలనతో భోజనం చేసి, నిద్రకు 2–3 గంటల ముందే రాత్రి భోజనం ముగించండి.',
              hi: 'नियमित समय पर भोजन करें और सोने से 2–3 घंटे पूर्व रात्रि भोजन पूर्ण करें।',
            },
            language
          ),
        ],
    avoidTips: legacy
      ? legacy.yogicDiet.apathya
      : [
          pickText(
            {
              en: 'Avoid heavy ultra-processed meals, excessive caffeine late in the day, and practicing right after eating.',
              te: 'అధికంగా ప్రాసెస్ చేసిన ఆహారం, సాయంత్రం ఎక్కువ కెఫిన్ మరియు భోజనం వెంటనే యోగ సాధనను నివారించండి.',
              hi: 'अत्यधिक प्रोसेस्ड आहार, देर शाम कैफीन एवं भोजन के तुरंत बाद अभ्यास से बचें।',
            },
            language
          ),
        ],
    lifestyleTip: tpl?.relaxation
      ? pickText(tpl.relaxation.lifestyleNote, language)
      : legacy?.clinicalOutcome ||
        pickText(
          {
            en: 'Prioritize consistent sleep, morning daylight, brief screen breaks, and consult a qualified doctor or specialist for personalized clinical guidance.',
            te: 'క్రమబద్ధమైన నిద్ర, ఉదయపు వెలుతురు, స్క్రీన్ విరామాలకు ప్రాధాన్యం ఇస్తూ అవసరమైతే అర్హత గల వైద్యుల సలహా తీసుకోండి.',
            hi: 'नियमित निद्रा, प्रातःकालीन धूप व स्क्रीन विराम को प्राथमिकता दें और व्यक्तिगत परामर्श हेतु योग्य विशेषज्ञ से मिलें।',
          },
          language
        ),
  };

  return { overview: { summary: overviewSummary, howYogaHelps, notes }, pranayama, mudra, asanas, relaxation };
}
