"use client";
/* Grade 3 social-studies activities (shown through the "lab" step like the ones in SocialLabs.tsx):
 *   shop       the smart shopper: ten dinars, buy the necessary goods first, leave the rest, and save what is left
 *   landforms  a landscape: tap the mountain, plateau, plain, valley, desert, ocean, sea, river, lake and spring
 *   eco        the environment guard: find each harmful behaviour and change it into a helpful one
 *   rose8      the eight directions: put each picture in its direction around the compass rose
 *   mapkit     a map of Jordan: find its five parts (title, direction arrow, key, scale, frame)
 *   sites      a map of Jordan: tap each antiquity to learn where it is
 *   place      (English) a living room: read each sentence and put the thing in front of / behind / next to the sofa, or between the bookcases
 * Every sentence an activity says is in the lesson JSON (s.msgs). */
import { useState, type ReactNode } from "react";
import { chime } from "../speak";
import type { SApi } from "./SocialLabs";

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

/* ------------------------------------------------------------------ shop: the smart shopper */
const GOODS: Record<string, { e: string; t: string; p: number; need: boolean }> = {
  bread: { e: "🍞", t: "خبز", p: 1, need: true }, milk: { e: "🥛", t: "حليب", p: 1, need: true }, veg: { e: "🥕", t: "خضار", p: 2, need: true },
  medicine: { e: "💊", t: "دواء", p: 2, need: true }, notebook: { e: "📓", t: "دفتر", p: 1, need: true },
  toy: { e: "🧸", t: "دمية جديدة", p: 3, need: false }, candy: { e: "🍭", t: "حلوى كثيرة", p: 1, need: false }, game: { e: "🎮", t: "لعبة إلكترونيّة", p: 5, need: false },
};
const PURSE = 10;
function ShopLab(a: SApi) {
  const keys = Object.keys(GOODS).filter((k) => a.has(k));
  const needs = keys.filter((k) => GOODS[k].need);
  const [cart, setCart] = useState<string[]>([]), [bad, setBad] = useState<string | null>(null), [saved, setSaved] = useState(false);
  const spent = cart.reduce((s, k) => s + GOODS[k].p, 0), left = PURSE - spent, full = needs.every((k) => cart.includes(k));
  const buy = (k: string) => {
    if (cart.includes(k) || saved) return;
    if (!GOODS[k].need) { chime(false); setBad(k); a.say(k); setTimeout(() => setBad(null), 700); return; }
    chime(true); const c = [...cart, k]; setCart(c); a.say(k);
    if (needs.every((n) => c.includes(n))) { a.mark("need"); }
  };
  const save = () => { if (!full || saved) return; chime(true); setSaved(true); a.mark("save"); a.say("save"); };
  return (<>
    <svg viewBox="0 0 640 260" className="w-full select-none rounded-2xl" style={{ background: "#fff7e8" }}>
      <rect x="20" y="20" width="600" height="60" rx="14" fill="#2a9d8f" /><Tx x={320} y={50} s={26} c="#fff">🛒 سوقُ الحيّ</Tx>
      {/* the purse */}
      <g transform="translate(110 160)">
        <rect x="-80" y="-55" width="160" height="110" rx="20" fill="#fff" stroke="#8a6d3b" strokeWidth="3" />
        <Tx x={0} y={-30} s={16} c="#8a6d3b">دخلُ الأسرة</Tx>
        <Tx x={0} y={8} s={34} c={left < 3 ? "#ef476f" : "#1f2937"} w={800}>{`${saved ? 0 : left} دنانير`}</Tx>
        <Tx x={0} y={40} s={14} c="#64748b">{`من ${PURSE} دنانير`}</Tx>
      </g>
      {/* the basket */}
      <g transform="translate(330 160)">
        <path d="M-95 -30 L95 -30 L75 60 L-75 60 Z" fill="#f4a261" stroke="#9c5a1c" strokeWidth="3" />
        <path d="M-70 -30 Q0 -95 70 -30" fill="none" stroke="#9c5a1c" strokeWidth="6" />
        {cart.map((k, i) => <E key={k} x={-60 + (i % 5) * 30} y={i < 5 ? 0 : 32} s={28}>{GOODS[k].e}</E>)}
      </g>
      {/* the piggy bank */}
      <g transform="translate(540 160)" onClick={save} style={{ cursor: full && !saved ? "pointer" : undefined }}>
        <circle r="56" fill={saved ? "#e6f8ec" : full ? "#fff3c4" : "#f3f4f6"} stroke={full ? "#e9c46a" : "#d1d5db"} strokeWidth="4" strokeDasharray={full && !saved ? "8 6" : undefined} />
        <E x={0} y={-8} s={52}>🐷</E>
        <Tx x={0} y={36} s={14} c="#8a6d3b">{saved ? `ادّخرتُ ${left} دنانير` : "الحصّالة"}</Tx>
      </g>
    </svg>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {keys.map((k) => { const g = GOODS[k], inn = cart.includes(k); return (
        <button key={k} type="button" onClick={() => buy(k)} disabled={inn || saved}
          className={`rounded-2xl border-2 px-3 py-2 text-lg transition disabled:opacity-50 ${bad === k ? "animate-pulse border-[#ef476f] bg-[#ffe3ea]" : inn ? "border-ok bg-ok/10" : "border-line bg-white hover:border-ink"}`}>
          <span className="text-2xl">{g.e}</span> {g.t} <span className="text-sm text-slate">({g.p} {g.p > 2 ? "دنانير" : g.p === 2 ? "ديناران" : "دينار"})</span>
        </button>); })}
    </div>
    <p className="mt-3 text-center text-slate">{full ? (saved ? "أحسنت! أنتَ مستهلكٌ ذكيّ." : "اشتريتَ ما تحتاجُه. ألمسِ الحصّالةَ لتدّخرَ الباقي.") : "أشتري السلعَ الضروريّةَ أوّلاً، وأؤجّلُ غيرَ الضروريّة."}</p>
  </>);
}

