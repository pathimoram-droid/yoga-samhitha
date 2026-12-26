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

function parseInitialPath(): NavigationTarget {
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
    return {
      tab: 'practices',
      practiceSubTab: sub && VALID_PRACTICE_TABS.includes(sub) ? sub : undefined,
    };
  }
  if (parts[0] === 'mantras') {
    return { tab: 'mantras' };
  }

  return { tab: 'home' };
}

function buildRoutePath(target: NavigationTarget): string {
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
    case 'practices':
      return target.practiceSubTab ? `/practices/${target.practiceSubTab}` : '/practices';
    case 'mantras':
      return '/mantras';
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
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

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
    }
    if (target.mudraId !== undefined) setMudraId(target.mudraId);
    if (target.mantraId !== undefined) setMantraId(target.mantraId);

    const nextPath = buildRoutePath(target);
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
          />
        )}

        {activeTab === 'mantras' && (
          <MantrasMediaView language={language} initialMantraId={mantraId} />
        )}
      </main>

      <Footer language={language} onNavigate={handleNavigate} />
    </div>
  );
}
