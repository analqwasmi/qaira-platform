"use client";
/* «من حياتنا العملية»: a short cartoon film after the lesson video that shows the lesson living in a family's day.
 * Each shot is filmed on a drawn set with the cast acting it out; whoever speaks moves their mouth, the camera frames
 * them (wide, two-shot, close-up, or an insert on the teaching prop) and drifts while they talk, and only the line
 * itself appears as a subtitle with the speaker's name. Lines play the recorded clip when there is one, otherwise
 * the device voice, pitched per character. Question stops pause the film like in the lesson video. */
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import type { Question } from "../schema";
import QuestionView from "../Question";
import { stopSpeaking, talk } from "../speak";
import { useTheater } from "../theater";
import { useClock } from "../social/space";
import { DocOver, DOC_KINDS, type DocProp } from "./DocInsert";
import { G5Insert, G5_KINDS, type G5Prop } from "./G5Insert";
import { G5Insert2, G5_KINDS2, type G5Prop2 } from "./G5Insert2";
import { G5Insert3, G5_KINDS3, type G5Prop3 } from "./G5Insert3";
import { G5Insert6, G5_KINDS6, type G5Prop6 } from "./G5Insert6";
import { G5Insert7, G5_KINDS7, type G5Prop7 } from "./G5Insert7";
import { G5Insert8, G5_KINDS8, type G5Prop8 } from "./G5Insert8";
import { G5Insert9, G5_KINDS9, type G5Prop9, type G5Prop9c } from "./G5Insert9";
import { G6Insert, G6_KINDS, type G6Prop } from "./G6Insert";
import { TeenSci, TSCI_KINDS, type TSciProp } from "./TeenSci";
import { G5Insert4, G5_KINDS4, type G5Prop4 } from "./G5Insert4";
import { G5Insert5, G5_KINDS5, type G5Prop5 } from "./G5Insert5";
import { Person, heightOf, nameOf, EN_NAMES_B, EN_NAMES_C, type Crew, type Pose, type Who } from "./People";
import { FLOOR, Odometer, SetDefs, SetView, type SetName } from "./sets";
import { Mixed, Over, u } from "./Over";
import { PvChart, type PvProp } from "./PvChart";
import { MathOver, MathPanel, type MathProp } from "./MathInsert";
import { MulInsert, type MulProp } from "./MulInsert";
import { DivInsert, type DivProp } from "./DivInsert";
import { NumInsert, type NumProp } from "./NumInsert";
import { GeoInsert, type GeoProp } from "./GeoInsert";
import { FracInsert, type FracProp } from "./FracInsert";
import { DecInsert, type DecProp } from "./DecInsert";
import { AlgInsert, type AlgProp } from "./AlgInsert";
import { MeasInsert, type MeasProp } from "./MeasInsert";
import { DataInsert, type DataProp } from "./DataInsert";
import { SciInsert, SCI_KINDS, type SciProp } from "./SciInsert";
import { SciInsert2, SCI2_KINDS, type Sci2Prop } from "./SciInsert2";
import { SciInsert3, SCI3_KINDS, type Sci3Prop } from "./SciInsert3";
import { SciInsert4, SCI4_KINDS, type Sci4Prop } from "./SciInsert4";
import { SocInsert, SOC_KINDS, type SocProp } from "./SocInsert";
import { IslInsert, ISL_KINDS, type IslProp } from "./IslInsert";
import { IslInsert2, ISL2_KINDS, type Isl2Prop } from "./IslInsert2";
import { EnInsert, EN_KINDS, type EnProp } from "./EnInsert";
import { ArInsert, AR_KINDS, type ArProp } from "./ArInsert";
import { TimeInsert, TIME_KINDS, type TimeProp } from "./TimeInsert";
import { Meas3Insert, MEAS3_KINDS, type Meas3Prop } from "./Meas3Insert";
import { Data3Insert, DATA3_KINDS, type Data3Prop } from "./Data3Insert";
import { SciG3Insert, SCIG3_KINDS, type SciG3Prop } from "./SciG3Insert";
import { SciG3Insert2, SCIG3B_KINDS, type SciG3Prop2 } from "./SciG3Insert2";
import { SocG3Insert, SOCG3_KINDS, type SocG3Prop } from "./SocG3Insert";
import { SocG3Insert2, SOCG3B_KINDS, type SocG3Prop2 } from "./SocG3Insert2";
import "./life.css";

