/* QAIRA interactive lesson format (stored as JSON in content_items.lesson). */
import type { PlotSpec } from "./teen/Plot";
export type Choice = { text?: string; image?: string; emoji?: string; audio?: string };

type QBase = { id: string; prompt: string; say?: string; audio?: string; image?: string; emoji?: string; explain?: string; review?: boolean;
  model?: number; /* maths: show this number as tens rods and ones cubes above the question */
  train?: { a: number; b: number; ten?: boolean }; /* maths: a red + b green linking cubes above the question; ten = split after the 10th cube */
  chart?: DataChart; /* maths: a pictograph (sym set) or a data table (no sym) shown above the question */
  plot?: PlotSpec;   /* grades 5–8: a coordinate plane, line graph or double bar graph shown above the question */
  /* term 2 maths pictures above the question (src/lessons/math/MathT2.tsx) */
  col?: { a: number; b: number; op: "+" | "-" };   /* a ± b written in a tens / ones table */
  clock?: { h: number; m: number; digital?: boolean }; /* analog clock (and digital) showing h:m */
  frac?: Frac;                                       /* a shape cut into parts, some shaded */
  coins?: number[];                                  /* Jordanian coins in piastres: 1, 5, 10, 25, 50 */
  measure?: Measure;                                 /* lengths, a balance, or containers */
  row?: Item[];                                      /* a row of pictures / shapes, e.g. a pattern with a ❓ */
  /* grade 2 maths pictures (src/lessons/math/MathG2.tsx) */
  arr?: { r: number; c: number; e?: string; R?: number; C?: number }; /* r rows of c pictures, or an R × C grid with r × c shaded */
  ruler?: { e: string; cm: number; max?: number };   /* an object lying on a centimetre ruler */
  /* grade 3 maths pictures (src/lessons/math/MathG3.tsx) */
  vmul?: { a: number; b: number; show?: boolean };   /* a × b written in columns (show = with the product and carries) */
  ldiv?: { a: number; b: number; show?: boolean };   /* b)a long division (show = with the quotient and the working) */
  grid?: G3Grid; bars?: G3Bars; venn?: G3Venn; fline?: G3FLine; cal?: G3Cal; tbl?: G3Tbl; bag?: G3Bag;
  /* grade 4 maths pictures (src/lessons/math/MathG4.tsx) */
  fbars?: G4FBars; dgrid?: { n: number; of: 10 | 100 }; dots?: G4Dots; spin?: G4Spin; conv?: G4Conv; seq?: G4Seq; io?: G4IO;
  /* grade 2 term 1 maths pictures (src/lessons/math/MathG2T1.tsx) */
  pv?: number; pvHide?: boolean;                     /* n as base-ten blocks (pvHide = without the place-value chart) */
  col3?: { a: number; b: number; op: "+" | "-" };    /* a ± b in a hundreds / tens / ones table, answer hidden */
  tally?: G2Tally;                                   /* a tally table */
  pl?: G2PLine;                                      /* a number line in tens / hundreds with a flag at `at` */
  /* grade 3 term 1 maths pictures (src/lessons/math/MathG3T1.tsx) */
  geo?: GeoKey; ang?: number; prot?: number;        /* prot: an angle of `prot` degrees on a protractor;  a geometry figure (point, ray, parallel lines…) / an angle of `ang` degrees */
  quran?: boolean;                                   /* Islamic: options / sentence / order items are Quran text (Amiri Quran) */ };
