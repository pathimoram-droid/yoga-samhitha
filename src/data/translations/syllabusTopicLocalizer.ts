import { LanguageCode } from '../i18n';

// High-coverage natural dictionary for chapter & topic titles in Level 1 Units 1–5
// Keeps English source syllabus files completely untouched while rendering Telugu/Hindi cleanly.

const PHRASE_MAP_TE: [string, string][] = [
  ['Fundamental Meaning of Yoga', 'యోగ యొక్క మౌలిక అర్థం'],
  ['Aim and Purpose of Yoga', 'యోగ లక్ష్యం మరియు ఉద్దేశ్యం'],
  ['The Four Levels of Yoga', 'యోగ యొక్క నాలుగు స్థాయిలు'],
  ['Yoga and the Human Being', 'యోగ మరియు మానవుడు'],
  ['Spiritual Vision of Yoga', 'యోగ ఆధ్యాత్మిక దృష్టి'],
  ['Introduction to Major Paths of Yoga', 'ప్రధాన యోగ మార్గాల పరిచయం'],
  ['Common Misconceptions About Yoga', 'యోగ గురించి సాధారణ అపోహలు'],
  ['Foundation for Yoga Sadhana', 'యోగ సాధనకు పునాది'],
  ['Yoga as a Way of Life', 'జీవన విధానంగా యోగ'],
  ['Preparing for the Yoga Journey', 'యోగ ప్రయాణానికి సన్నద్ధత'],
  ['Holistic Overview of Yoga', 'యోగ సమగ్ర అవలోకనం'],
  ['Introduction to Yoga History', 'యోగ చరిత్ర పరిచయం'],
  ['Indus Valley Civilization and Yoga', 'సింధూ లోయ నాగరికత మరియు యోగ'],
  ['Vedic Period and Yoga', 'వేద కాలం మరియు యోగ'],
  ['Ancient Rishis and Tapasya Tradition', 'ప్రాచీన ఋషులు మరియు తపస్సు సంప్రదాయం'],
  ['Upanishadic Period and Yoga', 'ఉపనిషత్ కాలం మరియు యోగ'],
  ['Yoga in Bhagavad Gita', 'భగవద్గీతలో యోగ'],
  ['Yoga in Epics and Puranic Traditions', 'ఇతిహాసాలు & పురాణాలలో యోగ'],
  ['Buddhist and Jain Traditions', 'బౌద్ధ మరియు జైన సంప్రదాయాలు'],
  ['Pre-Classical Yoga Traditions', 'పూర్వ-శాస్త్రీయ యోగ సంప్రదాయాలు'],
  ['Patanjali and the Yoga Sutras', 'పతంజలి మరియు యోగ సూత్రాలు'],
  ['Classical Yoga Development', 'శాస్త్రీయ యోగ వికాసం'],
  ['Tantric Yoga Traditions', 'తాంత్రిక యోగ సంప్రదాయాలు'],
  ['Origin and Development of Hatha Yoga', 'హఠయోగ మూలాలు మరియు వికాసం'],
  ['Medieval Yoga Texts and Masters', 'మధ్యయుగ యోగ గ్రంథాలు మరియు గురువులు'],
  ['Birth of Modern Yoga', 'ఆధునిక యోగ ఆవిర్భావం'],
  ['Modern Yoga Masters', 'ఆధునిక యోగ గురువులు'],
  ['Yoga Goes Global', 'ప్రపంచవ్యాప్త యోగ వ్యాప్తి'],
  ['International Yoga Day and Contemporary Yoga', 'అంతర్జాతీయ యోగ దినోత్సవం & సమకాలీన యోగ'],
  ['Complete Evolution of Yoga', 'యోగ సంపూర్ణ పరిణామ క్రమం'],
  ['Introduction to Indian Philosophy', 'భారతీయ తత్వశాస్త్ర పరిచయం'],
  ['Six Orthodox Schools of Indian Philosophy (Astika Darshanas)', 'షడ్దర్శనాలు (ఆస్తిక దర్శనాలు)'],
  ['Six Non-Vedic Philosophical Traditions (Nastika Darshanas)', 'నాస్తిక దర్శనాలు (వేదేతర సంప్రదాయాలు)'],
  ['Sankhya Philosophy', 'సాంఖ్య తత్వశాస్త్రం'],
  ['Purusha and Prakriti', 'పురుషుడు మరియు ప్రకృతి'],
  ['Vedanta Philosophy', 'వేదాంత తత్వశాస్త్రం'],
  ['Human Existence and Pancha Koshas', 'మానవ అస్తిత్వం మరియు పంచకోశాలు'],
  ['Philosophy of Mind', 'మనస్సు తత్వశాస్త్రం'],
  ['Karma Philosophy', 'కర్మ సిద్ధాంతం'],
  ['Samskaras, Vasanas and Kleshas', 'సంస్కారాలు, వాసనలు మరియు క్లేశాలు'],
  ['Knowledge and Ignorance', 'జ్ఞానం మరియు అజ్ఞానం'],
  ['Atman, Consciousness and Witness Awareness', 'ఆత్మ, చైతన్యం మరియు సాక్షిభావం'],
  ['Bondage, Suffering and Liberation', 'బంధనం, దుఃఖం మరియు మోక్షం'],
  ['Ethics and Values in Yoga Philosophy', 'యోగ తత్వశాస్త్రంలో నైతిక విలువలు'],
  ['Yoga Philosophy in Bhagavad Gita', 'భగవద్గీతలో యోగ తత్వశాస్త్రం'],
  ['Yoga Philosophy and Modern Science', 'యోగ తత్వశాస్త్రం మరియు ఆధునిక విజ్ఞానం'],
  ['Complete Understanding of Yoga Philosophy', 'యోగ తత్వశాస్త్ర సమగ్ర అవగాహన'],
  ['Introduction to Maharishi Patanjali', 'మహర్షి పతంజలి పరిచయం'],
  ['Structure of Yoga Sutras', 'యోగ సూత్రాల నిర్మాణం'],
  ['The True Definition of Yoga', 'యోగ యొక్క నిజమైన నిర్వచనం'],
  ['Nature of Chitta', 'చిత్తం యొక్క స్వభావం'],
  ['The Five Modifications of Mind (Chitta Vrittis)', 'చిత్త వృత్తులు (మనస్సు ఐదు మార్పులు)'],
  ['Abhyasa and Vairagya', 'అభ్యాసం మరియు వైరాగ్యం'],
  ['Ishvara and Pranava', 'ఈశ్వరుడు మరియు ప్రణవం'],
  ['Obstacles to Yoga (Antarayas)', 'యోగ అంతరాయాలు (అడ్డంకులు)'],
  ['Mind Distractions and Solutions (Chitta Vikshepas)', 'చిత్త విక్షేపాలు మరియు పరిష్కారాలు'],
  ['The Five Kleshas', 'పంచ క్లేశాలు'],
  ['Karma, Samskaras and Rebirth', 'కర్మ, సంస్కారాలు మరియు పునర్జన్మ'],
  ['Kriya Yoga', 'క్రియా యోగం'],
  ['Introduction to Ashtanga Yoga', 'అష్టాంగ యోగ పరిచయం'],
  ['Types of Samadhi', 'సమాధి రకాలు'],
  ['Vibhuti and Siddhis', 'విభూతి మరియు సిద్ధులు'],
  ['Kaivalya and Liberation', 'కైవల్యం మరియు మోక్షం'],
  ['Patanjali Yoga in Modern Life', 'ఆధునిక జీవితంలో పతంజలి యోగం'],
  ['Yama (Ethical Restraints)', 'యమ (నైతిక నియమాలు)'],
  ['Ahimsa (Non-Violence)', 'అహింస'],
  ['Satya (Truthfulness)', 'సత్యం'],
  ['Asteya (Non-Stealing)', 'అస్తేయం (దొంగిలించకపోవడం)'],
  ['Brahmacharya (Moderation and Wise Use of Energy)', 'బ్రహ్మచర్యం (శక్తి సంయమనం)'],
  ['Aparigraha (Non-Possessiveness)', 'అపరిగ్రహం (అనవసర సేకరణ త్యాగం)'],
  ['Niyama (Personal Observances)', 'నియమ (వ్యక్తిగత నియమాలు)'],
  ['Saucha (Purity)', 'శౌచం (శుచిత్వం)'],
  ['Santosha (Contentment)', 'సంతోషం (తృప్తి)'],
  ['Tapas (Discipline and Self-Discipline)', 'తపస్సు (క్రమశిక్షణ)'],
  ['Svadhyaya (Self-Study)', 'స్వాధ్యాయం (ఆత్మ అధ్యయనం)'],
  ['Ishvara Pranidhana (Surrender to the Divine)', 'ఈశ్వర ప్రణిధానం (దైవ శరణాగతి)'],
  ['Asana (Steady and Comfortable Posture)', 'ఆసనం (స్థిర సుఖ ఆసనం)'],
  ['Pranayama (Regulation of Breath)', 'ప్రాణాయామం (శ్వాస నియంత్రణ)'],
  ['Pratyahara (Withdrawal of the Senses)', 'ప్రత్యాహారం (ఇంద్రియ నిగ్రహం)'],
  ['Dharana (Concentration)', 'ధారణ (ఏకాగ్రత)'],
  ['Dhyana (Meditation)', 'ధ్యానం'],
  ['Samadhi (Absorption)', 'సమాధి'],
  ['Holistic Study of Ashtanga Yoga', 'అష్టాంగ యోగ సమగ్ర అధ్యయనం'],
  ['Pranava & Shanti Mantras', 'ప్రణవ & శాంతి మంత్రాలు'],
  ['Sukshma Vyayama, Sthula Vyayama & 12-Step Surya Namaskara', 'సూక్ష్మ వ్యాయామం, స్థూల వ్యాయామం & 12-దశల సూర్య నమస్కారం'],
  ['Introductory Shatkarmas & Asanas', 'ప్రాథమిక షట్కర్మలు & ఆసనాలు'],
  ['Pranayama, Tri Bandhas & 5-Stage Yoga Nidra', 'ప్రాణాయామం, త్రి బంధాలు & 5-దశల యోగ నిద్ర'],
  ['12-Step Model Lesson Plan (1:2 Breathing Ratio)', '12-దశల నమూనా పాఠ్య ప్రణాళిక (1:2 శ్వాస నిష్పత్తి)'],
  ['Samadhi, Sadhana, Vibhuti & Kaivalya Padas', 'సమాధి, సాధన, విభూతి & కైవల్య పాదాలు'],
  ['Dhauti, Shankhaprakshalana, Neti, Basti & Nauli', 'ధౌతి, శంఖప్రక్షాళన, నేతి, బస్తి & నౌలి'],
  ['Eight Classical Pranayamas & Three Energy Locks', 'అష్ట కుంభకాలు & త్రి బంధాలు'],
  ['From Adhi to Vyadhi: Panchakosha Therapy Framework', 'ఆధి నుండి వ్యాధి వరకు: పంచకోశ చికిత్సా విధానం'],
];

