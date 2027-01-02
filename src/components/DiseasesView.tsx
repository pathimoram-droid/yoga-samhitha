import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Hand,
  HeartPulse,
  Search,
  Sparkles,
  UtensilsCrossed,
  Wind,
} from 'lucide-react';
import { LanguageCode, UI_STRINGS } from '../data/i18n';
import {
  HEALTH_CONDITION_CATEGORIES,
  HEALTH_CONDITIONS_15,
  HealthConditionCategoryId,
} from '../data/healthConditions15';
import {
  THERAPY_TABS,
  THERAPY_TOPICS,
  TherapyTabId,
  TherapyTopic,
  resolveTherapyContent,
} from '../data/therapyTopics';
import { pickList, pickText } from '../data/lifeStageData';
import { reapplyGoogleTranslate } from '../utils/googleTranslate';
import { TherapyDiagram } from './TherapyDiagrams';
import { PracticeAutoLink } from './PracticeAutoLink';

interface DiseasesViewProps {
  language: LanguageCode;
  initialDiseaseId?: string;
  onSelectDisease?: (diseaseId?: string) => void;
}

const LABELS = {
  backToAll: {
    en: '← Back to All 37 Topics',
    te: '← మొత్తం 37 అంశాలకు తిరిగి వెళ్ళండి',
    hi: '← सभी 37 विषयों पर वापस जाएँ',
  },
  searchTopics: {
    en: 'Search conditions, goals, or support...',
    te: 'సమస్యలు, లక్ష్యాలు లేదా సహాయక విభాగాలను శోధించండి...',
    hi: 'समस्याएँ, लक्ष्य या सहायक विधाएँ खोजें...',
  },
  step1: {
    en: 'Step 1 · Overview & Understanding',
    te: 'దశ 1 · విషయం & అవగాహన',
    hi: 'चरण 1 · विषय एवं समझ',
  },
  step2: {
    en: 'Step 2 · Pranayama / Breathwork',
    te: 'దశ 2 · ప్రాణాయామం',
    hi: 'चरण 2 · प्राणायाम / श्वसन',
  },
  step3: {
    en: 'Step 3 · Hasta Mudras',
    te: 'దశ 3 · ముద్రలు',
    hi: 'चरण 3 · हस्त मुद्राएँ',
  },
  step4: {
    en: 'Step 4 · Asanas / Core Practices',
    te: 'దశ 4 · ఆసనాలు / ముఖ్య అభ్యాసాలు',
    hi: 'चरण 4 · आसन / मुख्य अभ्यास',
  },
  step5: {
    en: 'Step 5 · Relaxation & Lifestyle Tips',
    te: 'దశ 5 · రిలాక్సేషన్ & జాగ్రత్తలు',
    hi: 'चरण 5 · विश्राम एवं जीवनशैली सुझाव',
  },
  what: { en: 'What', te: 'ఏమిటి', hi: 'क्या है' },
  why: { en: 'Why', te: 'ఎందుకు', hi: 'क्यों' },
  how: { en: 'How', te: 'ఎలా చేయాలి', hi: 'कैसे करें' },
  when: { en: 'When', te: 'ఎప్పుడు', hi: 'कब करें' },
  whoPrecautions: {
    en: 'Who Should Practice & Contraindications',
    te: 'ఎవరు సాధన చేయాలి & జాగ్రత్తలు',
    hi: 'किसे करना चाहिए एवं सावधानियाँ',
  },
  duration: { en: 'Duration', te: 'సమయం', hi: 'अवधि' },
  precautions: { en: 'Precautions', te: 'జాగ్రత్తలు', hi: 'सावधानियाँ' },
  relaxationHead: {
    en: 'Shavasana / Yoga Nidra',
    te: 'శవాసనం / యోగ నిద్ర',
    hi: 'शवासन / योग निद्रा',
  },
  dietRoutineHead: {
    en: 'Lifestyle & Diet Advice',
    te: 'ఆహారం & దినచర్య సూచనలు',
    hi: 'आहार एवं दैनिक दिनचर्या सुझाव',
  },
  completeBadge: {
    en: 'Complete 5-Step Guide',
    te: 'పూర్తి 5-దశల గైడ్',
    hi: 'पूर्ण 5-चरणीय गाइड',
  },
  openGuide: {
    en: 'Open 5-Step Guide',
    te: '5-దశల గైడ్ తెరవండి',
    hi: '5-चरणीय गाइड खोलें',
  },
  topicsWord: { en: 'topics', te: 'అంశాలు', hi: 'विषय' },
  estimatedBmi: { en: 'Estimated BMI', te: 'అంచనా BMI', hi: 'अनुमानित बीएमआई' },
  enterValid: {
    en: 'Enter valid values',
    te: 'సరైన విలువలు నమోదు చేయండి',
    hi: 'सही मान दर्ज करें',
  },
  readyNotice: {
    en: 'Structured 5-step template ready for batch content expansion.',
    te: 'తదుపరి విస్తృత సమాచారం కోసం 5-దశల ఆకృతి సిద్ధంగా ఉంది.',
    hi: 'विस्तृत सामग्री जोड़ने हेतु 5-चरणीय प्रारूप तैयार है।',
  },
};

