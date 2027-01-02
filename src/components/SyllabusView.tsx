import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
} from 'lucide-react';
import { PracticeAutoLink } from './PracticeAutoLink';
import {
  FUTURE_COURSES,
  SYLLABUS_COURSES,
  SyllabusChapter,
  SyllabusCourse,
  SyllabusTopic,
  SyllabusUnit,
} from '../data/syllabusData';
import { UNIT_2_LEARNING_OUTCOMES } from '../data/level1Unit2';
import { UNIT_3_LEARNING_OUTCOMES } from '../data/level1Unit3';
import { UNIT_4_LEARNING_OUTCOMES } from '../data/level1Unit4';
import { UNIT_5_LEARNING_OUTCOMES, UNIT_5_PRIMARY_PURPOSE } from '../data/level1Unit5';
import { LanguageCode, UI_STRINGS } from '../data/i18n';
import {
  COURSE_TRANSLATIONS,
  FUTURE_COURSE_TRANSLATIONS,
  SECTION_TRANSLATIONS,
  UNIT_TRANSLATIONS,
  pickBi,
} from '../data/translations/contentTranslations';
import {
  localizeChapterCode,
  localizeChapterTitle,
  localizeDuration,
  localizePlaceholderTheory,
  localizeTopicTitle,
} from '../data/translations/syllabusTopicLocalizer';
import { reapplyGoogleTranslate } from '../utils/googleTranslate';

interface SyllabusViewProps {
  language: LanguageCode;
  initialCourseId?: string;
  initialUnitId?: string;
  initialChapterSlug?: string;
  initialTopicId?: string;
  onSelectSyllabusRoute?: (
    courseId: string,
    unitId?: string,
    chapterSlug?: string,
    topicId?: string
  ) => void;
}

