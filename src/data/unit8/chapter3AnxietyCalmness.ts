import type { SyllabusChapter } from '../syllabusData';
import { makeUnit8Topics } from './helpers';

export const UNIT_8_CHAPTER_3: SyllabusChapter = {
  id: 'unit-8-goal-based-yoga-chapter-3-anxiety-and-calmness',
  slug: 'chapter-3-yoga-for-anxiety-and-mental-calmness',
  chapterCode: 'Chapter 3',
  title: 'Yoga for Anxiety and Mental Calmness',
  topics: makeUnit8Topics(3, [
    {
      num: 1,
      title: 'What is Anxiety?',
      sanskritTerm: 'Chinta / Udvega (Persistent Anticipatory Worry)',
      duration: '15 min study',
      coreUnderstanding:
        'Anxiety is an internal state of apprehension, restlessness, or persistent anticipatory worry about uncertain future outcomes. Occasional mild nervousness before a major event is completely human and protective; anxiety becomes disruptive when the alarm system lingers stubbornly even in safe moments, flooding thoughts with "what-if" spirals and keeping the body wired, tense, and exhausted.',
      mechanism:
        'Neurobiologically, anxiety reflects heightened sensitivity across the amygdala–insula threat-detection loop paired with reduced top-down calming signaling from the ventromedial prefrontal cortex. Lower inhibitory GABA tone, elevated norepinephrine arousal, and subtly lowered carbon-dioxide thresholds from rapid shallow chest breathing perpetuate sensations of unease, racing pulse, and impending danger.',
      practicalApplication: [
        'Asanas: Choose steady, low-to-the-earth grounding poses first—Balasana (Child’s Pose), Marjariasana-Bitilasana (Cat-Cow), Tadasana (pressing feet solidly into floor), Warrior II (firm wide stance), and supported Viparita Karani.',
        'Pranayama: Practice gentle unhurried nasal breathing lengthening the exhale softly (e.g., 4 counts in, 6 counts out) with zero breath holding, helping restore calm CO2 balance and vagal signaling.',
        'Mudras: Hold Apana Mudra or press palms lightly over the heart and belly to provide immediate reassuring physical grounding.',
        'Relaxation: Close with 6–8 minutes of quiet supported Shavasana or Constructive Rest keeping eyes softly closed or focused calmly on a low ceiling point if closed eyes feel unsettling.',
      ],
      dailyIntegration: [
        'Anchor anxious thoughts to immediate tangible senses (the "5-4-3-2-1" noticing exercise: sight, touch, sound, smell, taste) to exit future-looping worry.',
        'Reduce excessive caffeine, energy drinks, and skipped meals—blood-sugar dips mimic physical panic symptoms closely.',
        'Replace vague catastrophic forecasting with one calm concrete next step you can actually complete today.',
      ],
      safetyAndNotes: [
        'Clinical anxiety disorders, panic attacks, OCD, and PTSD benefit strongly from evidence-based therapy (such as CBT/exposure) and medical guidance alongside supportive yoga.',
        'Avoid rapid Kapalabhati, Bhastrika, long breath retentions, or intense hot-room inversions during active anxious agitation—these can mimic panic breathlessness.',
        'In trauma-sensitive anxiety, never force eyes shut or hold rigid stillness against discomfort; gentle slow swaying movement can feel much safer.',
      ],
      reference:
        'Patanjali Yoga Sutras (1.30–1.34 — Calming Mental Agitation via Exhalation); Clinical Neurobiology of Anxiety & Yoga.',
    },
    {
      num: 2,
      title: 'Difference Between Fear, Anxiety, and Stress',
      sanskritTerm: 'Bhaya (Fear), Chinta (Anxiety) & Tanaav (Stress)',
      duration: '14 min study',
      coreUnderstanding:
        'Though often lumped together casually, Fear, Anxiety, and Stress are distinct experiences requiring slightly different yogic tools. Fear responds sharply to a clear, immediate, present-moment threat (such as swerving away from a speeding car). Stress reacts to external demands and pressures (deadlines, workload, financial tasks). Anxiety focuses inward on vague, uncertain future threats that may never happen.',
      mechanism:
        'Fear activates fast acute sympathetic fight-flight-freeze survival circuitry aimed at immediate physical safety, resolving quickly once danger passes. Stress mobilizes sustained HPA-axis endurance resources to complete demanding tasks. Anxiety keeps anticipatory threat circuits rehearsing imagined losses endlessly—consuming metabolic energy, sleep quality, and attentional bandwidth without any immediate external emergency to resolve.',
      practicalApplication: [
        'For Fear (grounding urgency): Pause, plant both feet flat in Tadasana, widen visual field calmly to check real present safety, and take three slow steady nasal breaths.',
        'For Stress (releasing task load): Move through a brisk 15-minute physical stretch/flow sequence (Cat-Cow, Warriors, Standing Twists) followed by Shavasana to clear built-up muscular effort.',
        'For Anxiety (quieting future loops): Use slow repetitive Nadi Shodhana, soothing Bhramari humming, and sensory body-scan relaxation to anchor awareness gently into "right here, right now."',
        'Mudras: Pair grounding Earth Mudra (Prithvi Mudra — ring fingertip gently meeting thumb tip) during anxious unsteadiness to emphasize stability.',
      ],
      dailyIntegration: [
        'Label what you feel accurately ("This is stress from my deadline," "This is anxiety imagining tomorrow," or "This is genuine present fear")—naming softens amygdala intensity noticeably.',
        'Match action to category: take safety action for fear, organize priorities/rest for stress, and return to breath/sensory grounding for anxiety.',
        'Limit late-night news and social rumors that manufacture artificial fear and endless anticipatory worry.',
      ],
      safetyAndNotes: [
        'Never ignore real physical danger signals under the banner of "staying zen"—healthy fear protects life and prompts smart caution.',
        'Persistent disabling panic, intrusive fears, or chronic worry lasting months warrants evaluation by a qualified mental-health clinician.',
        'Keep language compassionate; all three states are normal human survival systems working overtime.',
      ],
      reference:
        'Classical Indian Psychology (Bhaya, Chinta & Klesha Framework); Contemporary Affect Labeling & Threat-Response Neuroscience.',
    },
    {
      num: 3,
      title: 'Physiological and Psychological Changes in the Body During Anxiety',
      sanskritTerm: 'Udvega Lakshana (Mind-Body Alarm Signatures)',
      duration: '15 min study',
      coreUnderstanding:
        'Anxiety expresses itself vividly across both body and mind. Physically, people may notice rapid pounding heartbeat, tight chest, lump in the throat, shallow upper-chest breathing, butterflies or nausea in the stomach, sweaty palms, trembling legs, jaw clenching, dizziness, and cold fingers. Psychologically, it manifests as racing thoughts, catastrophic predictions, difficulty concentrating, restlessness, indecisiveness, and exhausting hyper-vigilance.',
      mechanism:
        'When the amygdala perceives risk, sympathetic firing releases adrenaline to pump blood quickly into large legs and arms while tightening airways and increasing breathing rate. Rapid shallow breathing blows off excess carbon dioxide (hypocapnia), narrowing cerebral blood vessels slightly and triggering lightheadedness or tingling fingers—sensations the anxious mind then misreads as "something terrible is happening," creating a self-reinforcing loop.',
      practicalApplication: [
        'Asanas: Gently unwind tight chest/throat/gut areas using seated side bends, Sphinx Pose, Supine Twist, Knees-to-Chest (Apanasana), and Legs-Up-the-Wall (Viparita Karani).',
        'Pranayama: Calm fast shallow breathing using quiet nose-only pacing—resting hands on the lower belly so the abdomen softens outward on gentle inhale and settles smoothly inward on longer exhale.',
        'Mudras: Hold Chin or Dhyana Mudra effortlessly while unhinging the jaw and letting the tongue rest flat on the floor of the mouth.',
        'Relaxation: Apply slow top-down body scanning—actively dropping eyebrows, throat, collarbones, palms, pelvic floor, and soles of the feet into heavy softness.',
      ],
      dailyIntegration: [
        'When physical anxiety sparks, reassure yourself factually: "My heart is beating fast because of adrenaline—it is uncomfortable, not dangerous, and my exhale will slow it down."',
        'Reduce stimulants (strong coffee, nicotine, decongestants if unnecessary) that amplify jittery palpitations.',
        'Maintain steady warm meals and hydration to stabilize autonomic sensitivity.',
      ],
      safetyAndNotes: [
        'First-time severe chest pain, fainting, severe shortness of breath, or sudden rapid irregular heartbeats must always be checked urgently by a physician to rule out cardiac or respiratory conditions.',
        'If noticing tingling hands or dizziness from rapid breathing, slow down gently through the nose and focus on soft pauses after natural exhales rather than taking huge gulping deep breaths.',
        'Avoid overly tight waistbands or warm stuffy rooms that trigger feelings of physical constriction.',
      ],
      reference:
        'Psychophysiology of Hyperventilation & Interoception; Somatic Yoga Therapy Guides for Anxiety Symptoms.',
    },
    {
      num: 4,
      title: 'Yoga and Emotional Balance',
      sanskritTerm: 'Bhava Samatva (Emotional Equilibrium)',
      duration: '15 min study',
      coreUnderstanding:
        'Emotional balance does not mean becoming robotic, numb, or suppressing sadness and anger. In yoga, emotional balance (Samatva) means experiencing the full spectrum of human feelings honestly while maintaining a wide, steady inner floor beneath them—responding with calm wisdom rather than being hijacked instantaneously by irritation, jealousy, panic, or despair.',
      mechanism:
        'Patanjali offers four timeless relational emotional anchors called the Brahma Viharas (Yoga Sutra 1.33): friendliness toward the joyful (Maitri), compassion toward the suffering (Karuna), gladness for the virtuous (Mudita), and calm equanimity toward the challenging (Upeksha). Modern affective neuroscience echoes this: cultivating prosocial compassion and mindful interoception strengthens prefrontal-limbic connectivity and accelerates heart-rate recovery after emotional upsets.',
      practicalApplication: [
        'Asanas: Pair heart-opening courage poses (Ustrasana gently modified, Cobra, Warrior I, Eagle arms release) with cooling grounding folds (Janu Sirsasana, Child’s Pose) to express and settle emotion cleanly.',
        'Pranayama: Practice 5–8 minutes of gentle Nadi Shodhana to harmonize restless mood swings, followed by 5 quiet Bhramari humming exhales.',
        'Mudras: Place both palms softly over the center of the chest (Hridaya/Anjali awareness) while silently wishing steadiness and kindness to yourself and others.',
        'Relaxation: Spend 5–8 minutes in resting gratitude awareness reflecting on one supportive person or moment from the week.',
      ],
      dailyIntegration: [
        'Apply Patanjali’s four attitudes consciously during daily interactions—celebrate colleagues’ wins (Mudita) instead of comparing bitterly, and offer steady patience (Upeksha) to imperfect situations.',
        'Notice where feelings sit physically (heat in face, tightness in throat, heaviness in chest) before deciding how to speak or act.',
        'Keep creative outlets, gentle music, journaling, and trusted human conversations active alongside physical yoga.',
      ],
      safetyAndNotes: [
        'Avoid "toxic positivity"—forcing fake smiles over real grief or anger drives suppressed tension deeper into the body.',
        'Allow tears, quiet rest, or honest counseling support freely when intense sorrow or emotional overwhelm surfaces.',
        'Pause vigorous chest-opening backbends if they suddenly stir unexpected emotional flooding; shift gently back to grounded seated breath.',
      ],
      reference:
        'Patanjali Yoga Sutras (1.33 — Maitri, Karuna, Mudita, Upeksha); Bhagavad Gita (2.48 — Samatva); Affective Neuroscience.',
    },
    {
      num: 5,
      title: 'Yogic Practices for a Calm and Steady Mind',
      sanskritTerm: 'Chitta Prasadanam (Clarifying & Quieting the Mind)',
      duration: '15 min study',
      coreUnderstanding:
        'A calm, steady mind is bright and alert—not dull or foggy. In Yoga Sutras 1.33–1.39, Patanjali shares an entire menu of practical pathways for calming the mind (Chitta Prasadanam): benevolent attitudes, smooth exhalation awareness, inner sensory absorption, peaceful meditation on serene inner light, steady contemplation of inspiring calm role models, and restful remembrance of serene clarity.',
      mechanism:
        'Switching between unfocused ruminative mind-wandering (hyperactive Default Mode Network) and calm single-pointed sensory awareness dampens self-referential worry loops. Slow steady posture holds paired with calm rhythmic exhalation maintain stable cerebral oxygenation, lower resting heart rate, and steadily shift brain EEG activity from agitated high-beta tension toward calm, lucid alpha coherence.',
      practicalApplication: [
        'Asanas: Flow slowly through a calm, unhurried grounding sequence—Seated neck releases, Cat-Cow, slow Mountain to Half-Lift, gentle Warrior II, Tree Pose with fixed gaze, seated Half-Twist, and Supported Forward Fold.',
        'Pranayama: Practice Patanjali’s exact calming instruction (Prachhardana Vidharanabhyam, Sutra 1.34): smooth soft nasal exhale followed by a tiny unforced natural pause before effortless inhalation; repeat 8–10 quiet rounds.',
        'Mudras: Rest in Dhyana Mudra or Chin Mudra with shoulders softened and spine effortlessly tall.',
        'Relaxation: Spend 8 minutes resting calmly in Shavasana imagining the mind as a wide quiet mountain lake settling gradually until reflections become crystal clear.',
      ],
      dailyIntegration: [
        'Keep one calm visual anchor in your workspace or room—a small plant, clear window view, or clean uncluttered corner—to rest your eyes on between demanding tasks.',
        'Avoid multitasking during meals, walks, and conversations; doing one thing cleanly calms nervous chatter effortlessly.',
        'Protect the first and last 20 minutes of your day from urgent news, emails, and scrolling.',
      ],
      safetyAndNotes: [
        'Do not force unnatural long pauses after exhaling; Patanjali emphasizes soft ease (Vidharana), never suffocating breath holding.',
        'If sitting quietly feels too restless initially, precede stillness with 15 minutes of gentle slow walking or soothing posture movement.',
        'Progress gradually—five truly peaceful minutes beats thirty minutes spent fighting the clock.',
      ],
      reference:
        'Patanjali Yoga Sutras (1.33–1.39 — Chitta Prasadanam); Default Mode Network & Mindfulness Calmness Research.',
    },
    {
      num: 6,
      title: 'Mindfulness and Yoga Awareness',
      sanskritTerm: 'Smriti & Sakshi Bhava (Non-Judgmental Present Awareness)',
      duration: '15 min study',
      coreUnderstanding:
        'Without present-moment awareness, even a complex yoga posture turns into mindless stretching while the head plans grocery lists. Mindfulness (Sakshi Bhava, the quiet witness attitude) means observing sensations, breath, thoughts, and emotions clearly right as they unfold—with gentle curiosity rather than harsh criticism or frantic fixing.',
      mechanism:
        'Mindful observation strengthens meta-awareness—the ability to recognize "a worried thought is passing through my mind" rather than fusing completely with "this disaster is definitely real." Imaging research links consistent mindfulness training with stronger anterior cingulate attention control, healthier insular body-state accuracy, and reduced automatic emotional reactivity.',
      practicalApplication: [
        'Asanas: Turn any familiar pose (like Tadasana or Warrior I) into moving mindfulness—notice exact heel pressure, thigh engagement, cool air at the nostrils, subtle heartbeat, and small mental judgments passing by without chasing them.',
        'Pranayama: Practice 5 minutes of pure Natural Breath Observation (Soham awareness or simple counting 1 to 10 on soft exhales, kindly restarting at 1 whenever wandering occurs).',
        'Mudras: Rest palms softly upward on thighs, using gentle fingertip warmth as a tangible anchor back to the present moment.',
        'Relaxation: Spend 6 minutes in Open-Awareness Shavasana noticing distant sounds, blanket warmth, and calm stillness equally without labeling them good or bad.',
      ],
      dailyIntegration: [
        'Turn ordinary routines into brief mindfulness bells: washing hands slowly feeling warm water, drinking tea noticing aroma before scrolling, or feeling each footstep on a short walk.',
        'Greet distracting thoughts warmly ("thinking… back to breath") instead of scolding yourself—kindness sustains concentration far longer than irritation.',
        'Practice mindful listening in conversations: stay present until the other person finishes completely before formulating your reply.',
      ],
      safetyAndNotes: [
        'Mindfulness should feel grounding and steady; if hyper-focusing inwardly on heartbeats or breath triggers intense health anxiety, shift awareness outward onto external sights, sounds, or foot pressure against the floor.',
        'Keep trauma-informed flexibility—short grounded periods (2–5 minutes) are better than rigid forced stillness.',
        'Remember: mindfulness notices discomfort wisely so you respond skillfully—it never demands ignoring real physical pain.',
      ],
      reference:
        'Mindfulness-Based Stress Reduction (MBSR — Jon Kabat-Zinn); Classical Yoga Sakshi Bhava (Witness Consciousness).',
    },
    {
      num: 7,
      title: 'Cultivating Mental Calmness Through Breath Awareness',
      sanskritTerm: 'Shvasa-Prashvasa Dhyana (Breath-Anchored Serenity)',
      duration: '14 min study',
      coreUnderstanding:
        'The breath acts as a living mirror of the mind: rapid, jagged, and shallow when anxious; slow, wide, silent, and effortless when peaceful. Simply observing and gently smoothing breathing rhythm bridges restless thought straight into bodily calm—without needing complex visualizations, expensive props, or quiet mountaintops.',
      mechanism:
        'Slowing respiration gently toward 5 to 6 calm breaths per minute (roughly 5–6 seconds in and 5–6 seconds out, or slightly longer exhales) aligns heart-rate oscillations directly with respiratory rhythm—a state known as Respiratory Sinus Arrhythmia resonance. This maximizes baroreceptor reflex sensitivity, calms blood-pressure surges, quiets brainstem alertness hubs, and elevates calming parasympathetic influence within minutes.',
      practicalApplication: [
        'Preparation: Sit comfortably upright on a chair or folded cushion (or lie in Constructive Rest) so the ribcage moves freely without slumped compression.',
        'Stage 1 — Observe: Spend 2 minutes merely feeling where breath naturally moves (nostrils, collarbones, ribs, belly) without forcing changes.',
        'Stage 2 — Soften & Smooth: Gradually remove jerky gaps between inhale and exhale so breath flows softly like silent waves washing across shore sand.',
        'Stage 3 — Gentle Lengthening: Ease into a comfortable slow rhythm (such as 4 counts in, 5–6 counts out) paired with relaxed jaw and Chin Mudra for 5–8 minutes; close with 1 minute resting in silent ease.',
      ],
      dailyIntegration: [
        'Pause for "6 calm breaths" at natural daily transitions: before unlocking your phone, when sitting inside a car, while waiting in lines, or before opening bedroom curtains at night.',
        'Practice nose breathing gently during casual walks to maintain relaxed CO2 tolerance and quieter sympathetic readiness.',
        'Notice subtle breath-holding during intense email typing ("email apnea") and release softly with a quiet sigh.',
      ],
      safetyAndNotes: [
        'If counting seconds creates performance pressure or air hunger, drop all numbers immediately and simply breathe softly through the nose.',
        'Never push breath depth forcefully until shoulders hike up near the ears or dizziness appears.',
        'During severe asthma attacks or acute respiratory illness, follow prescribed clinical rescue plans first; use gentle upright breath calming only as a safe adjunct.',
      ],
      reference:
        'Hatha Yoga Pradipika (2.2); Resonance Frequency Breathing & Heart-Rate Variability Biofeedback Research.',
    },
    {
      num: 8,
      title: 'Role of Yoga in Understanding and Regulating Emotions',
      sanskritTerm: 'Chitta-Vikara Niyamana (Emotional Literacy & Self-Regulation)',
      duration: '15 min study',
      coreUnderstanding:
        'Emotional regulation is the practical ability to pause inside strong feelings—anger, embarrassment, hurt, panic, sadness—understand what unmet need or belief triggered them, soften raw nervous-system overflow, and choose a wise, respectful response. Yoga nurtures both sides simultaneously: top-down cognitive clarity (discernment / Viveka) and bottom-up physiological steadiness (calm breath and relaxed muscles).',
      mechanism:
        'Strong emotional spikes temporarily hijack prefrontal judgment while flooding the body with hormones that peak physiologically over roughly 60–90 seconds when not re-fed by angry storytelling. Yogic awareness creates the precious "pause gap" between stimulus and reaction—allowing acute neurochemical waves to crest and subside naturally while restoring calm prefrontal executive oversight.',
      practicalApplication: [
        'Asanas for Heat/Anger: Use cooling, non-competitive slow stretches—Side Stretches, Wide-Legged Forward Fold (head supported), Seated Twist, and restorative supine poses.',
        'Asanas for Heaviness/Low Mood: Use gentle uplifting movement—slow Surya Namaskar, Warrior I, open chest Cobra/Sphinx, and brisk upright standing poses.',
        'Pranayama: Use cooling Sheetali/Sheetkari (or soft open-mouth gentle sip-and-nasal-exhale) when heated/irritated; use gentle Nadi Shodhana or Bhramari when overwhelmed; use balanced upright breaths when sluggish.',
        'Relaxation: Spend 5–8 minutes in resting hand-over-heart awareness, asking gently "What emotion is visiting right now, and what healthy care does it need?"',
      ],
      dailyIntegration: [
        'Build a simple three-step emotional protocol: Notice & Name → Breathe & Soften Body (60 seconds) → Choose Wise Next Action.',
        'Practice honest reflective journaling (Svadhyaya) weekly to spot repeating emotional triggers early.',
        'Pair self-regulation with clean communication—speaking calmly from "I feel…" rather than reacting from blame or silence.',
      ],
      safetyAndNotes: [
        'Emotional regulation never means excusing abuse, disrespect, or harm; calm clarity also gives strength to set firm protective boundaries or walk away safely.',
        'Avoid cold Sheetali/Sheetkari breathing in freezing weather, low blood pressure, severe asthma, or acute congestion.',
        'Seek compassionate professional psychotherapy whenever past trauma, intense rage, or persistent numbness exceeds self-care tools.',
      ],
      reference:
        'Patanjali Yoga Sutras (Svadhyaya & Pratipaksha Bhavana); Affective Self-Regulation & Top-Down / Bottom-Up Neurobiology.',
    },
  ]),
};
