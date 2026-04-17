import type { KanaProgress } from "./types";

const INTERVAL_MINUTES: Record<number, number> = {
  0: 0,
  1: 10,
  2: 60 * 4,
  3: 60 * 24,
  4: 60 * 24 * 3,
  5: 60 * 24 * 7,
  6: 60 * 24 * 14,
  7: 60 * 24 * 30,
};

export function initialProgress(id: string): KanaProgress {
  return {
    id,
    level: 0,
    correctCount: 0,
    incorrectCount: 0,
    lastReviewedAt: 0,
    nextReviewAt: 0,
  };
}

export function updateProgress(prev: KanaProgress, correct: boolean): KanaProgress {
  const now = Date.now();
  const nextLevel = correct ? Math.min(prev.level + 1, 7) : Math.max(prev.level - 1, 0);
  const intervalMin = INTERVAL_MINUTES[nextLevel] ?? 0;
  return {
    ...prev,
    level: nextLevel,
    correctCount: prev.correctCount + (correct ? 1 : 0),
    incorrectCount: prev.incorrectCount + (correct ? 0 : 1),
    lastReviewedAt: now,
    nextReviewAt: now + intervalMin * 60 * 1000,
  };
}

export function isDue(progress: KanaProgress): boolean {
  return Date.now() >= progress.nextReviewAt;
}

export function masteryColor(level: number): string {
  if (level === 0) return "bg-zinc-200 dark:bg-zinc-800";
  if (level <= 2) return "bg-rose-200 dark:bg-rose-900";
  if (level <= 4) return "bg-amber-200 dark:bg-amber-900";
  if (level <= 6) return "bg-sky-200 dark:bg-sky-900";
  return "bg-emerald-300 dark:bg-emerald-800";
}
