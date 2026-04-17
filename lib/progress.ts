import type { UserProgress, KanaProgress } from "./types";
import { initialProgress, updateProgress as srsUpdate } from "./srs";

const STORAGE_KEY = "kanaru-progress-v1";

function emptyProgress(): UserProgress {
  return {
    kana: {},
    xp: 0,
    streak: 0,
    lastStudyDate: "",
    totalCorrect: 0,
    totalIncorrect: 0,
  };
}

export function loadProgress(): UserProgress {
  if (typeof window === "undefined") return emptyProgress();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as UserProgress;
    return { ...emptyProgress(), ...parsed };
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function getKanaProgress(user: UserProgress, id: string): KanaProgress {
  return user.kana[id] ?? initialProgress(id);
}

function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function yesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function recordAnswer(user: UserProgress, kanaId: string, correct: boolean): UserProgress {
  const prev = getKanaProgress(user, kanaId);
  const nextKana = srsUpdate(prev, correct);
  const today = todayKey();
  const yesterday = yesterdayKey();

  let streak = user.streak;
  if (user.lastStudyDate === today) {
    // same day - no change
  } else if (user.lastStudyDate === yesterday) {
    streak = user.streak + 1;
  } else {
    streak = 1;
  }

  const xpDelta = correct ? 10 : 2;

  return {
    ...user,
    kana: { ...user.kana, [kanaId]: nextKana },
    xp: user.xp + xpDelta,
    streak,
    lastStudyDate: today,
    totalCorrect: user.totalCorrect + (correct ? 1 : 0),
    totalIncorrect: user.totalIncorrect + (correct ? 0 : 1),
  };
}

export function resetProgress(): UserProgress {
  const fresh = emptyProgress();
  saveProgress(fresh);
  return fresh;
}