export type LifeProp = { kind: "odo"; from: number; to: number; labels?: boolean; hl?: number; big?: boolean }
  /** an insert shot: the thing the characters look at, close up (a paper, a phone screen, a sign, a page) */
  | { kind: "card"; e?: string; t?: string; items?: { e?: string; t?: string }[]; look?: "paper" | "phone" | "sign" }
  /** the place-value chart as a big animated insert (life/PvChart.tsx) */
  | PvProp
  /** any maths working of the lesson videos as a big insert (life/MathInsert.tsx) */
  | MathProp
  /** multiplication worked out on a board (life/MulInsert.tsx) */
  | MulProp
  /** division and the order of operations worked out on a board (life/DivInsert.tsx) */
  | DivProp
  /** number properties: divisibility tests, factor rectangles, the sieve (life/NumInsert.tsx) */
  | NumProp
  /** geometry: figures, angles, the protractor, line pairs, symmetry, reflection (life/GeoInsert.tsx) */
  | GeoProp
  /** fractions: equivalent bars, adding like fractions, mixed numbers on pies, comparing, ordering (life/FracInsert.tsx) */
  | FracProp
  /** decimals: tenths, hundredths, decimal numbers, fractions to decimals, money, comparing, rounding (life/DecInsert.tsx) */
  | DecProp
  /** patterns and early algebra: number patterns, input-output machine, shape patterns, expressions, balance equations (life/AlgInsert.tsx) */
  | AlgProp
  /** measurement: unit ladder, comparing units, measuring jug, clock turns, perimeter walk, area tiles (life/MeasInsert.tsx) */
  | MeasProp
  /** data and chance: dot plots, bar graphs, Venn diagrams and Venn problems, spinner events (life/DataInsert.tsx) */
  | DataProp
  /** science: sorting baskets, cards, life cycles, keys, microscopes, flowers, plants, relationships, senses, measuring, changes (life/SciInsert.tsx) */
  /** the documentary look of grades 5–8: photos, headlines, the glass slate, big numbers, two columns (life/DocInsert.tsx) */
  | DocProp
  /** grades 5–8 maths: place-value chart of any size, column working, number line with negatives, tables (life/G5Insert.tsx) */
  | G5Prop
  /** grades 5–8 maths: split-double-add tree, worked derivation chain (life/G5Insert2.tsx) */
  | G5Prop2
  /** grades 5–8 data: coordinate plane, line graph, double bar graph (life/G5Insert3.tsx) */
  | G5Prop3
  /** grades 5–8 geometry: angles, polygons, grids and translation, solids, triangle angle sum, quadrilateral tree (life/G5Insert6.tsx) */
  | G5Prop6
  /** grades 5–8 measurement: unit chains, elapsed time line, 12/24-hour strip (life/G5Insert7.tsx) */
  | G5Prop7
  /** grades 5–8 statistics: dot plots, bar and line graphs, spinners, the mean as levelling, the median by crossing out (life/G5Insert8.tsx) */
  | G5Prop8
  /** grades 5–8 geography: real maps and globes with countries, latitude and longitude lines, capitals (life/G5Insert9.tsx) */
  | G5Prop9
  | G5Prop9c
  /** grade 6 maths: integer counters with zero pairs, taking away, repeated groups (life/G6Insert.tsx) */
  | G6Prop
  /** grades 5–8 science: photo rows, nested levels, flows and cycles, classification trees, labelled photos, glossary cards (life/TeenSci.tsx) */
  | TSciProp
  /** grades 5–8 decimals: decimal place-value chart, decimal column sums, rounding, hundred grid (life/G5Insert4.tsx) */
  | G5Prop4
  /** grades 5–8 algebra: algebra tiles and the equation mat, bar models (life/G5Insert5.tsx) */
  | G5Prop5
  | SciProp | Sci2Prop | Sci3Prop | Sci4Prop | SocProp | IslProp | Isl2Prop | EnProp | ArProp | TimeProp | Meas3Prop | Data3Prop | SciG3Prop | SciG3Prop2 | SocG3Prop | SocG3Prop2
  /** words written on the classroom's smart board while the teacher explains (class set only) */
  | { kind: "board"; lines: string[]; e?: string; hl?: string };
export type LifeShot = {
  set: SetName;
  cast?: { who: Who; x: number; pose?: Pose; flip?: boolean }[];   // x on the 1600-wide set
  riders?: { who: Who; seat: 0 | 1 | 2 }[];                       // road set: who sits where in the car
  sign?: string;                                                  // road set: a road sign passes by
  who?: Who;                                                      // the speaker (none = narrator)
  say: string; audio?: string; dialect?: "jo" | "fu"; id?: string;
  nosub?: boolean;                                                // the words are on the screen already (a page being read): no subtitle
  cam?: "wide" | "two" | "close" | "push" | "pan" | "board";
  at?: number;                                                    // x the camera frames for two/close/push
  prop?: LifeProp;
  dur?: number; stop?: Question;
  night?: "dark" | "candle" | "blue";                             // the lights are off: all dark, a candle's glow, or moonlight
  crew?: Crew;                                                    // filled in from the film: which cast plays it
  keep?: Extract<LifeProp, { kind: "board" }>;                     // class shot with nothing of its own: the board still shows its last writing
};
export type LifeStep = { type: "life"; title: string; shots: LifeShot[]; lang?: "ar" | "en"; crew?: Crew };
/** the lesson film: the whole lesson explained as one story (same engine, shown first as «فيديو الدرس») */
export type FilmStep = { type: "film"; title: string; shots: LifeShot[]; lang?: "ar" | "en"; crew?: Crew };

const words = (t: string) => t.split(/\s+/).filter(Boolean);
const minTime = (s: LifeShot) => s.dur ?? Math.max(3.2, 1.4 + words(s.say).length * 0.48);
/** In the classroom the smart board is never blank: a shot with nothing of its own shows what the teacher last wrote,
 *  or, before that, the lesson's name. */
export function keepBoard(shots: LifeShot[], title: string): LifeShot[] {
  let last: Extract<LifeProp, { kind: "board" }> = { kind: "board", e: "📚", lines: [title.replace(/^(من حياتنا العملية|Real Life|فيديو الدرس|Lesson video):?\s*/, "")] };
  return shots.map((x) => {
    if (x.prop?.kind === "board") { last = x.prop; return x; }
    return x.set === "class" && !x.prop ? { ...x, keep: last } : x;
  });
}
const PITCH: Record<Who, number> = { dad: 0.78, seller: 0.85, teacher: 1.05, mom: 1.08, boy: 1.35, girl: 1.5 };

/** The subtitle of a shot. A long explanation is shown a sentence or two at a time, in step with the voice (by its
 *  share of the words), so it never covers the board or the working on the screen. */
