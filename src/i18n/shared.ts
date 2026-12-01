export type Locale = "ar" | "en";
export const LOCALES: Locale[] = ["ar", "en"];
export const COOKIE = "qaira_lang";
export const isLocale = (v: unknown): v is Locale => v === "ar" || v === "en";
export const dirOf = (l: Locale) => (l === "ar" ? "rtl" : "ltr");
export type T = (ar: string, en: string) => string;
export const makeT = (l: Locale): T => (ar, en) => (l === "ar" ? ar : en);
/** Pick a bilingual field pair: { ar, en } */
export type Bi = { ar: string; en: string };
export const pick = (l: Locale, b: Bi) => b[l];
