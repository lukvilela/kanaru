import type { KanaColumn } from "./types";
import type { QuizOptions } from "./quiz";

export function parseQuizParams(params: URLSearchParams): QuizOptions {
  const group = params.get("group");
  const colsRaw = params.get("cols");
  const columns: KanaColumn[] = [];
  if (colsRaw) {
    for (const c of colsRaw.split(",")) {
      if (c === "a" || c === "i" || c === "u" || c === "e" || c === "o") columns.push(c);
    }
  }
  return {
    group: group === "hiragana" || group === "katakana" ? group : "both",
    columns: columns.length > 0 ? columns : undefined,
  };
}
