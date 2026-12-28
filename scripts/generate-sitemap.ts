import fs from 'node:fs';
import path from 'node:path';
import { SYLLABUS_COURSES } from '../src/data/syllabusData';
import { DISEASES_DATA } from '../src/data/diseasesData';
import { THERAPY_TOPICS } from '../src/data/therapyTopics';
import { YOGA_TYPE_TABS } from '../src/data/excelYogaTypesData';
import {
  ASANA_CATALOG,
  HASTA_MUDRAS_21,
  PRANAYAMAS_16,
  SACRED_MANTRAS_10,
  SHATKARMAS_6,
} from '../src/data/mudrasMantrasData';
import { LIFE_STAGE_ENTRIES } from '../src/data/lifeStageData';
import { NEWS_ARTICLES } from '../src/data/newsData';
import {
  ASANA_POSTURE_TYPES,
  POSE_GUIDE_CATEGORIES,
  POSE_GUIDE_ITEMS,
} from '../src/data/posePracticeGuide';

const SITE_ORIGIN = 'https://yoga.wantiva.in';
const TODAY = new Date().toISOString().split('T')[0];

interface SitemapEntry {
  loc: string;
  changefreq: 'weekly' | 'monthly';
  priority: string;
}

function escapeXml(url: string): string {
  return url
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildSitemapEntries(): SitemapEntry[] {
  const entries: SitemapEntry[] = [];
  const seen = new Set<string>();

  const add = (routePath: string, changefreq: 'weekly' | 'monthly', priority: string) => {
    const normalizedPath = routePath === '/' ? '/' : routePath.replace(/\/+$/, '');
    const loc = `${SITE_ORIGIN}${normalizedPath}`;
    if (seen.has(loc)) return;
    seen.add(loc);
    entries.push({ loc, changefreq, priority });
  };

  // Core portal pages
  add('/', 'weekly', '1.0');
  add('/syllabus', 'weekly', '0.9');
  add('/diseases', 'weekly', '0.9');
  add('/types', 'monthly', '0.8');
  add('/practices', 'monthly', '0.8');
  add('/practices/asanas', 'monthly', '0.8');
  add('/practices/surya', 'monthly', '0.75');
  add('/practices/shatkarmas', 'monthly', '0.75');
  add('/practices/pranayamas', 'monthly', '0.8');
  add('/practices/mudras', 'monthly', '0.8');
  add('/mantras', 'weekly', '0.85');
  add('/life-stage', 'weekly', '0.8');
  add('/pose-guide', 'weekly', '0.85');
  add('/news', 'weekly', '0.85');

  // All Syllabus Courses -> Units -> Chapters (auto-expands as new units/chapters are added)
  for (const course of SYLLABUS_COURSES) {
    add(`/syllabus/${course.id}`, 'weekly', '0.85');
    for (const section of course.sections) {
      for (const unit of section.units) {
        add(`/syllabus/${course.id}/${unit.id}`, 'weekly', '0.8');
        for (const chapter of unit.chapters) {
          const chapterSegment = chapter.slug || chapter.id;
          add(`/syllabus/${course.id}/${unit.id}/${chapterSegment}`, 'monthly', '0.75');
        }
      }
    }
  }

  // All Disease, Wellness Goal & Allied Support routes (37 topics + legacy routes deduplicated)
  for (const topic of THERAPY_TOPICS) {
    add(`/diseases/${topic.id}`, 'monthly', '0.75');
  }
  for (const disease of DISEASES_DATA) {
    add(`/diseases/${disease.id}`, 'monthly', '0.75');
  }

  // Yoga Types categories
  for (const tab of YOGA_TYPE_TABS) {
    add(`/types/${tab.id}`, 'monthly', '0.7');
  }

  // Individual Asanas, Shatkarmas, Pranayamas & Mudras
  for (const asana of ASANA_CATALOG) {
    add(`/practices/asanas/${asana.id}`, 'monthly', '0.65');
  }
  for (const shatkarma of SHATKARMAS_6) {
    add(`/practices/shatkarmas/${shatkarma.id}`, 'monthly', '0.65');
  }
  for (const pranayama of PRANAYAMAS_16) {
    add(`/practices/pranayamas/${pranayama.id}`, 'monthly', '0.65');
  }
  for (const mudra of HASTA_MUDRAS_21) {
    add(`/practices/mudras/${mudra.id}`, 'monthly', '0.65');
  }

  // Individual Sacred Mantras
  for (const mantra of SACRED_MANTRAS_10) {
    add(`/mantras/${mantra.id}`, 'monthly', '0.7');
  }

  // Yoga by Life Stage (Male & Female categories)
  for (const stage of LIFE_STAGE_ENTRIES) {
    add(`/life-stage/${stage.gender}/${stage.id}`, 'monthly', '0.75');
  }

  // Pose & Practice Guide (categories, posture types, and individual visual guides)
  for (const cat of POSE_GUIDE_CATEGORIES) {
    add(`/pose-guide/${cat.id}`, 'weekly', '0.8');
  }
  for (const pt of ASANA_POSTURE_TYPES) {
    add(`/pose-guide/asanas/${pt.id}`, 'weekly', '0.75');
  }
  for (const item of POSE_GUIDE_ITEMS) {
    if (item.category === 'asanas' && item.postureType) {
      add(`/pose-guide/asanas/${item.postureType}/${item.id}`, 'monthly', '0.75');
    } else {
      add(`/pose-guide/${item.category}/${item.id}`, 'monthly', '0.75');
    }
  }

  // Latest News & Updates articles
  for (const article of NEWS_ARTICLES) {
    add(`/news/${article.id}`, 'weekly', '0.7');
  }

  return entries;
}

function generateSitemapXml(entries: SitemapEntry[]): string {
  const urlsXml = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;
}

function generateRobotsTxt(): string {
  return `User-agent: *
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;
}

function main() {
  const publicDir = path.resolve(process.cwd(), 'public');
  fs.mkdirSync(publicDir, { recursive: true });

  const entries = buildSitemapEntries();
  const sitemapPath = path.join(publicDir, 'sitemap.xml');
  const robotsPath = path.join(publicDir, 'robots.txt');

  fs.writeFileSync(sitemapPath, generateSitemapXml(entries), 'utf8');
  fs.writeFileSync(robotsPath, generateRobotsTxt(), 'utf8');

  console.log(
    `Generated public/sitemap.xml (${entries.length} routes) and public/robots.txt for ${SITE_ORIGIN}`
  );
}

main();