function chunks(say: string): string[] {
  if (words(say).length <= 26) return [say];
  const parts = say.match(/[^.!?؟]+[.!?؟]*\s*/g) ?? [say];
  const out: string[] = [];
  for (const p of parts) {
    const last = out[out.length - 1];
    if (last !== undefined && words(last).length + words(p).length <= 22) out[out.length - 1] = last + p; else out.push(p);
  }
  return out.map((x) => x.trim()).filter(Boolean);
}
function Sub({ say, paused }: { say: string; paused: boolean }) {
  const cs = chunks(say);
  const t = useClock(!paused && cs.length > 1);
  if (cs.length === 1) return <Mixed text={say} />;
  const total = words(say).length, f = Math.max(0, t - 0.4) / (total * 0.46 + 0.6);
  let acc = 0, i = 0;
  for (; i < cs.length - 1; i++) { acc += words(cs[i]).length / total; if (f < acc) break; }
  return <span key={i} className="lf-sub-in inline"><Mixed text={cs[i]} /></span>;
}

function voice(s: LifeShot, lang: "ar" | "en", onEnd: () => void): () => void {
  let done = false;
  const end = () => { if (!done) { done = true; onEnd(); } };
  const safety = setTimeout(end, Math.max(25000, words(s.say).length * 700 + 8000));   // a long explanation must not be cut
  if (s.audio) {
    const a = new Audio(s.audio); a.addEventListener("ended", end); a.addEventListener("error", end); a.play().catch(end);
    return () => { done = true; clearTimeout(safety); a.pause(); };
  }
  if (typeof window === "undefined" || !window.speechSynthesis) { end(); return () => clearTimeout(safety); }
  const stop = talk(s.say, lang, { rate: 0.92, pitch: s.who ? (s.who === "teacher" && s.crew === "b" ? 0.85 : PITCH[s.who]) : 1, onEnd: end });
  return () => { done = true; clearTimeout(safety); stop(); };
}

/** camera for a shot: [scale, x of the frame centre on the set, y] at the start and end */
function camOf(s: LifeShot): [number, number, number, number, number, number] {
  const fy = s.set === "road" ? 880 : FLOOR[s.set];   // on the road the car is the subject: frame its windows
  const tx = s.at ?? (s.who && s.cast ? s.cast.find((c) => c.who === s.who)?.x : undefined) ?? 800;
  const head = s.who ? fy - heightOf(s.who, s.crew) * 0.72 : fy - 250;
  const kid = (s.who === "boy" || s.who === "girl") && s.crew !== "c";
  switch (s.cam) {
    case "close": return [2.05, tx, head + 40, 2.25, tx, head + 30];
    case "two": return kid ? [1.7, tx, fy - 185, 1.82, tx, fy - 190] : [1.45, tx, fy - 260, 1.58, tx, fy - 270];
    case "push": return [1.0, 800, 450, 1.5, tx, fy - 280];
    case "pan": return [1.25, 560, 470, 1.25, 1040, 470];
    case "board": return [1.2, 940, 370, 1.3, 950, 360];   // class: the smart board, the teacher at its side
    default: return [1.04, 790, 455, 1.1, 810, 445];
  }
}
function camStyle(s: LifeShot, dur: number): CSSProperties {
  const [s0, x0, y0, s1, x1, y1] = camOf(s);
  const tr = (sc: number, x: number, y: number) => {
    // translate so the point (x, y) of the 1600 × 900 set sits in the centre, never showing past an edge
    const lim = (sc - 1) * 50;
    const dx = Math.max(-lim, Math.min(lim, (50 - (x / 1600) * 100) * sc)), dy = Math.max(-lim, Math.min(lim, (50 - (y / 900) * 100) * sc));
    return `translate(${dx}%, ${dy}%) scale(${sc})`;
  };
  return { "--lf-a": tr(s0, x0, y0), "--lf-b": tr(s1, x1, y1), "--lf-d": `${dur + 0.6}s` } as CSSProperties;
}

/** lights off: the set goes dark; a candle on the floor in front lights a warm circle, or moonlight tints it blue */
function Night({ k, t, fy }: { k: "dark" | "candle" | "blue"; t: number; fy: number }) {
  if (k === "blue") return <rect width="1600" height="900" fill="#0b1a3a" opacity=".55" style={{ mixBlendMode: "multiply" }} />;
  if (k === "dark") return <rect width="1600" height="900" fill="#05070d" opacity=".86" />;
  const fl = Math.sin(t * 8) * 0.03 + Math.sin(t * 13) * 0.02, cy = fy - 150;
  return <g>
    <defs><radialGradient id="nt-c" cx="800" cy={cy} r="620" gradientUnits="userSpaceOnUse">
      <stop offset="0" stopColor="#05070d" stopOpacity="0" /><stop offset={0.32 + fl} stopColor="#05070d" stopOpacity=".35" /><stop offset=".75" stopColor="#05070d" stopOpacity=".84" /><stop offset="1" stopColor="#05070d" stopOpacity=".9" /></radialGradient>
      <radialGradient id="nt-w"><stop offset="0" stopColor="#ffd27a" stopOpacity=".55" /><stop offset="1" stopColor="#ffd27a" stopOpacity="0" /></radialGradient></defs>
    <rect width="1600" height="900" fill="url(#nt-c)" />
    <circle cx="800" cy={cy} r={260 + fl * 400} fill="url(#nt-w)" style={{ mixBlendMode: "screen" }} />
    <path d={`M740 ${cy + 70} h120 l-10 12 h-100z`} fill="#5b3a24" /><rect x="792" y={cy + 82} width="16" height="68" fill="#4a2f1d" /><ellipse cx="800" cy={cy + 150} rx="46" ry="8" fill="#3b2516" />
    <rect x="782" y={cy + 10} width="36" height="60" rx="5" fill="#f8fafc" /><line x1="800" y1={cy + 10} x2="800" y2={cy} stroke="#334155" strokeWidth="3" />
    <path d={`M800 ${cy - 30 - Math.sin(t * 9) * 3} q12 16 9 26 q-3 9 -9 9 q-6 0 -9 -9 q-3 -10 9 -26z`} fill="#f59e0b" /><path d={`M800 ${cy - 16} q5 8 3 13 q-1 4 -3 4 q-2 0 -3 -4 q-2 -5 3 -13z`} fill="#fff7c2" />
  </g>;
}

