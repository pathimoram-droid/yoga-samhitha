import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Globe,
  Menu,
  Search,
  X,
} from 'lucide-react';
import { LanguageCode, UI_STRINGS } from '../data/i18n';
import {
  TRANSLATE_LANG_OPTIONS,
  TranslateLangCode,
  getTranslateOption,
} from '../utils/googleTranslate';
import { FUTURE_COURSES, SYLLABUS_COURSES } from '../data/syllabusData';
import {
  HEALTH_CONDITION_CATEGORIES,
  HEALTH_CONDITIONS_15,
} from '../data/healthConditions15';
import { THERAPY_TABS, THERAPY_TOPICS } from '../data/therapyTopics';
import {
  YOGA_TYPE_TABS,
  YOGA_TYPES_DATA,
  YogaTypeCategory,
} from '../data/excelYogaTypesData';
import {
  MANTRAS_CATEGORIES,
  MANTRAS_DATA,
  MantraCategoryId,
} from '../data/mantrasData';
import {
  CATALOG_ASANAS_24,
  CATALOG_MEDITATION_GUIDE,
  CATALOG_MUDRAS_21,
  CATALOG_PRANAYAMAS_16,
  CATALOG_RELAXATIONS_6,
  DINACHARYA_SCHEDULE,
  SHATKARMAS_DETAIL_6,
  SURYA_NAMASKAR_12,
  YOGIC_DIET_GUNAS,
} from '../data/poseGuideCatalog';
import {
  SHATKARMAS_6,
} from '../data/mudrasMantrasData';
import { NEWS_ARTICLES } from '../data/newsData';
import { STRENGTH_GUIDE_ARTICLE } from '../data/strengthGuideArticle';
import {
  LifeStageGender,
  getLifeStagesByGender,
  pickText,
} from '../data/lifeStageData';
import {
  ASANA_POSTURE_TYPES,
  AsanaPostureType,
  POSE_GUIDE_CATEGORIES,
  POSE_GUIDE_ITEMS,
  PoseGuideCategory,
  getPoseGuideCategoryMeta,
} from '../data/posePracticeGuide';
import {
  FUTURE_COURSE_TRANSLATIONS,
  SECTION_TRANSLATIONS,
  UNIT_TRANSLATIONS,
  YOGA_TYPE_NAME_TRANSLATIONS,
  YOGA_TYPE_TAB_TRANSLATIONS,
  pickBi,
} from '../data/translations/contentTranslations';
import {
  localizeChapterCode,
  localizeChapterTitle,
  localizeTopicTitle,
} from '../data/translations/syllabusTopicLocalizer';
import { SafeImage } from './SafeImage';
import { PracticeSubTab } from './AsanasShatkarmasMudrasView';

export const LOGO_SRC = '/assets/aistudio/Serene_Yoga_Nature_Emblem_d273e804.png';
export const LOGO_FALLBACK_SRC = '/logo.png';

export type MainTab =
  | 'home'
  | 'syllabus'
  | 'diseases'
  | 'types'
  | 'practices'
  | 'mantras'
  | 'life-stage'
  | 'pose-guide'
  | 'news';

export interface NavigationTarget {
  tab: MainTab;
  courseId?: string;
  unitId?: string;
  chapterSlug?: string;
  topicId?: string;
  diseaseId?: string;
  typeCategory?: YogaTypeCategory;
  typeId?: string;
  practiceSubTab?: PracticeSubTab;
  mudraId?: string;
  mantraId?: string;
  mantraCategory?: MantraCategoryId | 'all';
  mantraViewMode?: 'detail' | 'list';
  lifeStageGender?: LifeStageGender;
  lifeStageId?: string;
  poseCategory?: PoseGuideCategory;
  posePostureType?: AsanaPostureType;
  poseItemId?: string;
  newsArticleId?: string;
}

interface SearchHit {
  id: string;
  title: string;
  domain: string;
  excerpt: string;
  keywords?: string;
  target: NavigationTarget;
}

interface HeaderProps {
  activeTab: MainTab;
  language: LanguageCode;
  translateLang: TranslateLangCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onTranslateLangChange: (lang: TranslateLangCode) => void;
  onNavigate: (target: NavigationTarget) => void;
}

const CONDITION_GROUP_CATEGORIES = HEALTH_CONDITION_CATEGORIES.filter(
  (c) => c.id !== 'all'
);

