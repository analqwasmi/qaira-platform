"use client";
/* Mathematics shots for the code-made lesson videos (anim steps): a numeral drawn stroke by stroke, counting with
 * numbered pops, a ten-frame filling up, hops on a number line, joining / taking away groups, comparing,
 * tens-and-ones blocks, and position words. Sized in cqh so they scale with the 16:9 stage. */
import type { CSSProperties } from "react";
import type { Scene } from "../schema";
import type { Pal } from "../AnimVideo";
import { PosScene, CubeTrain, Chart, ItemView } from "./MathQ";
import { ColSum, Clock, FracShape, Coins, MeasureView } from "./MathT2";
import { ArrayView, ShareView, RulerView } from "./MathG2";
import { VMulView, LongDivView, GridView, BarsView, VennView, FLineView, CalView, TblView, BagView } from "./MathG3";
import { FBarsView, DecGridView, DotsView, SpinView, ConvView, SeqView, IOView } from "./MathG4";
import { MathText } from "./Frac";
import { PVView, Col3View, RoundView, TallyView, PLineView } from "./MathG2T1";
import { PV4View, Col4View, GeoView, AngleView, big4 } from "./MathG3T1";

const tileShadow = "inset 0 -1.2cqh 0 rgba(0,0,0,.16), 0 1cqh 0 rgba(0,0,0,.12)";
const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

/** Emoji laid out in rows of five (like a ten-frame), popping one by one with a running count. */
function Pops({ n, emoji, p, at = 0.4, step = 0.55, size = 11, numbered = true }: { n: number; emoji: string; p: Pal; at?: number; step?: number; size?: number; numbered?: boolean }) {
  return (
    <div className="flex max-w-[78cqw] flex-wrap justify-center gap-[1.6cqh]" dir="ltr" style={{ width: `${Math.min(n, 5) * (size + 3)}cqh` }}>
      {[...Array(n)].map((_, i) => (
        <span key={i} className="kv-pop relative grid place-items-center rounded-full bg-white" style={{ width: `${size}cqh`, height: `${size}cqh`, boxShadow: `0 0 0 .6cqh ${p.tiles[i % 4]}`, ...d(at + i * step) }}>
          <span style={{ fontSize: `${size * 0.62}cqh` }} className="leading-none">{emoji}</span>
          {numbered && <span className="absolute -top-[1.6cqh] -right-[1.2cqh] grid h-[5cqh] w-[5cqh] place-items-center rounded-full text-[3.2cqh] font-extrabold text-white" style={{ background: p.hi }}>{i + 1}</span>}
        </span>
      ))}
    </div>
  );
}

