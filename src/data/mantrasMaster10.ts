export interface MantraMasterCard {
  index: number;
  id: string;
  title: string;
  sanskritText: string;
  transliteration: string;
  purpose: string;
  howToChant: string;
  recommendedCountDuration: string;
  bestTime: string;
  practiceTips: string;
  /** Future audio embed slots (leave empty until verified links are added) */
  audioSlots: {
    youtubeUrl?: string;
    sunoUrl?: string;
    veenaUrl?: string;
  };
}

export const MANTRAS_MASTER_10: MantraMasterCard[] = [
  {
    index: 1,
    id: 'gayatri',
    title: 'Gayatri Mantra',
    sanskritText:
      'ॐ भूर्भुवः स्वः। तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि। धियो यो नः प्रचोदयात्॥',
    transliteration:
      'Om Bhur Bhuvah Svah | Tat Savitur Varenyam | Bhargo Devasya Dhimahi | Dhiyo Yo Nah Prachodayat ||',
    purpose: 'Mental clarity, wisdom, spiritual awakening & energy purification.',
    howToChant:
      'Sit comfortably with an erect spine facing East. Take 3 calm breaths and recite each line clearly at a slow, unhurried pace while focusing awareness on sound and gentle inner light.',
    recommendedCountDuration: '108× daily at sunrise facing East with mala (approx. 15–20 min).',
    bestTime: 'Sunrise (Brahma Muhurta) & Dusk (Sandhya)',
    practiceTips:
      'Use a Rudraksha or Tulsi mala, pause softly after each round, and keep shoulders and jaw relaxed so pronunciation remains crisp.',
    audioSlots: {},
  },
  {
    index: 2,
    id: 'maha-mrityunjaya',
    title: 'Maha Mrityunjaya Mantra',
    sanskritText:
      'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्। उर्वारुकमिव बन्धनान् मृत्योर्मुक्षीय मामृतात्॥',
    transliteration:
      'Om Tryambakam Yajamahe Sugandhim Pushtivardhanam | Urvarukamiva Bandhanan Mrityor Mukshiya Maamritat ||',
    purpose: 'Physical & mental healing, longevity, fearlessness & protection.',
    howToChant:
      'Chant calmly in a warm, steady voice with controlled diaphragmatic breathing, letting the resonance settle across the chest and crown.',
    recommendedCountDuration:
      '108× daily for 21–40 days at sunrise/sunset with Rudraksha mala.',
    bestTime: 'Sunrise, Sunset, or quiet recovery rest',
    practiceTips:
      'Keep a consistent daily rhythm without rushing the syllables; even 11 slow rounds with sincere intention brings calm focus.',
    audioSlots: {},
  },
  {
    index: 3,
    id: 'om-namah-shivaya',
    title: 'Om Namah Shivaya',
    sanskritText: 'ॐ नमः शिवाय',
    transliteration: 'Om Namah Shivaya',
    purpose: 'Inner peace, mindfulness, emotional balance & self-realization.',
    howToChant:
      'Inhale gently through the nose and exhale chanting smoothly on one unbroken breath per repetition, feeling the five syllables harmonize body and mind.',
    recommendedCountDuration: '108× daily; ideal before meditation.',
    bestTime: 'Dawn, dusk, or prior to silent Dhyana',
    practiceTips:
      'Shift gradually from aloud chanting to soft whisper and finally silent mental japa to transition effortlessly into meditation.',
    audioSlots: {},
  },
  {
    index: 4,
    id: 'om-mani-padme-hum',
    title: 'Om Mani Padme Hum',
    sanskritText: 'ॐ मणि पद्मे हूँ',
    transliteration: 'Om Mani Padme Hum',
    purpose: 'Compassion, universal love, emotional healing & calm.',
    howToChant:
      'Rest hands in Anjali or Dhyana Mudra and recite melodiously with calm, even breath while radiating warmth and goodwill outward from the heart center.',
    recommendedCountDuration: '108× per session with calm breath.',
    bestTime: 'Morning, evening, or whenever emotional steadiness is needed',
    practiceTips:
      'Let each exhalation soften tightness in the chest and face; pair with loving-kindness awareness for deeper emotional ease.',
    audioSlots: {},
  },
  {
    index: 5,
    id: 'saraswati',
    title: 'Saraswati Mantra',
    sanskritText: 'ॐ ऐं सरस्वत्यै नमः',
    transliteration: 'Om Aim Saraswatyai Namah',
    purpose: 'Wisdom, knowledge, memory, focus & speech clarity.',
    howToChant:
      'Sit upright with Gyan or Hakini Mudra before study or teaching. Pronounce the seed syllable "Aim" clearly with calm nasal resonance.',
    recommendedCountDuration: '21–108× daily before study.',
    bestTime: 'Early morning prior to reading, writing, or exams',
    practiceTips:
      'Maintain crisp articulation and follow chanting with 2 minutes of silent breath observation to anchor concentration.',
    audioSlots: {},
  },
  {
    index: 6,
    id: 'lakshmi',
    title: 'Lakshmi Mantra',
    sanskritText: 'ॐ श्रीं महालक्ष्म्यै नमः',
    transliteration: 'Om Shrim Mahalakshmyai Namah',
    purpose: 'Prosperity, abundance, gratitude & positive mindset.',
    howToChant:
      'Recite softly in a clean, serene posture with a gentle smile, focusing on gratitude, ethical effort, and balanced contentment.',
    recommendedCountDuration: '108× daily in morning or Friday.',
    bestTime: 'Morning prayers or Friday twilight lamp-lighting',
    practiceTips:
      'Keep your practice space tidy and quiet; reflect briefly on three things you are grateful for before beginning the mala.',
    audioSlots: {},
  },
  {
    index: 7,
    id: 'shanti-mantra',
    title: 'Shanti Mantra (Om Saha Navavatu / Asato Ma)',
    sanskritText:
      'ॐ सह नाववतु। सह नौ भुनक्तु। सह वीर्यं करवावहै। तेजस्वि नावधीतमस्तु मा विद्विषावहै॥ ॐ शान्तिः शान्तिः शान्तिः॥',
    transliteration:
      'Om Saha Navavatu | Saha Nau Bhunaktu | Saha Viryam Karavavahai | Tejasvi Navadhitam Astu Ma Vidvishavahai || Om Shantih Shantih Shantih ||',
    purpose: 'Universal peace, stress relief & harmony.',
    howToChant:
      'Recite aloud in steady unison or silently while reflecting on harmony in body, mind, and environment. Conclude with three elongated repetitions of "Shantih".',
    recommendedCountDuration: '3–7× at start and end of yoga/meditation.',
    bestTime: 'Opening and closing every yoga or meditation session',
    practiceTips:
      'Pause silently after the final "Shantih" to sense stillness across the room before opening your eyes or resuming activity.',
    audioSlots: {},
  },
  {
    index: 8,
    id: 'hanuman-chalisa',
    title: 'Hanuman Chalisa',
    sanskritText:
      'बुद्धिहीन तनु जानिके, सुमिरौं पवन-कुमार। बल बुधि बिद्या देहु मोहिं, हरहु कलेस बिकार॥',
    transliteration:
      'Buddhihina Tanu Janike, Sumirau Pavana-Kumara | Bala Budhi Bidya Dehu Mohi, Harahu Kalesa Bikara ||',
    purpose: 'Courage, mental strength, fearlessness & protection.',
    howToChant:
      'Sit steadily with open chest and recite the 40 devotional verses (or the opening Doha) rhythmically with unwavering breath and heartfelt devotion.',
    recommendedCountDuration: '1–2× daily in morning.',
    bestTime: 'Morning, or Tuesday / Saturday evenings',
    practiceTips:
      'Do not hurry through verses; matching pace to comfortable breathing builds endurance, voice steadiness, and grounded confidence.',
    audioSlots: {},
  },
  {
    index: 9,
    id: 'om-chanting',
    title: 'Om Chanting (A-U-M)',
    sanskritText: 'ॐ (अ - उ - म्)',
    transliteration: 'Aaa — Uuu — Mmm (followed by quiet silence)',
    purpose: 'Energy balance, vibration awareness & nervous system calm.',
    howToChant:
      'Inhale deeply expanding the abdomen. Elongate A (resonating at the navel), U (rising through the chest), and M (soft humming in the head), then rest in brief silence.',
    recommendedCountDuration: '10–21× elongating sound in navel, chest, head.',
    bestTime: 'Before pranayama, meditation, or midday reset',
    practiceTips:
      'Let the "M" hum softly longer than "A" and "U" to stimulate vagal calm; avoid forcing volume or straining the throat.',
    audioSlots: {},
  },
  {
    index: 10,
    id: 'vishnu-mantra',
    title: 'Vishnu Mantra (Om Namo Bhagavate Vasudevaya)',
    sanskritText: 'ॐ नमो भगवते वासुदेवाय',
    transliteration: 'Om Namo Bhagavate Vasudevaya',
    purpose: 'Devotion, mental purity, emotional stability & spiritual growth.',
    howToChant:
      'Chant rhythmically in a serene, unhurried cadence along a 108-bead mala, letting each phrase deepen humility, patience, and steady trust.',
    recommendedCountDuration: '108× daily in morning prayers.',
    bestTime: 'Early morning prayers or peaceful twilight',
    practiceTips:
      'Keep your eyes softly closed or focused on a steady flame; allow each bead to gently anchor wandering thoughts back to the sound.',
    audioSlots: {},
  },
];
