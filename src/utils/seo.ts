import { LanguageCode } from '../data/i18n';
import { SYLLABUS_COURSES } from '../data/syllabusData';
import { DISEASES_DATA } from '../data/diseasesData';
import { THERAPY_TABS, THERAPY_TOPICS } from '../data/therapyTopics';
import { YOGA_TYPE_TABS, YogaTypeCategory } from '../data/excelYogaTypesData';
import {
  ASANA_CATALOG,
  HASTA_MUDRAS_21,
  PRANAYAMAS_16,
  SACRED_MANTRAS_10,
  SHATKARMAS_6,
  YOUTUBE_CHANNELS,
} from '../data/mudrasMantrasData';
import { LifeStageGender, findLifeStage, pickText } from '../data/lifeStageData';
import {
  AsanaPostureType,
  PoseGuideCategory,
  findPoseGuideItem,
  getAsanaPostureTypeMeta,
  getPoseGuideCategoryMeta,
} from '../data/posePracticeGuide';
import { NEWS_ARTICLES } from '../data/newsData';

export const SITE_ORIGIN = 'https://yoga.wantiva.in';
export const SITE_NAME = 'YOGA SAMHITHA';
export const CONTACT_EMAIL = 'pathimoram@gmail.com';
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/assets/aistudio/Serene_Yoga_Nature_Emblem_d273e804.png`;

export interface SeoRouteInput {
  tab:
    | 'home'
    | 'syllabus'
    | 'diseases'
    | 'types'
    | 'practices'
    | 'mantras'
    | 'life-stage'
    | 'pose-guide'
    | 'news';
  courseId?: string;
  unitId?: string;
  chapterSlug?: string;
  diseaseId?: string;
  typeCategory?: YogaTypeCategory;
  practiceSubTab?: 'asanas' | 'surya' | 'shatkarmas' | 'pranayamas' | 'mudras';
  practiceItemId?: string;
  mantraId?: string;
  lifeStageGender?: LifeStageGender;
  lifeStageId?: string;
  poseCategory?: PoseGuideCategory;
  posePostureType?: AsanaPostureType;
  poseItemId?: string;
  newsArticleId?: string;
}

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'article';
  lang: LanguageCode;
  jsonLd: Record<string, unknown>;
}

function truncateText(text: string, maxLength = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  const sliced = clean.slice(0, maxLength - 3);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trim()}...`;
}

function normalizeCanonical(routePath: string): string {
  const cleaned = routePath.replace(/\/+$/, '');
  return `${SITE_ORIGIN}${cleaned === '' ? '/' : cleaned}`;
}

function baseOrganizationSchema() {
  return {
    '@type': 'EducationalOrganization',
    name: SITE_NAME,
    url: SITE_ORIGIN,
    email: CONTACT_EMAIL,
    logo: DEFAULT_OG_IMAGE,
    sameAs: [YOUTUBE_CHANNELS.en.url, YOUTUBE_CHANNELS.te.url],
  };
}

