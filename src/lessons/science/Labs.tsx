"use client";
/* Science virtual labs: a lesson step ("lab") where the child does the experiment on screen.
 * Each lab has a few tasks (chips at the bottom); «التالي» unlocks when they are all done.
 * Every sentence a lab says comes from the lesson JSON (s.msgs), so it has a recording like any other line. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Step } from "../schema";
import { speak, stopSpeaking, chime } from "../speak";
import { SOCIAL_LABS } from "../social/SocialLabs";

export type LabStep = Extract<Step, { type: "lab" }>;
type Api = { say: (k: string) => void; mark: (k: string) => void; done: Set<string> };
const L = (lang: "ar" | "en", ar: string, en: string) => (lang === "ar" ? ar : en);

/** requestAnimationFrame loop while `on`; calls f(dt seconds, elapsed seconds). */
function useLoop(on: boolean, f: (dt: number, t: number) => void) {
  const fr = useRef(f); fr.current = f;
  useEffect(() => {
    if (!on) return;
    let id = 0, last = performance.now(); const t0 = last;
    const tick = (now: number) => { fr.current(Math.min(0.05, (now - last) / 1000), (now - t0) / 1000); last = now; id = requestAnimationFrame(tick); };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [on]);
}

const Btn = ({ on, onClick, children, disabled }: { on?: boolean; onClick: () => void; children: ReactNode; disabled?: boolean }) => (
  <button type="button" disabled={disabled} onClick={onClick}
    className={`rounded-2xl border-2 px-4 py-2.5 text-lg transition disabled:opacity-40 ${on ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"}`}>{children}</button>
);
const Stage = ({ children, h = 320 }: { children: ReactNode; h?: number }) => (
  <svg viewBox={`0 0 600 ${h}`} className="w-full select-none rounded-2xl" style={{ background: "#eef7ff" }}>{children}</svg>
);
const E = ({ x, y, s = 40, children, onClick, style }: { x: number; y: number; s?: number; children: string; onClick?: () => void; style?: React.CSSProperties }) => (
  <text x={x} y={y} fontSize={s} textAnchor="middle" dominantBaseline="central" onClick={onClick} style={{ cursor: onClick ? "pointer" : undefined, ...style }}>{children}</text>
);

/* ------------------------------------------------------------------ 1. how things move */
const PATHS: Record<string, (t: number) => [number, number]> = {
  line: (t) => [60 + 480 * t, 170],
  zigzag: (t) => { const p = (t * 4) % 1; return [60 + 480 * t, 170 + 70 * (p < 0.5 ? 4 * p - 1 : 3 - 4 * p)]; },
  circle: (t) => [300 + 120 * Math.cos(2 * Math.PI * t), 170 + 110 * Math.sin(2 * Math.PI * t)],
  swing: (t) => { const a = 0.9 * Math.sin(2 * Math.PI * 2 * t); return [300 + 220 * Math.sin(a), 40 + 220 * Math.cos(a)]; },
};
function MotionLab({ say, mark }: Api) {
  const [path, setPath] = useState<string | null>(null), [t, setT] = useState(0), tr = useRef(0);
  useLoop(path !== null && t < 1, (dt) => { const n = Math.min(1, tr.current + dt / 3.2); tr.current = n; setT(n); if (n >= 1 && path) { mark(path); say(path); } });
  const go = (p: string) => { tr.current = 0; setPath(p); setT(0); };
  const trail = path ? Array.from({ length: 81 }, (_, i) => PATHS[path](i / 80)).map(([x, y]) => `${x},${y}`).join(" ") : "";
  const [x, y] = path ? PATHS[path](t) : [60, 170];
  return (<>
    <Stage>
      <rect x="0" y="290" width="600" height="30" fill="#bfe3a5" />
      {path === "swing" && <line x1="300" y1="40" x2={x} y2={y} stroke="#8a6d3b" strokeWidth="4" />}
      {path && <polyline points={trail} fill="none" stroke="#ff9f1c" strokeWidth="4" strokeDasharray="10 8" opacity=".7" />}
      <E x={x} y={y} s={path === "swing" ? 46 : 50}>{path === "swing" ? "🧒" : path === "circle" || path === "line" ? "🚗" : "⚽"}</E>
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {([["line", "➡️ خطّ مستقيم"], ["zigzag", "〰️ متعرّج"], ["circle", "🔄 دائريّ"], ["swing", "↔️ إلى الأمام والخلف"]] as const).map(([k, t]) =>
        <Btn key={k} on={path === k} onClick={() => go(k)}>{t}</Btn>)}
    </div>
  </>);
}

/* ------------------------------------------------------------------ 2. pushing, pulling and stopping */
function ForceLab({ say, mark }: Api) {
  const [x, setXs] = useState(120), xr = useRef(120), v = useRef(0), [moving, setMoving] = useState(false), act = useRef("");
  const setX = (n: number) => { xr.current = n; setXs(n); };
  const [hand, setHand] = useState<{ x: number; e: string } | null>(null);
  useLoop(moving, (dt) => {
    let n = xr.current + v.current * dt;
    v.current -= Math.sign(v.current) * 120 * dt;
    if (n > 540 || n < 70) { n = Math.max(70, Math.min(540, n)); v.current = 0; }
    setX(n);
    if (Math.abs(v.current) < 6) { v.current = 0; setMoving(false); if (act.current) { mark(act.current); say(act.current); act.current = ""; } }
  });
  const push = (k: "soft" | "hard") => { setX(120); v.current = k === "soft" ? 170 : 400; act.current = k; setHand({ x: 70, e: "🫸" }); setMoving(true); setTimeout(() => setHand(null), 500); };
  const pull = () => { setX(440); v.current = -260; act.current = "pull"; setHand({ x: 60, e: "🤏" }); setMoving(true); setTimeout(() => setHand(null), 1200); };
  const stop = () => { if (!moving) return; v.current = 0; setMoving(false); setHand({ x: x + 55, e: "✋" }); setTimeout(() => setHand(null), 700); mark("stop"); say("stop"); act.current = ""; };
  return (<>
    <Stage>
      <rect x="0" y="230" width="600" height="90" fill="#e7c9a0" />
      {[1, 2, 3, 4, 5].map((i) => <line key={i} x1={i * 100} y1="230" x2={i * 100} y2="248" stroke="#b48a5a" strokeWidth="3" />)}
      {act.current === "pull" && moving && <line x1="60" y1="205" x2={x - 30} y2="205" stroke="#555" strokeWidth="3" />}
      <g transform={`translate(${x} 200) scale(-1 1)`}><E x={0} y={0} s={70}>🚗</E></g>
      {hand && <E x={hand.x} y={200} s={52}>{hand.e}</E>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Btn onClick={() => push("soft")} disabled={moving}>🫸 دفعة خفيفة</Btn>
      <Btn onClick={() => push("hard")} disabled={moving}>💪 دفعة قويّة</Btn>
      <Btn onClick={pull} disabled={moving}>🧵 أسحبُ بالخيط</Btn>
      <Btn onClick={stop} disabled={!moving}>✋ أوقفُها</Btn>
    </div>
  </>);
}

/* ------------------------------------------------------------------ 3. magnets */
const Bar = ({ x, y, flip, onClick }: { x: number; y: number; flip: boolean; onClick?: () => void }) => {
  const [a, b] = flip ? ["S", "N"] : ["N", "S"], col = (p: string) => (p === "N" ? "#e63946" : "#2b6cb0");
  return (<g onClick={onClick} style={{ cursor: onClick ? "pointer" : undefined }}>
    <rect x={x} y={y} width="80" height="56" fill={col(a)} rx="6" /><rect x={x + 80} y={y} width="80" height="56" fill={col(b)} rx="6" />
    <text x={x + 40} y={y + 30} fill="#fff" fontSize="26" fontWeight="700" textAnchor="middle" dominantBaseline="central">{a}</text>
    <text x={x + 120} y={y + 30} fill="#fff" fontSize="26" fontWeight="700" textAnchor="middle" dominantBaseline="central">{b}</text>
  </g>);
};
function MagnetLab({ say, mark }: Api) {
  const [fl, setFl] = useState(false), [fr, setFr] = useState(false), [gap, setGap] = useState(120), [run, setRun] = useState<"in" | "out" | null>(null);
  // facing poles: right end of the left magnet, left end of the right magnet
  const same = (fl ? "N" : "S") === (fr ? "S" : "N");
  const gr = useRef(120);
  useLoop(run !== null, (dt) => {
    const g = gr.current, target = run === "in" ? 0 : 300, n = run === "in" ? Math.max(0, g - 260 * dt) : Math.min(300, g + 420 * dt);
    gr.current = n; setGap(n);
    if (n === target) { const k = run === "in" ? "attract" : "repel"; setRun(null); mark(k); say(k); chime(true); }
  });
  const near = () => { if (run) return; gr.current = 120; setGap(120); setRun(same ? "out" : "in"); };
  const reset = () => { setRun(null); gr.current = 120; setGap(120); };
  const lx = 300 - gap / 2 - 160, rx = 300 + gap / 2;
  return (<>
    <Stage h={260}>
      <Bar x={lx} y={100} flip={fl} onClick={() => { reset(); setFl(!fl); }} />
      <Bar x={rx} y={100} flip={fr} onClick={() => { reset(); setFr(!fr); }} />
      {gap === 0 && <E x={300} y={70} s={34}>✨</E>}
      <text x="300" y="215" textAnchor="middle" fontSize="18" fill="#555">ألمسُ المغناطيسَ لأقلبَه</text>
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Btn onClick={near} disabled={!!run}>🧲 أُقرّبُ المغناطيسين</Btn>
      <Btn onClick={reset}>↩️ من جديد</Btn>
    </div>
  </>);
}

/* ------------------------------------------------------------------ 4. Earth, Sun and Moon */
function SkyLab({ say, mark, done }: Api) {
  const [a, setA] = useState(0);
  useLoop(true, (dt) => setA((x) => x + dt * 0.35));
  const ex = 330 + 190 * Math.cos(a), ey = 170 + 95 * Math.sin(a), mx = ex + 58 * Math.cos(a * 5), my = ey + 40 * Math.sin(a * 5);
  const tap = (k: string) => { mark(k); say(k); };
  return (<>
    <svg viewBox="0 0 600 340" className="w-full select-none rounded-2xl" style={{ background: "#0b1030" }}>
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 97) % 600} cy={(i * 53) % 340} r={i % 3 ? 1 : 1.8} fill="#fff" opacity=".7" />)}
      <ellipse cx="330" cy="170" rx="190" ry="95" fill="none" stroke="#fff" strokeOpacity=".15" strokeDasharray="4 6" />
      <g onClick={() => tap("sun")} style={{ cursor: "pointer" }}>
        <circle cx="330" cy="170" r="62" fill="#ffb703" /><circle cx="330" cy="170" r="74" fill="#ffb703" opacity=".25" />
        {done.has("sun") && <text x="330" y="170" textAnchor="middle" dominantBaseline="central" fontSize="22" fontWeight="700">الشّمس</text>}
      </g>
      <g onClick={() => tap("earth")} style={{ cursor: "pointer" }}>
        <circle cx={ex} cy={ey} r="22" fill="#3a86ff" /><path d={`M${ex - 12} ${ey - 6} q8 -10 16 0 q-4 10 -16 0z`} fill="#38b000" />
        {done.has("earth") && <text x={ex} y={ey + 38} textAnchor="middle" fill="#fff" fontSize="18">الأرض</text>}
      </g>
      <g onClick={() => tap("moon")} style={{ cursor: "pointer" }}>
        <circle cx={mx} cy={my} r="10" fill="#d9d9d9" />
        {done.has("moon") && <text x={mx} y={my - 20} textAnchor="middle" fill="#fff" fontSize="16">القمر</text>}
      </g>
    </svg>
    <p className="mt-3 text-center text-slate">ألمسُ الشّمسَ، ثمّ الأرضَ، ثمّ القمرَ الصّغير.</p>
  </>);
}

