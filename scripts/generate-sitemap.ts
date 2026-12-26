import fs from 'node:fs';
import path from 'node:path';
import { SYLLABUS_COURSES } from '../src/data/syllabusData';
import { DISEASES_DATA } from '../src/data/diseasesData';
import { YOGA_TYPE_TABS } from '../src/data/excelYogaTypesData';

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
    const loc = `${SITE_ORIGIN}${routePath}`;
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
  add('/practices/asanas', 'monthly', '0.7');
  add('/practices/surya', 'monthly', '0.7');
  add('/practices/shatkarmas', 'monthly', '0.7');
  add('/practices/pranayamas', 'monthly', '0.7');
  add('/practices/mudras', 'monthly', '0.7');
  add('/mantras', 'monthly', '0.8');

  // All Syllabus Courses -> Units -> Chapters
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

  // All Disease & Solution routes
  for (const disease of DISEASES_DATA) {
    add(`/diseases/${disease.id}`, 'monthly', '0.75');
  }

  // Yoga Types categories
  for (const tab of YOGA_TYPE_TABS) {
    add(`/types/${tab.id}`, 'monthly', '0.7');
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