function BmiCalculatorCard({ language }: { language: LanguageCode }) {
  const strings = UI_STRINGS[language];
  const [weightKg, setWeightKg] = useState('76');
  const [heightCm, setHeightCm] = useState('168');

  const bmiData = useMemo(() => {
    const w = parseFloat(weightKg);
    const hCm = parseFloat(heightCm);
    if (!Number.isFinite(w) || !Number.isFinite(hCm) || w <= 0 || hCm <= 0) {
      return null;
    }
    const hM = hCm / 100;
    const bmi = w / (hM * hM);
    let category = 'Normal Range';
    let toneClass = 'text-[#2E7D32]';

    if (bmi < 18.5) {
      category = 'Underweight';
      toneClass = 'text-[#B69228]';
    } else if (bmi < 25) {
      category = 'Normal Range';
      toneClass = 'text-[#2E7D32]';
    } else if (bmi < 30) {
      category = 'Overweight';
      toneClass = 'text-[#B69228]';
    } else {
      category = 'Obese Range';
      toneClass = 'text-[#3B1E14]';
    }

    return { value: bmi.toFixed(1), category, toneClass };
  }, [weightKg, heightCm]);

  return (
    <div className="glass-soft rounded-md p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-3">
        <Calculator className="w-5 h-5 text-[#14452F]" strokeWidth={1.75} />
        <h4 className="font-display text-2xl font-semibold text-[#14452F]">
          {strings.bmiTitle}
        </h4>
      </div>
      <p className="text-xs text-[#3B1E14]/75 mb-4">{strings.bmiNote}</p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
        <div>
          <label htmlFor="bmi-weight" className="block text-xs font-medium text-[#3B1E14] mb-1">
            {strings.bmiWeightLabel}
          </label>
          <input
            id="bmi-weight"
            type="number"
            min="20"
            max="250"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            className="w-full bg-white/90 border border-[#D4AF37]/50 rounded-md px-3 py-2 text-sm tabular-nums text-[#2A2018] focus:outline-none focus:border-[#14452F]"
          />
        </div>
        <div>
          <label htmlFor="bmi-height" className="block text-xs font-medium text-[#3B1E14] mb-1">
            {strings.bmiHeightLabel}
          </label>
          <input
            id="bmi-height"
            type="number"
            min="100"
            max="240"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
            className="w-full bg-white/90 border border-[#D4AF37]/50 rounded-md px-3 py-2 text-sm tabular-nums text-[#2A2018] focus:outline-none focus:border-[#14452F]"
          />
        </div>
        <div className="bg-white/90 border border-[#D4AF37]/40 rounded-md px-4 py-2">
          {bmiData ? (
            <div>
              <div className="text-xs text-[#3B1E14]/65">
                {pickText(LABELS.estimatedBmi, language)}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-2xl font-bold text-[#14452F] tabular-nums">
                  {bmiData.value}
                </span>
                <span className={`text-xs font-semibold ${bmiData.toneClass}`}>
                  {bmiData.category}
                </span>
              </div>
            </div>
          ) : (
            <div className="text-xs text-[#3B1E14]/60">
              {pickText(LABELS.enterValid, language)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function DiseasesView({
  language,
  initialDiseaseId,
  onSelectDisease,
}: DiseasesViewProps) {
  const strings = UI_STRINGS[language];

  const matchedInitialCondition = initialDiseaseId
    ? HEALTH_CONDITIONS_15.find((c) => c.id === initialDiseaseId)
    : undefined;
  const matchedInitialTopic =
    initialDiseaseId && !matchedInitialCondition
      ? THERAPY_TOPICS.find((t) => t.id === initialDiseaseId)
      : undefined;

  const [activeTabId, setActiveTabId] = useState<TherapyTabId>(
    matchedInitialTopic?.tab || 'conditions'
  );
  const [selectedTopicId, setSelectedTopicId] = useState<string | undefined>(
    matchedInitialTopic?.id
  );
  const [selectedConditionCat, setSelectedConditionCat] = useState<
    'all' | HealthConditionCategoryId
  >('all');
  const [expandedConditionId, setExpandedConditionId] = useState<string>(
    matchedInitialCondition?.id || HEALTH_CONDITIONS_15[0].id
  );
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (initialDiseaseId) {
      const cond = HEALTH_CONDITIONS_15.find((c) => c.id === initialDiseaseId);
      if (cond) {
        setActiveTabId('conditions');
        setSelectedTopicId(undefined);
        setSelectedConditionCat('all');
        setExpandedConditionId(cond.id);
        return;
      }
      const found = THERAPY_TOPICS.find((t) => t.id === initialDiseaseId);
      if (found) {
        setActiveTabId(found.tab);
        setSelectedTopicId(found.id);
        return;
      }
    }
    setSelectedTopicId(undefined);
  }, [initialDiseaseId]);

  useEffect(() => {
    reapplyGoogleTranslate();
  }, [activeTabId, selectedTopicId, selectedConditionCat, expandedConditionId, query]);

  const activeTopic = selectedTopicId
    ? THERAPY_TOPICS.find((t) => t.id === selectedTopicId)
    : undefined;

  const activeTabMeta = THERAPY_TABS.find((t) => t.id === activeTabId) || THERAPY_TABS[0];

  const tabCounts = useMemo(
    () => ({
      conditions: HEALTH_CONDITIONS_15.length,
      goals: THERAPY_TOPICS.filter((t) => t.tab === 'goals').length,
      allied: THERAPY_TOPICS.filter((t) => t.tab === 'allied').length,
    }),
    []
  );

  const filteredConditions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HEALTH_CONDITIONS_15.filter((cond) => {
      if (selectedConditionCat !== 'all' && cond.category !== selectedConditionCat) {
        return false;
      }
      if (!q) return true;
      return (
        cond.name.toLowerCase().includes(q) ||
        cond.categoryLabel.toLowerCase().includes(q) ||
        cond.therapeuticGoal.toLowerCase().includes(q) ||
        cond.usefulAsanas.toLowerCase().includes(q) ||
        cond.recommendedPranayama.toLowerCase().includes(q)
      );
    });
  }, [selectedConditionCat, query]);

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return THERAPY_TOPICS.filter((topic) => {
      if (topic.tab !== activeTabId) return false;
      if (!q) return true;
      return (
        topic.title.en.toLowerCase().includes(q) ||
        topic.title.te.toLowerCase().includes(q) ||
        topic.title.hi.toLowerCase().includes(q) ||
        topic.shortDesc.en.toLowerCase().includes(q)
      );
    });
  }, [activeTabId, query]);

  const openTopic = (topic: TherapyTopic) => {
    setActiveTabId(topic.tab);
    setSelectedTopicId(topic.id);
    onSelectDisease?.(topic.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeTopic = () => {
    setSelectedTopicId(undefined);
    onSelectDisease?.(undefined);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // =====================================================================
  // STANDARDIZED 5-STEP DETAIL VIEW WITH INLINE EDUCATIONAL SVG DIAGRAMS
  // =====================================================================
  if (activeTopic) {
    const content = resolveTherapyContent(activeTopic, language);
    const tabMeta = THERAPY_TABS.find((t) => t.id === activeTopic.tab) || THERAPY_TABS[0];
    const siblingTopics = THERAPY_TOPICS.filter((t) => t.tab === activeTopic.tab);

    return (
      <div className="space-y-8">
        <div className="border-b border-[#D4AF37]/45 pb-6 space-y-3">
          <button
            type="button"
            onClick={closeTopic}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#14452F] hover:text-[#2E7D32] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{pickText(LABELS.backToAll, language)}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#3B1E14]/75">
            <span>{pickText(tabMeta.label, language)}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              #{String(activeTopic.index).padStart(2, '0')} / {THERAPY_TOPICS.length}
            </span>
            {activeTopic.isComplete && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#2E7D32] font-semibold">
                  {pickText(LABELS.completeBadge, language)}
                </span>
              </>
            )}
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#14452F] leading-tight">
            {pickText(activeTopic.title, language)}
          </h2>
          {language !== 'en' && (
            <p className="text-sm text-[#3B1E14]/75">{activeTopic.title.en}</p>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <article className="lg:col-span-8 xl:col-span-9 space-y-6">
            {activeTopic.hasBmiCalculator && <BmiCalculatorCard language={language} />}

            {!activeTopic.isComplete && (
              <div className="glass-soft border-dashed border-[#D4AF37]/80 rounded-md px-5 py-3 text-xs text-[#3B1E14]">
                {pickText(LABELS.readyNotice, language)}
              </div>
            )}

            {/* STEP 1: Overview & Understanding */}
            <section className="glass-card rounded-md p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 border-b border-[#D4AF37]/30 pb-3">
                <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#14452F]">
                  {pickText(LABELS.step1, language)}
                </h3>
              </div>
              <p className="text-[15px] text-[#2A2018]/90 leading-[1.75]">
                <PracticeAutoLink text={pickText(content.step1Overview, language)} />
              </p>
            </section>

            {/* STEP 2: Pranayama / Breathwork */}
            <section className="glass-card rounded-md p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2 border-b border-[#D4AF37]/30 pb-3">
                <Wind className="w-5 h-5 text-[#2E7D32]" />
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#14452F]">
                  {pickText(LABELS.step2, language)}
                </h3>
              </div>

              <div className="space-y-5">
                {content.step2Pranayamas.map((item) => (
                  <div
                    key={item.name.en}
                    className="bg-white/80 border border-[#D4AF37]/35 rounded-md p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-start"
                  >
                    <div className="md:col-span-4">
                      <TherapyDiagram kind={item.diagram} label={pickText(item.name, language)} />
                    </div>
                    <div className="md:col-span-8 space-y-2.5 text-sm">
                      <h4 className="font-display text-2xl font-semibold text-[#14452F]">
                        <PracticeAutoLink text={pickText(item.name, language)} />
                      </h4>
                      <dl className="space-y-2">
                        <div>
                          <dt className="text-xs font-semibold text-[#3B1E14]">
                            {pickText(LABELS.what, language)}
                          </dt>
                          <dd className="text-[#2A2018]/85 leading-relaxed">
                            <PracticeAutoLink text={pickText(item.what, language)} />
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-[#14452F]">
                            {pickText(LABELS.why, language)}
                          </dt>
                          <dd className="text-[#2A2018]/85 leading-relaxed">
                            <PracticeAutoLink text={pickText(item.why, language)} />
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-[#14452F]">
                            {pickText(LABELS.how, language)}
                          </dt>
                          <dd className="text-[#2A2018]/85 leading-relaxed">
                            <PracticeAutoLink text={pickText(item.how, language)} />
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-[#14452F]">
                            {pickText(LABELS.when, language)}
                          </dt>
                          <dd className="text-[#2A2018]/85 leading-relaxed">
                            <PracticeAutoLink text={pickText(item.when, language)} />
                          </dd>
                        </div>
                        <div className="pt-1 border-t border-[#D4AF37]/20">
                          <dt className="text-xs font-semibold text-[#3B1E14]">
                            {pickText(LABELS.whoPrecautions, language)}
                          </dt>
                          <dd className="text-[#2A2018]/85 leading-relaxed">
                            <PracticeAutoLink text={pickText(item.whoAndPrecautions, language)} />
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                ))}
              </div>

              {content.step2ContraindicationNote && (
                <div className="bg-[#3B1E14]/[0.07] border border-[#3B1E14]/35 rounded-md p-4 flex items-start gap-2.5">
                  <AlertTriangle className="w-5 h-5 text-[#3B1E14] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm font-medium text-[#3B1E14] leading-relaxed">
                    <PracticeAutoLink text={pickText(content.step2ContraindicationNote, language)} />
                  </p>
                </div>
              )}
            </section>

            {/* STEP 3: Hasta Mudras */}
            <section className="glass-card rounded-md p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2 border-b border-[#D4AF37]/30 pb-3">
                <Hand className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#14452F]">
                  {pickText(LABELS.step3, language)}
                </h3>
              </div>

              <div className="space-y-5">
                {content.step3Mudras.map((mudra) => (
                  <div
                    key={mudra.name.en}
                    className="bg-white/80 border border-[#D4AF37]/35 rounded-md p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-start"
                  >
                    <div className="md:col-span-4">
                      <TherapyDiagram kind={mudra.diagram} label={pickText(mudra.name, language)} />
                    </div>
                    <div className="md:col-span-8 space-y-2.5 text-sm">
                      <h4 className="font-display text-2xl font-semibold text-[#14452F]">
                        <PracticeAutoLink text={pickText(mudra.name, language)} />
                      </h4>
                      <dl className="space-y-2">
                        <div>
                          <dt className="text-xs font-semibold text-[#3B1E14]">
                            {pickText(LABELS.what, language)}
                          </dt>
                          <dd className="text-[#2A2018]/85 leading-relaxed">
                            <PracticeAutoLink text={pickText(mudra.what, language)} />
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-[#14452F]">
                            {pickText(LABELS.why, language)}
                          </dt>
                          <dd className="text-[#2A2018]/85 leading-relaxed">
                            <PracticeAutoLink text={pickText(mudra.why, language)} />
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-[#14452F]">
                            {pickText(LABELS.how, language)}
                          </dt>
                          <dd className="text-[#2A2018]/85 leading-relaxed">
                            <PracticeAutoLink text={pickText(mudra.how, language)} />
                          </dd>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-[#D4AF37]/20">
                          <div>
                            <dt className="text-xs font-semibold text-[#14452F]">
                              {pickText(LABELS.duration, language)}
                            </dt>
                            <dd className="font-mono text-xs sm:text-sm text-[#14452F] font-medium">
                              {pickText(mudra.duration, language)}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold text-[#3B1E14]">
                              {pickText(LABELS.precautions, language)}
                            </dt>
                            <dd className="text-xs text-[#2A2018]/85 leading-relaxed">
                              <PracticeAutoLink text={pickText(mudra.precautions, language)} />
                            </dd>
                          </div>
                        </div>
                      </dl>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* STEP 4: Asanas / Core Practices */}
            <section className="glass-card rounded-md p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2 border-b border-[#D4AF37]/30 pb-3">
                <HeartPulse className="w-5 h-5 text-[#2E7D32]" />
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#14452F]">
                  {pickText(LABELS.step4, language)}
                </h3>
              </div>

              <div className="space-y-5">
                {content.step4Asanas.map((asana) => (
                  <div
                    key={asana.name.en}
                    className="bg-white/80 border border-[#D4AF37]/35 rounded-md p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-start"
                  >
                    <div className="md:col-span-4">
                      <TherapyDiagram kind={asana.diagram} label={pickText(asana.name, language)} />
                    </div>
                    <div className="md:col-span-8 space-y-2.5 text-sm">
                      <h4 className="font-display text-2xl font-semibold text-[#14452F]">
                        <PracticeAutoLink text={pickText(asana.name, language)} />
                      </h4>
                      <dl className="space-y-2">
                        <div>
                          <dt className="text-xs font-semibold text-[#3B1E14]">
                            {pickText(LABELS.what, language)}
                          </dt>
                          <dd className="text-[#2A2018]/85 leading-relaxed">
                            <PracticeAutoLink text={pickText(asana.what, language)} />
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-[#14452F]">
                            {pickText(LABELS.why, language)}
                          </dt>
                          <dd className="text-[#2A2018]/85 leading-relaxed">
                            <PracticeAutoLink text={pickText(asana.why, language)} />
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-[#14452F]">
                            {pickText(LABELS.how, language)}
                          </dt>
                          <dd className="text-[#2A2018]/85 leading-relaxed">
                            <PracticeAutoLink text={pickText(asana.how, language)} />
                          </dd>
                        </div>
                        {asana.when && (
                          <div>
                            <dt className="text-xs font-semibold text-[#14452F]">
                              {pickText(LABELS.when, language)}
                            </dt>
                            <dd className="text-[#2A2018]/85 leading-relaxed">
                              <PracticeAutoLink text={pickText(asana.when, language)} />
                            </dd>
                          </div>
                        )}
                        <div className="pt-1 border-t border-[#D4AF37]/20">
                          <dt className="text-xs font-semibold text-[#3B1E14]">
                            {pickText(LABELS.precautions, language)}
                          </dt>
                          <dd className="text-[#2A2018]/85 leading-relaxed">
                            <PracticeAutoLink text={pickText(asana.precautions, language)} />
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                ))}
              </div>

              {content.step4SafetyNote && (
                <div className="bg-[#3B1E14]/[0.07] border border-[#3B1E14]/35 rounded-md p-4 flex items-start gap-2.5">
                  <AlertTriangle className="w-5 h-5 text-[#3B1E14] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm font-medium text-[#3B1E14] leading-relaxed">
                    <PracticeAutoLink text={pickText(content.step4SafetyNote, language)} />
                  </p>
                </div>
              )}
            </section>

            {/* STEP 5: Relaxation & Lifestyle Tips */}
            <section className="glass-card rounded-md p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2 border-b border-[#D4AF37]/30 pb-3">
                <UtensilsCrossed className="w-5 h-5 text-[#D4AF37]" />
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#14452F]">
                  {pickText(LABELS.step5, language)}
                </h3>
              </div>

              <div className="bg-white/80 border border-[#D4AF37]/35 rounded-md p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                <div className="md:col-span-4">
                  <TherapyDiagram
                    kind="shavasana"
                    label={pickText(LABELS.relaxationHead, language)}
                  />
                </div>
                <div className="md:col-span-8 space-y-2">
                  <h4 className="font-display text-2xl font-semibold text-[#14452F]">
                    {pickText(LABELS.relaxationHead, language)}
                  </h4>
                  <p className="text-sm sm:text-[15px] text-[#2A2018]/90 leading-relaxed">
                    <PracticeAutoLink text={pickText(content.step5Relaxation, language)} />
                  </p>
                </div>
              </div>

              <div className="bg-[#14452F]/[0.05] border border-[#14452F]/20 rounded-md p-5">
                <h4 className="text-sm font-semibold text-[#14452F] mb-3 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D32]" />
                  <span>{pickText(LABELS.dietRoutineHead, language)}</span>
                </h4>
                <ul className="space-y-2 text-sm text-[#2A2018]/90 list-disc pl-5 leading-relaxed">
                  {pickList(content.step5LifestyleTips, language).map((tip) => (
                    <li key={tip}>
                      <PracticeAutoLink text={tip} />
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </article>

          {/* Sibling Topic Switcher */}
          <aside className="lg:col-span-4 xl:col-span-3 space-y-3">
            <div className="glass-card rounded-md overflow-hidden">
              <div className="bg-[#14452F] text-[#FAF8F2] px-4 py-3 text-sm font-semibold">
                {pickText(tabMeta.label, language)}
              </div>
              <div className="divide-y divide-[#D4AF37]/20 max-h-[680px] overflow-y-auto">
                {siblingTopics.map((topic) => {
                  const isCurrent = topic.id === activeTopic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => openTopic(topic)}
                      className={`w-full text-left px-4 py-2.5 text-xs sm:text-[13px] transition-colors flex items-baseline gap-2 cursor-pointer ${
                        isCurrent
                          ? 'bg-[#14452F]/10 text-[#14452F] font-semibold'
                          : 'text-[#2A2018] hover:bg-[#FAF8F2]/80'
                      }`}
                    >
                      <span className="font-mono text-[11px] text-[#3B1E14]/50 tabular-nums shrink-0">
                        {String(topic.index).padStart(2, '0')}
                      </span>
                      <span className="leading-snug flex-1">
                        {pickText(topic.title, language)}
                      </span>
                      {topic.isComplete && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2E7D32] shrink-0 self-center" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // =====================================================================
  // 3-TAB DIRECTORY VIEW (17 + 15 + 5 = 37 TOPICS)
  // =====================================================================
  return (
    <div className="space-y-8">
      <div className="border-b border-[#D4AF37]/60 pb-6 space-y-4">
        <div className="section-ribbon rounded-lg px-5 py-3.5 max-w-3xl">
          <p className="text-xs text-[#F6E3A1] mb-1">{strings.diseasesEyebrow}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF8F2] leading-tight [text-shadow:0_2px_6px_rgba(0,0,0,0.45)]">
            {strings.navDiseases}
          </h2>
          <p className="text-sm text-[#FAF8F2]/90 mt-1.5 max-w-2xl leading-relaxed">
            {strings.diseasesIntro}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2">
          {THERAPY_TABS.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTabId(tab.id);
                  setQuery('');
                }}
                className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#14452F] text-[#FAF8F2] border-[#14452F]'
                    : 'glass-card text-[#14452F] hover:bg-white/[0.94]'
                }`}
              >
                {pickText(tab.label, language)} ({tabCounts[tab.id]})
              </button>
            );
          })}
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
          <p className="text-xs sm:text-sm text-[#3B1E14]/80 max-w-2xl">
            {pickText(activeTabMeta.description, language)}
          </p>
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#14452F]/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={pickText(LABELS.searchTopics, language)}
              className="w-full glass-card rounded-md pl-9 pr-3 py-2 text-xs sm:text-sm text-[#2A2018] placeholder:text-[#3B1E14]/50 focus:outline-none focus:ring-1 focus:ring-[#14452F]/50"
            />
          </div>
        </div>
      </div>

      {activeTabId === 'conditions' ? (
        <div className="space-y-6">
          {/* Quick Category Filter Bar */}
          <div className="flex flex-wrap items-center gap-2">
            {HEALTH_CONDITION_CATEGORIES.map((cat) => {
              const isSelected = selectedConditionCat === cat.id;
              const count =
                cat.id === 'all'
                  ? HEALTH_CONDITIONS_15.length
                  : HEALTH_CONDITIONS_15.filter((c) => c.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedConditionCat(cat.id);
                    const firstMatch = HEALTH_CONDITIONS_15.find(
                      (c) => cat.id === 'all' || c.category === cat.id
                    );
                    if (firstMatch) setExpandedConditionId(firstMatch.id);
                  }}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#2E7D32] text-[#FAF8F2] border-[#2E7D32]'
                      : 'bg-white text-[#14452F] border-[#2E7D32]/30 hover:bg-[#14452F]/5'
                  }`}
                >
                  {cat.label} ({count})
                </button>
              );
            })}
          </div>

          {filteredConditions.length === 0 ? (
            <div className="glass-card rounded-md p-10 text-center text-sm text-[#3B1E14]/70">
              {strings.noDiseasesFound}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredConditions.map((cond) => {
                const isOpen = expandedConditionId === cond.id;
                const linkedTopic = THERAPY_TOPICS.find((t) => t.id === cond.id);
                return (
                  <article
                    key={cond.id}
                    className="glass-card rounded-md overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedConditionId(isOpen ? '' : cond.id)
                      }
                      className="w-full text-left px-6 py-5 hover:bg-[#FAF8F2] transition-colors flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <div>
                        <div className="text-xs text-[#3B1E14]/65 mb-0.5">
                          <span className="font-mono tabular-nums mr-2">
                            {String(cond.index).padStart(2, '0')}
                          </span>
                          <span>{cond.categoryLabel}</span>
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#14452F] leading-tight">
                          {cond.name}
                        </h3>
                        <p className="text-sm text-[#2A2018]/75 mt-0.5">
                          {cond.therapeuticGoal}
                        </p>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-[#14452F] shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-[#14452F] shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 pt-3 border-t border-[#D4AF37]/25 bg-[#FAF8F2]/50 space-y-4">
                        <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                          <div className="bg-white border border-[#2E7D32]/25 rounded-md p-3.5">
                            <dt className="text-xs font-semibold text-[#2E7D32] mb-1">
                              Therapeutic Goal
                            </dt>
                            <dd className="text-sm text-[#2A2018]/85 leading-relaxed">
                              {cond.therapeuticGoal}
                            </dd>
                          </div>
                          <div className="bg-white border border-[#D4AF37]/25 rounded-md p-3.5">
                            <dt className="text-xs font-semibold text-[#14452F] mb-1">
                              Useful Asanas
                            </dt>
                            <dd className="text-sm text-[#2A2018]/85 leading-relaxed">
                              <PracticeAutoLink text={cond.usefulAsanas} />
                            </dd>
                          </div>
                          <div className="bg-white border border-[#D4AF37]/25 rounded-md p-3.5">
                            <dt className="text-xs font-semibold text-[#14452F] mb-1">
                              Recommended Pranayama
                            </dt>
                            <dd className="text-sm text-[#2A2018]/85 leading-relaxed">
                              <PracticeAutoLink text={cond.recommendedPranayama} />
                            </dd>
                          </div>
                          <div className="bg-white border border-[#2E7D32]/25 rounded-md p-3.5 md:col-span-1 lg:col-span-1">
                            <dt className="text-xs font-semibold text-[#2E7D32] mb-1">
                              Key Benefits
                            </dt>
                            <dd className="text-sm text-[#2A2018]/85 leading-relaxed">
                              <PracticeAutoLink text={cond.keyBenefits} />
                            </dd>
                          </div>
                          <div className="bg-white border border-[#3B1E14]/25 rounded-md p-3.5 md:col-span-1 lg:col-span-2">
                            <dt className="text-xs font-semibold text-[#3B1E14] mb-1 flex items-center gap-1.5">
                              <AlertTriangle className="w-3.5 h-3.5 text-[#3B1E14] shrink-0" />
                              <span>Safety Precautions / Contraindications</span>
                            </dt>
                            <dd className="text-sm text-[#2A2018]/85 leading-relaxed">
                              <PracticeAutoLink text={cond.safetyPrecautions} />
                            </dd>
                          </div>
                        </dl>

                        {linkedTopic && (
                          <div className="flex justify-end pt-1">
                            <button
                              type="button"
                              onClick={() => openTopic(linkedTopic)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14452F] hover:text-[#2E7D32] transition-colors cursor-pointer"
                            >
                              <span>{pickText(LABELS.openGuide, language)}</span>
                              <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          <div className="text-xs text-[#3B1E14]/65 text-right tabular-nums">
            {filteredConditions.length} / {HEALTH_CONDITIONS_15.length} conditions
          </div>
        </div>
      ) : (
        <>
          {filteredTopics.length === 0 ? (
            <div className="glass-card rounded-md p-10 text-center text-sm text-[#3B1E14]/70">
              {strings.noDiseasesFound}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredTopics.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => openTopic(topic)}
                  className="text-left glass-card hover:border-[#14452F]/50 rounded-md p-5 flex flex-col gap-2.5 transition-colors group cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-[#3B1E14]/55 tabular-nums">
                      {String(topic.index).padStart(2, '0')}
                    </span>
                    {topic.isComplete ? (
                      <span className="inline-flex items-center gap-1 text-[#2E7D32] font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {pickText(LABELS.completeBadge, language)}
                      </span>
                    ) : topic.hasBmiCalculator ? (
                      <span className="inline-flex items-center gap-1 text-[#14452F] font-medium">
                        <Calculator className="w-3.5 h-3.5 text-[#D4AF37]" />
                        BMI
                      </span>
                    ) : null}
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#14452F] leading-snug group-hover:text-[#2E7D32] transition-colors">
                    {pickText(topic.title, language)}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#2A2018]/80 leading-relaxed flex-1">
                    {pickText(topic.shortDesc, language)}
                  </p>

                  <div className="pt-2 flex items-center justify-between text-xs font-semibold text-[#14452F] border-t border-[#D4AF37]/25 mt-1">
                    <span>{pickText(LABELS.openGuide, language)}</span>
                    <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          )}

          <div className="text-xs text-[#3B1E14]/65 text-right tabular-nums">
            {filteredTopics.length} / {tabCounts[activeTabId]} {pickText(LABELS.topicsWord, language)}
          </div>
        </>
      )}
    </div>
  );
}
