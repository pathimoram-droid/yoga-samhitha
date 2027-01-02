import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  PHYSICAL_YOGA_24_ASANAS,
  SPIRITUAL_YOGA_PILLARS,
  YOGA_TYPE_TABS,
  YOGA_TYPES_DATA,
  YogaTypeCategory,
} from '../data/excelYogaTypesData';
import {
  MEDITATION_GUIDE,
  MENTAL_HEALTH_OVERVIEW,
  MENTAL_YOGA_6_RELAXATIONS,
  MENTAL_YOGA_10_MANTRAS,
  MENTAL_YOGA_16_PRANAYAMAS,
  MENTAL_YOGA_21_MUDRAS,
  THERAPEUTIC_YOGA_15_CONDITIONS,
} from '../data/goalBasedSubsectionsData';
import { LanguageCode, UI_STRINGS } from '../data/i18n';
import {
  YOGA_TYPE_NAME_TRANSLATIONS,
  YOGA_TYPE_TAB_TRANSLATIONS,
  pickBi,
} from '../data/translations/contentTranslations';
import { reapplyGoogleTranslate } from '../utils/googleTranslate';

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
  const [asanasOpen, setAsanasOpen] = useState<boolean>(false);
  const [activeAsanaGroup, setActiveAsanaGroup] = useState<'standing' | 'sitting' | 'lying'>('standing');
  const [pillarsOpen, setPillarsOpen] = useState<boolean>(false);
  const [mentalOpenSection, setMentalOpenSection] = useState<string>('');
  const [conditionsOpen, setConditionsOpen] = useState<boolean>(false);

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

  useEffect(() => {
    reapplyGoogleTranslate();
  }, [
    activeCategory,
    expandedId,
    asanasOpen,
    activeAsanaGroup,
    pillarsOpen,
    mentalOpenSection,
    conditionsOpen,
  ]);

  const activeTabInfo =
    YOGA_TYPE_TABS.find((t) => t.id === activeCategory) || YOGA_TYPE_TABS[0];

  return (
    <div className="space-y-8">
      <div className="border-b border-[#D4AF37]/60 pb-6">
        <div className="section-ribbon rounded-lg px-5 py-3.5 max-w-3xl">
          <p className="text-xs text-[#F6E3A1] mb-1">
            {strings.typesEyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF8F2] leading-tight [text-shadow:0_2px_6px_rgba(0,0,0,0.45)]">
            {strings.navTypes}
          </h2>
          <p className="text-sm text-[#FAF8F2]/90 mt-1.5 max-w-2xl leading-relaxed">
            {strings.typesIntro}
          </p>
        </div>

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

                  {entry.id === 'physical-yoga' && (
                    <div className="border border-[#2E7D32]/30 rounded-md bg-white overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setAsanasOpen((prev) => !prev)}
                        className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-3 bg-[#14452F]/5 hover:bg-[#14452F]/10 transition-colors cursor-pointer"
                      >
                        <span className="font-display text-lg sm:text-xl font-semibold text-[#14452F]">
                          24 Core Asanas Encyclopedia (Standing, Sitting &amp; Lying)
                        </span>
                        {asanasOpen ? (
                          <ChevronUp className="w-4 h-4 text-[#2E7D32] shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#2E7D32] shrink-0" />
                        )}
                      </button>

                      {asanasOpen && (
                        <div className="p-4 sm:p-5 space-y-4 border-t border-[#2E7D32]/20 bg-[#FAF8F2]/50">
                          <div className="flex flex-wrap items-center gap-2">
                            {PHYSICAL_YOGA_24_ASANAS.map((group) => {
                              const isSelected = group.id === activeAsanaGroup;
                              return (
                                <button
                                  key={group.id}
                                  type="button"
                                  onClick={() => setActiveAsanaGroup(group.id)}
                                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                    isSelected
                                      ? 'bg-[#2E7D32] text-[#FAF8F2] border-[#2E7D32]'
                                      : 'bg-white text-[#14452F] border-[#2E7D32]/30 hover:bg-[#14452F]/5'
                                  }`}
                                >
                                  {group.title}
                                </button>
                              );
                            })}
                          </div>

                          {PHYSICAL_YOGA_24_ASANAS.filter((g) => g.id === activeAsanaGroup).map(
                            (group) => (
                              <div
                                key={group.id}
                                className="grid grid-cols-1 md:grid-cols-2 gap-4"
                              >
                                {group.items.map((asana, i) => (
                                  <div
                                    key={asana.name}
                                    className="bg-white border border-[#2E7D32]/20 rounded-md p-4 space-y-2"
                                  >
                                    <h4 className="font-display text-lg font-semibold text-[#14452F]">
                                      <span className="font-mono text-xs text-[#2E7D32] tabular-nums mr-2">
                                        {String(i + 1).padStart(2, '0')}
                                      </span>
                                      {asana.name}
                                    </h4>
                                    <p className="text-xs sm:text-sm text-[#2A2018]/85 leading-relaxed">
                                      {asana.summary}
                                    </p>
                                    <dl className="space-y-1.5 pt-2 border-t border-[#D4AF37]/20 text-xs sm:text-sm leading-relaxed">
                                      <div>
                                        <dt className="inline font-semibold text-[#2E7D32]">
                                          Benefits:{' '}
                                        </dt>
                                        <dd className="inline text-[#2A2018]/85">
                                          {asana.benefits}
                                        </dd>
                                      </div>
                                      <div>
                                        <dt className="inline font-semibold text-[#14452F]">
                                          Steps:{' '}
                                        </dt>
                                        <dd className="inline text-[#2A2018]/85">
                                          {asana.steps}
                                        </dd>
                                      </div>
                                      <div>
                                        <dt className="inline font-semibold text-[#3B1E14]">
                                          Precautions:{' '}
                                        </dt>
                                        <dd className="inline text-[#2A2018]/85">
                                          {asana.precautions}
                                        </dd>
                                      </div>
                                    </dl>
                                  </div>
                                ))}
                              </div>
                            )
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {entry.id === 'spiritual-yoga' && (
                    <div className="border border-[#2E7D32]/30 rounded-md bg-white overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setPillarsOpen((prev) => !prev)}
                        className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-3 bg-[#14452F]/5 hover:bg-[#14452F]/10 transition-colors cursor-pointer"
                      >
                        <span className="font-display text-lg sm:text-xl font-semibold text-[#14452F]">
                          Philosophical &amp; Practical Pillars of Spiritual Yoga
                        </span>
                        {pillarsOpen ? (
                          <ChevronUp className="w-4 h-4 text-[#2E7D32] shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#2E7D32] shrink-0" />
                        )}
                      </button>

                      {pillarsOpen && (
                        <dl className="p-4 sm:p-5 border-t border-[#2E7D32]/20 bg-[#FAF8F2]/50 grid grid-cols-1 md:grid-cols-2 gap-4">
                          {SPIRITUAL_YOGA_PILLARS.map((pillar) => (
                            <div
                              key={pillar.label}
                              className="bg-white border border-[#2E7D32]/20 rounded-md p-3.5"
                            >
                              <dt className="text-xs font-semibold text-[#2E7D32] mb-1">
                                {pillar.label}
                              </dt>
                              <dd className="text-sm text-[#2A2018]/85 leading-relaxed">
                                {pillar.detail}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </div>
                  )}

                  {entry.id === 'mental-yoga' && (
                    <div className="space-y-3">
                      {[
                        {
                          id: 'qa',
                          title: '1. Mental Health & Problem-to-Pranayama Quick Guide',
                        },
                        {
                          id: 'pranayamas',
                          title: '2. 16 Pranayama Techniques (Complete Guide)',
                        },
                        {
                          id: 'meditation',
                          title: '3. Meditation (Dhyana) Step-by-Step Guide',
                        },
                        {
                          id: 'relaxations',
                          title: '4. 6 Relaxation Techniques',
                        },
                        {
                          id: 'mudras',
                          title: '5. 21 Healing Mudras (Hand Gestures)',
                        },
                        {
                          id: 'mantras',
                          title: '6. 10 Sacred Mantras (Chanting Guide)',
                        },
                      ].map((sec) => {
                        const isSecOpen = mentalOpenSection === sec.id;
                        return (
                          <div
                            key={sec.id}
                            className="border border-[#2E7D32]/30 rounded-md bg-white overflow-hidden"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                setMentalOpenSection(isSecOpen ? '' : sec.id)
                              }
                              className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-3 bg-[#14452F]/5 hover:bg-[#14452F]/10 transition-colors cursor-pointer"
                            >
                              <span className="font-display text-lg sm:text-xl font-semibold text-[#14452F]">
                                {sec.title}
                              </span>
                              {isSecOpen ? (
                                <ChevronUp className="w-4 h-4 text-[#2E7D32] shrink-0" />
                              ) : (
                                <ChevronDown className="w-4 h-4 text-[#2E7D32] shrink-0" />
                              )}
                            </button>

                            {isSecOpen && sec.id === 'qa' && (
                              <div className="p-4 sm:p-5 border-t border-[#2E7D32]/20 bg-[#FAF8F2]/50 space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <div className="bg-white border border-[#2E7D32]/20 rounded-md p-4">
                                    <h4 className="text-xs font-semibold text-[#2E7D32] mb-1">
                                      What is Mental Health
                                    </h4>
                                    <p className="text-sm text-[#2A2018]/85 leading-relaxed">
                                      {MENTAL_HEALTH_OVERVIEW.whatIsMentalHealth}
                                    </p>
                                  </div>
                                  <div className="bg-white border border-[#2E7D32]/20 rounded-md p-4">
                                    <h4 className="text-xs font-semibold text-[#2E7D32] mb-1">
                                      How Yoga Helps
                                    </h4>
                                    <p className="text-sm text-[#2A2018]/85 leading-relaxed">
                                      {MENTAL_HEALTH_OVERVIEW.howYogaHelps}
                                    </p>
                                  </div>
                                </div>
                                <div className="bg-white border border-[#2E7D32]/20 rounded-md p-4 space-y-2.5">
                                  <h4 className="text-xs font-semibold text-[#14452F]">
                                    Problem-to-Pranayama Quick Guide
                                  </h4>
                                  <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
                                    {MENTAL_HEALTH_OVERVIEW.quickGuide.map((item) => (
                                      <div
                                        key={item.problem}
                                        className="bg-[#FAF8F2] border border-[#D4AF37]/25 rounded-md p-3"
                                      >
                                        <dt className="text-xs font-semibold text-[#3B1E14]">
                                          {item.problem}
                                        </dt>
                                        <dd className="text-sm text-[#2A2018]/85 mt-0.5">
                                          {item.practice}
                                        </dd>
                                      </div>
                                    ))}
                                  </dl>
                                </div>
                              </div>
                            )}

                            {isSecOpen && sec.id === 'pranayamas' && (
                              <div className="p-4 sm:p-5 border-t border-[#2E7D32]/20 bg-[#FAF8F2]/50 grid grid-cols-1 md:grid-cols-2 gap-4">
                                {MENTAL_YOGA_16_PRANAYAMAS.map((item, i) => (
                                  <div
                                    key={item.name}
                                    className="bg-white border border-[#2E7D32]/20 rounded-md p-4 space-y-2"
                                  >
                                    <h4 className="font-display text-lg font-semibold text-[#14452F]">
                                      <span className="font-mono text-xs text-[#2E7D32] tabular-nums mr-2">
                                        {String(i + 1).padStart(2, '0')}
                                      </span>
                                      {item.name}
                                    </h4>
                                    <dl className="space-y-1 pt-1.5 border-t border-[#D4AF37]/20 text-xs sm:text-sm leading-relaxed">
                                      <div>
                                        <dt className="inline font-semibold text-[#14452F]">Meaning: </dt>
                                        <dd className="inline text-[#2A2018]/85">{item.meaning}</dd>
                                      </div>
                                      <div>
                                        <dt className="inline font-semibold text-[#14452F]">Purpose: </dt>
                                        <dd className="inline text-[#2A2018]/85">{item.purpose}</dd>
                                      </div>
                                      <div>
                                        <dt className="inline font-semibold text-[#2E7D32]">Benefits: </dt>
                                        <dd className="inline text-[#2A2018]/85">{item.benefits}</dd>
                                      </div>
                                      <div>
                                        <dt className="inline font-semibold text-[#14452F]">Technique: </dt>
                                        <dd className="inline text-[#2A2018]/85">{item.technique}</dd>
                                      </div>
                                      <div>
                                        <dt className="inline font-semibold text-[#14452F]">Target: </dt>
                                        <dd className="inline text-[#2A2018]/85">{item.target}</dd>
                                      </div>
                                      <div>
                                        <dt className="inline font-semibold text-[#2E7D32]">Suitable: </dt>
                                        <dd className="inline text-[#2A2018]/85">{item.suitable}</dd>
                                      </div>
                                      <div>
                                        <dt className="inline font-semibold text-[#3B1E14]">Not Suitable: </dt>
                                        <dd className="inline text-[#2A2018]/85">{item.notSuitable}</dd>
                                      </div>
                                      <div>
                                        <dt className="inline font-semibold text-[#14452F]">When: </dt>
                                        <dd className="inline text-[#2A2018]/85">{item.when}</dd>
                                      </div>
                                    </dl>
                                  </div>
                                ))}
                              </div>
                            )}

                            {isSecOpen && sec.id === 'meditation' && (
                              <div className="p-4 sm:p-5 border-t border-[#2E7D32]/20 bg-[#FAF8F2]/50 space-y-4">
                                <div className="bg-white border border-[#2E7D32]/20 rounded-md p-4">
                                  <h4 className="text-xs font-semibold text-[#2E7D32] mb-1">
                                    Definition
                                  </h4>
                                  <p className="text-sm text-[#2A2018]/85 leading-relaxed">
                                    {MEDITATION_GUIDE.definition}
                                  </p>
                                </div>
                                <div className="bg-white border border-[#2E7D32]/20 rounded-md p-4">
                                  <h4 className="text-xs font-semibold text-[#14452F] mb-2">
                                    7 Steps
                                  </h4>
                                  <ol className="list-decimal pl-5 space-y-1 text-sm text-[#2A2018]/85 leading-relaxed">
                                    {MEDITATION_GUIDE.steps.map((step) => (
                                      <li key={step}>{step}</li>
                                    ))}
                                  </ol>
                                </div>
                                <div className="bg-white border border-[#3B1E14]/20 rounded-md p-4">
                                  <h4 className="text-xs font-semibold text-[#3B1E14] mb-1">
                                    Precautions
                                  </h4>
                                  <p className="text-sm text-[#2A2018]/85 leading-relaxed">
                                    {MEDITATION_GUIDE.precautions}
                                  </p>
                                </div>
                              </div>
                            )}

                            {isSecOpen && sec.id === 'relaxations' && (
                              <div className="p-4 sm:p-5 border-t border-[#2E7D32]/20 bg-[#FAF8F2]/50 grid grid-cols-1 md:grid-cols-2 gap-4">
                                {MENTAL_YOGA_6_RELAXATIONS.map((item, i) => (
                                  <div
                                    key={item.name}
                                    className="bg-white border border-[#2E7D32]/20 rounded-md p-4 space-y-1"
                                  >
                                    <h4 className="font-display text-lg font-semibold text-[#14452F]">
                                      <span className="font-mono text-xs text-[#2E7D32] tabular-nums mr-2">
                                        {String(i + 1).padStart(2, '0')}
                                      </span>
                                      {item.name}
                                    </h4>
                                    <p className="text-sm text-[#2A2018]/85 leading-relaxed">
                                      {item.detail}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            )}

                            {isSecOpen && sec.id === 'mudras' && (
                              <div className="p-4 sm:p-5 border-t border-[#2E7D32]/20 bg-[#FAF8F2]/50 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {MENTAL_YOGA_21_MUDRAS.map((item, i) => (
                                  <div
                                    key={item.name}
                                    className="bg-white border border-[#2E7D32]/20 rounded-md p-3.5 space-y-1"
                                  >
                                    <h4 className="font-display text-base font-semibold text-[#14452F]">
                                      <span className="font-mono text-xs text-[#2E7D32] tabular-nums mr-1.5">
                                        {String(i + 1).padStart(2, '0')}
                                      </span>
                                      {item.name}
                                    </h4>
                                    <p className="text-xs sm:text-sm text-[#2A2018]/85 leading-relaxed">
                                      {item.detail}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            )}

                            {isSecOpen && sec.id === 'mantras' && (
                              <div className="p-4 sm:p-5 border-t border-[#2E7D32]/20 bg-[#FAF8F2]/50 grid grid-cols-1 md:grid-cols-2 gap-4">
                                {MENTAL_YOGA_10_MANTRAS.map((item, i) => (
                                  <div
                                    key={item.name}
                                    className="bg-white border border-[#2E7D32]/20 rounded-md p-4 space-y-1"
                                  >
                                    <h4 className="font-display text-lg font-semibold text-[#14452F]">
                                      <span className="font-mono text-xs text-[#2E7D32] tabular-nums mr-2">
                                        {String(i + 1).padStart(2, '0')}
                                      </span>
                                      {item.name}
                                    </h4>
                                    <p className="text-sm text-[#2A2018]/85 leading-relaxed">
                                      {item.detail}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {entry.id === 'therapeutic-yoga' && (
                    <div className="border border-[#2E7D32]/30 rounded-md bg-white overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setConditionsOpen((prev) => !prev)}
                        className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-3 bg-[#14452F]/5 hover:bg-[#14452F]/10 transition-colors cursor-pointer"
                      >
                        <span className="font-display text-lg sm:text-xl font-semibold text-[#14452F]">
                          15 Health Conditions — Yogic Management &amp; Safety Guide
                        </span>
                        {conditionsOpen ? (
                          <ChevronUp className="w-4 h-4 text-[#2E7D32] shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#2E7D32] shrink-0" />
                        )}
                      </button>

                      {conditionsOpen && (
                        <div className="p-4 sm:p-5 border-t border-[#2E7D32]/20 bg-[#FAF8F2]/50 grid grid-cols-1 md:grid-cols-2 gap-4">
                          {THERAPEUTIC_YOGA_15_CONDITIONS.map((cond, i) => (
                            <div
                              key={cond.name}
                              className="bg-white border border-[#2E7D32]/20 rounded-md p-4 space-y-2"
                            >
                              <h4 className="font-display text-lg font-semibold text-[#14452F]">
                                <span className="font-mono text-xs text-[#2E7D32] tabular-nums mr-2">
                                  {String(i + 1).padStart(2, '0')}
                                </span>
                                {cond.name}
                              </h4>
                              <dl className="space-y-1.5 pt-2 border-t border-[#D4AF37]/20 text-xs sm:text-sm leading-relaxed">
                                <div>
                                  <dt className="inline font-semibold text-[#14452F]">Goal: </dt>
                                  <dd className="inline text-[#2A2018]/85">{cond.goal}</dd>
                                </div>
                                <div>
                                  <dt className="inline font-semibold text-[#14452F]">Useful Asanas: </dt>
                                  <dd className="inline text-[#2A2018]/85">{cond.asanas}</dd>
                                </div>
                                <div>
                                  <dt className="inline font-semibold text-[#14452F]">Pranayama: </dt>
                                  <dd className="inline text-[#2A2018]/85">{cond.pranayama}</dd>
                                </div>
                                <div>
                                  <dt className="inline font-semibold text-[#2E7D32]">Benefits: </dt>
                                  <dd className="inline text-[#2A2018]/85">{cond.benefits}</dd>
                                </div>
                                <div>
                                  <dt className="inline font-semibold text-[#3B1E14]">Precautions: </dt>
                                  <dd className="inline text-[#2A2018]/85">{cond.precautions}</dd>
                                </div>
                              </dl>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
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
