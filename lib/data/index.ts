import type { Kana, KanaGroup } from "../types";
import { hiragana } from "./hiragana";
import { katakana } from "./katakana";

export const allKana: Kana[] = [...hiragana, ...katakana];

export function getKanaByGroup(group: KanaGroup): Kana[] {
  return allKana.filter((k) => k.group === group);
}

export function getKanaById(id: string): Kana | undefined {
  return allKana.find((k) => k.id === id);
}

export { hiragana, katakana };
