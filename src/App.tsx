/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { LanguageCode } from './data/i18n';
import { Header, MainTab, NavigationTarget } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { SyllabusView } from './components/SyllabusView';
import { DiseasesView } from './components/DiseasesView';
import { YogaTypesView } from './components/YogaTypesView';
import {
  AsanasShatkarmasMudrasView,
  PracticeSubTab,
} from './components/AsanasShatkarmasMudrasView';
import { MantrasMediaView } from './components/MantrasMediaView';
import { YogaTypeCategory } from './data/excelYogaTypesData';
import { applyRouteSeo, resolveRouteSeo } from './utils/seo';

const VALID_PRACTICE_TABS: PracticeSubTab[] = [
  'asanas',
  'surya',
  'shatkarmas',
  'pranayamas',
  'mudras',
];

const VALID_TYPE_CATEGORIES: YogaTypeCategory[] = [
  'paths',
  'styles',
  'goals',
  'traditional',
];

interface ParsedRoute extends NavigationTarget {
  practiceItemId?: string;
}

function parseInitialPath(): ParsedRoute {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const parts = path.split('/').filter(Boolean);

  if (parts.length === 0) return { tab: 'home' };

  if (parts[0] === 'syllabus') {
    return {
      tab: 'syllabus',
      courseId: parts[1],
      unitId: parts[2],
      chapterSlug: parts[3],
    };
  }
  if (parts[0] === 'diseases') {
    return { tab: 'diseases', diseaseId: parts[1] };
  }
  if (parts[0] === 'types') {
    const cat = parts[1] as YogaTypeCategory | undefined;
    return {
      tab: 'types',
      typeCategory: cat && VALID_TYPE_CATEGORIES.includes(cat) ? cat : undefined,
    };
  }
  if (parts[0] === 'practices') {
    const sub = parts[1] as PracticeSubTab | undefined;
    const validSub = sub && VALID_PRACTICE_TABS.includes(sub) ? sub : undefined;
    return {
      tab: 'practices',
      practiceSubTab: validSub,
      mudraId: validSub === 'mudras' ? parts[2] : undefined,
      practiceItemId: validSub ? parts[2] : undefined,
    };
  }
  if (parts[0] === 'mantras') {
    return { tab: 'mantras', mantraId: parts[1] };
  }

  return { tab: 'home' };
}

function buildRoutePath(target: ParsedRoute): string {
  switch (target.tab) {
    case 'syllabus': {
      const segs = ['syllabus'];
      if (target.courseId) segs.push(target.courseId);
      if (target.courseId && target.unitId) segs.push(target.unitId);
      if (target.courseId && target.unitId && target.chapterSlug) {
        segs.push(target.chapterSlug);
      }
      return `/${segs.join('/')}`;
    }
    case 'diseases':
      return target.diseaseId ? `/diseases/${target.diseaseId}` : '/diseases';
    case 'types':
      return target.typeCategory ? `/types/${target.typeCategory}` : '/types';
    case 'practices': {
      if (!target.practiceSubTab) return '/practices';
      if (target.practiceItemId) {
        return `/practices/${target.practiceSubTab}/${target.practiceItemId}`;
      }
      if (target.practiceSubTab === 'mudras' && target.mudraId) {
        return `/practices/mudras/${target.mudraId}`;
      }
      return `/practices/${target.practiceSubTab}`;
    }
    case 'mantras':
      return target.mantraId ? `/mantras/${target.mantraId}` : '/mantras';
    default:
      return '/';
  }
}