/* ------------------------------------------------------------------ 5. the four seasons */
const SEASON = {
  winter: { sky: "#cfd8e3", ground: "#f4f7fb", leaves: null, sun: 22, fall: "❄️", animal: "🐻💤", wear: "🧥🧣", hours: 0.35 },
  spring: { sky: "#bde0fe", ground: "#9be27a", leaves: "#56c271", sun: 30, fall: null, animal: "🐑🐑", wear: "👕👖", hours: 0.6, flowers: "🌸" },
  summer: { sky: "#7cc6fe", ground: "#d7e36b", leaves: "#2d9a4b", sun: 40, fall: null, animal: "🐿️", wear: "👕🧢", hours: 0.85, flowers: "🍑" },
  autumn: { sky: "#f6d8a8", ground: "#d9a066", leaves: "#e8871e", sun: 28, fall: "🍂", animal: "🐦🐦🐦", wear: "🧥👖", hours: 0.5 },
} as const;
function SeasonLab({ say, mark }: Api) {
  const [k, setK] = useState<keyof typeof SEASON>("spring"), [t, setT] = useState(0);
  useLoop(true, (dt) => setT((x) => x + dt));
  const s = SEASON[k];
  const pick = (n: keyof typeof SEASON) => { setK(n); mark(n); say(n); };
  return (<>
    <svg viewBox="0 0 600 330" className="w-full select-none rounded-2xl" style={{ background: s.sky, transition: "background .6s" }}>
      <circle cx="520" cy="60" r={s.sun} fill="#ffd166" />
      <rect x="0" y="250" width="600" height="80" fill={s.ground} />
      <rect x="185" y="150" width="30" height="110" fill="#7a4e2d" />
      <path d="M200 160 L150 110 M200 170 L255 115 M200 150 L200 95" stroke="#7a4e2d" strokeWidth="9" strokeLinecap="round" />
      {s.leaves && [[200, 95], [150, 110], [255, 115], [175, 80], [228, 80], [200, 130]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="38" fill={s.leaves!} opacity=".95" />)}
      {k === "winter" && <path d="M150 104 h20 M190 90 h22 M245 110 h20" stroke="#fff" strokeWidth="8" strokeLinecap="round" />}
      {"flowers" in s && [[170, 90], [230, 100], [200, 125], [250, 80]].map(([x, y], i) => <E key={i} x={x} y={y} s={24}>{s.flowers}</E>)}
      {s.fall && Array.from({ length: 14 }, (_, i) => <E key={i} x={(i * 47 + 20) % 600} y={((t * 60 + i * 37) % 260)} s={20}>{s.fall!}</E>)}
      <E x={420} y={k === "autumn" ? 110 + 10 * Math.sin(t * 3) : 230} s={44}>{s.animal}</E>
      <E x={330} y={225} s={40}>{s.wear}</E>
      <text x="110" y="300" fontSize="16" fill="#333">ساعات النّهار</text>
      <rect x="120" y="288" width="200" height="16" rx="8" fill="#fff" opacity=".7" /><rect x="120" y="288" width={200 * s.hours} height="16" rx="8" fill="#ff9f1c" />
    </svg>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {([["winter", "❄️ الشّتاء"], ["spring", "🌸 الرّبيع"], ["summer", "☀️ الصّيف"], ["autumn", "🍂 الخريف"]] as const).map(([n, t]) =>
        <Btn key={n} on={k === n} onClick={() => pick(n)}>{t}</Btn>)}
    </div>
  </>);
}

