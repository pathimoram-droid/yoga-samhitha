/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { LanguageCode } from './data/i18n';
import {
  TranslateLangCode,
  applyGoogleTranslateLang,
  getSavedTranslateLang,
  getTranslateOption,
  installReactGoogleTranslateGuard,
  reapplyGoogleTranslate,
} from './utils/googleTranslate';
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
import {
  MantrasMediaView,
  MantraViewMode,
} from './components/MantrasMediaView';
import { LifeStageView } from './components/LifeStageView';
import { PosePracticeGuideView } from './components/PosePracticeGuideView';
import { NewsView } from './components/NewsView';
import { GlobalYouTubeSection } from './components/GlobalYouTubeSection';
import { ContentProtectionShield } from './components/ContentProtectionShield';
import { MantraCategoryId } from './data/mantrasData';
import { LifeStageGender } from './data/lifeStageData';
import { AsanaPostureType, PoseGuideCategory } from './data/posePracticeGuide';
import { YogaTypeCategory } from './data/excelYogaTypesData';
import { applyRouteSeo, resolveRouteSeo } from './utils/seo';
import { PracticeLinkProvider } from './context/PracticeLinkContext';
import { PracticeDetailPage } from './components/PracticeDetailPage';
import { getPracticeBySlug, getPracticeCategoryLabel } from './data/practiceRegistry';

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

const VALID_LIFE_STAGE_GENDERS: LifeStageGender[] = ['male', 'female'];
const VALID_POSE_CATEGORIES: PoseGuideCategory[] = [
  'pranayama',
  'mudras',
  'asanas',
  'meditation',
  'surya',
  'shatkarmas',
  'diet',
];
const VALID_ASANA_POSTURE_TYPES: AsanaPostureType[] = [
  'standing',
  'sitting',
  'supine',
  'prone',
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
    // Redirect overlapping legacy sections cleanly to the unified Pose & Practice Guide
    if (!sub) {
      return { tab: 'pose-guide' };
    }
    if (sub === 'asanas') {
      return { tab: 'pose-guide', poseCategory: 'asanas' };
    }
    if (sub === 'pranayamas') {
      return { tab: 'pose-guide', poseCategory: 'pranayama' };
    }
    if (sub === 'mudras') {
      return { tab: 'pose-guide', poseCategory: 'mudras' };
    }
    const validSub = VALID_PRACTICE_TABS.includes(sub) ? sub : undefined;
    return {
      tab: 'practices',
      practiceSubTab: validSub,
      practiceItemId: validSub ? parts[2] : undefined,
    };
  }
  if (parts[0] === 'mantras') {
    if (parts[1] === 'all') {
      return { tab: 'mantras', mantraCategory: 'all', mantraViewMode: 'list' };
    }
    if (
      parts[1] === 'category' &&
      (parts[2] === 'sacred-mantras' || parts[2] === 'soundscapes')
    ) {
      return { tab: 'mantras', mantraCategory: parts[2], mantraViewMode: 'detail' };
    }
    return { tab: 'mantras', mantraId: parts[1], mantraViewMode: 'detail' };
  }
  if (parts[0] === 'life-stage') {
    const g = parts[1] as LifeStageGender | undefined;
    const validGender = g && VALID_LIFE_STAGE_GENDERS.includes(g) ? g : undefined;
    return {
      tab: 'life-stage',
      lifeStageGender: validGender,
      lifeStageId: validGender ? parts[2] : undefined,
    };
  }
  if (parts[0] === 'pose-guide') {
    const cat = parts[1] as PoseGuideCategory | undefined;
    const validCat = cat && VALID_POSE_CATEGORIES.includes(cat) ? cat : undefined;
    if (validCat === 'asanas') {
      const pt = parts[2] as AsanaPostureType | undefined;
      const validPt = pt && VALID_ASANA_POSTURE_TYPES.includes(pt) ? pt : undefined;
      return {
        tab: 'pose-guide',
        poseCategory: 'asanas',
        posePostureType: validPt,
        poseItemId: validPt ? parts[3] : undefined,
      };
    }
    return {
      tab: 'pose-guide',
      poseCategory: validCat,
      poseItemId: validCat ? parts[2] : undefined,
    };
  }
  if (parts[0] === 'news') {
    return { tab: 'news', newsArticleId: parts[1] };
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
      if (target.mantraViewMode === 'list') return '/mantras/all';
      if (target.mantraId) return `/mantras/${target.mantraId}`;
      if (target.mantraCategory && target.mantraCategory !== 'all') {
        return `/mantras/category/${target.mantraCategory}`;
      }
      return '/mantras';
    case 'life-stage':
      if (target.lifeStageGender && target.lifeStageId) {
        return `/life-stage/${target.lifeStageGender}/${target.lifeStageId}`;
      }
      return '/life-stage';
    case 'pose-guide': {
      if (!target.poseCategory) return '/pose-guide';
      if (target.poseCategory === 'asanas') {
        if (target.posePostureType && target.poseItemId) {
          return `/pose-guide/asanas/${target.posePostureType}/${target.poseItemId}`;
        }
        if (target.posePostureType) {
          return `/pose-guide/asanas/${target.posePostureType}`;
        }
        return '/pose-guide/asanas';
      }
      if (target.poseItemId) {
        return `/pose-guide/${target.poseCategory}/${target.poseItemId}`;
      }
      return `/pose-guide/${target.poseCategory}`;
    }
    case 'news':
      return target.newsArticleId ? `/news/${target.newsArticleId}` : '/news';
    default:
      return '/';
  }
}