const PHRASE_MAP_HI: [string, string][] = [
  ['Fundamental Meaning of Yoga', 'योग का मौलिक अर्थ'],
  ['Aim and Purpose of Yoga', 'योग का लक्ष्य एवं उद्देश्य'],
  ['The Four Levels of Yoga', 'योग के चार स्तर'],
  ['Yoga and the Human Being', 'योग और मानव'],
  ['Spiritual Vision of Yoga', 'योग की आध्यात्मिक दृष्टि'],
  ['Introduction to Major Paths of Yoga', 'प्रमुख योग मार्गों का परिचय'],
  ['Common Misconceptions About Yoga', 'योग के विषय में सामान्य भ्रांतियाँ'],
  ['Foundation for Yoga Sadhana', 'योग साधना की आधारशिला'],
  ['Yoga as a Way of Life', 'जीवन शैली के रूप में योग'],
  ['Preparing for the Yoga Journey', 'योग यात्रा की तैयारी'],
  ['Holistic Overview of Yoga', 'योग का समग्र अवलोकन'],
  ['Introduction to Yoga History', 'योग इतिहास का परिचय'],
  ['Indus Valley Civilization and Yoga', 'सिंधु घाटी सभ्यता एवं योग'],
  ['Vedic Period and Yoga', 'वैदिक काल एवं योग'],
  ['Ancient Rishis and Tapasya Tradition', 'प्राचीन ऋषि एवं तपस्या परंपरा'],
  ['Upanishadic Period and Yoga', 'उपनिषद काल एवं योग'],
  ['Yoga in Bhagavad Gita', 'भगवद्गीता में योग'],
  ['Yoga in Epics and Puranic Traditions', 'महाकाव्यों एवं पुराणों में योग'],
  ['Buddhist and Jain Traditions', 'बौद्ध एवं जैन परंपराएँ'],
  ['Pre-Classical Yoga Traditions', 'पूर्व-शास्त्रीय योग परंपराएँ'],
  ['Patanjali and the Yoga Sutras', 'पतंजलि एवं योग सूत्र'],
  ['Classical Yoga Development', 'शास्त्रीय योग का विकास'],
  ['Tantric Yoga Traditions', 'तांत्रिक योग परंपराएँ'],
  ['Origin and Development of Hatha Yoga', 'हठयोग की उत्पत्ति एवं विकास'],
  ['Medieval Yoga Texts and Masters', 'मध्यकालीन योग ग्रंथ एवं आचार्य'],
  ['Birth of Modern Yoga', 'आधुनिक योग का उदय'],
  ['Modern Yoga Masters', 'आधुनिक योग गुरु'],
  ['Yoga Goes Global', 'योग का वैश्विक प्रसार'],
  ['International Yoga Day and Contemporary Yoga', 'अंतरराष्ट्रीय योग दिवस एवं समकालीन योग'],
  ['Complete Evolution of Yoga', 'योग का संपूर्ण विकास'],
  ['Introduction to Indian Philosophy', 'भारतीय दर्शन का परिचय'],
  ['Six Orthodox Schools of Indian Philosophy (Astika Darshanas)', 'षड्दर्शन (आस्तिक दर्शन)'],
  ['Six Non-Vedic Philosophical Traditions (Nastika Darshanas)', 'नास्तिक दर्शन (अवैदिक परंपराएँ)'],
  ['Sankhya Philosophy', 'सांख्य दर्शन'],
  ['Purusha and Prakriti', 'पुरुष एवं प्रकृति'],
  ['Vedanta Philosophy', 'वेदांत दर्शन'],
  ['Human Existence and Pancha Koshas', 'मानव अस्तित्व एवं पंचकोश'],
  ['Philosophy of Mind', 'मन का दर्शन'],
  ['Karma Philosophy', 'कर्म दर्शन'],
  ['Samskaras, Vasanas and Kleshas', 'संस्कार, वासनाएँ एवं क्लेश'],
  ['Knowledge and Ignorance', 'ज्ञान एवं अज्ञान'],
  ['Atman, Consciousness and Witness Awareness', 'आत्मा, चेतना एवं साक्षी भाव'],
  ['Bondage, Suffering and Liberation', 'बंधन, दुःख एवं मोक्ष'],
  ['Ethics and Values in Yoga Philosophy', 'योग दर्शन में नैतिक मूल्य'],
  ['Yoga Philosophy in Bhagavad Gita', 'भगवद्गीता में योग दर्शन'],
  ['Yoga Philosophy and Modern Science', 'योग दर्शन एवं आधुनिक विज्ञान'],
  ['Complete Understanding of Yoga Philosophy', 'योग दर्शन की समग्र समझ'],
  ['Introduction to Maharishi Patanjali', 'महर्षि पतंजलि का परिचय'],
  ['Structure of Yoga Sutras', 'योग सूत्रों की संरचना'],
  ['The True Definition of Yoga', 'योग की वास्तविक परिभाषा'],
  ['Nature of Chitta', 'चित्त का स्वरूप'],
  ['The Five Modifications of Mind (Chitta Vrittis)', 'चित्तवृत्तियाँ (मन की पाँच अवस्थाएँ)'],
  ['Abhyasa and Vairagya', 'अभ्यास एवं वैराग्य'],
  ['Ishvara and Pranava', 'ईश्वर एवं प्रणव'],
  ['Obstacles to Yoga (Antarayas)', 'योग के अंतराय (बाधाएँ)'],
  ['Mind Distractions and Solutions (Chitta Vikshepas)', 'चित्त विक्षेप एवं समाधान'],
  ['The Five Kleshas', 'पंच क्लेश'],
  ['Karma, Samskaras and Rebirth', 'कर्म, संस्कार एवं पुनर्जन्म'],
  ['Kriya Yoga', 'क्रिया योग'],
  ['Introduction to Ashtanga Yoga', 'अष्टांग योग का परिचय'],
  ['Types of Samadhi', 'समाधि के प्रकार'],
  ['Vibhuti and Siddhis', 'विभूति एवं सिद्धियाँ'],
  ['Kaivalya and Liberation', 'कैवल्य एवं मुक्ति'],
  ['Patanjali Yoga in Modern Life', 'आधुनिक जीवन में पतंजलि योग'],
  ['Yama (Ethical Restraints)', 'यम (नैतिक संयम)'],
  ['Ahimsa (Non-Violence)', 'अहिंसा'],
  ['Satya (Truthfulness)', 'सत्य'],
  ['Asteya (Non-Stealing)', 'अस्तेय (चोरी न करना)'],
  ['Brahmacharya (Moderation and Wise Use of Energy)', 'ब्रह्मचर्य (ऊर्जा का संयमित उपयोग)'],
  ['Aparigraha (Non-Possessiveness)', 'अपरिग्रह (असंग्रह)'],
  ['Niyama (Personal Observances)', 'नियम (व्यक्तिगत अनुशासन)'],
  ['Saucha (Purity)', 'शौच (पवित्रता)'],
  ['Santosha (Contentment)', 'संतोष'],
  ['Tapas (Discipline and Self-Discipline)', 'तप (अनुशासन एवं स्व-नियंत्रण)'],
  ['Svadhyaya (Self-Study)', 'स्वाध्याय (आत्म-अध्ययन)'],
  ['Ishvara Pranidhana (Surrender to the Divine)', 'ईश्वर प्रणिधान (ईश्वर समर्पण)'],
  ['Asana (Steady and Comfortable Posture)', 'आसन (स्थिर एवं सुखद मुद्रा)'],
  ['Pranayama (Regulation of Breath)', 'प्राणायाम (श्वास नियमन)'],
  ['Pratyahara (Withdrawal of the Senses)', 'प्रत्याहार (इंद्रिय निग्रह)'],
  ['Dharana (Concentration)', 'धारणा (एकाग्रता)'],
  ['Dhyana (Meditation)', 'ध्यान'],
  ['Samadhi (Absorption)', 'समाधि'],
  ['Holistic Study of Ashtanga Yoga', 'अष्टांग योग का समग्र अध्ययन'],
  ['Pranava & Shanti Mantras', 'प्रणव एवं शांति मंत्र'],
  ['Sukshma Vyayama, Sthula Vyayama & 12-Step Surya Namaskara', 'सूक्ष्म व्यायाम, स्थूल व्यायाम एवं 12-चरणीय सूर्य नमस्कार'],
  ['Introductory Shatkarmas & Asanas', 'प्रारंभिक षट्कर्म एवं आसन'],
  ['Pranayama, Tri Bandhas & 5-Stage Yoga Nidra', 'प्राणायाम, त्रिबंध एवं 5-चरणीय योग निद्रा'],
  ['12-Step Model Lesson Plan (1:2 Breathing Ratio)', '12-चरणीय आदर्श पाठ योजना (1:2 श्वास अनुपात)'],
  ['Samadhi, Sadhana, Vibhuti & Kaivalya Padas', 'समाधि, साधना, विभूति एवं कैवल्य पाद'],
  ['Dhauti, Shankhaprakshalana, Neti, Basti & Nauli', 'धौति, शंखप्रक्षालन, नेति, बस्ति एवं नौलि'],
  ['Eight Classical Pranayamas & Three Energy Locks', 'अष्ट कुंभक एवं त्रिबंध'],
  ['From Adhi to Vyadhi: Panchakosha Therapy Framework', 'आधि से व्याधि तक: पंचकोश चिकित्सा ढाँचा'],
];

