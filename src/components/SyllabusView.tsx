import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
} from 'lucide-react';
import {
  FUTURE_COURSES,
  SYLLABUS_COURSES,
  SyllabusChapter,
  SyllabusCourse,
  SyllabusTopic,
  SyllabusUnit,
} from '../data/syllabusData';
import { LanguageCode, UI_STRINGS } from '../data/i18n';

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

    // Keep first unit / active unit open cleanly without expanding all 30 chapters at once
    unitMap[resolvedUnit.id] = true;
    chapMap[resolvedChapter.id] = true;

    setExpandedSections(secMap);
    setExpandedUnits(unitMap);
    setExpandedChapters(chapMap);
    setSelectedTopicId(resolvedTopic.id);
  }, [selectedCourseId, initialUnitId, initialChapterSlug, initialTopicId]);

  let activeUnit: SyllabusUnit = activeCourse.sections[0].units[0];
  let activeChapter: SyllabusChapter = activeUnit.chapters[0];
  let activeTopic: SyllabusTopic = findFirstTopic(activeCourse);
  let activeBreadcrumb = '';

  for (const sec of activeCourse.sections) {
    for (const unit of sec.units) {
      for (const chap of unit.chapters) {
        for (const topic of chap.topics) {
          if (topic.id === selectedTopicId) {
            activeUnit = unit;
            activeChapter = chap;
            activeTopic = topic;
            activeBreadcrumb = `${sec.sectionCode} · ${unit.unitCode}: ${unit.title} · ${chap.chapterCode}: ${chap.title}`;
          }
        }
      }
    }
  }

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
      <div className="border-b border-[#D4AF37]/45 pb-6">
        <p className="text-xs text-[#3B1E14]/65 mb-1">
          Units → Chapters → Topics Hierarchy (English Curriculum Structure)
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F]">
          {strings.navSyllabus}
        </h2>
        <p className="text-sm text-[#2A2018]/80 mt-2 max-w-2xl">
          Structured classical yoga education archive spanning Level 1 (YPI) and Level 2 (YWI &amp; IAYT). Expand any unit and chapter below to explore its complete topic list and lesson outline.
        </p>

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
                    : 'bg-white text-[#14452F] border-[#D4AF37]/50 hover:bg-[#F3EFE4]'
                }`}
              >
                {course.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Course Summary Bar */}
      <div className="bg-[#F3EFE4] border border-[#D4AF37]/40 rounded-md px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-2xl font-semibold text-[#14452F]">
            {activeCourse.title}
          </h3>
          <p className="text-xs text-[#3B1E14]/75 mt-0.5">{activeCourse.summary}</p>
        </div>
        <div className="text-xs font-mono text-[#14452F] tabular-nums whitespace-nowrap shrink-0">
          {activeCourse.totalHours}
        </div>
      </div>

      {/* Split Layout: Collapsible Hierarchy Tree + Topic Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Accordion Tree */}
        <aside className="lg:col-span-5 xl:col-span-4 space-y-3 lg:max-h-[820px] lg:overflow-y-auto lg:pr-1">
          {activeCourse.sections.map((section) => {
            const isSecExpanded = !!expandedSections[section.id];
            return (
              <div
                key={section.id}
                className="border border-[#D4AF37]/35 bg-white rounded-md overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleSection(section.id)}
                  className="w-full text-left px-4 py-3 bg-[#FAF8F2] hover:bg-[#F3EFE4] transition-colors flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div>
                    <div className="text-[11px] font-medium text-[#3B1E14]/70">
                      {section.sectionCode}
                    </div>
                    <div className="font-display text-lg font-semibold text-[#14452F] leading-snug">
                      {section.title}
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
                                {unit.unitCode}: {unit.title}
                              </div>
                              <div className="text-[11px] text-[#3B1E14]/60 mt-0.5 tabular-nums">
                                {unit.chapters.length} Chapters · {topicCount} Topics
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
                                        {chapter.chapterCode} — {chapter.title}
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
                                                {topic.title}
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
        <article className="lg:col-span-7 xl:col-span-8 bg-white border border-[#D4AF37]/40 rounded-md p-6 sm:p-8 lg:p-10 space-y-7">
          {/* Unit Overview Banner */}
          {activeUnit.overview && (
            <div className="bg-[#FAF8F2] border border-[#D4AF37]/35 rounded-md p-4">
              <div className="text-[11px] font-semibold text-[#3B1E14]/70 mb-1">
                {activeUnit.unitCode}: {activeUnit.title} — Unit Overview
              </div>
              <p className="text-xs sm:text-sm text-[#2A2018]/85 leading-relaxed">
                {activeUnit.overview}
              </p>
            </div>
          )}

          {/* Active Topic Header */}
          <div className="border-b border-[#D4AF37]/35 pb-5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#3B1E14]/70 mb-2">
              <span>{activeCourse.code}</span>
              <span aria-hidden="true">·</span>
              <span>{activeBreadcrumb}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {activeTopic.duration}
              </span>
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F] leading-tight text-balance">
              {activeTopic.title}
            </h3>
            {activeTopic.sanskritTerm && (
              <p className="text-sm text-[#3B1E14] mt-2 font-medium">
                {activeTopic.sanskritTerm}
              </p>
            )}
          </div>

          {/* Meaning & Theory */}
          <section>
            <h4 className="font-display text-2xl font-semibold text-[#14452F] mb-2.5 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#D4AF37]" strokeWidth={1.6} />
              <span>{strings.sectionMeaning}</span>
            </h4>
            <p className="text-[15px] text-[#2A2018]/90 leading-[1.75] max-w-[70ch]">
              {activeTopic.meaningTheory}
            </p>
            {activeTopic.isPlaceholder && (
              <div className="mt-4 bg-[#F3EFE4] border border-dashed border-[#D4AF37] rounded-md px-4 py-3 text-xs text-[#3B1E14]">
                Stage 2 Placeholder: Detailed lesson prose, classical citations, and study exercises for this topic will be populated in the next content release.
              </div>
            )}
          </section>

          {/* Complete Topics in Current Chapter (helps scan entire chapter cleanly) */}
          <section className="pt-5 border-t border-[#D4AF37]/25">
            <h4 className="font-display text-xl font-semibold text-[#14452F] mb-3">
              All Topics in {activeChapter.chapterCode} — {activeChapter.title}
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
                      {topic.title}
                    </button>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Step-by-Step Practice */}
          {!activeTopic.isPlaceholder && (
            <>
              <section className="pt-6 border-t border-[#D4AF37]/25">
                <h4 className="font-display text-2xl font-semibold text-[#14452F] mb-3.5">
                  {strings.sectionSteps}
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
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#D4AF37]/25">
                <section className="bg-[#FAF8F2] border border-[#2E7D32]/25 rounded-md p-5">
                  <h4 className="font-display text-xl font-semibold text-[#14452F] mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2E7D32]" />
                    <span>{strings.sectionBenefits}</span>
                  </h4>
                  <ul className="space-y-2 text-sm text-[#2A2018]/85 leading-relaxed list-disc pl-4">
                    {activeTopic.benefits.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </section>

                <section className="bg-[#FAF8F2] border border-[#3B1E14]/20 rounded-md p-5">
                  <h4 className="font-display text-xl font-semibold text-[#3B1E14] mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-[#3B1E14]" />
                    <span>{strings.sectionPrecautions}</span>
                  </h4>
                  <ul className="space-y-2 text-sm text-[#2A2018]/85 leading-relaxed list-disc pl-4">
                    {activeTopic.precautions.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </section>
              </div>
            </>
          )}

          <div className="pt-4 border-t border-[#D4AF37]/25 text-xs text-[#3B1E14]/70">
            <span className="font-semibold text-[#3B1E14]">Reference: </span>
            {activeTopic.references}
          </div>
        </article>
      </div>

      {/* Future Courses Placeholder Card */}
      <section className="mt-12">
        {FUTURE_COURSES.map((future) => (
          <div
            key={future.id}
            className="border border-dashed border-[#D4AF37] bg-[#F3EFE4]/60 rounded-md p-6 sm:p-8"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div className="max-w-2xl">
                <div className="text-xs text-[#3B1E14]/70 mb-1">
                  Future Curriculum Expansion · {future.subtitle}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#14452F]">
                  {future.title}
                </h3>
                <p className="text-sm text-[#2A2018]/80 leading-relaxed mt-2">
                  {future.description}
                </p>
              </div>
              <div className="md:w-80 shrink-0">
                <div className="text-xs font-semibold text-[#3B1E14] mb-2">
                  Planned Study Modules
                </div>
                <ul className="space-y-1.5 text-xs text-[#14452F] list-disc pl-4">
                  {future.plannedUnits.map((unit) => (
                    <li key={unit}>{unit}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