function Frame({ s, t, talking, dur }: { s: LifeShot; t: number; talking: boolean; dur: number }) {
  const fy = FLOOR[s.set];
  const p = s.prop;
  const u = Math.min(1, t / Math.max(1, dur * 0.8));
  const eased = 1 - Math.pow(1 - u, 3);
  const v = p?.kind === "odo" ? p.from + (p.to - p.from) * eased : 0;
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
      <SetDefs />
      <SetView name={s.set} t={t} sign={s.sign} riders={s.riders?.map((r) => ({ ...r, crew: s.crew, talking: talking && r.who === s.who }))}>
        {p?.kind === "odo" && !p.big && <Odometer v={v} x={800} y={600} w={300} />}
      </SetView>
      {s.cast?.map((c, i) => (
        <Person key={i} who={c.who} x={c.x} y={fy} pose={c.pose} flip={c.flip} t={t} talking={talking && c.who === s.who} crew={s.crew} />
      ))}
      {s.night && <Night k={s.night} t={t} fy={fy} />}
      {p?.kind === "card" && <Card p={p} />}
      {p?.kind === "pv" && <PvChart p={p} t={t} dur={dur} />}
      {p?.kind === "math" && <MathPanel p={p} />}
      {(p?.kind === "mulz" || p?.kind === "lmul") && <MulInsert p={p} t={t} dur={dur} />}
      {(p?.kind === "divz" || p?.kind === "ldiv" || p?.kind === "cdiv" || p?.kind === "ops") && <DivInsert p={p} t={t} dur={dur} />}
      {(p?.kind === "dvt" || p?.kind === "fact" || p?.kind === "sieve") && <NumInsert p={p} t={t} dur={dur} />}
      {(p?.kind === "gfig" || p?.kind === "asweep" || p?.kind === "prot" || p?.kind === "lpair" || p?.kind === "fold" || p?.kind === "symlines" || p?.kind === "refl") && <GeoInsert p={p} t={t} dur={dur} />}
      {(p?.kind === "feq" || p?.kind === "fadd" || p?.kind === "fmix" || p?.kind === "fcmp" || p?.kind === "forder" || p?.kind === "fud") && <FracInsert p={p} t={t} dur={dur} />}
      {(p?.kind === "dten" || p?.kind === "dhund" || p?.kind === "dnum" || p?.kind === "dconv" || p?.kind === "dmoney" || p?.kind === "dcmp" || p?.kind === "dround") && <DecInsert p={p} t={t} dur={dur} />}
      {(p?.kind === "pat" || p?.kind === "iom" || p?.kind === "spat" || p?.kind === "expr" || p?.kind === "bal") && <AlgInsert p={p} t={t} dur={dur} />}
      {(p?.kind === "conv" || p?.kind === "ucmp" || p?.kind === "jug" || p?.kind === "tclock" || p?.kind === "perim" || p?.kind === "area") && <MeasInsert p={p} t={t} dur={dur} />}
      {(p?.kind === "dotp" || p?.kind === "bars" || p?.kind === "venn" || p?.kind === "vennq" || p?.kind === "chance") && <DataInsert p={p} t={t} dur={dur} />}
      {p && G5_KINDS.includes(p.kind) && <G5Insert p={p as G5Prop} t={t} dur={dur} />}
      {p && G5_KINDS2.includes(p.kind) && <G5Insert2 p={p as G5Prop2} t={t} dur={dur} />}
      {p && G5_KINDS3.includes(p.kind) && <G5Insert3 p={p as G5Prop3} t={t} dur={dur} />}
      {p && G5_KINDS6.includes(p.kind) && <G5Insert6 p={p as G5Prop6} t={t} dur={dur} />}
      {p && G5_KINDS7.includes(p.kind) && <G5Insert7 p={p as G5Prop7} t={t} dur={dur} />}
      {p && G5_KINDS8.includes(p.kind) && <G5Insert8 p={p as G5Prop8} t={t} dur={dur} />}
      {p && G5_KINDS9.includes(p.kind) && <G5Insert9 p={p as G5Prop9 | G5Prop9c} t={t} dur={dur} />}
      {p && G6_KINDS.includes(p.kind) && <G6Insert p={p as G6Prop} t={t} dur={dur} />}
      {p && TSCI_KINDS.includes(p.kind) && <TeenSci p={p as TSciProp} t={t} dur={dur} />}
      {p && G5_KINDS4.includes(p.kind) && <G5Insert4 p={p as G5Prop4} t={t} dur={dur} />}
      {p && G5_KINDS5.includes(p.kind) && <G5Insert5 p={p as G5Prop5} t={t} dur={dur} />}
      {p && SCI_KINDS.includes(p.kind) && <SciInsert p={p as SciProp} t={t} dur={dur} />}
      {p && SCI2_KINDS.includes(p.kind) && <SciInsert2 p={p as Sci2Prop} t={t} dur={dur} />}
      {p && SCI3_KINDS.includes(p.kind) && <SciInsert3 p={p as Sci3Prop} t={t} dur={dur} />}
      {p && SCI4_KINDS.includes(p.kind) && <SciInsert4 p={p as Sci4Prop} t={t} dur={dur} />}
      {p && SOC_KINDS.includes(p.kind) && <SocInsert p={p as SocProp} t={t} dur={dur} />}
      {p && ISL_KINDS.includes(p.kind) && <IslInsert p={p as IslProp} t={t} dur={dur} />}
      {p && ISL2_KINDS.includes(p.kind) && <IslInsert2 p={p as Isl2Prop} t={t} dur={dur} />}
      {p && EN_KINDS.includes(p.kind) && <EnInsert p={p as EnProp} t={t} dur={dur} />}
      {p && AR_KINDS.includes(p.kind) && <ArInsert p={p as ArProp} t={t} dur={dur} />}
      {p && TIME_KINDS.includes(p.kind) && <TimeInsert p={p as TimeProp} t={t} dur={dur} />}
      {p && MEAS3_KINDS.includes(p.kind) && <Meas3Insert p={p as Meas3Prop} t={t} dur={dur} />}
      {p && DATA3_KINDS.includes(p.kind) && <Data3Insert p={p as Data3Prop} t={t} dur={dur} />}
      {p && SCIG3_KINDS.includes(p.kind) && <SciG3Insert p={p as SciG3Prop} t={t} dur={dur} />}
      {p && SCIG3B_KINDS.includes(p.kind) && <SciG3Insert2 p={p as SciG3Prop2} t={t} dur={dur} />}
      {p && SOCG3_KINDS.includes(p.kind) && <SocG3Insert p={p as SocG3Prop} t={t} dur={dur} />}
      {p && SOCG3B_KINDS.includes(p.kind) && <SocG3Insert2 p={p as SocG3Prop2} t={t} dur={dur} />}
      {p?.kind === "odo" && p.big && (
        <g>
          <rect width="1600" height="900" fill="#0b0d10" opacity=".72" />
          <Odometer v={v} x={800} y={p.labels ? 400 : 450} w={1080} labels={p.labels} hl={p.hl} />
          <text x="800" y={p.labels ? 740 : 700} fill="#9fb0c0" fontSize="34" textAnchor="middle" style={{ fontFamily: "inherit" }}>عدّاد المسافة · كيلومتر</text>
        </g>
      )}
    </svg>
  );
}