function getPracticeSlugFromUrl(): string | undefined {
  const param = new URLSearchParams(window.location.search).get('practice');
  if (param && param.trim()) {
    return param.trim().toLowerCase();
  }
  const hashMatch = window.location.hash.match(/^#\/?practice\/([^/?#]+)/i);
  if (hashMatch && hashMatch[1]) {
    try {
      return decodeURIComponent(hashMatch[1]).trim().toLowerCase();
    } catch {
      return hashMatch[1].trim().toLowerCase();
    }
  }
  return undefined;
}

export default function App() {
  const initial = parseInitialPath();
  const [activePracticeSlug, setActivePracticeSlug] = useState<string | undefined>(() =>
    getPracticeSlugFromUrl()
  );
  const previousScrollRef = useRef<number>(0);
  const activePracticeEntry = getPracticeBySlug(activePracticeSlug);

  const [translateLang, setTranslateLang] = useState<TranslateLangCode>(() =>
    getSavedTranslateLang()
  );
  const [language, setLanguage] = useState<LanguageCode>(
    () => getTranslateOption(getSavedTranslateLang()).appLang
  );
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
  const [mantraCategory, setMantraCategory] = useState<MantraCategoryId | 'all' | undefined>(
    initial.mantraCategory
  );
  const [mantraViewMode, setMantraViewMode] = useState<MantraViewMode | undefined>(
    initial.mantraViewMode
  );
  const [lifeStageGender, setLifeStageGender] = useState<LifeStageGender | undefined>(
    initial.lifeStageGender
  );
  const [lifeStageId, setLifeStageId] = useState<string | undefined>(initial.lifeStageId);
  const [poseCategory, setPoseCategory] = useState<PoseGuideCategory | undefined>(
    initial.poseCategory
  );
  const [posePostureType, setPosePostureType] = useState<AsanaPostureType | undefined>(
    initial.posePostureType
  );
  const [poseItemId, setPoseItemId] = useState<string | undefined>(initial.poseItemId);
  const [newsArticleId, setNewsArticleId] = useState<string | undefined>(
    initial.newsArticleId
  );

  useEffect(() => {
    installReactGoogleTranslateGuard();
    const saved = getSavedTranslateLang();
    if (saved !== 'en') {
      applyGoogleTranslateLang(saved, { reloadOnEnglish: false });
    }
    const canonicalInitial = buildRoutePath(initial);
    if (
      window.location.pathname.startsWith('/practices') &&
      initial.tab === 'pose-guide' &&
      window.location.pathname !== canonicalInitial
    ) {
      window.history.replaceState({}, '', canonicalInitial);
    }
  }, []);

  const handleTranslateLangChange = (next: TranslateLangCode) => {
    setTranslateLang(next);
    setLanguage(getTranslateOption(next).appLang);
    applyGoogleTranslateLang(next, { reloadOnEnglish: true });
  };

  useEffect(() => {
    if (translateLang !== 'en') {
      reapplyGoogleTranslate();
    }
  }, [
    translateLang,
    activeTab,
    courseId,
    unitId,
    chapterSlug,
    topicId,
    diseaseId,
    typeCategory,
    typeId,
    practiceSubTab,
    practiceItemId,
    mudraId,
    mantraId,
    lifeStageGender,
    lifeStageId,
    poseCategory,
    posePostureType,
    poseItemId,
    newsArticleId,
    activePracticeSlug,
  ]);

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
      setLifeStageGender(next.lifeStageGender);
      setLifeStageId(next.lifeStageId);
      setPoseCategory(next.poseCategory);
      setPosePostureType(next.posePostureType);
      setPoseItemId(next.poseItemId);
      setNewsArticleId(next.newsArticleId);
      setActivePracticeSlug(getPracticeSlugFromUrl());
    };
    const onHashChange = () => {
      setActivePracticeSlug(getPracticeSlugFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  useEffect(() => {
    if (activePracticeEntry) {
      const cat = getPracticeCategoryLabel(activePracticeEntry.category);
      document.title = `${activePracticeEntry.canonicalName} — ${cat} Guide | Yoga Samhitha`;
      return;
    }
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
        lifeStageGender,
        lifeStageId,
        poseCategory,
        posePostureType,
        poseItemId,
        newsArticleId,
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
    lifeStageGender,
    lifeStageId,
    poseCategory,
    posePostureType,
    poseItemId,
    newsArticleId,
    activePracticeEntry,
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
    if (target.tab === 'mantras') {
      setMantraId(target.mantraId);
      setMantraCategory(target.mantraCategory);
      setMantraViewMode(target.mantraViewMode || 'detail');
    }
    if (target.tab === 'life-stage') {
      setLifeStageGender(target.lifeStageGender);
      setLifeStageId(target.lifeStageId);
    }
    if (target.tab === 'pose-guide') {
      setPoseCategory(target.poseCategory);
      setPosePostureType(target.posePostureType);
      setPoseItemId(target.poseItemId);
    }
    if (target.tab === 'news') {
      setNewsArticleId(target.newsArticleId);
    }

    setActivePracticeSlug(undefined);
    const nextPath = buildRoutePath({
      ...target,
      practiceItemId: target.mudraId,
    });
    if (window.location.pathname !== nextPath || window.location.search) {
      window.history.pushState({}, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPractice = (slug: string) => {
    const entry = getPracticeBySlug(slug);
    if (!entry) return;
    if (!activePracticeSlug) {
      previousScrollRef.current = window.scrollY;
    }
    setActivePracticeSlug(entry.slug);
    const url = new URL(window.location.href);
    url.searchParams.set('practice', entry.slug);
    window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleClosePractice = () => {
    const savedScroll = previousScrollRef.current;
    setActivePracticeSlug(undefined);
    const url = new URL(window.location.href);
    url.searchParams.delete('practice');
    const cleanHash = /^#\/?practice\//i.test(url.hash) ? '' : url.hash;
    const cleanUrl = `${url.pathname}${url.search}${cleanHash}`;
    window.history.replaceState({}, '', cleanUrl);
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: savedScroll, behavior: 'auto' });
    });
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

  const handleSelectMantra = (nextMantraId: string, nextCategory?: MantraCategoryId) => {
    setMantraId(nextMantraId);
    setMantraCategory(nextCategory);
    setMantraViewMode('detail');
    const nextPath = buildRoutePath({ tab: 'mantras', mantraId: nextMantraId });
    if (window.location.pathname !== nextPath) {
      window.history.replaceState({}, '', nextPath);
    }
  };

  const handleSelectLifeStage = (
    nextGender?: LifeStageGender,
    nextStageId?: string
  ) => {
    setLifeStageGender(nextGender);
    setLifeStageId(nextStageId);
    const nextPath = buildRoutePath({
      tab: 'life-stage',
      lifeStageGender: nextGender,
      lifeStageId: nextStageId,
    });
    if (window.location.pathname !== nextPath) {
      window.history.replaceState({}, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectNewsArticle = (nextArticleId: string) => {
    setNewsArticleId(nextArticleId);
    const nextPath = buildRoutePath({ tab: 'news', newsArticleId: nextArticleId });
    if (window.location.pathname !== nextPath) {
      window.history.replaceState({}, '', nextPath);
    }
  };

  const handleSelectDisease = (nextDiseaseId?: string) => {
    setDiseaseId(nextDiseaseId);
    const nextPath = buildRoutePath({ tab: 'diseases', diseaseId: nextDiseaseId });
    if (window.location.pathname !== nextPath) {
      window.history.replaceState({}, '', nextPath);
    }
  };

  const handleSelectPoseGuide = (
    nextCategory?: PoseGuideCategory,
    nextPostureType?: AsanaPostureType,
    nextItemId?: string
  ) => {
    setPoseCategory(nextCategory);
    setPosePostureType(nextPostureType);
    setPoseItemId(nextItemId);
    const nextPath = buildRoutePath({
      tab: 'pose-guide',
      poseCategory: nextCategory,
      posePostureType: nextPostureType,
      poseItemId: nextItemId,
    });
    if (window.location.pathname !== nextPath) {
      window.history.replaceState({}, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <PracticeLinkProvider
      openPractice={handleOpenPractice}
      activePracticeSlug={activePracticeEntry?.slug}
    >
      <div className="min-h-screen flex flex-col text-[#2A2018]">
        <ContentProtectionShield />
        <Header
          activeTab={activeTab}
          language={language}
          translateLang={translateLang}
          onLanguageChange={setLanguage}
          onTranslateLangChange={handleTranslateLangChange}
          onNavigate={handleNavigate}
        />

        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          {activePracticeEntry ? (
            <PracticeDetailPage
              entry={activePracticeEntry}
              onBack={handleClosePractice}
            />
          ) : (
            <>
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
          <DiseasesView
            language={language}
            initialDiseaseId={diseaseId}
            onSelectDisease={handleSelectDisease}
          />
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
            initialCategory={mantraCategory}
            initialViewMode={mantraViewMode}
            onSelectMantra={handleSelectMantra}
          />
        )}

        {activeTab === 'life-stage' && (
          <LifeStageView
            language={language}
            gender={lifeStageGender}
            stageId={lifeStageId}
            onSelectStage={handleSelectLifeStage}
          />
        )}

        {activeTab === 'pose-guide' && (
          <PosePracticeGuideView
            language={language}
            category={poseCategory}
            postureType={posePostureType}
            itemId={poseItemId}
            onSelectRoute={handleSelectPoseGuide}
          />
        )}

              {activeTab === 'news' && (
                <NewsView
                  language={language}
                  initialArticleId={newsArticleId}
                  onSelectArticle={handleSelectNewsArticle}
                />
              )}
            </>
          )}
        </main>

        <GlobalYouTubeSection language={language} />

        <Footer language={language} onNavigate={handleNavigate} />
      </div>
    </PracticeLinkProvider>
  );
}