export function SyllabusView({
  language,
  initialCourseId,
  initialUnitId,
  initialChapterSlug,
  initialTopicId,
  onSelectSyllabusRoute,
}: SyllabusViewProps) {
  const strings = UI_STRINGS[language];

  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    initialCourseId || SYLLABUS_COURSES[0].id
  );
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [expandedUnits, setExpandedUnits] = useState<Record<string, boolean>>({});
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});
  const [selectedTopicId, setSelectedTopicId] = useState<string>('');

  const activeCourse: SyllabusCourse =
    SYLLABUS_COURSES.find((c) => c.id === selectedCourseId) || SYLLABUS_COURSES[0];

  const findFirstTopic = (course: SyllabusCourse): SyllabusTopic => {
    return course.sections[0].units[0].chapters[0].topics[0];
  };

  useEffect(() => {
    if (initialCourseId) {
      setSelectedCourseId(initialCourseId);
    }
  }, [initialCourseId]);

  useEffect(() => {
    const course =
      SYLLABUS_COURSES.find((c) => c.id === selectedCourseId) || SYLLABUS_COURSES[0];

    const secMap: Record<string, boolean> = {};
    const unitMap: Record<string, boolean> = {};
    const chapMap: Record<string, boolean> = {};

    let targetUnit: SyllabusUnit | undefined;
    let targetChapter: SyllabusChapter | undefined;
    let targetTopic: SyllabusTopic | undefined;

    for (const sec of course.sections) {
      secMap[sec.id] = true;
      for (const unit of sec.units) {
        if (initialUnitId && unit.id === initialUnitId) {
          targetUnit = unit;
        }
        for (const chap of unit.chapters) {
          if (
            initialChapterSlug &&
            (chap.slug === initialChapterSlug || chap.id === initialChapterSlug)
          ) {
            targetUnit = unit;
            targetChapter = chap;
          }
          if (initialTopicId) {
            const match = chap.topics.find((t) => t.id === initialTopicId);
            if (match) {
              targetUnit = unit;
              targetChapter = chap;
              targetTopic = match;
            }
          }
        }
      }
    }

    const resolvedUnit = targetUnit || course.sections[0].units[0];
    const resolvedChapter = targetChapter || resolvedUnit.chapters[0];
    const resolvedTopic = targetTopic || resolvedChapter.topics[0] || findFirstTopic(course);

    unitMap[resolvedUnit.id] = true;
    chapMap[resolvedChapter.id] = true;

    setExpandedSections(secMap);
    setExpandedUnits(unitMap);
    setExpandedChapters(chapMap);
    setSelectedTopicId(resolvedTopic.id);
  }, [selectedCourseId, initialUnitId, initialChapterSlug, initialTopicId]);

  useEffect(() => {
    reapplyGoogleTranslate();
  }, [selectedCourseId, selectedTopicId, language]);

  let activeSectionId = activeCourse.sections[0].id;
  let activeSectionCode = activeCourse.sections[0].sectionCode;
  let activeUnit: SyllabusUnit = activeCourse.sections[0].units[0];
  let activeChapter: SyllabusChapter = activeUnit.chapters[0];
  let activeTopic: SyllabusTopic = findFirstTopic(activeCourse);

  for (const sec of activeCourse.sections) {
    for (const unit of sec.units) {
      for (const chap of unit.chapters) {
        for (const topic of chap.topics) {
          if (topic.id === selectedTopicId) {
            activeSectionId = sec.id;
            activeSectionCode = sec.sectionCode;
            activeUnit = unit;
            activeChapter = chap;
            activeTopic = topic;
          }
        }
      }
    }
  }

  const courseT = COURSE_TRANSLATIONS[activeCourse.id];
  const secT = SECTION_TRANSLATIONS[activeSectionId];
  const unitT = UNIT_TRANSLATIONS[activeUnit.id];
  const isUnit1Article = activeUnit.id === 'unit-1-foundations-of-yoga';
  const isUnit2Article = activeUnit.id === 'unit-2-yoga-origins-and-indian-yoga-history';
  const isUnit3Article = activeUnit.id === 'unit-3-yoga-philosophy';
  const isUnit4Article = activeUnit.id === 'unit-4-patanjali-yoga-darshana';
  const isUnit5Article = activeUnit.id === 'unit-5-ashtanga-yoga';
  const isUnit6Article = activeUnit.id === 'unit-6-different-paths-of-yoga';
  const isUnit7Article = activeUnit.id === 'unit-7-practice-based-yoga';
  const isUnit8Article = activeUnit.id === 'unit-8-goal-based-yoga';
  const isUnit9Article = activeUnit.id === 'unit-9-traditional-yoga';
  const isUnit10Article = activeUnit.id === 'unit-10-prana-pranayama-science';
  const isUnit11Article = activeUnit.id === 'unit-11-yoga-complete-overview';
  const isUnit12Article = activeUnit.id === 'unit-12-bandhas-mudras-shatkarma';
  const isUnit13Article = activeUnit.id === 'unit-13-science-of-meditation';
  const isUnit14Article = activeUnit.id === 'unit-14-subtle-body-spiritual-yoga';
  const isUnit15Article = activeUnit.id === 'unit-15-yoga-scriptures-masters';
  const isUnit16Article = activeUnit.id === 'unit-16-yoga-india-to-world';
  const isUnit17Article = activeUnit.id === 'unit-17-yoga-teaching-science';

  const dispUnitCode = pickBi(unitT?.unitCode, activeUnit.unitCode, language);
  const dispUnitTitle = pickBi(unitT?.title, activeUnit.title, language);
  const dispUnitOverview = activeUnit.overview
    ? pickBi(unitT?.overview, activeUnit.overview, language)
    : undefined;
  const dispChapCode = localizeChapterCode(activeChapter.chapterCode, language);
  const dispChapTitle = localizeChapterTitle(activeChapter.title, language);
  const dispTopicTitle = localizeTopicTitle(activeTopic.title, language);
  const dispTopicTheory = activeTopic.isPlaceholder
    ? localizePlaceholderTheory(dispTopicTitle, dispChapTitle, dispUnitTitle, language)
    : activeTopic.meaningTheory;

  const activeBreadcrumb = `${pickBi(secT?.sectionCode, activeSectionCode, language)} · ${dispUnitCode}: ${dispUnitTitle} · ${dispChapCode}: ${dispChapTitle}`;

  const toggleSection = (secId: string) => {
    setExpandedSections((prev) => ({ ...prev, [secId]: !prev[secId] }));
  };

  const toggleUnit = (unit: SyllabusUnit) => {
    const nextOpen = !expandedUnits[unit.id];
    setExpandedUnits((prev) => ({ ...prev, [unit.id]: nextOpen }));
    if (nextOpen && unit.chapters[0]?.topics[0]) {
      const chap = unit.chapters[0];
      setExpandedChapters((prev) => ({ ...prev, [chap.id]: true }));
      setSelectedTopicId(chap.topics[0].id);
      onSelectSyllabusRoute?.(
        activeCourse.id,
        unit.id,
        chap.slug || chap.id,
        chap.topics[0].id
      );
    }
  };

  const toggleChapter = (unit: SyllabusUnit, chap: SyllabusChapter) => {
    const nextOpen = !expandedChapters[chap.id];
    setExpandedChapters((prev) => ({ ...prev, [chap.id]: nextOpen }));
    if (nextOpen && chap.topics[0]) {
      setSelectedTopicId(chap.topics[0].id);
      onSelectSyllabusRoute?.(
        activeCourse.id,
        unit.id,
        chap.slug || chap.id,
        chap.topics[0].id
      );
    }
  };

  const selectTopic = (unit: SyllabusUnit, chap: SyllabusChapter, topic: SyllabusTopic) => {
    setSelectedTopicId(topic.id);
    onSelectSyllabusRoute?.(activeCourse.id, unit.id, chap.slug || chap.id, topic.id);
  };

  return (
    <div className="space-y-8">
      {/* Page Title & Course Switcher */}
      <div className="border-b border-[#D4AF37]/60 pb-6">
        <div className="section-ribbon rounded-lg px-5 py-3.5 max-w-3xl">
          <p className="text-xs text-[#F6E3A1] mb-1">
            {strings.syllabusEyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF8F2] leading-tight [text-shadow:0_2px_6px_rgba(0,0,0,0.45)]">
            {strings.navSyllabus}
          </h2>
          <p className="text-sm text-[#FAF8F2]/90 mt-1.5 max-w-2xl leading-relaxed">
            {strings.syllabusIntro}
          </p>
        </div>

        {/* Course Selector Tabs */}
        <div className="flex flex-wrap items-center gap-2 mt-6">
          {SYLLABUS_COURSES.map((course) => {
            const isActive = course.id === selectedCourseId;
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => {
                  setSelectedCourseId(course.id);
                  const u = course.sections[0].units[0];
                  const ch = u.chapters[0];
                  onSelectSyllabusRoute?.(course.id, u.id, ch.slug || ch.id, ch.topics[0].id);
                }}
                className={`px-4 py-2.5 text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#14452F] text-[#FAF8F2] border-[#14452F]'
                    : 'glass-card text-[#14452F] hover:bg-white/[0.94]'
                }`}
              >
                {pickBi(COURSE_TRANSLATIONS[course.id]?.shortTitle, course.shortTitle, language)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Course Summary Bar */}
      <div className="glass-card rounded-md px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-2xl font-semibold text-[#14452F]">
            {pickBi(courseT?.title, activeCourse.title, language)}
          </h3>
          <p className="text-xs text-[#3B1E14]/75 mt-0.5">
            {pickBi(courseT?.summary, activeCourse.summary, language)}
          </p>
        </div>
        <div className="flex flex-col sm:items-end gap-0.5 text-xs font-mono text-[#14452F] tabular-nums whitespace-nowrap shrink-0">
          <span>
            {activeCourse.sections.length}{' '}
            {activeCourse.sections.length === 1 ? strings.sectionLabel : strings.sectionsLabel} ·{' '}
            {activeCourse.sections.reduce((acc, s) => acc + s.units.length, 0)}{' '}
            {strings.coreUnitsLabel}
          </span>
          <span className="text-[#3B1E14]/75">
            {pickBi(courseT?.totalHours, activeCourse.totalHours, language)}
          </span>
        </div>
      </div>

      {/* Split Layout: Collapsible Hierarchy Tree + Topic Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Accordion Tree */}
        <aside className="lg:col-span-5 xl:col-span-4 space-y-3 lg:max-h-[820px] lg:overflow-y-auto lg:pr-1">
          {activeCourse.sections.map((section) => {
            const isSecExpanded = !!expandedSections[section.id];
            const sT = SECTION_TRANSLATIONS[section.id];
            return (
              <div
                key={section.id}
                className="glass-card rounded-md overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleSection(section.id)}
                  className="w-full text-left px-4 py-3 bg-[#FAF8F2] hover:bg-[#F3EFE4] transition-colors flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div>
                    <div className="text-[11px] font-medium text-[#3B1E14]/70">
                      {pickBi(sT?.sectionCode, section.sectionCode, language)}
                    </div>
                    <div className="font-display text-lg font-semibold text-[#14452F] leading-snug">
                      {pickBi(sT?.title, section.title, language)}
                    </div>
                  </div>
                  {isSecExpanded ? (
                    <ChevronDown className="w-4 h-4 text-[#14452F] shrink-0 mt-1" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-[#14452F] shrink-0 mt-1" />
                  )}
                </button>

                {isSecExpanded && (
                  <div className="divide-y divide-[#D4AF37]/25 border-t border-[#D4AF37]/25">
                    {section.units.map((unit) => {
                      const isUnitOpen = !!expandedUnits[unit.id];
                      const topicCount = unit.chapters.reduce(
                        (sum, ch) => sum + ch.topics.length,
                        0
                      );
                      const uT = UNIT_TRANSLATIONS[unit.id];
                      return (
                        <div key={unit.id}>
                          <button
                            type="button"
                            onClick={() => toggleUnit(unit)}
                            className={`w-full text-left px-4 py-3 transition-colors flex items-start justify-between gap-2 cursor-pointer ${
                              activeUnit.id === unit.id
                                ? 'bg-[#14452F]/5'
                                : 'hover:bg-[#FAF8F2]'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-[#14452F] leading-snug">
                                {pickBi(uT?.unitCode, unit.unitCode, language)}:{' '}
                                {pickBi(uT?.title, unit.title, language)}
                              </div>
                              <div className="text-[11px] text-[#3B1E14]/60 mt-0.5 tabular-nums">
                                {unit.chapters.length} {strings.chaptersWord} · {topicCount}{' '}
                                {strings.topicsWord}
                              </div>
                            </div>
                            {isUnitOpen ? (
                              <ChevronDown className="w-3.5 h-3.5 text-[#14452F] shrink-0 mt-1" />
                            ) : (
                              <ChevronRight className="w-3.5 h-3.5 text-[#14452F] shrink-0 mt-1" />
                            )}
                          </button>

                          {isUnitOpen && (
                            <div className="px-3 pb-3 pt-1 space-y-1.5 bg-[#FAF8F2]/40">
                              {unit.chapters.map((chapter) => {
                                const isChapOpen = !!expandedChapters[chapter.id];
                                const isChapActive = activeChapter.id === chapter.id;
                                return (
                                  <div
                                    key={chapter.id}
                                    className="border border-[#D4AF37]/25 bg-white rounded overflow-hidden"
                                  >
                                    <button
                                      type="button"
                                      onClick={() => toggleChapter(unit, chapter)}
                                      className={`w-full text-left px-3 py-2 flex items-start justify-between gap-2 text-xs transition-colors cursor-pointer ${
                                        isChapActive
                                          ? 'bg-[#F3EFE4] text-[#14452F] font-semibold'
                                          : 'text-[#2A2018] hover:bg-[#FAF8F2]'
                                      }`}
                                    >
                                      <span className="leading-snug">
                                        {localizeChapterCode(chapter.chapterCode, language)} —{' '}
                                        {localizeChapterTitle(chapter.title, language)}
                                      </span>
                                      {isChapOpen ? (
                                        <ChevronDown className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                                      ) : (
                                        <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                                      )}
                                    </button>

                                    {isChapOpen && (
                                      <ul className="px-2 py-1.5 space-y-0.5 border-t border-[#D4AF37]/20">
                                        {chapter.topics.map((topic) => {
                                          const isSelected = topic.id === activeTopic.id;
                                          return (
                                            <li key={topic.id}>
                                              <button
                                                type="button"
                                                onClick={() => selectTopic(unit, chapter, topic)}
                                                className={`w-full text-left px-2.5 py-1.5 rounded text-xs leading-snug transition-colors cursor-pointer ${
                                                  isSelected
                                                    ? 'bg-[#14452F] text-[#FAF8F2] font-medium'
                                                    : 'text-[#14452F] hover:bg-[#F3EFE4]'
                                                }`}
                                              >
                                                {localizeTopicTitle(topic.title, language)}
                                              </button>
                                            </li>
                                          );
                                        })}
                                      </ul>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </aside>

        {/* Right Detailed Topic Reader */}
        <article className="lg:col-span-7 xl:col-span-8 glass-card rounded-md p-6 sm:p-8 lg:p-10 space-y-7">
          {dispUnitOverview && (
            <div className="bg-[#FAF8F2]/80 border border-[#D4AF37]/35 rounded-md p-4">
              <div className="text-[11px] font-semibold text-[#3B1E14]/70 mb-1">
                {dispUnitCode}: {dispUnitTitle} — {strings.unitOverviewLabel}
              </div>
              <p className="text-xs sm:text-sm text-[#2A2018]/85 leading-relaxed">
                <PracticeAutoLink text={dispUnitOverview} />
              </p>
              {isUnit2Article && (
                <div className="mt-3 pt-3 border-t border-[#D4AF37]/30">
                  <div className="text-[11px] font-semibold text-[#14452F] mb-2">
                    Unit 2 Learning Outcomes — Upon completing Unit 2, learners will understand:
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-[#2A2018]/85">
                    {UNIT_2_LEARNING_OUTCOMES.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-1.5 leading-snug">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2E7D32] shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {isUnit3Article && (
                <div className="mt-3 pt-3 border-t border-[#D4AF37]/30">
                  <div className="text-[11px] font-semibold text-[#14452F] mb-2">
                    Unit 3 Learning Outcomes — Upon completing Unit 3, learners will understand:
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-[#2A2018]/85">
                    {UNIT_3_LEARNING_OUTCOMES.map((outcome) => (
                      <li key={outcome.label} className="flex items-start gap-1.5 leading-snug">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2E7D32] shrink-0 mt-0.5" />
                        <span>
                          <span className="font-semibold text-[#14452F]">{outcome.label}</span>{' '}
                          {outcome.description}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {isUnit4Article && (
                <div className="mt-3 pt-3 border-t border-[#D4AF37]/30">
                  <div className="text-[11px] font-semibold text-[#14452F] mb-2">
                    Unit 4 Learning Outcomes — Upon completing Unit 4, learners will understand:
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-[#2A2018]/85">
                    {UNIT_4_LEARNING_OUTCOMES.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-1.5 leading-snug">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2E7D32] shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {isUnit5Article && (
                <div className="mt-3 pt-3 border-t border-[#D4AF37]/30">
                  <div className="text-xs text-[#2A2018]/90 mb-2.5 leading-relaxed">
                    <span className="font-semibold text-[#14452F]">Primary Purpose of Unit 5: </span>
                    {UNIT_5_PRIMARY_PURPOSE}
                  </div>
                  <div className="text-[11px] font-semibold text-[#14452F] mb-2">
                    Unit 5 Learning Outcomes — Upon completing Unit 5, learners will:
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-[#2A2018]/85">
                    {UNIT_5_LEARNING_OUTCOMES.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-1.5 leading-snug">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2E7D32] shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="border-b border-[#D4AF37]/35 pb-5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#3B1E14]/70 mb-2">
              <span>{activeCourse.code}</span>
              <span aria-hidden="true">·</span>
              <span>{activeBreadcrumb}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {localizeDuration(activeTopic.duration, language)}
              </span>
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F] leading-tight text-balance">
              {dispTopicTitle}
            </h3>
            {activeTopic.sanskritTerm && (
              <p className="text-sm text-[#3B1E14] mt-2 font-medium">
                {activeTopic.sanskritTerm}
              </p>
            )}
          </div>

          <section>
            <h4 className="font-display text-2xl font-semibold text-[#14452F] mb-2.5 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#D4AF37]" strokeWidth={1.6} />
              <span>
                {isUnit6Article
                  ? 'Core Meaning & Scriptural Context'
                  : isUnit7Article
                    ? 'Core Meaning & Classical Background'
                    : isUnit8Article
                      ? 'Core Understanding & Mechanism'
                      : isUnit9Article
                        ? 'Core Meaning & Historical Background'
                        : isUnit11Article
                          ? 'Core Synthesis & Meaning'
                          : isUnit12Article
                            ? 'Core Meaning & Sanskrit Etymology'
                            : isUnit13Article
                              ? 'Core Meaning & Sanskrit Etymology'
                              : isUnit14Article
                                ? 'Core Concept & Sanskrit Etymology'
                                : isUnit15Article
                                  ? 'Core Meaning & Historical/Scriptural Context'
                                  : isUnit16Article
                                    ? 'Core Historical & Scriptural Context'
                                    : isUnit17Article
                                      ? 'Core Pedagogical Concept'
                                      : isUnit1Article
                                        ? 'Core Meaning & Classical Roots'
                                        : isUnit2Article
                                          ? 'Historical & Traditional Context'
                                          : isUnit3Article
                                            ? 'Core Philosophical Meaning & Sanskrit Etymology'
                                            : isUnit4Article
                                              ? 'Core Concept & Sanskrit/Textual Context'
                                              : isUnit5Article
                                                ? 'Core Concept & Sanskrit/Sutra Context'
                                                : strings.sectionMeaning}
              </span>
            </h4>
            <div className="space-y-3.5 text-[15px] text-[#2A2018]/90 leading-[1.78] max-w-[72ch]">
              {dispTopicTheory.split(/\n\n+/).map((para, idx) => {
                const labelMatch = isUnit8Article
                  ? para.match(/^(Physiological & Psychological Mechanism:)\n([\s\S]+)$/)
                  : isUnit9Article
                    ? para.match(/^(Historical & Scriptural Background:)\n([\s\S]+)$/)
                    : isUnit11Article
                      ? para.match(/^(Scriptural & Philosophical Foundation:)\n([\s\S]+)$/)
                      : isUnit12Article
                        ? para.match(/^(Classical & Scriptural Background:)\n([\s\S]+)$/)
                        : isUnit13Article
                          ? para.match(/^(Classical, Scriptural & Historical Context:)\n([\s\S]+)$/)
                          : isUnit14Article
                            ? para.match(/^(Classical Scriptural Foundation:)\n([\s\S]+)$/)
                            : isUnit15Article
                              ? para.match(/^(Key Teachings & Primary Concepts:)\n([\s\S]+)$/)
                              : isUnit16Article
                                ? para.match(/^(Key Teachings & Textual References:)\n([\s\S]+)$/)
                                : isUnit17Article
                                  ? para.match(/^(Key Principles & Frameworks:)\n([\s\S]+)$/)
                                  : isUnit1Article
                                    ? para.match(/^(Deeper Explanation & Key Principles:)\n([\s\S]+)$/)
                                    : isUnit2Article
                                      ? para.match(/^(Key Insights & Primary Evidence:)\n([\s\S]+)$/)
                                      : isUnit3Article
                                        ? para.match(/^(Classical Framework & Key Principles:)\n([\s\S]+)$/)
                                        : isUnit4Article
                                          ? para.match(/^(Detailed Philosophical Explanation:)\n([\s\S]+)$/)
                                          : isUnit5Article
                                            ? para.match(/^(Detailed Explanation & Key Principles:)\n([\s\S]+)$/)
                                            : null;
                if (labelMatch) {
                  return (
                    <div key={idx} className="pt-1">
                      <h5 className="font-display text-lg font-semibold text-[#14452F] mb-1">
                        {labelMatch[1]}
                      </h5>
                      <p>
                        <PracticeAutoLink text={labelMatch[2]} />
                      </p>
                    </div>
                  );
                }
                return (
                  <p key={idx}>
                    <PracticeAutoLink text={para} />
                  </p>
                );
              })}
            </div>
            {activeTopic.isPlaceholder && (
              <div className="mt-4 bg-[#F3EFE4] border border-dashed border-[#D4AF37] rounded-md px-4 py-3 text-xs text-[#3B1E14]">
                {strings.stage2PlaceholderNotice}
              </div>
            )}
          </section>

          <section className="pt-5 border-t border-[#D4AF37]/25">
            <h4 className="font-display text-xl font-semibold text-[#14452F] mb-3">
              {strings.allTopicsInLabel} {dispChapCode} — {dispChapTitle}
            </h4>
            <ol className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
              {activeChapter.topics.map((topic) => {
                const active = topic.id === activeTopic.id;
                return (
                  <li key={topic.id}>
                    <button
                      type="button"
                      onClick={() => selectTopic(activeUnit, activeChapter, topic)}
                      className={`w-full text-left px-3 py-2 rounded border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#14452F] text-[#FAF8F2] border-[#14452F] font-medium'
                          : 'bg-[#FAF8F2]/60 text-[#14452F] border-[#D4AF37]/25 hover:bg-[#F3EFE4]'
                      }`}
                    >
                      {localizeTopicTitle(topic.title, language)}
                    </button>
                  </li>
                );
              })}
            </ol>
          </section>

          {!activeTopic.isPlaceholder && (
            <>
              <section className="pt-6 border-t border-[#D4AF37]/25">
                <h4 className="font-display text-2xl font-semibold text-[#14452F] mb-3.5">
                  {isUnit6Article
                    ? 'Key Principles & Practice'
                    : isUnit7Article
                      ? 'Practice Methodology & Key Principles'
                      : isUnit8Article
                        ? 'Practical Yoga Application (Asanas, Pranayama, Mudras, Relaxation)'
                        : isUnit9Article
                          ? 'Key Philosophical Principles'
                          : isUnit10Article
                            ? 'Step-by-Step Methodology & Observation'
                            : isUnit11Article
                              ? 'Holistic Interconnection of Body, Breath, Mind & Consciousness'
                              : isUnit12Article
                                ? 'Methodology & Core Principles'
                                : isUnit13Article
                                  ? 'Practical Step-by-Step Guidance'
                                  : isUnit14Article
                                    ? 'Traditional Yogic & Philosophical Explanation'
                                    : isUnit15Article
                                      ? 'Evolution & Transmission Significance'
                                      : isUnit16Article
                                        ? 'Significance in the Evolution of Yoga'
                                        : isUnit17Article
                                          ? 'Practical Classroom Application & Examples'
                                          : isUnit1Article
                                            ? 'Practical Relevance in Daily Life & Sadhana'
                                            : isUnit2Article
                                              ? 'Relevance to Understanding Yoga Today'
                                              : isUnit3Article
                                                ? 'Connection to Yoga Practice & Inner Awareness'
                                                : isUnit4Article
                                                  ? 'Practical Relevance for Modern Yoga Students'
                                                  : isUnit5Article
                                                    ? 'Practical Application in Everyday Life'
                                                    : strings.sectionSteps}
                </h4>
                <ol className="space-y-3">
                  {activeTopic.stepByStepPractice.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-[#2A2018]/90"
                    >
                      <span className="font-mono text-xs font-medium text-[#14452F] bg-[#F3EFE4] border border-[#D4AF37]/40 rounded px-2 py-0.5 tabular-nums shrink-0 mt-1">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>
                        <PracticeAutoLink text={step} />
                      </span>
                    </li>
                  ))}
                </ol>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#D4AF37]/25">
                <section className="bg-[#FAF8F2] border border-[#2E7D32]/25 rounded-md p-5">
                  <h4 className="font-display text-xl font-semibold text-[#14452F] mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2E7D32]" />
                    <span>
                      {isUnit6Article
                        ? 'Modern Relevance'
                        : isUnit8Article
                          ? 'Daily Lifestyle Integration'
                          : isUnit9Article
                            ? 'Traditional Practice & Discipline'
                            : isUnit10Article
                              ? 'Benefits'
                              : isUnit11Article
                                ? 'Practical Daily Application'
                                : isUnit12Article
                                  ? 'Traditional & Scientific Benefits'
                                  : isUnit13Article
                                    ? 'Psychological & Physiological Understanding'
                                    : isUnit14Article
                                      ? 'Contemplative & Practical Relevance'
                                      : isUnit15Article
                                        ? 'Practical Relevance for Modern Yoga Students'
                                        : isUnit16Article
                                          ? 'Relevance to Global Yogic Heritage'
                                          : isUnit17Article
                                            ? 'Takeaways for Aspiring Yoga Instructors'
                                            : isUnit1Article
                                              ? 'Key Takeaways'
                                              : isUnit2Article
                                                ? 'Key Takeaways'
                                                : isUnit3Article
                                                  ? 'Key Takeaways'
                                                  : isUnit4Article
                                                    ? 'Key Takeaways'
                                                    : isUnit5Article
                                                      ? 'Key Takeaways'
                                                      : strings.sectionBenefits}
                    </span>
                  </h4>
                  <ul className="space-y-2 text-sm text-[#2A2018]/85 leading-relaxed list-disc pl-4">
                    {activeTopic.benefits.map((b) => (
                      <li key={b}>
                        <PracticeAutoLink text={b} />
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="bg-[#FAF8F2] border border-[#3B1E14]/20 rounded-md p-5">
                  <h4 className="font-display text-xl font-semibold text-[#3B1E14] mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#3B1E14]" />
                    <span>
                      {isUnit6Article
                        ? 'Cautions & Clarity Notes'
                        : isUnit7Article
                          ? 'Precautions & Applications'
                          : isUnit8Article
                            ? 'Safety Notes & Contraindications'
                            : isUnit9Article
                              ? 'Spiritual Objective & Lineage Notes'
                              : isUnit10Article
                                ? 'Precautions'
                                : isUnit11Article
                                  ? 'Integration Cautions & Clarity Notes'
                                  : isUnit12Article
                                    ? 'Strict Safety Precautions & Contraindications'
                                    : isUnit13Article
                                      ? 'Safety, Precautions & Clarity Notes'
                                      : isUnit14Article
                                        ? 'Distinction from Physical / Modern Views & Clarity Notes'
                                        : isUnit15Article
                                          ? 'Traditional Lineage vs. Historical Scholarship Notes'
                                          : isUnit16Article
                                            ? 'Traditional Accounts vs. Historical Scholarship Notes'
                                            : isUnit17Article
                                              ? 'Common Teaching Pitfalls to Avoid'
                                              : isUnit1Article
                                                ? 'Common Misunderstandings Clarified'
                                                : isUnit2Article
                                                  ? 'Scholarly & Spiritual Perspectives (Evidence Clarity)'
                                                  : isUnit3Article
                                                    ? 'Common Misunderstandings Clarified'
                                                    : isUnit4Article
                                                      ? 'Significance in Classical Yoga & Scholarly Clarity'
                                                      : isUnit5Article
                                                        ? 'Reflection, Practice Points & Classical Clarity'
                                                        : strings.sectionPrecautions}
                    </span>
                  </h4>
                  <ul className="space-y-2 text-sm text-[#2A2018]/85 leading-relaxed list-disc pl-4">
                    {activeTopic.precautions.map((p) => (
                      <li key={p}>
                        <PracticeAutoLink text={p} />
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </>
          )}

          <div className="pt-4 border-t border-[#D4AF37]/25 text-xs text-[#3B1E14]/70">
            <span className="font-semibold text-[#3B1E14]">
              {isUnit6Article
                ? 'Classical / Scriptural Reference'
                : isUnit7Article
                  ? 'Classical / Study Reference'
                  : isUnit8Article
                    ? 'Classical & Scientific Reference'
                    : isUnit9Article
                      ? 'Primary Scriptural & Historical Reference'
                      : isUnit10Article
                        ? 'Classical & Scientific Reference'
                        : isUnit11Article
                          ? 'Primary Scriptural & Philosophical Reference'
                          : isUnit12Article
                            ? 'Primary Classical & Scientific Reference'
                            : isUnit13Article
                              ? 'Primary Scriptural & Scientific Reference'
                              : isUnit14Article
                                ? 'Primary Scriptural & Philosophical Reference'
                                : isUnit15Article
                                  ? 'Primary Scriptural & Historical Reference'
                                  : isUnit16Article
                                    ? 'Primary Scriptural & Historical Reference'
                                    : isUnit17Article
                                      ? 'Classical & Pedagogical Reference'
                                      : isUnit1Article
                                        ? 'Classical & Scriptural Reference'
                                        : isUnit2Article
                                          ? 'Primary Historical & Scriptural Reference'
                                          : isUnit3Article
                                            ? 'Classical Philosophical Reference'
                                            : isUnit4Article
                                              ? 'Classical Textual & Sutra Reference'
                                              : isUnit5Article
                                                ? 'Classical Sutra & Textual Reference'
                                                : strings.referenceLabel}
              :{' '}
            </span>
            {activeTopic.references}
          </div>
        </article>
      </div>

      {/* Future Courses Placeholder Card */}
      <section className="mt-12">
        {FUTURE_COURSES.map((future) => {
          const fcT = FUTURE_COURSE_TRANSLATIONS[future.id];
          const planned =
            language === 'en' ? future.plannedUnits : fcT?.plannedUnits[language] || future.plannedUnits;
          return (
            <div
              key={future.id}
              className="border border-dashed border-[#D4AF37] bg-[#F3EFE4]/60 rounded-md p-6 sm:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="max-w-2xl">
                  <div className="text-xs text-[#3B1E14]/70 mb-1">
                    {strings.futureExpansionEyebrow} ·{' '}
                    {pickBi(fcT?.subtitle, future.subtitle, language)}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#14452F]">
                    {pickBi(fcT?.title, future.title, language)}
                  </h3>
                  <p className="text-sm text-[#2A2018]/80 leading-relaxed mt-2">
                    {pickBi(fcT?.description, future.description, language)}
                  </p>
                </div>
                <div className="md:w-80 shrink-0">
                  <div className="text-xs font-semibold text-[#3B1E14] mb-2">
                    {strings.plannedModulesLabel}
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#14452F] list-disc pl-4">
                    {planned.map((unit) => (
                      <li key={unit}>{unit}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