export default function LifeFilm({ s, onNext, record, unlocked }: { s: LifeStep | FilmStep; onNext: () => void; record: (q: Question, ok: boolean) => void; unlocked?: boolean }) {
  const shots = keepBoard(s.crew ? s.shots.map((x) => ({ ...x, crew: s.crew })) : s.shots, s.title);
  const [k, setK] = useState(0);
  const [state, setState] = useState<"idle" | "play" | "pause" | "stop" | "end">("idle");
  const [talking, setTalking] = useState(false);
  const [run, setRun] = useState(0);
  const answered = useRef(new Set<number>());
  const th = useTheater();

  useEffect(() => {
    if (state !== "play") return;
    const sc = shots[k];
    let spoke = false, timed = false;
    const finish = () => {
      if (!spoke || !timed) return;
      if (sc.stop && !answered.current.has(k)) { setState("stop"); return; }
      if (k + 1 < shots.length) setK(k + 1); else setState("end");
    };
    const tm = setTimeout(() => { timed = true; finish(); }, minTime(sc) * 1000);
    const lead = setTimeout(() => setTalking(true), 350);
    let cancel = () => {};
    const start = setTimeout(() => { cancel = voice(sc, s.lang ?? "ar", () => { spoke = true; setTalking(false); finish(); }); }, 350);
    return () => { clearTimeout(tm); clearTimeout(lead); clearTimeout(start); cancel(); setTalking(false); };
  }, [k, state, run]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => stopSpeaking(), []);

  const sc = shots[k];
  const T = (ar: string, en: string) => (s.lang === "en" ? en : ar);
  const main = s.type === "film";   // the lesson film itself, not «من حياتنا العملية»
  const poster = shots.map((x) => x.prop).find((p): p is Extract<DocProp, { kind: "photo" }> => p?.kind === "photo")?.src
    ?? shots.map((x) => x.prop as DocProp | undefined).find((p) => p && "src" in p && p.src && p.kind !== "photo")?.src;
  const badge = main ? T("🎬 فيديو الدرس", "🎬 Lesson video") : T("🎞️ من حياتنا العملية", "🎞️ Real Life");
  /* jump back or forward to any shot; going forward still stops at a question not answered yet */
  const seek = (n: number) => {
    if (n < 0) return;
    stopSpeaking();
    for (let j = k; j < Math.min(n, shots.length); j++) if (shots[j].stop && !answered.current.has(j)) { setK(j); setState("stop"); return; }
    if (n >= shots.length) { setState("end"); return; }
    setK(n); setRun((r) => r + 1); setState("play");
  };
  const view = (
    <div className={th.big ? "fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-black" : "mx-auto max-w-4xl"}>
      {!th.big && <h3 className="display mb-4 text-center text-3xl">{s.title}</h3>}
      <div style={th.box}>
      <div className={`lf ${state === "pause" || state === "stop" ? "lf-paused" : ""} relative aspect-video overflow-clip rounded-[28px] bg-black shadow-[0_20px_40px_rgba(20,30,60,.3)] ring-[6px] ring-white`} dir={s.lang === "en" ? "ltr" : "rtl"} style={{ containerType: "size" }}>
        {state !== "idle" && (
          <div key={`${k}-${run}`} className={`lf-cut-${k % 3} absolute inset-0`}>
            <div className="lf-cam absolute inset-0" style={camStyle(sc, minTime(sc))}>
              <Clocked s={sc} talking={talking && state === "play"} paused={state !== "play"} dur={minTime(sc)} />
            </div>
          </div>
        )}
        {/* cinema: letterbox bars, a soft vignette */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-[7cqh] bg-black" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[7cqh] bg-black" />
        <div className="pointer-events-none absolute inset-0 z-[4]" style={{ background: "radial-gradient(ellipse at center, transparent 58%, rgba(0,0,0,.38))" }} />
        {(state === "play" || state === "pause") && !sc.nosub && (
          <div key={`cc-${k}-${run}`} className="lf-sub pointer-events-none absolute inset-x-0 bottom-[9cqh] z-[6] flex justify-center px-[4cqh]">
            <p dir={/[\u0600-\u06FF]/.test(sc.say) ? "rtl" : "ltr"} className={`${main ? "max-w-[92%] text-[3.6cqh]" : "max-w-[88%] text-[4.1cqh]"} rounded-[1.6cqh] bg-black/70 px-[2.4cqh] py-[1.2cqh] text-center font-bold leading-snug text-white`}>
              {sc.who && <span className="me-[1.2cqh] rounded-full px-[1.4cqh] py-[0.2cqh] text-[3.2cqh] font-extrabold text-black" style={{ background: WHO_COLOR[sc.who] }}>{/[\u0600-\u06FF]/.test(sc.say) ? nameOf(sc.who, s.crew) : (s.crew === "b" ? EN_NAMES_B : s.crew === "c" ? EN_NAMES_C : EN_NAMES)[sc.who]}</span>}
              <Sub say={sc.say} paused={state !== "play"} />
            </p>
          </div>
        )}
        {state === "idle" && (
          <button type="button" onClick={() => { if (window.innerWidth < 700) th.open(); setState("play"); }} className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-[2.5cqh] overflow-hidden text-white">
            <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full"><SetDefs /><SetView name={shots[0].set} t={0} />
              {shots[0].cast?.map((c, i) => <Person key={i} who={c.who} x={c.x} y={FLOOR[shots[0].set]} t={0} flip={c.flip} crew={s.crew} />)}</svg>
            {poster && <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" />}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20" />
            <span className="relative rounded-full bg-[#ffb02e] px-[2.4cqh] py-[0.6cqh] text-[3.4cqh] font-extrabold text-black">{badge}</span>
            <span className="display relative px-[4cqh] text-center text-[7.5cqh] leading-tight drop-shadow-lg">{s.title.replace(/^(من حياتنا العملية|Real Life|فيديو الدرس|Lesson video):?\s*/, "")}</span>
            {main && <span className="relative text-[3.2cqh] opacity-85">{T(`${shots.length} مشهداً · ${Math.round(shots.reduce((a, x) => a + minTime(x), 0) / 60)} دقائق تقريباً`, `${shots.length} shots · about ${Math.round(shots.reduce((a, x) => a + minTime(x), 0) / 60)} min`)}</span>}
            <span className="relative flex h-[17cqh] w-[17cqh] items-center justify-center rounded-full bg-white/95 text-[7cqh] text-[#e8475f] shadow-xl">▶</span>
          </button>
        )}
        {state === "pause" && (
          <button type="button" onClick={() => setState("play")} className="absolute inset-0 z-30 flex items-center justify-center bg-black/30">
            <span className="flex h-[17cqh] w-[17cqh] items-center justify-center rounded-full bg-white/95 text-[7cqh] text-[#e8475f]">▶</span>
          </button>
        )}
        {state === "stop" && sc.stop && (
          <div className="absolute inset-0 z-30 overflow-y-auto bg-[#fffaf0] p-5 text-ink md:p-8">
            <p className="mb-4 inline-block rounded-full bg-[#e8475f] px-4 py-1 text-lg font-extrabold text-white">{main ? T("وقفة: سؤال", "Stop: a question") : T("وقفة: سؤال من القصة", "Stop: a question from the story")} ✋</p>
            <QuestionView q={sc.stop} lang={s.lang ?? "ar"} onDone={(ok) => {
              record(sc.stop!, ok); answered.current.add(k);
              if (k + 1 < shots.length) { setK(k + 1); setState("play"); } else setState("end");
            }} />
          </div>
        )}
        {state === "end" && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-[3cqh] bg-black/75 text-white">
            <span className="display text-[8cqh]">{T("النهاية", "The End")}</span>
            <span className="text-[3.6cqh] opacity-80">{main ? T("فيديو الدرس", "Lesson video") : T("من حياتنا العملية", "Real Life")} · QAIRA</span>
            <div className="flex gap-[2cqh]">
              <button type="button" onClick={() => { setK(0); setRun((r) => r + 1); setState("play"); }} className="rounded-full bg-white px-[4cqh] py-[1.3cqh] text-[4cqh] font-extrabold text-[#e8475f]">↺ {T("شاهد مرة أخرى", "Watch again")}</button>
              {th.big && <button type="button" onClick={th.close} className="rounded-full bg-[#ffb02e] px-[4cqh] py-[1.3cqh] text-[4cqh] font-extrabold text-black">{T("تابع الدرس", "Continue")} ✕</button>}
            </div>
          </div>
        )}
      </div>
      <div className={`${th.big ? "mt-2" : "mt-4"} flex items-center gap-2.5 rounded-full bg-white px-3 py-2 ring-1 ring-black/5`} dir="rtl">
        <button type="button" aria-label="play/pause" disabled={state === "idle" || state === "stop" || state === "end"} onClick={() => setState(state === "play" ? "pause" : "play")}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e8475f] text-white disabled:opacity-40">{state === "play" ? "❚❚" : "▶"}</button>
        <button type="button" aria-label={T("المشهد السابق", "Previous shot")} disabled={state === "idle" || k === 0} onClick={() => seek(k - 1)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#8a7bff] text-xs text-white disabled:opacity-40">▶▶</button>
        <button type="button" aria-label="replay shot" disabled={state === "idle"} onClick={() => { setRun((r) => r + 1); setState("play"); }}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2f9bff] text-white disabled:opacity-40">↺</button>
        <button type="button" aria-label={th.big ? T("تصغير", "Exit full screen") : T("ملء الشاشة", "Full screen")} onClick={th.toggle}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#14213d] text-white">{th.big ? "✕" : "⛶"}</button>
        <button type="button" aria-label={T("المشهد التالي", "Next shot")} disabled={state === "idle" || state === "end"} onClick={() => seek(k + 1)}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#8a7bff] text-xs text-white disabled:opacity-40">◀◀</button>
        <div className="flex flex-1 items-center gap-1">
          {shots.map((x, n) => (
            <button key={n} type="button" aria-label={`shot ${n + 1}`} disabled={state === "idle"} onClick={() => seek(n)} className="flex h-6 flex-1 items-center">
              <span className="h-2.5 w-full rounded-full" style={{ background: n < k || state === "end" ? "#e8475f" : n === k && state !== "idle" ? "#ffb02e" : "#eef0f6" }} />
            </button>
          ))}
        </div>
      </div>
      </div>
      {!th.big && <div className="mt-6 text-center">
        <button type="button" onClick={() => { stopSpeaking(); onNext(); }} disabled={state !== "end" && !unlocked} className="btn btn-ink !px-10 !py-3.5 text-lg">
          {state === "end" || unlocked ? T("التالي", "Next") : main ? T("شاهد الفيديو حتى النهاية", "Watch to the end") : T("شاهد الفيلم حتى النهاية", "Watch to the end")}
        </button>
      </div>}
    </div>
  );
  /* the big screen leaves the page (a moving parent would otherwise hold a fixed box inside itself) */
  return th.big ? createPortal(view, document.body) : view;
}

