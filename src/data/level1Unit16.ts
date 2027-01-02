import type { SyllabusUnit } from './syllabusData';
import { UNIT_16_CHAPTER_1 } from './unit16/chapter1AncientOrigins';
import { UNIT_16_CHAPTER_2 } from './unit16/chapter2EpicsAndPuranas';

/**
 * Level 1 — Section 1 — Unit 16: Yoga from India to the World
 * Clean English-only structured educational content (Chapters 1–2 populated — 18 topics;
 * ready to append Chapters 3 to 20 in upcoming steps).
 */
export const LEVEL_1_UNIT_16: SyllabusUnit = {
  id: 'unit-16-yoga-india-to-world',
  unitCode: 'Unit 16',
  title: 'Yoga from India to the World',
  overview:
    'In this unit, we study from historical, philosophical, and research-oriented perspectives how the yogic tradition, cultivated over millennia in India, traveled across the world. Key themes include India\'s ancient scriptural roots, eminent yoga masters, the modern yoga renaissance, global expansion across Western and Asian societies, modern scientific inquiry, institutional education, and the International Day of Yoga.',
  chapters: [
    UNIT_16_CHAPTER_1,
    UNIT_16_CHAPTER_2,
  ],
};