/* ------------------------------------------------------------------ 6. how sand dunes form */
function DuneLab({ say, mark }: Api) {
  const [n, setN] = useState(0), [blow, setBlow] = useState(false), [t, setT] = useState(0);
  const tr = useRef(0);
  useLoop(blow, (dt) => {
    const y = tr.current + dt;
    if (y > 2.2) { tr.current = 0; setT(0); setBlow(false); const m = n + 1; setN(m); say(`wind${m}`); if (m >= 3) mark("dune"); }
    else { tr.current = y; setT(y); }
  });
  const h = [0, 18, 42, 75][n] + (blow ? Math.min(1, t / 2.2) * ([18, 24, 33][n] ?? 0) : 0);
  return (<>
    <Stage>
      <rect x="0" y="0" width="600" height="320" fill="#ffe8b6" />
      <rect x="0" y="250" width="600" height="70" fill="#e9b872" />
      <path d={`M300 251 Q ${360 + h} ${250 - h * 1.4} ${430 + h * 1.6} 251 Z`} fill="#d9a35a" />
      <ellipse cx="300" cy="238" rx="28" ry="20" fill="#7d6b5d" />
      {blow && Array.from({ length: 26 }, (_, i) => { const p = (t * 1.3 + i / 26) % 1; return <circle key={i} cx={20 + p * 300} cy={150 + ((i * 29) % 90) + p * 40} r="3" fill="#c98b3c" />; })}
      {blow && <E x={60} y={120} s={50}>🌬️</E>}
    </Stage>
    <div className="mt-4 flex justify-center gap-2">
      <Btn onClick={() => { tr.current = 0; setT(0); setBlow(true); }} disabled={blow || n >= 3}>🌬️ تهبُّ الرّياح ({n}/3)</Btn>
      <Btn onClick={() => { setN(0); setBlow(false); }}>↩️ من جديد</Btn>
    </div>
  </>);
}