/* ------------------------------------------------------------------ landforms: a landscape of land and water */
const FORMS: Record<string, string> = {
  mountain: "⛰️ جبل", plateau: "🟫 هضبة", plain: "🌾 سهل", valley: "🏞️ وادٍ", desert: "🏜️ صحراء",
  ocean: "🌐 محيط", sea: "🌊 بحر", river: "〰️ نهر", lake: "💧 بحيرة", spring: "⛲ نبع",
};
function LandformsLab(a: SApi) {
  const keys = Object.keys(FORMS).filter((k) => a.has(k));
  const [on, setOn] = useState<string | null>(null);
  const pick = (k: string) => { if (!a.has(k)) return; setOn(k); a.mark(k); a.say(k); };
  const g = (k: string) => ({ onClick: () => pick(k), style: { cursor: "pointer", opacity: on === null || on === k ? 1 : 0.35, transition: "opacity .3s" } });
  return (<>
    <svg viewBox="0 0 640 340" className="w-full select-none rounded-2xl" style={{ background: "#cfe8ff" }}>
      <E x={590} y={40} s={40}>☀️</E>
      {/* ground */}
      <path d="M150 200 L640 200 L640 340 L230 340 Z" fill="#a3d977" />
      <g {...g("ocean")}><path d="M0 170 L170 190 L230 340 L0 340 Z" fill="#1d4ed8" />
        {[0, 1, 2].map((i) => <path key={i} d={`M${20 + i * 50} ${250 + i * 25} q12 -7 24 0`} fill="none" stroke="#93c5fd" strokeWidth="3" />)}</g>
      <g {...g("sea")}><path d="M170 190 Q230 230 250 280 Q260 320 300 340 L230 340 Z" fill="#3b82f6" /></g>
      <g {...g("mountain")}><path d="M150 205 L215 60 L280 205 Z" fill="#8d8a85" /><path d="M200 94 L215 60 L230 94 Z" fill="#fff" />
        <path d="M240 205 L285 100 L330 205 Z" fill="#a8a29e" /></g>
      <g {...g("valley")}><path d="M300 205 L320 245 L345 245 L365 205 Z" fill="#4d7c0f" /></g>
      <path d="M340 205 L380 120 L400 205 Z" fill="#a8a29e" />
      <g {...g("plateau")}><path d="M395 205 L415 125 L505 125 L525 205 Z" fill="#b45309" /><rect x="415" y="122" width="90" height="6" fill="#d97706" /></g>
      <g {...g("plain")}><rect x="330" y="250" width="160" height="50" rx="10" fill="#65a30d" />
        {[0, 1, 2, 3, 4].map((i) => <E key={i} x={350 + i * 30} y={275} s={18}>🌾</E>)}</g>
      <g {...g("desert")}><path d="M520 205 L640 205 L640 340 L500 340 Z" fill="#f4d58d" />
        <path d="M520 290 q30 -25 60 0 q30 -25 60 0" fill="none" stroke="#d4a64a" strokeWidth="4" /><E x={585} y={250} s={30}>🐪</E></g>
      <g {...g("river")}><path d="M300 215 C290 250 270 280 255 300" fill="none" stroke="#38bdf8" strokeWidth="10" strokeLinecap="round" /></g>
      <g {...g("spring")}><circle cx="300" cy="215" r="12" fill="#7dd3fc" stroke="#0284c7" strokeWidth="3" /><E x={300} y={196} s={18}>💧</E></g>
      <g {...g("lake")}><ellipse cx="430" cy="318" rx="55" ry="16" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="2" /></g>
      {on && <g pointerEvents="none"><rect x="20" y="16" width="150" height="40" rx="20" fill="#fff" stroke="#1f2937" strokeWidth="2" /><Tx x={95} y={36} s={20}>{FORMS[on]}</Tx></g>}
    </svg>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {keys.map((k) => <Btn key={k} on={on === k} onClick={() => pick(k)}>{a.done.has(k) ? "✓ " : ""}{FORMS[k]}</Btn>)}
    </div>
    <p className="mt-3 text-center text-slate">ألمسُ كلَّ معلمٍ في الصورة، أو اختر اسمَه.</p>
  </>);
}

