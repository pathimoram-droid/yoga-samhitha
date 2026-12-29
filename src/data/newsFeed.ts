import { LanguageCode } from './i18n';
import {
  HEALING_SOUNDSCAPES_BY_LANG,
  VIDEO_LESSONS_BY_LANG,
  YOUTUBE_CHANNELS,
} from './mudrasMantrasData';
import { NewsCategory } from './newsData';

export type FeedLanguageTag = 'TE' | 'EN_HI' | 'ALL';

export interface LiveYouTubeVideo {
  id: string;
  youtubeId?: string;
  title: string;
  date: string;
  thumbnail: string;
  watchUrl: string;
  language: FeedLanguageTag;
  source: 'live' | 'curated';
}

export interface LiveNewsArticle {
  id: string;
  title: string;
  summary: string;
  body?: string;
  date: string;
  category: NewsCategory;
  language: FeedLanguageTag;
  externalUrl?: string;
}

export interface LiveFeedPayload {
  videos: LiveYouTubeVideo[];
  articles: LiveNewsArticle[];
}

/**
 * Google Apps Script Web App URL for live Latest News updates & synced YouTube videos.
 * Set `VITE_NEWS_FEED_URL` in your environment (or replace the fallback string below
 * with your deployed Web App URL).
 */
const ENV_FEED_URL =
  ((import.meta as { env?: Record<string, string | undefined> }).env?.VITE_NEWS_FEED_URL || '').trim();
export const NEWS_FEED_WEB_APP_URL = ENV_FEED_URL;

export function isConfiguredFeedUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed || trimmed.includes('PASTE_YOUR_WEB_APP_URL_HERE')) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function safeExternalUrl(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? trimmed : undefined;
  } catch {
    return undefined;
  }
}