/** one shot frozen at time t with the camera at its end, for checking every shot by screenshot */
export function ShotStill({ s, t, main }: { s: LifeShot; t: number; main?: boolean }) {
  const dur = minTime(s);
  return (
    <div className="lf relative aspect-video overflow-clip rounded-[28px] bg-black" dir="rtl" style={{ containerType: "size" }}>
      <div className="absolute inset-0" style={{ ...camStyle(s, dur), transform: "var(--lf-b)", transformOrigin: "50% 50%" }}>
        <Frame s={s} t={t} talking={false} dur={dur} />{s.prop?.kind === "card" && <CardText p={s.prop} />}{s.prop?.kind === "board" && s.set === "class" && <BoardLines p={s.prop} />}{s.keep && <BoardLines p={s.keep} still />}{s.prop?.kind === "math" && <MathOver p={s.prop} />}{s.prop && DOC_KINDS.includes(s.prop.kind) && <DocOver p={s.prop as DocProp} t={t} dur={dur} />}
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-[7cqh] bg-black" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[7cqh] bg-black" />
      {!s.nosub && <div className="pointer-events-none absolute inset-x-0 bottom-[9cqh] z-[6] flex justify-center px-[4cqh]">
        <p dir="rtl" className={`${main ? "max-w-[92%] text-[3.6cqh]" : "max-w-[88%] text-[4.1cqh]"} rounded-[1.6cqh] bg-black/70 px-[2.4cqh] py-[1.2cqh] text-center font-bold leading-snug text-white`}>
          {s.who && <span className="me-[1.2cqh] rounded-full px-[1.4cqh] py-[0.2cqh] text-[3.2cqh] font-extrabold text-black" style={{ background: WHO_COLOR[s.who] }}>{nameOf(s.who, s.crew)}</span>}
          <Mixed text={s.say} />
        </p>
      </div>}
    </div>
  );
}

