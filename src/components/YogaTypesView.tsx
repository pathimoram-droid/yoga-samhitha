import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  YOGA_TYPE_TABS,
  YOGA_TYPES_DATA,
  YogaTypeCategory,
} from '../data/excelYogaTypesData';
import { LanguageCode, UI_STRINGS } from '../data/i18n';
import {
  YOGA_TYPE_NAME_TRANSLATIONS,
  YOGA_TYPE_TAB_TRANSLATIONS,
  pickBi,
} from '../data/translations/contentTranslations';

interface YogaTypesViewProps {
  language: LanguageCode;
  initialCategory?: YogaTypeCategory;
  initialTypeId?: string;
}

export function YogaTypesView({
  language,
  initialCategory,
  initialTypeId,
}: YogaTypesViewProps) {
  const strings = UI_STRINGS[language];
  const [activeCategory, setActiveCategory] = useState<YogaTypeCategory>(
    initialCategory || 'paths'
  );
  const [expandedId, setExpandedId] = useState<string>('');

  useEffect(() => {
    if (initialCategory) {
      setActiveCategory(initialCategory);
    }
  }, [initialCategory]);

  const items = YOGA_TYPES_DATA.filter((entry) => entry.category === activeCategory);

  useEffect(() => {
    if (initialTypeId && items.some((i) => i.id === initialTypeId)) {
      setExpandedId(initialTypeId);
    } else if (items.length > 0) {
      setExpandedId(items[0].id);
    }
  }, [activeCategory, initialTypeId]);

  const activeTabInfo =
    YOGA_TYPE_TABS.find((t) => t.id === activeCategory) || YOGA_TYPE_TABS[0];

  return (
    <div className="space-y-8">
      <div className="border-b border-[#D4AF37]/45 pb-6">
        <p className="text-xs text-[#3B1E14]/65 mb-1">
          {strings.typesEyebrow}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F]">
          {strings.navTypes}
        </h2>
        <p className="text-sm text-[#2A2018]/80 mt-2 max-w-2xl">
          {strings.typesIntro}
        </p>

        {/* 4 Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 mt-6">
          {YOGA_TYPE_TABS.map((tab) => {
            const isActive = tab.id === activeCategory;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#14452F] text-[#FAF8F2] border-[#14452F]'
                    : 'glass-card text-[#14452F] hover:bg-white/[0.94]'
                }`}
              >
                {pickBi(YOGA_TYPE_TAB_TRANSLATIONS[tab.id]?.label, tab.label, language)} ({tab.count})
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-sm text-[#3B1E14]/80 bg-[#F3EFE4] border border-[#D4AF37]/35 rounded-md px-5 py-3">
        <strong className="text-[#14452F]">
          {pickBi(YOGA_TYPE_TAB_TRANSLATIONS[activeTabInfo.id]?.label, activeTabInfo.label, language)}:
        </strong>{' '}
        {pickBi(YOGA_TYPE_TAB_TRANSLATIONS[activeTabInfo.id]?.description, activeTabInfo.description, language)}
      </p>

      {/* Expandable 15-Point Master Breakdowns */}
      <div className="space-y-4">
        {items.map((entry, idx) => {
          const isOpen = expandedId === entry.id;
          return (
            <article
              key={entry.id}
              className="glass-card rounded-md overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? '' : entry.id)}
                className="w-full text-left px-6 py-5 hover:bg-[#FAF8F2] transition-colors flex items-center justify-between gap-4 cursor-pointer"
              >
                <div>
                  <div className="text-xs text-[#3B1E14]/65 mb-0.5">
                    <span className="font-mono tabular-nums mr-2">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{entry.sanskritName}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#14452F] leading-tight">
                    {pickBi(YOGA_TYPE_NAME_TRANSLATIONS[entry.id], entry.name, language)}
                  </h3>
                  <p className="text-sm text-[#2A2018]/75 mt-0.5">{entry.tagline}</p>
                </div>
                {isOpen ? (
                  <ChevronUp className="w-5 h-5 text-[#14452F] shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[#14452F] shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="px-6 pb-7 pt-2 border-t border-[#D4AF37]/25 bg-[#FAF8F2]/50 space-y-6">
                  {entry.keyImportance && entry.coreTechniques ? (
                    <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                      {[
                        { label: '01. Meaning', value: entry.meaning },
                        { label: '02. What It Is', value: entry.what },
                        { label: '03. Why Practice', value: entry.why },
                        { label: '04. How It Works', value: entry.how },
                        { label: '05. Who Is It For', value: entry.whoShouldDo },
                        { label: '06. When to Practice', value: entry.when },
                        { label: '07. Where to Practice', value: entry.where },
                        { label: '08. Goal / Purpose', value: entry.goalPurpose },
                        { label: '09. Key Importance', value: entry.keyImportance },
                        { label: '10. Main Benefits', value: entry.mainBenefitsText || entry.benefits.join(' ') },
                        { label: '11. Core Techniques', value: entry.coreTechniques },
                        { label: '12. Step-by-Step Method', value: entry.stepByStepMethodText || entry.stepByStepTechnique.join(' → ') },
                        { label: '13. Target Focus', value: entry.targetBodyArea },
                        { label: '14. Suitable For', value: entry.suitableFor },
                        { label: '15. Not Suitable For / Precautions', value: entry.notSuitableFor },
                      ].map((field) => (
                        <div
                          key={field.label}
                          className="bg-white border border-[#D4AF37]/25 rounded-md p-3.5"
                        >
                          <dt className="text-xs font-semibold text-[#3B1E14] mb-1">
                            {field.label}
                          </dt>
                          <dd className="text-sm text-[#2A2018]/85 leading-relaxed">
                            {field.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <>
                      {/* 15-point structured definition list */}
                      <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                        {[
                          { label: '01. Meaning', value: entry.meaning },
                          { label: '02. What It Is', value: entry.what },
                          { label: '03. Why Practice', value: entry.why },
                          { label: '04. How It Works', value: entry.how },
                          { label: '05. Who Should Do', value: entry.whoShouldDo },
                          { label: '06. Target Body Area', value: entry.targetBodyArea },
                          { label: '07. When to Practice', value: entry.when },
                          { label: '08. Where to Practice', value: entry.where },
                          { label: '09. Goal / Purpose', value: entry.goalPurpose },
                          { label: '10. Suitable For', value: entry.suitableFor },
                          { label: '11. Not Suitable For', value: entry.notSuitableFor },
                          { label: '12. Traditional Source', value: entry.traditionalSource },
                        ].map((field) => (
                          <div
                            key={field.label}
                            className="bg-white border border-[#D4AF37]/25 rounded-md p-3.5"
                          >
                            <dt className="text-xs font-semibold text-[#3B1E14] mb-1">
                              {field.label}
                            </dt>
                            <dd className="text-sm text-[#2A2018]/85 leading-relaxed">
                              {field.value}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      {/* Points 13–15: Key Benefits & Step-by-Step Technique */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#D4AF37]/25">
                        <div className="bg-white border border-[#2E7D32]/25 rounded-md p-5">
                          <h4 className="font-display text-xl font-semibold text-[#14452F] mb-2.5">
                            13. Key Benefits
                          </h4>
                          <ul className="space-y-1.5 text-sm text-[#2A2018]/85 list-disc pl-4 leading-relaxed">
                            {entry.benefits.map((b) => (
                              <li key={b}>{b}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-white border border-[#D4AF37]/35 rounded-md p-5">
                          <h4 className="font-display text-xl font-semibold text-[#14452F] mb-2.5">
                            14. Step-by-Step Technique
                          </h4>
                          <ol className="space-y-1.5 text-sm text-[#2A2018]/85 list-decimal pl-4 leading-relaxed">
                            {entry.stepByStepTechnique.map((s) => (
                              <li key={s}>{s}</li>
                            ))}
                          </ol>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