export function extractYouTubeId(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined;
  const value = raw.trim();
  if (!value) return undefined;
  if (/^[a-zA-Z0-9_-]{11}$/.test(value)) return value;

  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'youtu.be') {
      const seg = url.pathname.split('/').filter(Boolean)[0];
      return seg && /^[a-zA-Z0-9_-]{11}$/.test(seg) ? seg : undefined;
    }
    if (host.endsWith('youtube.com')) {
      const v = url.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const parts = url.pathname.split('/').filter(Boolean);
      const embedIdx = parts.findIndex((p) => p === 'embed' || p === 'shorts' || p === 'live');
      if (embedIdx >= 0 && parts[embedIdx + 1] && /^[a-zA-Z0-9_-]{11}$/.test(parts[embedIdx + 1])) {
        return parts[embedIdx + 1];
      }
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export function normalizeFeedLanguage(raw: unknown): FeedLanguageTag {
  if (typeof raw !== 'string') return 'ALL';
  const norm = raw.trim().toUpperCase().replace(/[\s-]+/g, '_');
  if (norm === 'TE' || norm === 'TELUGU') return 'TE';
  if (
    norm === 'EN_HI' ||
    norm === 'EN' ||
    norm === 'HI' ||
    norm === 'ENGLISH' ||
    norm === 'HINDI' ||
    norm === 'EN_AND_HI' ||
    norm === 'ENGLISH_HINDI'
  ) {
    return 'EN_HI';
  }
  return 'ALL';
}

export function isAllowedForSiteLanguage(tag: FeedLanguageTag, language: LanguageCode): boolean {
  if (language === 'te') return tag === 'TE' || tag === 'ALL';
  return tag === 'EN_HI' || tag === 'ALL';
}

export function getNewsChannelForLanguage(language: LanguageCode) {
  // Strictly isolated: Telugu -> @yogasamhita; English & Hindi -> @YogaSamhithaAIStudio
  return YOUTUBE_CHANNELS[language];
}

function normalizeCategory(raw: unknown): NewsCategory {
  if (typeof raw !== 'string') return 'announcement';
  const norm = raw.trim().toLowerCase();
  if (norm.includes('curriculum') || norm.includes('syllabus')) return 'curriculum';
  if (
    norm.includes('media') ||
    norm.includes('audio') ||
    norm.includes('video') ||
    norm.includes('youtube')
  ) {
    return 'media';
  }
  if (norm.includes('wellness') || norm.includes('health')) return 'wellness';
  return 'announcement';
}

function normalizeDateString(raw: unknown): string {
  if (typeof raw !== 'string' || !raw.trim()) return '';
  const trimmed = raw.trim();
  const isoMatch = trimmed.match(/^(\d{4}-\d{2}-\d{2})/);
  if (isoMatch) return isoMatch[1];
  const parsed = Date.parse(trimmed);
  if (!Number.isNaN(parsed)) {
    return new Date(parsed).toISOString().split('T')[0];
  }
  return trimmed;
}

function dateTimestamp(value: string): number {
  const parsed = Date.parse(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export function buildCuratedVideosForLanguage(language: LanguageCode): LiveYouTubeVideo[] {
  const langTag: FeedLanguageTag = language === 'te' ? 'TE' : 'EN_HI';
  const lessons = VIDEO_LESSONS_BY_LANG[language] || [];
  const soundscapes = HEALING_SOUNDSCAPES_BY_LANG[language] || [];

  const combined = [...lessons, ...soundscapes];
  const seen = new Set<string>();
  const videos: LiveYouTubeVideo[] = [];

  for (const item of combined) {
    if (seen.has(item.youtubeId)) continue;
    seen.add(item.youtubeId);
    videos.push({
      id: item.id,
      youtubeId: item.youtubeId,
      title: item.title,
      date: '',
      thumbnail: `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`,
      watchUrl: item.watchUrl || `https://www.youtube.com/watch?v=${item.youtubeId}`,
      language: langTag,
      source: 'curated',
    });
  }

  return videos;
}

type RawRecord = Record<string, unknown>;

function toRecordArray(value: unknown): RawRecord[] {
  if (!Array.isArray(value)) return [];
  return value.filter((entry): entry is RawRecord => Boolean(entry) && typeof entry === 'object');
}

function parseRawItem(
  row: RawRecord,
  fallbackKind: 'video' | 'article' | 'auto',
  idx: number
): { video?: LiveYouTubeVideo; article?: LiveNewsArticle } {
  const title =
    (typeof row.title === 'string' && row.title.trim()) ||
    (typeof row.name === 'string' && row.name.trim()) ||
    (typeof row.heading === 'string' && row.heading.trim()) ||
    '';
  if (!title) return {};

  const langTag = normalizeFeedLanguage(row.language ?? row.lang ?? row.channelLanguage);
  const date = normalizeDateString(
    row.publishedAt ?? row.publishDate ?? row.published ?? row.date ?? row.createdAt
  );
  const rawCategory = row.category ?? row.type ?? row.section;
  const category = normalizeCategory(rawCategory);
  const rawUrl = row.watchUrl ?? row.youtubeUrl ?? row.videoUrl ?? row.url ?? row.link;
  const youtubeId = extractYouTubeId(row.youtubeId ?? row.videoId ?? rawUrl);
  const explicitWatchUrl = safeExternalUrl(rawUrl);
  const explicitThumb = safeExternalUrl(row.thumbnail ?? row.thumbnailUrl ?? row.image ?? row.imageUrl);

  const isVideo =
    fallbackKind === 'video' ||
    (fallbackKind === 'auto' &&
      (Boolean(youtubeId) ||
        (typeof rawCategory === 'string' && /video|youtube|media|audio/i.test(rawCategory))));

  if (isVideo) {
    const watchUrl =
      explicitWatchUrl || (youtubeId ? `https://www.youtube.com/watch?v=${youtubeId}` : undefined);
    if (!watchUrl) return {};
    const thumbnail =
      explicitThumb || (youtubeId ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg` : '');
    return {
      video: {
        id:
          (typeof row.id === 'string' && row.id.trim()) ||
          youtubeId ||
          `live-video-${idx}`,
        youtubeId,
        title,
        date,
        thumbnail,
        watchUrl,
        language: langTag,
        source: 'live',
      },
    };
  }

  const summary =
    (typeof row.summary === 'string' && row.summary.trim()) ||
    (typeof row.description === 'string' && row.description.trim()) ||
    (typeof row.excerpt === 'string' && row.excerpt.trim()) ||
    title;
  const body =
    typeof row.body === 'string' && row.body.trim()
      ? row.body.trim()
      : typeof row.content === 'string' && row.content.trim()
        ? row.content.trim()
        : undefined;

  return {
    article: {
      id: (typeof row.id === 'string' && row.id.trim()) || `live-update-${idx}`,
      title,
      summary,
      body,
      date: date || new Date().toISOString().split('T')[0],
      category,
      language: langTag,
      externalUrl: explicitWatchUrl,
    },
  };
}

export async function fetchLiveNewsFeed(
  url: string = NEWS_FEED_WEB_APP_URL,
  signal?: AbortSignal
): Promise<LiveFeedPayload | null> {
  if (!isConfiguredFeedUrl(url)) return null;

  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Feed request failed (${response.status})`);
  }

  const json: unknown = await response.json();
  const videos: LiveYouTubeVideo[] = [];
  const articles: LiveNewsArticle[] = [];

  if (Array.isArray(json)) {
    toRecordArray(json).forEach((row, idx) => {
      const parsed = parseRawItem(row, 'auto', idx);
      if (parsed.video) videos.push(parsed.video);
      if (parsed.article) articles.push(parsed.article);
    });
  } else if (json && typeof json === 'object') {
    const obj = json as RawRecord;
    const rawVideos = toRecordArray(obj.videos ?? obj.youtubeVideos ?? obj.media);
    const rawArticles = toRecordArray(obj.updates ?? obj.articles ?? obj.news ?? obj.announcements);
    const rawMixed = toRecordArray(obj.items ?? obj.data ?? obj.rows);

    rawVideos.forEach((row, idx) => {
      const parsed = parseRawItem(row, 'video', idx);
      if (parsed.video) videos.push(parsed.video);
    });
    rawArticles.forEach((row, idx) => {
      const parsed = parseRawItem(row, 'article', idx);
      if (parsed.article) articles.push(parsed.article);
    });
    rawMixed.forEach((row, idx) => {
      const parsed = parseRawItem(row, 'auto', idx);
      if (parsed.video) videos.push(parsed.video);
      if (parsed.article) articles.push(parsed.article);
    });
  }

  // Deduplicate videos and sort newest first
  const seenVideos = new Set<string>();
  const dedupedVideos = videos
    .filter((v) => {
      const key = v.youtubeId || v.watchUrl;
      if (seenVideos.has(key)) return false;
      seenVideos.add(key);
      return true;
    })
    .sort((a, b) => dateTimestamp(b.date) - dateTimestamp(a.date));

  const dedupedArticles = articles.sort((a, b) => dateTimestamp(b.date) - dateTimestamp(a.date));

  return { videos: dedupedVideos, articles: dedupedArticles };
}