export function resolveRouteSeo(input: SeoRouteInput, language: LanguageCode): RouteSeoMeta {
  const defaultTitle = 'YOGA SAMHITHA – Yoga Knowledge & Therapy Encyclopedia';
  const defaultDescription =
    'Explore classical yoga syllabi, IAYT therapy protocols, asanas, pranayama, mudras, sacred mantras, and guided YouTube soundscapes on YOGA SAMHITHA.';

  if (input.tab === 'syllabus') {
    const course = SYLLABUS_COURSES.find((c) => c.id === input.courseId);
    if (course) {
      let matchedUnit;
      let matchedChapter;
      for (const section of course.sections) {
        const u = section.units.find((unit) => unit.id === input.unitId);
        if (u) {
          matchedUnit = u;
          if (input.chapterSlug) {
            matchedChapter = u.chapters.find(
              (ch) => (ch.slug || ch.id) === input.chapterSlug || ch.id === input.chapterSlug
            );
          }
          break;
        }
      }

      if (matchedUnit && matchedChapter) {
        const seg = matchedChapter.slug || matchedChapter.id;
        const canonicalUrl = normalizeCanonical(`/syllabus/${course.id}/${matchedUnit.id}/${seg}`);
        const title = `${matchedChapter.title} (${matchedUnit.unitCode}) | ${SITE_NAME}`;
        const description = truncateText(
          `${matchedChapter.chapterCode} of ${matchedUnit.title} in ${course.shortTitle}: ${matchedChapter.topics.length} structured topics covering classical yoga foundations and study.`
        );
        return {
          title,
          description,
          canonicalUrl,
          ogType: 'article',
          lang: language,
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'LearningResource',
            name: matchedChapter.title,
            description,
            url: canonicalUrl,
            inLanguage: 'en',
            educationalLevel: course.level,
            isPartOf: {
              '@type': 'Course',
              name: `${course.title} — ${matchedUnit.title}`,
              url: normalizeCanonical(`/syllabus/${course.id}/${matchedUnit.id}`),
            },
            provider: baseOrganizationSchema(),
          },
        };
      }

      if (matchedUnit) {
        const canonicalUrl = normalizeCanonical(`/syllabus/${course.id}/${matchedUnit.id}`);
        const title = `${matchedUnit.unitCode}: ${matchedUnit.title} | ${SITE_NAME}`;
        const description = truncateText(
          matchedUnit.overview ||
            `${matchedUnit.title} (${course.shortTitle}) featuring ${matchedUnit.chapters.length} structured chapters on YOGA SAMHITHA.`
        );
        return {
          title,
          description,
          canonicalUrl,
          ogType: 'article',
          lang: language,
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'Course',
            name: `${matchedUnit.unitCode}: ${matchedUnit.title}`,
            description,
            url: canonicalUrl,
            inLanguage: 'en',
            provider: baseOrganizationSchema(),
          },
        };
      }

      const canonicalUrl = normalizeCanonical(`/syllabus/${course.id}`);
      const title = `${course.title} | ${SITE_NAME}`;
      const description = truncateText(course.summary);
      return {
        title,
        description,
        canonicalUrl,
        ogType: 'article',
        lang: language,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: course.title,
          courseCode: course.code,
          description,
          url: canonicalUrl,
          inLanguage: 'en',
          provider: baseOrganizationSchema(),
        },
      };
    }

    const canonicalUrl = normalizeCanonical('/syllabus');
    const title = `Yoga Syllabus (Level 1 YPI & Level 2 YWI) | ${SITE_NAME}`;
    const description =
      'Structured educational yoga syllabi covering Level 1 Yoga Protocol Instructor (YPI) and Level 2 Yoga Wellness Instructor (YWI / IAYT) units and chapters.';
    return {
      title,
      description,
      canonicalUrl,
      ogType: 'website',
      lang: language,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: canonicalUrl,
        publisher: baseOrganizationSchema(),
      },
    };
  }

  if (input.tab === 'diseases') {
    const topic = THERAPY_TOPICS.find((t) => t.id === input.diseaseId);
    if (topic) {
      const canonicalUrl = normalizeCanonical(`/diseases/${topic.id}`);
      const topicTitle = pickText(topic.title, language);
      const tabMeta = THERAPY_TABS.find((tb) => tb.id === topic.tab);
      const title = `${topicTitle} — 5-Step Yoga Guide | ${SITE_NAME}`;
      const description = truncateText(
        `${tabMeta ? `${pickText(tabMeta.label, language)}: ` : ''}${pickText(topic.shortDesc, language)}`
      );
      return {
        title,
        description,
        canonicalUrl,
        ogType: 'article',
        lang: language,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': topic.tab === 'conditions' ? 'MedicalWebPage' : 'Article',
          name: topicTitle,
          description,
          url: canonicalUrl,
          inLanguage: language,
          publisher: baseOrganizationSchema(),
        },
      };
    }

    const disease = DISEASES_DATA.find((d) => d.id === input.diseaseId);
    if (disease) {
      const canonicalUrl = normalizeCanonical(`/diseases/${disease.id}`);
      const title = `Yoga Therapy for ${disease.name} | ${SITE_NAME}`;
      const description = truncateText(
        `Educational IAYT yoga therapy guide for ${disease.name}: ${disease.overview}`
      );
      return {
        title,
        description,
        canonicalUrl,
        ogType: 'article',
        lang: language,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'MedicalWebPage',
          name: `Yoga Therapy for ${disease.name}`,
          description,
          url: canonicalUrl,
          inLanguage: language,
          publisher: baseOrganizationSchema(),
        },
      };
    }

    const canonicalUrl = normalizeCanonical('/diseases');
    const title = `Diseases & Yoga Therapy — 37 Wellness Protocols | ${SITE_NAME}`;
    const description =
      'Browse 37 structured yoga therapy conditions, specialized wellness goals, and allied fitness support guides featuring a standardized 5-step format on YOGA SAMHITHA.';
    return {
      title,
      description,
      canonicalUrl,
      ogType: 'website',
      lang: language,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: canonicalUrl,
        publisher: baseOrganizationSchema(),
      },
    };
  }

  if (input.tab === 'types') {
    const tab = YOGA_TYPE_TABS.find((t) => t.id === input.typeCategory);
    if (tab) {
      const canonicalUrl = normalizeCanonical(`/types/${tab.id}`);
      const title = `${tab.label} — Types of Yoga | ${SITE_NAME}`;
      const description = truncateText(tab.description);
      return {
        title,
        description,
        canonicalUrl,
        ogType: 'article',
        lang: language,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: title,
          description,
          url: canonicalUrl,
          publisher: baseOrganizationSchema(),
        },
      };
    }

    const canonicalUrl = normalizeCanonical('/types');
    const title = `Types & Paths of Yoga Encyclopedia | ${SITE_NAME}`;
    const description =
      'Compare 20 classical paths, modern practice styles, goal-based approaches, and traditional classifications of Yoga in a structured educational matrix.';
    return {
      title,
      description,
      canonicalUrl,
      ogType: 'website',
      lang: language,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: title,
        description,
        url: canonicalUrl,
        publisher: baseOrganizationSchema(),
      },
    };
  }

  if (input.tab === 'practices') {
    if (input.practiceSubTab === 'asanas') {
      const asana = ASANA_CATALOG.find((a) => a.id === input.practiceItemId);
      if (asana) {
        const canonicalUrl = normalizeCanonical(`/practices/asanas/${asana.id}`);
        const title = `${asana.name} – Asana Guide | ${SITE_NAME}`;
        const description = truncateText(
          `${asana.group} yoga posture (${asana.sanskritName}) focused on ${asana.focus}. ${asana.benefit}`
        );
        return {
          title,
          description,
          canonicalUrl,
          ogType: 'article',
          lang: language,
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: asana.name,
            description,
            url: canonicalUrl,
            step: asana.steps.map((text, idx) => ({
              '@type': 'HowToStep',
              position: idx + 1,
              text,
            })),
          },
        };
      }
      const canonicalUrl = normalizeCanonical('/practices/asanas');
      return {
        title: `Classical Yoga Asanas Guide | ${SITE_NAME}`,
        description:
          'Step-by-step standing, sitting, prone, and supine classical yoga postures with Sanskrit names, benefits, and safety precautions.',
        canonicalUrl,
        ogType: 'website',
        lang: language,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: `Classical Yoga Asanas Guide`,
          url: canonicalUrl,
          publisher: baseOrganizationSchema(),
        },
      };
    }

    if (input.practiceSubTab === 'surya') {
      const canonicalUrl = normalizeCanonical('/practices/surya');
      return {
        title: `12-Step Surya Namaskara Guide | ${SITE_NAME}`,
        description:
          'Learn all 12 steps of Surya Namaskara with Sanskrit posture names, breath coordination, solar mantras, Beejaksharas, and chakra awareness.',
        canonicalUrl,
        ogType: 'article',
        lang: language,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: '12-Step Surya Namaskara (Sun Salutation)',
          url: canonicalUrl,
          publisher: baseOrganizationSchema(),
        },
      };
    }

    if (input.practiceSubTab === 'shatkarmas') {
      const item = SHATKARMAS_6.find((s) => s.id === input.practiceItemId);
      if (item) {
        const canonicalUrl = normalizeCanonical(`/practices/shatkarmas/${item.id}`);
        const title = `${item.name} (${item.sanskrit}) – Shatkarma | ${SITE_NAME}`;
        const description = truncateText(`${item.purpose}. ${item.procedureSummary}`);
        return {
          title,
          description,
          canonicalUrl,
          ogType: 'article',
          lang: language,
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: title,
            description,
            url: canonicalUrl,
            publisher: baseOrganizationSchema(),
          },
        };
      }
      const canonicalUrl = normalizeCanonical('/practices/shatkarmas');
      return {
        title: `6 Classical Hatha Shatkarmas | ${SITE_NAME}`,
        description:
          'Educational guide to the six classical Hatha Yoga cleansing practices: Dhauti, Basti, Neti, Trataka, Nauli, and Kapalabhati with precautions.',
        canonicalUrl,
        ogType: 'website',
        lang: language,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: '6 Classical Hatha Shatkarmas',
          url: canonicalUrl,
          publisher: baseOrganizationSchema(),
        },
      };
    }

    if (input.practiceSubTab === 'pranayamas') {
      const item = PRANAYAMAS_16.find((p) => p.id === input.practiceItemId);
      if (item) {
        const canonicalUrl = normalizeCanonical(`/practices/pranayamas/${item.id}`);
        const title = `${item.name} – Pranayama Guide | ${SITE_NAME}`;
        const description = truncateText(`${item.thermalEffect} breathing (${item.ratio}): ${item.benefits}`);
        return {
          title,
          description,
          canonicalUrl,
          ogType: 'article',
          lang: language,
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: title,
            description,
            url: canonicalUrl,
            publisher: baseOrganizationSchema(),
          },
        };
      }
      const canonicalUrl = normalizeCanonical('/practices/pranayamas');
      return {
        title: `16 Classical Pranayama Techniques | ${SITE_NAME}`,
        description:
          'Study 16 classical yoga breathing techniques with Sanskrit names, thermal effects, ratios, therapeutic benefits, and contraindications.',
        canonicalUrl,
        ogType: 'website',
        lang: language,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: '16 Classical Pranayama Techniques',
          url: canonicalUrl,
          publisher: baseOrganizationSchema(),
        },
      };
    }

    if (input.practiceSubTab === 'mudras') {
      const item = HASTA_MUDRAS_21.find((m) => m.id === input.practiceItemId);
      if (item) {
        const canonicalUrl = normalizeCanonical(`/practices/mudras/${item.id}`);
        const title = `${item.name} (${item.sanskritName}) – Mudra | ${SITE_NAME}`;
        const description = truncateText(`${item.element} hand gesture: ${item.purpose} ${item.benefits}`);
        return {
          title,
          description,
          canonicalUrl,
          ogType: 'article',
          lang: language,
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: title,
            description,
            url: canonicalUrl,
            publisher: baseOrganizationSchema(),
          },
        };
      }
      const canonicalUrl = normalizeCanonical('/practices/mudras');
      return {
        title: `21 Hasta Mudras Complete Guide | ${SITE_NAME}`,
        description:
          'Complete reference to 21 classical Hasta Mudras covering element mappings, hand formation, purpose, benefits, pranayama pairings, and cautions.',
        canonicalUrl,
        ogType: 'website',
        lang: language,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: '21 Hasta Mudras Complete Guide',
          url: canonicalUrl,
          publisher: baseOrganizationSchema(),
        },
      };
    }

    const canonicalUrl = normalizeCanonical('/practices');
    return {
      title: `Asanas, Shatkarmas, Pranayama & Mudras | ${SITE_NAME}`,
      description:
        'Practical classical yoga reference covering Asanas, 12-Step Surya Namaskara, 6 Shatkarmas, 16 Pranayamas, and 21 Hasta Mudras.',
      canonicalUrl,
      ogType: 'website',
      lang: language,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Asanas, Shatkarmas, Pranayama & Mudras',
        url: canonicalUrl,
        publisher: baseOrganizationSchema(),
      },
    };
  }

  if (input.tab === 'mantras') {
    const mantra = SACRED_MANTRAS_10.find((m) => m.id === input.mantraId);
    if (mantra) {
      const canonicalUrl = normalizeCanonical(`/mantras/${mantra.id}`);
      const title = `${mantra.name} – Mantra & Meaning | ${SITE_NAME}`;
      const description = truncateText(`${mantra.transliteration}: ${mantra.meaning} ${mantra.purpose}`);
      return {
        title,
        description,
        canonicalUrl,
        ogType: 'article',
        lang: language,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: title,
          description,
          url: canonicalUrl,
          publisher: baseOrganizationSchema(),
        },
      };
    }

    const canonicalUrl = normalizeCanonical('/mantras');
    return {
      title: `Sacred Mantras & Healing Soundscapes | ${SITE_NAME}`,
      description:
        'Chant 10 sacred Sanskrit mantras with an interactive 108-bead Japa counter and listen to official YOGA SAMHITHA YouTube soundscapes in English, Telugu, and Hindi.',
      canonicalUrl,
      ogType: 'website',
      lang: language,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Sacred Mantras & Healing Soundscapes',
        url: canonicalUrl,
        publisher: baseOrganizationSchema(),
      },
    };
  }

  if (input.tab === 'life-stage') {
    const stage = findLifeStage(input.lifeStageGender, input.lifeStageId);
    if (stage) {
      const canonicalUrl = normalizeCanonical(`/life-stage/${stage.gender}/${stage.id}`);
      const stageTitle = pickText(stage.title, language);
      const title = `${stageTitle} | ${SITE_NAME}`;
      const description = truncateText(pickText(stage.summary, language));
      return {
        title,
        description,
        canonicalUrl,
        ogType: 'article',
        lang: language,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: stageTitle,
          description,
          url: canonicalUrl,
          inLanguage: language,
          publisher: baseOrganizationSchema(),
        },
      };
    }

    const canonicalUrl = normalizeCanonical('/life-stage');
    return {
      title: `Yoga by Life Stage — Male & Female Guides | ${SITE_NAME}`,
      description:
        'Explore age-based and life-stage yoga categories for Male (Kids, Youth, Adults, Middle Age, Seniors) and Female (including Pregnancy & Postnatal Yoga and Menopause).',
      canonicalUrl,
      ogType: 'website',
      lang: language,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Yoga by Life Stage',
        url: canonicalUrl,
        inLanguage: ['en', 'te', 'hi'],
        publisher: baseOrganizationSchema(),
      },
    };
  }

  if (input.tab === 'news') {
    const article = NEWS_ARTICLES.find((a) => a.id === input.newsArticleId);
    if (article) {
      const canonicalUrl = normalizeCanonical(`/news/${article.id}`);
      const headline = pickText(article.title, language);
      const description = truncateText(pickText(article.summary, language));
      return {
        title: `${headline} | ${SITE_NAME}`,
        description,
        canonicalUrl,
        ogType: 'article',
        lang: language,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline,
          description,
          datePublished: article.date,
          url: canonicalUrl,
          inLanguage: language,
          publisher: baseOrganizationSchema(),
        },
      };
    }

    const canonicalUrl = normalizeCanonical('/news');
    return {
      title: `Latest News & Yoga Updates | ${SITE_NAME}`,
      description:
        'Read the latest YOGA SAMHITHA announcements, syllabus updates, life-stage additions, multilingual features, and YouTube playlist releases.',
      canonicalUrl,
      ogType: 'website',
      lang: language,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Latest News & Yoga Updates',
        url: canonicalUrl,
        inLanguage: ['en', 'te', 'hi'],
        publisher: baseOrganizationSchema(),
      },
    };
  }

  if (input.tab === 'pose-guide') {
    const item = findPoseGuideItem(input.poseItemId);
    if (item) {
      const canonicalPath =
        item.category === 'asanas' && item.postureType
          ? `/pose-guide/asanas/${item.postureType}/${item.id}`
          : `/pose-guide/${item.category}/${item.id}`;
      const canonicalUrl = normalizeCanonical(canonicalPath);
      const itemTitle = `${pickText(item.name, language)} (${item.sanskritName})`;
      const title = `${itemTitle} — Pose & Practice Guide | ${SITE_NAME}`;
      const description = truncateText(pickText(item.what, language));
      return {
        title,
        description,
        canonicalUrl,
        ogType: 'article',
        lang: language,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: itemTitle,
          description,
          url: canonicalUrl,
          inLanguage: language,
          step: item.howSteps[language].map((text, idx) => ({
            '@type': 'HowToStep',
            position: idx + 1,
            text,
          })),
          publisher: baseOrganizationSchema(),
        },
      };
    }

    if (input.poseCategory === 'asanas' && input.posePostureType) {
      const ptMeta = getAsanaPostureTypeMeta(input.posePostureType);
      const canonicalUrl = normalizeCanonical(`/pose-guide/asanas/${ptMeta.id}`);
      const label = pickText(ptMeta.label, language);
      const title = `${label} — Pose & Practice Guide | ${SITE_NAME}`;
      const description = truncateText(pickText(ptMeta.description, language));
      return {
        title,
        description,
        canonicalUrl,
        ogType: 'website',
        lang: language,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: label,
          description,
          url: canonicalUrl,
          inLanguage: language,
          publisher: baseOrganizationSchema(),
        },
      };
    }

    if (input.poseCategory) {
      const catMeta = getPoseGuideCategoryMeta(input.poseCategory);
      const canonicalUrl = normalizeCanonical(`/pose-guide/${catMeta.id}`);
      const label = pickText(catMeta.label, language);
      const title = `${label} — Pose & Practice Guide | ${SITE_NAME}`;
      const description = truncateText(pickText(catMeta.description, language));
      return {
        title,
        description,
        canonicalUrl,
        ogType: 'website',
        lang: language,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: label,
          description,
          url: canonicalUrl,
          inLanguage: language,
          publisher: baseOrganizationSchema(),
        },
      };
    }

    const canonicalUrl = normalizeCanonical('/pose-guide');
    return {
      title: `Pose & Practice Guide — Pranayama, Mudras & Asanas | ${SITE_NAME}`,
      description:
        'Visual reference guide for Pranayama, Hasta Mudras, and Standing, Sitting, Supine, and Prone Asanas with step-by-step posture cues, benefits, timing, and precautions.',
      canonicalUrl,
      ogType: 'website',
      lang: language,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Pose & Practice Guide',
        url: canonicalUrl,
        inLanguage: ['en', 'te', 'hi'],
        publisher: baseOrganizationSchema(),
      },
    };
  }

  return {
    title: defaultTitle,
    description: defaultDescription,
    canonicalUrl: `${SITE_ORIGIN}/`,
    ogType: 'website',
    lang: language,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          name: SITE_NAME,
          alternateName: 'Relaxing Nature Mantra',
          url: `${SITE_ORIGIN}/`,
          inLanguage: ['en', 'te', 'hi'],
          description: defaultDescription,
        },
        baseOrganizationSchema(),
      ],
    },
  };
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyRouteSeo(meta: RouteSeoMeta): void {
  document.documentElement.lang = meta.lang;
  document.title = meta.title;

  setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
  setMetaTag('meta[property="og:type"]', 'property', 'og:type', meta.ogType);
  setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', meta.canonicalUrl);
  setMetaTag('meta[property="og:image"]', 'property', 'og:image', DEFAULT_OG_IMAGE);
  setMetaTag(
    'meta[property="og:locale"]',
    'property',
    'og:locale',
    meta.lang === 'te' ? 'te_IN' : meta.lang === 'hi' ? 'hi_IN' : 'en_US'
  );

  setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
  setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', DEFAULT_OG_IMAGE);

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', meta.canonicalUrl);

  let script = document.querySelector<HTMLScriptElement>('script[data-seo-jsonld="true"]');
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-seo-jsonld', 'true');
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(meta.jsonLd);
}
