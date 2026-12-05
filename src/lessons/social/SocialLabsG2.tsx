"use client";
/* Grade 2 social-studies activities (shown through the "lab" step like the Grade 1 ones in SocialLabs.tsx):
 *   timeline  tap the cards from the oldest to the newest (or from the first step to the last); they land on a time line
 *   bank      a piggy bank: each day's pocket money is spent or saved until the ball can be bought
 *   saver     a house wasting water and electricity: find each waste and stop it
 *   world     a world map: tap the continents and the oceans, and find Jordan
 *   rooms     (English) a house with closed doors: open each room to find who is there and what they are doing
 * Every sentence an activity says is in the lesson JSON (s.msgs). */
import { useState, type ReactNode } from "react";
import { chime } from "../speak";
import type { SApi } from "./SocialLabs";
import { Relief, Shadow } from "./mapfx";
import "../kids-video.css";

const Btn = ({ on, off, onClick, children }: { on?: boolean; off?: boolean; onClick: () => void; children: ReactNode }) => (
  <button type="button" onClick={onClick} disabled={off}
    className={`rounded-2xl border-2 px-4 py-2.5 text-lg transition disabled:opacity-40 ${on ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>{children}</button>
);
const E = ({ x, y, s = 40, children }: { x: number; y: number; s?: number; children: string }) => (
  <text x={x} y={y} fontSize={s} textAnchor="middle" dominantBaseline="central">{children}</text>
);
const Tx = ({ x, y, s = 18, c = "#1f2937", w = 700, children }: { x: number; y: number; s?: number; c?: string; w?: number; children: ReactNode }) => (
  <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor="middle" dominantBaseline="central" style={{ fontFamily: "inherit" }}>{children}</text>
);

/* ------------------------------------------------------------------ timeline */
function TimelineLab(a: SApi) {
  const items = a.items ?? [], n = items.length;
  const ends = a.bins ?? [{ id: "old", t: "قديماً", e: "⏳" }, { id: "new", t: "حديثاً", e: "🚀" }];
  // a fixed shuffle (reversed, then turned by one) so the cards never start in the right order
  const [deck] = useState(() => { const r = [...items].reverse(); return [...r.slice(1), r[0]]; });
  const [k, setK] = useState(0), [bad, setBad] = useState<string | null>(null);
  const tap = (id: string) => {
    if (items[k]?.id !== id) { chime(false); setBad(id); a.say("no"); setTimeout(() => setBad(null), 600); return; }
    chime(true); a.say(id); const nk = k + 1; setK(nk);
    if (nk === n) { a.mark("order"); setTimeout(() => a.say("done"), 2600); }
  };
  const W = 640, gap = (W - 190) / Math.max(1, n - 1);
  return (<>
    <svg viewBox={`0 0 ${W} 210`} className="w-full select-none rounded-2xl" style={{ background: "#fff7e8" }}>
      <line x1={W - 50} y1={120} x2={50} y2={120} stroke="#8a6d3b" strokeWidth="6" strokeLinecap="round" />
      <polygon points="36,120 58,108 58,132" fill="#8a6d3b" />
      <Tx x={W - 50} y={190} s={17} c="#8a6d3b">{`${ends[0].e} ${ends[0].t}`}</Tx>
      <Tx x={60} y={190} s={17} c="#8a6d3b">{`${ends[1].t} ${ends[1].e}`}</Tx>
      {items.map((it, i) => { const x = W - 95 - i * gap; return (
        <g key={it.id}>
          <circle cx={x} cy={120} r="9" fill={i < k ? "#2a9d8f" : "#e5d5b5"} />
          {i < k ? <g><circle cx={x} cy={62} r="34" fill="#fff" stroke="#2a9d8f" strokeWidth="3" /><E x={x} y={62} s={36}>{it.e}</E>
            <Tx x={x} y={150} s={n > 5 ? 13 : 15}>{it.t}</Tx></g>
            : <Tx x={x} y={62} s={30} c="#cbb994">{String(i + 1)}</Tx>}
        </g>); })}
    </svg>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {deck.filter((it) => items.findIndex((x) => x.id === it.id) >= k).map((it) => (
        <button key={it.id} type="button" onClick={() => tap(it.id)}
          className={`rounded-2xl border-2 px-3 py-2 text-lg transition ${bad === it.id ? "animate-pulse border-[#ef476f] bg-[#ffe3ea]" : "border-line bg-white hover:border-ink"}`}>
          <span className="text-2xl">{it.e}</span> {it.t}
        </button>))}
    </div>
    <p className="mt-3 text-center text-slate">{k < n ? `ألمسُ البطاقةَ التي تأتي ${k === 0 ? "أوّلاً" : "بعدَها"}.` : "أحسنت! اكتملَ خطُّ الزمن."}</p>
  </>);
}

/* ------------------------------------------------------------------ bank (piggy bank) */
const PRICE = 3;
function BankLab(a: SApi) {
  const [box, setBox] = useState(0), [day, setDay] = useState(1), [sweets, setSweets] = useState(0), [ball, setBall] = useState(false);
  const save = () => { chime(true); const b = box + 1; setBox(b); setDay(day + 1); a.mark("save"); if (b >= PRICE) { a.mark("goal"); a.say("goal"); } else a.say("save"); };
  const spend = () => { setSweets(sweets + 1); setDay(day + 1); a.say("spend"); };
  const buy = () => { if (box < PRICE) { chime(false); a.say("short"); return; } chime(true); setBox(box - PRICE); setBall(true); a.mark("buy"); a.say("buy"); };
  return (<>
    <svg viewBox="0 0 640 280" className="w-full select-none rounded-2xl" style={{ background: "#eef7ff" }}>
      <Tx x={520} y={34} s={20}>{`اليومُ ${day}`}</Tx>
      <E x={520} y={110} s={70}>🧒</E>
      <Tx x={520} y={176} s={15} c="#64748b">مصروفي: دينارٌ واحد</Tx>
      {/* the piggy bank with its coins */}
      <E x={320} y={120} s={130}>🐷</E>
      <rect x={265} y={205} width="110" height="34" rx="17" fill="#fff" stroke="#e0a878" strokeWidth="2" />
      <Tx x={320} y={222} s={17}>{`في الحصّالة: ${box}`}</Tx>
      {Array.from({ length: Math.min(box, 8) }, (_, i) => (
        <g key={i}><circle cx={216 + i * 30} cy={40} r="13" fill="#f4c430" stroke="#b8860b" strokeWidth="2" /><Tx x={216 + i * 30} y={40} s={11} c="#7a5c00">1</Tx></g>))}
      {/* the goal */}
      <rect x={40} y={60} width="150" height="150" rx="22" fill="#fff" stroke={ball ? "#2a9d8f" : "#cbd5e1"} strokeWidth="3" />
      <E x={115} y={115} s={64}>⚽</E>
      <Tx x={115} y={178} s={16}>{`ثمنُها ${PRICE} دنانير`}</Tx>
      {ball && <Tx x={115} y={236} s={20} c="#2a9d8f" w={800}>اشتريتُها! 🎉</Tx>}
      {sweets > 0 && <Tx x={320} y={262} s={14} c="#c2185b">{`🍭 × ${sweets}`}</Tx>}
    </svg>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Btn onClick={save} off={ball}>🐷 أدّخرُ دينارَ اليوم</Btn>
      <Btn onClick={spend} off={ball}>🍭 أشتري به حلوى</Btn>
      <Btn onClick={buy} off={ball} on={box >= PRICE && !ball}>⚽ أشتري الكرة</Btn>
    </div>
  </>);
}

/* ------------------------------------------------------------------ saver (rationalising consumption) */
const WASTE: Record<string, { x: number; y: number; on: string; off: string; t: string }> = {
  tap: { x: 120, y: 205, on: "🚰", off: "🚰", t: "صنبورٌ مفتوح" }, light: { x: 300, y: 62, on: "💡", off: "💡", t: "مصباحٌ مضاءٌ في النهار" },
  fridge: { x: 520, y: 190, on: "🧊", off: "🧊", t: "بابُ الثلّاجةِ مفتوح" }, charger: { x: 320, y: 168, on: "🔌", off: "🔌", t: "شاحنٌ في المأخذ" },
  pc: { x: 470, y: 70, on: "🖥️", off: "🖥️", t: "حاسوبٌ يعملُ ولا أحدَ أمامه" },
};
function SaverLab(a: SApi) {
  const keys = Object.keys(WASTE).filter((k) => a.has(k));
  const [fixed, setFixed] = useState<Set<string>>(new Set());
  const fix = (k: string) => { if (fixed.has(k)) return; chime(true); setFixed(new Set(fixed).add(k)); a.mark(k); a.say(k); };
  const left = keys.length - fixed.size;
  return (<>
    <svg viewBox="0 0 640 300" className="w-full select-none rounded-2xl" style={{ background: "#fdf6ec" }}>
      {/* the room */}
      <rect x={20} y={20} width="600" height="260" rx="18" fill="#fff8f0" stroke="#e0c9a6" strokeWidth="3" />
      <rect x={60} y={40} width="110" height="80" rx="8" fill="#bfe3ff" stroke="#8a6d3b" strokeWidth="3" /><E x={115} y={80} s={36}>☀️</E>
      <rect x={20} y={250} width="600" height="30" fill="#e8d5b5" />
      {keys.map((k) => { const w = WASTE[k], on = !fixed.has(k); return (
        <g key={k} onClick={() => fix(k)} style={{ cursor: "pointer" }}>
          <circle cx={w.x} cy={w.y} r="40" fill={on ? "#ffe3ea" : "#e6f8ec"} stroke={on ? "#ef476f" : "#2a9d8f"} strokeWidth="3" strokeDasharray={on ? "6 5" : undefined} />
          <E x={w.x} y={w.y} s={42}>{w.on}</E>
          {on && k === "tap" && <g>{[0, 1, 2].map((i) => <circle key={i} cx={w.x + 8} cy={w.y + 32 + i * 9} r="3.5" fill="#4cc9f0" />)}</g>}
          {on && k === "light" && <circle cx={w.x} cy={w.y} r="56" fill="#ffe066" opacity=".35" />}
          {!on && <Tx x={w.x + 30} y={w.y - 30} s={22} c="#2a9d8f">✓</Tx>}
        </g>); })}
      {/* the waste meter */}
      <rect x={200} y={262} width="240" height="14" rx="7" fill="#e5e7eb" />
      <rect x={200} y={262} width={keys.length ? (240 * left) / keys.length : 0} height="14" rx="7" fill={left ? "#ef476f" : "#2a9d8f"} />
      <Tx x={320} y={244} s={14} c="#64748b">{left ? "مقياسُ الهدر" : "لا هدرَ في بيتنا! 🌟"}</Tx>
    </svg>
    <p className="mt-3 text-center text-slate">ألمسُ كلَّ شيءٍ يُهدرُ الماءَ أو الكهرباءَ لأوقفَه.</p>
  </>);
}

/* ------------------------------------------------------------------ world map */
const WP = (lon: number, lat: number) => [((lon + 180) * 640) / 360, ((84 - lat) * 330) / 168] as const;
const poly = (pts: [number, number][]) => pts.map(([lo, la]) => WP(lo, la).join(",")).join(" ");
const LANDS: Record<string, { c: string; t: string; at: [number, number]; pts: [number, number][][] }> = {
  asia: { c: "#e63946", t: "آسيا", at: [95, 50], pts: [[[28, 41], [40, 42], [48, 45], [60, 50], [60, 60], [50, 68], [70, 73], [100, 78], [140, 72], [179, 68], [170, 60], [160, 58], [140, 50], [135, 35], [122, 30], [120, 22], [108, 20], [105, 10], [100, 13], [98, 8], [92, 20], [80, 15], [77, 8], [72, 20], [66, 25], [57, 25], [52, 24], [56, 17], [44, 12], [35, 28], [35, 33], [36, 36]]] },
  europe: { c: "#4361ee", t: "أوروبّا", at: [22, 54], pts: [[[-10, 36], [-9, 43], [-2, 44], [-5, 48], [5, 53], [8, 57], [5, 62], [15, 69], [28, 71], [40, 67], [50, 68], [60, 60], [60, 50], [48, 45], [40, 42], [28, 41], [25, 36], [15, 38], [12, 44], [3, 42]]] },
  africa: { c: "#f4a261", t: "أفريقيا", at: [20, 5], pts: [[[-17, 15], [-17, 21], [-10, 30], [-6, 36], [10, 37], [20, 32], [32, 31], [35, 28], [43, 12], [51, 12], [42, 0], [40, -15], [33, -26], [20, -35], [18, -30], [12, -17], [13, -5], [9, 4], [-8, 4], [-15, 10]]] },
  namerica: { c: "#2a9d8f", t: "أمريكا الشماليّة", at: [-100, 48], pts: [[[-168, 66], [-140, 70], [-95, 72], [-80, 63], [-60, 55], [-52, 47], [-70, 42], [-81, 30], [-82, 25], [-97, 26], [-97, 19], [-87, 15], [-78, 8], [-85, 12], [-105, 20], [-117, 32], [-124, 40], [-125, 49], [-135, 57], [-150, 60], [-165, 60]], [[-55, 60], [-20, 70], [-25, 82], [-60, 82], [-73, 77]]] },
  samerica: { c: "#8ac926", t: "أمريكا الجنوبيّة", at: [-60, -15], pts: [[[-78, 8], [-60, 10], [-50, 0], [-35, -6], [-40, -22], [-48, -28], [-58, -38], [-65, -55], [-72, -50], [-73, -38], [-70, -18], [-81, -6], [-80, 1]]] },
  australia: { c: "#9b5de5", t: "أستراليا", at: [134, -25], pts: [[[114, -22], [113, -30], [116, -35], [130, -32], [138, -35], [147, -38], [153, -28], [145, -15], [142, -11], [136, -12], [130, -12], [122, -17]]] },
  antarctica: { c: "#dbe7f0", t: "القارّةُ القطبيّةُ الجنوبيّة", at: [0, -76], pts: [[[-180, -70], [-120, -73], [-60, -64], [0, -70], [60, -67], [120, -66], [180, -70], [180, -84], [-180, -84]]] },
};
const SEAS: Record<string, { t: string; at: [number, number] }> = {
  pacific: { t: "المحيطُ الهادي", at: [-140, 5] }, atlantic: { t: "المحيطُ الأطلسيّ", at: [-35, 22] }, indian: { t: "المحيطُ الهنديّ", at: [78, -22] },
  arctic: { t: "المحيطُ المتجمّدُ الشماليّ", at: [40, 79] }, southern: { t: "المحيطُ المتجمّدُ الجنوبيّ", at: [-60, -58] },
};
function WorldLab(a: SApi) {
  const [on, setOn] = useState<string | null>(null);
  const go = (k: string) => { if (!a.has(k)) return; setOn(k); a.say(k); a.mark(k); };
  const [jx, jy] = WP(36, 31);
  return (<>
    <svg viewBox="0 0 640 330" className="w-full select-none rounded-2xl">
      <defs>
        <radialGradient id="wdocean" cx=".5" cy=".45" r=".75"><stop offset="0" stopColor="#3d8fc9" /><stop offset="1" stopColor="#14466f" /></radialGradient>
        <Relief id="wdrel" scale={1.2} freq={0.03} /><Shadow id="wdsh" o={0.35} d={2.5} />
      </defs>
      <rect width="640" height="330" fill="url(#wdocean)" />
      {[-60, -30, 0, 30, 60].map((la) => { const y = WP(0, la)[1]; return <line key={la} x1="0" x2="640" y1={y} y2={y} stroke="#cfe8f7" strokeOpacity={la ? 0.15 : 0.35} strokeDasharray={la ? "2 5" : "6 4"} />; })}
      {[-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150].map((lo) => { const x = WP(lo, 0)[0]; return <line key={lo} y1="0" y2="330" x1={x} x2={x} stroke="#cfe8f7" strokeOpacity=".12" strokeDasharray="2 5" />; })}
      {Object.values(LANDS).flatMap((l, j) => l.pts.map((p, i) => <polygon key={`s${j}-${i}`} points={poly(p)} fill="none" stroke="#8fd0f2" strokeOpacity=".35" strokeWidth="7" strokeLinejoin="round" />))}
      {Object.entries(SEAS).map(([k, s]) => { const [x, y] = WP(...s.at); const has = a.has(k), done = a.done.has(k) || on === k; return (
        <g key={k} onClick={() => go(k)} style={{ cursor: has ? "pointer" : undefined }}>
          {has && !done && <circle cx={x} cy={y} r="8" fill="none" stroke="#fff" strokeWidth="2" className="kv-w-ripple" />}
          {has && <circle cx={x} cy={y} r={on === k ? 14 : 9} fill={done ? "#ffffff" : "#ffffff55"} stroke="#fff" strokeWidth="2" />}
          {has && done && <path d={`M${x - 6} ${y} q3 -3 6 0 t6 0`} fill="none" stroke="#1f6fb0" strokeWidth="2" />}
          <circle cx={x} cy={y} r="22" fill="transparent" />
        </g>); })}
      {Object.entries(LANDS).map(([k, l]) => (
        <g key={k} onClick={() => go(k)} style={{ cursor: a.has(k) ? "pointer" : undefined }} filter="url(#wdsh)">
          <g filter="url(#wdrel)">{l.pts.map((p, i) => <polygon key={i} points={poly(p)} fill={a.done.has(k) || on === k || !a.has(k) ? l.c : "#e2d8c0"} strokeLinejoin="round" />)}</g>
          {l.pts.map((p, i) => <polygon key={`o${i}`} points={poly(p)} fill="none" stroke={on === k ? "#fff" : "#00000033"} strokeWidth={on === k ? 3 : 1} strokeLinejoin="round" />)}
        </g>))}
      {a.has("jordan") && <g onClick={() => go("jordan")} style={{ cursor: "pointer" }}>
        {on === "jordan" && <circle cx={jx} cy={jy} r="10" fill="none" stroke="#ce1126" strokeWidth="2" className="kv-w-ripple" />}
        <g transform={`translate(${jx} ${jy})`}><path d="M0 0 C-3 -6 -9 -9 -9 -15 a9 9 0 1 1 18 0 C9 -9 3 -6 0 0Z" fill="#ce1126" stroke="#fff" strokeWidth="2" /><circle cx="0" cy="-15" r="3.5" fill="#fff" /></g>
      </g>}
      {on && (() => { const s = on === "jordan" ? { t: "وطني الأردنّ في قارّة آسيا", at: [36, 31] as [number, number] } : LANDS[on] ?? SEAS[on]; const [x, y] = WP(...s.at); const w = s.t.length * 9 + 30;
        const cx = Math.min(Math.max(x, w / 2 + 6), 634 - w / 2), cy = on === "jordan" ? y - 36 : y;
        return <g pointerEvents="none"><rect x={cx - w / 2} y={cy - 17} width={w} height="34" rx="17" fill="#fff" stroke="#1f2937" strokeWidth="2" /><Tx x={cx} y={cy} s={16}>{s.t}</Tx></g>; })()}
    </svg>
    <p className="mt-3 text-center text-slate">{a.has("pacific") ? "ألمسُ كلَّ علامةِ ❔ في الماءِ لأتعرّفَ إلى المحيط." : "ألمسُ كلَّ قارّةٍ لأتعرّفَ إلى اسمِها، ثمّ أجدُ وطني الأردنّ."}</p>
  </>);
}

/* ------------------------------------------------------------------ rooms (English: Where's mum? She's in the kitchen.) */
const ROOM_BG: Record<string, string> = { kitchen: "#ffe8cc", bedroom: "#e7dcff", bathroom: "#d7f3ff", "living room": "#ffe3ea", garden: "#d9f7d0", garage: "#e5e7eb", hall: "#fff3c4", balcony: "#d0f0ec" };
function RoomsLab(a: SApi) {
  const rooms = a.items ?? [];
  const [open, setOpen] = useState<Set<string>>(new Set()), [on, setOn] = useState<string | null>(null);
  const tap = (id: string) => { chime(true); setOpen(new Set(open).add(id)); setOn(id); a.say(id); a.mark(id); };
  const cols = 3, w = 600 / cols, rows = Math.ceil(rooms.length / cols), h = 120;
  return (<>
    <svg viewBox={`0 0 640 ${70 + rows * h}`} className="w-full select-none rounded-2xl" style={{ background: "#bde0fe" }}>
      <polygon points={`20,70 320,8 620,70`} fill="#e76f51" stroke="#9c3d26" strokeWidth="4" />
      {rooms.map((r, i) => { const x = 20 + (i % cols) * w, y = 70 + Math.floor(i / cols) * h, o = open.has(r.id); return (
        <g key={r.id} onClick={() => tap(r.id)} style={{ cursor: "pointer" }}>
          <rect x={x} y={y} width={w} height={h} fill={ROOM_BG[r.t] ?? "#fff7e8"} stroke="#8a6d3b" strokeWidth="4" />
          <Tx x={x + w / 2} y={y + 18} s={16} c="#4b3a1a">{r.t}</Tx>
          {o ? <E x={x + w / 2} y={y + 72} s={50}>{r.e}</E>
            : <g><rect x={x + w / 2 - 28} y={y + 36} width="56" height="80" rx="6" fill="#a0522d" stroke="#5c2e12" strokeWidth="3" /><circle cx={x + w / 2 + 16} cy={y + 78} r="5" fill="#ffd166" /></g>}
          {on === r.id && <rect x={x + 3} y={y + 3} width={w - 6} height={h - 6} fill="none" stroke="#ffd166" strokeWidth="6" />}
        </g>); })}
    </svg>
    <p className="mt-3 text-center text-slate" dir="ltr">Tap a door. Who&apos;s in the room?</p>
  </>);
}

export const G2_SOCIAL: Record<string, (a: SApi) => ReactNode> = {
  timeline: (a) => <TimelineLab {...a} />, bank: (a) => <BankLab {...a} />, saver: (a) => <SaverLab {...a} />, world: (a) => <WorldLab {...a} />,
  rooms: (a) => <RoomsLab {...a} />,
};