export default function App() {
  const initial = parseInitialPath();

  const [language, setLanguage] = useState<LanguageCode>('en');
  const [activeTab, setActiveTab] = useState<MainTab>(initial.tab);

  const [courseId, setCourseId] = useState<string | undefined>(initial.courseId);
  const [unitId, setUnitId] = useState<string | undefined>(initial.unitId);
  const [chapterSlug, setChapterSlug] = useState<string | undefined>(initial.chapterSlug);
  const [topicId, setTopicId] = useState<string | undefined>(initial.topicId);
  const [diseaseId, setDiseaseId] = useState<string | undefined>(initial.diseaseId);
  const [typeCategory, setTypeCategory] = useState<YogaTypeCategory | undefined>(
    initial.typeCategory
  );
  const [typeId, setTypeId] = useState<string | undefined>(initial.typeId);
  const [practiceSubTab, setPracticeSubTab] = useState<PracticeSubTab | undefined>(
    initial.practiceSubTab
  );
  const [practiceItemId, setPracticeItemId] = useState<string | undefined>(
    initial.practiceItemId
  );
  const [mudraId, setMudraId] = useState<string | undefined>(initial.mudraId);
  const [mantraId, setMantraId] = useState<string | undefined>(initial.mantraId);

  useEffect(() => {
    const onPopState = () => {
      const next = parseInitialPath();
      setActiveTab(next.tab);
      setCourseId(next.courseId);
      setUnitId(next.unitId);
      setChapterSlug(next.chapterSlug);
      setDiseaseId(next.diseaseId);
      setTypeCategory(next.typeCategory);
      setPracticeSubTab(next.practiceSubTab);
      setPracticeItemId(next.practiceItemId);
      setMudraId(next.mudraId);
      setMantraId(next.mantraId);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const meta = resolveRouteSeo(
      {
        tab: activeTab,
        courseId,
        unitId,
        chapterSlug,
        diseaseId,
        typeCategory,
        practiceSubTab,
        practiceItemId: practiceItemId || (practiceSubTab === 'mudras' ? mudraId : undefined),
        mantraId,
      },
      language
    );
    applyRouteSeo(meta);
  }, [
    activeTab,
    courseId,
    unitId,
    chapterSlug,
    diseaseId,
    typeCategory,
    practiceSubTab,
    practiceItemId,
    mudraId,
    mantraId,
    language,
  ]);

  const handleNavigate = (target: NavigationTarget) => {
    setActiveTab(target.tab);
    if (target.tab === 'syllabus') {
      setCourseId(target.courseId);
      setUnitId(target.unitId);
      setChapterSlug(target.chapterSlug);
      setTopicId(target.topicId);
    }
    if (target.diseaseId !== undefined || target.tab === 'diseases') {
      setDiseaseId(target.diseaseId);
    }
    if (target.typeCategory !== undefined || target.tab === 'types') {
      setTypeCategory(target.typeCategory);
    }
    if (target.typeId !== undefined) setTypeId(target.typeId);
    if (target.practiceSubTab !== undefined || target.tab === 'practices') {
      setPracticeSubTab(target.practiceSubTab);
      setPracticeItemId(target.mudraId);
    }
    if (target.mudraId !== undefined || target.tab === 'practices') {
      setMudraId(target.mudraId);
    }
    if (target.mantraId !== undefined || target.tab === 'mantras') {
      setMantraId(target.mantraId);
    }

    const nextPath = buildRoutePath({
      ...target,
      practiceItemId: target.mudraId,
    });
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSyllabusRoute = (
    nextCourseId: string,
    nextUnitId?: string,
    nextChapterSlug?: string,
    nextTopicId?: string
  ) => {
    setCourseId(nextCourseId);
    setUnitId(nextUnitId);
    setChapterSlug(nextChapterSlug);
    setTopicId(nextTopicId);
    const nextPath = buildRoutePath({
      tab: 'syllabus',
      courseId: nextCourseId,
      unitId: nextUnitId,
      chapterSlug: nextChapterSlug,
    });
    if (window.location.pathname !== nextPath) {
      window.history.replaceState({}, '', nextPath);
    }
  };

  const handleSelectPracticeSubTab = (nextSubTab: PracticeSubTab) => {
    setPracticeSubTab(nextSubTab);
    setPracticeItemId(undefined);
    if (nextSubTab !== 'mudras') setMudraId(undefined);
    const nextPath = buildRoutePath({ tab: 'practices', practiceSubTab: nextSubTab });
    if (window.location.pathname !== nextPath) {
      window.history.replaceState({}, '', nextPath);
    }
  };

  const handleSelectMantra = (nextMantraId: string) => {
    setMantraId(nextMantraId);
    const nextPath = buildRoutePath({ tab: 'mantras', mantraId: nextMantraId });
    if (window.location.pathname !== nextPath) {
      window.history.replaceState({}, '', nextPath);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#2A2018]">
      <Header
        activeTab={activeTab}
        language={language}
        onLanguageChange={setLanguage}
        onNavigate={handleNavigate}
      />

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {activeTab === 'home' && (
          <HomeView language={language} onNavigate={handleNavigate} />
        )}

        {activeTab === 'syllabus' && (
          <SyllabusView
            language={language}
            initialCourseId={courseId}
            initialUnitId={unitId}
            initialChapterSlug={chapterSlug}
            initialTopicId={topicId}
            onSelectSyllabusRoute={handleSelectSyllabusRoute}
          />
        )}

        {activeTab === 'diseases' && (
          <DiseasesView language={language} initialDiseaseId={diseaseId} />
        )}

        {activeTab === 'types' && (
          <YogaTypesView
            language={language}
            initialCategory={typeCategory}
            initialTypeId={typeId}
          />
        )}

        {activeTab === 'practices' && (
          <AsanasShatkarmasMudrasView
            language={language}
            initialSubTab={practiceSubTab}
            initialMudraId={mudraId}
            initialItemId={practiceItemId}
            onSelectSubTab={handleSelectPracticeSubTab}
          />
        )}

        {activeTab === 'mantras' && (
          <MantrasMediaView
            language={language}
            initialMantraId={mantraId}
            onSelectMantra={handleSelectMantra}
          />
        )}
      </main>

      <Footer language={language} onNavigate={handleNavigate} />
    </div>
  );
}