/* ------------------------------------------------------------------ eco: the environment guard */
const HARM: Record<string, { x: number; y: number; bad: string; good: string; t: string }> = {
  smoke: { x: 90, y: 120, bad: "🏭", good: "🌞", t: "دخانُ المصانع" }, cars: { x: 220, y: 230, bad: "🚗", good: "🚲", t: "عوادمُ السيّارات" },
  litter: { x: 330, y: 260, bad: "🗑️", good: "♻️", t: "رميُ النفايات" }, fire: { x: 440, y: 150, bad: "🔥", good: "🌱", t: "حرقُ الغابات" },
  cut: { x: 540, y: 120, bad: "🪵", good: "🌳", t: "قطعُ الأشجار" }, graze: { x: 470, y: 250, bad: "🐐", good: "🌿", t: "الرعيُ الجائر" },
  hunt: { x: 300, y: 125, bad: "🏹", good: "🕊️", t: "الصيدُ الجائر" }, sea: { x: 90, y: 270, bad: "🛍️", good: "🐟", t: "تلوّثُ مياهِ البحر" },
};
function EcoLab(a: SApi) {
  const keys = Object.keys(HARM).filter((k) => a.has(k));
  const [fixed, setFixed] = useState<Set<string>>(new Set());
  const fix = (k: string) => { if (fixed.has(k)) return; chime(true); setFixed(new Set(fixed).add(k)); a.mark(k); a.say(k); };
  const f = keys.length ? fixed.size / keys.length : 0;
  const mix = (c1: number[], c2: number[]) => `rgb(${c1.map((v, i) => Math.round(v + (c2[i] - v) * f)).join(",")})`;
  return (<>
    <svg viewBox="0 0 640 320" className="w-full select-none rounded-2xl">
      <rect x="0" y="0" width="640" height="320" fill={mix([170, 170, 170], [150, 210, 255])} style={{ transition: "fill .7s" }} />
      <rect x="160" y="190" width="480" height="130" fill={mix([176, 140, 100], [120, 200, 90])} style={{ transition: "fill .7s" }} />
      <path d="M0 210 Q90 190 170 215 L170 320 L0 320 Z" fill={mix([80, 100, 110], [40, 130, 220])} style={{ transition: "fill .7s" }} />
      {keys.map((k) => { const h = HARM[k], ok = fixed.has(k); return (
        <g key={k} onClick={() => fix(k)} style={{ cursor: ok ? undefined : "pointer" }}>
          <circle cx={h.x} cy={h.y} r="38" fill={ok ? "#e6f8ec" : "#ffe3ea"} stroke={ok ? "#2a9d8f" : "#ef476f"} strokeWidth="3" strokeDasharray={ok ? undefined : "6 5"} />
          <E x={h.x} y={h.y} s={40}>{ok ? h.good : h.bad}</E>
          {!ok && (k === "smoke" || k === "cars") && [0, 1, 2].map((i) => <circle key={i} cx={h.x + 18 + i * 14} cy={h.y - 34 - i * 12} r={9 + i * 3} fill="#4b5563" opacity=".55" />)}
          {ok && <Tx x={h.x + 30} y={h.y - 30} s={22} c="#2a9d8f">✓</Tx>}
        </g>); })}
      <rect x="200" y="12" width="240" height="14" rx="7" fill="#e5e7eb" />
      <rect x="200" y="12" width={240 * f} height="14" rx="7" fill="#2a9d8f" style={{ transition: "width .5s" }} />
      <Tx x={320} y={40} s={14} c="#1f2937">{f === 1 ? "بيئتُنا نظيفةٌ وجميلة! 🌟" : "مقياسُ نظافةِ البيئة"}</Tx>
    </svg>
    <p className="mt-3 text-center text-slate">ألمسُ كلَّ سلوكٍ يضرُّ البيئة، لأحوّلَه إلى سلوكٍ إيجابيّ.</p>
  </>);
}