/* ------------------------------------------------------------------ 7. saving water while brushing */
function TapLab({ say, mark }: Api) {
  const [mode, setMode] = useState<"open" | "cup" | null>(null), [t, setT] = useState(0), [res, setRes] = useState<Record<string, number>>({});
  const flowing = mode === "open" || (mode === "cup" && t < 1.2);
  const tr = useRef(0);
  useLoop(mode !== null && t < 6, (dt) => {
    const y = Math.min(6, tr.current + dt); tr.current = y; setT(y);
    if (y >= 6 && mode) { const used = mode === "open" ? 12 : 0.5; setRes((r) => ({ ...r, [mode]: used })); mark(mode); say(mode); }
  });
  const litres = Math.max(0, mode === "open" ? t * 2 : Math.min(t, 1.2) * 0.42);
  return (<>
    <Stage>
      <rect x="140" y="200" width="200" height="40" rx="20" fill="#e5e7eb" /><rect x="225" y="70" width="18" height="70" fill="#9ca3af" /><rect x="225" y="70" width="70" height="16" fill="#9ca3af" />
      {flowing && <rect x="230" y="140" width="8" height="70" fill="#4cc9f0" opacity=".8" />}
      {mode === "cup" && <E x={234} y={185} s={40}>🥛</E>}
      <E x={170} y={140} s={60}>{mode ? "🪥" : "🧒"}</E>
      <text x="420" y="60" fontSize="18" fill="#333" textAnchor="middle">الماء المستعمَل</text>
      <rect x="395" y="75" width="50" height="200" rx="8" fill="#fff" stroke="#9ca3af" />
      <rect x="395" y={275 - Math.min(200, litres * 15)} width="50" height={Math.min(200, litres * 15)} rx="8" fill="#4cc9f0" />
      <text x="420" y="300" fontSize="20" fontWeight="700" textAnchor="middle">{litres.toFixed(1)} لتر</text>
      {Object.entries(res).map(([k, v], i) => <text key={k} x="510" y={120 + i * 40} fontSize="17" textAnchor="middle">{k === "open" ? "🚿" : "🥛"} {v} لتر</text>)}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Btn on={mode === "open"} onClick={() => { tr.current = 0; setT(0); setMode("open"); }} disabled={mode !== null && t < 6}>🚿 أترك الصّنبورَ مفتوحاً</Btn>
      <Btn on={mode === "cup"} onClick={() => { tr.current = 0; setT(0); setMode("cup"); }} disabled={mode !== null && t < 6}>🥛 أستخدمُ الكوب</Btn>
    </div>
  </>);
}