/** Something to sort: an emoji or a drawn shape, with a colour and a size (s/m/l). */
export type Item = { e?: string; shape?: "circle" | "square" | "triangle" | "rect" | "star" | "hexagon" | "cube" | "cuboid" | "sphere" | "cylinder" | "cone" | "pyramid" | "pentagon"; color?: string; size?: "s" | "m" | "l" };
/** A shape cut into `parts` (equal unless `unequal`), with the parts in `shaded` coloured. */
export type Frac = { shape: "circle" | "rect" | "square"; parts: number; shaded: number[]; unequal?: boolean; color?: string };
/** len: bars (and `unit` pictures under them); mass: a balance (items[1], or v units on the right pan); cap: containers filled to v. */
export type Measure = { kind: "len" | "mass" | "cap"; items: { e: string; v: number; t?: string }[]; unit?: string };
/** Data handling: a titled table of rows (picture, label, count). With sym it is drawn as a pictograph (one sym per unit). */
export type DataChart = { title: string; sym?: string; rows: { e: string; t: string; n: number }[]; key?: string };
/** Grade 3: a square grid with cells (index r*C+c) shaded and outlined. */
export type G3Grid = { R: number; C: number; cells: number[]; color?: string; cells2?: number[]; color2?: string }; // cells2: a second part in color2 (3 × 14 = 3 × 10 + 3 × 4)
/** Grade 3: a bar graph (vertical, or horiz), one bar per row, the axis in steps. */
export type G3Bars = { title?: string; rows: { e?: string; t: string; n: number }[]; step?: number; max?: number; horiz?: boolean };
/** Grade 3: a Venn diagram: left only, both, right only, and outside. */
export type G3Bag = { items: string[]; pick?: string }; // a bag of coloured pieces (emoji); pick = the piece the question is about
export type G3Venn = { title?: string; a: string; b: string; left: string[]; both: string[]; right: string[]; out?: string[] };
/** Grade 3: a number line from 0 to w (default 1), each whole cut into d parts; mark = ticks with a dot; labels = every tick named. */
export type G3FLine = { d: number; w?: number; mark?: number[]; labels?: boolean; dec?: boolean };
/** Grade 4: wholes cut into d parts (strips, or pies), k shaded, the last x of them crossed out (taken away); t = a label beside it; side = in a row. */
export type G4FBars = { rows: { d: number; k: number; x?: number; c?: string; t?: string }[]; pie?: boolean; side?: boolean; label?: boolean };
/** Grade 4: a dot plot, n[i] dots over xs[i]. */
export type G4Dots = { title?: string; xs: string[]; n: number[]; label?: string; max?: number; color?: string };
/** Grade 4: a spinner of coloured sectors (c) with labels (t); at = sector the arrow points to. */
export type G4Spin = { parts: { c: string; t?: string }[]; at?: number };
/** Grade 4: units from big to small with the factor between each pair; from / to are highlighted. */
export type G4Conv = { units: string[]; f: number[]; from?: number; to?: number };
/** Grade 4: a number pattern with its rule on the hops; hide = terms shown as boxes. */
export type G4Seq = { seq: number[]; rule?: string; hide?: number[]; show?: boolean; more?: boolean };
/** Grade 4: the input / output machine with its rule and table. */
export type G4IO = { rule: string; head: [string, string]; rows: [number, number][]; hide?: number[] };
/** Grade 3: a month calendar; start = weekday of day 1 (0 = Sunday); mark = circled days. */
export type G3Cal = { title: string; days: number; start: number; mark?: number[] };
/** Grade 3: a table (two-way tables, tallies, timetables). The first cell of each row is its heading. */
export type G3Tbl = { title?: string; head: string[]; rows: string[][] };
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
  | (QBase & { type: "number"; answer: number; expr?: string; emoji?: string; n?: number; groups?: number[]; signed?: boolean }) // type the answer on a big keypad
  | (QBase & { type: "compare"; a: number; b: number; emoji?: string; symbols?: boolean }) // which is more? (or > < = when symbols)
  | (QBase & { type: "blocks"; target: number })                              // build a number from tens rods and ones cubes
  | (QBase & { type: "bond"; whole: number; parts: [number, number]; hide: 0 | 1 | 2 }) // part-part-whole; hide 0 = the whole
  | (QBase & { type: "missing"; seq: number[]; hide: number[] })              // fill the hidden boxes of a number row
  | (QBase & { type: "position"; scene: "tree" | "table" | "box"; emoji: string; answer: "above" | "under" | "front" | "behind" | "left" | "right" }) // where is it?
  | (QBase & { type: "tapcount"; emoji: string; n: number; total: number })    // tap exactly n of the pictures
  | (QBase & { type: "classify"; items: Item[]; sample?: Item; answer: number[] })   // tap every item that matches the sample / rule
  | (QBase & { type: "pictograph"; title: string; sym: string; rows: { e: string; t: string; n: number }[]; max?: number }) // tap cells to draw each row's count
  | (QBase & { type: "hundred"; answer: number; mark?: number[]; hide?: number[] }) // 0-99 chart: tap the answer (mark = cells shown coloured, hide = cells left blank)
  | (QBase & { type: "clockset"; h: number; m: number })                         // move the clock hands to h:m (m not 0/30 adds ±5 minute buttons)
  | (QBase & { type: "shade"; shape: "circle" | "rect" | "square"; parts: number; need: number }) // tap parts to colour exactly `need` of them
  | (QBase & { type: "coins"; target: number; avail: number[] })                  // tap coins into the purse to pay exactly `target` piastres
  | (QBase & { type: "array"; r: number; c: number; R?: number; C?: number; any?: boolean }) // tap a grid cell to shade r rows of c (any: c rows of r too)
  | (QBase & { type: "share"; total: number; k: number; e: string; size?: number }) // deal `total` pictures equally into k plates (size: make groups of `size` instead)
  | (QBase & { type: "drill"; facts: [number, "×" | "÷" | "+" | "-", number][] }) // fluency drill on a keypad with a streak
  | (QBase & { type: "colmul"; a: number; b: number })                          // type the product of a × b in columns, ones first
  | (QBase & { type: "longdiv"; a: number; b: number; rem?: boolean })          // b)a: type the quotient (and the remainder)
  | (QBase & { type: "cells"; R: number; C: number; area?: number; perim?: number; rect?: boolean }) // tap squares: a shape with this area / perimeter
  | (QBase & { type: "fracline"; d: number; k: number; w?: number; labels?: boolean; dec?: boolean }) // tap k/d on a 0–w number line
  | (QBase & { type: "vennsort"; a: string; b: string; items: { t: string; r: 0 | 1 | 2 | 3 }[] }) // put each item in its place: 0 = a only, 1 = both, 2 = b only, 3 = outside
  | (QBase & { type: "bagfill"; n: number; palette: string[]; pick: string; rule: "certain" | "possible" | "impossible" }) // fill the bag with n pieces so picking `pick` is certain / possible / impossible
  | (QBase & { type: "fshade"; d: number; k: number; wholes?: number; pie?: boolean }) // tap parts to colour k of them (over `wholes` wholes)
  | (QBase & { type: "fracin"; n: number; d: number; w?: number; expr?: string; simplest?: boolean; exact?: boolean; improper?: boolean }) // type a fraction (w: a mixed number); any equal value unless simplest / exact
  | (QBase & { type: "dshade"; n: number; of: 10 | 100 })                        // shade n tenths / hundredths of the grid
  | (QBase & { type: "decin"; answer: string; expr?: string })                   // type a decimal ("?" in expr is the box)
  | (QBase & { type: "dotset"; title?: string; xs: string[]; n: number[]; label?: string }) // stack the dots of a dot plot
  | (QBase & { type: "seqfill"; seq: number[]; hide: number[]; rule?: string; more?: boolean }) // type the missing terms of a pattern
  | (QBase & { type: "pvmat"; target: number })                                  // drag hundreds flats, tens rods and ones cubes onto the mat
  | (QBase & { type: "colcalc"; a: number; b: number; op: "+" | "-" })           // three-digit column working: carry / regroup by tapping, type each digit
  | (QBase & { type: "round"; n: number; to: 10 | 100 | 1000 | 10000 })                         // roll the ball down the hill to the nearer ten / hundred
  | (QBase & { type: "pline"; min: number; max: number; step: number; minor?: number; answer: number; tol?: number }) // drag the flag to the number
  | (QBase & { type: "angle"; want: "right" | "acute" | "obtuse" })             // turn the arm of the angle by hand to make this kind of angle
  | (QBase & { type: "geopick"; opts: GeoKey[]; answer: number })              // tap the figure that matches
  | (QBase & { type: "pv6"; n: number })                                         // carry digit tiles into a six-column place-value chart
  | (QBase & { type: "protractor"; deg: number })                                // turn the arm on a protractor to make an angle of deg°
  | (QBase & { type: "mirror"; w: number; h: number; axis: "v" | "h"; cells: [number, number][] }) // tap squares to reflect the shape
  | (QBase & { type: "tally"; rows: { e: string; t: string; n: number }[] })     // count the pictures and draw each row's tally marks
  | (QBase & { type: "iotable"; rule: string; head: [string, string]; rows: [number, number][]; hide: number[] }) // complete the outputs of the machine
  | (QBase & { type: "barset"; title?: string; rows: { e?: string; t: string; n: number }[]; step?: number; max?: number; horiz?: boolean }) // draw the bars
  /* ---- science (src/lessons/science/SciQ.tsx), on the film drawings ---- */
  | (QBase & { type: "label"; fig: "flower" | "head"; tags: { k: string; t: string }[] })   // tap a name, then its place on the drawing
  | (QBase & { type: "spot"; fig: "flower" | "head"; answer: string; choices?: string[] })   // tap the right part of the drawing
  | (QBase & { type: "ring"; items: string[]; hub?: string })                                // a life cycle: tap the stages in order round the ring
  | (QBase & { type: "cylq"; v0: number; v1: number; e: string; n?: number; max?: number; options: string[]; answer: number }) // sink it, read the cylinder, choose its volume
  /* ---- Islamic education (src/lessons/quran) ---- */
  /* ---- voice (src/lessons/voice) ---- */
  | (QBase & { type: "saynum"; n: number; readAudio?: string })                  // read the number aloud; the recogniser checks it place by place
  /* ---- lesson games «ألعبُ وأتعلّم» (src/lessons/games), built from the lesson's own questions ---- */
  | (QBase & { type: "memory"; pairs: [string, string][] })                      // flip two cards at a time and find each pair
  | (QBase & { type: "bins"; bins: { t: string; e?: string }[]; items: { t: string; e?: string; b: number }[]; hint?: string }) // drag each card into its basket
  | (QBase & { type: "pop"; rounds: { q: string; say?: string; options: string[]; answer: number }[] }) // pop the bubble with the right answer
  | (QBase & { type: "spell"; lang: "ar" | "en"; words: { w: string; e?: string; say?: string; audio?: string }[] }) // tap the scattered letters in order
  | (QBase & { type: "sayit"; lang: "ar" | "en"; items: { t: string; e?: string; say?: string; audio?: string }[] }) // say it into the microphone
  /* ---- grades 5–8 thinking questions (src/lessons/teen/TeenQ.tsx) ---- */
  | (QBase & { type: "steps"; steps: { t: string; a: string; alt?: string[]; hint?: string; unit?: string }[]; given?: string[] }) // solve step by step: each step's answer is typed and checked, a wrong step is pointed at with its hint
  | (QBase & { type: "cplot"; xmax: number; ymax: number; answer: [number, number]; l?: string; pts?: { x: number; y: number; l?: string }[] }) // tap the coordinate plane to put the point (x, y)
  | (QBase & { type: "inquiry"; hyp: string[]; iv: { t: string; u?: string; vals: (number | string)[] }; dv: { t: string; u?: string }; fixed?: string[]; data: number[]; dec?: number; rig: import("./teen/Rigs").Rig; graph?: "line" | "bar"; concl: string[]; answer: number; support?: number[] }) // an investigation: hypothesis, measure each value on the rig, graph, conclusion
  | (QBase & { type: "read"; title?: string; paras: string[]; gloss?: [string, string][]; src?: string }) // grades 5–8 Arabic: a book text to read (tap a coloured word for its meaning; a stopwatch gives the reading speed)
  | (QBase & { type: "irab"; words: string[]; parts: { i: number; role: string; cas?: string; sign?: string; full?: string }[]; roles: string[]; signs?: string[] }) // the إعراب workshop: role, case and sign of each word under study
  | (QBase & { type: "write"; mode?: "write" | "speak"; min?: number; secs?: number; start?: string; checks?: { t: string; re: string; n?: number }[]; rubric: string[]; sample?: string }) // writing / speaking workshop: live checks, self rubric, then a model to compare
  | (QBase & { type: "hand"; text: string; font?: "ruqaa" | "naskh" }) // handwriting: write over the faint model words
  | (QBase & { type: "spoterr"; lines: string[]; bad: number; fix: string[]; answer: number; why?: string }) // a worked solution with one wrong line: tap it, then choose the right line
  | (QBase & { type: "recite"; ayahs: { s: number; a: number; text: string }[]; hidden?: boolean }); // recite into the microphone; words light up as heard                 // tap coins into the purse to pay exactly `target` piastres

