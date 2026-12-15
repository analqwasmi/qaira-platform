"use client";
/* eslint-disable @next/next/no-img-element */
/* The documentary look of the grades 5–8 lesson films: no cartoon classroom, a calm narrator over
 *  - "studio": a deep, softly lit backdrop with a slow light sweep and a faint grid (every teaching insert sits on it),
 *  - photo: a real photograph filmed with a slow Ken Burns move, its caption and credit in the corner,
 *  - headline: the big question or a chapter title set in large type,
 *  - slate: a glass panel where the working of the lesson is written line by line (one line may be highlighted),
 *  - stat: one big number that counts up, with its unit and what it measures,
 *  - split: two columns side by side (two cases, before / after, a rule and its example).
 * Text is laid over the set as HTML (see Over.tsx), never inside the SVG. */
import type { CSSProperties } from "react";
import { Mixed, Over, u } from "./Over";

export type DocProp =
  | { kind: "photo"; src: string; cap?: string; credit?: string; focus?: [number, number]; zoom?: "in" | "out" }
  | { kind: "headline"; t: string; kick?: string; sub?: string; src?: string }
  | { kind: "slate"; lines: string[]; title?: string; hl?: number[]; src?: string }
  | { kind: "stat"; n: number; unit?: string; t: string; dec?: number; src?: string }
  | { kind: "split"; a: { h: string; lines: string[] }; b: { h: string; lines: string[] }; title?: string; src?: string };
export const DOC_KINDS = ["photo", "headline", "slate", "stat", "split"];

/** the studio backdrop: navy to teal, a slow diagonal light, a faint grid that drifts */
export function Studio({ t }: { t: number }) {
  const sweep = ((t * 40) % 2600) - 500;
  return (
    <g>
      <defs>
        <linearGradient id="doc-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0b1324" /><stop offset=".55" stopColor="#10233a" /><stop offset="1" stopColor="#0c2d2a" /></linearGradient>
        <radialGradient id="doc-glow" cx=".72" cy=".25" r=".7"><stop offset="0" stopColor="#3fb68b" stopOpacity=".22" /><stop offset="1" stopColor="#3fb68b" stopOpacity="0" /></radialGradient>
        <radialGradient id="doc-glow2" cx=".15" cy=".9" r=".6"><stop offset="0" stopColor="#f59e0b" stopOpacity=".14" /><stop offset="1" stopColor="#f59e0b" stopOpacity="0" /></radialGradient>
        <linearGradient id="doc-sweep" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".06" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <pattern id="doc-grid" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M80 0H0V80" fill="none" stroke="#9fd6c4" strokeOpacity=".07" strokeWidth="1.5" /></pattern>
      </defs>
      <rect width="1600" height="900" fill="url(#doc-bg)" />
      <rect x={-80 + (t * 6) % 80} y="-80" width="1760" height="1060" fill="url(#doc-grid)" />
      <rect width="1600" height="900" fill="url(#doc-glow)" />
      <rect width="1600" height="900" fill="url(#doc-glow2)" />
      <rect x={sweep} y="-200" width="420" height="1300" fill="url(#doc-sweep)" transform="rotate(18 800 450)" />
    </g>
  );
}

const ken = (p: Extract<DocProp, { kind: "photo" }>, dur: number): CSSProperties => {
  const [fx, fy] = p.focus ?? [50, 50];
  const a = p.zoom === "out" ? 1.22 : 1.04, b = p.zoom === "out" ? 1.04 : 1.22;
  return { transformOrigin: `${fx}% ${fy}%`, animation: `doc-ken ${dur + 1.5}s linear both`, ["--k0" as string]: a, ["--k1" as string]: b };
};