/* ------------------------------------------------------------------ 8. testing materials with water and a magnet */
const MATS = [
  { k: "sponge", e: "🧽", t: "إسفنج", absorb: true, iron: false }, { k: "towel", e: "🧻", t: "ورق تنشيف", absorb: true, iron: false },
  { k: "umbrella", e: "☂️", t: "مِظلّة", absorb: false, iron: false }, { k: "glass", e: "🫙", t: "زجاج", absorb: false, iron: false },
  { k: "nail", e: "🔩", t: "مسمار حديد", absorb: false, iron: true }, { k: "wood", e: "🪵", t: "خشب", absorb: false, iron: false },
];
function MaterialLab({ say, mark }: Api) {
  const [tool, setTool] = useState<"water" | "magnet">("water"), [seen, setSeen] = useState<Record<string, string>>({});
  const test = (m: (typeof MATS)[number]) => {
    const r = tool === "water" ? (m.absorb ? "absorb" : "proof") : (m.iron ? "attract" : "no");
    setSeen((s) => ({ ...s, [`${tool}-${m.k}`]: r })); mark(r); say(r);
  };
  const tag = { absorb: "💧 يمتصّ الماء", proof: "☔ مقاوِم للماء", attract: "🧲 يُجذَب", no: "✖️ لا يُجذَب" } as Record<string, string>;
  return (<>
    <div className="flex justify-center gap-2">
      <Btn on={tool === "water"} onClick={() => setTool("water")}>💧 أسكبُ الماء</Btn>
      <Btn on={tool === "magnet"} onClick={() => setTool("magnet")}>🧲 أقرّبُ المغناطيس</Btn>
    </div>
    <div className="mt-4 grid grid-cols-3 gap-3 md:grid-cols-6">
      {MATS.map((m) => { const r = seen[`${tool}-${m.k}`]; return (
        <button key={m.k} type="button" onClick={() => test(m)} className={`rounded-2xl border-2 p-3 text-center transition ${r ? "border-ok bg-ok/10" : "border-line bg-white hover:border-ink"}`}>
          <div className="text-5xl">{m.e}</div><div className="mt-1">{m.t}</div>
          <div className="mt-1 min-h-[1.5em] text-sm font-bold">{r ? tag[r] : ""}</div>
        </button>); })}
    </div>
  </>);
}