/* ------------------------------------------------------------------ rose8: the eight directions */
const DIRS: Record<string, [number, string]> = {
  n: [0, "الشَّمَالُ"], ne: [45, "الشَّمَالُ الشَّرْقِيُّ"], e: [90, "الشَّرْقُ"], se: [135, "الْجَنُوبُ الشَّرْقِيُّ"],
  s: [180, "الْجَنُوبُ"], sw: [225, "الْجَنُوبُ الْغَرْبِيُّ"], w: [270, "الْغَرْبُ"], nw: [315, "الشَّمَالُ الْغَرْبِيُّ"],
};
function Rose8({ x, y, r }: { x: number; y: number; r: number }) {
  const p = (a: number, d: number) => `${x + d * Math.sin(a)},${y - d * Math.cos(a)}`;
  return (<g>
    {[0, 1, 2, 3].map((i) => { const a = Math.PI / 4 + i * Math.PI / 2; return (<g key={`s${i}`}>
      <polygon points={`${p(a, r * 0.62)} ${p(a + 0.3, r * 0.16)} ${x},${y}`} fill="#2a9d8f" /><polygon points={`${p(a, r * 0.62)} ${p(a - 0.3, r * 0.16)} ${x},${y}`} fill="#7ccfc4" /></g>); })}
    {[0, 1, 2, 3].map((i) => { const a = i * Math.PI / 2; return (<g key={`m${i}`}>
      <polygon points={`${p(a, r)} ${p(a + 0.32, r * 0.2)} ${x},${y}`} fill={i === 0 ? "#e63946" : "#1f2937"} /><polygon points={`${p(a, r)} ${p(a - 0.32, r * 0.2)} ${x},${y}`} fill={i === 0 ? "#f28b94" : "#6b7280"} /></g>); })}
    <circle cx={x} cy={y} r={r * 0.08} fill="#fff" stroke="#1f2937" strokeWidth="2" /></g>);
}
function Rose8Lab(a: SApi) {
  const items = a.items ?? [];
  const [sel, setSel] = useState<string | null>(null), [put, setPut] = useState<Record<string, string>>({}), [bad, setBad] = useState<string | null>(null);
  const cx = 320, cy = 215, R = 165;
  const drop = (d: string) => {
    const it = items.find((i) => i.id === sel); if (!it) return;
    if (it.bin !== d) { chime(false); setBad(d); a.say("no"); setTimeout(() => setBad(null), 600); return; }
    chime(true); setPut((p) => ({ ...p, [d]: it.e })); setSel(null); a.say(it.id); a.mark(it.id);
  };
  const used = new Set(items.map((i) => i.bin));
  return (<>
    <svg viewBox="0 0 640 430" className="w-full select-none rounded-2xl" style={{ background: "#f3fbe9" }}>
      <Rose8 x={cx} y={cy} r={95} />
      {Object.entries(DIRS).map(([k, [deg, t]]) => { const ra = deg * Math.PI / 180, x = cx + R * Math.sin(ra) * 1.45, y = cy - R * Math.cos(ra) * 1.05, on = used.has(k); return (
        <g key={k} onClick={() => on && drop(k)} style={{ cursor: sel && on ? "pointer" : undefined }}>
          <rect x={x - 70} y={y - 30} width="140" height="60" rx="16" fill={bad === k ? "#ffe5ea" : put[k] ? "#e6f8ec" : "#fff"}
            stroke={sel && on && !put[k] ? "#1d6fa5" : "#9ad1d4"} strokeWidth="3" strokeDasharray={put[k] ? undefined : "7 5"} />
          {put[k] ? <E x={x} y={y - 6} s={28}>{put[k]}</E> : null}
          <Tx x={x} y={put[k] ? y + 18 : y} s={k.length > 1 ? 13 : 16} c="#c2185b">{t}</Tx>
        </g>); })}
    </svg>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {items.filter((i) => !a.done.has(i.id)).map((i) => <Btn key={i.id} on={sel === i.id} onClick={() => setSel(i.id)}><span className="text-2xl">{i.e}</span> {i.t}</Btn>)}
    </div>
    <p className="mt-3 text-center text-slate">أختارُ الصورة، ثمّ ألمسُ الجهةَ المناسبةَ لها.</p>
  </>);
}

