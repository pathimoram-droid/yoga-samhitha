import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Hand,
  Heart,
  Mail,
  PersonStanding,
  Wind,
} from 'lucide-react';
import { LanguageCode, UI_STRINGS } from '../data/i18n';
import {
  LifeStageGender,
  findLifeStage,
  getLifeStagesByGender,
  pickText,
} from '../data/lifeStageData';
import {
  LIFE_STAGES_CMS,
  LifeStagePractice,
  LifeStageStep,
  findLifeStageCms,
} from '../data/lifeStageGuide';
import { PracticeAutoLink } from './PracticeAutoLink';

interface LifeStageViewProps {
  language: LanguageCode;
  gender?: LifeStageGender;
  stageId?: string;
  onSelectStage: (gender?: LifeStageGender, stageId?: string) => void;
}

const STEP_LABELS: Record<
  LanguageCode,
  {
    dailyTarget: string;
    whyHeading: string;
    startHeading: string;
    safeModificationsHeading: string;
    cautionsHeading: string;
    benefitLabel: string;
    modificationLabel: string;
    cautionLabel: string;
    disclaimerLabel: string;
    contactNote: string;
    stepShort: [string, string, string, string, string];
  }
> = {
  en: {
    dailyTarget: 'Daily target',
    whyHeading: 'Why for this stage',
    startHeading: 'How to start on Day 1',
    safeModificationsHeading: 'Safe Modifications',
    cautionsHeading: 'Safety Boundaries',
    benefitLabel: 'Benefit',
    modificationLabel: 'Beginner / Support Modification',
    cautionLabel: 'Caution',
    disclaimerLabel: 'Disclaimer',
    contactNote: 'Curriculum inquiries',
    stepShort: ['Overview', 'Pranayama', 'Mudras', 'Asanas', 'Relaxation'],
  },
  te: {
    dailyTarget: 'రోజువారీ సమయం',
    whyHeading: 'ఈ దశకు ఎందుకు ముఖ్యం',
    startHeading: 'మొదటి రోజు ఎలా ప్రారంభించాలి',
    safeModificationsHeading: 'సురక్షిత మార్పులు',
    cautionsHeading: 'భద్రతా పరిమితులు',
    benefitLabel: 'ప్రయోజనం',
    modificationLabel: 'సులభ మార్పు / మద్దతు',
    cautionLabel: 'జాగ్రత్త',
    disclaimerLabel: 'ముఖ్య గమనిక',
    contactNote: 'సంప్రదింపు ఇమెయిల్',
    stepShort: ['అవలోకనం', 'ప్రాణాయామం', 'ముద్రలు', 'ఆసనాలు', 'విశ్రాంతి'],
  },
  hi: {
    dailyTarget: 'दैनिक समय',
    whyHeading: 'इस चरण के लिए क्यों आवश्यक',
    startHeading: 'पहले दिन कैसे शुरू करें',
    safeModificationsHeading: 'सुरक्षित रूपांतरण',
    cautionsHeading: 'सुरक्षा सीमाएँ',
    benefitLabel: 'लाभ',
    modificationLabel: 'सरल रूपांतरण / सहारा',
    cautionLabel: 'सावधानी',
    disclaimerLabel: 'अस्वीकरण',
    contactNote: 'संपर्क ईमेल',
    stepShort: ['परिचय', 'प्राणायाम', 'मुद्राएँ', 'आसन', 'विश्राम'],
  },
};

