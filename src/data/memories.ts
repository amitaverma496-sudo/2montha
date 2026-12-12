import { MEMORIES_PART_1 } from './memories_part1';
import { MEMORIES_PART_2 } from './memories_part2';
import { MEMORIES_PART_3 } from './memories_part3';
import { MemorySlide } from '../types/memory';

export const ALL_MEMORIES: MemorySlide[] = [
  ...MEMORIES_PART_1,
  ...MEMORIES_PART_2,
  ...MEMORIES_PART_3,
];

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export interface MemoryValidationReport {
  totalSlides: number;
  passingSlides: number;
  failingSlides: Array<{ id: string; slideNumber: number; title: string; wordCount: number }>;
  totalWords: number;
}

export function validateMemories(memories: MemorySlide[] = ALL_MEMORIES): MemoryValidationReport {
  const failingSlides: MemoryValidationReport['failingSlides'] = [];
  let totalWords = 0;

  for (const slide of memories) {
    const words = countWords(slide.story);
    totalWords += words;
    if (words < 100) {
      failingSlides.push({
        id: slide.id,
        slideNumber: slide.slideNumber,
        title: slide.title,
        wordCount: words,
      });
    }
  }

  return {
    totalSlides: memories.length,
    passingSlides: memories.length - failingSlides.length,
    failingSlides,
    totalWords,
  };
}