/* ------------------------------------------------------------------ Jordan map (shared by mapkit and sites) */
const P = (lon: number, lat: number) => [150 + (lon - 34.8) * 92, 50 + (33.45 - lat) * 92] as const;
const JO: [number, number][] = [[35.57, 32.64], [35.8, 32.72], [36.1, 32.52], [36.48, 32.38], [36.84, 32.31], [38.79, 33.37], [39.29, 32.24], [37.0, 31.5],
  [38.0, 30.5], [37.67, 30.34], [37.5, 29.97], [36.75, 29.87], [36.5, 29.5], [36.07, 29.19], [34.96, 29.36], [35.0, 29.6], [35.33, 30.5], [35.42, 31.1], [35.55, 31.75], [35.55, 32.4]];
const JOPTS = JO.map(([lo, la]) => P(lo, la).join(",")).join(" ");
const CAPS: [number, number][] = [[35.85, 32.55], [35.9, 32.28], [36.21, 32.34], [35.75, 32.33], [35.73, 32.04], [36.09, 32.07], [35.93, 31.95], [35.79, 31.72], [35.7, 31.18], [35.6, 30.84], [35.73, 30.19], [35.0, 29.53]];

/* ------------------------------------------------------------------ mapkit: the five parts of a map */
const PARTS: Record<string, string> = { title: "عنوانُ الخريطة", arrow: "مؤشّرُ الاتّجاهات", key: "مفتاحُ الخريطة", scale: "مقياسُ الرسم", frame: "إطارُ الخريطة" };
function MapkitLab(a: SApi) {
  const keys = Object.keys(PARTS).filter((k) => a.has(k));
  const [on, setOn] = useState<string | null>(null);
  const pick = (k: string) => { if (!a.has(k)) return; setOn(k); a.mark(k); a.say(k); };
  const hl = (k: string) => (on === k ? { stroke: "#ef476f", strokeWidth: 5 } : { stroke: "transparent", strokeWidth: 0 });
  const hit = (k: string) => ({ onClick: () => pick(k), style: { cursor: "pointer" } });
  return (<>
    <svg viewBox="0 0 640 470" className="w-full select-none rounded-2xl" style={{ background: "#fff" }}>
      <g {...hit("frame")}><rect x="14" y="14" width="612" height="442" rx="6" fill="none" stroke={on === "frame" ? "#ef476f" : "#8a6d3b"} strokeWidth={on === "frame" ? 9 : 6} /></g>
      <rect x="30" y="64" width="580" height="376" fill="#eef7ff" />
      <g {...hit("title")}><rect x="150" y="22" width="340" height="38" rx="10" fill={on === "title" ? "#fff3c4" : "#fff"} {...hl("title")} />
        <Tx x={320} y={41} s={20} w={800}>خريطةُ المملكةِ الأردنيّةِ الهاشميّة</Tx></g>
      <polygon points={JOPTS} fill="#f6e7c1" stroke="#7c2d12" strokeWidth="3" strokeDasharray="10 4" strokeLinejoin="round" />
      {CAPS.map(([lo, la], i) => { const [x, y] = P(lo, la); return <rect key={i} x={x - 4} y={y - 4} width="8" height="8" fill="#e63946" />; })}
      <g {...hit("arrow")} transform="translate(560 120)"><circle r="42" fill={on === "arrow" ? "#fff3c4" : "#fff"} {...hl("arrow")} />
        <polygon points="0,-34 8,0 0,6 -8,0" fill="#e63946" /><polygon points="0,34 8,0 0,-6 -8,0" fill="#1f2937" />
        <polygon points="34,0 0,8 -6,0 0,-8" fill="#6b7280" /><polygon points="-34,0 0,8 6,0 0,-8" fill="#6b7280" />
        <Tx x={0} y={-30} s={11} c="#fff" w={800}>ش</Tx></g>
      <g {...hit("key")} transform="translate(470 345)"><rect x="0" y="0" width="135" height="80" rx="8" fill={on === "key" ? "#fff3c4" : "#fff"} stroke={on === "key" ? "#ef476f" : "#9ca3af"} strokeWidth={on === "key" ? 5 : 2} />
        <Tx x={67} y={14} s={13} w={800}>المفتاح</Tx>
        <line x1="100" y1="38" x2="125" y2="38" stroke="#7c2d12" strokeWidth="3" strokeDasharray="6 3" /><Tx x={55} y={38} s={12}>حدٌّ دوليّ</Tx>
        <rect x="108" y="56" width="10" height="10" fill="#e63946" /><Tx x={55} y={61} s={12}>مركزُ محافظة</Tx></g>
      <g {...hit("scale")} transform="translate(50 410)"><rect x="-8" y="-24" width="196" height="44" rx="8" fill={on === "scale" ? "#fff3c4" : "transparent"} {...hl("scale")} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={i * 45} y="-4" width="45" height="8" fill={i % 2 ? "#fff" : "#1f2937"} stroke="#1f2937" />)}
        {[0, 1, 2, 3, 4].map((i) => <Tx key={i} x={i * 45} y={-14} s={10}>{String(i * 25)}</Tx>)}<Tx x={90} y={14} s={11}>كم</Tx></g>
      {on && <g pointerEvents="none"><rect x="40" y="76" width="190" height="38" rx="19" fill="#ef476f" /><Tx x={135} y={95} s={18} c="#fff">{PARTS[on]}</Tx></g>}
    </svg>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {keys.map((k) => <Btn key={k} on={on === k} onClick={() => pick(k)}>{a.done.has(k) ? "✓ " : ""}{PARTS[k]}</Btn>)}
    </div>
    <p className="mt-3 text-center text-slate">ألمسُ كلَّ عنصرٍ على الخريطة، أو اختر اسمَه.</p>
  </>);
}

