import { en } from "./dictionaries/en";
import { ko } from "./dictionaries/ko";
import type { Locale } from "./types";

export function getDictionary(locale: Locale) {
  return locale === "en" ? en : ko;
}
