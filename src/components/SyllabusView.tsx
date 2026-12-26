import { useEffect, useState } from 'react';
import { BookOpen, ChevronDown, ChevronRight, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import {
  FUTURE_COURSES,
  SYLLABUS_COURSES,
  SyllabusCourse,
  SyllabusTopic,
} from '../data/syllabusData';
import { LanguageCode, UI_STRINGS } from '../data/i18n';

interface SyllabusViewProps {
  language: LanguageCode;
  initialCourseId?: string;
  initialTopicId?: string;
}

export function SyllabusView({
  language,
  initialCourseId,
  initialTopicId,
}: SyllabusViewProps) {
  const strings = UI_STRINGS[language];

  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    initialCourseId || SYLLABUS_COURSES[0].id
  );
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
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
    const openMap: Record<string, boolean> = {};
    course.sections.forEach((sec) => {
      openMap[sec.id] = true;
    });
    setExpandedSections(openMap);

    if (initialTopicId) {
      const existsInCourse = course.sections.some((s) =>
        s.units.some((u) =>
          u.chapters.some((ch) => ch.topics.some((t) => t.id === initialTopicId))
        )
      );
      if (existsInCourse) {
        setSelectedTopicId(initialTopicId);
        return;
      }
    }
    setSelectedTopicId(findFirstTopic(course).id);
  }, [selectedCourseId, initialTopicId]);

  let activeTopic: SyllabusTopic = findFirstTopic(activeCourse);
  let activeBreadcrumb = '';

  for (const sec of activeCourse.sections) {
    for (const unit of sec.units) {
      for (const chap of unit.chapters) {
        for (const topic of chap.topics) {
          if (topic.id === selectedTopicId) {
            activeTopic = topic;
            activeBreadcrumb = `${sec.sectionCode} · ${unit.unitCode} · ${chap.chapterCode}`;
          }
        }
      }
    }
  }

  const toggleSection = (secId: string) => {
    setExpandedSections((prev) => ({ ...prev, [secId]: !prev[secId] }));
  };

  return (
    <div className="space-y-8">
      {/* Page Title & Course Switcher */}
      <div className="border-b border-[#D4AF37]/45 pb-6">
        <p className="text-xs text-[#3B1E14]/65 mb-1">
          Section → Unit → Chapter → Topic Hierarchy
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F]">
          {strings.navSyllabus}
        </h2>
        <p className="text-sm text-[#2A2018]/80 mt-2 max-w-2xl">
          Structured classical yoga education archive spanning Level 1 (YPI) and Level 2 (YWI &amp; IAYT). Select any topic below to open its full theory, step-by-step practice, benefits, and precautions.
        </p>

        {/* Course Selector Tabs */}
        <div className="flex flex-wrap items-center gap-2 mt-6">
          {SYLLABUS_COURSES.map((course) => {
            const isActive = course.id === selectedCourseId;
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => setSelectedCourseId(course.id)}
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

      {/* Split Layout: Curriculum Tree + Full Topic Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Accordion Tree */}
        <aside className="lg:col-span-5 xl:col-span-4 space-y-3">
          {activeCourse.sections.map((section) => {
            const isExpanded = !!expandedSections[section.id];
            return (
              <div
                key={section.id}
                className="border border-[#D4AF37]/35 bg-white rounded-md overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleSection(section.id)}
                  className="w-full text-left px-4 py-3.5 bg-[#FAF8F2] hover:bg-[#F3EFE4] transition-colors flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-medium text-[#3B1E14]/70">
                      {section.sectionCode}
                    </div>
                    <div className="font-display text-xl font-semibold text-[#14452F] leading-snug">
                      {section.title}
                    </div>
                  </div>
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4 text-[#14452F] shrink-0 mt-1" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-[#14452F] shrink-0 mt-1" />
                  )}
                </button>

                {isExpanded && (
                  <div className="px-4 py-3 space-y-4 border-t border-[#D4AF37]/25">
                    {section.units.map((unit) => (
                      <div key={unit.id}>
                        <div className="text-xs font-semibold text-[#3B1E14] mb-2">
                          {unit.unitCode}: {unit.title}
                        </div>
                        <div className="space-y-3 pl-2.5 border-l border-[#D4AF37]/30">
                          {unit.chapters.map((chapter) => (
                            <div key={chapter.id}>
                              <div className="text-xs text-[#2A2018]/65 mb-1.5">
                                {chapter.chapterCode} · {chapter.title}
                              </div>
                              <ul className="space-y-1">
                                {chapter.topics.map((topic) => {
                                  const isSelected = topic.id === activeTopic.id;
                                  return (
                                    <li key={topic.id}>
                                      <button
                                        type="button"
                                        onClick={() => setSelectedTopicId(topic.id)}
                                        className={`w-full text-left px-2.5 py-2 rounded text-[13px] transition-colors cursor-pointer ${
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
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </aside>

        {/* Right Detailed Topic Reader */}
        <article className="lg:col-span-7 xl:col-span-8 bg-white border border-[#D4AF37]/40 rounded-md p-6 sm:p-8 lg:p-10 space-y-8">
          <div className="border-b border-[#D4AF37]/35 pb-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#3B1E14]/70 mb-2">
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
          </section>

          {/* Step-by-Step Practice */}
          <section className="pt-6 border-t border-[#D4AF37]/25">
            <h4 className="font-display text-2xl font-semibold text-[#14452F] mb-3.5">
              {strings.sectionSteps}
            </h4>
            <ol className="space-y-3">
              {activeTopic.stepByStepPractice.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-[15px] leading-relaxed text-[#2A2018]/90">
                  <span className="font-mono text-xs font-medium text-[#14452F] bg-[#F3EFE4] border border-[#D4AF37]/40 rounded px-2 py-0.5 tabular-nums shrink-0 mt-1">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Benefits & Precautions Two-Column */}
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

          <div className="pt-4 border-t border-[#D4AF37]/25 text-xs text-[#3B1E14]/70">
            <span className="font-semibold text-[#3B1E14]">Classical References: </span>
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