/** One shot of a code-made animated video ("anim" step). The narration (say/audio) drives the timing. */
export type Scene = {
  kind: "title" | "letter" | "word" | "build" | "row" | "cine" | MathKind;
  cine?: import("./cine/Cine").Cine;      // cine: a filmed shot on a drawn set (camera moves, actors, labels)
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
  clock?: { h: number; m: number; digital?: boolean }; // clock: the hands turn from 12:00 to h:m
  frac?: Frac;                            // frac: the shape is cut, then the shaded parts flash
  coins?: number[];                       // coins: coins pop in one by one (text = the total)
  measure?: Measure;                      // measure: bars grow / the balance tips / containers fill
  row?: Item[];                           // shapes: a row of shapes or solids pops in (patterns)
  arr?: { r: number; c: number; e?: string; R?: number; C?: number }; // arr: rows pop in one by one
  share?: { total: number; k: number; e: string }; // share: pictures dealt into plates one round at a time
  ruler?: { e: string; cm: number; max?: number }; // ruler: the object grows along the ruler
  vmul?: { a: number; b: number };        // vmul: the product digits and carries appear from the ones
  ldiv?: { a: number; b: number };        // ldiv: the working of b)a line by line, then the quotient
  grid?: G3Grid; bars?: G3Bars; venn?: G3Venn; fline?: G3FLine; cal?: G3Cal; tbl?: G3Tbl; bag?: G3Bag; // grid, bars, venn, fline, cal, tbl, bag
  fbars?: G4FBars; dgrid?: { n: number; of: 10 | 100 }; dots?: G4Dots; spin?: G4Spin; conv?: G4Conv; seq?: G4Seq; io?: G4IO; // grade 4 shots of the same names
  pv?: number; col3?: { a: number; b: number; op: "+" | "-" }; round?: { n: number; to: 10 | 100 | 1000 | 10000 }; tally?: G2Tally; pl?: G2PLine; geo?: GeoKey; ang?: number; // grade 2 term 1 (and grade 3 geo / ang): blocks, column working, rounding hill, tally
};
export type MathKind = "digit" | "count" | "frame" | "line" | "eq" | "cmp" | "blocks" | "pos" | "chart" | "train" | "pict" | "sort"
  | "col" | "clock" | "frac" | "coins" | "measure" | "shapes" | "arr" | "share" | "ruler"
  | "vmul" | "ldiv" | "grid" | "bars" | "venn" | "fline" | "cal" | "tbl" | "bag"
  | "fbars" | "dgrid" | "dots" | "spin" | "conv" | "seq" | "io" | "pv" | "col3" | "round" | "tally" | "pl" | "geo" | "ang";
