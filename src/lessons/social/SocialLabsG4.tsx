"use client";
/* Grade 4 social-studies activities (shown through the "lab" step like the ones in SocialLabs.tsx):
 *   solar    the solar system: tap the Sun and each of the eight planets
 *   zones    the Earth's thermal zones: tap the hot, temperate and cold zones and the equator
 *   maptype  a map of Jordan that switches between a natural map and a political map; tap each colour or sign in its key
 *   arab     a map of the Levant, Iraq and the Arabian Peninsula: tap each country to learn its capital and its old civilisation
 * Every sentence an activity says is in the lesson JSON (s.msgs); a.has(k) hides what the lesson does not use. */
import { useState, type ReactNode } from "react";
import type { SApi } from "./SocialLabs";
import { Planet, Starfield, Sun, useClock } from "./space";

const Btn = ({ on, onClick, children }: { on?: boolean; onClick: () => void; children: ReactNode }) => (
  <button type="button" onClick={onClick}
    className={`rounded-2xl border-2 px-4 py-2.5 text-lg transition ${on ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>{children}</button>
);
const Tx = ({ x, y, s = 18, c = "#1f2937", w = 700, children }: { x: number; y: number; s?: number; c?: string; w?: number; children: ReactNode }) => (
  <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor="middle" dominantBaseline="central" style={{ fontFamily: "inherit" }}>{children}</text>
);

/* ------------------------------------------------------------------ solar: the solar system */
/* id: [orbit radius, size, name]; the planets really go round (inner ones faster), lit from the side that faces the Sun */
const PLANETS: Record<string, [number, number, string]> = {
  mercury: [66, 5, "عطارد"], venus: [96, 8, "الزهرة"], earth: [128, 8.5, "الأرض"], mars: [160, 6.5, "المرّيخ"],
  jupiter: [208, 20, "المشتري"], saturn: [258, 15, "زحل"], uranus: [306, 11, "أورانوس"], neptune: [350, 10.5, "نبتون"],
};
const ORD = "١٢٣٤٥٦٧٨";
function SolarLab(a: SApi) {
  const [on, setOn] = useState<string | null>(null);
  const [run, setRun] = useState(true);
  const t = useClock(run);
  const pick = (k: string) => { if (!a.has(k)) return; setOn(k); a.mark(k); a.say(k); };
  const keys = ["sun", ...Object.keys(PLANETS)].filter((k) => a.has(k));
  const cx = 380, cy = 222, TILT = 0.36;
  const pos = Object.entries(PLANETS).map(([k, [R, s, n]], i) => {
    const ang = 0.6 + i * 2.1 + t * 0.9 * Math.pow(66 / R, 1.5);
    const x = cx + R * Math.cos(ang), y = cy + R * TILT * Math.sin(ang), d = Math.hypot(cx - x, cy - y) || 1;
    return { k, R, s, n, i, x, y, lx: (cx - x) / d, ly: (cy - y) / d };
  });
  const back = pos.filter((p) => p.y < cy), front = pos.filter((p) => p.y >= cy);
  const P = (p: (typeof pos)[number]) => { const hot = on === p.k, done = a.done.has(p.k); return (
    <g key={p.k} onClick={() => pick(p.k)} style={{ cursor: "pointer" }}>
      <circle cx={p.x} cy={p.y} r={p.s + 14} fill="transparent" />
      {hot && <circle cx={p.x} cy={p.y} r={p.s + 8 + Math.sin(t * 4) * 1.5} fill="none" stroke="#fde047" strokeWidth="2.5" opacity=".9" />}
      <Planet kind={p.k} x={p.x} y={p.y} r={p.s} lx={p.lx} ly={p.ly} t={t} id={`sl${p.k}`} />
      <Tx x={p.x} y={p.y + p.s + (p.k === "saturn" ? 16 : 12)} s={12} c={done || hot ? "#fde68a" : "#94a3b8"} w={hot ? 800 : 600}>{p.n}</Tx>
    </g>); };
  const sel = on && on !== "sun" ? pos.find((p) => p.k === on) : null;
  return (<>
    <div className="relative">
      <svg viewBox="0 0 760 440" className="w-full select-none rounded-2xl">
        <Starfield w={760} h={440} id="sls" t={t} n={140} />
        {pos.map((p) => <ellipse key={`o${p.k}`} cx={cx} cy={cy} rx={p.R} ry={p.R * TILT} fill="none" stroke={on === p.k ? "#fde68a" : "#7c8db5"} strokeOpacity={on === p.k ? 0.7 : 0.28} strokeWidth={on === p.k ? 1.6 : 1} />)}
        {back.map(P)}
        <g onClick={() => pick("sun")} style={{ cursor: "pointer" }}><Sun x={cx} y={cy} r={on === "sun" ? 28 : 24} t={t} id="sls" />
          <Tx x={cx} y={cy - 40} s={13} c="#fde68a">الشمس</Tx></g>
        {front.map(P)}
        {sel && <g pointerEvents="none">
          <rect x="16" y="14" width="232" height="120" rx="18" fill="#0b1226" fillOpacity=".82" stroke="#fde68a" strokeOpacity=".5" />
          <Planet kind={sel.k} x={78} y={74} r={sel.k === "saturn" ? 26 : 40} lx={-0.8} ly={-0.3} t={t} id="slbig" />
          <Tx x={186} y={56} s={22} c="#fff" w={800}>{sel.n}</Tx>
          <Tx x={186} y={92} s={13} c="#fde68a">{`ترتيبُه من الشمس: ${ORD[sel.i]}`}</Tx>
        </g>}
      </svg>
      <button type="button" onClick={() => setRun((r) => !r)} className="absolute bottom-3 left-3 rounded-full bg-white/90 px-4 py-1.5 text-sm font-bold text-ink shadow">
        {run ? "⏸ إيقاف الحركة" : "▶ تشغيل الحركة"}</button>
    </div>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {keys.map((k) => <Btn key={k} on={on === k} onClick={() => pick(k)}>{a.done.has(k) ? "✓ " : ""}{k === "sun" ? "☀️ الشمس" : PLANETS[k][2]}</Btn>)}
    </div>
  </>);
}

/* ------------------------------------------------------------------ zones: the thermal zones */
const ZONES: Record<string, { t: string; c: string; e: string }> = {
  hot: { t: "المنطقةُ الحارّة", c: "#f97316", e: "🐪🌴" }, temperate: { t: "المنطقةُ المعتدلة", c: "#84cc16", e: "🍊🌳" },
  cold: { t: "المنطقةُ الباردة", c: "#93c5fd", e: "🐻‍❄️🧊" }, equator: { t: "خطُّ الاستواء", c: "#dc2626", e: "〰️" },
};
function ZonesLab(a: SApi) {
  const [on, setOn] = useState<string | null>(null);
  const t = useClock(true);
  const pick = (k: string) => { if (!a.has(k)) return; setOn(k); a.mark(k); a.say(k); };
  const cx = 400, cy = 215, R = 170;
  const band = (y1: number, y2: number) => { const h = (y: number) => Math.sqrt(Math.max(0, R * R - (y - cy) * (y - cy)));
    return `M${cx - h(y1)} ${y1} L${cx + h(y1)} ${y1} A${R} ${R} 0 0 1 ${cx + h(y2)} ${y2} L${cx - h(y2)} ${y2} A${R} ${R} 0 0 1 ${cx - h(y1)} ${y1}Z`; };
  const bands: [string, number, number][] = [["cold", cy - R, cy - 120], ["temperate", cy - 120, cy - 45], ["hot", cy - 45, cy + 45], ["temperate", cy + 45, cy + 120], ["cold", cy + 120, cy + R]];
  const op = (k: string) => (on === k ? 0.55 : on ? 0.08 : 0.28);
  /* the rays: straight down on the equator (strong, close together), slanting and spread out towards the poles */
  const rays = [-150, -110, -75, -40, 0, 40, 75, 110, 150];
  return (<>
    <svg viewBox="0 0 640 430" className="w-full select-none rounded-2xl">
      <Starfield w={640} h={430} id="zns" t={t} n={90} />
      <Sun x={-30} y={cy} r={95} t={t} id="zns" />
      <defs><linearGradient id="zray" gradientUnits="userSpaceOnUse" x1="70" y1="0" x2="240" y2="0"><stop offset="0" stopColor="#fff3b0" stopOpacity=".9" /><stop offset="1" stopColor="#ffd54a" stopOpacity=".55" /></linearGradient></defs>
      {rays.map((d) => { const y = cy + d, hx = cx - Math.sqrt(Math.max(0, R * R - d * d)); return (
        <line key={d} x1="70" y1={y} x2={hx} y2={y} stroke="url(#zray)" strokeWidth={Math.abs(d) < 50 ? 4 : 2.5} strokeDasharray="14 10" strokeDashoffset={-t * 40} opacity={1 - Math.abs(d) / 260} />); })}
      <Planet kind="earth" x={cx} y={cy} r={R} lx={-1} ly={0} t={t * 3} id="znsE" />
      {bands.map(([k, y1, y2], i) => <path key={i} d={band(y1, y2)} fill={ZONES[k].c} opacity={op(k)} onClick={() => pick(k)} style={{ cursor: "pointer", transition: "opacity .3s" }} />)}
      {bands.slice(1).map(([, y], i) => <path key={`l${i}`} d={`M${cx - Math.sqrt(R * R - (y - cy) ** 2)} ${y} L${cx + Math.sqrt(R * R - (y - cy) ** 2)} ${y}`} stroke="#fff" strokeOpacity=".55" strokeWidth="1" strokeDasharray="3 4" pointerEvents="none" />)}
      {a.has("equator") && <g onClick={() => pick("equator")} style={{ cursor: "pointer" }}>
        <line x1={cx - R} y1={cy} x2={cx + R} y2={cy} stroke="transparent" strokeWidth="18" />
        <line x1={cx - R} y1={cy} x2={cx + R} y2={cy} stroke="#ef4444" strokeWidth={on === "equator" ? 5 : 3} strokeDasharray="10 6" /></g>}
      {bands.map(([k, y1, y2], i) => { const y = (y1 + y2) / 2 + (k === "hot" ? 22 : 0); return (
        <g key={`t${i}`} pointerEvents="none"><rect x={cx - 62} y={y - 12} width="124" height="24" rx="12" fill="#0b1226" fillOpacity={on === k ? 0.85 : 0.55} />
          <Tx x={cx} y={y} s={13} c={on === k ? "#fde68a" : "#fff"} w={800}>{ZONES[k].t}</Tx></g>); })}
      {on && <g pointerEvents="none"><rect x="400" y="14" width="226" height="44" rx="22" fill="#0b1226" fillOpacity=".85" stroke={ZONES[on].c} strokeWidth="2" /><Tx x={513} y={36} s={16} c="#fff" w={800}>{`${ZONES[on].e} ${ZONES[on].t}`}</Tx></g>}
    </svg>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {Object.keys(ZONES).filter((k) => a.has(k)).map((k) => <Btn key={k} on={on === k} onClick={() => pick(k)}>{a.done.has(k) ? "✓ " : ""}{ZONES[k].e} {ZONES[k].t}</Btn>)}
    </div>
    <p className="mt-3 text-center text-slate">ألمسُ كلَّ منطقةٍ على الكرةِ الأرضيّة، لأعرفَ كيفَ تصلُها أشعّةُ الشمس.</p>
  </>);
}

/* ------------------------------------------------------------------ maptype: natural map and political map of Jordan */
const JP = (lon: number, lat: number) => [170 + (lon - 34.8) * 88, 40 + (33.45 - lat) * 88] as const;
const JO: [number, number][] = [[35.57, 32.64], [35.8, 32.72], [36.1, 32.52], [36.48, 32.38], [36.84, 32.31], [38.79, 33.37], [39.29, 32.24], [37.0, 31.5],
  [38.0, 30.5], [37.67, 30.34], [37.5, 29.97], [36.75, 29.87], [36.5, 29.5], [36.07, 29.19], [34.96, 29.36], [35.0, 29.6], [35.33, 30.5], [35.42, 31.1], [35.55, 31.75], [35.55, 32.4]];
const pts = (a: [number, number][]) => a.map(([lo, la]) => JP(lo, la).join(",")).join(" ");
const KEY_N: Record<string, [string, string]> = { brown: ["#a16207", "المرتفعاتُ الجبليّة"], yellow: ["#facc15", "الهضاب"], green: ["#4ade80", "السهول"], blue: ["#38bdf8", "المسطّحاتُ المائيّة"] };
const KEY_P: Record<string, [string, string]> = { border: ["#7c2d12", "الحدودُ السياسيّة"], capital: ["#e11d48", "العاصمة"], city: ["#1f2937", "مدنٌ رئيسة"], water: ["#38bdf8", "مسطّحاتٌ مائيّة"] };
const CITIES: [number, number, string][] = [[35.85, 32.55, "إربد"], [36.09, 32.07, "الزرقاء"], [35.7, 31.18, "الكرك"], [35.6, 30.84, "الطفيلة"], [35.73, 30.19, "معان"], [35.0, 29.53, "العقبة"]];
function MaptypeLab(a: SApi) {
  const [mode, setMode] = useState<"nat" | "pol">(a.has("brown") ? "nat" : "pol"), [on, setOn] = useState<string | null>(null);
  const pick = (k: string) => { if (!a.has(k)) return; setOn(k); a.mark(k); a.say(k); };
  const both = a.has("brown") && a.has("border");
  const key = mode === "nat" ? KEY_N : KEY_P;
  const glow = (k: string) => (on === k ? { stroke: "#ef476f", strokeWidth: 4 } : {});
  const [ax, ay] = JP(35.93, 31.95);
  return (<>
    {both && <div className="mb-3 flex justify-center gap-2">
      <Btn on={mode === "nat"} onClick={() => { setMode("nat"); setOn(null); if (a.has("natural")) { a.mark("natural"); a.say("natural"); } }}>⛰️ الخريطةُ الطبيعيّة</Btn>
      <Btn on={mode === "pol"} onClick={() => { setMode("pol"); setOn(null); if (a.has("political")) { a.mark("political"); a.say("political"); } }}>🏛️ الخريطةُ السياسيّة</Btn></div>}
    <svg viewBox="0 0 640 470" className="w-full select-none rounded-2xl" style={{ background: "#f8fafc" }}>
      <rect x="10" y="10" width="620" height="450" rx="6" fill="none" stroke="#8a6d3b" strokeWidth="5" />
      <Tx x={300} y={30} s={18} w={800}>{mode === "nat" ? "خريطةُ الأردنّ الطبيعيّة" : "خريطةُ الأردنّ السياسيّة"}</Tx>
      {mode === "nat" ? <>
        <polygon points={pts(JO)} fill="#facc15" opacity={on && on !== "yellow" ? 0.55 : 1} {...glow("yellow")} onClick={() => pick("yellow")} style={{ cursor: "pointer" }} />
        <polygon points={pts([[35.57, 32.64], [35.8, 32.72], [35.95, 32.4], [36.0, 31.5], [35.85, 30.6], [35.6, 29.8], [35.1, 29.45], [35.0, 29.6], [35.33, 30.5], [35.42, 31.1], [35.55, 31.75], [35.55, 32.4]])}
          fill="#a16207" opacity={on && on !== "brown" ? 0.55 : 1} {...glow("brown")} onClick={() => pick("brown")} style={{ cursor: "pointer" }} />
        <polygon points={pts([[35.57, 32.64], [35.8, 32.72], [35.95, 32.6], [35.7, 32.45], [35.6, 32.2], [35.55, 32.4]])} fill="#4ade80" {...glow("green")} onClick={() => pick("green")} style={{ cursor: "pointer" }} />
        <polygon points={pts([[36.2, 32.5], [36.6, 32.35], [36.3, 32.2]])} fill="#4ade80" {...glow("green")} onClick={() => pick("green")} style={{ cursor: "pointer" }} />
        <ellipse cx={JP(35.5, 31.5)[0]} cy={JP(35.5, 31.5)[1]} rx="9" ry="30" fill="#38bdf8" {...glow("blue")} onClick={() => pick("blue")} style={{ cursor: "pointer" }} />
        <polygon points={pts([[34.96, 29.36], [35.0, 29.6], [34.9, 29.2], [34.85, 29.0]])} fill="#38bdf8" stroke="#38bdf8" strokeWidth="6" onClick={() => pick("blue")} style={{ cursor: "pointer" }} />
      </> : <>
        <polygon points={pts(JO)} fill="#fde7c7" stroke="#7c2d12" strokeWidth={on === "border" ? 6 : 3} strokeDasharray="10 4" onClick={() => pick("border")} style={{ cursor: "pointer" }} />
        <ellipse cx={JP(35.5, 31.5)[0]} cy={JP(35.5, 31.5)[1]} rx="9" ry="30" fill="#38bdf8" {...glow("water")} onClick={() => pick("water")} style={{ cursor: "pointer" }} />
        {CITIES.map(([lo, la, t]) => { const [x, y] = JP(lo, la); return <g key={t} onClick={() => pick("city")} style={{ cursor: "pointer" }}>
          <circle cx={x} cy={y} r={on === "city" ? 8 : 6} fill="#1f2937" /><Tx x={x + 30} y={y} s={13}>{t}</Tx></g>; })}
        <g onClick={() => pick("capital")} style={{ cursor: "pointer" }}><rect x={ax - 9} y={ay - 9} width="18" height="18" fill="#e11d48" stroke={on === "capital" ? "#111" : "none"} strokeWidth="3" />
          <Tx x={ax + 34} y={ay} s={15} w={800}>عمّان</Tx></g>
        {([["سوريا", 36.6, 33.2], ["العراق", 38.9, 33.0], ["السعوديّة", 37.8, 29.6], ["فلسطين", 34.95, 31.6]] as [string, number, number][]).map(([t, lo, la]) =>
          <Tx key={t} x={JP(lo, la)[0]} y={JP(lo, la)[1]} s={14} c="#64748b">{t}</Tx>)}
      </>}
      <g transform="translate(450 330)"><rect width="165" height="120" rx="8" fill="#fff" stroke="#9ca3af" strokeWidth="2" /><Tx x={82} y={16} s={13} w={800}>مفتاحُ الخريطة</Tx>
        {Object.entries(key).filter(([k]) => a.has(k)).map(([k, [c, t]], i) => <g key={k} onClick={() => pick(k)} style={{ cursor: "pointer" }}>
          <rect x="132" y={32 + i * 21} width="20" height="14" rx="3" fill={c} stroke={on === k ? "#ef476f" : "#94a3b8"} strokeWidth={on === k ? 3 : 1} />
          <Tx x={70} y={39 + i * 21} s={12} c={a.done.has(k) ? "#15803d" : "#1f2937"}>{t}</Tx></g>)}</g>
    </svg>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {Object.entries(key).filter(([k]) => a.has(k)).map(([k, [, t]]) => <Btn key={k} on={on === k} onClick={() => pick(k)}>{a.done.has(k) ? "✓ " : ""}{t}</Btn>)}
    </div>
  </>);
}

/* ------------------------------------------------------------------ arab: the Levant, Iraq and the Arabian Peninsula */
const AP = (lon: number, lat: number) => [(lon - 31) * 21, (38 - lat) * 21] as const;
const LAND: [number, number][] = [[31, 37.5], [36.2, 36.6], [36, 35.8], [35.9, 35.2], [35.6, 34.2], [35.1, 33.1], [34.5, 31.6], [34.2, 31.3], [32.3, 31.1], [31, 31.3], [31, 28],
  [32.6, 29.9], [32.4, 29.8], [33.3, 28.2], [34.4, 27.9], [34.9, 29.5], [35.0, 28.0], [36.6, 25.8], [39.1, 21.5], [40.8, 19.0], [42.7, 16.2], [43.4, 12.7], [45.0, 12.8], [48.7, 14.0],
  [52.2, 15.6], [55.0, 17.1], [57.8, 18.9], [59.8, 22.5], [58.8, 23.6], [56.4, 24.9], [56.3, 26.2], [55.5, 25.5], [54.1, 24.2], [51.6, 24.1], [51.6, 25.9], [51.0, 26.1], [50.7, 24.8],
  [50.1, 25.9], [49.6, 26.9], [48.4, 28.5], [48.0, 29.9], [48.6, 30.0], [48.0, 30.5], [50.0, 32.0], [47.5, 34.0], [45.4, 35.9], [44.5, 37.2], [42.4, 37.4], [39.0, 36.7], [36.5, 37.2], [31, 37.5]];
const LANDP = LAND.map(([lo, la]) => AP(lo, la).join(",")).join(" ");
/* id: [pin lon, lat, colour, name] */
const ARAB: Record<string, [number, number, string, string]> = {
  jordan: [37.0, 30.7, "#e11d48", "الأردنّ"], palestine: [35.1, 31.8, "#16a34a", "فلسطين"], syria: [38.3, 35.0, "#0ea5e9", "سوريا"], lebanon: [35.8, 33.9, "#f59e0b", "لبنان"],
  iraq: [43.5, 33.0, "#7c3aed", "العراق"], saudi: [44.5, 24.0, "#15803d", "السعوديّة"], yemen: [47.5, 15.6, "#dc2626", "اليمن"], oman: [56.8, 21.0, "#b91c1c", "عُمان"],
  uae: [54.4, 23.7, "#0f766e", "الإمارات"], qatar: [51.25, 24.9, "#7f1d1d", "قطر"], bahrain: [50.55, 26.1, "#be123c", "البحرين"], kuwait: [47.7, 29.3, "#166534", "الكويت"],
};
/* label offset from the pin where the default (below) would cover a neighbour */
const LBL: Record<string, [number, number]> = { bahrain: [0, -26], lebanon: [-50, -4], palestine: [-50, 0] };
const SEAS: [string, number, number][] = [["البحرُ المتوسّط", 32.4, 33.6], ["البحرُ الأحمر", 37.2, 20.8], ["الخليجُ العربيّ", 53.6, 27.9], ["بحرُ العرب", 58.5, 15.5], ["خليجُ عدن", 47.0, 12.1]];
function ArabLab(a: SApi) {
  const [on, setOn] = useState<string | null>(null);
  const pick = (k: string) => { if (!a.has(k)) return; setOn(k); a.mark(k); a.say(k); };
  const keys = Object.keys(ARAB).filter((k) => a.has(k));
  return (<>
    <svg viewBox="0 0 620 560" className="w-full select-none rounded-2xl" style={{ background: "#7cc4f0" }}>
      <polygon points={LANDP} fill="#f3e3bd" stroke="#a16207" strokeWidth="2" strokeLinejoin="round" />
      <path d={`M${AP(47, 37.3).join(" ")} L${AP(44, 33).join(" ")} L${AP(48, 30.2).join(" ")}`} fill="none" stroke="#3b82f6" strokeWidth="2.5" />
      <path d={`M${AP(39, 36.7).join(" ")} Q${AP(42, 34.5).join(" ")} ${AP(47.6, 30.8).join(" ")}`} fill="none" stroke="#3b82f6" strokeWidth="2.5" />
      {SEAS.map(([t, lo, la]) => <Tx key={t} x={AP(lo, la)[0]} y={AP(lo, la)[1]} s={13} c="#0c4a6e">{t}</Tx>)}
      {keys.map((k) => { const [lo, la, c, t] = ARAB[k], [x, y] = AP(lo, la), hot = on === k, [lx, ly] = LBL[k] ?? [0, 24]; return (
        <g key={k} onClick={() => pick(k)} style={{ cursor: "pointer" }}>
          <circle cx={x} cy={y} r={hot ? 15 : 11} fill={c} stroke="#fff" strokeWidth="3" />
          {a.done.has(k) && <Tx x={x} y={y} s={11} c="#fff">✓</Tx>}
          <rect x={x + lx - 34} y={y + ly - 10} width="68" height="20" rx="10" fill={hot ? "#1f2937" : "#ffffffd9"} />
          <Tx x={x + lx} y={y + ly} s={12} c={hot ? "#fff" : "#1f2937"}>{t}</Tx>
        </g>); })}
      <g transform="translate(580 80)"><circle r="26" fill="#fff" /><polygon points="0,-22 6,0 0,4 -6,0" fill="#e63946" /><polygon points="0,22 6,0 0,-4 -6,0" fill="#1f2937" /><Tx x={0} y={-34} s={12}>ش</Tx></g>
    </svg>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {keys.map((k) => <Btn key={k} on={on === k} onClick={() => pick(k)}>{a.done.has(k) ? "✓ " : ""}{ARAB[k][3]}</Btn>)}
    </div>
    <p className="mt-3 text-center text-slate">ألمسُ كلَّ دولةٍ على الخريطة، لأعرفَ عاصمتَها وحضارتَها القديمة.</p>
  </>);
}

export const G4_SOCIAL: Record<string, (a: SApi) => ReactNode> = {
  solar: (a) => <SolarLab {...a} />, zones: (a) => <ZonesLab {...a} />, maptype: (a) => <MaptypeLab {...a} />, arab: (a) => <ArabLab {...a} />,
};
