import type { SyllabusChapter } from '../syllabusData';
import { makeUnit8Topics } from './helpers';

export const UNIT_8_CHAPTER_5: SyllabusChapter = {
  id: 'unit-8-goal-based-yoga-chapter-5-better-sleep',
  slug: 'chapter-5-yoga-for-better-sleep',
  chapterCode: 'Chapter 5',
  title: 'Yoga for Better Sleep',
  topics: makeUnit8Topics(5, [
    {
      num: 1,
      title: 'Why is Quality Sleep Essential for Body and Mind?',
      sanskritTerm: 'Nidra (One of Ayurveda’s Three Pillars of Life)',
      duration: '15 min study',
      coreUnderstanding:
        'Classical Ayurveda honors sleep (Nidra) as one of the three supreme pillars supporting human life (Trayopastambha), equal alongside wholesome food (Ahara) and wise energy stewardship (Brahmacharya). Far from being "wasted unconscious hours," quality sleep is the body’s prime nightly renovation window—rebuilding tissue, balancing appetite and mood hormones, cleansing metabolic waste from the brain, and cementing calm emotional resilience.',
      mechanism:
        'During restorative sleep, the brain’s glymphatic system flushes out cellular debris accumulated during waking thought; growth hormone drives muscle, bone, and immune repair; insulin sensitivity resets cleanly; and emotional memory networks process the day’s frustrations so tomorrow starts lighter. Chronic sleep loss elevates cortisol, ghrelin (hunger cravings), blood pressure, inflammatory cytokines, and reactive irritability.',
      practicalApplication: [
        'Asanas: Support nighttime sleep readiness by pairing balanced daytime movement (Surya Namaskar, walking, standing poses) with quiet evening release poses (Cat-Cow, Child’s Pose, gentle Forward Fold, Supine Twist).',
        'Pranayama: Practice 5–8 minutes of calm slow exhalation breathing (4 counts in, 6–8 counts out) in the evening to ease waking alertness downward.',
        'Mudras: Rest calmly in Shakti or simple open-palm lap relaxation while letting jaw, eyes, and shoulders soften.',
        'Relaxation: Dedicate 10 minutes before sleep to quiet restorative rest or brief Yoga Nidra in soft dim lighting.',
      ],
      dailyIntegration: [
        'Protect a realistic 7–9 hour sleep opportunity consistently for most adults—respect sleep with the same discipline given to diet or exercise.',
        'Step into natural bright morning light within 30 minutes of waking to anchor strong nighttime sleep pressure.',
        'Finish heavy dinners at least 2–3 hours prior to lying flat so digestion settles comfortably before bed.',
      ],
      safetyAndNotes: [
        'Persistent loud snoring, gasping pauses during sleep, or crushing daytime exhaustion may indicate obstructive sleep apnea—seek formal medical sleep testing promptly.',
        'Yoga supports healthy sleep deeply but does not replace clinical treatment for severe chronic insomnia, restless legs syndrome, or thyroid/iron deficiencies.',
        'Avoid strenuous heated or high-intensity cardio yoga within 2 hours of bedtime if it keeps core temperature and pulse elevated.',
      ],
      reference:
        'Charaka Samhita (Sutra Sthana 11.35 — Trayopastambha & Nidra); Patanjali Yoga Sutras (1.10); National Sleep Foundation Guidance.',
    },
    {
      num: 2,
      title: 'Sleep Science (Circadian Rhythm, Melatonin, Nervous System Restoration)',
      sanskritTerm: 'Dina-Ratri Chakra (Biological Clock Alignment)',
      duration: '16 min study',
      coreUnderstanding:
        'Human sleep is regulated primarily by two natural biological clocks working together: Process C (the Circadian Rhythm—our internal 24-hour solar pacemaker coordinating alertness and melatonin darkness cues) and Process S (homeostatic sleep pressure—adenosine building gradually the longer we stay awake). Aligning yogic Dinacharya with these natural rhythms makes falling asleep effortless rather than a nightly battle.',
      mechanism:
        'Morning blue-spectrum sunlight hitting specialized retinal cells signals the brain’s master clock (suprachiasmatic nucleus) to halt melatonin, release healthy morning cortisol for crisp alertness, and start a ~14–16-hour countdown toward evening sleepiness. As dusk falls and ambient light dims, the pineal gland secretes melatonin, core body temperature drops roughly 1°C, and parasympathetic tone rises—inviting restful sleep onset. Bright overhead LEDs and phone screens late at night suppress melatonin sharply and push the biological clock backward.',
      practicalApplication: [
        'Morning Alignment: Perform brief energizing Surya Namaskar and upright standing stretches near morning daylight (or outdoors when comfortable) to anchor peak circadian rhythm.',
        'Evening Dim-Down: Shift lighting low and warm 60–90 minutes before bed; practice calm low-to-the-floor stretches avoiding bright overhead glare.',
        'Pranayama: Use soothing nasal cooling breaths (Chandra Bhedana or Bhramari) to support the natural evening drop in heart rate and arousal.',
        'Relaxation: Close evening wind-down with gentle Legs-Up-the-Wall (Viparita Karani) or warm-blanket Shavasana letting core alertness cool gracefully.',
      ],
      dailyIntegration: [
        'Keep wake-up time steady within roughly 30–60 minutes every day (including weekends) to avoid "social jet lag."',
        'Cut caffeine 8–10 hours before bedtime so lingering adenosine receptors are free to signal genuine sleepiness.',
        'Keep the bedroom cool, quiet, dark, and uncluttered—darkness and slight coolness mirror nature’s night cues.',
      ],
      safetyAndNotes: [
        'Shift workers and new parents face genuinely disrupted clocks; focus on dark quiet daytime rest environments, short safe naps, and gentle restorative breathing rather than harsh self-blame.',
        'Avoid unprescribed high-dose melatonin supplements without discussing proper timing and dosing with a clinician.',
        'Check medication side effects if sudden sleeplessness appears after starting a new prescription.',
      ],
      reference:
        'Circadian Biology & Adenosine Two-Process Sleep Model (Borbély); Ayurvedic Dinacharya & Melatonin Suppression Research.',
    },
    {
      num: 3,
      title: 'Sleep Cycles (Light Sleep, Deep NREM Sleep, REM Sleep)',
      sanskritTerm: 'Svapna & Sushupti (Stages of Nightly Restoration)',
      duration: '15 min study',
      coreUnderstanding:
        'A healthy night of sleep unfolds in 4 to 6 repeating cycles lasting roughly 90 minutes each, weaving together Light NREM sleep (N1–N2), Deep Slow-Wave NREM sleep (N3—analogous to classical Sushupti), and REM dream sleep (analogous to classical Svapna). Each stage performs irreplaceable biological and mental work, which is why fragmented short sleep leaves people foggy even when total hours look close on paper.',
      mechanism:
        'Deep NREM sleep (front-loaded mainly in the first half of the night) generates slow delta brainwaves driving tissue repair, bone and muscle growth, immune strength, and toxin clearance. REM sleep (lengthening strongly during the final hours before dawn) produces vivid dreaming, lowers adrenaline sharply, integrates creative insights, and cushions emotional memory safely. Regular yoga has been shown to support smoother sleep architecture—improving sleep efficiency and subjective morning freshness.',
      practicalApplication: [
        'Asanas: Combine moderate afternoon/early-evening muscle activity (gentle strength holds) with evening hip and spine decompression to build healthy deep-sleep demand.',
        'Pranayama: Practice 6–8 rounds of quiet extended-exhalation breathing (e.g., 4 in, 6–7 out) before lights out to lower sleep-onset latency smoothly.',
        'Mudras: Rest palms softly on abdomen or in loose Dhyana rest during dim bedtime settling.',
        'Relaxation: Practice short 10–15 minute Yoga Nidra in the afternoon or evening—its deep alpha-theta stillness helps fatigued minds bridge smoothly toward deeper restorative sleep stages.',
      ],
      dailyIntegration: [
        'Protect the final 2 hours of your night—cutting sleep from 8 to 6 hours trims a disproportionately large share of precious REM emotional-repair sleep.',
        'Skip alcohol "nightcaps": though alcohol feels sedating initially, it fragments sleep cycles painfully in the second half of the night and suppresses REM sleep.',
        'Keep daytime naps brief (20–30 minutes max) and early afternoon so deep nighttime sleep pressure stays strong.',
      ],
      safetyAndNotes: [
        'Brief nighttime awakenings between natural 90-minute cycles are completely normal—checking glowing phone clocks turns harmless brief waking into anxious wide-awake frustration.',
        'Yoga Nidra complements genuine nighttime sleep powerfully, especially during stress recovery, though it never fully replaces real NREM/REM sleep over long periods.',
        'Seek evaluation if experiencing vivid terrifying dream enactment, sudden daytime sleep attacks, or persistent severe waking exhaustion.',
      ],
      reference:
        'Mandukya Upanishad (Jagrat, Svapna, Sushupti); Modern Polysomnography Sleep Architecture Science.',
    },
    {
      num: 4,
      title: 'What is Insomnia (Nidranasha) and Its Root Causes?',
      sanskritTerm: 'Nidranasha (Difficulty Initiating or Maintaining Sleep)',
      duration: '15 min study',
      coreUnderstanding:
        'Insomnia (Nidranasha) is persistent difficulty falling asleep, staying asleep through the night, or waking far too early without feeling restored—despite having adequate time and opportunity to sleep. Rather than a single simple flaw, insomnia usually arises from a web of triggers: anxious overthinking, erratic schedules, bright late-night screens, caffeine/stimulants, chronic pain, hormonal transitions, acid reflux, or unexpressed emotional grief.',
      mechanism:
        'In chronic insomnia, the brain forms a conditioned stress association with the bed itself: instead of linking pillow contact with safe drowsy release, lying down sparks anxious clock-watching ("I only have four hours left!"), releasing adrenaline and keeping core alertness high. Elevated evening cortisol and hyperarousal override natural adenosine sleep drive—a loop that gentle non-striving yogic practices systematically untangle.',
      practicalApplication: [
        'Asanas: Practice slow, calming, effortless shapes 30–60 minutes before bed—Balasana (Child’s Pose), Supported Seated Forward Fold, Supine Knees-to-Chest, Gentle Supine Twist, and Supta Baddha Konasana.',
        'Pranayama: Practice 8 rounds of Bhramari humming or quiet 4-6 extended-exhale breathing—keeping zero perfectionistic pressure about "forcing sleep."',
        'Mudras: Gently release clenched fists; let open relaxed palms rest quietly beside the hips or softly over the belly.',
        'Relaxation: Use guided body-scan Shavasana or audio Yoga Nidra focused purely on resting comfortably ("even if I simply rest quietly, my body is healing").',
      ],
      dailyIntegration: [
        'Keep the bed strictly for sleep and peaceful intimacy—never work, argue, pay bills, or scroll news under the covers.',
        'If lying wide awake and frustrated beyond ~20–25 minutes, rise softly into dim light, read a calm dull paper book or stretch gently, and return only when eyelids grow heavy.',
        'Do a "worry dump" on paper 2 hours before bed to park tomorrow’s tasks safely outside the bedroom.',
      ],
      safetyAndNotes: [
        'Chronic insomnia lasting longer than 3 months (3+ nights per week) responds remarkably well to Cognitive Behavioral Therapy for Insomnia (CBT-I) alongside calming yoga—consult a doctor or sleep specialist.',
        'Investigate physical contributors medically: sleep apnea, restless legs, nocturnal reflux, thyroid overactivity, menopause hot flashes, depression, or chronic joint pain.',
        'Never drive drowsy or rely indefinitely on unprescribed sedatives or alcohol to knock yourself out.',
      ],
      reference:
        'Charaka & Sushruta Samhita (Nidranasha); CBT-I Clinical Standards & Yoga for Chronic Insomnia Trials.',
    },
    {
      num: 5,
      title: 'Relationship Between Sleep and the Nervous System',
      sanskritTerm: 'Sushupti & Parasympathetic Dominance',
      duration: '14 min study',
      coreUnderstanding:
        'Sleep is essentially an act of nervous-system trust—you cannot wrestle or command yourself to fall asleep by sheer willpower. Falling asleep smoothly requires the brain to stand down from protective sympathetic guard duty and hand the helm peacefully to the calming parasympathetic branch. The steadier and safer your nervous system feels during the evening, the faster deep slumber arrives.',
      mechanism:
        'Throughout normal wakefulness, the reticular activating system, locus coeruleus (norepinephrine), and orexin neurons keep cortical alertness bright. At healthy bedtime, rising GABA and galanin signaling from the ventrolateral preoptic nucleus (VLPO) gently switches off those waking hubs—lowering heart rate, systolic blood pressure, vascular resistance, and muscle tone. When evening emotional tension keeps sympathetic norepinephrine leaking, that sleep switch stays stubbornly blocked.',
      practicalApplication: [
        'Asanas: Favor calming gentle inversions or horizontal shapes signaling safety—Viparita Karani (calves over chair or legs softly up wall), Supported Bridge, and slow rhythmic Cat-Cow synced with long exhales.',
        'Pranayama: Practice 5 minutes of slow nasal breathing around 5–6 breaths per minute (smooth silent inhale, slightly longer melting exhale) directly activating vagal calming signals.',
        'Mudras: Place warm fingertips lightly over belly and lower ribs to physically feel the soft downward settling of each breath.',
        'Relaxation: Spend 8–10 minutes doing deliberate jaw-tongue-brow release inside Shavasana (facial muscles hold rich trigeminal-vagal feedback directly signaling brain safety).',
      ],
      dailyIntegration: [
        'Buffer the day with a calm 45-minute "nervous-system landing strip" after work/family chores before climbing into bed.',
        'Keep harsh conversations, intense news debates, thriller shows, and financial emails out of the final hour before sleep.',
        'Use warm water footbaths or warm showers before bed—warming hands and feet dilates surface vessels, drawing heat outward so core body temperature cools invitingly for sleep.',
      ],
      safetyAndNotes: [
        'Never practice energizing Kapalabhati, Bhastrika, aggressive backbends, or strong breath retentions late at night—they fire sympathetic alertness directly.',
        'Individuals with severe PTSD or hyper-vigilance may feel vulnerable closing eyes completely in darkness; a tiny soft warm nightlight and calm reassuring voice guidance can make resting far safer.',
        'Modify Viparita Karani cleanly (calves resting low on a chair or bed) with hypertension, glaucoma, or reflux.',
      ],
      reference:
        'Sleep Switch Neurobiology (VLPO / GABA vs. Locus Coeruleus); Vagal Tone & Parasympathetic Sleep Onset Studies.',
    },
    {
      num: 6,
      title: 'How Yoga Promotes Deep, Restorative Sleep',
      sanskritTerm: 'Sushupti Posha (Physiological Pathways of Sleep Renewal)',
      duration: '15 min study',
      coreUnderstanding:
        'Across dozens of clinical studies spanning older adults, stressed students, healthcare workers, pregnant mothers, and chronic insomnia patients, regular yoga consistently improves sleep onset speed, reduces middle-of-the-night awakenings, lengthens subjective restful sleep, and lessens reliance on sleep aids—not through chemical sedation, but by harmonizing the body’s natural biological sleep drivers.',
      mechanism:
        'Yoga works along four reinforcing channels simultaneously: (1) gentle physical activity builds healthy daytime adenosine sleep pressure and relieves aching back/hip discomfort that interrupts lying down; (2) slow exhalation lowers heart rate and evening cortisol; (3) mindful awareness and Yoga Nidra interrupt racing anxious rumination; and (4) circadian Dinacharya habits sharpen natural melatonin secretion timing.',
      practicalApplication: [
        'Daytime Movement: Include 20–30 minutes of moderate balanced asana during morning or late afternoon so muscles feel pleasantly used rather than stiff or over-wired.',
        'Evening Softening: Add 10 minutes of quiet restorative stretching releasing shoulders, hamstrings, inner thighs, and lower back right before bed.',
        'Evening Pranayama: Practice 6 rounds of Chandra Bhedana (gentle left-nostril inhale, right-nostril exhale) or calming Bhramari humming.',
        'Consistent Night Anchor: End with 5–15 minutes of supine guided body-scan or Yoga Nidra so settling into bed becomes a conditioned cue for effortless rest.',
      ],
      dailyIntegration: [
        'Track sleep trends gently over 2–4 weeks rather than panicking after one restless night—yoga builds steady durable baseline improvements over weeks.',
        'Combine yoga with cool bedroom air, steady wake time, morning sunlight, and light unhurried evening meals.',
        'Notice that better sleep amplifies morning yoga energy—creating a joyful upward wellness spiral.',
      ],
      safetyAndNotes: [
        'Skip intense athletic Power Yoga or heated classes right before sleep if you notice racing pulse or sweating lingering into bedtime.',
        'Avoid expecting instantaneous overnight miracles after years of chronic insomnia; calm gentle consistency wins sustainably.',
        'Address medical disruptors (chronic pain, nocturia, apnea, anxiety, restless legs) directly with a healthcare provider.',
      ],
      reference:
        'Meta-Analyses of Yoga Interventions on Sleep Quality (PSQI Outcomes); Harvard Medical School Sleep & Yoga Guidance.',
    },
    {
      num: 7,
      title: 'What is Bedtime Yoga (Gentle Evening Sequences)?',
      sanskritTerm: 'Ratri Yoga (Quiet Pre-Sleep Unwinding Sequence)',
      duration: '15 min study',
      coreUnderstanding:
        'Bedtime Yoga is a short, whisper-quiet 10- to 20-minute floor or bedside sequence performed in comfortable pajamas right before sleep. Unlike morning yoga (which wakes up circulation and posture), Bedtime Yoga keeps the heart calm, releases accumulated spinal and hip tightness from sitting or standing all day, drops body-mind speed down smoothly, and prepares the entire system for pillow contact.',
      mechanism:
        'Slow seated and supine postures with long gentle exhalations lengthen tight psoas, hamstrings, and paraspinal muscles whose low-grade aching often causes restless tossing and turning. Supporting the forehead or pelvis lightly triggers soothing proprioceptive calming, signaling the brainstem smoothly toward sleep transition without spiking pulse or body temperature.',
      practicalApplication: [
        'Minutes 0–3 — Seated Arrival & Neck Release: Easy cross-legged sit with slow ear-to-shoulder tilts, gentle shoulder shrugs, and soft spine-rounding exhales.',
        'Minutes 3–6 — Child’s Pose (Balasana) & Gentle Cat-Cow: Rest forehead softly on mat or folded pillow for 8 calm belly breaths releasing lower back.',
        'Minutes 6–10 — Seated Forward Fold / Supported Butterfly (Baddha Konasana): Hinge forward gently letting shoulders drop heavy and exhales stretch slowly.',
        'Minutes 10–15 — Supine Trio (on floor or firm mattress): Apanasana (knees gently rocked side-to-side), soft Supine Spinal Twist (both sides), and Viparita Karani (Legs-Up-the-Wall or resting calves softly on stacked pillows), closing with 5 rounds of slow silent nasal exhale.',
      ],
      dailyIntegration: [
        'Keep lights warm/dim and phones out of reach before stepping onto the evening mat.',
        'Wear loose soft cotton clothes and keep socks/blanket handy so chilling never disrupts post-stretch warmth.',
        'If extremely tired, trim down gracefully to just 3 poses right in bed: Child’s Pose, Supine Twist, and quiet Legs-Up-the-Wall.',
      ],
      safetyAndNotes: [
        'Wait at least 2 hours after a full dinner before folding deeply forward or hugging knees tight against the stomach.',
        'Keep every stretch wonderfully mild (around 50–60 percent effort)—never chase max splits or strain hamstrings at night.',
        'If pregnant or managing reflux, elevate head and torso gently on bolsters and favor soft side-lying unwinding over flat supine holds.',
      ],
      reference:
        'Modern Restorative Bedtime Sequencing; Classical Evening Pratyahara Preparation Principles.',
    },
    {
      num: 8,
      title: 'Introduction to Yoga Nidra (Psychic Sleep and Its Stages)',
      sanskritTerm: 'Yoga Nidra (Conscious Deep Rest & NSDR)',
      duration: '17 min study',
      coreUnderstanding:
        'Yoga Nidra—literally "yogic sleep"—is a systematic, deeply rejuvenating guided practice performed lying comfortably still in Shavasana while gentle inner awareness stays softly awake on the serene threshold between waking and dreaming. Pioneered into accessible structured modern form by Swami Satyananda Saraswati drawing on classical Tantric Nyasa, it restores depleted energy rapidly and gently dissolves deep mental and emotional fatigue.',
      mechanism:
        'During Yoga Nidra, EEG brainwaves shift smoothly downward from active beta through relaxed alpha and into deeply restorative theta (and occasionally brief delta waves), while listeners keep faint hearing awareness. Studies note significant drops in sympathetic stress tone, cortisol, and anxious rumination alongside refreshed dopamine restoration—explaining why modern neuroscience often studies its secular sister term "Non-Sleep Deep Rest (NSDR)."',
      practicalApplication: [
        'Stage 1 — Preparation & Settling: Lie comfortably flat in Shavasana with warm blanket, small knee bolster, dim light, and zero interruptions.',
        'Stage 2 — Sankalpa (Positive Resolution): Mentally repeat one brief, clear, present-tense heartfelt intention three times calmly (e.g., "I rest calmly and wake refreshed").',
        'Stage 3 — Rotation of Consciousness: Guide attention swiftly and effortlessly through named body parts (right hand thumb, fingers, palm, arm… left side… back… chest… face) without moving muscles.',
        'Stage 4 — Breath & Opposite Sensations: Notice soft natural breathing (optionally counting gently backward), then subtly feel opposite pairs (heaviness vs. lightness, warmth vs. coolness) building calm emotional flexibility.',
        'Stage 5 — Visualization, Closing Sankalpa & Gentle Return: Observe serene simple mental images, repeat your Sankalpa warmly three times, notice external room sounds, wiggle fingers softly, roll to one side, and rise calmly.',
      ],
      dailyIntegration: [
        'Use a 15- to 25-minute afternoon Yoga Nidra to recover cleanly from poor sleep or draining workdays without late-day caffeine.',
        'At bedtime, use a soothing Yoga Nidra audio letting yourself drift peacefully straight into natural sleep during the middle stages (skipping the waking return).',
        'Keep one consistent Sankalpa calmly for weeks until it feels naturally woven into daily choices.',
      ],
      safetyAndNotes: [
        'If experiencing unsettling trauma memories, dissociation, or panic during visualization stages, pause that cue calmly, keep eyes softly open in dim light, and stay anchored strictly to solid body/floor contact.',
        'Never play Yoga Nidra while driving or operating machinery.',
        'Always drape a warm blanket beforehand because deep stillness drops peripheral skin temperature noticeably.',
      ],
      reference:
        'Swami Satyananda Saraswati (Yoga Nidra); Classical Nyasa Tradition & Contemporary NSDR / Theta-State Rest Research.',
    },
    {
      num: 9,
      title: 'Evening Breathing Practices for Nighttime Calmness (Chandra Bhedana, Bhramari, Left-Nostril Breathing)',
      sanskritTerm: 'Chandra Bhedana, Bhramari & Ida-Channel Calming',
      duration: '15 min study',
      coreUnderstanding:
        'Just as warming sunrise breathing readies the body for daytime action, cooling lunar breathing quiets heart rate, mental speed, and emotional heat at dusk. Classical yoga emphasizes three gentle nighttime breathing gems: Left-Nostril Breathing (Ida dominance), Chandra Bhedana (inhaling left, exhaling right), and Bhramari (soft humming exhalation).',
      mechanism:
        'Traditional Hatha texts identify the left nostril pathway (Ida / Chandra Nadi) with cooling, soothing, moon-like relaxation. Modern nasal-cycle physiology notes correlations between unhurried left-nostril dominance, subtle parasympathetic shifts, lowered systolic blood pressure, and calmer sympathetic drive. Paired with Bhramari’s acoustic skull humming and gentle extended exhale, these methods signal safety swiftly across brainstem sleep centers.',
      practicalApplication: [
        'Left-Nostril Breathing (Chandra Nadi): Sit comfortably upright (or lie calmly on the RIGHT side gently—which naturally encourages left-nostril opening!). Gently block the right nostril with thumb and breathe softly in and out ONLY through the left nostril for 8–12 slow unhurried rounds.',
        'Chandra Bhedana: Gently close right nostril, inhale smoothly through the LEFT nostril; switch softly closing left nostril, exhale gently through the RIGHT nostril. Repeat 6–10 calm unhurried cycles with zero breath holding.',
        'Bhramari (Humming Bee): Inhale gently through both nostrils; close lips softly (jaw relaxed) and exhale with a low, soothing quiet hum ("mmmm") feeling comforting vibration soften eyes, temples, and thoughts. Repeat 6–9 quiet rounds.',
        'Transition to Sleep: Release hands completely, lie back comfortably beneath your blanket, and breathe softly through both open nostrils naturally.',
      ],
      dailyIntegration: [
        'Practice 5 minutes of Bhramari + Left-Nostril breathing seated on the edge of the bed right before turning out the lamp.',
        'Remember the simple natural tip: lying gently on your right side while reading or winding down often gently opens the cooling left nostril naturally.',
        'Keep the room cool, mouth closed gently, and shoulders dropped throughout.',
      ],
      safetyAndNotes: [
        'Never practice Chandra Bhedana on very cold mornings, with low blood pressure, severe sinus congestion, heavy mucous colds, or clinical depressive lethargy (it is deeply cooling and slowing).',
        'Avoid adding breath retentions (Kumbhaka) at bedtime—keep airflow smooth, soft, and completely unstrained.',
        'Keep Bhramari hum volume gentle and soothing so throat muscles never tire.',
      ],
      reference:
        'Hatha Yoga Pradipika (2.68 — Bhramari); Gheranda Samhita (5.64 — Chandra Bhedana); Nasal Cycle & Autonomic Balance Studies.',
    },
    {
      num: 10,
      title: 'Building a Healthy Sleep Routine with Yoga',
      sanskritTerm: 'Ratri Dinacharya (Sustainable Nightly Ritual)',
      duration: '15 min study',
      coreUnderstanding:
        'The secret to consistently deep sleep is rarely one magic posture—it is a gentle, predictable evening ritual (Ratri Dinacharya) repeated calmly most nights so the brain recognizes unmistakable cues: "Work is finished. Safety is here. Rest may begin." Over just 2 to 3 steady weeks, this conditioned yogic sequence replaces tossing and turning with smooth natural drowsiness.',
      mechanism:
        'Behavioral conditioning links repeated pre-sleep cues (dimmed lamps, herbal warmth, calm hip stretches, slow humming breath, cool pillow) directly with melatonin onset and descending parasympathetic tone. Removing erratic light spikes, heavy late meals, and stimulating screens prevents conflicting daytime alerts from confusing the brain’s biological clock.',
      practicalApplication: [
        '2–3 Hours Before Bed: Finish dinner calmly (light warm nourishing food), skip caffeine/heavy sugar, and step away from demanding work conflicts.',
        '60 Minutes Before Bed (Digital Sunset): Dim lamps warm and low, park phones/tablets outside the bedroom, and take a warm calming shower or foot wash.',
        '20 Minutes Before Bed (Yogic Wind-Down): Complete 10 minutes of gentle Bedtime Yoga (Child’s Pose, Forward Fold, Supine Twist, Legs-Up-the-Wall), 5 minutes of Left-Nostril or Bhramari breathing, and 3 lines of calm gratitude journaling.',
        'Lights Out: Rest comfortably beneath cool breathable sheets, whisper a peaceful Sankalpa or simple gratitude thought, and drift peacefully into soft unforced breath awareness.',
      ],
      dailyIntegration: [
        'Keep morning anchors sturdy too—consistent wake-up time, natural morning sunlight, gentle stretching, and hydration set up great sleep 16 hours later.',
        'Treat weekend sleep shifts lightly so Monday mornings feel crisp instead of jet-lagged.',
        'Keep a small backup "travel/busy-night 5-minute routine" (just Bhramari + resting Supine Breath) so continuity endures anywhere.',
      ],
      safetyAndNotes: [
        'Let go of rigid sleep perfectionism—chasing an exact sleep-tracker score often creates "orthosomnia" (anxiety about sleeping perfectly) that worsens insomnia itself.',
        'If sleeplessness persists most nights for several weeks despite steady gentle hygiene, consult a physician or sleep specialist to rule out sleep apnea, hormonal shifts, or chronic clinical insomnia.',
        'Adjust room temperatures, blankets, and pillows thoughtfully to honor seasonal comfort and spinal neutrality.',
      ],
      reference:
        'Ayurvedic Ratri Dinacharya; Evidence-Based Sleep Hygiene & Conditioning Principles; Integrated Yoga Sleep Protocol.',
    },
  ]),
};