/** Grade 3 geometry figures. */
export type GeoKey = "point" | "segment" | "ray" | "line" | "parallel" | "perp" | "cross" | "right" | "acute" | "obtuse";
export type G2PLine = { min: number; max: number; step: number; minor?: number; at?: number };
/** A tally table: rows of things and how many (marks drawn in fives). */
export type G2Tally = { title?: string; head?: [string, string, string]; rows: { e: string; t: string; n: number }[]; hideCounts?: boolean };

export type Step =
  | { type: "say"; title?: string; text: string; say?: string; audio?: string; image?: string; emoji?: string; art?: string } // art = name of a QAIRA illustration (src/lessons/art)
  | { type: "video"; src: string; poster?: string; caption?: string; stops: { at: number; q: Question }[] }
  | { type: "anim"; title?: string; scenes: Scene[]; world?: string }
  | { type: "question"; q: Question }
  | { type: "quiz"; title?: string; questions: Question[]; pass?: number }
  /** A sung song shown as an animated lyric video (lesson opener / unit review). Without `audio` it plays an
   *  instrumental backing made in the browser and moves through the lines on the beat. */
  /** A surah shown in Uthmani script: listen ayah by ayah, repeat after each ayah, or memorise with hidden words. */
  | { type: "quran"; title?: string; surah: number; name: string; ref?: string; ayahs: { s: number; a: number; text: string; audio?: string }[]; mode?: "listen" | "repeat" | "memorize"; bismillah?: boolean }
  /** Science: a virtual lab the child does on screen (src/lessons/science/Labs.tsx). msgs = every line the lab says, by key. */
  | { type: "lab"; kind: "motion" | "force" | "magnet" | "sky" | "seasons" | "dune" | "tap" | "material" | "states" | "day" | "compass" | "jordan" | "weather" | "sort" | "build"
        | "body" | "water" | "sound" | "light" | "balance" | "heat" | "change" | "timeline" | "bank" | "saver" | "world" | "rooms"; title: string; say: string; audio?: string; msgs: Record<string, string>; msgsAudio?: Record<string, string>; tasks: { id: string; t: string }[];
      /* social-studies activities: map mode, and the bins/cards of a sorting activity */
      mode?: string; bins?: { id: string; t: string; e: string }[]; items?: { id: string; t: string; e: string; bin: string }[];
      /* show each spoken result line under the activity too (Grade 2 readers) */
      caption?: boolean }
  | { type: "song"; title: string; world?: string; kind: "lesson" | "unit"; lines: { t: string; chorus?: boolean }[]; bpm: number; audio?: string; times?: number[] }
  /** «من حياتنا العملية»: a short cartoon film of the lesson in a family's day (src/lessons/life/LifeFilm.tsx). */
  | import("./life/LifeFilm").LifeStep
  /** the lesson film: the whole lesson explained as one story with its own places and cast (shown first, «فيديو الدرس») */
  | import("./life/LifeFilm").FilmStep;

