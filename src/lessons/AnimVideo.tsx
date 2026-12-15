"use client";
/* A lesson video made in code: bright, playful animated shots narrated one after another, with question stops.
 * Each shot stays on screen until its narration ends (and at least its minimum time).
 * Look: rotating kid palettes, drifting clouds and sparkles, a talking mascot (قيرا), playful transitions, confetti. */
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Question, Scene, Step } from "./schema";
import { World, isWorld, pickWorld, textSeed } from "./worlds";
import QuestionView from "./Question";
import { stopSpeaking, talk } from "./speak";
import { Art } from "./art";
import { CineShot } from "./cine/Cine";
import { Kid, camera, cut, poseFor } from "./film";
import { autoCine, pickSet } from "./cine/auto";
import { StageShot, pickStage } from "./life/Stage";
import { Hl } from "./Hl";
import MathShot from "./math/MathShot";
import "./kids-video.css";

const MATH_KINDS = new Set(["digit", "count", "frame", "line", "eq", "cmp", "blocks", "pos", "chart", "train", "pict", "sort", "col", "clock", "frac", "coins", "measure", "shapes", "arr", "share", "ruler", "vmul", "ldiv", "grid", "bars", "venn", "fline", "cal", "tbl", "bag", "fbars", "dgrid", "dots", "spin", "conv", "seq", "io", "pv", "col3", "round", "tally", "pl", "geo", "ang"]);

const L = (lang: "ar" | "en", ar: string, en: string) => (lang === "ar" ? ar : en);
const words = (t?: string) => (t ?? "").split(/\s+/).filter(Boolean);
const minTime = (s: Scene) => s.dur ?? Math.max(3, 1.6 + words(s.say).length * 0.5);
const PRAISE = ["👏", "🎉", "🌟", "⭐", "🏆", "💪", "🥳", "🎊"];

/* ---------- palettes: one per shot, rotating ---------- */
export type Pal = { top: string; bot: string; hill: string; hill2: string; hi: string; ink: string; tiles: string[] };
export const PALS: Pal[] = [
  { top: "#7fd3ff", bot: "#d6f3ff", hill: "#8ee07a", hill2: "#5cc35a", hi: "#ff3d8b", ink: "#1d2b5c", tiles: ["#ff6b9a", "#ffb02e", "#3ec7a6", "#7a6cff"] },
  { top: "#ffb3d1", bot: "#ffe8d6", hill: "#ffd166", hill2: "#ffb347", hi: "#7a3cff", ink: "#3b1d4f", tiles: ["#7a6cff", "#3ec7a6", "#ff6b6b", "#37a6ff"] },
  { top: "#c9b6ff", bot: "#f1e9ff", hill: "#9be7c4", hill2: "#5fd3a1", hi: "#ff6b00", ink: "#2a1f5c", tiles: ["#ff8a3d", "#ff5fa2", "#2ec4ff", "#53d769"] },
  { top: "#b8f27c", bot: "#fff7c2", hill: "#7cd67a", hill2: "#43b54a", hi: "#e6007e", ink: "#1f3b1a", tiles: ["#ff4f8b", "#2f9bff", "#ff9f1c", "#9b5de5"] },
  { top: "#ff9e7a", bot: "#ffe3c2", hill: "#7fd7ff", hill2: "#4fb7ef", hi: "#0077ff", ink: "#4a1d12", tiles: ["#2f9bff", "#3ec7a6", "#9b5de5", "#ff4f8b"] },
];
export const palVars = (p: Pal) => ({ "--kv-hi": p.hi, "--kv-ink": p.ink }) as CSSProperties;

/* ---------- tiny sound effects (WebAudio, soft) ---------- */
let actx: AudioContext | null = null;
export function sfx(kind: "pop" | "whoosh" | "chime" | "tada", on: boolean) {
  if (!on || typeof window === "undefined") return;
  try {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    actx ??= new AC();
    const t = actx.currentTime;
    const tone = (f: number, at: number, len: number, type: OscillatorType = "sine", vol = 0.07, f2?: number) => {
      const o = actx!.createOscillator(), g = actx!.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t + at);
      if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + at + len);
      g.gain.setValueAtTime(0.0001, t + at); g.gain.exponentialRampToValueAtTime(vol, t + at + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + at + len);
      o.connect(g).connect(actx!.destination); o.start(t + at); o.stop(t + at + len + 0.05);
    };
    if (kind === "pop") tone(520, 0, 0.12, "sine", 0.06, 900);
    if (kind === "whoosh") tone(260, 0, 0.3, "triangle", 0.035, 880);
    if (kind === "chime") [784, 988, 1319].forEach((f, i) => tone(f, i * 0.09, 0.35, "sine", 0.05));
    if (kind === "tada") [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.5, "triangle", 0.06));
  } catch { /* sound is optional */ }
}