function Card({ p }: { p: Extract<LifeProp, { kind: "card" }> }) {
  const look = p.look ?? "paper";
  const [x, y, w, h] = look === "phone" ? [560, 70, 480, 760] : [300, 110, 1000, 640];
  return (
    <g>
      <rect width="1600" height="900" fill="#0b0d10" opacity=".55" />
      {look === "phone" ? <rect x={x - 26} y={y - 30} width={w + 52} height={h + 60} rx="60" fill="#15181c" stroke="#59616b" strokeWidth="6" />
        : look === "sign" ? <rect x={x - 24} y={y - 24} width={w + 48} height={h + 48} rx="28" fill="#1f6b3a" />
        : <rect x={x + 14} y={y + 18} width={w} height={h} rx="12" fill="#000" opacity=".3" />}
      <rect x={x} y={y} width={w} height={h} rx={look === "phone" ? 36 : 12} fill={look === "sign" ? "#1f6b3a" : "#fffdf6"} />
      {look === "paper" && Array.from({ length: 9 }, (_, i) => <line key={i} x1={x + 40} x2={x + w - 40} y1={y + 90 + i * 62} y2={y + 90 + i * 62} stroke="#cfe0f2" strokeWidth="2" />)}
    </g>
  );
}

const EN_NAMES: Record<Who, string> = { dad: "Dad", mom: "Mum", boy: "Sami", girl: "Layan", seller: "Shopkeeper", teacher: "Teacher" };
const WHO_COLOR: Record<Who, string> = { teacher: "#c9b6ff", dad: "#8fb8de", mom: "#f2a6c0", boy: "#7ad3a6", girl: "#ffd23f", seller: "#e9c46a" };