/* ------------------------------------------------------------------ 9. solid, liquid and gas in different containers */
const CONT = {
  tall: { d: "M80 40 L80 240 L160 240 L160 40", box: [80, 40, 80, 200] },
  bowl: { d: "M20 120 Q20 240 120 240 Q220 240 220 120", box: [20, 120, 200, 120] },
  box: { d: "M20 80 L20 240 L200 240 L200 80", box: [20, 80, 180, 160] },
} as const;
function StateLab({ say, mark }: Api) {
  const [sub, setSub] = useState<"solid" | "liquid" | "gas">("liquid"), [fill, setFill] = useState<Record<string, string>>({}), [t, setT] = useState(0);
  useLoop(true, (dt) => setT((x) => x + dt));
  const put = (c: string) => { setFill((f) => ({ ...f, [c]: sub })); mark(sub); say(sub); };
  return (<>
    <div className="flex flex-wrap justify-center gap-2">
      <Btn on={sub === "solid"} onClick={() => setSub("solid")}>🧊 مكعّب (صلب)</Btn>
      <Btn on={sub === "liquid"} onClick={() => setSub("liquid")}>🧃 عصير (سائل)</Btn>
      <Btn on={sub === "gas"} onClick={() => setSub("gas")}>🎈 هواء (غاز)</Btn>
    </div>
    <div className="mt-4 grid grid-cols-3 gap-3">
      {(Object.keys(CONT) as (keyof typeof CONT)[]).map((c) => { const C = CONT[c], [x, y, w, h] = C.box, f = fill[c]; return (
        <button key={c} type="button" onClick={() => put(c)} className="rounded-2xl border-2 border-line bg-white p-2 hover:border-ink">
          <svg viewBox="0 0 240 260" className="w-full">
            <defs><clipPath id={`cp-${c}`}><path d={C.d + " Z"} /></clipPath></defs>
            <g clipPath={`url(#cp-${c})`}>
              {f === "liquid" && <rect x="0" y={y + h * 0.35} width="240" height="260" fill="#ff9f1c" opacity=".85" />}
              {f === "gas" && Array.from({ length: 30 }, (_, i) => <circle key={i} cx={x + ((i * 37 + t * 40 * ((i % 3) + 1)) % w)} cy={y + ((i * 53 + t * 30 * ((i % 2) + 1)) % h)} r="5" fill="#90caf9" />)}
            </g>
            {f === "solid" && <rect x={x + w / 2 - 35} y={240 - 70} width="70" height="70" rx="6" fill="#4cc9f0" stroke="#1d6fa5" strokeWidth="3" />}
            <path d={C.d} fill="none" stroke="#374151" strokeWidth="6" strokeLinejoin="round" />
          </svg>
        </button>); })}
    </div>
    <p className="mt-3 text-center text-slate">أختارُ المادّةَ، ثمّ ألمسُ الوعاءَ لأضعَها فيه.</p>
  </>);
}