function Bg({ src, dur, dim = 0.62 }: { src?: string; dur: number; dim?: number }) {
  if (!src) return null;
  return (
    <div className="absolute inset-0 overflow-hidden">
      <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" style={ken({ kind: "photo", src }, dur)} />
      <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, rgba(8,15,30,${dim - 0.1}), rgba(8,15,30,${dim + 0.15}))` }} />
    </div>
  );
}

/** the HTML part: photos, words and numbers (laid over the set in the camera layer) */
export function DocOver({ p, t, dur }: { p: DocProp; t: number; dur: number }) {
  if (p.kind === "photo") return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-black">
      <img src={p.src} alt={p.cap ?? ""} className="absolute inset-0 h-full w-full object-cover" style={ken(p, dur)} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(0,0,0,.25) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 62%, rgba(0,0,0,.55) 100%)" }} />
      {p.cap && <div className="doc-in absolute start-[4%] top-[10%] max-w-[46%] border-s-[0.6cqh] border-[#3fb68b] bg-black/55 px-[1.8cqh] py-[1cqh] text-[2.9cqh] font-bold leading-snug text-white backdrop-blur-sm"><Mixed text={p.cap} /></div>}
      {p.credit && <div className="absolute bottom-[8.5%] end-[2%] text-[1.5cqh] text-white/60" dir="ltr">{p.credit}</div>}
    </div>
  );
  if (p.kind === "headline") return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <Bg src={p.src} dur={dur} />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-[8%] text-center text-white">
        {p.kick && <span className="doc-in mb-[2.5cqh] rounded-full bg-[#3fb68b] px-[2.2cqh] py-[0.6cqh] text-[2.8cqh] font-extrabold text-[#06231a]">{p.kick}</span>}
        <span className="doc-in display text-[7.2cqh] leading-[1.25] drop-shadow-[0_4px_18px_rgba(0,0,0,.5)]" style={{ animationDelay: ".25s" }}><Mixed text={p.t} /></span>
        {p.sub && <span className="doc-in mt-[3cqh] max-w-[80%] text-[3.2cqh] leading-snug text-white/80" style={{ animationDelay: ".7s" }}><Mixed text={p.sub} /></span>}
      </div>
    </div>
  );
  if (p.kind === "stat") {
    const f = Math.min(1, t / Math.max(1.2, dur * 0.45)), e = 1 - Math.pow(1 - f, 3);
    const v = p.n * e, shown = (p.dec ? v.toFixed(p.dec) : Math.round(v).toString()).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Bg src={p.src} dur={dur} dim={0.7} />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
          <span className="num text-[16cqh] font-extrabold leading-none text-[#ffd27a] drop-shadow-[0_6px_24px_rgba(0,0,0,.5)]" dir="ltr">{shown}{p.unit && <span className="ms-[1.5cqh] text-[6cqh] text-white/85">{p.unit}</span>}</span>
          <span className="doc-in mt-[3cqh] max-w-[75%] text-[3.6cqh] font-bold leading-snug" style={{ animationDelay: ".5s" }}><Mixed text={p.t} /></span>
        </div>
      </div>
    );
  }
  if (p.kind === "slate") {
    const n = p.lines.length, long = Math.max(...p.lines.map((l) => l.length));
    // the biggest size at which the longest line still fits the slate's width on one line (Arabic letters ≈ 0.52 em)
    const fs = Math.min(n <= 2 ? 92 : n <= 3 ? 74 : n <= 5 ? 58 : n <= 7 ? 46 : 38, 1080 / Math.max(8, long * 0.55));
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Bg src={p.src} dur={dur} dim={0.75} />
        <Over x={170} y={p.title ? 90 : 120} w={1260} h={p.title ? 600 : 570}>
          <div className="flex h-full w-full flex-col rounded-[3cqh] border border-white/15 bg-white/[0.07] px-[4%] py-[3%] shadow-[0_30px_60px_rgba(0,0,0,.35)] backdrop-blur-md">
            {p.title && <div className="mb-[2%] flex items-center gap-[1.4cqh] text-[3cqh] font-extrabold text-[#7ee0b8]"><span className="h-[1.4cqh] w-[1.4cqh] rounded-full bg-[#3fb68b]" /><Mixed text={p.title} /></div>}
            <div className="flex flex-1 flex-col justify-center gap-[2.2%]">
              {p.lines.map((l, i) => {
                const hi = p.hl?.includes(i);
                return (
                  <span key={i} className="lf-write block font-bold leading-snug" dir={/[؀-ۿ]/.test(l) ? "rtl" : "ltr"}
                    style={{ fontSize: u(fs), animationDelay: `${0.4 + i * Math.min(1.1, (dur * 0.7) / Math.max(1, n))}s`, color: hi ? "#ffd27a" : "#f1f5f9", textAlign: /[؀-ۿ]/.test(l) ? "right" : "center" }}>
<Mixed text={l} />
                  </span>
                );
              })}
            </div>
          </div>
        </Over>
      </div>
    );
  }
  if (p.kind === "split") {
    const col = (c: { h: string; lines: string[] }, k: number, tone: string) => (
      <div className="doc-in flex flex-1 flex-col rounded-[2.4cqh] border border-white/15 bg-white/[0.07] p-[3%] backdrop-blur-md" style={{ animationDelay: `${0.3 + k * 0.8}s` }}>
        <span className="mb-[3%] self-start rounded-full px-[1.8cqh] py-[0.5cqh] text-[3cqh] font-extrabold text-[#06231a]" style={{ background: tone }}><Mixed text={c.h} /></span>
        {c.lines.map((l, i) => <span key={i} className="lf-write block text-[3.6cqh] font-bold leading-snug text-white" style={{ animationDelay: `${0.8 + k * 0.8 + i * 0.7}s` }}><Mixed text={l} /></span>)}
      </div>
    );
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Bg src={p.src} dur={dur} dim={0.75} />
        <Over x={120} y={90} w={1360} h={600}>
          <div className="flex h-full w-full flex-col gap-[3%]">
            {p.title && <span className="doc-in text-center text-[4cqh] font-extrabold text-[#7ee0b8]"><Mixed text={p.title} /></span>}
            <div className="flex flex-1 gap-[3%]">{col(p.a, 0, "#3fb68b")}{col(p.b, 1, "#ffd27a")}</div>
          </div>
        </Over>
      </div>
    );
  }
  return null;
}
