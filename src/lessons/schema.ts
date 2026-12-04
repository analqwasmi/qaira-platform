/* QAIRA interactive lesson format (stored as JSON in content_items.lesson). */
export type Choice = { text?: string; image?: string; emoji?: string; audio?: string };

type QBase = { id: string; prompt: string; say?: string; audio?: string; image?: string; emoji?: string; explain?: string; review?: boolean;
  model?: number; /* maths: show this number as tens rods and ones cubes above the question */
  train?: { a: number; b: number; ten?: boolean }; /* maths: a red + b green linking cubes above the question; ten = split after the 10th cube */
  chart?: DataChart; /* maths: a pictograph (sym set) or a data table (no sym) shown above the question */ };
/** Something to sort: an emoji or a drawn shape, with a colour and a size (s/m/l). */
export type Item = { e?: string; shape?: "circle" | "square" | "triangle" | "rect" | "star" | "hexagon"; color?: string; size?: "s" | "m" | "l" };
/** Data handling: a titled table of rows (picture, label, count). With sym it is drawn as a pictograph (one sym per unit). */
export type DataChart = { title: string; sym?: string; rows: { e: string; t: string; n: number }[]; key?: string };
export type Question =
  | (QBase & { type: "choice"; options: Choice[]; answer: number })
  | (QBase & { type: "truefalse"; answer: boolean })
  | (QBase & { type: "order"; items: string[]; itemsAudio?: string[] })   // items in the correct order
  | (QBase & { type: "match"; pairs: [string, string][]; pairsAudio?: [string | null, string | null][] })
  | (QBase & { type: "count"; emoji: string; n: number; options: number[]; latin?: boolean })
  | (QBase & { type: "trace"; letter: string })
  | (QBase & { type: "fill"; sentence: string; options: string[]; optionsAudio?: string[]; answer: number }) // sentence contains ___
  /* ---- mathematics (src/lessons/math): digits are shown as 0-9 like the Jordanian maths books ---- */
  | (QBase & { type: "tenframe"; target: number; emoji?: string })            // tap the frame to place exactly `target` counters
  | (QBase & { type: "numberline"; min: number; max: number; answer: number; start?: number; jump?: number }) // tap the right point; start+jump draws the hop
  | (QBase & { type: "number"; answer: number; expr?: string; emoji?: string; n?: number; groups?: number[] }) // type the answer on a big keypad
  | (QBase & { type: "compare"; a: number; b: number; emoji?: string; symbols?: boolean }) // which is more? (or > < = when symbols)
  | (QBase & { type: "blocks"; target: number })                              // build a number from tens rods and ones cubes
  | (QBase & { type: "bond"; whole: number; parts: [number, number]; hide: 0 | 1 | 2 }) // part-part-whole; hide 0 = the whole
  | (QBase & { type: "missing"; seq: number[]; hide: number[] })              // fill the hidden boxes of a number row
  | (QBase & { type: "position"; scene: "tree" | "table" | "box"; emoji: string; answer: "above" | "under" | "front" | "behind" | "left" | "right" }) // where is it?
  | (QBase & { type: "tapcount"; emoji: string; n: number; total: number })    // tap exactly n of the pictures
  | (QBase & { type: "classify"; items: Item[]; sample?: Item; answer: number[] })   // tap every item that matches the sample / rule
  | (QBase & { type: "pictograph"; title: string; sym: string; rows: { e: string; t: string; n: number }[]; max?: number }) // tap cells to draw each row's count
  | (QBase & { type: "hundred"; answer: number; mark?: number[]; hide?: number[] }); // 0-99 chart: tap the answer (mark = cells shown coloured, hide = cells left blank)

/** One shot of a code-made animated video ("anim" step). The narration (say/audio) drives the timing. */
export type Scene = {
  kind: "title" | "letter" | "word" | "build" | "row" | MathKind;
  say?: string; audio?: string; dialect?: "jo"; dur?: number; // dur = minimum seconds on screen
  text?: string; emoji?: string;          // title, word, build (the joined word)
  art?: string;                           // title: a full-stage QAIRA illustration instead of the emoji
  focus?: string;                         // with art: "x% y%" point the camera slowly zooms into
  letter?: string; forms?: string[];      // letter: drawn stroke by stroke, then its forms
  hl?: string;                            // word/row: part of the text shown in gold
  parts?: string[];                       // build: syllables that slide together into `text`
  items?: { emoji?: string; text?: string }[]; // row
  stop?: Question;                        // pause after this shot and ask
  /* maths shots (src/lessons/math/MathShot.tsx) */
  n?: number;                             // digit, count, frame, blocks, pos
  a?: number; b?: number; op?: "+" | "-"; // eq (a op b), cmp (a ? b)
  min?: number; max?: number; start?: number; jumps?: number[]; // line: hops from start; chart: start then each jump lights a cell
  word?: string;                          // digit: the number word (ثلاثة)
  chart?: DataChart;                      // pict: pictograph / table filling row by row
  sort?: { items: Item[]; sample?: Item; answer: number[] }; // sort: the matching items get circled
  ten?: boolean;                          // train: split the cubes after the 10th (making ten)
  where?: "above" | "under" | "front" | "behind" | "left" | "right"; prop?: "tree" | "table" | "box"; // pos
};
export type MathKind = "digit" | "count" | "frame" | "line" | "eq" | "cmp" | "blocks" | "pos" | "chart" | "train" | "pict" | "sort";

export type Step =
  | { type: "say"; title?: string; text: string; say?: string; audio?: string; image?: string; emoji?: string; art?: string } // art = name of a QAIRA illustration (src/lessons/art)
  | { type: "video"; src: string; poster?: string; caption?: string; stops: { at: number; q: Question }[] }
  | { type: "anim"; title?: string; scenes: Scene[] }
  | { type: "question"; q: Question }
  | { type: "quiz"; title?: string; questions: Question[]; pass?: number }
  /** A sung song shown as an animated lyric video (lesson opener / unit review). Without `audio` it plays an
   *  instrumental backing made in the browser and moves through the lines on the beat. */
  | { type: "song"; title: string; kind: "lesson" | "unit"; lines: { t: string; chorus?: boolean }[]; bpm: number; audio?: string; times?: number[] };

export type Lesson = { v: 1; lang: "ar" | "en"; objectives?: string[]; steps: Step[] };

/** Every question in a lesson, keyed by id (used for spaced review). */
export function allQuestions(l: Lesson): Question[] {
  const out: Question[] = [];
  for (const s of l.steps) {
    if (s.type === "question") out.push(s.q);
    if (s.type === "quiz") out.push(...s.questions);
    if (s.type === "video") out.push(...s.stops.map((x) => x.q));
    if (s.type === "anim") out.push(...s.scenes.flatMap((x) => (x.stop ? [x.stop] : [])));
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
    if (!["say", "video", "anim", "question", "quiz"].includes(s.type)) return `step ${i + 1}: unknown type`;
    const qs = s.type === "question" ? [s.q] : s.type === "quiz" ? s.questions : s.type === "video" ? s.stops.map((t) => t.q) : s.type === "anim" ? s.scenes.flatMap((t) => (t.stop ? [t.stop] : [])) : [];
    if (s.type === "anim" && (!Array.isArray(s.scenes) || !s.scenes.length)) return `step ${i + 1}: anim needs scenes[]`;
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