const EXACT_TE = new Map<string, string>(PHRASE_MAP_TE);
const EXACT_HI = new Map<string, string>(PHRASE_MAP_HI);

// Core glossary replacements for granular Unit 1–5 topic titles
const GLOSSARY_TE: [RegExp, string][] = [
  [/\bWhat is\b/gi, 'ఏమిటి —'],
  [/\bWhat are\b/gi, 'ఏమిటి —'],
  [/\bWho is\b/gi, 'ఎవరు —'],
  [/\bWhy should one practice\b/gi, 'ఎందుకు సాధన చేయాలి —'],
  [/\bRelationship between\b/gi, 'మధ్య సంబంధం:'],
  [/\bDifference between\b/gi, 'మధ్య తేడా:'],
  [/\bIntroduction to\b/gi, 'పరిచయం:'],
  [/\bOrigin and evolution of\b/gi, 'మూలాలు & పరిణామం:'],
  [/\bPrimary objectives of\b/gi, 'ప్రధాన లక్ష్యాలు:'],
  [/\bPrimary purpose of\b/gi, 'ప్రధాన ఉద్దేశ్యం:'],
  [/\bHow to\b/gi, 'ఎలా సాధన చేయాలి:'],
  [/\bYoga\b/gi, 'యోగ'],
  [/\bSadhana\b/gi, 'సాధన'],
  [/\bAsanas?\b/gi, 'ఆసనం'],
  [/\bPranayama\b/gi, 'ప్రాణాయామం'],
  [/\bMeditation\b/gi, 'ధ్యానం'],
  [/\bPhilosophy\b/gi, 'తత్వశాస్త్రం'],
  [/\bDarshanas?\b/gi, 'దర్శనం'],
  [/\bUpanishads?\b/gi, 'ఉపనిషత్తులు'],
  [/\bVedas?\b/gi, 'వేదాలు'],
  [/\bPatanjali\b/gi, 'పతంజలి'],
  [/\bAshtanga\b/gi, 'అష్టాంగ'],
  [/\bSamadhi\b/gi, 'సమాధి'],
  [/\bLiberation\b/gi, 'మోక్షం'],
  [/\bMind\b/gi, 'మనస్సు'],
  [/\bHealth\b/gi, 'ఆరోగ్యం'],
  [/\bPeace\b/gi, 'శాంతి'],
  [/\bPhysical\b/gi, 'శారీరక'],
  [/\bMental\b/gi, 'మానసిక'],
  [/\bSpiritual\b/gi, 'ఆధ్యాత్మిక'],
  [/\band\b/gi, 'మరియు'],
];

