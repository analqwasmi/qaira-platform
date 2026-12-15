/* Spoken Arabic numbers, both ways.
 *   heardNumber(text)  reads what the speech recogniser wrote (digits, Fusha words or Jordanian words, or a mix)
 *                      and returns the number, or null when there is no number in it.
 *   arWords(n)         the Fusha reading of n (up to 999 999 999), for hints and the voice.
 * Examples it reads: «تسعمية وخمس تلاف وتلتمية وسبعة وعشرين», «تسعمائة وخمسة آلاف وثلاثمائة وسبعة وعشرون»,
 * «905 ألف و327», «٩٠٥٣٢٧», «مية ألف», «ثلاث مئة», «أربعطاش». */

const norm = (s: string) => s
  .replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\u061c\ufeff«»"“”]/g, "")  // invisible direction marks (iPhone dictation wraps numbers in them), quotes
  .replace(/[ً-ْٰـ]/g, "")        // harakat, dagger alif, tatweel
  .replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
  .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660))
  .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x6f0))
  .replace(/(\d)[,٬٫.،'’](?=\d{3}(?!\d))/g, "$1")  // 905,327 / 905٬327 / 905٫327
  .replace(/(\d)[ \u00a0\u202f\u2009](?=\d{3}(?!\d))/g, "$1");  // 905 327 (also with no-break spaces)

/* units 0..9 (every spelling we have heard from the recogniser, Fusha and Jordanian) */
const UNIT: Record<string, number> = {
  صفر: 0,
  واحد: 1, واحده: 1, احد: 1, احدي: 1,
  اثنان: 2, اثنين: 2, اثنا: 2, اثني: 2, اثنتان: 2, اثنتين: 2, اثنتا: 2, اثنتي: 2, ثنين: 2, تنين: 2, اتنين: 2, ثنتين: 2, تنتين: 2, اتنتين: 2,
  ثلاثه: 3, ثلاث: 3, تلاته: 3, تلات: 3, تلت: 3, ثلث: 3, تلاث: 3,
  اربعه: 4, اربع: 4,
  خمسه: 5, خمس: 5,
  سته: 6, ست: 6, سث: 6,
  سبعه: 7, سبع: 7,
  ثمانيه: 8, ثماني: 8, ثمان: 8, ثمانه: 8, تمانيه: 8, تماني: 8, تمان: 8, تمنه: 8, ثمنيه: 8, تمنيه: 8, تمن: 8, ثمن: 8,
  تسعه: 9, تسع: 9,
};
const TEN: Record<string, number> = {
  عشره: 10, عشر: 10,
  عشرون: 20, عشرين: 20,
  ثلاثون: 30, ثلاثين: 30, تلاتين: 30, تلاثين: 30,
  اربعون: 40, اربعين: 40,
  خمسون: 50, خمسين: 50,
  ستون: 60, ستين: 60,
  سبعون: 70, سبعين: 70,
  ثمانون: 80, ثمانين: 80, تمانين: 80, ثمنين: 80, تمنين: 80,
  تسعون: 90, تسعين: 90,
  حداش: 11, احداش: 11, حدعش: 11, احدعش: 11, احدعشر: 11,
  اطناش: 12, اتناش: 12, طناش: 12, اتنعش: 12, اثنعش: 12, اثناعشر: 12,
};
const HUNDRED = new Set(["مئه", "مائه", "ميه", "مايه", "ميت", "مئت", "ماءه", "مييه"]);
const TWO_HUNDRED = new Set(["مئتان", "مئتين", "مائتان", "مائتين", "ميتين", "ميتان", "متين"]);
const THOUSAND = new Set(["الف", "الفا"]);
const THOUSANDS = new Set(["الاف", "تلاف", "تالاف", "الوف", "ألاف"]);
const TWO_THOUSAND = new Set(["الفان", "الفين"]);
const MILLION = new Set(["مليون", "مليونا", "ملايين"]);
const TWO_MILLION = new Set(["مليونان", "مليونين"]);

/** the value of one word that stands for a plain amount (no multiplying), or undefined */
function amount(w: string): number | undefined {
  if (w in UNIT) return UNIT[w];
  if (w in TEN) return TEN[w];
  if (TWO_HUNDRED.has(w)) return 200;
  // ثلاثمائة, تسعمية, خمسمئة, ربعمية, تلتمية …
  for (const h of HUNDRED) if (w.endsWith(h) && w.length > h.length) {
    const u = w.slice(0, -h.length), v = UNIT[u] ?? (u === "ربع" ? 4 : undefined);
    if (v !== undefined && v >= 3) return v * 100;
  }
  // أربعطاش, خمستاش, سبعتعش, ستاش …
  const teen = w.match(/^(.+?)(طاش|تاش|طعش|تعش|عش|اش)$/);
  if (teen) {
    const u = teen[1].replace(/ت$/, "") || teen[1];
    const odd: Record<string, number> = { س: 6, سط: 6, ربع: 4, تل: 3, ثل: 3, تلت: 3 };
    const v = UNIT[teen[1]] ?? UNIT[u] ?? odd[teen[1]];
    if (v !== undefined && v >= 3) return 10 + v;
  }
  return undefined;
}

/** The number spoken in `text`, or null. Reads groups from big to small: «… مليون … ألف …». */
export function heardNumber(text: string): number | null {
  const words = norm(text).split(/[\s\-–—،,؛.!?؟]+/).filter(Boolean);
  let total = 0, group = 0, last = 0, seen = false;
  const shut = (mult: number) => { total += (group || 1) * mult; group = 0; last = 0; seen = true; };
  for (let raw of words) {
    // a run of digits (the recogniser often writes the number itself)
    if (/^\d+$/.test(raw)) { const v = Number(raw); group += v; last = v; seen = true; continue; }
    if (/^و\d+$/.test(raw)) { const v = Number(raw.slice(1)); group += v; last = v; seen = true; continue; }   // «و327»
    const mixed = raw.match(/^(\d+)(.+)$/);                     // «5الاف»
    if (mixed) { group += Number(mixed[1]); seen = true; raw = mixed[2]; }
    let w = raw, waw = false;
    const known = (x: string) => amount(x) !== undefined || HUNDRED.has(x) || THOUSAND.has(x) || THOUSANDS.has(x)
      || TWO_THOUSAND.has(x) || MILLION.has(x) || TWO_MILLION.has(x);
    if (!known(w) && w.startsWith("و") && known(w.slice(1))) { w = w.slice(1); waw = true; }   // «وخمس» = و + خمس
    if (!known(w) && w.startsWith("ال") && known(w.slice(2))) w = w.slice(2);       // «الخمسة»
    if (HUNDRED.has(w)) {                                                             // «ثلاث مئة», «مية»
      if (last > 0 && last < 10) { group += last * 99; last = 0; } else { group += 100; last = 100; }
      seen = true; continue;
    }
    if (THOUSAND.has(w) && waw && group) { group += 1; shut(1000); continue; }       // «ستمئة وألف» = 601 ألفًا
    if (THOUSAND.has(w) || THOUSANDS.has(w)) { shut(1000); continue; }
    if (TWO_THOUSAND.has(w)) { total += (group + 2) * 1000; group = 0; last = 0; seen = true; continue; }   // «ألفين», «مية وألفين»
    if (MILLION.has(w)) { shut(1_000_000); continue; }
    if (TWO_MILLION.has(w)) { total += (group + 2) * 1_000_000; group = 0; last = 0; seen = true; continue; }
    const v = amount(w);
    if (v !== undefined) { group += v; last = v; seen = true; }
  }
  return seen ? total + group : null;
}

/* ---------------------------------------------------------------- the Fusha reading */
const U = ["", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة",
  "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر"];
const T = ["", "", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"];
const H = ["", "مئة", "مئتان", "ثلاثمئة", "أربعمئة", "خمسمئة", "ستمئة", "سبعمئة", "ثمانمئة", "تسعمئة"];
function below1000(n: number): string {
  const h = Math.floor(n / 100), r = n % 100, parts: string[] = [];
  if (h) parts.push(H[h]);
  if (r) parts.push(r < 20 ? U[r] : r % 10 ? `${U[r % 10]} و${T[Math.floor(r / 10)]}` : T[r / 10]);
  return parts.join(" و");
}
/** «ثلاثة آلاف», «عشرون ألفًا», «مئة ألف», «ستمئة وألفان»: the counted word follows the last part of the number. */
function scale(k: number, one: string, two: string, few: string, acc: string, gen: string): string {
  if (k === 1) return one;
  if (k === 2) return two;
  const r = k % 100;
  if (r === 1 || r === 2) return `${below1000(k - r)} و${r === 1 ? one : two}`;
  return `${below1000(k)} ${r >= 3 && r <= 10 ? few : r >= 11 ? acc : gen}`;
}
export function arWords(n: number): string {
  if (n === 0) return "صفر";
  const m = Math.floor(n / 1_000_000), th = Math.floor((n % 1_000_000) / 1000), r = n % 1000, parts: string[] = [];
  if (m) parts.push(scale(m, "مليون", "مليونان", "ملايين", "مليونًا", "مليون"));
  if (th) parts.push(scale(th, "ألف", "ألفان", "آلاف", "ألفًا", "ألف"));
  if (r) parts.push(below1000(r));
  return parts.join(" و");
}

/** Place names from the ones up, for saying which place was read wrong. */
export const PLACE_AR = ["الآحاد", "العشرات", "المئات", "آحاد الألوف", "عشرات الألوف", "مئات الألوف", "آحاد الملايين", "عشرات الملايين", "مئات الملايين"];