export function Header({
  activeTab,
  language,
  translateLang,
  onLanguageChange,
  onTranslateLangChange,
  onNavigate,
}: HeaderProps) {
  const strings = UI_STRINGS[language];
  const [query, setQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  // Desktop hover flyout state
  const [openMenu, setOpenMenu] = useState<MainTab | null>(null);
  const [hoveredCourseId, setHoveredCourseId] = useState<string>(SYLLABUS_COURSES[0].id);
  const [hoveredUnitId, setHoveredUnitId] = useState<string>(
    SYLLABUS_COURSES[0].sections[0].units[0].id
  );
  const [hoveredTypeCat, setHoveredTypeCat] = useState<YogaTypeCategory>('paths');
  const [hoveredMantraCat, setHoveredMantraCat] =
    useState<MantraCategoryId>('sacred-mantras');

  // Mobile drawer accordion state
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const searchBoxRef = useRef<HTMLDivElement>(null);
  const langBoxRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeLangOption = getTranslateOption(translateLang);

  const maleStages = getLifeStagesByGender('male');
  const femaleStages = getLifeStagesByGender('female');

  const scheduleClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  };

  const cancelClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleOpenMenu = (menu: MainTab) => {
    cancelClose();
    setOpenMenu(menu);
  };

  const go = (target: NavigationTarget) => {
    cancelClose();
    setOpenMenu(null);
    setMobileOpen(false);
    setIsSearchOpen(false);
    setIsLangOpen(false);
    onNavigate(target);
  };

  const searchIndex = useMemo<SearchHit[]>(() => {
    const items: SearchHit[] = [];

    // 1. Types & Paths (20 entries)
    YOGA_TYPES_DATA.forEach((t) => {
      items.push({
        id: `type-${t.id}`,
        title: pickBi(YOGA_TYPE_NAME_TRANSLATIONS[t.id], t.name, language),
        domain: 'Types & Paths',
        excerpt: t.tagline,
        keywords: [t.name, t.meaning, t.coreTechniques, t.what].filter(Boolean).join(' '),
        target: { tab: 'types', typeCategory: t.category, typeId: t.id },
      });
    });

    // 2. Diseases & Yoga Therapy (All 15 Health Conditions)
    const conditionIds = new Set<string>();
    HEALTH_CONDITIONS_15.forEach((cond) => {
      conditionIds.add(cond.id);
      const catMeta = HEALTH_CONDITION_CATEGORIES.find((c) => c.id === cond.category);
      items.push({
        id: `condition-${cond.id}`,
        title: cond.name,
        domain: catMeta ? `${catMeta.label} · Diseases & Therapy` : 'Diseases & Yoga Therapy',
        excerpt: cond.therapeuticGoal,
        keywords: [
          cond.usefulAsanas,
          cond.recommendedPranayama,
          cond.keyBenefits,
          cond.safetyPrecautions,
        ].join(' '),
        target: { tab: 'diseases', diseaseId: cond.id },
      });
    });

    // Keep any extra legacy THERAPY_TOPICS not covered by the 15 conditions
    THERAPY_TOPICS.forEach((topic) => {
      if (conditionIds.has(topic.id)) return;
      const tabMeta = THERAPY_TABS.find((t) => t.id === topic.tab);
      items.push({
        id: `disease-${topic.id}`,
        title: pickText(topic.title, language),
        domain: tabMeta ? pickText(tabMeta.label, language) : strings.navDiseases,
        excerpt: pickText(topic.shortDesc, language),
        target: { tab: 'diseases', diseaseId: topic.id },
      });
    });

    // 3. Pose & Practice Guide — 24 Asanas
    CATALOG_ASANAS_24.forEach((asana) => {
      const groupLabel =
        asana.groupId === 'standing'
          ? 'Standing'
          : asana.groupId === 'sitting'
            ? 'Sitting'
            : 'Lying / Sleeping';
      items.push({
        id: `guide-asana-${asana.id}`,
        title: asana.name,
        domain: `${groupLabel} Asana · Pose & Practice Guide`,
        excerpt: asana.summary,
        keywords: [asana.benefits, asana.steps, asana.precautions].join(' '),
        target: {
          tab: 'pose-guide',
          poseCategory: 'asanas',
          posePostureType: asana.postureType,
          poseItemId: asana.id,
        },
      });
    });

    // 4. Pose & Practice Guide — 16 Pranayamas
    CATALOG_PRANAYAMAS_16.forEach((pr) => {
      items.push({
        id: `guide-pranayama-${pr.id}`,
        title: pr.name,
        domain: 'Pranayama · Pose & Practice Guide',
        excerpt: pr.purpose,
        keywords: [pr.meaning, pr.benefits, pr.technique, pr.target, pr.suitable].join(' '),
        target: {
          tab: 'pose-guide',
          poseCategory: 'pranayama',
          poseItemId: pr.id,
        },
      });
    });

    // 5. Pose & Practice Guide — 21 Mudras
    CATALOG_MUDRAS_21.forEach((mudra) => {
      items.push({
        id: `guide-mudra-${mudra.id}`,
        title: mudra.name,
        domain: 'Mudras · Pose & Practice Guide',
        excerpt: `${mudra.meaning} — ${mudra.benefits}`,
        keywords: [mudra.handPosition, mudra.targetArea, mudra.precautions].join(' '),
        target: {
          tab: 'pose-guide',
          poseCategory: 'mudras',
          poseItemId: mudra.id,
        },
      });
    });

    // 6. Pose & Practice Guide — Meditation (Dhyana) & 6 Relaxations
    items.push({
      id: 'guide-meditation-dhyana',
      title: 'Meditation (Dhyana) — 7-Step Guide',
      domain: 'Meditation & Relaxation · Pose & Practice Guide',
      excerpt: CATALOG_MEDITATION_GUIDE.definition,
      keywords: CATALOG_MEDITATION_GUIDE.steps.join(' '),
      target: {
        tab: 'pose-guide',
        poseCategory: 'meditation',
        poseItemId: 'dhyana-meditation',
      },
    });
    CATALOG_RELAXATIONS_6.forEach((rel) => {
      items.push({
        id: `guide-relaxation-${rel.id}`,
        title: rel.name,
        domain: 'Relaxation · Pose & Practice Guide',
        excerpt: rel.detail,
        target: {
          tab: 'pose-guide',
          poseCategory: 'meditation',
          poseItemId: rel.id,
        },
      });
    });

    // 6b. Pose & Practice Guide — Surya Namaskar (12), Shatkarmas (6), Diet & Dinacharya
    SURYA_NAMASKAR_12.forEach((step) => {
      items.push({
        id: `guide-surya-${step.id}`,
        title: `Surya Namaskar Step ${step.step}: ${step.pose}`,
        domain: 'Surya Namaskar · Pose & Practice Guide',
        excerpt: `${step.mantra} · Breath: ${step.breath} — ${step.benefits}`,
        keywords: [step.instruction, step.precautions].join(' '),
        target: {
          tab: 'pose-guide',
          poseCategory: 'surya',
          poseItemId: step.id,
        },
      });
    });

    SHATKARMAS_DETAIL_6.forEach((kriya) => {
      items.push({
        id: `guide-shatkarma-${kriya.id}`,
        title: kriya.name,
        domain: 'Shatkarmas · Pose & Practice Guide',
        excerpt: kriya.purpose,
        keywords: [kriya.subtypes, kriya.method, kriya.benefits, kriya.safetyWarnings].join(' '),
        target: {
          tab: 'pose-guide',
          poseCategory: 'shatkarmas',
          poseItemId: kriya.id,
        },
      });
    });

    YOGIC_DIET_GUNAS.forEach((guna) => {
      items.push({
        id: `guide-diet-${guna.id}`,
        title: guna.name,
        domain: 'Yogic Diet & Dinacharya · Pose & Practice Guide',
        excerpt: guna.tagline,
        keywords: [guna.characteristics, guna.examples, guna.effects, guna.guidance].join(' '),
        target: {
          tab: 'pose-guide',
          poseCategory: 'diet',
          poseItemId: guna.id,
        },
      });
    });

    DINACHARYA_SCHEDULE.forEach((slot) => {
      items.push({
        id: `guide-dina-${slot.id}`,
        title: `Dinacharya: ${slot.phase} (${slot.time})`,
        domain: 'Yogic Diet & Dinacharya · Pose & Practice Guide',
        excerpt: slot.routine,
        keywords: slot.tip,
        target: {
          tab: 'pose-guide',
          poseCategory: 'diet',
          poseItemId: slot.id,
        },
      });
    });

    // 7. Mantras & Soundscapes — All 10 Sacred Mantras + 3 Soundscapes
    MANTRAS_DATA.forEach((mn) => {
      items.push({
        id: `mantra-${mn.id}`,
        title: mn.title,
        domain: `${mn.categoryLabel} · Mantras & Soundscapes`,
        excerpt: mn.purpose,
        keywords: [
          mn.transliteration || '',
          mn.subtitle,
          mn.steps.join(' '),
          mn.countAndDuration,
          mn.bestTimingAndTips,
        ].join(' '),
        target: {
          tab: 'mantras',
          mantraCategory: mn.category,
          mantraId: mn.id,
          mantraViewMode: 'detail',
        },
      });
    });

    // 7b. Latest News & Articles
    NEWS_ARTICLES.forEach((article) => {
      const extraKeywords =
        article.id === STRENGTH_GUIDE_ARTICLE.id
          ? 'physical strength isometric endurance sthira sukham asanam phalakasana plank virabhadrasana warrior ii utkatasana chair adho mukha svanasana downward dog setu bandhasana bridge hatha yoga pradipika progressive overload neuromuscular WHO'
          : article.body.en.join(' ');
      items.push({
        id: `news-${article.id}`,
        title: pickText(article.title, language),
        domain: `Article · ${strings.navNews}`,
        excerpt: pickText(article.summary, language),
        keywords: extraKeywords,
        target: { tab: 'news', newsArticleId: article.id },
      });
    });

    // 8. Shatkarmas & Syllabus
    SHATKARMAS_6.forEach((s) => {
      items.push({
        id: `shatkarma-${s.id}`,
        title: `${s.name} (${s.sanskrit})`,
        domain: strings.subTabShatkarmas,
        excerpt: s.purpose,
        target: { tab: 'practices', practiceSubTab: 'shatkarmas' },
      });
    });

    SYLLABUS_COURSES.forEach((course) => {
      course.sections.forEach((sec) => {
        sec.units.forEach((unit) => {
          unit.chapters.forEach((chap) => {
            chap.topics.forEach((topic) => {
              items.push({
                id: `topic-${topic.id}`,
                title: localizeTopicTitle(topic.title, language),
                domain: `${course.level} · ${strings.navSyllabus}`,
                excerpt: `${pickBi(SECTION_TRANSLATIONS[sec.id]?.title, sec.title, language)} · ${localizeChapterTitle(chap.title, language)}`,
                target: {
                  tab: 'syllabus',
                  courseId: course.id,
                  unitId: unit.id,
                  chapterSlug: chap.slug || chap.id,
                  topicId: topic.id,
                },
              });
            });
          });
        });
      });
    });

    return items;
  }, [language, strings]);

  const searchResults = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];

    const scored: { item: SearchHit; score: number }[] = [];
    for (const item of searchIndex) {
      const titleL = item.title.toLowerCase();
      const domainL = item.domain.toLowerCase();
      const excerptL = item.excerpt.toLowerCase();
      const kwL = (item.keywords || '').toLowerCase();

      let score = 0;
      if (titleL === trimmed) score = 100;
      else if (titleL.startsWith(trimmed)) score = 80;
      else if (titleL.includes(trimmed)) score = 60;
      else if (domainL.includes(trimmed)) score = 30;
      else if (excerptL.includes(trimmed)) score = 20;
      else if (kwL.includes(trimmed)) score = 10;

      if (score > 0) {
        scored.push({ item, score });
      }
    }

    scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
    return scored.slice(0, 12).map((s) => s.item);
  }, [query, searchIndex]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
      if (langBoxRef.current && !langBoxRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setIsSearchOpen(false);
        setIsLangOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEsc);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const hoveredCourse =
    SYLLABUS_COURSES.find((c) => c.id === hoveredCourseId) || SYLLABUS_COURSES[0];

  const hoveredCourseUnits = useMemo(() => {
    return hoveredCourse.sections.flatMap((sec) =>
      sec.units.map((unit) => ({
        ...unit,
        sectionId: sec.id,
        sectionCode: sec.sectionCode,
      }))
    );
  }, [hoveredCourse]);

  const activeUnit =
    hoveredCourseUnits.find((u) => u.id === hoveredUnitId) || hoveredCourseUnits[0];

  const hoveredTypeEntries = useMemo(
    () => YOGA_TYPES_DATA.filter((item) => item.category === hoveredTypeCat),
    [hoveredTypeCat]
  );

  const navTriggerClass = (tab: MainTab) =>
    `relative px-2.5 xl:px-3 py-3 text-[12px] xl:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors inline-flex items-center gap-1 cursor-pointer ${
      activeTab === tab || openMenu === tab
        ? 'text-[#D4AF37]'
        : 'text-[#FAF8F2]/92 hover:text-[#D4AF37]'
    }`;

  return (
    <header className="w-full sticky top-0 z-[1000] shadow-[0_6px_24px_rgba(14,49,33,0.22)]">
      {/* Row 1: Top Brand Bar with Rich, Vivid Panoramic Ashram Background */}
      <div className="ashram-header-bg relative z-30 border-b border-[#D4AF37]/50">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <button
            type="button"
            onClick={() => go({ tab: 'home' })}
            className="flex items-center gap-3.5 text-left group shrink-0 cursor-pointer bg-[#0E3121]/58 hover:bg-[#0E3121]/68 backdrop-blur-[4px] border border-[#D4AF37]/50 rounded-xl px-3 py-1.5 shadow-[0_4px_16px_rgba(14,49,33,0.35)] transition-colors w-fit max-w-full"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-[#D4AF37] bg-white shadow-md shrink-0">
              <SafeImage
                src={LOGO_SRC}
                fallbackSrc={LOGO_FALLBACK_SRC}
                alt={strings.brandTitle}
                className="w-full h-full object-cover"
                fallbackTitle="YS"
              />
            </div>
            <div className="min-w-0">
              <h1 className="notranslate font-display text-2xl sm:text-[30px] font-bold tracking-[0.06em] text-[#FAF8F2] leading-none group-hover:text-[#F6E3A1] transition-colors whitespace-nowrap [text-shadow:0_2px_6px_rgba(14,49,33,0.75)]">
                {strings.brandTitle}
              </h1>
              <p
                className="notranslate text-[11px] sm:text-xs text-[#F6E3A1] mt-1 tracking-wide truncate [text-shadow:0_1px_4px_rgba(14,49,33,0.8)]"
                translate="no"
              >
                {strings.brandSubtitle}
              </p>
            </div>
          </button>

          {/* Search + Compact Single-Button Language Dropdown */}
          <div className="flex items-center gap-2.5 w-full lg:w-auto lg:min-w-[440px]">
            <div ref={searchBoxRef} className="relative flex-1 min-w-0">
              <Search
                className="w-4 h-4 text-[#14452F]/70 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.75}
              />
              <input
                type="text"
                value={query}
                onFocus={() => setIsSearchOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIsSearchOpen(true);
                }}
                placeholder={strings.searchPlaceholder}
                aria-label={strings.searchPlaceholder}
                className="w-full bg-white/[0.92] backdrop-blur-[8px] border border-[#D4AF37]/70 rounded-md pl-9 pr-8 py-2 text-sm text-[#2A2018] placeholder:text-[#3B1E14]/55 shadow-[0_3px_12px_rgba(14,49,33,0.2)] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/70 focus:border-[#14452F] transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={strings.clearSearchLabel}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#3B1E14]/55 hover:text-[#14452F] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {isSearchOpen && query.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-[calc(100%+6px)] bg-white border border-[#D4AF37]/70 rounded-md shadow-2xl max-h-[380px] overflow-y-auto z-[1100]">
                  {searchResults.length === 0 ? (
                    <div className="px-4 py-6 text-sm text-[#3B1E14]/65 text-center">
                      {strings.noSearchResults}
                    </div>
                  ) : (
                    <ul className="divide-y divide-[#FAF8F2]">
                      {searchResults.map((hit) => (
                        <li key={hit.id}>
                          <button
                            type="button"
                            onClick={() => {
                              go(hit.target);
                              setQuery('');
                            }}
                            className="w-full text-left px-4 py-2.5 hover:bg-[#FAF8F2] transition-colors flex items-start justify-between gap-3 cursor-pointer"
                          >
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-[#14452F] truncate">
                                {hit.title}
                              </div>
                              <div className="text-xs text-[#3B1E14]/65 truncate mt-0.5">
                                {hit.domain} · {hit.excerpt}
                              </div>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-1" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            {/* Compact Single-Button Language Dropdown (EN, TE, HI) */}
            <div ref={langBoxRef} className="relative shrink-0 notranslate">
              <button
                type="button"
                onClick={() => setIsLangOpen((prev) => !prev)}
                aria-label={strings.selectLanguageLabel}
                aria-expanded={isLangOpen}
                aria-haspopup="listbox"
                className="inline-flex items-center gap-1.5 bg-white/[0.94] backdrop-blur-[8px] border border-[#D4AF37]/75 hover:border-[#14452F] rounded-md px-3 py-2 text-xs sm:text-sm font-semibold text-[#14452F] shadow-[0_3px_12px_rgba(14,49,33,0.2)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[#14452F]" strokeWidth={1.75} />
                <span>{activeLangOption.nativeShort}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#3B1E14]/70 transition-transform ${
                    isLangOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isLangOpen && (
                <div
                  role="listbox"
                  aria-label={strings.selectLanguageLabel}
                  className="absolute right-0 top-[calc(100%+6px)] min-w-[188px] bg-white border border-[#D4AF37]/70 rounded-md shadow-2xl py-1 z-[1100]"
                >
                  {TRANSLATE_LANG_OPTIONS.map((opt) => {
                    const isSelected = opt.code === translateLang;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          onLanguageChange(opt.appLang);
                          onTranslateLangChange(opt.code);
                          setIsLangOpen(false);
                        }}
                        className={`w-full text-left px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          isSelected
                            ? 'bg-[#14452F] text-[#FAF8F2]'
                            : 'text-[#14452F] hover:bg-[#FAF8F2] hover:text-[#2E7D32]'
                        }`}
                      >
                        {opt.dropdownLabel}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Single Clean Dark Forest Green Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        onMouseLeave={scheduleClose}
        className="bg-[#14452F] text-[#FAF8F2] relative z-20 border-b-2 border-[#D4AF37]/70 shadow-sm"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Desktop Navigation (9 Items cleanly aligned) */}
          <div className="hidden lg:flex items-center justify-between w-full gap-0.5">
            <div className="flex items-center gap-0.5">
              {/* 1. Home */}
              <button
                type="button"
                onMouseEnter={() => {
                  cancelClose();
                  setOpenMenu(null);
                }}
                onClick={() => go({ tab: 'home' })}
                className={navTriggerClass('home')}
              >
                <span className="notranslate" translate="no">{strings.navHome}</span>
                {activeTab === 'home' && (
                  <span className="absolute left-2.5 right-2.5 bottom-0 h-[2px] bg-[#D4AF37]" />
                )}
              </button>

              {/* 2. Yoga Syllabus */}
              <div
                className="relative"
                onMouseEnter={() => handleOpenMenu('syllabus')}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  onClick={() => go({ tab: 'syllabus', courseId: 'level-1-ypi' })}
                  className={navTriggerClass('syllabus')}
                  aria-expanded={openMenu === 'syllabus'}
                >
                  <span className="notranslate" translate="no">{strings.navSyllabus}</span>
                  <ChevronDown className="w-3 h-3 opacity-80" />
                  {activeTab === 'syllabus' && (
                    <span className="absolute left-2.5 right-2.5 bottom-0 h-[2px] bg-[#D4AF37]" />
                  )}
                </button>

                {openMenu === 'syllabus' && (
                  <div
                    onMouseEnter={cancelClose}
                    className="absolute left-0 top-full w-[860px] max-w-[92vw] bg-white text-[#2A2018] border border-[#D4AF37]/70 rounded-b-md shadow-2xl grid grid-cols-12 overflow-hidden z-50"
                  >
                    <div className="col-span-4 bg-[#FAF8F2] border-r border-[#D4AF37]/30 py-2">
                      <div className="notranslate px-4 py-1.5 text-[11px] font-semibold text-[#3B1E14]/65 tracking-wide" translate="no">
                        {strings.coursesAndLevels}
                      </div>
                      {SYLLABUS_COURSES.map((course) => {
                        const active = hoveredCourse.id === course.id;
                        const unitCount = course.sections.reduce((acc, s) => acc + s.units.length, 0);
                        return (
                          <button
                            key={course.id}
                            type="button"
                            onMouseEnter={() => {
                              setHoveredCourseId(course.id);
                              setHoveredUnitId(course.sections[0].units[0].id);
                            }}
                            onClick={() => go({ tab: 'syllabus', courseId: course.id })}
                            className={`w-full text-left px-4 py-2.5 flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#14452F] text-[#FAF8F2]'
                                : 'hover:bg-[#F3EFE4] text-[#14452F]'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="notranslate text-sm font-semibold leading-snug" translate="no">
                                {course.id === 'level-1-ypi'
                                  ? strings.level1DropdownTitle
                                  : strings.level2DropdownTitle}
                              </div>
                              <div
                                className={`notranslate text-[11px] mt-0.5 ${
                                  active ? 'text-[#D4AF37]' : 'text-[#3B1E14]/65'
                                }`}
                                translate="no"
                              >
                                {course.sections.length}{' '}
                                {course.sections.length === 1
                                  ? strings.sectionLabel
                                  : strings.sectionsLabel}{' '}
                                · {unitCount} {strings.coreUnitsLabel}
                              </div>
                            </div>
                            <ChevronRight className="w-4 h-4 shrink-0 opacity-75" />
                          </button>
                        );
                      })}
                      {FUTURE_COURSES.map((fc) => {
                        const fcT = FUTURE_COURSE_TRANSLATIONS[fc.id];
                        return (
                          <button
                            key={fc.id}
                            type="button"
                            onClick={() => go({ tab: 'syllabus', courseId: 'level-2-ywi' })}
                            className="w-full text-left px-4 py-2.5 mt-1 border-t border-[#D4AF37]/25 hover:bg-[#F3EFE4] text-[#3B1E14] transition-colors cursor-pointer"
                          >
                            <div className="text-xs font-semibold">{strings.futureCoursesLabel}</div>
                            <div className="text-[11px] text-[#3B1E14]/65 mt-0.5">
                              {pickBi(fcT?.title, fc.title, language)} (
                              {pickBi(fcT?.subtitle, fc.subtitle, language)})
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="col-span-4 bg-white border-r border-[#D4AF37]/30 py-2 max-h-[360px] overflow-y-auto">
                      <div className="notranslate px-4 py-1.5 text-[11px] font-semibold text-[#3B1E14]/65 tracking-wide" translate="no">
                        {strings.unitsLabel} ({hoveredCourse.code})
                      </div>
                      {hoveredCourseUnits.map((unit) => {
                        const active = activeUnit?.id === unit.id;
                        const uT = UNIT_TRANSLATIONS[unit.id];
                        const sT = SECTION_TRANSLATIONS[unit.sectionId];
                        return (
                          <button
                            key={unit.id}
                            type="button"
                            onMouseEnter={() => setHoveredUnitId(unit.id)}
                            onClick={() =>
                              go({
                                tab: 'syllabus',
                                courseId: hoveredCourse.id,
                                unitId: unit.id,
                                chapterSlug: unit.chapters[0].slug || unit.chapters[0].id,
                                topicId: unit.chapters[0].topics[0].id,
                              })
                            }
                            className={`w-full text-left px-4 py-2.5 flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#F3EFE4] text-[#14452F] font-semibold'
                                : 'text-[#2A2018] hover:bg-[#FAF8F2]'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="text-[11px] text-[#3B1E14]/60">
                                {pickBi(sT?.sectionCode, unit.sectionCode, language)} ·{' '}
                                {pickBi(uT?.unitCode, unit.unitCode, language)}
                              </div>
                              <div className="text-xs leading-snug mt-0.5">
                                {pickBi(uT?.title, unit.title, language)}
                              </div>
                            </div>
                            <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                          </button>
                        );
                      })}
                    </div>

                    <div className="col-span-4 bg-[#FAF8F2]/50 py-2 px-4 max-h-[360px] overflow-y-auto space-y-3">
                      <div className="notranslate py-1 text-[11px] font-semibold text-[#3B1E14]/65 tracking-wide" translate="no">
                        {strings.chaptersAndTopics}
                      </div>
                      {activeUnit?.chapters.map((chap) => (
                        <div key={chap.id}>
                          <button
                            type="button"
                            onClick={() =>
                              go({
                                tab: 'syllabus',
                                courseId: hoveredCourse.id,
                                unitId: activeUnit.id,
                                chapterSlug: chap.slug || chap.id,
                                topicId: chap.topics[0].id,
                              })
                            }
                            className="text-left text-[11px] font-semibold text-[#3B1E14] hover:text-[#14452F] mb-1 cursor-pointer"
                          >
                            {localizeChapterCode(chap.chapterCode, language)}:{' '}
                            {localizeChapterTitle(chap.title, language)}
                          </button>
                          <ul className="space-y-1">
                            {chap.topics.slice(0, 6).map((topic) => (
                              <li key={topic.id}>
                                <button
                                  type="button"
                                  onClick={() =>
                                    go({
                                      tab: 'syllabus',
                                      courseId: hoveredCourse.id,
                                      unitId: activeUnit.id,
                                      chapterSlug: chap.slug || chap.id,
                                      topicId: topic.id,
                                    })
                                  }
                                  className="w-full text-left text-xs text-[#14452F] hover:text-[#2E7D32] hover:underline underline-offset-2 py-0.5 leading-snug cursor-pointer"
                                >
                                  {localizeTopicTitle(topic.title, language)}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 3. Diseases & Yoga Therapy */}
              <div
                className="static"
                onMouseEnter={() => handleOpenMenu('diseases')}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  onClick={() => go({ tab: 'diseases' })}
                  className={navTriggerClass('diseases')}
                  aria-expanded={openMenu === 'diseases'}
                >
                  <span className="notranslate" translate="no">{strings.navDiseases}</span>
                  <ChevronDown className="w-3 h-3 opacity-80" />
                  {activeTab === 'diseases' && (
                    <span className="absolute left-2.5 right-2.5 bottom-0 h-[2px] bg-[#D4AF37]" />
                  )}
                </button>

                {openMenu === 'diseases' && (
                  <div
                    onMouseEnter={cancelClose}
                    className="absolute left-0 right-0 top-full bg-white text-[#2A2018] border-b-2 border-[#D4AF37] shadow-2xl z-50"
                  >
                    <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-6">
                      <div className="flex items-center justify-between border-b border-[#D4AF37]/30 pb-3 mb-5">
                        <div>
                          <span className="notranslate font-display text-xl font-semibold text-[#14452F]" translate="no">
                            {strings.diseasesMegaHeading}
                          </span>
                          <span className="notranslate text-xs text-[#3B1E14]/65 ml-3" translate="no">
                            {HEALTH_CONDITIONS_15.length} {strings.activeProtocolsSuffix}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => go({ tab: 'diseases' })}
                          className="notranslate text-xs font-semibold text-[#14452F] hover:text-[#2E7D32] cursor-pointer"
                          translate="no"
                        >
                          {strings.browseAllConditions}
                        </button>
                      </div>
                      <div className="grid grid-cols-5 gap-5 max-h-[360px] overflow-y-auto pr-1">
                        {CONDITION_GROUP_CATEGORIES.map((grp) => {
                          const grpItems = HEALTH_CONDITIONS_15.filter(
                            (d) => d.category === grp.id
                          );
                          return (
                            <div key={grp.id}>
                              <div className="text-xs font-bold text-[#3B1E14] pb-2 mb-2 border-b border-[#D4AF37]/30">
                                {grp.label} ({grpItems.length})
                              </div>
                              <ul className="space-y-1.5">
                                {grpItems.map((d) => (
                                  <li key={d.id}>
                                    <button
                                      type="button"
                                      onClick={() => go({ tab: 'diseases', diseaseId: d.id })}
                                      className="w-full text-left text-[13px] text-[#14452F] hover:text-[#2E7D32] hover:bg-[#FAF8F2] px-2 py-1 rounded transition-colors cursor-pointer"
                                    >
                                      {d.name}
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 4. Types & Paths */}
              <div
                className="relative"
                onMouseEnter={() => handleOpenMenu('types')}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  onClick={() => go({ tab: 'types' })}
                  className={navTriggerClass('types')}
                  aria-expanded={openMenu === 'types'}
                >
                  <span className="notranslate" translate="no">{strings.navTypes}</span>
                  <ChevronDown className="w-3 h-3 opacity-80" />
                  {activeTab === 'types' && (
                    <span className="absolute left-2.5 right-2.5 bottom-0 h-[2px] bg-[#D4AF37]" />
                  )}
                </button>

                {openMenu === 'types' && (
                  <div
                    onMouseEnter={cancelClose}
                    className="absolute left-0 top-full w-[560px] max-w-[90vw] bg-white text-[#2A2018] border border-[#D4AF37]/70 rounded-b-md shadow-2xl grid grid-cols-12 overflow-hidden z-50"
                  >
                    <div className="col-span-6 bg-[#FAF8F2] border-r border-[#D4AF37]/30 py-2">
                      {YOGA_TYPE_TABS.map((cat, idx) => {
                        const active = hoveredTypeCat === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onMouseEnter={() => setHoveredTypeCat(cat.id)}
                            onClick={() => go({ tab: 'types', typeCategory: cat.id })}
                            className={`w-full text-left px-4 py-3 flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#14452F] text-[#FAF8F2]'
                                : 'text-[#14452F] hover:bg-[#F3EFE4]'
                            }`}
                          >
                            <div className="text-sm font-semibold leading-snug">
                              {idx + 1}. {pickBi(YOGA_TYPE_TAB_TRANSLATIONS[cat.id]?.label, cat.label, language)} ({cat.count})
                            </div>
                            <ChevronRight className="w-4 h-4 shrink-0 opacity-75" />
                          </button>
                        );
                      })}
                    </div>
                    <div className="col-span-6 py-2 px-3 bg-white max-h-[320px] overflow-y-auto">
                      <div className="notranslate px-2 py-1 text-[11px] font-semibold text-[#3B1E14]/65" translate="no">
                        {strings.selectEntryLabel}
                      </div>
                      <ul className="space-y-0.5">
                        {hoveredTypeEntries.map((entry) => (
                          <li key={entry.id}>
                            <button
                              type="button"
                              onClick={() =>
                                go({
                                  tab: 'types',
                                  typeCategory: entry.category,
                                  typeId: entry.id,
                                })
                              }
                              className="w-full text-left px-2.5 py-2 rounded text-[13px] text-[#14452F] hover:bg-[#FAF8F2] hover:text-[#2E7D32] transition-colors cursor-pointer"
                            >
                              <div className="font-medium">
                                {pickBi(YOGA_TYPE_NAME_TRANSLATIONS[entry.id], entry.name, language)}
                              </div>
                              <div className="text-[11px] text-[#3B1E14]/65 truncate">
                                {entry.sanskritName}
                              </div>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {/* 5. Mantras & Soundscapes (2-Column Dropdown matching Types & Paths) */}
              <div
                className="relative"
                onMouseEnter={() => handleOpenMenu('mantras')}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  onClick={() => go({ tab: 'mantras', mantraViewMode: 'detail' })}
                  className={navTriggerClass('mantras')}
                  aria-expanded={openMenu === 'mantras'}
                >
                  <span className="notranslate" translate="no">{strings.navMantras}</span>
                  <ChevronDown className="w-3 h-3 opacity-80" />
                  {activeTab === 'mantras' && (
                    <span className="absolute left-2.5 right-2.5 bottom-0 h-[2px] bg-[#D4AF37]" />
                  )}
                </button>

                {openMenu === 'mantras' && (
                  <div
                    onMouseEnter={cancelClose}
                    className="absolute left-0 top-full w-[580px] max-w-[90vw] bg-white text-[#2A2018] border border-[#D4AF37]/70 rounded-b-md shadow-2xl grid grid-cols-12 overflow-hidden z-50"
                  >
                    {/* Left Column: Categories + View All */}
                    <div className="col-span-6 bg-[#FAF8F2] border-r border-[#D4AF37]/30 py-2 flex flex-col justify-between">
                      <div>
                        {MANTRAS_CATEGORIES.map((cat) => {
                          const active = hoveredMantraCat === cat.id;
                          return (
                            <button
                              key={cat.id}
                              type="button"
                              onMouseEnter={() => setHoveredMantraCat(cat.id)}
                              onClick={() =>
                                go({
                                  tab: 'mantras',
                                  mantraCategory: cat.id,
                                  mantraViewMode: 'detail',
                                })
                              }
                              className={`w-full text-left px-4 py-3 flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#14452F] text-[#FAF8F2]'
                                  : 'text-[#14452F] hover:bg-[#F3EFE4]'
                              }`}
                            >
                              <div className="text-sm font-semibold leading-snug">
                                {cat.index}. {cat.label}
                                {cat.id === 'sacred-mantras' ? ` (${cat.count})` : ''}
                              </div>
                              <ChevronRight className="w-4 h-4 shrink-0 opacity-75" />
                            </button>
                          );
                        })}
                      </div>

                      <div className="border-t border-[#D4AF37]/30 mt-2 pt-2 px-2 pb-1">
                        <button
                          type="button"
                          onClick={() =>
                            go({
                              tab: 'mantras',
                              mantraCategory: 'all',
                              mantraViewMode: 'list',
                            })
                          }
                          className="w-full text-left px-2.5 py-2 rounded text-xs font-semibold text-[#14452F] hover:bg-[#F3EFE4] hover:text-[#2E7D32] flex items-center justify-between gap-2 transition-colors cursor-pointer"
                        >
                          <span>View All Mantras &amp; Sounds List</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                        </button>
                      </div>
                    </div>

                    {/* Right Column: Select Entry */}
                    <div className="col-span-6 py-2 px-3 bg-white max-h-[340px] overflow-y-auto">
                      <div className="notranslate px-2 py-1 text-[11px] font-semibold text-[#3B1E14]/65" translate="no">
                        {strings.selectEntryLabel}
                      </div>
                      <ul className="space-y-0.5">
                        {MANTRAS_DATA.filter((m) => m.category === hoveredMantraCat).map(
                          (entry) => (
                            <li key={entry.id}>
                              <button
                                type="button"
                                onClick={() =>
                                  go({
                                    tab: 'mantras',
                                    mantraCategory: entry.category,
                                    mantraId: entry.id,
                                    mantraViewMode: 'detail',
                                  })
                                }
                                className="w-full text-left px-2.5 py-2 rounded text-[13px] text-[#14452F] hover:bg-[#FAF8F2] hover:text-[#2E7D32] transition-colors cursor-pointer"
                              >
                                <div className="font-medium leading-snug">
                                  {String(entry.index).padStart(2, '0')}. {entry.title}
                                </div>
                                <div className="text-[11px] text-[#3B1E14]/65 truncate mt-0.5">
                                  {entry.subtitle}
                                </div>
                              </button>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {/* 7. Yoga by Life Stage Dropdown (Male & Female) */}
              <div
                className="relative"
                onMouseEnter={() => handleOpenMenu('life-stage')}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  onClick={() => go({ tab: 'life-stage' })}
                  className={navTriggerClass('life-stage')}
                  aria-expanded={openMenu === 'life-stage'}
                >
                  <span className="notranslate" translate="no">{strings.navLifeStage}</span>
                  <ChevronDown className="w-3 h-3 opacity-80" />
                  {activeTab === 'life-stage' && (
                    <span className="absolute left-2.5 right-2.5 bottom-0 h-[2px] bg-[#D4AF37]" />
                  )}
                </button>

                {openMenu === 'life-stage' && (
                  <div
                    onMouseEnter={cancelClose}
                    className="absolute right-0 top-full w-[520px] max-w-[92vw] bg-white text-[#2A2018] border border-[#D4AF37]/70 rounded-b-md shadow-2xl p-5 z-50"
                  >
                    <div className="flex items-center justify-between border-b border-[#D4AF37]/30 pb-2.5 mb-4">
                      <span className="notranslate text-xs font-semibold text-[#3B1E14]/75" translate="no">
                        {strings.lifeStageDropdownHeading}
                      </span>
                      <button
                        type="button"
                        onClick={() => go({ tab: 'life-stage' })}
                        className="notranslate text-xs font-semibold text-[#14452F] hover:text-[#2E7D32] cursor-pointer"
                        translate="no"
                      >
                        {strings.viewAllLifeStages}
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <div className="notranslate text-xs font-bold text-[#14452F] pb-1.5 mb-2 border-b border-[#14452F]/25" translate="no">
                          {strings.maleLabel}
                        </div>
                        <ul className="space-y-1">
                          {maleStages.map((st) => (
                            <li key={`m-${st.id}`}>
                              <button
                                type="button"
                                onClick={() =>
                                  go({
                                    tab: 'life-stage',
                                    lifeStageGender: 'male',
                                    lifeStageId: st.id,
                                  })
                                }
                                className="w-full text-left text-[13px] text-[#14452F] hover:text-[#2E7D32] hover:bg-[#FAF8F2] px-2 py-1.5 rounded transition-colors cursor-pointer"
                              >
                                {pickText(st.shortTitle, language)}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="notranslate text-xs font-bold text-[#3B1E14] pb-1.5 mb-2 border-b border-[#D4AF37]/50" translate="no">
                          {strings.femaleLabel}
                        </div>
                        <ul className="space-y-1">
                          {femaleStages.map((st) => (
                            <li key={`f-${st.id}`}>
                              <button
                                type="button"
                                onClick={() =>
                                  go({
                                    tab: 'life-stage',
                                    lifeStageGender: 'female',
                                    lifeStageId: st.id,
                                  })
                                }
                                className="w-full text-left text-[13px] text-[#14452F] hover:text-[#2E7D32] hover:bg-[#FAF8F2] px-2 py-1.5 rounded transition-colors cursor-pointer"
                              >
                                {pickText(st.shortTitle, language)}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* 8. Pose & Practice Guide Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleOpenMenu('pose-guide')}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  onClick={() => go({ tab: 'pose-guide' })}
                  className={navTriggerClass('pose-guide')}
                  aria-expanded={openMenu === 'pose-guide'}
                >
                  <span className="notranslate" translate="no">{strings.navPoseGuide}</span>
                  <ChevronDown className="w-3 h-3 opacity-80" />
                  {activeTab === 'pose-guide' && (
                    <span className="absolute left-1.5 right-1.5 bottom-0 h-[2px] bg-[#D4AF37]" />
                  )}
                </button>

                {openMenu === 'pose-guide' && (
                  <div
                    onMouseEnter={cancelClose}
                    className="absolute right-0 top-full w-[620px] max-w-[92vw] bg-white text-[#2A2018] border border-[#D4AF37]/70 rounded-b-md shadow-2xl p-5 z-50"
                  >
                    <div className="flex items-center justify-between border-b border-[#D4AF37]/30 pb-2.5 mb-4">
                      <span className="notranslate text-xs font-semibold text-[#3B1E14]/75" translate="no">
                        {strings.poseGuideDropdownHeading}
                      </span>
                      <button
                        type="button"
                        onClick={() => go({ tab: 'pose-guide' })}
                        className="notranslate text-xs font-semibold text-[#14452F] hover:text-[#2E7D32] cursor-pointer"
                        translate="no"
                      >
                        {strings.poseGuideViewAll}
                      </button>
                    </div>
                    <div className="grid grid-cols-12 gap-5">
                      {/* Pranayama & Hasta Mudras */}
                      <div className="col-span-7 space-y-3 max-h-[360px] overflow-y-auto pr-1.5">
                        {POSE_GUIDE_CATEGORIES.filter((c) => c.id !== 'asanas').map((cat) => {
                          const catItems = POSE_GUIDE_ITEMS.filter((it) => it.category === cat.id);
                          return (
                            <div
                              key={cat.id}
                              className="pb-2.5 border-b border-[#D4AF37]/25 last:border-b-0 last:pb-0"
                            >
                              <button
                                type="button"
                                onClick={() => go({ tab: 'pose-guide', poseCategory: cat.id })}
                                className="w-full text-left text-xs font-bold text-[#14452F] hover:text-[#2E7D32] flex items-center justify-between py-1 cursor-pointer"
                              >
                                <span>{pickText(cat.label, language)}</span>
                                <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                              </button>
                                <ul className="space-y-0.5 pl-1 mt-0.5">
                                  {cat.id === 'meditation' ? (
                                    <>
                                      <li>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            go({
                                              tab: 'pose-guide',
                                              poseCategory: 'meditation',
                                              poseItemId: 'dhyana-meditation',
                                            })
                                          }
                                          className="w-full text-left text-[13px] text-[#14452F] hover:text-[#2E7D32] hover:bg-[#FAF8F2] px-2 py-1 rounded transition-colors cursor-pointer"
                                        >
                                          7-Step Meditation (Dhyana)
                                        </button>
                                      </li>
                                      {CATALOG_RELAXATIONS_6.slice(0, 3).map((rel) => (
                                        <li key={rel.id}>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              go({
                                                tab: 'pose-guide',
                                                poseCategory: 'meditation',
                                                poseItemId: rel.id,
                                              })
                                            }
                                            className="w-full text-left text-[13px] text-[#14452F] hover:text-[#2E7D32] hover:bg-[#FAF8F2] px-2 py-1 rounded transition-colors cursor-pointer"
                                          >
                                            {rel.name}
                                          </button>
                                        </li>
                                      ))}
                                    </>
                                  ) : cat.id === 'surya' ? (
                                    <li>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          go({
                                            tab: 'pose-guide',
                                            poseCategory: 'surya',
                                          })
                                        }
                                        className="w-full text-left text-[13px] text-[#14452F] hover:text-[#2E7D32] hover:bg-[#FAF8F2] px-2 py-1 rounded transition-colors cursor-pointer"
                                      >
                                        All 12 Sun Salutation Poses &amp; Mantras
                                      </button>
                                    </li>
                                  ) : cat.id === 'shatkarmas' ? (
                                    SHATKARMAS_DETAIL_6.map((kriya) => (
                                      <li key={kriya.id}>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            go({
                                              tab: 'pose-guide',
                                              poseCategory: 'shatkarmas',
                                              poseItemId: kriya.id,
                                            })
                                          }
                                          className="w-full text-left text-[13px] text-[#14452F] hover:text-[#2E7D32] hover:bg-[#FAF8F2] px-2 py-1 rounded transition-colors cursor-pointer"
                                        >
                                          {kriya.name}
                                        </button>
                                      </li>
                                    ))
                                  ) : cat.id === 'diet' ? (
                                    <>
                                      {YOGIC_DIET_GUNAS.map((guna) => (
                                        <li key={guna.id}>
                                          <button
                                            type="button"
                                            onClick={() =>
                                              go({
                                                tab: 'pose-guide',
                                                poseCategory: 'diet',
                                                poseItemId: guna.id,
                                              })
                                            }
                                            className="w-full text-left text-[13px] text-[#14452F] hover:text-[#2E7D32] hover:bg-[#FAF8F2] px-2 py-1 rounded transition-colors cursor-pointer"
                                          >
                                            {guna.name}
                                          </button>
                                        </li>
                                      ))}
                                      <li>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            go({
                                              tab: 'pose-guide',
                                              poseCategory: 'diet',
                                              poseItemId: 'dina-brahma',
                                            })
                                          }
                                          className="w-full text-left text-[13px] text-[#14452F] hover:text-[#2E7D32] hover:bg-[#FAF8F2] px-2 py-1 rounded transition-colors cursor-pointer"
                                        >
                                          Ideal Daily Routine (Dinacharya)
                                        </button>
                                      </li>
                                    </>
                                  ) : (
                                    catItems.map((it) => (
                                      <li key={it.id}>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            go({
                                              tab: 'pose-guide',
                                              poseCategory: it.category,
                                              poseItemId: it.id,
                                            })
                                          }
                                          className="w-full text-left text-[13px] text-[#14452F] hover:text-[#2E7D32] hover:bg-[#FAF8F2] px-2 py-1 rounded transition-colors cursor-pointer"
                                        >
                                          {pickText(it.name, language)}
                                        </button>
                                      </li>
                                    ))
                                  )}
                                </ul>
                            </div>
                          );
                        })}
                      </div>

                      {/* Asanas — 4 Posture Types */}
                      <div className="col-span-5 border-l border-[#D4AF37]/25 pl-5 flex flex-col justify-between gap-4">
                        <div>
                          <button
                            type="button"
                            onClick={() => go({ tab: 'pose-guide', poseCategory: 'asanas' })}
                            className="w-full text-left text-xs font-bold text-[#3B1E14] hover:text-[#14452F] pb-1.5 mb-2 border-b border-[#D4AF37]/40 flex items-center justify-between cursor-pointer"
                          >
                            <span>{pickText(getPoseGuideCategoryMeta('asanas').label, language)}</span>
                            <ChevronRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                          </button>
                          <ul className="space-y-1">
                            {ASANA_POSTURE_TYPES.map((pt) => (
                              <li key={pt.id}>
                                <button
                                  type="button"
                                  onClick={() =>
                                    go({
                                      tab: 'pose-guide',
                                      poseCategory: 'asanas',
                                      posePostureType: pt.id,
                                    })
                                  }
                                  className="w-full text-left text-[13px] text-[#14452F] hover:text-[#2E7D32] hover:bg-[#FAF8F2] px-2 py-1.5 rounded transition-colors cursor-pointer"
                                >
                                  {pickText(pt.label, language)}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-3 border-t border-[#D4AF37]/25 space-y-1">
                          <button
                            type="button"
                            onClick={() => go({ tab: 'practices', practiceSubTab: 'surya' })}
                            className="w-full text-left text-[12px] text-[#3B1E14]/85 hover:text-[#14452F] hover:bg-[#FAF8F2] px-2 py-1.5 rounded transition-colors flex items-center justify-between cursor-pointer"
                          >
                            <span className="notranslate" translate="no">{strings.subTabSurya}</span>
                            <ChevronRight className="w-3 h-3 text-[#D4AF37]" />
                          </button>
                          <button
                            type="button"
                            onClick={() => go({ tab: 'practices', practiceSubTab: 'shatkarmas' })}
                            className="w-full text-left text-[12px] text-[#3B1E14]/85 hover:text-[#14452F] hover:bg-[#FAF8F2] px-2 py-1.5 rounded transition-colors flex items-center justify-between cursor-pointer"
                          >
                            <span className="notranslate" translate="no">{strings.subTabShatkarmas}</span>
                            <ChevronRight className="w-3 h-3 text-[#D4AF37]" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 9. Latest News (Far Right Item) */}
            <button
              type="button"
              onMouseEnter={() => {
                cancelClose();
                setOpenMenu(null);
              }}
              onClick={() => go({ tab: 'news' })}
              className={navTriggerClass('news')}
            >
              <span className="notranslate" translate="no">{strings.navNews}</span>
              {activeTab === 'news' && (
                <span className="absolute left-1.5 right-1.5 bottom-0 h-[2px] bg-[#D4AF37]" />
              )}
            </button>
          </div>

          {/* Mobile Bar Trigger */}
          <div className="flex lg:hidden items-center justify-between w-full py-2.5">
            <span className="notranslate text-xs font-medium text-[#D4AF37] tracking-wide" translate="no">
              {strings.mobileExploreLabel}
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Navigation Menu"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#D4AF37]/60 rounded text-xs font-medium text-[#FAF8F2] cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span className="notranslate" translate="no">{mobileOpen ? strings.menuCloseLabel : strings.menuOpenLabel}</span>
            </button>
          </div>
        </div>

        {/* Mobile Tap-Accordion Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#0E3121] border-t border-[#D4AF37]/40 max-h-[calc(100vh-185px)] overflow-y-auto px-4 py-3 space-y-1 text-sm">
            <button
              type="button"
              onClick={() => go({ tab: 'home' })}
              className="w-full text-left py-2.5 px-2 text-[#FAF8F2] font-medium border-b border-[#FAF8F2]/10"
            >
              <span className="notranslate" translate="no">{strings.navHome}</span>
            </button>

            {/* Mobile Syllabus */}
            <div className="border-b border-[#FAF8F2]/10">
              <button
                type="button"
                onClick={() => setMobileExpanded(mobileExpanded === 'syllabus' ? null : 'syllabus')}
                className="w-full flex items-center justify-between py-2.5 px-2 text-[#FAF8F2] font-medium"
              >
                <span className="notranslate" translate="no">{strings.navSyllabus}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#D4AF37] transition-transform ${
                    mobileExpanded === 'syllabus' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileExpanded === 'syllabus' && (
                <div className="pl-4 pb-3 space-y-2 text-xs text-[#FAF8F2]/85">
                  {SYLLABUS_COURSES.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => go({ tab: 'syllabus', courseId: c.id })}
                      className="block w-full text-left py-1.5 text-[#D4AF37]"
                    >
                      {c.id === 'level-1-ypi'
                        ? strings.level1DropdownTitle
                        : strings.level2DropdownTitle}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Diseases */}
            <div className="border-b border-[#FAF8F2]/10">
              <button
                type="button"
                onClick={() => setMobileExpanded(mobileExpanded === 'diseases' ? null : 'diseases')}
                className="w-full flex items-center justify-between py-2.5 px-2 text-[#FAF8F2] font-medium"
              >
                <span className="notranslate" translate="no">{strings.navDiseases}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#D4AF37] transition-transform ${
                    mobileExpanded === 'diseases' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileExpanded === 'diseases' && (
                <div className="pl-4 pb-3 space-y-3 text-xs">
                  {CONDITION_GROUP_CATEGORIES.map((grp) => (
                    <div key={grp.id}>
                      <div className="font-semibold text-[#D4AF37] mb-1">
                        {grp.label}
                      </div>
                      <div className="space-y-1 pl-2">
                        {HEALTH_CONDITIONS_15.filter((d) => d.category === grp.id).map((d) => (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => go({ tab: 'diseases', diseaseId: d.id })}
                            className="block w-full text-left py-1 text-[#FAF8F2]/85"
                          >
                            {d.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Types */}
            <div className="border-b border-[#FAF8F2]/10">
              <button
                type="button"
                onClick={() => setMobileExpanded(mobileExpanded === 'types' ? null : 'types')}
                className="w-full flex items-center justify-between py-2.5 px-2 text-[#FAF8F2] font-medium"
              >
                <span className="notranslate" translate="no">{strings.navTypes}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#D4AF37] transition-transform ${
                    mobileExpanded === 'types' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileExpanded === 'types' && (
                <div className="pl-4 pb-3 space-y-1.5 text-xs">
                  {YOGA_TYPE_TABS.map((cat, idx) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => go({ tab: 'types', typeCategory: cat.id })}
                      className="block w-full text-left py-1 text-[#FAF8F2]/85"
                    >
                      {idx + 1}. {pickBi(YOGA_TYPE_TAB_TRANSLATIONS[cat.id]?.label, cat.label, language)} ({cat.count})
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Mantras & Soundscapes */}
            <div className="border-b border-[#FAF8F2]/10">
              <button
                type="button"
                onClick={() =>
                  setMobileExpanded(mobileExpanded === 'mantras' ? null : 'mantras')
                }
                className="w-full flex items-center justify-between py-2.5 px-2 text-[#FAF8F2] font-medium"
              >
                <span className="notranslate" translate="no">{strings.navMantras}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#D4AF37] transition-transform ${
                    mobileExpanded === 'mantras' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileExpanded === 'mantras' && (
                <div className="pl-4 pb-3 space-y-1.5 text-xs">
                  {MANTRAS_CATEGORIES.map((cat) => (
                    <button
                      key={`mob-m-${cat.id}`}
                      type="button"
                      onClick={() =>
                        go({
                          tab: 'mantras',
                          mantraCategory: cat.id,
                          mantraViewMode: 'detail',
                        })
                      }
                      className="block w-full text-left py-1 text-[#FAF8F2]/85"
                    >
                      {cat.index}. {cat.label}
                      {cat.id === 'sacred-mantras' ? ` (${cat.count})` : ''}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      go({
                        tab: 'mantras',
                        mantraCategory: 'all',
                        mantraViewMode: 'list',
                      })
                    }
                    className="block w-full text-left py-1 font-semibold text-[#D4AF37]"
                  >
                    View All Mantras &amp; Sounds List →
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Yoga by Life Stage */}
            <div className="border-b border-[#FAF8F2]/10">
              <button
                type="button"
                onClick={() =>
                  setMobileExpanded(mobileExpanded === 'life-stage' ? null : 'life-stage')
                }
                className="w-full flex items-center justify-between py-2.5 px-2 text-[#FAF8F2] font-medium"
              >
                <span className="notranslate" translate="no">{strings.navLifeStage}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#D4AF37] transition-transform ${
                    mobileExpanded === 'life-stage' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileExpanded === 'life-stage' && (
                <div className="pl-4 pb-3 space-y-3 text-xs">
                  <div>
                    <div className="font-semibold text-[#D4AF37] mb-1">{strings.maleLabel}</div>
                    <div className="space-y-1 pl-2">
                      {maleStages.map((st) => (
                        <button
                          key={`mm-${st.id}`}
                          type="button"
                          onClick={() =>
                            go({ tab: 'life-stage', lifeStageGender: 'male', lifeStageId: st.id })
                          }
                          className="block w-full text-left py-1 text-[#FAF8F2]/85"
                        >
                          {pickText(st.shortTitle, language)}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold text-[#D4AF37] mb-1">{strings.femaleLabel}</div>
                    <div className="space-y-1 pl-2">
                      {femaleStages.map((st) => (
                        <button
                          key={`mf-${st.id}`}
                          type="button"
                          onClick={() =>
                            go({ tab: 'life-stage', lifeStageGender: 'female', lifeStageId: st.id })
                          }
                          className="block w-full text-left py-1 text-[#FAF8F2]/85"
                        >
                          {pickText(st.shortTitle, language)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Pose & Practice Guide */}
            <div className="border-b border-[#FAF8F2]/10">
              <button
                type="button"
                onClick={() =>
                  setMobileExpanded(mobileExpanded === 'pose-guide' ? null : 'pose-guide')
                }
                className="w-full flex items-center justify-between py-2.5 px-2 text-[#FAF8F2] font-medium"
              >
                <span className="notranslate" translate="no">{strings.navPoseGuide}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#D4AF37] transition-transform ${
                    mobileExpanded === 'pose-guide' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileExpanded === 'pose-guide' && (
                <div className="pl-4 pb-3 space-y-2.5 text-xs">
                  <button
                    type="button"
                    onClick={() => go({ tab: 'pose-guide' })}
                    className="block w-full text-left py-1 font-semibold text-[#D4AF37]"
                  >
                    {strings.poseGuideViewAll}
                  </button>
                  {POSE_GUIDE_CATEGORIES.filter((c) => c.id !== 'asanas').map((cat) => (
                    <button
                      key={`mpg-${cat.id}`}
                      type="button"
                      onClick={() => go({ tab: 'pose-guide', poseCategory: cat.id })}
                      className="block w-full text-left py-1 text-[#FAF8F2]/90 font-medium"
                    >
                      {pickText(cat.label, language)}
                    </button>
                  ))}
                  <div>
                    <button
                      type="button"
                      onClick={() => go({ tab: 'pose-guide', poseCategory: 'asanas' })}
                      className="block w-full text-left py-1 font-semibold text-[#D4AF37]"
                    >
                      {pickText(getPoseGuideCategoryMeta('asanas').label, language)}
                    </button>
                    <div className="space-y-1 pl-2 mt-1">
                      {ASANA_POSTURE_TYPES.map((pt) => (
                        <button
                          key={`mpg-a-${pt.id}`}
                          type="button"
                          onClick={() =>
                            go({
                              tab: 'pose-guide',
                              poseCategory: 'asanas',
                              posePostureType: pt.id,
                            })
                          }
                          className="block w-full text-left py-1 text-[#FAF8F2]/85"
                        >
                          {pickText(pt.label, language)}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="pt-1.5 border-t border-[#FAF8F2]/10 space-y-1">
                    <button
                      type="button"
                      onClick={() => go({ tab: 'practices', practiceSubTab: 'surya' })}
                      className="block w-full text-left py-1 text-[#FAF8F2]/80"
                    >
                      <span className="notranslate" translate="no">{strings.subTabSurya}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => go({ tab: 'practices', practiceSubTab: 'shatkarmas' })}
                      className="block w-full text-left py-1 text-[#FAF8F2]/80"
                    >
                      <span className="notranslate" translate="no">{strings.subTabShatkarmas}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Latest News */}
            <button
              type="button"
              onClick={() => go({ tab: 'news' })}
              className="w-full text-left py-2.5 px-2 text-[#FAF8F2] font-medium"
            >
              <span className="notranslate" translate="no">{strings.navNews}</span>
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
