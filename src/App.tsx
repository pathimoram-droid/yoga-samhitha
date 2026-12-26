/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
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

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [activeTab, setActiveTab] = useState<MainTab>('home');

  const [courseId, setCourseId] = useState<string | undefined>(undefined);
  const [topicId, setTopicId] = useState<string | undefined>(undefined);
  const [diseaseId, setDiseaseId] = useState<string | undefined>(undefined);
  const [typeCategory, setTypeCategory] = useState<YogaTypeCategory | undefined>(undefined);
  const [typeId, setTypeId] = useState<string | undefined>(undefined);
  const [practiceSubTab, setPracticeSubTab] = useState<PracticeSubTab | undefined>(undefined);
  const [mudraId, setMudraId] = useState<string | undefined>(undefined);
  const [mantraId, setMantraId] = useState<string | undefined>(undefined);

  const handleNavigate = (target: NavigationTarget) => {
    setActiveTab(target.tab);
    if (target.courseId) setCourseId(target.courseId);
    if (target.topicId) setTopicId(target.topicId);
    if (target.diseaseId) setDiseaseId(target.diseaseId);
    if (target.typeCategory) setTypeCategory(target.typeCategory);
    if (target.typeId) setTypeId(target.typeId);
    if (target.practiceSubTab) setPracticeSubTab(target.practiceSubTab);
    if (target.mudraId) setMudraId(target.mudraId);
    if (target.mantraId) setMantraId(target.mantraId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
            initialTopicId={topicId}
          />
        )}

        {activeTab === 'diseases' && (
          <DiseasesView
            language={language}
            initialDiseaseId={diseaseId}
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
          />
        )}

        {activeTab === 'mantras' && (
          <MantrasMediaView
            language={language}
            initialMantraId={mantraId}
          />
        )}
      </main>

      <Footer language={language} onNavigate={handleNavigate} />
    </div>
  );
}
