import lib from "@/lessons/library.json";

export type LibLesson = {
  g: number; s: string; t: number; u: number; ut: string; n: number; title: string; dir: string; stem: string; lang: "ar" | "en";
  steps: number; q: number; lab: boolean; song: boolean; quran: boolean; life: string | null;
};
export const LIB = lib.lessons as unknown as LibLesson[];
export const LIB_SUBJECTS = lib.subjects as unknown as Record<string, [string, string]>;
export const GRADE_AR = ["", "الأول", "الثاني", "الثالث", "الرابع", "الخامس", "السادس", "السابع", "الثامن", "التاسع", "العاشر", "الحادي عشر", "الثاني عشر"];
export const SUBJECT_ICON: Record<string, string> = { arabic: "📚", math: "🔢", science: "🔬", islamic: "🕌", social: "🗺️", english: "🔤" };