/* ------------------------------------------------------------------ sites: the antiquities of Jordan */
/* real place, marker place (leader line), emoji, name, governorate */
const SITES: Record<string, [number, number, number, number, string, string, string]> = {
  jerash: [35.9, 32.28, 36.6, 33.25, "🏛️", "مدينةُ جرش", "محافظةُ جرش"], ajloun: [35.73, 32.33, 34.4, 32.75, "🏰", "قلعةُ عجلون", "محافظةُ عجلون"],
  jimal: [36.37, 32.33, 37.55, 32.95, "🪨", "مدينةُ أمّ الجِمال", "محافظةُ المفرق"], citadel: [35.93, 31.95, 37.0, 31.75, "🏺", "جبلُ القلعة", "محافظةُ العاصمة"],
  abd: [35.73, 31.91, 34.4, 31.85, "🦁", "قصرُ العبد", "محافظةُ العاصمة"], karak: [35.7, 31.18, 34.4, 31.0, "🏯", "قلعةُ الكرك", "محافظةُ الكرك"],
  tafila: [35.6, 30.84, 34.4, 30.25, "🧱", "قلعةُ الطفيلة", "محافظةُ الطفيلة"], petra: [35.44, 30.33, 36.4, 30.05, "🌹", "مدينةُ البترا", "محافظةُ معان"],
};
function SitesLab(a: SApi) {
  const keys = Object.keys(SITES).filter((k) => a.has(k));
  const [on, setOn] = useState<string | null>(null);
  const go = (k: string) => { setOn(k); a.say(k); a.mark(k); };
  const [ax, ay] = P(35.93, 31.95);
  return (<>
    <svg viewBox="0 0 640 470" className="w-full select-none rounded-2xl" style={{ background: "#eef7ff" }}>
      <polygon points={JOPTS} fill="#f6e7c1" stroke="#8a6d3b" strokeWidth="4" strokeLinejoin="round" />
      <circle cx={ax} cy={ay} r="5" fill="#ef476f" />
      {keys.map((k) => { const [plo, pla, lo, la, e, t] = SITES[k], [x, y] = P(lo, la), [px, py] = P(plo, pla); return (
        <g key={k} onClick={() => go(k)} style={{ cursor: "pointer" }}>
          <line x1={px} y1={py} x2={x} y2={y} stroke="#1d6fa5" strokeWidth="2" strokeDasharray="4 4" /><circle cx={px} cy={py} r="5" fill="#1d6fa5" />
          <circle cx={x} cy={y} r="24" fill={on === k ? "#ffd166" : a.done.has(k) ? "#e6f8ec" : "#fff"} stroke="#1d6fa5" strokeWidth="3" />
          <E x={x} y={y} s={24}>{e}</E>
          {(a.done.has(k) || on === k) && <Tx x={x} y={y + 36} s={13} c={on === k ? "#c2185b" : "#1f2937"} w={on === k ? 800 : 600}>{t}</Tx>}
        </g>); })}
      {on && <g pointerEvents="none"><rect x="400" y="400" width="220" height="56" rx="16" fill="#fff" stroke="#1f2937" strokeWidth="2" />
        <Tx x={510} y={418} s={17} w={800}>{`${SITES[on][4]} ${SITES[on][5]}`}</Tx><Tx x={510} y={440} s={14} c="#64748b">{`في ${SITES[on][6]}`}</Tx></g>}
    </svg>
    <p className="mt-3 text-center text-slate">ألمسُ كلَّ موقعٍ أثريٍّ على الخريطة، لأعرفَ اسمَه ومكانَه.</p>
  </>);
}