/** Plays the shot's narration: recorded clip if any, else the device voice. Calls onEnd once; onWord(i) as words are spoken (when known). */
function narrate(s: Scene, lang: "ar" | "en", onEnd: () => void, onWord: (i: number) => void): () => void {
  let done = false;
  const end = () => { if (!done) { done = true; onEnd(); } };
  const safety = setTimeout(end, 25000);
  const n = words(s.say).length;
  if (s.audio) {
    const a = new Audio(s.audio);
    a.addEventListener("ended", end); a.addEventListener("error", end);
    a.addEventListener("timeupdate", () => { if (a.duration) onWord(Math.floor((a.currentTime / a.duration) * n)); });
    a.play().catch(end);
    return () => { done = true; clearTimeout(safety); a.pause(); };
  }
  if (!s.say || typeof window === "undefined" || !window.speechSynthesis) { end(); return () => clearTimeout(safety); }
  const stop = talk(s.say, lang, { onEnd: end, onWord: (c) => onWord(words(s.say!.slice(0, c)).length) });
  return () => { done = true; clearTimeout(safety); stop(); };
}

/* ---------- pieces ---------- */
/** Sky, sun rays, drifting clouds, twinkles and rolling hills. */
export function Backdrop({ p, seed }: { p: Pal; seed: number }) {
  const stars = useMemo(() => [...Array(9)].map((_, i) => ({ x: (i * 47 + seed * 31) % 400, y: 14 + ((i * 29 + seed * 17) % 110), d: (i % 5) * 0.45, r: 4 + (i % 3) * 2 })), [seed]);
  return (
    <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`kv-sky-${seed}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.top} /><stop offset="1" stopColor={p.bot} /></linearGradient>
        <radialGradient id={`kv-sun-${seed}`}><stop offset="0" stopColor="#fff" stopOpacity=".8" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="400" height="225" fill={`url(#kv-sky-${seed})`} />
      <g transform="translate(200 120)"><g className="kv-rays" opacity=".22">
        {[...Array(12)].map((_, i) => <path key={i} d="M0 0 L-14 -260 L14 -260Z" fill="#fff" transform={`rotate(${i * 30})`} />)}
      </g></g>
      <circle cx="200" cy="120" r="120" fill={`url(#kv-sun-${seed})`} />
      {[{ y: 30, s: 1, d: 38, o: -8 }, { y: 62, s: 0.7, d: 52, o: -30 }, { y: 18, s: 0.55, d: 64, o: -45 }].map((c, i) => (
        <g key={i} className="kv-cloud" style={{ animationDuration: `${c.d}s`, animationDelay: `${c.o}s` }}>
          <g transform={`translate(0 ${c.y}) scale(${c.s})`} fill="#fff" opacity=".92">
            <ellipse cx="40" cy="10" rx="30" ry="14" /><ellipse cx="62" cy="2" rx="22" ry="16" /><ellipse cx="80" cy="12" rx="20" ry="11" />
          </g>
        </g>
      ))}
      {stars.map((s, i) => (
        <path key={i} className="kv-twinkle" style={{ animationDelay: `${s.d}s` }} fill="#fff"
          d={`M${s.x} ${s.y - s.r} L${s.x + s.r * 0.3} ${s.y - s.r * 0.3} L${s.x + s.r} ${s.y} L${s.x + s.r * 0.3} ${s.y + s.r * 0.3} L${s.x} ${s.y + s.r} L${s.x - s.r * 0.3} ${s.y + s.r * 0.3} L${s.x - s.r} ${s.y} L${s.x - s.r * 0.3} ${s.y - s.r * 0.3}Z`} />
      ))}
      <path d="M0 196 Q70 168 140 190 T280 186 T400 180 L400 225 L0 225Z" fill={p.hill} />
      <path d="M0 210 Q90 192 180 208 T400 200 L400 225 L0 225Z" fill={p.hill2} />
      {[30, 120, 250, 350].map((x, i) => (
        <g key={x} transform={`translate(${x} ${200 + (i % 2) * 6})`}>
          <path d="M0 0 L0 -9" stroke={p.hill2} strokeWidth="1.5" />
          {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="0" cy="-13" rx="2.2" ry="3.6" fill={p.tiles[i % 4]} transform={`rotate(${a} 0 -9)`} />)}
          <circle cx="0" cy="-9" r="1.8" fill="#ffe14d" />
        </g>
      ))}
    </svg>
  );
}