export type Lesson = { v: 1; lang: "ar" | "en"; objectives?: string[]; steps: Step[];
  /** grades 5–8: exercises are not read aloud and right / wrong has no spoken praise (speak.ts setQuiet) */
  quiet?: boolean; band?: "teen" };

/** Every question in a lesson, keyed by id (used for spaced review). */
export function allQuestions(l: Lesson): Question[] {
  const out: Question[] = [];
  for (const s of l.steps) {
    if (s.type === "question") out.push(s.q);
    if (s.type === "quiz") out.push(...s.questions);
    if (s.type === "video") out.push(...s.stops.map((x) => x.q));
    if (s.type === "anim") out.push(...s.scenes.flatMap((x) => (x.stop ? [x.stop] : [])));
    if (s.type === "life" || s.type === "film") out.push(...s.shots.flatMap((x) => (x.stop ? [x.stop] : [])));
  }
  return out;
}

export const reviewable = (q: Question) => q.review !== false && q.type !== "trace" && q.type !== "recite" && q.type !== "read" && q.type !== "write" && q.type !== "hand";

/** Light structural check for lessons pasted in the admin. Returns an error message or null. */
export function validateLesson(x: unknown): string | null {
  const l = x as Lesson;
  if (!l || typeof l !== "object" || !Array.isArray(l.steps) || l.steps.length === 0) return "steps[] is required";
  const ids = new Set<string>();
  for (const [i, s] of l.steps.entries()) {
    if (!["say", "video", "anim", "question", "quiz", "song", "quran", "lab", "life", "film"].includes(s.type)) return `step ${i + 1}: unknown type`;
    const qs = s.type === "question" ? [s.q] : s.type === "quiz" ? s.questions : s.type === "video" ? s.stops.map((t) => t.q) : s.type === "anim" ? s.scenes.flatMap((t) => (t.stop ? [t.stop] : [])) : (s.type === "life" || s.type === "film") ? s.shots.flatMap((t) => (t.stop ? [t.stop] : [])) : [];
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
