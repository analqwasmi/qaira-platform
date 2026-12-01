/* QAIRA interactive lesson format (stored as JSON in content_items.lesson). */
export type Choice = { text?: string; image?: string; emoji?: string; audio?: string };

type QBase = { id: string; prompt: string; say?: string; audio?: string; image?: string; emoji?: string; explain?: string; review?: boolean };
export type Question =
  | (QBase & { type: "choice"; options: Choice[]; answer: number })
  | (QBase & { type: "truefalse"; answer: boolean })
  | (QBase & { type: "order"; items: string[]; itemsAudio?: string[] })   // items in the correct order
  | (QBase & { type: "match"; pairs: [string, string][]; pairsAudio?: [string | null, string | null][] })
  | (QBase & { type: "count"; emoji: string; n: number; options: number[] })
  | (QBase & { type: "trace"; letter: string })
  | (QBase & { type: "fill"; sentence: string; options: string[]; optionsAudio?: string[]; answer: number }); // sentence contains ___

export type Step =
  | { type: "say"; title?: string; text: string; say?: string; audio?: string; image?: string; emoji?: string }
  | { type: "video"; src: string; poster?: string; caption?: string; stops: { at: number; q: Question }[] }
  | { type: "question"; q: Question }
  | { type: "quiz"; title?: string; questions: Question[]; pass?: number };

export type Lesson = { v: 1; lang: "ar" | "en"; objectives?: string[]; steps: Step[] };

/** Every question in a lesson, keyed by id (used for spaced review). */
export function allQuestions(l: Lesson): Question[] {
  const out: Question[] = [];
  for (const s of l.steps) {
    if (s.type === "question") out.push(s.q);
    if (s.type === "quiz") out.push(...s.questions);
    if (s.type === "video") out.push(...s.stops.map((x) => x.q));
  }
  return out;
}

export const reviewable = (q: Question) => q.review !== false && q.type !== "trace";

/** Light structural check for lessons pasted in the admin. Returns an error message or null. */
export function validateLesson(x: unknown): string | null {
  const l = x as Lesson;
  if (!l || typeof l !== "object" || !Array.isArray(l.steps) || l.steps.length === 0) return "steps[] is required";
  const ids = new Set<string>();
  for (const [i, s] of l.steps.entries()) {
    if (!["say", "video", "question", "quiz"].includes(s.type)) return `step ${i + 1}: unknown type`;
    const qs = s.type === "question" ? [s.q] : s.type === "quiz" ? s.questions : s.type === "video" ? s.stops.map((t) => t.q) : [];
    for (const q of qs) {
      if (!q?.id || !q.type || !q.prompt) return `step ${i + 1}: question needs id, type, prompt`;
      if (ids.has(q.id)) return `duplicate question id "${q.id}"`;
      ids.add(q.id);
    }
  }
  return null;
}

/** Leitner intervals in days for boxes 0..5. */
export const INTERVALS = [1, 2, 4, 7, 15, 30];