const GLOSSARY_HI: [RegExp, string][] = [
  [/\bWhat is\b/gi, 'क्या है —'],
  [/\bWhat are\b/gi, 'क्या हैं —'],
  [/\bWho is\b/gi, 'कौन हैं —'],
  [/\bWhy should one practice\b/gi, 'क्यों अभ्यास करें —'],
  [/\bRelationship between\b/gi, 'के बीच संबंध:'],
  [/\bDifference between\b/gi, 'के बीच अंतर:'],
  [/\bIntroduction to\b/gi, 'परिचय:'],
  [/\bOrigin and evolution of\b/gi, 'उत्पत्ति एवं विकास:'],
  [/\bPrimary objectives of\b/gi, 'मुख्य उद्देश्य:'],
  [/\bPrimary purpose of\b/gi, 'प्रमुख प्रयोजन:'],
  [/\bHow to\b/gi, 'अभ्यास विधि:'],
  [/\bYoga\b/gi, 'योग'],
  [/\bSadhana\b/gi, 'साधना'],
  [/\bAsanas?\b/gi, 'आसन'],
  [/\bPranayama\b/gi, 'प्राणायाम'],
  [/\bMeditation\b/gi, 'ध्यान'],
  [/\bPhilosophy\b/gi, 'दर्शन'],
  [/\bDarshanas?\b/gi, 'दर्शन'],
  [/\bUpanishads?\b/gi, 'उपनिषद'],
  [/\bVedas?\b/gi, 'वेद'],
  [/\bPatanjali\b/gi, 'पतंजलि'],
  [/\bAshtanga\b/gi, 'अष्टांग'],
  [/\bSamadhi\b/gi, 'समाधि'],
  [/\bLiberation\b/gi, 'मोक्ष'],
  [/\bMind\b/gi, 'मन'],
  [/\bHealth\b/gi, 'स्वास्थ्य'],
  [/\bPeace\b/gi, 'शांति'],
  [/\bPhysical\b/gi, 'शारीरिक'],
  [/\bMental\b/gi, 'मानसिक'],
  [/\bSpiritual\b/gi, 'आध्यात्मिक'],
  [/\band\b/gi, 'एवं'],
];