const LABS: Record<string, (a: Api) => ReactNode> = {
  motion: (a) => <MotionLab {...a} />, force: (a) => <ForceLab {...a} />, magnet: (a) => <MagnetLab {...a} />, sky: (a) => <SkyLab {...a} />,
  seasons: (a) => <SeasonLab {...a} />, dune: (a) => <DuneLab {...a} />, tap: (a) => <TapLab {...a} />, material: (a) => <MaterialLab {...a} />,
  states: (a) => <StateLab {...a} />,
};

/** The lab step: intro line, the lab, the task chips, and «التالي» once every task is done. */
export function LabStepView({ s, lang, onNext }: { s: LabStep; lang: "ar" | "en"; onNext: () => void }) {
  const [done, setDone] = useState<Set<string>>(new Set());
  useEffect(() => { speak(s.say, lang, s.audio); return () => stopSpeaking(); }, [s]); // eslint-disable-line react-hooks/exhaustive-deps
  const api: Api = {
    say: (k) => s.msgs[k] && speak(s.msgs[k], lang, s.msgsAudio?.[k]),
    mark: (k) => setDone((d) => (d.has(k) ? d : new Set(d).add(k))),
    done,
  };
  const all = s.tasks.every((t) => done.has(t.id));
  return (
    <div className="mx-auto max-w-3xl rounded-3xl border-4 border-[#bde0fe] bg-white p-5 md:p-8" dir={lang === "en" ? "ltr" : "rtl"}>
      <div className="flex items-center justify-center gap-2"><span className="rounded-full bg-[#e0f2ff] px-4 py-1 text-sm font-bold text-[#1d6fa5]">{SOCIAL_LABS[s.kind] ? `🧭 ${L(lang, "نشاطي", "My activity")}` : `🔬 ${L(lang, "مختبري", "My lab")}`}</span></div>
      <h3 className="display mt-3 text-center text-3xl">{s.title}</h3>
      <p className="mx-auto mt-2 max-w-2xl text-center text-lg leading-relaxed">{s.say}</p>
      <div className="mt-5">{SOCIAL_LABS[s.kind] ? SOCIAL_LABS[s.kind]({ ...api, mode: s.mode, bins: s.bins, items: s.items, has: (k) => k in s.msgs, lang }) : LABS[s.kind]?.(api)}</div>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {s.tasks.map((t) => <span key={t.id} className={`rounded-full border px-3 py-1 text-sm ${done.has(t.id) ? "border-ok bg-ok/10 font-bold" : "border-line text-slate"}`}>{done.has(t.id) ? "✅" : "⬜"} {t.t}</span>)}
      </div>
      <div className="mt-6 text-center">
        <button type="button" onClick={() => { stopSpeaking(); onNext(); }} disabled={!all} className="btn btn-ink !px-10 !py-3.5 text-lg disabled:opacity-40">
          {all ? L(lang, "التالي", "Next") : SOCIAL_LABS[s.kind] ? L(lang, "أكمِلِ النّشاط أوّلاً", "Finish the activity first") : L(lang, "أكمِلِ التّجربة أوّلاً", "Finish the experiment")}
        </button>
      </div>
    </div>
  );
}
