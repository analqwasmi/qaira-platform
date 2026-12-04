import type { Bi } from "@/i18n/shared";

/** Grade 1 Arabic, Term 1, following the Jordanian Ministry of Education student book. */
export const G1_ARABIC_T1: { title: Bi; letters: string[]; extras: Bi[]; lessons: number }[] = [
  { title: { ar: "أسرتي", en: "My family" }, letters: ["ا", "و", "ي", "ب", "م"], extras: [{ ar: "الحركات والسكون", en: "Short vowels and sukun" }, { ar: "نشيد: أسرتي", en: "Song: My family" }], lessons: 10 },
  { title: { ar: "أنا أحبّ وطني", en: "I love my homeland" }, letters: ["ل", "د", "ن", "ر", "س"], extras: [{ ar: "تنوين الضمّ", en: "Tanwin with damma" }, { ar: "نشيد: وطني", en: "Song: My homeland" }], lessons: 10 },
  { title: { ar: "أحبّ النظافة", en: "I love cleanliness" }, letters: ["ف", "ص", "ق", "ح", "ز"], extras: [{ ar: "تنوين الكسر", en: "Tanwin with kasra" }, { ar: "نشيد: الفتى النظيف", en: "Song: The tidy boy" }], lessons: 10 },
  { title: { ar: "رسومي المتحرّكة", en: "My cartoons" }, letters: ["ت", "ة", "ش", "ط", "ج"], extras: [{ ar: "تنوين الفتح", en: "Tanwin with fatha" }, { ar: "نشيد: فيلم الكرتون", en: "Song: The cartoon" }], lessons: 10 },
  { title: { ar: "لعبتي المفضّلة", en: "My favourite toy" }, letters: ["ض", "ع", "ك", "و", "ي"], extras: [{ ar: "قطار الحروف", en: "The letter train" }, { ar: "نشيد: لعبتي بطّوطة", en: "Song: My toy duck" }], lessons: 9 },
];

/** Where the published samples sit on the Grade 1 to Tawjihi ladder (first grade of each range). */
export const GRADE_SAMPLES: Record<number, string[]> = {
  1: ["lesson-demo"],
  6: ["poetry-memory"],
  7: ["house-of-wisdom", "history-timeline"],
  8: ["ohms-law"],
  9: ["pendulum"],
  10: ["projectile", "titration"],
  12: ["enzyme"],
};

export const GRADE_NAMES: Bi[] = [
  { ar: "الأول", en: "Grade 1" }, { ar: "الثاني", en: "Grade 2" }, { ar: "الثالث", en: "Grade 3" }, { ar: "الرابع", en: "Grade 4" },
  { ar: "الخامس", en: "Grade 5" }, { ar: "السادس", en: "Grade 6" }, { ar: "السابع", en: "Grade 7" }, { ar: "الثامن", en: "Grade 8" },
  { ar: "التاسع", en: "Grade 9" }, { ar: "العاشر", en: "Grade 10" }, { ar: "الحادي عشر", en: "Grade 11" }, { ar: "التوجيهي", en: "Tawjihi" },
];