function Digit({ text, p, i, size = 40 }: { text: string; p: Pal; i: number; size?: number }) {
  return (
    <svg viewBox="0 0 300 300" className="kv-jelly h-auto overflow-visible" style={{ width: `${size}cqh`, ...d(2.4) }}>
      <defs><linearGradient id={`mg-${i}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={p.tiles[0]} /><stop offset=".5" stopColor={p.hi} /><stop offset="1" stopColor={p.tiles[3]} /></linearGradient></defs>
      <text x="150" y="250" textAnchor="middle" fontSize="280" fontWeight="800" fontFamily="Rubik, 'IBM Plex Sans', sans-serif" fill="#fff" stroke="#fff" strokeWidth="26" strokeLinejoin="round">{text}</text>
      <text x="150" y="250" textAnchor="middle" fontSize="280" fontWeight="800" fontFamily="Rubik, 'IBM Plex Sans', sans-serif" className="kv-draw" fill={`url(#mg-${i})`} stroke={p.ink} strokeWidth="5" strokeLinejoin="round">{text}</text>
    </svg>
  );
}

/** Big for pure maths; a pill for text with Arabic words (Big is LTR and huge). */
const Say = ({ children, p, delay = 0 }: { children: string; p: Pal; delay?: number }) => /[\u0600-\u06ff]/.test(children)
  ? <span className="kv-pop kv-font rounded-[3cqh] px-[4cqh] text-[7cqh] font-extrabold text-white" dir="rtl" style={{ background: p.hi, boxShadow: tileShadow, ...d(delay) }}><MathText text={children} /></span>
  : <Big p={p} delay={delay}><MathText text={children} /></Big>;
const Big = ({ children, p, delay = 0, color }: { children: React.ReactNode; p: Pal; delay?: number; color?: string }) => (
  <span className="kv-pop num rounded-[3cqh] bg-white px-[3cqh] text-[14cqh] font-extrabold leading-tight" dir="ltr"
    style={{ color: color ?? p.ink, boxShadow: `0 0 0 .9cqh ${p.tiles[1]}, 0 1.6cqh 0 .9cqh rgba(0,0,0,.12)`, ...d(delay) }}>{children}</span>
);

export default function MathShot({ s, p, i }: { s: Scene; p: Pal; i: number }) {
  const n = s.n ?? 0, e = s.emoji ?? "🔴";
  switch (s.kind) {
    case "digit": return (
      <div className="flex h-full items-center justify-center gap-[6cqh] px-[4cqh]" dir="rtl">
        <div className="flex flex-col items-center gap-[2cqh]">
          <Digit text={String(n)} p={p} i={i} size={44} />
          {s.word && <span className="kv-pop kv-font rounded-[3cqh] px-[3cqh] text-[8cqh] font-extrabold text-white" style={{ background: p.tiles[0], boxShadow: tileShadow, ...d(2.3) }}>{s.word}</span>}
        </div>
        {n > 0 && <Pops n={n} emoji={e} p={p} at={2.8} step={0.45} size={n > 6 ? 10 : 12} />}
      </div>
    );
    case "count": return (
      <div className="flex h-full flex-col items-center justify-center gap-[3cqh]">
        <Pops n={n} emoji={e} p={p} size={n > 10 ? 9 : 12} />
        <Big p={p} delay={0.4 + n * 0.55 + 0.3} color={p.hi}>{s.text !== undefined ? <MathText text={s.text} /> : n}</Big>
      </div>
    );
    case "frame": {
      const frames = Math.max(1, Math.ceil(n / 10));
      return (
        <div className="flex h-full flex-col items-center justify-center gap-[3cqh]" dir="ltr">
          <div className="flex gap-[3cqh]">
            {[...Array(frames)].map((_, f) => (
              <div key={f} className="kv-pop grid grid-cols-5 gap-[1cqh] rounded-[2.5cqh] bg-white p-[1.5cqh]" style={{ boxShadow: `0 0 0 .8cqh ${p.tiles[3]}` }}>
                {[...Array(10)].map((_, c) => {
                  const k = f * 10 + c;
                  return (
                    <span key={c} className="grid h-[11cqh] w-[11cqh] place-items-center rounded-[1.5cqh] bg-[#eef4ff]">
                      {k < n && <span className="kv-pop text-[7.5cqh] leading-none" style={d(0.5 + k * 0.4)}>{s.emoji ?? <span className="block h-[8cqh] w-[8cqh] rounded-full" style={{ background: p.tiles[0], boxShadow: "inset 0 -1cqh 0 rgba(0,0,0,.18)" }} />}</span>}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
          {s.text !== "" && <Big p={p} delay={0.6 + n * 0.4}>{s.text !== undefined ? <MathText text={s.text} /> : n}</Big>}
        </div>
      );
    }
    case "line": {
      const min = s.min ?? 0, max = s.max ?? 10, cnt = max - min + 1, W = 100 / cnt, cs = Math.min(9, 140 / cnt), x = (v: number) => (v - min + 0.5) * W;
      let at = s.start ?? min;
      const arcs = (s.jumps ?? []).map((h) => { const a = at; at += h; return [a, at] as const; });
      return (
        <div className="flex h-full flex-col justify-center px-[5cqh]" dir="ltr">
          <svg viewBox="0 0 100 18" className="h-[22cqh] w-full overflow-visible" preserveAspectRatio="none">
            {arcs.map(([a, b], k) => (
              <path key={k} d={`M${x(a)} 17 Q${(x(a) + x(b)) / 2} 0 ${x(b)} 17`} fill="none" stroke={p.hi} vectorEffect="non-scaling-stroke"
                style={{ strokeWidth: 5, strokeLinecap: "round", strokeDasharray: 300, strokeDashoffset: 300, animation: `kv-stroke .8s ease ${1 + k * 0.9}s forwards` }} />
            ))}
          </svg>
          <div className="h-[2cqh] rounded-full" style={{ background: p.ink }} />
          <div className="-mt-[1.6cqh] flex">
            {[...Array(cnt)].map((_, k) => {
              const v = min + k, isStart = v === s.start, isEnd = arcs.length > 0 && v === at;
              return (
                <div key={v} className="flex flex-col items-center" style={{ width: `${W}%` }}>
                  <span className="h-[3.5cqh] w-[.8cqh] rounded" style={{ background: p.ink }} />
                  <span className={`num mt-[1cqh] grid shrink-0 place-items-center rounded-full font-extrabold ${isEnd ? "kv-pop" : ""}`}
                    style={{ width: `${cs}cqh`, height: `${cs}cqh`, fontSize: `${cs * 0.62}cqh`, background: isEnd ? p.hi : isStart ? "#ffd23f" : "#fff", color: isEnd ? "#fff" : p.ink, ...(isEnd ? d(1 + arcs.length * 0.9) : {}) }}>{v}</span>
                </div>
              );
            })}
          </div>
          {s.text && <div className="mt-[3cqh] flex justify-center"><Big p={p} delay={1.2 + arcs.length * 0.9}><MathText text={s.text} /></Big></div>}
        </div>
      );
    }
    case "eq": {
      const a = s.a ?? 0, b = s.b ?? 0, minus = s.op === "-", c = minus ? a - b : a + b, t1 = 0.4 + a * 0.3, t2 = t1 + 0.4 + b * 0.3;
      return (
        <div className="flex h-full flex-col items-center justify-center gap-[4cqh]" dir="ltr">
          <div className="flex items-center gap-[4cqh]">
            <div className="flex max-w-[48cqh] flex-wrap justify-center gap-[1.2cqh] rounded-[3cqh] bg-white/80 p-[2cqh]">
              {[...Array(a)].map((_, k) => (
                <span key={k} className="kv-pop relative text-[8cqh] leading-none" style={d(0.4 + k * 0.3)}>
                  {e}{minus && k >= a - b && <span className="kv-pop absolute inset-0 grid place-items-center text-[9cqh] font-black text-[#e11d48]" style={d(t1 + 0.6 + (k - (a - b)) * 0.35)}>✕</span>}
                </span>
              ))}
            </div>
            {!minus && <>
              <span className="kv-pop text-[10cqh] font-black" style={{ color: p.hi, ...d(t1) }}>+</span>
              <div className="flex max-w-[48cqh] flex-wrap justify-center gap-[1.2cqh] rounded-[3cqh] bg-white/80 p-[2cqh]">
                {[...Array(b)].map((_, k) => <span key={k} className="kv-pop text-[8cqh] leading-none" style={d(t1 + 0.4 + k * 0.3)}>{e}</span>)}
              </div>
            </>}
          </div>
          <Big p={p} delay={(minus ? t1 + 0.8 + b * 0.35 : t2) + 0.4}>{a} {minus ? "−" : "+"} {b} = <span style={{ color: p.hi }}>{c}</span></Big>
        </div>
      );
    }
    case "cmp": {
      const a = s.a ?? 0, b = s.b ?? 0, sym = a > b ? ">" : a < b ? "<" : "=";
      const grp = (m: number, del: number) => (
        <div className="flex flex-col items-center gap-[2cqh]">
          <div className="flex max-w-[44cqh] flex-wrap justify-center gap-[1.2cqh] rounded-[3cqh] bg-white/85 p-[2cqh]">
            {[...Array(m)].map((_, k) => <span key={k} className="kv-pop text-[7.5cqh] leading-none" style={d(del + k * 0.25)}>{e}</span>)}
          </div>
          <Big p={p} delay={del + m * 0.25}>{m}</Big>
        </div>
      );
      return (
        <div className="flex h-full items-center justify-center gap-[5cqh]" dir="ltr">
          {grp(a, 0.4)}
          <span className="kv-pop grid h-[20cqh] w-[20cqh] place-items-center rounded-full text-[15cqh] font-black text-white" style={{ background: p.hi, boxShadow: tileShadow, ...d(1.4 + (a + b) * 0.25) }}>{sym}</span>
          {grp(b, 0.8 + a * 0.25)}
        </div>
      );
    }
    case "blocks": {
      const tens = Math.floor(n / 10), ones = n % 10;
      return (
        <div className="flex h-full flex-col items-center justify-center gap-[3cqh]" dir="ltr">
          <div className="flex items-end gap-[6cqh]">
            <div className="flex items-end gap-[1.2cqh]">
              {[...Array(tens)].map((_, k) => (
                <div key={k} className="kv-pop flex w-[5.5cqh] flex-col gap-[.3cqh] rounded-[.8cqh] p-[.3cqh]" style={{ background: "#2f9bff", ...d(0.4 + k * 0.45) }}>
                  {[...Array(10)].map((_, j) => <span key={j} className="h-[3.6cqh] rounded-[.4cqh] bg-[#8cc8ff]" />)}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-[1.2cqh]">
              {[...Array(ones)].map((_, k) => <span key={k} className="kv-pop h-[5.5cqh] w-[5.5cqh] rounded-[.8cqh] bg-[#53d769] shadow-[inset_-.6cqh_-.6cqh_0_rgba(0,0,0,.15)]" style={d(0.6 + tens * 0.45 + k * 0.35)} />)}
            </div>
          </div>
          <div className="flex items-center gap-[3cqh]">
            <span className="kv-pop kv-font rounded-[2cqh] px-[2.5cqh] text-[6cqh] font-extrabold text-white" style={{ background: "#2f9bff", ...d(1 + tens * 0.45) }}>{tens} عشرات</span>
            <span className="kv-pop kv-font rounded-[2cqh] px-[2.5cqh] text-[6cqh] font-extrabold text-white" style={{ background: "#2c9c3f", ...d(1.2 + tens * 0.45 + ones * 0.35) }}>{ones} آحاد</span>
            <Big p={p} delay={1.6 + tens * 0.45 + ones * 0.35}>{n}</Big>
          </div>
        </div>
      );
    }
    case "pos": return (
      <div className="flex h-full flex-col items-center justify-center gap-[2cqh]">
        <div className="kv-pop rounded-[4cqh] bg-white/85 px-[4cqh]" style={{ boxShadow: `0 0 0 .8cqh ${p.tiles[2]}` }}>
          <PosScene scene={s.prop ?? "table"} emoji={e} where={s.where ?? "above"} className="h-[50cqh] w-auto" />
        </div>
        {s.text && <span className="kv-pop kv-font rounded-[3cqh] px-[4cqh] text-[9cqh] font-extrabold text-white" style={{ background: p.hi, boxShadow: tileShadow, ...d(0.8) }}><MathText text={s.text} /></span>}
      </div>
    );
    case "train":
      return (
        <div className="flex h-full flex-col items-center justify-center gap-[5cqh] pl-[22cqh] pr-[4cqh]">
          <CubeTrain a={s.a ?? 0} b={s.b ?? 0} ten={s.ten} u={(s.a ?? 0) + (s.b ?? 0) > 14 ? "7cqh" : "9cqh"} step={0.25} />
          {s.text && <Big p={p} delay={0.8 + ((s.a ?? 0) + (s.b ?? 0)) * 0.25}><MathText text={s.text} /></Big>}
        </div>
      );
    case "pict":
      return (
        <div className="flex h-full items-center justify-center pl-[22cqh] pr-[3cqh]">
          {s.chart && <div className="kv-pop origin-center" style={{ transform: "scale(1.3)" }}><Chart c={s.chart} delay={0.6} /></div>}
        </div>
      );
    case "sort": {
      const so = s.sort;
      if (!so) return null;
      return (
        <div className="flex h-full flex-col items-center justify-center gap-[4cqh] pl-[22cqh] pr-[3cqh]">
          <div className="flex flex-wrap items-center justify-center gap-[2.5cqh]" dir="ltr">
            {so.sample && <><div className="kv-pop grid place-items-center rounded-[3cqh] bg-[#fff6d6] p-[2cqh]" style={{ boxShadow: "0 0 0 .8cqh #ffd23f" }}><ItemView it={so.sample} scale={1.5} /></div><span className="h-[22cqh] w-[1cqh] rounded bg-[#1d1b3a]" /></>}
            {so.items.map((it, k) => (
              <div key={k} className="kv-pop grid place-items-center rounded-[3cqh] bg-white/70 p-[2cqh]" style={{ ...d(0.3 + k * 0.25), ...(so.answer.includes(k) ? { outline: ".8cqh dashed #ff4f8b", outlineOffset: "-.4cqh", animation: `kv-pop .4s ease ${0.3 + k * 0.25}s both, kv-flash 1s ease ${2 + so.answer.indexOf(k) * 0.6}s both` } : {}) }}>
                <ItemView it={it} scale={1.5} />
              </div>
            ))}
          </div>
          {s.text && <Big p={p} delay={2.5 + so.answer.length * 0.6}><MathText text={s.text} /></Big>}
        </div>
      );
    }
    case "chart": {
      // 0-99 chart; `start` lights up, then each jump moves the light (e.g. +1, -1, +10, -10)
      let at = s.start ?? 0;
      const path = [at, ...(s.jumps ?? []).map((j) => (at += j))];
      return (
        <div className="flex h-full items-center justify-center gap-[4cqh] pl-[24cqh] pr-[3cqh]" dir="ltr">
          <div className="kv-pop grid grid-cols-10 gap-[.4cqh] rounded-[2cqh] p-[.6cqh]" style={{ background: p.ink, width: "64cqh" }}>
            {[...Array(100)].map((_, k) => {
              const step = path.indexOf(k);
              return (
                <span key={k} className={`num grid aspect-square place-items-center rounded-[.6cqh] text-[2.6cqh] font-bold ${step >= 0 ? "kv-flash" : ""}`}
                  style={{ background: step === 0 ? "#ffd23f" : step > 0 ? p.tiles[step % 4] : "#fff", color: step > 0 ? "#fff" : p.ink, ...(step >= 0 ? { animation: `kv-pop .6s ease ${0.6 + step * 1}s both` } : {}) }}>{k}</span>
              );
            })}
          </div>
          {s.text && <Big p={p} delay={0.8 + path.length}><MathText text={s.text} /></Big>}
        </div>
      );
    }
    case "col":
      return (
        <div className="flex h-full items-center justify-center gap-[5cqh] pl-[22cqh] pr-[3cqh]">
          <div className="kv-pop"><ColSum a={s.a ?? 0} b={s.b ?? 0} op={s.op ?? "+"} big /></div>
          {s.text && <Big p={p} delay={5.6}><MathText text={s.text} /></Big>}
        </div>
      );
    case "clock":
      return s.clock ? (
        <div className="flex h-full items-center justify-center gap-[5cqh] pl-[22cqh] pr-[3cqh]">
          <div className="kv-pop"><Clock h={s.clock.h} m={s.clock.m} digital={s.clock.digital} size={320} animate={0.9} /></div>
          {s.text && <span className="kv-pop kv-font rounded-[3cqh] px-[4cqh] text-[8cqh] font-extrabold text-white" style={{ background: p.hi, boxShadow: tileShadow, ...d(3.2) }}><MathText text={s.text} /></span>}
        </div>
      ) : null;
    case "frac":
      return s.frac ? (
        <div className="flex h-full items-center justify-center gap-[5cqh] pl-[22cqh] pr-[3cqh]">
          <div className="kv-pop"><FracShape f={s.frac} size={300} delay={1} /></div>
          {s.text && <Big p={p} delay={1.6 + s.frac.shaded.length * 0.4}><MathText text={s.text} /></Big>}
        </div>
      ) : null;
    case "coins":
      return s.coins ? (
        <div className="flex h-full flex-col items-center justify-center gap-[4cqh] pl-[22cqh] pr-[3cqh]">
          <Coins coins={s.coins} size={s.coins.some((v) => v >= 100) ? 80 : 150} delay={0.5} />
          {s.text && <Say p={p} delay={0.8 + s.coins.length * 0.5}>{s.text}</Say>}
        </div>
      ) : null;
    case "measure":
      return s.measure ? (
        <div className="flex h-full flex-col items-center justify-center gap-[4cqh] pl-[22cqh] pr-[3cqh]">
          <MeasureView ms={s.measure} big delay={0.6} />
          {s.text && <span className="kv-pop kv-font rounded-[3cqh] px-[4cqh] text-[7cqh] font-extrabold text-white" style={{ background: p.hi, boxShadow: tileShadow, ...d(2.8) }}><MathText text={s.text} /></span>}
        </div>
      ) : null;
    case "shapes":
      return (
        <div className="flex h-full flex-col items-center justify-center gap-[4cqh] pl-[22cqh] pr-[3cqh]">
          <div className="flex flex-wrap items-center justify-center gap-[3cqh]" dir="ltr">
            {(s.row ?? []).map((it, k) => (
              <div key={k} className="kv-pop grid place-items-center rounded-[3cqh] bg-white/75 p-[2cqh]" style={{ ...d(0.4 + k * 0.35), ...(it.e === "❓" ? { outline: ".7cqh dashed #ffd23f" } : {}) }}><ItemView it={it} scale={1.9} /></div>
            ))}
          </div>
          {s.text && (/^[^\u0600-\u06ff]*\d\/\d[^\u0600-\u06ff]*$/.test(s.text) ? <Big p={p} delay={0.8 + (s.row?.length ?? 0) * 0.35}><MathText text={s.text} /></Big>   /* a fraction of the set (no words): big */
            : <span className="kv-pop kv-font rounded-[3cqh] px-[4cqh] text-[7.5cqh] font-extrabold text-white" style={{ background: p.hi, boxShadow: tileShadow, ...d(0.8 + (s.row?.length ?? 0) * 0.35) }}><MathText text={s.text} /></span>)}
        </div>
      );
    case "arr":
      return s.arr ? (
        <div className="flex h-full flex-col items-center justify-center gap-[4cqh] pl-[22cqh] pr-[3cqh]">
          <ArrayView a={s.arr} big delay={0.5} />
          {s.text && <Say p={p} delay={0.8 + (s.arr.R ? s.arr.r * s.arr.c * 0.1 : s.arr.r * 0.6)}>{s.text}</Say>}
        </div>
      ) : null;
    case "share":
      return s.share ? (
        <div className="flex h-full flex-col items-center justify-center gap-[4cqh] pl-[22cqh] pr-[3cqh]">
          <ShareView {...s.share} big delay={0.5} />
          {s.text && <Say p={p} delay={0.8 + s.share.total * 0.3}>{s.text}</Say>}
        </div>
      ) : null;
    case "ruler":
      return s.ruler ? (
        <div className="flex h-full flex-col items-center justify-center gap-[4cqh] pl-[22cqh] pr-[3cqh]">
          <RulerView {...s.ruler} big delay={0.6} />
          {s.text && <Say p={p} delay={2}>{s.text}</Say>}
        </div>
      ) : null;
    case "pv": case "col3": case "round": case "tally": case "pl": case "geo": case "ang": {
      const pic = s.kind === "pv" && s.pv !== undefined ? (s.pv >= 1000 ? <PV4View n={s.pv} big delay={0.6} /> : <PVView n={s.pv} big delay={0.6} />)
        : s.kind === "col3" && s.col3 ? (big4(s.col3.a, s.col3.b, s.col3.op) ? <Col4View {...s.col3} big delay={0.8} /> : <Col3View {...s.col3} big delay={0.8} />)
        : s.kind === "geo" && s.geo ? <GeoView k={s.geo} big delay={0.6} />
        : s.kind === "ang" && s.ang !== undefined ? <AngleView deg={s.ang} big delay={0.6} />
        : s.kind === "round" && s.round ? <RoundView n={s.round.n} to={s.round.to} big delay={0.6} />
        : s.kind === "tally" && s.tally ? <TallyView t={s.tally} big delay={0.6} />
        : s.kind === "pl" && s.pl ? <PLineView {...s.pl} big delay={1.2} /> : null;
      const late = s.kind === "col3" ? (big4(s.col3!.a, s.col3!.b, s.col3!.op) ? 9.7 : 7.5) : s.kind === "geo" || s.kind === "ang" ? 2 : s.kind === "round" ? 3.4 : s.kind === "pv" ? 1.5 + ((s.pv ?? 0) % 10 + Math.floor((s.pv ?? 0) / 10) % 10 + Math.floor((s.pv ?? 0) / 100) % 10 + Math.floor((s.pv ?? 0) / 1000)) * 0.25 : 1 + (s.tally?.rows.reduce((a, r) => a + r.n, 0) ?? 0) * 0.25;
      return pic ? (
        <div className="flex h-full flex-col items-center justify-center gap-[4cqh] pl-[22cqh] pr-[3cqh]">
          <div className="kv-pop">{pic}</div>
          {s.text && <Say p={p} delay={late}>{s.text}</Say>}
        </div>
      ) : null;
    }
    case "fbars": case "dgrid": case "dots": case "spin": case "conv": case "seq": case "io": {
      const pic = s.kind === "fbars" && s.fbars ? <FBarsView f={s.fbars} big delay={0.6} />
        : s.kind === "dgrid" && s.dgrid ? <DecGridView n={s.dgrid.n} of={s.dgrid.of} big delay={0.6} />
        : s.kind === "dots" && s.dots ? <DotsView g={s.dots} big delay={0.6} />
        : s.kind === "spin" && s.spin ? <SpinView s={s.spin} big delay={0.4} />
        : s.kind === "conv" && s.conv ? <ConvView c={s.conv} big delay={0.5} />
        : s.kind === "seq" && s.seq ? <SeqView s={s.seq} big delay={0.5} />
        : s.kind === "io" && s.io ? <IOView io={s.io} big delay={0.5} /> : null;
      const late = s.kind === "dgrid" ? 1.6 + Math.min(s.dgrid?.n ?? 0, 100) * 0.03 : s.kind === "seq" ? 1 + (s.seq?.seq.length ?? 0) * 0.7 : s.kind === "io" ? 1.4 + (s.io?.rows.length ?? 0) * 0.8 : 2.4;
      return pic ? (
        <div className={`flex h-full items-center justify-center gap-[4cqh] pl-[22cqh] pr-[3cqh] ${s.kind === "spin" ? "flex-row" : "flex-col"}`}>
          <div className="kv-pop">{pic}</div>
          {s.text && <Say p={p} delay={late}>{s.text}</Say>}
        </div>
      ) : null;
    }
    case "vmul": case "ldiv": case "grid": case "bars": case "venn": case "fline": case "cal": case "tbl": case "bag": {
      const pic = s.kind === "vmul" && s.vmul ? <VMulView a={s.vmul.a} b={s.vmul.b} big delay={0.8} />
        : s.kind === "ldiv" && s.ldiv ? <LongDivView a={s.ldiv.a} b={s.ldiv.b} big delay={0.8} />
        : s.kind === "grid" && s.grid ? <GridView g={s.grid} big delay={0.6} />
        : s.kind === "bars" && s.bars ? <BarsView g={s.bars} big delay={0.6} />
        : s.kind === "venn" && s.venn ? <VennView v={s.venn} big delay={0.8} />
        : s.kind === "fline" && s.fline ? <FLineView f={s.fline} big delay={0.5} />
        : s.kind === "cal" && s.cal ? <CalView c={s.cal} big delay={0.5} />
        : s.kind === "tbl" && s.tbl ? <TblView t={s.tbl} big delay={0.5} />
        : s.kind === "bag" && s.bag ? <BagView b={s.bag} big delay={0.5} /> : null;
      const late = s.kind === "vmul" ? 2 + String((s.vmul?.a ?? 0) * (s.vmul?.b ?? 0)).length * 1.4 : s.kind === "ldiv" ? 4 + String(s.ldiv?.a ?? 0).length * 2.2 : 2.6;
      return pic ? (
        <div className={`flex h-full items-center justify-center gap-[4cqh] pl-[22cqh] pr-[3cqh] ${s.kind === "vmul" || s.kind === "ldiv" ? "flex-row" : "flex-col"}`}>
          <div className="kv-pop">{pic}</div>
          {s.text && <Say p={p} delay={late}>{s.text}</Say>}
        </div>
      ) : null;
    }
    default: return null;
  }
}
