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
      en: 'Listen to relaxing nature mantras and guided lessons directly on YOGA SAMHITHA from @YogaSamhithaAIStudio (English/Hindi) and @yogasamhita (Telugu).',
      te: '@yogasamhita (తెలుగు) మరియు @YogaSamhithaAIStudio (ఇంగ్లీష్/హిందీ) అధికారిక ఛానళ్ల వీడియోలను ఇప్పుడు నేరుగా యోగ సంహితలో చూడండి మరియు వినండి.',
      hi: '@YogaSamhithaAIStudio (अंग्रेज़ी/हिंदी) और @yogasamhita (तेलुगु) के आधिकारिक वीडियो और साउंडस्केप्स सीधे योग संहिता पर सुनें और देखें।',
    },
    body: {
      en: [
        'Our Mantras & Soundscapes page now streams real curated tracks and guided lessons straight from the official YOGA SAMHITHA YouTube channels.',
        'When your selected site language is English or Hindi, playlists load from @YogaSamhithaAIStudio. Switching to Telugu immediately switches both players to @yogasamhita.',
      ],
      te: [
        'మంత్రాలు & నాద తరంగాలు పేజీ ఇప్పుడు అధికారిక యోగ సంహిత యూట్యూబ్ ఛానళ్ల నుండి నేరుగా నిజమైన ట్రాక్‌లు మరియు పాఠాలను ప్రసారం చేస్తుంది.',
        'ఇంగ్లీష్ లేదా హిందీ ఎంచుకున్నప్పుడు @YogaSamhithaAIStudio, తెలుగు ఎంచుకున్నప్పుడు @yogasamhita ప్లేలిస్ట్‌లు వెంటనే లోడ్ అవుతాయి.',
      ],
      hi: [
        'मंत्र और साउंडस्केप्स पृष्ठ अब आधिकारिक योग संहिता यूट्यूब चैनलों से सीधे वास्तविक साउंडस्केप्स और मार्गदर्शित पाठ चलाता है।',
        'अंग्रेज़ी या हिंदी चुनने पर @YogaSamhithaAIStudio और तेलुगु चुनने पर @yogasamhita के प्लेलिस्ट तुरंत खुल जाते हैं।',
      ],
    },
  },
];