function PracticeCard({
  practice,
  index,
  labels,
}: {
  practice: LifeStagePractice;
  index: number;
  labels: (typeof STEP_LABELS)['en'];
}) {
  return (
    <div className="bg-[#FAF8F2]/90 border border-[#D4AF37]/30 rounded-md p-4 sm:p-5 space-y-3">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="min-w-0">
          <span className="font-mono text-[11px] font-medium text-[#3B1E14]/65 mr-2 tabular-nums">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h4 className="inline font-display text-xl font-semibold text-[#14452F] leading-snug">
            <PracticeAutoLink text={practice.name} />
          </h4>
          {practice.sanskritOrTelugu && (
            <p className="text-xs text-[#3B1E14]/70 mt-0.5">{practice.sanskritOrTelugu}</p>
          )}
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-mono text-[#14452F] tabular-nums shrink-0">
          <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
          {practice.duration}
        </span>
      </div>

      <dl className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3 border-t border-[#D4AF37]/20 text-xs sm:text-[13px] leading-relaxed">
        <div>
          <dt className="font-semibold text-[#14452F] mb-0.5">{labels.benefitLabel}</dt>
          <dd className="text-[#2A2018]/85">
            <PracticeAutoLink text={practice.benefit} />
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-[#2E7D32] mb-0.5">{labels.modificationLabel}</dt>
          <dd className="text-[#2A2018]/85">
            <PracticeAutoLink text={practice.modification} />
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-[#3B1E14] mb-0.5">{labels.cautionLabel}</dt>
          <dd className="text-[#2A2018]/85">
            <PracticeAutoLink text={practice.caution} />
          </dd>
        </div>
      </dl>
    </div>
  );
}

function StepSection({
  id,
  step,
  icon,
  labels,
}: {
  id: string;
  step: LifeStageStep;
  icon: React.ReactNode;
  labels: (typeof STEP_LABELS)['en'];
}) {
  return (
    <section id={id} className="glass-card rounded-md p-6 sm:p-7 space-y-5 scroll-mt-44">
      <div className="border-b border-[#D4AF37]/30 pb-3">
        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#14452F] flex items-center gap-2.5">
          {icon}
          <span>{step.heading}</span>
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm leading-relaxed">
        <div className="bg-white/70 border border-[#D4AF37]/25 rounded-md p-4">
          <p className="text-xs font-semibold text-[#14452F] mb-1">{labels.whyHeading}</p>
          <p className="text-[#2A2018]/85">
            <PracticeAutoLink text={step.whyForThisStage} />
          </p>
        </div>
        <div className="bg-[#F3EFE4]/80 border border-[#D4AF37]/30 rounded-md p-4">
          <p className="text-xs font-semibold text-[#3B1E14] mb-1">{labels.startHeading}</p>
          <p className="text-[#2A2018]/85">
            <PracticeAutoLink text={step.howToStart} />
          </p>
        </div>
      </div>

      {(step.safeModifications.length > 0 || step.cautions.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          {step.safeModifications.length > 0 && (
            <div className="bg-white/60 border border-[#2E7D32]/25 rounded-md p-4 space-y-2">
              <h4 className="text-sm font-semibold text-[#2E7D32]">
                {labels.safeModificationsHeading}
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#2A2018]/85 leading-relaxed list-disc pl-4">
                {step.safeModifications.map((item) => (
                  <li key={item}>
                    <PracticeAutoLink text={item} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {step.cautions.length > 0 && (
            <div className="bg-[#FAF8F2] border border-[#3B1E14]/20 rounded-md p-4 space-y-2">
              <h4 className="text-sm font-semibold text-[#3B1E14] flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-[#3B1E14] shrink-0" />
                <span>{labels.cautionsHeading}</span>
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#2A2018]/90 leading-relaxed list-disc pl-4">
                {step.cautions.map((item) => (
                  <li key={item}>
                    <PracticeAutoLink text={item} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {step.practices.length > 0 && (
        <div className="space-y-3">
          {step.practices.map((practice, idx) => (
            <PracticeCard
              key={`${id}-${practice.name}-${idx}`}
              practice={practice}
              index={idx}
              labels={labels}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export function LifeStageView({
  language,
  gender,
  stageId,
  onSelectStage,
}: LifeStageViewProps) {
  const strings = UI_STRINGS[language];
  const labels = STEP_LABELS[language];
  const activeStage = findLifeStage(gender, stageId);
  const activeCms = findLifeStageCms(gender, stageId);
  const maleStages = getLifeStagesByGender('male');
  const femaleStages = getLifeStagesByGender('female');

  if (activeStage && activeCms) {
    const siblingStages = getLifeStagesByGender(activeStage.gender);
    const stepAnchors = [
      { id: 'step-overview', label: `1. ${labels.stepShort[0]}` },
      { id: 'step-pranayama', label: `2. ${labels.stepShort[1]}` },
      { id: 'step-mudras', label: `3. ${labels.stepShort[2]}` },
      { id: 'step-asanas', label: `4. ${labels.stepShort[3]}` },
      { id: 'step-relaxation', label: `5. ${labels.stepShort[4]}` },
    ];

    const jumpToStep = (anchorId: string) => {
      document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
      <div className="space-y-8">
        <div className="border-b border-[#D4AF37]/60 pb-6">
          <div className="section-ribbon rounded-lg px-5 py-4 space-y-2.5 max-w-3xl">
            <button
              type="button"
              onClick={() => onSelectStage(undefined, undefined)}
              className="text-xs font-medium text-[#F6E3A1] hover:text-white transition-colors cursor-pointer"
            >
              {strings.backToOverview}
            </button>

            <p className="text-xs text-[#F6E3A1]/90 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{activeStage.gender === 'male' ? strings.maleLabel : strings.femaleLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{activeCms.ageGroup}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-mono tabular-nums text-[#FAF8F2]">
                <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                {labels.dailyTarget}: {activeCms.dailyDurationMin} min
              </span>
            </p>

            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF8F2] leading-tight [text-shadow:0_2px_6px_rgba(0,0,0,0.45)]">
              {language === 'te' ? activeCms.titleTe : activeCms.titleEn}
            </h2>
            <p className="text-sm font-medium text-[#F6E3A1]">
              {language === 'te' ? activeCms.titleEn : activeCms.titleTe}
            </p>
            <p className="text-sm sm:text-[15px] text-[#FAF8F2]/92 max-w-3xl leading-relaxed">
              {language === 'te' ? activeCms.heroHookTe : activeCms.heroHookEn}
            </p>
            <p className="text-xs sm:text-sm text-[#FAF8F2]/80 max-w-3xl leading-relaxed">
              {language === 'te' ? activeCms.heroHookEn : activeCms.heroHookTe}
            </p>
          </div>

          {/* 5-Step Quick Jump Nav */}
          <nav
            aria-label="5-Step Life Stage Guide"
            className="flex flex-wrap items-center gap-2 pt-3"
          >
            {stepAnchors.map((anchor) => (
              <button
                key={anchor.id}
                type="button"
                onClick={() => jumpToStep(anchor.id)}
                className="px-3 py-1.5 text-xs font-medium rounded-md border border-[#D4AF37]/45 bg-white/80 text-[#14452F] hover:bg-[#14452F] hover:text-[#FAF8F2] hover:border-[#14452F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {anchor.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main 5-Step Guided Content */}
          <article className="lg:col-span-8 space-y-6">
            {/* Step 1: Overview & Understanding */}
            <StepSection
              id="step-overview"
              step={activeCms.steps.overview}
              icon={<CheckCircle2 className="w-6 h-6 text-[#2E7D32] shrink-0" />}
              labels={labels}
            />

            {/* Step 2: Pranayama */}
            <StepSection
              id="step-pranayama"
              step={activeCms.steps.pranayama}
              icon={<Wind className="w-6 h-6 text-[#D4AF37] shrink-0" />}
              labels={labels}
            />

            {/* Step 3: Mudras */}
            <StepSection
              id="step-mudras"
              step={activeCms.steps.mudras}
              icon={<Hand className="w-6 h-6 text-[#2E7D32] shrink-0" />}
              labels={labels}
            />

            {/* Step 4: Asanas */}
            <StepSection
              id="step-asanas"
              step={activeCms.steps.asanas}
              icon={<PersonStanding className="w-6 h-6 text-[#14452F] shrink-0" />}
              labels={labels}
            />

            {/* Step 5: Relaxation */}
            <StepSection
              id="step-relaxation"
              step={activeCms.steps.relaxation}
              icon={<Heart className="w-6 h-6 text-[#D4AF37] shrink-0" />}
              labels={labels}
            />

            <div className="bg-[#F3EFE4]/85 border border-dashed border-[#D4AF37] rounded-md px-5 py-4 text-xs sm:text-sm text-[#3B1E14] flex flex-wrap items-center justify-between gap-2">
              <span>
                <strong className="font-semibold text-[#14452F]">{labels.disclaimerLabel}: </strong>
                {activeCms.disclaimer}
              </span>
              <a
                href={`mailto:${LIFE_STAGES_CMS.contactEmail}`}
                className="inline-flex items-center gap-1.5 font-medium text-[#14452F] hover:text-[#2E7D32] whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>
                  {labels.contactNote}: {LIFE_STAGES_CMS.contactEmail}
                </span>
              </a>
            </div>
          </article>

          {/* Right Quick Switcher */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="glass-card rounded-md overflow-hidden lg:sticky lg:top-[168px]">
              <div className="bg-[#14452F] text-[#FAF8F2] px-4 py-3 text-sm font-semibold">
                {activeStage.gender === 'male' ? strings.maleLabel : strings.femaleLabel}
              </div>
              <div className="divide-y divide-[#D4AF37]/25">
                {siblingStages.map((stage) => {
                  const isActive = stage.id === activeStage.id;
                  return (
                    <button
                      key={`${stage.gender}-${stage.id}`}
                      type="button"
                      onClick={() => onSelectStage(stage.gender, stage.id)}
                      className={`w-full text-left px-4 py-3 text-sm transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                        isActive
                          ? 'bg-[#F3EFE4] text-[#14452F] font-semibold'
                          : 'text-[#2A2018] hover:bg-[#FAF8F2]'
                      }`}
                    >
                      <span>{pickText(stage.shortTitle, language)}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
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

  // Overview Directory: Male & Female columns
  return (
    <div className="space-y-10">
      <div className="border-b border-[#D4AF37]/60 pb-6">
        <div className="section-ribbon rounded-lg px-5 py-3.5 max-w-3xl">
          <p className="text-xs text-[#F6E3A1] mb-1">{strings.lifeStageEyebrow}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF8F2] leading-tight [text-shadow:0_2px_6px_rgba(0,0,0,0.45)]">
            {strings.lifeStageTitle}
          </h2>
          <p className="text-sm text-[#FAF8F2]/90 mt-1.5 max-w-3xl leading-relaxed">
            {strings.lifeStageIntro}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Male Section */}
        <section className="space-y-4">
          <div className="section-ribbon rounded-md px-4 py-2 flex items-baseline justify-between">
            <h3 className="font-display text-3xl font-semibold text-[#FAF8F2]">
              {strings.maleLabel}
            </h3>
            <span className="text-xs text-[#F6E3A1] font-mono tabular-nums">
              {maleStages.length}
            </span>
          </div>
          <div className="space-y-3">
            {maleStages.map((stage) => {
              const cms = findLifeStageCms('male', stage.id);
              return (
                <button
                  key={`male-${stage.id}`}
                  type="button"
                  onClick={() => onSelectStage('male', stage.id)}
                  className="w-full text-left glass-card hover:border-[#14452F]/50 rounded-md p-5 transition-colors group cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-medium text-[#3B1E14]/65 mb-0.5">
                        {pickText(stage.ageLabel, language)}
                        {cms ? ` · ${cms.dailyDurationMin} min` : ''}
                      </p>
                      <h4 className="font-display text-2xl font-semibold text-[#14452F] group-hover:text-[#2E7D32] transition-colors">
                        {pickText(stage.shortTitle, language)}
                      </h4>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                  </div>
                  <p className="text-xs sm:text-sm text-[#2A2018]/80 mt-2 leading-relaxed">
                    {pickText(stage.summary, language)}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Female Section */}
        <section className="space-y-4">
          <div className="section-ribbon rounded-md px-4 py-2 flex items-baseline justify-between">
            <h3 className="font-display text-3xl font-semibold text-[#FAF8F2]">
              {strings.femaleLabel}
            </h3>
            <span className="text-xs text-[#F6E3A1] font-mono tabular-nums">
              {femaleStages.length}
            </span>
          </div>
          <div className="space-y-3">
            {femaleStages.map((stage) => {
              const cms = findLifeStageCms('female', stage.id);
              return (
                <button
                  key={`female-${stage.id}`}
                  type="button"
                  onClick={() => onSelectStage('female', stage.id)}
                  className="w-full text-left glass-card hover:border-[#14452F]/50 rounded-md p-5 transition-colors group cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-medium text-[#3B1E14]/65 mb-0.5">
                        {pickText(stage.ageLabel, language)}
                        {cms ? ` · ${cms.dailyDurationMin} min` : ''}
                      </p>
                      <h4 className="font-display text-2xl font-semibold text-[#14452F] group-hover:text-[#2E7D32] transition-colors">
                        {pickText(stage.shortTitle, language)}
                      </h4>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                  </div>
                  <p className="text-xs sm:text-sm text-[#2A2018]/80 mt-2 leading-relaxed">
                    {pickText(stage.summary, language)}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
