import type { SyllabusChapter } from '../syllabusData';
import { makeUnit13Topics } from './helpers';

export const UNIT_13_CHAPTER_7: SyllabusChapter = {
  id: 'u13-c7',
  slug: 'types-of-meditation',
  chapterCode: 'Chapter 7',
  title: 'Types of Meditation',
  topics: makeUnit13Topics(7, [
    {
      num: 1,
      title: 'What is Saguna Dhyana (Meditation with Form, Symbol, or Attributes)?',
      sanskritTerm: 'Saguna Dhyana',
      duration: '15 min study',
      coreMeaning:
        'Saguna Dhyana—literally "meditation with qualities or form" (sa = with, guna = form/attributes)—anchors awareness upon a vivid, uplifting, recognizable object: a sacred symbol (OM, glowing lotus), warm inner flame, beloved spiritual form, compassionate deity, or noble human virtues (peace, love, wisdom). Because human minds naturally love concrete images and warm heartfelt connection, Saguna Dhyana offers one of the friendliest, most deeply comforting entryways into sustained contemplation.',
      classicalContext:
        'Gheranda Samhita (Chapter 6) classifies Dhyana into three classic tiers—Sthula (gross/tangible form), Jyotir (luminous subtle light), and Sukshma (ultra-subtle formless awareness)—mirroring Saguna’s loving bridge from tangible form toward boundless stillness.',
      practicalGuidance: [
        'Choose ONE uplifting, serene form or symbol meaningful to your own heart (e.g., calm glowing flame, blooming white lotus, or revered spiritual archetype).',
        'Close eyes softly, invite the image gently without forcing razor-sharp perfection, and savor the calm virtuous qualities it radiates (peace, strength, mercy).',
      ],
      psychoPhysiology: [
        'Engages visual-imagery networks alongside positive affective and attachment-calming circuits, naturally reducing loneliness and anxious rumination.',
      ],
      precautions: [
        'Stay respectful across diverse secular and religious learners—Saguna imagery can easily center on universal nature symbols (sunlight, lotus, mountain, ocean) whenever preferred.',
      ],
      reference: 'Gheranda Samhita (Ch. 6); Bhagavad Gita (12.1–5 Saguna vs. Nirguna contemplation).',
    },
    {
      num: 2,
      title: 'What is Nirguna Dhyana (Formless, Attribute-Free Meditation)?',
      sanskritTerm: 'Nirguna Dhyana',
      duration: '15 min study',
      coreMeaning:
        'Nirguna Dhyana—literally "meditation beyond form and attributes" (nir = without, guna = qualities/shape)—drops all external imagery, stories, colors, and shapes, resting directly in spacious, luminous, boundless pure Awareness itself. Rather than visualizing a mountain or chanting a verse, the practitioner rests simply as open sky-like stillness holding every passing sensation, sound, and thought lightly without clinging.',
      classicalContext:
        'Celebrated in Advaita Vedanta (Mandukya Upanishad, Ashtavakra Gita), Bhagavad Gita (Chapter 12), and Zen Shikantaza, Nirguna Dhyana represents the serene contemplative summit—often easier to enter gracefully AFTER building foundational stability via breath or Saguna practice.',
      practicalGuidance: [
        'Begin with 3 minutes of calming breath observation to quiet frantic momentum.',
        'Slowly release every anchor image and rest open, awake, silent, and spacious—like pure transparent sky noticing passing clouds without trying to grab or paint them.',
      ],
      psychoPhysiology: [
        'Cultivates open-monitoring awareness with notably broad gamma/alpha coherence and low ego-defensive self-referencing in experienced meditators.',
      ],
      precautions: [
        'Bhagavad Gita (12.5) kindly cautions that abstract formless focus feels slippery for busy beginners; pairing gentle breath/form grounding first prevents drifting endlessly into vague daydreaming.',
      ],
      reference: 'Bhagavad Gita (12.3–5); Mandukya Upanishad; Ashtavakra Gita.',
    },
    {
      num: 3,
      title: 'Mantra Meditation (Sacred Sound Absorption)',
      sanskritTerm: 'Mantra Dhyana',
      duration: '15 min study',
      coreMeaning:
        'Mantra Meditation steadies and uplifts consciousness through calm rhythmic repetition (Japa) of a resonant sacred syllable, name, or brief verse—either aloud, whispered, or silently inside the mind. Blending auditory rhythm, steady breath pacing, and reverent meaning, Mantra Meditation uniquely soothes verbal overthinking by replacing chaotic worry loops with harmonious, reassuring resonance.',
      classicalContext:
        'Honored across Vedic, Upanishadic, Bhakti, Tantric, Yogic (YS 1.27–28), and Sufi/monastic traditions globally, sacred sound repetition stands among humanity’s oldest, most universally loved meditative disciplines.',
      practicalGuidance: [
        'Sit stably, choose one concise resonant mantra (e.g., OM, So-Ham, or personal lineage mantra), synchronize softly with relaxed natural breathing, and return lightly to the sound whenever distracted (full method in Chapter 8).',
      ],
      psychoPhysiology: [
        'Audible chanting naturally paces exhalations around ~5–6 breaths/min promoting strong HRV vagal resonance; silent Japa engages the verbal loop constructively to reduce anxious rumination.',
      ],
      precautions: [
        'Repeat softly with quiet love rather than harsh rapid mechanical hammering.',
      ],
      reference: 'Patanjali Yoga Sutras (1.27–28); Bernardi et al. (BMJ, 2001 — mantra chanting & HRV); Cross-reference Chapter 8.',
    },
    {
      num: 4,
      title: 'Breath Meditation (Natural Respiration Awareness)',
      sanskritTerm: 'Shvasa / Anapana Dhyana',
      duration: '15 min study',
      coreMeaning:
        'Breath Meditation anchors clear, non-interfering awareness directly upon the living rhythm of natural breathing—at the nostril rim, gentle abdominal movement, or quiet counting—offering the world’s most portable, universal, non-sectarian path to steady presence and nervous calm.',
      classicalContext:
        'Breath awareness is woven seamlessly through Patanjali’s Yoga Sutras (1.34, highlighting exhalation and gentle pause for mental steadiness), the Buddhist Anapanasati Sutta (sixteen progressive stages from body calm to insight), and classical Hatha/Ajapa Japa lineages treating natural So-Ham respiration as continuous inward meditation.',
      practicalGuidance: [
        'Settle posture -> release steering -> ride smoothly along natural inhale and exhale for 5 to 20 minutes, returning kindly every time attention wanders (detailed guide in Chapter 5).',
      ],
      psychoPhysiology: [
        'Direct somatic focus calms amygdala stress arousal, sharpens insular interoception, and strengthens sustained prefrontal attention.',
      ],
      precautions: [
        'Use alternative touch/sound anchors freely if direct breath awareness occasionally triggers panic tightness.',
      ],
      reference: 'Anapanasati Sutta; Patanjali Yoga Sutras (1.34); Cross-reference Unit 13 Chapter 5.',
    },
    {
      num: 5,
      title: 'Rupa Dhyana (Visual / Form-Based Meditation)',
      sanskritTerm: 'Rupa / Sthula Dhyana',
      duration: '15 min study',
      coreMeaning:
        'Rupa Dhyana (literally "meditation on visible form," closely mirroring Gheranda Samhita’s Sthula Dhyana) trains steady inner or outer visualization on a serene, symmetrical, auspicious form—such as a calm lotus flower, rising dawn sun, sacred Yantra mandala, mountain silhouette, or beloved devotional icon. Holding a single clear calm image engages creative visualization playfully while quieting chaotic verbal chatter.',
      classicalContext:
        'Gheranda Samhita (6.2–8) describes Sthula Dhyana warmly as beholding a serene luminous form clearly inside the heart space or lotus center until mind rests harmoniously absorbed.',
      practicalGuidance: [
        'Observe a calm real image softly for 20 seconds -> close eyes gently -> recall its serene shape calmly inside the heart or brow space without straining -> if parts fade, stay relaxed and notice the calm mood it evokes.',
      ],
      psychoPhysiology: [
        'Activates visual-spatial association networks gently while suppressing repetitive anxious verbal self-talk.',
      ],
      precautions: [
        'Some individuals naturally have low mental imagery (aphantasia)—they can effortlessly swap visual detail for feeling calm warmth or steady sound with zero disadvantage!',
      ],
      reference: 'Gheranda Samhita (6.2–8); Modern cognitive imagery research.',
    },
    {
      num: 6,
      title: 'Jyoti Dhyana (Inner Light / Flame Meditation)',
      sanskritTerm: 'Jyoti / Tejo Dhyana',
      duration: '15 min study',
      coreMeaning:
        'Jyoti Dhyana—meditation on serene inner light—invites the practitioner to contemplate a calm, steady, unwavering golden flame (traditionally placed gently at the heart center Anahata or midpoint between the eyebrows Ajna) radiating warmth, clarity, purity, and peace throughout the entire body. Bridging tangible visual form into subtle radiant warmth, it naturally lifts heavy gloom and brightens alert inner poise.',
      classicalContext:
        'Gheranda Samhita (6.9–14) praises Jyotir Dhyana explicitly as far subtler than gross form—describing contemplating a serene steady flame inside the heart or brow radiating calm brilliance. Bhagavad Gita (6.19) echoes the identical lamp-in-a-windless-place metaphor.',
      practicalGuidance: [
        'Close eyes softly -> visualize a single tiny steady golden oil-lamp flame glowing gently at the center of the chest (heart space) -> sense its warm gentle light expanding calmly across torso, shoulders, face, and out into the whole room for 5 to 10 minutes.',
      ],
      psychoPhysiology: [
        'Warm uplifting imagery evokes calm positive affect, counteracting low-energy gloom and encouraging steady soothing breathing.',
      ],
      precautions: [
        'Keep inner light soft, cool-golden, and tranquil—if bright forehead visualization triggers migraine or eye tension, rest the warm flame softly downward at the heart or belly instead.',
      ],
      reference: 'Gheranda Samhita (6.9–14); Bhagavad Gita (6.19); Traditional Indian Light meditation.',
    },
    {
      num: 7,
      title: 'Nada Dhyana (Subtle Inner Sound Meditation)',
      sanskritTerm: 'Nada Anusandhana / Dhyana',
      duration: '15 min study',
      coreMeaning:
        'Nada Dhyana—meditation on sound and subtle inner vibration—trains the mind to listen deeply and effortlessly: first gently absorbing quiet external sounds (distant breeze, steady singing bowl, soft tanpura drone, gentle Bhramari humming), then resting inside subtle internal hush (Anahata Nada, "unstruck inner sound"—quiet ringing, ocean stillness, or serene vibration behind deep silence). Sound captures wandering attention swiftly because hearing never fully shuts off even behind closed eyes.',
      classicalContext:
        'Hatha Yoga Pradipika (4.65–102) elevates Nada Anusandhana as Yogi Swatmarama’s supreme, swiftest, most blissful highway straight into Laya (dissolution of restless mind) and Samadhi.',
      practicalGuidance: [
        'Close eyes comfortably -> listen softly with relaxed ears like an attentive deer in a quiet forest -> take 5 soft humming Bhramari exhalations -> sit silently absorbing the peaceful lingering hush for 5 to 10 minutes.',
      ],
      psychoPhysiology: [
        'Auditory absorption engages temporal-limbic stillness while gentle low-frequency humming resonance strongly stimulates vagal soothing.',
      ],
      precautions: [
        'Individuals experiencing distressing ringing tinnitus should avoid strained closed-ear inner hunting; gentle soothing open-air nature sounds or soft music drones work much more comfortably.',
      ],
      reference: 'Hatha Yoga Pradipika (4.65–102); Nada Yoga & modern acoustic-relaxation studies.',
    },
    {
      num: 8,
      title: 'Sakshi Bhava Meditation (Witness Consciousness Practice)',
      sanskritTerm: 'Sakshi Bhava Dhyana',
      duration: '15 min study',
      coreMeaning:
        'Sakshi literally means "eyewitness" or "impartial observer." In Sakshi Bhava Meditation, you stop trying to control, fix, improve, or suppress anything happening inside—simply stepping back serenely into the seat of the quiet, transparent witness watching body sensations, ambient sounds, shifting moods, and passing thoughts float freely by without judgment, preference, or clinging. Discovering that calm watcher instantly shrinks panic and deepens unshakable equanimity.',
      classicalContext:
        'Deeply rooted in Sankhya (Purusha witnessing Prakriti), Advaita Vedanta (Drig-Drishya Viveka — distinguishing the Seer from the seen), and Bihar School’s Antar Mauna, Sakshi Bhava represents Yoga’s purest psychological gift.',
      practicalGuidance: [
        'Sit stably, close eyes softly, and silently adopt the curious stance: "What is happening right now? Let it be seen freely."',
        'Watch sounds, aches, breaths, memories, and moods pass like movie scenes across a clean unharmed cinema screen—never arguing with the screen content!',
      ],
      psychoPhysiology: [
        'Builds robust metacognitive decentering—weakening reactive loops between stressful thought content and bodily adrenaline.',
      ],
      precautions: [
        'Keep Sakshi warm and gently embodied (feel your seat and breath!) so calm witnessing never slips into cold detached dissociation.',
      ],
      reference: 'Drig-Drishya Viveka; Swami Satyananda Saraswati, Antar Mauna; Modern decentering psychology.',
    },
    {
      num: 9,
      title: 'Atma Vichara Meditation (Systematic Self-Inquiry)',
      sanskritTerm: 'Atma Vichara',
      duration: '15 min study',
      coreMeaning:
        'Atma Vichara—literally "inquiry into the true Self"—is the incisive contemplative path of Advaita Vedanta, famously illuminated globally by sage Sri Ramana Maharshi. Instead of wrestling endless passing worries one by one, the seeker traces every thought straight back to its own silent source by asking gently and patiently: "To whom does this thought arise?" ("To me.") -> "Who am I?" Not answering with an intellectual label ("I am a teacher," "I am anxious"), but letting the question quietly turn awareness straight back onto the silent, luminous presence saying "I."',
      classicalContext:
        'Flowing straight from the Upanishadic quest ("Know Thyself") and Adi Shankaracharya’s Vivekachudamani, Atma Vichara trims the very root of restless ego-identification rather than merely pruning single branches.',
      practicalGuidance: [
        'Settle calmly with natural breathing -> whenever a strong thought or emotion appears, ask gently: "Who notices this?" -> pause silently inside the quiet alert space right before the next word forms.',
        'Treat the question like a serene lantern illuminating stillness, NOT an exhausting philosophy exam.',
      ],
      psychoPhysiology: [
        'Softens rigid narrative self-referencing inside the default mode network, nurturing open curiosity and reduced ego-defensiveness.',
      ],
      precautions: [
        'Ground yourself gently with breath and body contact if deep philosophical inquiry ever feels uncomfortably abstract or disorienting.',
      ],
      reference: 'Sri Ramana Maharshi, Who Am I? (Nan Yar?); Vivekachudamani; Upanishads.',
    },
    {
      num: 10,
      title: 'Silent Meditation (Mauna / Nishabda Dhyana)',
      sanskritTerm: 'Mauna / Nishabda Dhyana',
      duration: '15 min study',
      coreMeaning:
        'Silent Meditation (Mauna / Nishabda Dhyana) strips away recorded voices, soft flutes, chimes, beads, and guided scripts—resting directly inside simple unadorned quietness. Without an external narrator filling every pause, the practitioner builds independent inner steadiness, learns genuine comfort in solitude, and discovers the deep, reassuring richness hidden inside ordinary silence.',
      classicalContext:
        'Revered across Bhagavad Gita (17.16), monastic silent retreats, Quaker silence, and Zen halls alike, unadorned silence remains the enduring test and jewel of contemplative maturity.',
      practicalGuidance: [
        'Use a gentle soft chime timer so you never peek at the clock.',
        'Transition smoothly from guided audio dependency into silence gradually (e.g., 5 min guided intro -> 5 min unguided silence -> 1 min quiet return).',
      ],
      psychoPhysiology: [
        'Fosters autonomous self-regulation and restorative freedom from constant audio/media stimulation.',
      ],
      precautions: [
        'Beginners feeling anxious in stark total silence can start comfortably with brief 3-to-5-minute blocks or gentle ambient breathing awareness.',
      ],
      reference: 'Bhagavad Gita (17.16); Classical silent retreat traditions.',
    },
    {
      num: 11,
      title: 'Chakra Meditation (Subtle Energy Center Contemplation)',
      sanskritTerm: 'Chakra Dhyana',
      duration: '15 min study',
      coreMeaning:
        'Chakra Meditation guides gentle, sequential inner awareness vertically up the central spinal axis through the seven classical subtle centers—from Muladhara grounding at the pelvic base, Swadhisthana fluidity, Manipura vitality, Anahata compassion, Vishuddha truthful voice, and Ajna clear discernment up to Sahasrara quiet unity. Each center acts as a serene somatic-symbolic anchor integrating bodily posture, breathing warmth, emotional balance, and subtle stillness.',
      classicalContext:
        'Rooted in Sat-Chakra-Nirupana, Shiva Samhita (Ch. 5), and Tantric Nyasa contemplative systems (cross-reference Unit 12 Chapter 27 for Mudra pairings).',
      practicalGuidance: [
        'Spend 1 calm minute softly at each center ascending base to crown, breathing gently and observing associated qualities (stability, flow, warmth, kindness, clarity, stillness)—always ending with 1 grounded minute feeling the solid seat beneath you.',
      ],
      psychoPhysiology: [
        'Acts as a structured whole-spine interoceptive body scan organizing somatic, emotional, and cognitive attention cleanly.',
      ],
      precautions: [
        'Present Chakras transparently as subtle contemplative maps; if upper-head focus ever feels dizzy or intense, settle smoothly down to belly breathing and feet.',
      ],
      reference: 'Sat-Chakra-Nirupana; Shiva Samhita (Ch. 5); Swami Satyananda Saraswati, Kundalini Tantra.',
    },
    {
      num: 12,
      title: 'Loving-Kindness and Compassion Meditation (Maitri & Karuna Bhavana)',
      sanskritTerm: 'Maitri & Karuna Bhavana',
      duration: '15 min study',
      coreMeaning:
        'Maitri (loving-kindness/friendliness) and Karuna (active empathy for suffering) cultivate the tender, courageous heart wing of meditation! Without warmth of heart, bare technical concentration can turn dry or self-absorbed. By silently offering heartfelt wishes of safety, peace, health, and ease—first to oneself, then to loved ones, neutral acquaintances, challenging people, and finally all living beings—meditation heals bitterness, softens harsh self-judgment, and radiates tangible social goodwill.',
      classicalContext:
        'Enshrined right inside Patanjali Yoga Sutras (1.33 — Maitri, Karuna, Mudita, Upeksha) AND Buddhist Metta/Karuna Bhavana, proving heart-opening practices lie at the absolute core of ancient Indian psychology.',
      practicalGuidance: [
        'Sit tall with soft hands over the heart or lap -> breathe gently -> silently offer four simple phrases: "May I be safe. May I be peaceful. May I be healthy. May I live with ease." -> widen the exact same warm circle smoothly outward to a loved one, a neutral stranger, someone difficult (only softly at your own pace!), and all beings.',
      ],
      psychoPhysiology: [
        'Robust randomized studies show loving-kindness practice strengthens positive affect, vagal tone, social connectedness, and empathy networks while reducing implicit hostility and self-criticism.',
      ],
      precautions: [
        'Never force premature forgiveness for severe unhealed abuse—it is completely wise and kind to start extending goodwill strictly to yourself and safe loved ones first.',
      ],
      reference: 'Patanjali Yoga Sutras (1.33); Metta Sutta (Pali Canon); Fredrickson et al. loving-kindness clinical research.',
    },
    {
      num: 13,
      title: 'Guided Meditation (Voice-Led Relaxation and Visualization)',
      sanskritTerm: 'Margadarshita Dhyana',
      duration: '15 min study',
      coreMeaning:
        'Guided Meditation uses the warm, calm, steady voice of a live teacher or soothing audio recording to shepherd attention smoothly step by step through progressive body relaxation (like Yoga Nidra), calming breath pacing, scenic imagery, gratitude, or gentle reflection. For tired minds, stressed beginners, hospital patients, and children, guided practice acts like safe training wheels—carrying focus comfortably without demanding heavy self-navigation.',
      classicalContext:
        'Echoing ancient oral instruction where a Guru guided disciples directly through progressive body rotation (Nyasa) and quiet contemplation, modern Yoga Nidra (systematized by Swami Satyananda Saraswati) stands among the world’s most effective guided deep-rest protocols.',
      practicalGuidance: [
        'Choose calm, unhurried, non-manipulative recordings with generous pauses of silence; lie warmly supported in Shavasana or sit upright comfortably without falling asleep awkwardly over screens.',
        'Over months, alternate guided sessions warmly with brief unguided silent sits to cultivate inner independence.',
      ],
      psychoPhysiology: [
        'Voice-led relaxation strongly lowers resting cortisol, blood pressure, and sleep-onset latency while reducing cognitive decision fatigue for exhausted beginners.',
      ],
      precautions: [
        'Never listen to guided deep-relaxation audios while driving or operating machinery!',
      ],
      reference: 'Swami Satyananda Saraswati, Yoga Nidra; Clinical guided-imagery & MBSR audio studies.',
    },
    {
      num: 14,
      title: 'Mindfulness Meditation (Present-Moment Non-Judgmental Awareness)',
      sanskritTerm: 'Samyak Smriti / Sati',
      duration: '15 min study',
      coreMeaning:
        'Mindfulness Meditation—rooted in Indian Pali Sati / Sanskrit Smriti ("lucid, caring remembering of the present moment") and adapted clinically worldwide through Mindfulness-Based Stress Reduction (MBSR)—trains intentional, open, non-judgmental awareness of whatever unfolds moment by moment: physical sensations, breath, sounds, emotions, and thoughts. Rather than escaping stress into fantasy, mindfulness meets ordinary experience squarely with steadiness, curiosity, and kindness.',
      classicalContext:
        'Deeply anchored in the Satipatthana Sutta’s four foundations (body, feeling tone, mind states, and mental patterns), mindfulness enjoys the largest contemporary biomedical evidence base of any meditation family.',
      practicalGuidance: [
        'Try the classic 3-minute Mindfulness Pause anytime: (1) Acknowledge honestly what is present (thoughts, tightness, mood); (2) Gather gently onto physical breath sensation; (3) Widen softly back into full body posture and kind next action.',
      ],
      psychoPhysiology: [
        'Extensive clinical trials validate mindfulness programs for reducing chronic stress, preventing recurrent depression relapse (MBCT), easing chronic-pain distress, and improving attentional flexibility.',
      ],
      precautions: [
        'Mindfulness means non-judgmental awareness—NOT passive tolerance of genuine injustice, abuse, or medical danger that calls for clear protective action.',
      ],
      reference: 'Satipatthana Sutta; Jon Kabat-Zinn, Full Catastrophe Living; Clinical MBSR/MBCT meta-analyses.',
    },
    {
      num: 15,
      title: 'Open Awareness Meditation (Choiceless, Expansive Presence)',
      sanskritTerm: 'Mukta / Nirvishaya Dhyana',
      duration: '15 min study',
      coreMeaning:
        'Whereas focused-attention meditation narrows awareness like a bright spotlight onto ONE object (breath, mantra, or dot), Open Awareness Meditation widens perception effortlessly like a tranquil panoramic floodlight—remaining serenely awake to EVERYTHING arising and passing inside the vast field of awareness (sounds, warmth, breath, emotions, silence, passing ideas) without favoring, rejecting, or choosing any single object ("choiceless awareness").',
      classicalContext:
        'Resonating harmoniously with Kashmir Shaivism’s Vijnana Bhairava Tantra, Zen Shikantaza ("just sitting"), Dzogchen Rigpa, and J. Krishnamurti’s choiceless awareness teachings, Open Awareness often blooms naturally right after focused concentration softens.',
      practicalGuidance: [
        'Begin with 3 minutes of gentle breath focus so mind stability is steady -> then silently drop the narrow spotlight -> rest open, soft, and spacious, welcoming sound, breath, sensation, and silence equally inside one calm vast room of awareness.',
      ],
      psychoPhysiology: [
        'Neuroscience contrasts Focused Attention (FA) and Open Monitoring (OM) cleanly: OM broadens attentional bandwidth, lowers rigid attachment/blink capture, and enhances creative divergent insight.',
      ],
      precautions: [
        'When tired or severely anxious, raw Open Awareness can drift into hazy daydreaming; drop back comfortably into crisp breath anchoring anytime grounding is needed.',
      ],
      reference: 'Lutz et al. (Trends in Cognitive Sciences, 2008 — FA vs. OM framework); Vijnana Bhairava Tantra.',
    },
  ]),
};