/* ------------------------------------------------------------------ place (English): prepositions of place in a living room */
const SPOT: Record<string, [number, number]> = { behind: [320, 118], front: [320, 292], next: [160, 220], between: [530, 205] };
function PlaceLab(a: SApi) {
  const bins = a.bins ?? [], items = a.items ?? [];
  const [sel, setSel] = useState<string | null>(null), [placed, setPlaced] = useState<string[]>([]), [bad, setBad] = useState<string | null>(null);
  const drop = (b: string) => {
    const it = items.find((i) => i.id === sel); if (!it) return;
    if (it.bin !== b) { chime(false); setBad(b); a.say(a.has(`no-${it.id}`) ? `no-${it.id}` : "no"); setTimeout(() => setBad(null), 600); return; }
    chime(true); const n = [...placed, it.id]; setPlaced(n); setSel(null); a.say(a.has(it.id) ? it.id : "ok");
    if (items.filter((i) => i.bin === b).every((i) => n.includes(i.id))) a.mark(b);
  };
  return (<>
    <svg viewBox="0 0 640 340" className="w-full select-none rounded-2xl" style={{ background: "#fff4e6" }}>
      <rect x="0" y="250" width="640" height="90" fill="#e9c9a0" />
      <rect x="40" y="40" width="110" height="70" rx="6" fill="#bfe3ff" stroke="#8a6d3b" strokeWidth="4" /><line x1="95" y1="40" x2="95" y2="110" stroke="#8a6d3b" strokeWidth="3" />
      {/* sofa */}
      <rect x="220" y="150" width="200" height="60" rx="18" fill="#e76f51" stroke="#9c3d26" strokeWidth="3" />
      <rect x="205" y="185" width="230" height="55" rx="14" fill="#f4a261" stroke="#9c3d26" strokeWidth="3" />
      <rect x="220" y="238" width="14" height="16" fill="#6b4226" /><rect x="406" y="238" width="14" height="16" fill="#6b4226" />
      {/* two bookcases */}
      {[470, 590].map((x) => <g key={x}><rect x={x - 32} y="100" width="64" height="150" fill="#a0522d" stroke="#5c2e12" strokeWidth="3" />
        {[0, 1, 2].map((i) => <line key={i} x1={x - 32} y1={140 + i * 38} x2={x + 32} y2={140 + i * 38} stroke="#5c2e12" strokeWidth="3" />)}
        {[0, 1, 2].map((i) => <rect key={i} x={x - 24 + i * 14} y={110} width="10" height="28" fill={["#2a9d8f", "#e9c46a", "#264653"][i]} />)}</g>)}
      {bins.map((b) => { const [x, y] = SPOT[b.id] ?? [320, 300], here = items.filter((i) => i.bin === b.id && placed.includes(i.id)); return (
        <g key={b.id} onClick={() => drop(b.id)} style={{ cursor: sel ? "pointer" : undefined }}>
          <circle cx={x} cy={y} r="34" fill={bad === b.id ? "#ffe5ea" : here.length ? "#ffffffcc" : "#ffffff88"} stroke={sel ? "#1d6fa5" : "#9ca3af"} strokeWidth="3" strokeDasharray="7 5" />
          {here.map((i, n) => <E key={i.id} x={x - (here.length - 1) * 14 + n * 28} y={y} s={34}>{i.e}</E>)}
          {!here.length && <Tx x={x} y={y} s={26} c="#9ca3af">?</Tx>}
        </g>); })}
    </svg>
    <div className="mt-4 flex flex-wrap justify-center gap-2" dir="ltr">
      {items.filter((i) => !placed.includes(i.id)).map((i) => <Btn key={i.id} on={sel === i.id} onClick={() => setSel(i.id)}><span className="text-2xl">{i.e}</span> {i.t}</Btn>)}
    </div>
    <p className="mt-3 text-center text-slate" dir="ltr">Read the sentence. Then tap the right place in the room.</p>
  </>);
}

export const G3_SOCIAL: Record<string, (a: SApi) => ReactNode> = {
  shop: (a) => <ShopLab {...a} />, landforms: (a) => <LandformsLab {...a} />, eco: (a) => <EcoLab {...a} />,
  rose8: (a) => <Rose8Lab {...a} />, mapkit: (a) => <MapkitLab {...a} />, sites: (a) => <SitesLab {...a} />,
  place: (a) => <PlaceLab {...a} />,
};