/** قيرا: QAIRA's round owl friend. Talks (beak moves) while narration plays; waves and hops when cheering. */
export function Mascot({ talking, cheer, className = "", style }: { talking?: boolean; cheer?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <div className={`${className} ${talking ? "kv-talking" : ""}`} style={style} aria-hidden>
      <div className={cheer ? "kv-hop" : "kv-bob"}>
        <svg viewBox="0 0 120 130" className="h-full w-full overflow-visible drop-shadow-[0_1.2cqh_0_rgba(0,0,0,.12)]">
          <ellipse cx="60" cy="126" rx="30" ry="4" fill="#000" opacity=".12" />
          <path className={cheer ? "kv-wing-wave" : ""} d="M98 64 Q122 50 116 86 Q108 98 96 92Z" fill="#ffa23a" />
          <path d="M22 64 Q-2 50 4 86 Q12 98 24 92Z" fill="#ffa23a" />
          <path d="M60 18 C96 18 104 50 104 76 C104 108 86 122 60 122 C34 122 16 108 16 76 C16 50 24 18 60 18Z" fill="#ffb84d" />
          <path d="M60 58 C82 58 90 76 90 92 C90 112 76 118 60 118 C44 118 30 112 30 92 C30 76 38 58 60 58Z" fill="#fff1d6" />
          {[78, 90, 102].map((y) => <path key={y} d={`M50 ${y} q5 4 10 0 q5 4 10 0`} stroke="#ffcf8a" strokeWidth="2.2" fill="none" />)}
          <path d="M30 26 L24 6 L44 20Z M90 26 L96 6 L76 20Z" fill="#ff9a2a" />
          <circle cx="42" cy="46" r="15" fill="#fff" /><circle cx="78" cy="46" r="15" fill="#fff" />
          <g className="kv-eye"><circle cx="44" cy="47" r="7.5" fill="#1d2b5c" /><circle cx="46.5" cy="44" r="2.6" fill="#fff" /></g>
          <g className="kv-eye"><circle cx="76" cy="47" r="7.5" fill="#1d2b5c" /><circle cx="78.5" cy="44" r="2.6" fill="#fff" /></g>
          <ellipse cx="30" cy="62" rx="6" ry="3.5" fill="#ff7aa8" opacity=".55" /><ellipse cx="90" cy="62" rx="6" ry="3.5" fill="#ff7aa8" opacity=".55" />
          <path d="M53 58 L67 58 L60 66Z" fill="#ff7a1a" />
          <path className="kv-mouth" d="M54 66 Q60 76 66 66Z" fill="#c2410c" />
          <path d="M48 122 l-4 6 M52 122 l0 7 M56 122 l4 6 M64 122 l-4 6 M68 122 l0 7 M72 122 l4 6" stroke="#ff7a1a" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

const CONF = ["#ff4f8b", "#ffd23f", "#3ec7a6", "#2f9bff", "#9b5de5", "#ff8a3d"];
export function Confetti({ n = 36, delay = 0 }: { n?: number; delay?: number }) {
  const bits = useMemo(() => [...Array(n)].map((_, i) => {
    const a = (i / n) * Math.PI * 2 + (i % 3) * 0.3, r = 30 + ((i * 37) % 45);
    return { x: `${Math.cos(a) * r * 1.6}cqh`, y: `${Math.sin(a) * r - 10 + ((i * 13) % 30)}cqh`, rot: `${(i * 97) % 720 - 360}deg`, d: `${1.3 + (i % 5) * 0.2}s`, c: CONF[i % CONF.length], round: i % 4 === 0 };
  }), [n]);
  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden>
      {bits.map((b, i) => (
        <span key={i} className="kv-piece" style={{ background: b.c, borderRadius: b.round ? "50%" : undefined, "--x": b.x, "--y": b.y, "--r": b.rot, "--d": b.d, "--w": `${delay}s` } as CSSProperties} />
      ))}
    </div>
  );
}

/** A round white sticker with a colored ring, for emoji. */
export const Sticker = ({ e, ring, size, className = "", style }: { e: string; ring: string; size: number; className?: string; style?: CSSProperties }) => (
  <span className={`relative flex items-center justify-center rounded-full bg-white ${className}`}
    style={{ width: `${size}cqh`, height: `${size}cqh`, boxShadow: `0 0 0 ${size * 0.05}cqh ${ring}, 0 ${size * 0.08}cqh 0 ${size * 0.05}cqh rgba(0,0,0,.12)`, ...style }}>
    <span className="kv-wiggle inline-block leading-none" style={{ fontSize: `${size * 0.58}cqh` }}>{e}</span>
  </span>
);

function Shot({ s, p, i }: { s: Scene; p: Pal; i: number }) {
  if (s.kind === "cine" && s.cine) return <CineShot c={s.cine} dur={minTime(s)} />;
  if (MATH_KINDS.has(s.kind)) return <MathShot s={s} p={p} i={i} />;
  if (s.art) return (
    <div className="absolute inset-0 overflow-clip">
      <div className={`absolute inset-0 ${s.focus ? "kv-kb-in" : i % 2 ? "kv-kb-b" : "kv-kb-a"}`} style={s.focus ? { transformOrigin: s.focus } : undefined}><Art name={s.art} className="absolute inset-0" /></div>
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_10cqh_rgba(0,0,0,.18)]" />
      {s.text && (
        <span className="kv-drop kv-txt absolute inset-x-0 top-[4cqh] mx-auto w-fit rounded-full px-[5cqh] py-[1cqh] text-[8.5cqh] leading-tight"
          style={{ background: "#fff", boxShadow: `0 0 0 .9cqh ${p.tiles[0]}, 0 1.6cqh 0 .9cqh rgba(0,0,0,.15)`, animationDelay: ".35s", textShadow: "none" }}>
          {s.emoji && <span className="me-[1.5cqh]">{s.emoji}</span>}<Hl text={s.text} hl={s.hl ?? ""} />
        </span>
      )}
    </div>
  );
  if (s.kind === "letter") return (
    <div className="relative flex h-full flex-col items-center justify-center">
      <div className="kv-pop absolute top-[3cqh] h-[48cqh] w-[48cqh] rounded-full bg-white/70" style={{ boxShadow: `0 0 0 1.4cqh ${p.tiles[1]}55` }} />
      <svg viewBox="0 0 400 300" className="kv-jelly relative -mt-[6cqh] h-[44cqh] w-auto overflow-visible" style={{ animationDelay: "2.8s" }}>
        <defs><linearGradient id={`kv-lg-${i}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={p.tiles[0]} /><stop offset=".5" stopColor={p.hi} /><stop offset="1" stopColor={p.tiles[3]} /></linearGradient></defs>
        <text x="200" y="222" textAnchor="middle" fontSize="240" fontWeight="800" className="kv-font" fill="#fff" stroke="#fff" strokeWidth="26" strokeLinejoin="round" opacity=".95">{s.letter}</text>
        <text x="200" y="222" textAnchor="middle" fontSize="240" fontWeight="800" className="kv-draw kv-font" fill={`url(#kv-lg-${i})`} stroke={p.ink} strokeWidth="4" strokeLinejoin="round">{s.letter}</text>
      </svg>
      {s.forms && <div className="relative mt-[2cqh] flex gap-[3cqh]" dir="rtl">{s.forms.map((f, j) => (
        <span key={j} className="kv-pop kv-font flex min-w-[17cqh] items-center justify-center rounded-[4cqh] px-[3cqh] py-[0.5cqh] text-[12cqh] font-extrabold leading-tight text-white"
          style={{ background: p.tiles[j % 4], boxShadow: "inset 0 -1.2cqh 0 rgba(0,0,0,.16), 0 1cqh 0 rgba(0,0,0,.12)", animationDelay: `${2.6 + j * 0.5}s` }}>{f}</span>
      ))}</div>}
    </div>
  );
  if (s.kind === "word") return (
    <div className="flex h-full flex-col items-center justify-center gap-[3cqh]">
      {s.emoji && <div className="kv-float"><span className="kv-pop block leading-none" style={{ fontSize: "30cqh", filter: "drop-shadow(0 2.4cqh 1.6cqh rgba(0,0,0,.28))" }}>{s.emoji}</span></div>}
      <span className="kv-rise kv-txt text-[15cqh] leading-tight" style={{ animationDelay: ".5s" }}><Hl text={s.text ?? ""} hl={s.hl} outlined /></span>
    </div>
  );
  if (s.kind === "build") {
    const parts = s.parts ?? [], n = parts.length, joinAt = n * 0.7 + 0.4, revealAt = joinAt + 1.1;
    return (
      <div className="relative flex h-full flex-col items-center justify-center">
        <div className="kv-fadeout" style={{ animationDelay: `${revealAt}s` }}><div className="kv-snap flex" style={{ gap: "4cqh", animationDelay: `${joinAt}s` }}>
          {parts.map((x, j) => (
            <span key={j} className={`${j % 2 ? "kv-fly-l" : "kv-fly-r"} kv-font rounded-[3cqh] px-[3cqh] text-[16cqh] font-extrabold leading-snug text-white`}
              style={{ background: p.tiles[j % 4], boxShadow: "inset 0 -1.4cqh 0 rgba(0,0,0,.16), 0 1.2cqh 0 rgba(0,0,0,.12)", animationDelay: `${j * 0.7}s` }}>{x}</span>
          ))}
        </div></div>
        <div className="av-after absolute flex flex-col items-center gap-[2cqh]" style={{ animationDelay: `${revealAt}s` }}>
          {s.emoji && <Sticker e={s.emoji} ring={p.hi} size={30} className="kv-flash" style={{ animationDelay: `${revealAt}s` }} />}
          <span className="kv-txt text-[15cqh] leading-tight"><Hl text={s.text ?? ""} hl={s.hl} outlined /></span>
        </div>
        <Confetti n={28} delay={revealAt} />
      </div>
    );
  }
  if (s.kind === "row") return (
    <div className="flex h-full flex-wrap items-center justify-center gap-[3.5cqh] px-[4cqh]">
      {(s.items ?? []).map((it, j) => (
        <div key={j} className="kv-pop flex min-w-[19%] flex-col items-center rounded-[5cqh] bg-white px-[3.5cqh] py-[2.5cqh]"
          style={{ rotate: `${(j % 2 ? 1 : -1) * (2 + (j % 3))}deg`, boxShadow: `0 0 0 1cqh ${p.tiles[j % 4]}, 0 2cqh 0 1cqh rgba(0,0,0,.12)`, animationDelay: `${0.3 + j * 0.7}s` }}>
          {it.emoji && <span className="kv-bob text-[15cqh] leading-none" style={{ animationDelay: `${j * 0.3}s` }}>{it.emoji}</span>}
          {it.text && <span className="kv-font mt-[1.5cqh] text-[10.5cqh] font-extrabold leading-tight" style={{ color: p.ink }}><Hl text={it.text} hl={s.hl} /></span>}
        </div>
      ))}
    </div>
  );
  const praise = i > 0 && s.emoji && PRAISE.includes(s.emoji);
  return (
    <div className="flex h-full flex-col items-center justify-center gap-[2.5cqh] px-[24cqh] text-center">
      {s.emoji && <div className="kv-float relative">
        <span className="kv-pop block leading-none" style={{ fontSize: i === 0 ? "30cqh" : "34cqh", filter: "drop-shadow(0 2.4cqh 1.6cqh rgba(0,0,0,.28))" }}>{s.emoji}</span>
      </div>}
      {s.text && (i === 0
        ? <span className="kv-rise kv-txt text-[10cqh] leading-tight" style={{ animationDelay: ".5s" }}><Hl text={s.text} hl={s.hl ?? ""} outlined /></span>
        : <span className="kv-rise kv-font rounded-full bg-black/45 px-[3cqh] py-[0.6cqh] text-[6cqh] font-bold leading-tight text-white backdrop-blur-sm" style={{ animationDelay: ".6s" }}><Hl text={s.text} hl={s.hl ?? ""} /></span>)}
      {(i === 0 || praise) && <Confetti n={praise ? 40 : 26} delay={0.3} />}
    </div>
  );
}

/** Caption pill: the spoken word lights up as it is said. */
function Caption({ text, at, p, film }: { text: string; at: number; p: Pal; film?: boolean }) {
  const w = words(text);
  if (film) return (
    <p dir="auto" className="kv-font absolute inset-x-[4cqh] bottom-[3cqh] z-10 mx-auto w-fit max-w-[86%] rounded-[1.5cqh] bg-black/55 px-[2.5cqh] py-[0.8cqh] text-center text-[4.2cqh] font-semibold leading-relaxed text-white/95 backdrop-blur-sm">
      {w.map((x, j) => <span key={j} style={{ color: j === at ? "#ffd54a" : undefined }}>{x}{j < w.length - 1 ? " " : ""}</span>)}
    </p>);
  return (
    <p dir="auto" className="kv-rise kv-font absolute inset-x-[4cqh] bottom-[3cqh] z-10 mx-auto w-fit max-w-[88%] rounded-[4cqh] bg-white/95 px-[3.5cqh] py-[1.2cqh] text-center text-[4.8cqh] font-semibold leading-relaxed"
      style={{ color: p.ink, boxShadow: `0 0 0 .6cqh ${p.tiles[2]}, 0 1cqh 0 .6cqh rgba(0,0,0,.12)` }}>
      {w.map((x, j) => <span key={j} className={`kv-word ${j === at ? "kv-word-on" : ""}`}>{x}{j < w.length - 1 ? " " : ""}</span>)}
    </p>
  );
}

export const RoundBtn = ({ children, color, ...rest }: { children: ReactNode; color: string } & React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button type="button" {...rest}
    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl text-white transition hover:scale-110 active:scale-95 disabled:opacity-40 disabled:hover:scale-100"
    style={{ background: color, boxShadow: "inset 0 -4px 0 rgba(0,0,0,.18), 0 3px 0 rgba(0,0,0,.12)" }}>{children}</button>
);

export default function AnimStep({ s, lang, onNext, record, start, unlocked }: { s: Extract<Step, { type: "anim" }>; lang: "ar" | "en"; onNext: () => void; record: (q: Question, ok: boolean) => void; start?: number; unlocked?: boolean }) {
  const scenes = s.scenes;
  // opened from the lesson index at a given shot: start playing right there
  const [k, setK] = useState(start ?? 0);
  const [state, setState] = useState<"idle" | "play" | "pause" | "stop" | "end">(start !== undefined ? "play" : "idle");
  const [furthest, setFurthest] = useState(unlocked ? scenes.length - 1 : start ?? 0);
  const [cc, setCc] = useState(true);
  const [snd, setSnd] = useState(true);
  const [talking, setTalking] = useState(false);
  const [wordAt, setWordAt] = useState(-1);
  const answered = useRef<Set<number>>(new Set());
  const [run, setRun] = useState(0); // bumps to restart the current shot

  useEffect(() => {
    if (state !== "play") return;
    const sc = scenes[k];
    let spoke = false, timed = false, boundary = false;
    sfx(k === 0 ? "chime" : "whoosh", snd);
    const finish = () => {
      if (!spoke || !timed) return;
      if (sc.stop && !answered.current.has(k)) { setState("stop"); sfx("pop", snd); return; }
      if (k + 1 < scenes.length) { setK(k + 1); setFurthest((f) => Math.max(f, k + 1)); } else { setState("end"); sfx("tada", snd); }
    };
    const t = setTimeout(() => { timed = true; finish(); }, minTime(sc) * 1000);
    // estimated word highlight; replaced by real word boundaries when the voice reports them
    const n = words(sc.say).length, per = Math.max(0.32, (minTime(sc) - 0.8) / Math.max(1, n)), t0 = Date.now();
    setWordAt(0); setTalking(true);
    const tick = setInterval(() => { if (!boundary) setWordAt(Math.min(n - 1, Math.floor((Date.now() - t0) / 1000 / per))); }, 120);
    const cancel = narrate(sc, lang, () => { spoke = true; setTalking(false); setWordAt(-1); clearInterval(tick); finish(); },
      (w) => { boundary = true; setWordAt(w); });
    return () => { clearTimeout(t); clearInterval(tick); cancel(); setTalking(false); };
  }, [k, state, run]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => stopSpeaking(), []);

  const sc = scenes[k];
  const p = PALS[k % PALS.length];
  const wtext = useMemo(() => `${s.title ?? ""} ${scenes.map((x) => x.say ?? "").join(" ")}`, [s]); // eslint-disable-line react-hooks/exhaustive-deps
  const world = useMemo(() => (isWorld(s.world) ? s.world : pickWorld(wtext, scenes.length)), [s, scenes, wtext]);
  const wv = useMemo(() => textSeed(wtext), [wtext]);
  /* film the story shots on a big set when the video's words fit one */
  const filmed = useMemo(() => { if (scenes.some((x) => x.kind === "cine")) return scenes.map(() => null); const set = pickSet(wtext); return set ? autoCine(scenes, set) : scenes.map(() => null); }, [scenes, wtext]);
  const go = (n: number) => { if (n <= furthest) { setK(n); setRun((r) => r + 1); setState("play"); } };
  /* jump back or forward to any shot; going forward still stops at a question the child has not answered yet */
  const seek = (n: number) => {
    if (n < 0) return;
    if (n <= furthest) return go(n);
    for (let j = k; j < Math.min(n, scenes.length); j++) if (scenes[j].stop && !answered.current.has(j)) { stopSpeaking(); setK(j); setFurthest((f) => Math.max(f, j)); setState("stop"); return; }
    if (n >= scenes.length) { stopSpeaking(); setState("end"); return; }
    setFurthest((f) => Math.max(f, n)); setK(n); setRun((r) => r + 1); setState("play");
  };
  const cheer = state === "end" || (state === "play" && (k === 0 || (!!sc.emoji && PRAISE.includes(sc.emoji))));
  const shot: Scene = filmed[k] ? { ...sc, kind: "cine", cine: filmed[k]! } : sc;
  /* story shots (a picture and words) are filmed in a real place with people instead of a big emoji */
  const stage = useMemo(() => pickStage(wtext, world, wv), [wtext, world, wv]);
  const staged = !shot.art && shot.kind !== "cine" && (sc.kind === "title" || sc.kind === "row");
  const full = !!shot.art || shot.kind === "cine" || staged;

  return (
    <div className="mx-auto max-w-4xl">
      {s.title && <h3 className="display mb-4 text-center text-3xl">{s.title}</h3>}
      <div className="kv relative aspect-video overflow-clip rounded-[28px] shadow-[0_10px_0_rgba(0,0,0,.08),0_20px_40px_rgba(30,60,120,.18)] ring-[6px] ring-white"
        dir={lang === "en" ? "ltr" : "rtl"} style={{ containerType: "size", ...palVars(p) }}>
        <World name={world} shot={state === "idle" ? 0 : k} v={wv} />
        {state !== "idle" && (full ? (
          <div key={`${k}-${run}`} className={`absolute inset-0 ${cut(k)}`}><div className="relative h-full">{staged ? <StageShot s={sc} i={k} set={stage} v={wv} talking={talking && state === "play"} dur={minTime(sc)} /> : <Shot s={shot} p={p} i={k} />}</div></div>
        ) : (
          <div key={`${k}-${run}`} className={`absolute inset-0 overflow-clip ${cut(k)}`}>
            <div className="kv-cam absolute inset-0" style={camera(sc, k, minTime(sc), MATH_KINDS.has(sc.kind))}>
              <World name={world} shot={k} v={wv} />
              {world !== "space" && world !== "night" && <div className="kv-scrim pointer-events-none absolute inset-0" />}
              <Kid pose={poseFor(sc, k, cheer)} className="absolute bottom-[12cqh] left-[9cqh] z-[3] h-[42cqh] w-[21cqh]" />
              <Mascot talking={talking && state === "play"} cheer={cheer} className="absolute bottom-[12cqh] right-[9cqh] z-[3] h-[25cqh] w-[23cqh]" />
              <div className="relative z-[4] h-full pb-[13cqh]"><Shot s={sc} p={p} i={k} /></div>
            </div>
            <div className="kv-film-vig pointer-events-none absolute inset-0 z-[5]" />
          </div>
        ))}
        {cc && (state === "play" || state === "pause") && sc.say && <Caption key={`cc-${k}-${run}`} text={sc.say} at={wordAt} p={p} film />}

        {state === "idle" && (
          <button type="button" onClick={() => setState("play")} className="absolute inset-0 flex flex-col items-center justify-center gap-[3cqh]">
            <div className="flex items-end gap-[3cqh]">
              <Mascot className="kv-pop h-[38cqh] w-[35cqh]" />
              {scenes[0].emoji && <Sticker e={scenes[0].emoji} ring={PALS[0].tiles[0]} size={26} className="kv-pop mb-[6cqh]" style={{ animationDelay: ".2s" }} />}
            </div>
            <span className="kv-pulse flex h-[20cqh] w-[20cqh] items-center justify-center rounded-full text-[9cqh] text-white"
              style={{ background: "linear-gradient(180deg,#ff6b9a,#ff3d7f)", boxShadow: "inset 0 -1.2cqh 0 rgba(0,0,0,.18)" }}>▶</span>
            <span className="kv-txt text-[6.5cqh]" style={{ "--kv-ink": PALS[0].ink } as CSSProperties}>{L(lang, "شاهد الفيديو", "Watch the video")}</span>
          </button>
        )}
        {state === "pause" && (
          <button type="button" onClick={() => setState("play")} className="absolute inset-0 z-30 flex items-center justify-center bg-white/45 backdrop-blur-[2px]">
            <span className="flex h-[20cqh] w-[20cqh] items-center justify-center rounded-full text-[9cqh] text-white"
              style={{ background: "linear-gradient(180deg,#ff6b9a,#ff3d7f)", boxShadow: "inset 0 -1.2cqh 0 rgba(0,0,0,.18)" }}>▶</span>
          </button>
        )}
        {state === "stop" && sc.stop && (
          <div className="absolute inset-0 z-30 overflow-y-auto bg-[#fffaf0] p-5 text-ink md:p-8" dir={lang === "ar" ? "rtl" : "ltr"}>
            <div className="mb-4 flex items-center gap-3">
              <Mascot talking className="h-16 w-14 shrink-0" />
              <p className="kv-font rounded-full px-4 py-1 text-lg font-extrabold text-white" style={{ background: p.hi }}>{L(lang, "وقفة: سؤال", "Pause: a question")} ✋</p>
            </div>
            <QuestionView q={sc.stop} lang={lang} onDone={(ok) => {
              record(sc.stop!, ok); answered.current.add(k);
              if (k + 1 < scenes.length) { setK(k + 1); setFurthest((f) => Math.max(f, k + 1)); setState("play"); } else { setState("end"); sfx("tada", snd); }
            }} />
          </div>
        )}
        {state === "end" && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-[3cqh]" style={{ background: "radial-gradient(circle at 50% 45%, #fff7c2cc, #ffb3d1cc)" }}>
            <Confetti n={60} />
            <div className="flex items-end gap-[2cqh]">
              {[0, 1, 2].map((j) => <span key={j} className="kv-star text-[16cqh] leading-none" style={{ animationDelay: `${0.2 + j * 0.25}s`, fontSize: j === 1 ? "22cqh" : undefined }}>⭐</span>)}
            </div>
            <Mascot cheer className="h-[26cqh] w-[24cqh]" />
            <button type="button" onClick={() => { setK(0); setRun((r) => r + 1); setState("play"); }}
              className="kv-font rounded-full bg-white px-[5cqh] py-[1.5cqh] text-[5cqh] font-extrabold transition hover:scale-105"
              style={{ color: "#7a3cff", boxShadow: "0 0 0 .8cqh #7a3cff, 0 1.4cqh 0 .8cqh rgba(0,0,0,.12)" }}>↺ {L(lang, "شاهد مرة أخرى", "Watch again")}</button>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-2.5 rounded-full bg-white px-3 py-2 shadow-[0_3px_0_rgba(0,0,0,.06)] ring-1 ring-black/5" dir="rtl">
        <RoundBtn aria-label="play/pause" color="#ff4f8b" disabled={state === "idle" || state === "stop" || state === "end"} onClick={() => setState(state === "play" ? "pause" : "play")}>{state === "play" ? "❚❚" : "▶"}</RoundBtn>
        <RoundBtn aria-label={L(lang, "المشهد السابق", "Previous shot")} title={L(lang, "رجوع", "Back")} color="#8a7bff" disabled={state === "idle" || k === 0} onClick={() => seek(k - 1)}><span className="text-base">▶▶</span></RoundBtn>
        <RoundBtn aria-label="replay shot" color="#2f9bff" disabled={state === "idle"} onClick={() => go(k)}>↺</RoundBtn>
        <RoundBtn aria-label={L(lang, "المشهد التالي", "Next shot")} title={L(lang, "تقديم", "Forward")} color="#8a7bff" disabled={state === "idle" || state === "end"} onClick={() => seek(k + 1)}><span className="text-base">◀◀</span></RoundBtn>
        <div className="flex flex-1 items-center gap-1">
          {scenes.map((x, n) => {
            const done = n < k || state === "end", cur = n === k && state !== "idle";
            return (
              <button key={n} type="button" aria-label={`shot ${n + 1}`} onClick={() => (state === "idle" ? undefined : seek(n))} disabled={state === "idle"}
                className={`relative flex h-6 flex-1 items-center justify-center rounded-full text-[11px] font-bold transition ${cur ? "bg-gold-soft scale-y-110" : ""}`}
                style={{ background: done ? PALS[n % PALS.length].tiles[0] : cur ? "#ffd23f" : "#eef0f6" }}>
                {x.stop ? <span className={done ? "text-white" : "text-[#7a3cff]"}>?</span> : done ? <span className="text-white">★</span> : null}
              </button>
            );
          })}
        </div>
        <button type="button" onClick={() => setSnd(!snd)} aria-label="sound effects" className={`h-9 w-9 shrink-0 rounded-full text-base ${snd ? "bg-[#ffd23f]" : "bg-[#eef0f6] opacity-60"}`}>{snd ? "🔔" : "🔕"}</button>
        <button type="button" onClick={() => setCc(!cc)} className={`h-9 shrink-0 rounded-full px-3 text-xs font-bold ${cc ? "bg-[#3ec7a6] text-white" : "bg-[#eef0f6]"}`}>CC</button>
      </div>
      <div className="mt-6 text-center">
        <button type="button" onClick={() => { stopSpeaking(); onNext(); }} disabled={state !== "end" && !unlocked} className="btn btn-ink !px-10 !py-3.5 text-lg">
          {state === "end" || unlocked ? L(lang, "التالي", "Next") : L(lang, "شاهد الفيديو حتى النهاية", "Watch to the end")}
        </button>
      </div>
    </div>
  );
}
