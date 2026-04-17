import type { Kana, UserProgress, KanaColumn } from "./types";
import { allKana } from "./data";
import { isDue } from "./srs";

export interface QuizOptions {
  group?: "hiragana" | "katakana" | "both";
  size?: number;
  columns?: KanaColumn[];
  categoryOnly?: "gojuon";
}

export function buildQuizPool(user: UserProgress, options: QuizOptions = {}): Kana[] {
  const group = options.group ?? "both";
  const size = options.size ?? 12;

  const source = allKana.filter((k) => {
    if (group !== "both" && k.group !== group) return false;
    if (options.categoryOnly && k.category !== options.categoryOnly) return false;
    if (options.columns && options.columns.length > 0 && k.column !== null) {
      if (!options.columns.includes(k.column)) return false;
    }
    return true;
  });

  const withMeta = source.map((k) => {
    const p = user.kana[k.id];
    const seen = !!p;
    const due = p ? isDue(p) : true;
    const level = p?.level ?? 0;
    return { kana: k, seen, due, level };
  });

  const dueItems = withMeta.filter((m) => m.due).map((m) => m.kana);
  const rest = withMeta.filter((m) => !m.due).map((m) => m.kana);

  const pool = dueItems.length >= size ? dueItems : [...dueItems, ...rest];
  return shuffle(pool).slice(0, size);
}

export function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildChoices(correct: Kana, source: Kana[], count = 4): Kana[] {
  const pool = source.filter((k) => k.romaji !== correct.romaji && k.id !== correct.id);
  const wrongs: Kana[] = [];
  const seenRomaji = new Set<string>([correct.romaji]);
  for (const k of shuffle(pool)) {
    if (seenRomaji.has(k.romaji)) continue;
    seenRomaji.add(k.romaji);
    wrongs.push(k);
    if (wrongs.length === count - 1) break;
  }
  return shuffle([correct, ...wrongs]);
}
