import { AlertTriangle, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { LanguageCode, UI_STRINGS } from '../data/i18n';
import {
  LifeStageGender,
  findLifeStage,
  getLifeStagesByGender,
  pickList,
  pickText,
} from '../data/lifeStageData';

interface LifeStageViewProps {
  language: LanguageCode;
  gender?: LifeStageGender;
  stageId?: string;
  onSelectStage: (gender?: LifeStageGender, stageId?: string) => void;
}

export function LifeStageView({
  language,
  gender,
  stageId,
  onSelectStage,
}: LifeStageViewProps) {
  const strings = UI_STRINGS[language];
  const activeStage = findLifeStage(gender, stageId);
  const maleStages = getLifeStagesByGender('male');
  const femaleStages = getLifeStagesByGender('female');

  if (activeStage) {
    const siblingStages = getLifeStagesByGender(activeStage.gender);
    return (
      <div className="space-y-8">
        <div className="border-b border-[#D4AF37]/45 pb-6 space-y-3">
          <button
            type="button"
            onClick={() => onSelectStage(undefined, undefined)}
            className="text-xs font-medium text-[#14452F] hover:text-[#2E7D32] transition-colors cursor-pointer"
          >
            {strings.backToOverview}
          </button>
          <p className="text-xs text-[#3B1E14]/70">
            {activeStage.gender === 'male' ? strings.maleLabel : strings.femaleLabel} ·{' '}
            {pickText(activeStage.ageLabel, language)}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F]">
            {pickText(activeStage.title, language)}
          </h2>
          <p className="text-sm sm:text-[15px] text-[#2A2018]/85 max-w-3xl leading-relaxed">
            {pickText(activeStage.summary, language)}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Stage Detail */}
          <article className="lg:col-span-8 space-y-6">
            <section className="bg-white border border-[#D4AF37]/40 rounded-md p-6">
              <h3 className="font-display text-2xl font-semibold text-[#14452F] mb-3.5 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#2E7D32]" />
                <span>{strings.focusAreasHeading}</span>
              </h3>
              <ul className="space-y-2.5 text-sm text-[#2A2018]/85 leading-relaxed list-disc pl-5">
                {pickList(activeStage.focusAreas, language).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="bg-[#FAF8F2] border border-[#D4AF37]/40 rounded-md p-6">
              <h3 className="font-display text-2xl font-semibold text-[#14452F] mb-3.5 flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#D4AF37]" />
                <span>{strings.plannedSectionsHeading}</span>
              </h3>
              <ol className="space-y-2.5 text-sm text-[#2A2018]/85 leading-relaxed">
                {pickList(activeStage.plannedSections, language).map((item, idx) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-medium text-[#14452F] bg-white border border-[#D4AF37]/40 rounded px-2 py-0.5 tabular-nums shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="bg-white border border-[#3B1E14]/25 rounded-md p-6">
              <h3 className="font-display text-2xl font-semibold text-[#3B1E14] mb-2.5 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-[#3B1E14]" />
                <span>{strings.safetyGuidelinesHeading}</span>
              </h3>
              <p className="text-sm text-[#2A2018]/90 leading-relaxed">
                {pickText(activeStage.safetyNote, language)}
              </p>
            </section>

            <div className="bg-[#F3EFE4] border border-dashed border-[#D4AF37] rounded-md px-5 py-4 text-xs sm:text-sm text-[#3B1E14] leading-relaxed">
              <strong className="block font-semibold mb-1">{strings.contentStatusLabel}</strong>
              {pickText(activeStage.placeholderNote, language)}
            </div>
          </article>

          {/* Right Quick Switcher */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-white border border-[#D4AF37]/40 rounded-md overflow-hidden">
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
      <div className="border-b border-[#D4AF37]/45 pb-6">
        <p className="text-xs text-[#3B1E14]/65 mb-1">{strings.lifeStageEyebrow}</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F]">
          {strings.lifeStageTitle}
        </h2>
        <p className="text-sm text-[#2A2018]/80 mt-2 max-w-3xl leading-relaxed">
          {strings.lifeStageIntro}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Male Section */}
        <section className="space-y-4">
          <div className="border-b-2 border-[#14452F] pb-2 flex items-baseline justify-between">
            <h3 className="font-display text-3xl font-semibold text-[#14452F]">
              {strings.maleLabel}
            </h3>
            <span className="text-xs text-[#3B1E14]/65 font-mono tabular-nums">
              {maleStages.length}
            </span>
          </div>
          <div className="space-y-3">
            {maleStages.map((stage) => (
              <button
                key={`male-${stage.id}`}
                type="button"
                onClick={() => onSelectStage('male', stage.id)}
                className="w-full text-left bg-white border border-[#D4AF37]/40 hover:border-[#14452F] rounded-md p-5 transition-colors group cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-medium text-[#3B1E14]/65 mb-0.5">
                      {pickText(stage.ageLabel, language)}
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
            ))}
          </div>
        </section>

        {/* Female Section */}
        <section className="space-y-4">
          <div className="border-b-2 border-[#D4AF37] pb-2 flex items-baseline justify-between">
            <h3 className="font-display text-3xl font-semibold text-[#14452F]">
              {strings.femaleLabel}
            </h3>
            <span className="text-xs text-[#3B1E14]/65 font-mono tabular-nums">
              {femaleStages.length}
            </span>
          </div>
          <div className="space-y-3">
            {femaleStages.map((stage) => (
              <button
                key={`female-${stage.id}`}
                type="button"
                onClick={() => onSelectStage('female', stage.id)}
                className="w-full text-left bg-white border border-[#D4AF37]/40 hover:border-[#14452F] rounded-md p-5 transition-colors group cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-medium text-[#3B1E14]/65 mb-0.5">
                      {pickText(stage.ageLabel, language)}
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
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
