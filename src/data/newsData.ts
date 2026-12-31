import { LocalizedText } from './lifeStageData';

export type NewsCategory = 'announcement' | 'curriculum' | 'media' | 'wellness';

export interface NewsArticle {
  id: string;
  date: string;
  category: NewsCategory;
  featured?: boolean;
  title: LocalizedText;
  summary: LocalizedText;
  body: {
    en: string[];
    te: string[];
    hi: string[];
  };
}

export const NEWS_CATEGORY_LABELS: Record<'all' | NewsCategory, LocalizedText> = {
  all: { en: 'All Updates', te: 'అన్ని అప్‌డేట్లు', hi: 'सभी समाचार' },
  announcement: { en: 'Announcements', te: 'ప్రకటనలు', hi: 'घोषणाएँ' },
  curriculum: { en: 'Syllabus Updates', te: 'సిలబస్ అప్‌డేట్లు', hi: 'पाठ्यक्रम अपडेट' },
  media: { en: 'Audio & Video', te: 'ఆడియో & వీడియో', hi: 'ऑडियो और वीडियो' },
  wellness: { en: 'Wellness Notes', te: 'ఆరోగ్య సూచనలు', hi: 'स्वास्थ्य संदेश' },
};

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'yoga-for-developing-physical-strength',
    date: '2026-12-30',
    category: 'wellness',
    featured: true,
    title: {
      en: 'Yoga for Developing Physical Strength: A Complete Science & Tradition Guide',
      te: 'శారీరక బలాన్ని పెంపొందించే యోగ: విజ్ఞాన శాస్త్రం & సంప్రదాయ సమగ్ర మార్గదర్శిని',
      hi: 'शारीरिक शक्ति विकसित करने के लिए योग: विज्ञान एवं परंपरा की संपूर्ण मार्गदर्शिका',
    },
    summary: {
      en: 'Explore how yoga unites modern exercise science (isometric holds, neuromuscular adaptation, progressive overload, WHO guidelines) with classical principles like Sthira Sukham Asanam and five essential strength postures.',
      te: 'స్థిర సుఖం ఆసనం వంటి శాస్త్రీయ సూత్రాలను ఆధునిక వ్యాయామ విజ్ఞానంతో కలిపి ఐదు ముఖ్యమైన బల ఆసనాల ద్వారా శారీరక దృఢత్వాన్ని ఎలా పెంచుకోవాలో తెలుసుకోండి.',
      hi: 'जानें कि योग किस प्रकार आधुनिक व्यायाम विज्ञान और स्थिर सुखम आसनम जैसे शास्त्रीय सिद्धांतों को पाँच प्रमुख शक्ति आसनों के साथ जोड़ता है।',
    },
    body: {
      en: [
        'Strength is one of the most essential qualities in human life. From getting out of bed in the morning to walking, climbing stairs, lifting objects, and working efficiently throughout the day, every physical activity requires bodily strength.',
        'Yoga builds muscular endurance, isometric stability, joint resilience, and functional strength through steady bodyweight postures including Phalakasana, Virabhadrasana II, Utkatasana, Adho Mukha Svanasana, and Setu Bandhasana.',
        'Paired with progressive overload, consistency, recovery, nutritious whole food, restorative sleep, and aerobic movement aligned with WHO recommendations, yoga supports lifelong physical capability.',
      ],
      te: [
        'మానవ జీవితంలో శారీరక బలం అత్యంత ముఖ్యమైన గుణం. ఉదయం నిద్రలేచినప్పటి నుండి నడవడం, మెట్లు ఎక్కడం, పనులు చేయడం వరకు ప్రతి శారీరక కార్యకలాపానికి బలం అవసరం.',
        'ఫలకాసనం, వీరభద్రాసనం II, ఉత్కటాసనం, అధో ముఖ శ్వానాసనం మరియు సేతు బంధాసనం వంటి ఆసనాలు కండరాల దృఢత్వాన్ని మరియు సమతుల్యతను పెంచుతాయి.',
        'నిరంతర సాధన, సరైన విశ్రాంతి, పౌష్టిక ఆహారం మరియు WHO సూచించిన ఏరోబిక్ వ్యాయామంతో కలిపి యోగ జీవితకాల ఆరోగ్యానికి తోడ్పడుతుంది.',
      ],
      hi: [
        'शारीरिक शक्ति मानव जीवन के सबसे आवश्यक गुणों में से एक है। सुबह उठने से लेकर चलने, सीढ़ियाँ चढ़ने और दैनिक कार्य करने तक हर गतिविधि के लिए शरीर की शक्ति आवश्यक है।',
        'फलकासन, वीरभद्रासन II, उत्कटासन, अधो मुख श्वानासन और सेतु बंधासन जैसे आसन संतुलन, स्थिरता और कार्यात्मक शक्ति विकसित करते हैं।',
        'नियमित अभ्यास, क्रमिक प्रगति, विश्राम, संतुलित आहार और WHO के अनुसार साप्ताहिक एरोबिक गतिविधि के साथ योग दीर्घकालिक शारीरिक क्षमता बनाता है।',
      ],
    },
  },
  {
    id: 'trilingual-portal-launch',
    date: '2026-12-26',
    category: 'announcement',
    featured: true,
    title: {
      en: 'YOGA SAMHITHA Now Available in English, Telugu & Hindi',
      te: 'యోగ సంహిత ఇప్పుడు ఇంగ్లీష్, తెలుగు & హిందీ భాషలలో అందుబాటులో ఉంది',
      hi: 'योग संहिता अब अंग्रेज़ी, तेलुगु और हिंदी तीनों भाषाओं में उपलब्ध',
    },
    summary: {
      en: 'Switch seamlessly between English, Telugu, and Hindi using the compact header language menu to read core guides, navigation, syllabus outlines, life-stage categories, and news.',
      te: 'హెడర్‌లోని కాంపాక్ట్ భాషా మెను ద్వారా ఇంగ్లీష్, తెలుగు మరియు హిందీ మధ్య సులభంగా మారి మార్గదర్శకాలు, సిలబస్, జీవన దశల విభాగాలు మరియు వార్తలను చదవండి.',
      hi: 'हेडर में दिए गए संक्षिप्त भाषा मेनू से अंग्रेज़ी, तेलुगु और हिंदी के बीच सहजता से बदलकर मार्गदर्शिकाएँ, पाठ्यक्रम, जीवन चरण और समाचार पढ़ें।',
    },
    body: {
      en: [
        'We are pleased to launch complete three-language support across YOGA SAMHITHA in English, Telugu (తెలుగు), and Hindi (हिंदी).',
        'Our single-button header selector keeps the navigation bar clean while switching titles, hero banners, buttons, curriculum indexes, practice references, life-stage frameworks, and footer notices simultaneously.',
        'More in-depth chapter essays, Telugu/Hindi commentary, and printable practice charts will be published gradually over time.',
      ],
      te: [
        'యోగ సంహిత పోర్టల్‌లో ఇంగ్లీష్, తెలుగు మరియు హిందీ అనే మూడు భాషల పూర్తి మద్దతును ప్రారంభించినందుకు సంతోషిస్తున్నాము.',
        'హెడర్‌లోని చిన్న భాషా బటన్‌తో శీర్షికలు, హీరో బ్యానర్లు, బటన్లు, సిలబస్ సూచికలు, సాధన వివరాలు, జీవన దశల విభాగాలు మరియు ఫుటర్ సమాచారం అన్నీ వెంటనే మారుతాయి.',
        'రాబోయే కాలంలో మరిన్ని లోతైన అధ్యాయ వ్యాసాలు, వివరణలు మరియు ముద్రించుకునే సాధన పట్టికలు క్రమంగా ప్రచురించబడతాయి.',
      ],
      hi: [
        'हमें यह साझा करते हुए प्रसन्नता है कि योग संहिता अब अंग्रेज़ी, तेलुगु (తెలుగు) और हिंदी (हिंदी) तीनों भाषाओं में पूर्ण समर्थन के साथ उपलब्ध है।',
        'हेडर के संक्षिप्त भाषा बटन द्वारा शीर्षक, बैनर, बटन, पाठ्यक्रम सूचियाँ, अभ्यास संदर्भ, जीवन चरण और फ़ुटर की सभी सामग्री एक साथ बदल जाती है।',
        'आगामी समय में और भी विस्तृत अध्याय लेख, शास्त्रीय व्याख्याएँ और अभ्यास चार्ट क्रमिक रूप से प्रकाशित किए जाएँगे।',
      ],
    },
  },
  {
    id: 'yoga-by-life-stage-structure',
    date: '2026-12-26',
    category: 'wellness',
    title: {
      en: 'New Section: Yoga by Life Stage for Male & Female Wellness',
      te: 'కొత్త విభాగం: పురుషులు & మహిళల కోసం వయస్సు ఆధారిత యోగ',
      hi: 'नया अनुभाग: पुरुषों एवं महिलाओं के लिए जीवन-चरण आधारित योग',
    },
    summary: {
      en: 'Organized guides for Kids, Youth, Adults, Pregnancy & Postnatal care, Middle Age & Menopause, and Seniors are now live and ready for upcoming daily routines.',
      te: 'పిల్లలు, యువత, పెద్దలు, గర్భిణీ & ప్రసవానంతర సంరక్షణ, మధ్య వయస్సు & మెనోపాజ్ మరియు సీనియర్స్ కోసం ప్రత్యేక విభాగాలు ప్రారంభమయ్యాయి.',
      hi: 'बच्चे, युवा, वयस्क, गर्भावस्था एवं प्रसवोत्तर देखभाल, मध्यम आयु व रजोनिवृत्ति और वरिष्ठ नागरिकों हेतु नए अनुभाग प्रारंभ हो चुके हैं।',
    },
    body: {
      en: [
        'Every stage of human life carries distinct physical, hormonal, and emotional needs. Our new "Yoga by Life Stage" menu organizes guidance clearly into Male (5 stages) and Female (6 stages, including Pregnancy & Postnatal Yoga and Menopause).',
        'Each life-stage page outlines focus areas, upcoming sequence modules, and vital safety reminders so learners know what to prioritize and avoid.',
        'Detailed day-by-day sequences and illustrated routines will be added progressively in future editorial updates.',
      ],
      te: [
        'మానవ జీవితంలోని ప్రతి దశకు ప్రత్యేక శారీరక, హార్మోన్ మరియు మానసిక అవసరాలు ఉంటాయి. కొత్త "వయస్సు ఆధారిత యోగ" విభాగంలో పురుషులు (5 దశలు) మరియు మహిళలు (గర్భిణీ & ప్రసవానంతర యోగ, మెనోపాజ్‌తో కలిపి 6 దశలు) స్పష్టంగా విభజించబడ్డాయి.',
        'ప్రతి పేజీలో ప్రధాన దృష్టి అంశాలు, రాబోయే సాధన క్రమాలు మరియు ముఖ్యమైన భద్రతా సూచనలు అందుబాటులో ఉన్నాయి.',
        'రోజువారీ సవివర క్రమాలు మరియు చిత్రాలతో కూడిన అభ్యాసాలు తదుపరి అప్‌డేట్లలో జోడించబడతాయి.',
      ],
      hi: [
        'मानव जीवन के प्रत्येक चरण की अपनी विशिष्ट शारीरिक, हार्मोनल और भावनात्मक आवश्यकताएँ होती हैं। हमारा नया "जीवन-चरण योग" मेनू पुरुष (5 चरण) और महिला (गर्भावस्था व प्रसवोत्तर तथा रजोनिवृत्ति सहित 6 चरण) श्रेणियों में व्यवस्थित है।',
        'प्रत्येक पृष्ठ पर मुख्य ध्यान क्षेत्र, आगामी अभ्यास मॉड्यूल और आवश्यक सुरक्षा सावधानियाँ स्पष्ट रूप से दी गई हैं।',
        'आने वाले संपादकीय अपडेट में विस्तृत दैनिक क्रम और सचित्र अभ्यास नियमित रूप से जोड़े जाएँगे।',
      ],
    },
  },
  {
    id: 'level-1-units-1-to-5-published',
    date: '2026-12-26',
    category: 'curriculum',
    title: {
      en: 'Level 1 Syllabus Units 1–5 Complete Topic Architecture Published',
      te: 'లెవెల్ 1 సిలబస్ యూనిట్లు 1–5 పూర్తి విషయ నిర్మాణం ప్రచురితం',
      hi: 'स्तर 1 पाठ्यक्रम इकाई 1–5 की संपूर्ण विषय संरचना प्रकाशित',
    },
    summary: {
      en: 'All 5 foundational units spanning Yoga Foundation, Origin & History, Philosophy, Patanjali Yoga Sutras, and Ashtanga Yoga (84 chapters, 967 topics) are now browsable.',
      te: 'యోగ పునాది, మూలాలు & చరిత్ర, యోగ తత్వశాస్త్రం, పతంజలి యోగ సూత్రాలు మరియు అష్టాంగ యోగ (84 అధ్యాయాలు, 967 అంశాలు) ఇప్పుడు అందుబాటులో ఉన్నాయి.',
      hi: 'योग आधार, उत्पत्ति व इतिहास, योग दर्शन, पतंजलि योग सूत्र और अष्टांग योग (84 अध्याय, 967 विषय) की पूरी रूपरेखा अब पढ़ने योग्य है।',
    },
    body: {
      en: [
        'The complete syllabus outline for Level 1 (Yoga Protocol Instructor) Units 1 through 5 has been organized into a clean Unit → Chapter → Topic hierarchy.',
        'Search engines automatically index each unit and chapter via our dynamic sitemap on yoga.wantiva.in as new lesson prose is populated in Stage 2.',
      ],
      te: [
        'లెవెల్ 1 (యోగ ప్రోటోకాల్ ఇన్‌స్ట్రక్టర్) యూనిట్లు 1 నుండి 5 వరకు పూర్తి సిలబస్ నిర్మాణం యూనిట్ → అధ్యాయం → అంశం క్రమంలో అమర్చబడింది.',
        'రెండవ దశలో పూర్తి పాఠాలు చేర్చినకొద్దీ yoga.wantiva.in సైట్‌మ్యాప్ స్వయంచాలకంగా అప్‌డేట్ అవుతుంది.',
      ],
      hi: [
        'स्तर 1 (योग प्रोटोकॉल प्रशिक्षक) की इकाई 1 से 5 तक की संपूर्ण रूपरेखा इकाई → अध्याय → विषय क्रम में व्यवस्थित कर दी गई है।',
        'द्वितीय चरण में विस्तृत पाठ जोड़े जाने पर yoga.wantiva.in का साइटमैप स्वतः अपडेट होता रहेगा।',
      ],
    },
  },
  {
    id: 'official-youtube-soundscapes-live',
    date: '2026-12-26',
    category: 'media',
    title: {
      en: 'Official YouTube Healing Soundscapes & Guided Lessons Linked',
      te: 'అధికారిక యూట్యూబ్ హీలింగ్ సౌండ్‌స్కేప్స్ & పాఠాలు అనుసంధానం',
      hi: 'आधिकारिक यूट्यूब हीलिंग साउंडस्केप्स एवं मार्गदर्शित पाठ जुड़े',
    },
    summary: {
      en: 'Listen to relaxing nature mantras and guided lessons directly on YOGA SAMHITHA from the official @YogaSamhithaAIStudio YouTube channel.',
      te: 'అధికారిక @yogasamhita యూట్యూబ్ ఛానల్ నుండి ప్రశాంత ప్రకృతి మంత్రాలు మరియు మార్గదర్శక పాఠాలను నేరుగా యోగ సంహితలో చూడండి మరియు వినండి.',
      hi: 'आधिकारिक @YogaSamhithaAIStudio यूट्यूब चैनल से शांत प्रकृति मंत्र एवं मार्गदर्शित पाठ सीधे योग संहिता पर सुनें और देखें।',
    },
    body: {
      en: [
        'Our Audio & Video and Mantras & Soundscapes sections stream curated tracks and guided lessons straight from the official @YogaSamhithaAIStudio YouTube channel.',
        'New uploads synced from the feed appear automatically here so learners can watch the latest sessions directly on YouTube.',
      ],
      te: [
        'ఆడియో & వీడియో మరియు మంత్రాలు & నాద తరంగాలు విభాగాలు అధికారిక @yogasamhita యూట్యూబ్ ఛానల్ నుండి నేరుగా ట్రాక్‌లు మరియు పాఠాలను ప్రసారం చేస్తాయి.',
        'ఫీడ్ నుండి సమకాలీకరించబడిన కొత్త అప్‌లోడ్‌లు ఇక్కడ స్వయంచాలకంగా కనిపిస్తాయి, తద్వారా మీరు తాజా సెషన్‌లను నేరుగా యూట్యూబ్‌లో చూడవచ్చు.',
      ],
      hi: [
        'हमारे ऑडियो और वीडियो तथा मंत्र एवं साउंडस्केप्स अनुभाग आधिकारिक @YogaSamhithaAIStudio यूट्यूब चैनल से चुनिंदा ट्रैक और मार्गदर्शित पाठ प्रस्तुत करते हैं।',
        'फ़ीड से सिंक हुए नए वीडियो यहाँ स्वतः दिखाई देते हैं ताकि आप नवीनतम सत्र सीधे यूट्यूब पर देख सकें।',
      ],
    },
  },
  {
    id: 'seasonal-yoga-tips-winter-spring',
    date: '2026-12-28',
    category: 'wellness',
    featured: true,
    title: {
      en: 'Seasonal Yoga Tips: Warming Flows & Joint Care for Cooler Mornings',
      te: 'కాలానుగుణ యోగ సూచనలు: చల్లని ఉదయాలకు కీళ్ల సంరక్షణ & వెచ్చని అభ్యాసాలు',
      hi: 'मौसमी योग सुझाव: ठंडी सुबह हेतु जोड़ों की देखभाल एवं ऊष्म अभ्यास',
    },
    summary: {
      en: 'Adjust your daily routine to cooler mornings with longer Sukshma Vyayama warm-ups, steady Surya Namaskar rounds, warm Satvic soups, and gentle nostril care.',
      te: 'చల్లని ఉదయాలలో దీర్ఘ సూక్ష్మ వ్యాయామం, నిదానమైన సూర్య నమస్కారాలు, వెచ్చని సాత్విక ఆహారం మరియు జాగ్రత్తతో కూడిన శ్వాస సాధన చేయండి.',
      hi: 'ठंडी सुबह में लंबे सूक्ष्म व्यायाम, संतुलित सूर्य नमस्कार, गर्म सात्विक आहार और नासिका देखभाल से अपनी दिनचर्या अनुकूलित करें।',
    },
    body: {
      en: [
        'Colder weather naturally stiffens muscles and slows circulation. Begin practice with 8–10 minutes of Sukshma Vyayama (neck, shoulder, wrist, hip, and ankle rotations) before deeper postures.',
        'Practice 3–6 steady rounds of Surya Namaskar to awaken warmth evenly without straining cold hamstrings or lumbar joints. Pair morning sessions with warm Nadi Shodhana or gentle Ujjayi breathing.',
        'Favor freshly cooked warm Satvic meals—khichdi, moong dal soups, ginger-tulsi herbal tea, and mild seasonal vegetables—while reducing iced drinks and late-night heavy dinners.',
      ],
      te: [
        'చల్లని వాతావరణం కండరాలను బిగుతుగా చేసి రక్త ప్రసరణను నెమ్మదిస్తుంది. లోతైన ఆసనాలకు ముందు 8–10 నిమిషాల సూక్ష్మ వ్యాయామం చేయండి.',
        'వెన్నెముక మరియు కీళ్లకు ఒత్తిడి లేకుండా 3–6 నిదానమైన సూర్య నమస్కార రౌండ్లు చేసి, నాడి శోధన లేదా సున్నిత ఉజ్జాయి ప్రాణాయామం జోడించండి.',
        'ఐస్ పానీయాలను తగ్గించి, కిచిడీ, పెసరపప్పు సూప్, అల్లం-తులసి టీ మరియు తాజా వేడి సాత్విక ఆహారాన్ని ఎంచుకోండి.',
      ],
      hi: [
        'ठंडे मौसम में मांसपेशियाँ जकड़ने लगती हैं। गहरे आसनों से पहले 8–10 मिनट तक सूक्ष्म व्यायाम (गर्दन, कंधे, कमर और टखनों का घुमाव) अवश्य करें।',
        'शरीर में समान ऊष्मा जगाने के लिए 3–6 सहज सूर्य नमस्कार करें और सुबह के अभ्यास में नाड़ी शोधन अथवा कोमल उज्जायी प्राणायाम शामिल करें।',
        'ठंडे पेय पदार्थ कम करके ताज़ी पकी खिचड़ी, मूंग दाल सूप, अदरक-तुलसी हर्बल चाय और हल्के मौसमी सात्विक भोजन को प्राथमिकता दें।',
      ],
    },
  },
  {
    id: 'pranayama-research-vagal-tone',
    date: '2026-12-29',
    category: 'wellness',
    featured: true,
    title: {
      en: 'Pranayama Research Highlights: Slow Exhalations & Humming Breath for Heart-Rate Balance',
      te: 'ప్రాణాయామ పరిశోధనా ముఖ్యాంశాలు: నెమ్మదైన ఉచ్ఛ్వాస-నిశ్వాసాలు & భ్రామరీ నాదం',
      hi: 'प्राणायाम शोध सारांश: धीमा रेचक एवं भ्रामरी श्वास से हृदय गति संतुलन',
    },
    summary: {
      en: 'Modern clinical observations increasingly confirm that slow 1:2 breathing ratios and gentle Bhramari humming calm stress hormones and support parasympathetic recovery.',
      te: 'నెమ్మదైన 1:2 శ్వాస నిష్పత్తి మరియు మృదువైన భ్రామరీ నాదం ఒత్తిడి హార్మోన్లను తగ్గించి నాడీ వ్యవస్థ విశ్రాంతిని పెంచుతాయని ఆధునిక అధ్యయనాలు సూచిస్తున్నాయి.',
      hi: 'आधुनिक नैदानिक अध्ययन बताते हैं कि धीमा 1:2 श्वास अनुपात और कोमल भ्रामरी गुंजन तनाव हार्मोन कम कर पैरासिम्पेथेटिक संतुलन बढ़ाते हैं।',
    },
    body: {
      en: [
        'Extending the exhalation slightly longer than inhalation (such as inhaling softly for 4 counts and exhaling for 6–8 counts) stimulates the vagus nerve, gently slowing pulse rate and easing nervous tension.',
        'Studies on humming bee breath (Bhramari) note meaningful increases in nasal nitric oxide production alongside calmer autonomic markers and improved subjective sleep quality.',
        'For safe daily learning, avoid forceful breath holding (Kumbhaka) if managing high blood pressure, cardiac conditions, or pregnancy, and always consult a qualified physician for medical care.',
      ],
      te: [
        'ఉచ్ఛ్వాసం కంటే నిశ్వాసాన్ని కొద్దిగా పొడిగించడం (ఉదాహరణకు 4 కౌంట్లు పీల్చి, 6–8 కౌంట్లు వదలడం) వేగస్ నాడిని శాంతింపజేసి హృదయ స్పందనను స్థిరపరుస్తుంది.',
        'భ్రామరీ ప్రాణాయామం వల్ల నాసికా నైట్రిక్ ఆక్సైడ్ ఉత్పత్తి పెరిగి, మానసిక ప్రశాంతత మరియు మెరుగైన నిద్ర నాణ్యత కలుగుతాయని పరిశోధనలు తెలుపుతున్నాయి.',
        'అధిక రక్తపోటు, గుండె సమస్యలు లేదా గర్భధారణ ఉన్నవారు బలవంతపు కుంభకాన్ని నివారించి, వైద్యుల సలహాతో సున్నిత శ్వాస సాధన చేయాలి.',
      ],
      hi: [
        'अंतःश्वास से थोड़ा लंबा रेचक (जैसे 4 गिनती में श्वास लेना और 6–8 में छोड़ना) वेगस तंत्रिका को सक्रिय कर हृदय गति और तनाव को सहज रूप से शांत करता है।',
        'भ्रामरी प्राणायाम पर हुए शोध नासिका में नाइट्रिक ऑक्साइड के बढ़ने, बेहतर नींद की गुणवत्ता और शांत तंत्रिका प्रतिक्रिया की पुष्टि करते हैं।',
        'उच्च रक्तचाप, हृदय रोग या गर्भावस्था में कुंभक (श्वास रोकने) से बचें और चिकित्सकीय स्थिति हेतु सदैव योग्य चिकित्सक से परामर्श लें।',
      ],
    },
  },
  {
    id: 'yoga-samhitha-platform-expansion-dec-2026',
    date: '2026-12-30',
    category: 'announcement',
    featured: true,
    title: {
      en: 'Yoga Samhitha Update: Surya Namaskar, Shatkarmas, Yogic Diet & 2-Column Mantras Directory',
      te: 'యోగ సంహిత అప్‌డేట్: సూర్య నమస్కారం, షట్కర్మలు, యోగిక్ ఆహారం & మంత్రాల డైరెక్టరీ',
      hi: 'योग संहिता अपडेट: सूर्य नमस्कार, षट्कर्म, योगिक आहार एवं मंत्र निर्देशिका',
    },
    summary: {
      en: 'Explore three new Pose & Practice Guide tabs (12-Step Surya Namaskar, 6 Shatkarmas, Satvic Diet & Dinacharya) alongside the upgraded Mantras & Soundscapes Master Directory.',
      te: 'పోజ్ & ప్రాక్టీస్ గైడ్‌లో కొత్తగా 12-దశల సూర్య నమస్కారం, 6 షట్కర్మలు, సాత్విక ఆహారం & దినచర్య ట్యాబ్‌లు మరియు అప్‌గ్రేడ్ చేసిన మంత్రాల డైరెక్టరీ ఇప్పుడు అందుబాటులో ఉన్నాయి.',
      hi: 'पोज़ एंड प्रैक्टिस गाइड में 12-चरणीय सूर्य नमस्कार, 6 षट्कर्म और सात्विक आहार-दिनचर्या के नए टैब तथा उन्नत मंत्र एवं साउंडस्केप्स निर्देशिका अब लाइव हैं।',
    },
    body: {
      en: [
        'Pose & Practice Guide now brings together seven comprehensive tabs: Asanas (24), Pranayama (16), Mudras (21), Meditation & Relaxation, Surya Namaskar (12 steps), Shatkarmas (6 cleansing kriyas), and Yogic Diet & Dinacharya.',
        'Mantras & Soundscapes has been redesigned into a clean Master Directory + Single Detail View with category filtering, step-by-step chanting guidance, an interactive 108 Japa counter, and future audio embed slots.',
        'All guides remain open for free personal reading and learning on yoga.wantiva.in with global multi-language translation and instant search across every topic.',
      ],
      te: [
        'పోజ్ & ప్రాక్టీస్ గైడ్‌లో ఇప్పుడు 7 సమగ్ర ట్యాబ్‌లు ఉన్నాయి: ఆసనాలు (24), ప్రాణాయామం (16), ముద్రలు (21), ధ్యానం & విశ్రాంతి, సూర్య నమస్కారం (12 దశలు), షట్కర్మలు (6 క్రియలు), మరియు యోగిక్ ఆహారం & దినచర్య.',
        'మంత్రాలు & సౌండ్‌స్కేప్స్ విభాగం మాస్టర్ డైరెక్టరీ + డీటెయిల్ వ్యూ, 108 జప కౌంటర్ మరియు భవిష్యత్ ఆడియో ప్లేయర్ స్లాట్‌లతో సులభతరంగా మార్చబడింది.',
        'yoga.wantiva.in పై అన్ని మార్గదర్శకాలు ఉచిత వ్యక్తిగత అధ్యయనానికి బహుభాషా అనువాదం మరియు తక్షణ శోధనతో అందుబాటులో ఉన్నాయి.',
      ],
      hi: [
        'पोज़ एंड प्रैक्टिस गाइड में अब 7 विस्तृत टैब हैं: आसन (24), प्राणायाम (16), मुद्राएँ (21), ध्यान व विश्राम, सूर्य नमस्कार (12 चरण), षट्कर्म (6 शुद्धि क्रियाएँ), तथा योगिक आहार एवं दिनचर्या।',
        'मंत्र एवं साउंडस्केप्स अनुभाग को मास्टर डायरेक्टरी + एकल विवरण दृश्य, 108 जप काउंटर और भावी ऑडियो स्लॉट के साथ व्यवस्थित किया गया है।',
        'yoga.wantiva.in पर समस्त ज्ञान सामग्री निःशुल्क व्यक्तिगत अध्ययन, बहुभाषी अनुवाद और त्वरित खोज सुविधा के साथ उपलब्ध है।',
      ],
    },
  },
];
