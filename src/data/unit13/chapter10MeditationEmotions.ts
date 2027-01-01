import type { SyllabusChapter } from '../syllabusData';
import { makeUnit13Topics } from './helpers';

export const UNIT_13_CHAPTER_10: SyllabusChapter = {
  id: 'u13-c10',
  slug: 'meditation-and-emotions',
  chapterCode: 'Chapter 10',
  title: 'Meditation and Emotions',
  topics: makeUnit13Topics(10, [
    {
      num: 1,
      title: 'Anger (Krodha) and Meditation (Pausing Reactivity and Cooling Mental Heat)',
      sanskritTerm: 'Krodha & Kshama',
      duration: '15 min study',
      coreMeaning:
        'Anger (Krodha) surges like sudden boiling fire across the chest, jaw, shoulders, and vocal cords—narrowing judgment and pushing hasty words we often regret deeply afterward. Meditation does NOT tell you to swallow justified anger painfully or pretend unfairness feels fine; instead, it inserts a cooling golden pause right inside the heat, allowing intense physiological surge to crest and settle so clear wisdom (Buddhi) can choose calm, firm, dignified boundaries instead of explosive damage.',
      classicalContext:
        'Bhagavad Gita (2.62–63) maps the exact chain reaction starting from craving/obstruction -> anger (Krodha) -> clouded judgment (Sammoha) -> lost clarity -> destructive choice. Classical Yoga counters heat with cooling exhalations, Ahimsa, and Maitri/Upeksha.',
      practicalGuidance: [
        'When anger flares: step back briefly -> feel both feet solidly grounded -> take 5 slow cooling exhales (try longer 4-in / 6-out nasal breathing, or gentle soft Shitali cooling breath) -> silently locate WHERE heat sits physically (jaw? fists? chest?) without acting for 90 seconds -> ONLY THEN speak calmly and firmly.',
      ],
      psychoPhysiology: [
        'Sympathetic adrenaline surges peak and metabolize significantly within roughly 90 seconds unless continuously re-fueled by angry story-rehearsal; calm slow exhalation activates vagal braking swiftly.',
      ],
      precautions: [
        'If living inside chronic explosive rage harming loved ones or self, seek qualified anger-management psychotherapy alongside daily meditation.',
      ],
      reference: 'Bhagavad Gita (2.62–63); Patanjali Yoga Sutras (1.33, 2.33 Pratipaksha Bhavana); Modern affective neuroscience.',
    },
    {
      num: 2,
      title: 'Fear (Bhaya) and Meditation (Grounding the Nervous System and Cultivating Fearlessness)',
      sanskritTerm: 'Bhaya & Abhaya',
      duration: '15 min study',
      coreMeaning:
        'Fear (Bhaya) serves evolutionarily as a loyal protective alarm alerting us to real danger—yet modern stress often jams that alarm ON continuously even inside safe living rooms, producing chronic tight vigilance and avoidance. Meditation cultivates Abhaya (grounded fearlessness—not reckless bravado, but calm inner steadiness inside uncertainty) by reassuring the primitive nervous system directly through grounded bodily weight, slow exhalation, open present awareness, and honest distinction between real immediate threat versus imagined future doom.',
      classicalContext:
        'Upanishads and Bhagavad Gita (16.1) crown Abhayam (fearlessness) as the very first noble virtue of awakened living—arising naturally whenever we anchor inside steady unshakeable clarity.',
      practicalGuidance: [
        'Practice "5-4-3-2-1 Grounding" paired with breath during acute fear spikes: feel seat/feet pressing solidly down -> softly name 5 real visible things around you -> relax shoulders -> take 5 smooth slow nasal exhales reminding yourself "Right now in this moment, I am breathing steadily."',
      ],
      psychoPhysiology: [
        'Present-moment somatic grounding recruits prefrontal regulation over hyperactive amygdala threat signaling, helping distinguish real safety from false alarms.',
      ],
      precautions: [
        'Never ignore genuine physical danger! If facing abuse, medical emergencies, or severe phobia/panic disorder, prioritize immediate safety and professional clinical care alongside grounding tools.',
      ],
      reference: 'Bhagavad Gita (16.1); Patanjali Yoga Sutras (2.9 Abhinivesha); Trauma-informed grounding science.',
    },
    {
      num: 3,
      title: 'Anxiety and Meditation (Breaking Rumination Cycles Through Present Awareness)',
      sanskritTerm: 'Chinta & Anudhyana',
      duration: '15 min study',
      coreMeaning:
        'Whereas fear responds to immediate present danger, Anxiety (Chinta) feeds overwhelmingly on looping future "what-if" movies running endlessly inside imagination (Patanjali’s Vikalpa). Meditation disarms anxiety cleanly at its fuel line: returning awareness repeatedly out of hypothetical tomorrow right back into direct concrete sensation RIGHT NOW—warm palms, solid chair, soft rhythmic belly breathing—breaking the exhausting feedback loop between catastrophic thoughts and pounding bodily stress.',
      classicalContext:
        'Patanjali Yoga Sutras (1.31) already links mental distraction explicitly with emotional distress and irregular hurried breathing—mirroring modern clinical anxiety physiology almost word for word.',
      practicalGuidance: [
        'Use short tactile anchors whenever anxiety spins fast: eyes softly open (safer than closed when racing!) -> press palms flat lightly on thighs -> trace gentle 4-count inhale / 6-count exhale for 3 minutes -> gently redirect every "what-if" back to concrete sensation.',
      ],
      psychoPhysiology: [
        'Clinical meta-analyses demonstrate moderate, consistent anxiety reduction from structured mindfulness and slow-breathing protocols via lower cortisol reactivity and reduced DMN rumination.',
      ],
      precautions: [
        'Severe generalized anxiety disorder, obsessive-compulsive loops, or frequent panic attacks deserve evidence-based medical and CBT/ACT therapy; use gentle meditation warmly as a companion, never a solo replacement.',
      ],
      reference: 'Patanjali Yoga Sutras (1.30–31); Goyal et al. (JAMA Internal Medicine, 2014 — meditation meta-analysis).',
    },
    {
      num: 4,
      title: 'Sadness / Grief (Shoka) and Meditation (Compassionate Acceptance and Healing)',
      sanskritTerm: 'Shoka & Karuna',
      duration: '15 min study',
      coreMeaning:
        'Sadness and grief (Shoka) reflect our deepest capacity to love and care—hurting profoundly whenever loss, separation, or disappointment breaks open our world. Meditation never demands pasting fake toxic cheerfulness onto heartbreak; instead, it creates a quiet, safe, tender shelter around grief where tears can flow without shame, chest heaviness can be breathed around softly, and compassionate self-kindness (Karuna) slowly restores resilience over natural time.',
      classicalContext:
        'Bhagavad Gita opens famously with Arjuna collapsing overwhelmed inside acute grief (Vishada, Chapter 1)—and rather than shaming his tears, Sri Krishna listens calmly and walks him patiently toward deep clarity and steadiness.',
      practicalGuidance: [
        'Rest one warm palm softly over the center of the chest (heart space) and one gently over the belly -> breathe softly with zero pressure to fix or rush sadness -> silently offer gentle words: "This hurts deeply right now. May I meet this pain with tender patience."',
      ],
      psychoPhysiology: [
        'Self-compassionate soothing touch and gentle breathing activate mammalian caregiving circuits (oxytocin/vagal calming), softening isolating shame and physiological stress load during bereavement.',
      ],
      precautions: [
        'Prolonged severe clinical depression, hopelessness, inability to care for daily basics, or any thoughts of self-harm require IMMEDIATE compassionate care from licensed clinicians, trusted loved ones, or crisis support lines!',
      ],
      reference: 'Bhagavad Gita (Ch. 1–2); Kristin Neff & Christopher Germer (Mindful Self-Compassion research).',
    },
    {
      num: 5,
      title: 'Jealousy (Irshya) and Meditation (Cultivating Mudita / Sympathetic Joy and Contentment)',
      sanskritTerm: 'Irshya vs. Mudita & Santosha',
      duration: '15 min study',
      coreMeaning:
        'Jealousy and envy (Irshya) poison inner peace subtly—comparing our raw behind-the-scenes struggles against someone else’s shining highlight reel until their success feels like our shortage. Classical Yoga heals envy cleanly using Patanjali’s exact antidote (Pratipaksha Bhavana, Yoga Sutras 2.33): consciously cultivating Mudita (warm gladness celebrating another’s good fortune, YS 1.33) and Santosha (quiet gratitude for what is already whole and sufficient in our own life, YS 2.42).',
      classicalContext:
        'Yoga Sutras (1.33) pairs Mudita directly with Maitri, Karuna, and Upeksha as the four serene keys sweeping bitterness cleanly out of the human heart—turning comparison back into generous joy.',
      practicalGuidance: [
        'When envy stings silently: notice the tight contraction honestly without shame -> breathe softly once -> silently offer one genuine small wish: "May their good work bless them and others. May I walk my own honest path peacefully." -> name 3 concrete blessings alive in your own life right now.',
      ],
      psychoPhysiology: [
        'Gratitude and Mudita reflections reliably shift focus from social-threat scarcity circuits toward positive affective satisfaction and prosocial warmth.',
      ],
      precautions: [
        'Do not force fake enthusiasm overnight—even softening bitter envy into calm neutrality ("good for them") marks genuine healthy progress!',
      ],
      reference: 'Patanjali Yoga Sutras (1.33, 2.33, 2.42); Emmons & McCullough gratitude research.',
    },
    {
      num: 6,
      title: 'Desires (Kama / Craving) and Meditation (Observing Impulses Without Compulsion)',
      sanskritTerm: 'Kama / Raga & Vairagya',
      duration: '15 min study',
      coreMeaning:
        'Healthy aspiration—wanting to learn, love, nourish family, and serve—fuels joyful living. Compulsive craving (Raga / Kama), however, grips the mind like an unquenchable itch: demanding constant snacks, scrolling, validation, or spending right NOW to escape brief inner unease. Meditation introduces the famed clinical skill of "urge surfing": observing a sudden craving rise physically like an ocean wave, peak briefly, and roll harmlessly away without obeying it blindly every single time.',
      classicalContext:
        'Bhagavad Gita (2.70) paints the immortal portrait of deep peace: just as countless rivers pour into the vast ocean without making it overflow frantically, desires may pass through a steady mind without disturbing its unshakable equilibrium.',
      practicalGuidance: [
        'Next time an impulsive craving pulls (say late-night scrolling or stress snacking): pause comfortably for 2 full minutes -> close eyes lightly -> locate where craving tugs (restless hands? throat? belly?) -> ride the physical sensation softly across 10 calm breaths watching it crest and weaken naturally.',
      ],
      psychoPhysiology: [
        'Dopaminergic craving peaks rapidly yet subsides measurably within minutes when not reinforced—mindful urge-surfing weakens compulsive cue-reactivity loops powerfully.',
      ],
      precautions: [
        'Severe substance addiction or compulsive behaviors deserve structured clinical recovery support alongside gentle mindfulness training.',
      ],
      reference: 'Bhagavad Gita (2.70); Alan Marlatt (Mindfulness-Based Relapse Prevention — urge surfing).',
    },
    {
      num: 7,
      title: 'Observing Emotions Without Suppression or Impulsive Reaction',
      sanskritTerm: 'Madhyama Marga (Bhava Nirikshana)',
      duration: '15 min study',
      coreMeaning:
        'Most people swing blindly between two unhealthy extremes when strong emotion hits: Suppression ("lock it away tightly, never feel it!")—which leaks sideways later as tension, headaches, or sudden explosions—or Impulsive Acting Out ("explode immediately because I feel it!"). Meditation reveals the liberating radiant middle path: feeling the emotion honestly, kindly, and fully INSIDE the quiet body right now without either stuffing it underground OR letting it grab the steering wheel.',
      classicalContext:
        'Both Patanjali’s calm awareness and classical emotional intelligence teach that feelings are vital signals carrying wisdom about values, boundaries, and needs—meant to be read clearly, not obeyed blindly or buried alive.',
      practicalGuidance: [
        'Practice the timeless 4-letter mindfulness acronym RAIN gently during intense moods: Recognize what is here -> Allow it to exist softly without fighting -> Investigate kindly where it lives in the body -> Nurture with calm breath and wise self-care.',
      ],
      psychoPhysiology: [
        'Affect labeling (simply naming "this is frustration" or "this is sadness" neutrally) measurably reduces amygdala firing while engaging prefrontal emotional regulation (Lieberman et al.).',
      ],
      precautions: [
        'Always take healthy real-world protective steps when emotions point to genuine unfairness, exhaustion, or unsafe situations.',
      ],
      reference: 'Lieberman et al. (Psychological Science, 2007 — affect labeling); Contemporary mindfulness & emotional-intelligence science.',
    },
    {
      num: 8,
      title: 'Emotional Regulation and Mindful Self-Awareness',
      sanskritTerm: 'Bhava Niyamana & Svadhyaya',
      duration: '15 min study',
      coreMeaning:
        'Emotional regulation is NOT turning into a wooden robot who never laughs or cries! It is the resilient ability to experience the full rich palette of human feeling—joy, grief, surprise, tender frustration—without spiraling wildly out of balance, staying able to return smoothly to calm grounded clarity. Daily meditation strengthens this internal thermostat organically: helping you spot subtle fatigue, tension, or hurt at intensity 3/10 instead of exploding helplessly at 10/10.',
      classicalContext:
        'This balanced self-monitoring reflects Patanjali’s Niyama of Svadhyaya (attentive self-study, Yoga Sutra 2.44) paired with Maitri and Upeksha (YS 1.33)—uniting honest non-judgmental observation of inner moods with calm, humble daily adjustment before small tensions escalate.',
      practicalGuidance: [
        'Perform three 30-second "emotional temperature checks" daily (morning, mid-afternoon, evening): pause shoulders, take 2 calm breaths, silently notice energy + mood + physical tightness—adjust early with water, walk, rest, or kind boundary.',
      ],
      psychoPhysiology: [
        'Regular meditation builds thicker functional communication between prefrontal regulatory areas and limbic hubs, speeding physiological recovery time after stressful events.',
      ],
      precautions: [
        'Respect biological foundations: steady sleep, balanced nutrition, sunlight, and exercise account for half of smooth emotional regulation!',
      ],
      reference: 'Patanjali Yoga Sutras (2.44); James Gross emotional-regulation process model; Mindfulness neuroscience.',
    },
    {
      num: 9,
      title: 'Observing Feelings Through Witness Consciousness (Sakshi Bhava)',
      sanskritTerm: 'Sakshi Bhava & Bhava',
      duration: '15 min study',
      coreMeaning:
        'One single shift in perspective transforms emotional life forever: moving from total fusion ("I AM angry! I AM broken!") into spacious witnessing ("Anger is passing through right now, and quiet awareness sees it clearly"). Just as the boundless blue sky remains completely unburned by dark thunderclouds and completely unscarred by lightning flashes, Sakshi Bhava discovers the serene, clear awareness peacefully holding every passing weather front of emotion.',
      classicalContext:
        'Draws directly from Advaita Vedanta’s Drig-Drishya Viveka ("the Seer is distinct from everything seen") and Sankhya’s luminous witnessing Purusha.',
      practicalGuidance: [
        'During emotional turbulence, place awareness slightly back and wider like watching clouds drift across a wide sunny valley: feel the body breathing calmly around the feeling, letting the wave peak and dissipate smoothly inside generous inner space.',
      ],
      psychoPhysiology: [
        'Decentering / perspective-shifting consistently reduces depressive relapse vulnerability, stress reactivity, and impulsive decision-making.',
      ],
      precautions: [
        'Keep witnessing tender and warm—if feelings feel icy, numb, or disconnected, gently touch warm palms or stretch legs to stay vividly embodied.',
      ],
      reference: 'Drig-Drishya Viveka; Swami Satyananda Saraswati (Sakshi Bhava); Clinical decentering psychology.',
    },
    {
      num: 10,
      title: 'Role of Meditation in Cultivating Lasting Emotional Balance (Samatvam)',
      sanskritTerm: 'Samatvam Yoga Uchyate (Gita 2.48)',
      duration: '15 min study',
      coreMeaning:
        'Bhagavad Gita (2.48) delivers one of Yoga’s most sublime definitions: "Samatvam yoga uchyate"—EQUANIMITY is Yoga! Lasting emotional balance means remaining grounded, clear-eyed, warm, and steady amidst life’s inevitable pairs of opposites (Dvandvas): praise and criticism, victory and setback, comfort and discomfort, gain and loss. Daily meditation polishes that serene inner keel gradually—not erasing joy or empathy, yet keeping the ship calm and upright across stormy and sunny seas alike.',
      classicalContext:
        'Celebrated equally across Bhagavad Gita (2.48, 6.32, 12.18–19), Patanjali Yoga Sutras (2.48 — undisturbed by pairs of opposites), and Buddhist Upekkha, Samatvam stands as the living everyday proof of meditative maturity.',
      practicalGuidance: [
        'Bring Samatvam warmly into ordinary moments: savor pleasant joy gratefully without frantically hoarding it; meet unpleasant delays calmly without catastrophizing; end every day peacefully with 5 minutes of quiet breathing gratitude.',
      ],
      psychoPhysiology: [
        'High vagal adaptability (HRV) and calm balanced cortisol curves represent the exact physiological mirror of psychological equanimity—strong flexible recovery rather than flat numbness.',
      ],
      precautions: [
        'Equanimity never means cold apathy toward injustice or suffering—steady inner balance actually empowers FAR more courageous, effective, sustained compassion!',
      ],
      reference: 'Bhagavad Gita (2.48, 12.13–20); Patanjali Yoga Sutras (2.48).',
    },
  ]),
};
