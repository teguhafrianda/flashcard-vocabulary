export type LanguageMode = 'en-to-id' | 'id-to-en';

export interface FlashcardItem {
  id: string;
  english: string;
  indonesian: string;
  phonetic?: string;
  partOfSpeech?: string;
  exampleSentence?: string;
  exampleTranslation?: string;
  category?: string;
}

export interface VocabularyCategory {
  id: string;
  title: string;
  description: string;
  iconName: string;
  items: FlashcardItem[];
}

export interface SessionStats {
  initialCount: number;
  masteredCount: number;
  repeatCount: number;
  totalSwipes: number;
  startTime: number;
}
