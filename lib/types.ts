export type KanaGroup = "hiragana" | "katakana";
export type KanaCategory = "gojuon" | "dakuten" | "handakuten" | "yoon";
export type KanaColumn = "a" | "i" | "u" | "e" | "o";

export interface Kana {
  id: string;
  group: KanaGroup;
  char: string;
  romaji: string;
  category: KanaCategory;
  column: KanaColumn | null;
  row: string;
  mnemonic: string;
  order: number;
}

export interface KanaProgress {
  id: string;
  level: number;
  correctCount: number;
  incorrectCount: number;
  lastReviewedAt: number;
  nextReviewAt: number;
}

export interface UserProgress {
  kana: Record<string, KanaProgress>;
  xp: number;
  streak: number;
  lastStudyDate: string;
  totalCorrect: number;
  totalIncorrect: number;
}

export type QuizMode = "flashcard" | "type" | "drag";