function Clocked({ s, talking, paused, dur }: { s: LifeShot; talking: boolean; paused: boolean; dur: number }) {
  const t = useClock(!paused);
  return <><Frame s={s} t={t} talking={talking} dur={dur} />{s.prop?.kind === "card" && <CardText p={s.prop} />}{s.prop?.kind === "board" && s.set === "class" && <BoardLines p={s.prop} />}{s.keep && <BoardLines p={s.keep} still />}{s.prop?.kind === "math" && <MathOver p={s.prop} />}{s.prop && DOC_KINDS.includes(s.prop.kind) && <DocOver p={s.prop as DocProp} t={t} dur={dur} />}</>;
}

function CardText({ p }: { p: Extract<LifeProp, { kind: "card" }> }) {
  const look = p.look ?? "paper";
  const [x, y, w, h] = look === "phone" ? [560, 70, 480, 760] : [300, 110, 1000, 640];
  const items = p.items ?? [];
  return (
    <Over x={x} y={y} w={w} h={h}>
        <div className="flex h-full w-full flex-col items-center justify-center gap-[4%] px-[6%] text-center" style={{ color: look === "sign" ? "#fff" : "#1d2b5c" }}>
          {items.length > 1 && items.length <= 4 && items.every((it) => !it.e && it.t) ? (
            /* a few written items without pictures (four products to compare): a big grid of tiles */
            <div className="grid w-full grid-cols-2 gap-[5%] px-[4%]">
              {items.map((it, j) => (
                <div key={j} className="lf-pop kv-font rounded-[3cqh] bg-white/70 py-[4%] text-center font-extrabold shadow-[0_6px_0_rgba(0,0,0,.08)]" style={{ animationDelay: `${0.3 + j * 0.4}s`, fontSize: u(Math.min(h * 0.13, (w * 0.4) / Math.max(4, (it.t ?? "").length) * 1.8)) }}><Mixed text={it.t ?? ""} /></div>
              ))}
            </div>
          ) : items.length > 0 && items.length <= 3 && Math.max(...items.map((it) => (it.t ?? "").length)) > 9 ? (
            /* a short list of long lines (a price list, two readings of a sign): one line each, big */
            <div className="flex w-full flex-col items-stretch gap-[5%]">
              {items.map((it, j) => (
                <div key={j} className="lf-pop flex items-center justify-center gap-[4%]" style={{ animationDelay: `${0.3 + j * 0.6}s` }}>
                  {it.e && <span style={{ fontSize: u(Math.min(h * 0.2, 150)), lineHeight: 1 }}>{it.e}</span>}
                  {it.t && <span className="kv-font font-extrabold leading-tight" style={{ fontSize: u(Math.min(h * 0.11, (w * 0.62) / Math.max(6, (it.t ?? "").length) * 1.8)) }}><Mixed text={it.t} /></span>}
                </div>
              ))}
            </div>
          ) : items.length > 0 ? (
            <div className="flex flex-wrap items-end justify-center gap-x-[6%] gap-y-[3%]">
              {items.map((it, j) => (
                <div key={j} className="lf-pop" style={{ display: "flex", flexDirection: "column", alignItems: "center", animationDelay: `${0.3 + j * 0.5}s` }}>
                  {it.e && <span style={{ fontSize: u(Math.min(h * 0.26, (w * 0.8) / Math.min(4, items.length) * 0.55)), lineHeight: 1.05 }}>{it.e}</span>}
                  {it.t && <span className="kv-font font-extrabold" style={{ fontSize: u(Math.min(h * 0.09, (w * 0.8) / Math.min(4, items.length) / Math.max(4, it.t.length) * 1.7))}}><Mixed text={it.t} /></span>}
                </div>
              ))}
            </div>
          ) : (
            <>
              {p.e && <span className="lf-pop" style={{ fontSize: u(h * (p.t ? 0.32 : 0.5)), lineHeight: 1.05, filter: "drop-shadow(0 10px 8px rgba(0,0,0,.2))" }}>{p.e}</span>}
              {p.t && <span className="lf-write kv-font font-extrabold leading-snug" style={{ fontSize: u(h * (p.t.length < 18 ? 0.12 : p.t.length < 40 ? 0.085 : 0.062)), animationDelay: ".4s" }}><Mixed text={p.t} /></span>}
            </>
          )}
        </div>
    </Over>
  );
}

/** the classroom smart board (606, 126, 708 × 418 on the class set): each line is written in turn */
// a board line with no Arabic is laid out left to right, except a numbered step (① 7 × 2 = 14), which reads with the board
function BoardLines({ p, still = false }: { p: Extract<LifeProp, { kind: "board" }>; still?: boolean }) {
  const n = p.lines.length, long = Math.max(...p.lines.map((l) => l.length));
  const fs = 418 * (n <= 2 && long < 18 ? 0.15 : n <= 3 && long < 26 ? 0.11 : n <= 4 && long < 34 ? 0.085 : 0.068);
  return (
    <Over x={606} y={126} w={708} h={418}>
      <div className="flex h-full w-full flex-col items-center justify-center gap-[3%] px-[5%] text-center" style={{ color: "#1d2b5c" }}>
        {p.e && <span className={still ? "" : "lf-pop"} style={{ fontSize: u(418 * (n > 2 ? 0.16 : 0.24)), lineHeight: 1 }}>{p.e}</span>}
        {p.lines.map((l, i) => (
          <span key={i} className={`${still ? "" : "lf-write "}kv-font block font-extrabold leading-tight`} dir={/[\u0600-\u06FF\u2460-\u2473]/.test(l) ? undefined : "ltr"}
            style={{ fontSize: u(fs), animationDelay: `${0.4 + i * 0.9}s`, color: p.hl && l.includes(p.hl) ? "#c2410c" : undefined }}><Mixed text={l} /></span>
        ))}
      </div>
    </Over>
  );
}