export function localizeChapterCode(code: string, lang: LanguageCode): string {
  if (lang === 'en') return code;
  const num = code.replace(/[^0-9.]/g, '');
  if (lang === 'te') return `అధ్యాయం ${num}`;
  return `अध्याय ${num}`;
}

export function localizeChapterTitle(title: string, lang: LanguageCode): string {
  if (lang === 'en') return title;
  const exact = lang === 'te' ? EXACT_TE.get(title) : EXACT_HI.get(title);
  if (exact) return exact;
  return localizeTopicTitle(title, lang);
}

export function localizeTopicTitle(title: string, lang: LanguageCode): string {
  if (lang === 'en') return title;
  const match = title.match(/^(\d+\.\s*)(.+)$/);
  const prefix = match ? match[1] : '';
  const body = match ? match[2] : title;

  const exact = lang === 'te' ? EXACT_TE.get(body) : EXACT_HI.get(body);
  if (exact) return `${prefix}${exact}`;

  // Leave unmapped English topic titles intact so the full-sentence translation
  // engine and post-translation Yoga glossary repair pass produce natural TE/HI
  // instead of mixed-script hybrids (e.g. "What is లయ యోగ?").
  return `${prefix}${body}`;
}

export function localizePlaceholderTheory(
  topicTitle: string,
  chapterTitle: string,
  unitTitle: string,
  lang: LanguageCode
): string {
  if (lang === 'te') {
    return `"${topicTitle}" అంశం (${chapterTitle} — ${unitTitle}) యొక్క వివరమైన పాఠ్య వివరణ, శాస్త్రీయ ప్రమాణాలు మరియు అభ్యాస ప్రశ్నలు దశ 2 ప్రచురణలో జోడించబడతాయి.`;
  }
  if (lang === 'hi') {
    return `"${topicTitle}" (${chapterTitle} — ${unitTitle}) का विस्तृत पाठ, शास्त्रीय उद्धरण एवं अभ्यास प्रश्न द्वितीय चरण के प्रकाशन में जोड़े जाएँगे।`;
  }
  return `Detailed study prose, classical citations, and practical exercises for "${topicTitle}" (${chapterTitle} — ${unitTitle}) will be added in Stage 2.`;
}

export function localizeDuration(duration: string, lang: LanguageCode): string {
  if (lang === 'en') return duration;
  if (lang === 'te') {
    return duration
      .replace(/Stage 2 outline/gi, 'దశ 2 రూపరేఖ')
      .replace(/min practice/gi, 'ని. సాధన')
      .replace(/min/gi, 'నిమిషాలు')
      .replace(/Theory/gi, 'సిద్ధాంతం');
  }
  return duration
    .replace(/Stage 2 outline/gi, 'चरण 2 रूपरेखा')
    .replace(/min practice/gi, 'मिनट अभ्यास')
    .replace(/min/gi, 'मिनट')
    .replace(/Theory/gi, 'सिद्धांत');
}
