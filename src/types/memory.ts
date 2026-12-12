export type ChapterSlug =
  | 'chapter-1'
  | 'chapter-2'
  | 'chapter-3'
  | 'chapter-4'
  | 'chapter-5'
  | 'chapter-6'
  | 'chapter-7'
  | 'chapter-8'
  | 'chapter-9'
  | 'chapter-10';

export interface ChapterInfo {
  id: ChapterSlug;
  number: number;
  title: string;
  subtitle: string;
  themeAccent: string;
  description: string;
  coverImage?: string;
}

export type MemoryCategory =
  | 'First Spark'
  | 'Obsession & Nicknames'
  | 'Music & Melody'
  | 'Milestone'
  | 'The Ring'
  | 'Pillow Chronicles'
  | 'Her Universe'
  | 'Inside Joke'
  | 'Little Things'
  | 'Future Dreams';

export interface MemorySlide {
  id: string;
  slideNumber: number;
  chapterId: ChapterSlug;
  title: string;
  date?: string;
  dateVerified?: boolean;
  story: string;
  wordCount: number;
  category: MemoryCategory;
  emotionalTone: string;
  quoteReference?: string;
  imagePath?: string;
  visualMotif:
    | 'constellation'
    | 'emerald-spark'
    | 'vinyl-wave'
    | 'milestone-seal'
    | 'ring-facet'
    | 'pillow-cloud'
    | 'annabelle-frame'
    | 'laughter-echo'
    | 'lantern-glow'
    | 'horizon-line';
  isSpecialMilestone?: boolean;
}

export interface ColourEntry {
  id: string;
  name: string;
  hex: string;
  moodLabel: string;
  whyItMatters: string;
}

export interface SongEntry {
  id: string;
  title: string;
  artist: string;
  mentionedBy: string;
  storyNote: string;
  linkUrl?: string;
}

export interface InsideJokeEntry {
  id: string;
  phrase: string;
  originNote: string;
  category: string;
}

export interface RingEntry {
  id: string;
  title: string;
  dateLabel: string;
  symbolism: string;
  description: string;
}

export interface FutureLetter {
  id: string;
  title: string;
  subtitle: string;
  salutation: string;
  paragraphs: string[];
  signOff: string;
}
