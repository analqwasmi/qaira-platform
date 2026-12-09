"use client";
/* Science virtual labs: a lesson step ("lab") where the child does the experiment on screen.
 * Each lab has a few tasks (chips at the bottom); «التالي» unlocks when they are all done.
 * Every sentence a lab says comes from the lesson JSON (s.msgs), so it has a recording like any other line. */
import { Viewer, useSvgDrag } from "../Viewer";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { type Api, L, useLoop, Btn, Stage } from "./kit";
import { LabRoom, Tree, Football, Ball, Plate } from "./props";
import { Outdoor, Child, Car, BarMagnet, Stone, Basin, Glass, Sheep, Bird } from "./props2";
import { Starfield, Sun } from "../social/space";
import { Globe } from "../globe";
import { G2_LABS } from "./LabsG2";
import { G3_LABS } from "./LabsG3";
import { G4_LABS } from "./LabsG4";
import { G1T1_LABS } from "./LabsG1T1";
import { G2T1_LABS } from "./LabsG2T1";
import { G3T1_LABS } from "./LabsG3T1";
import { G4T1_LABS } from "./LabsG4T1";
import type { Step } from "../schema";
import { speak, stopSpeaking, chime } from "../speak";
import { SOCIAL_LABS } from "../social/SocialLabs";

export type LabStep = Extract<Step, { type: "lab" }>;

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
  const sw = path === "swing" ? 0.9 * Math.sin(2 * Math.PI * 2 * t) : 0;
  return (<>
    <Stage>
      <Outdoor horizon={250} id="mot" />
      <Tree x={540} y={262} s={0.8} />
      {path && path !== "swing" && <polyline points={trail} fill="none" stroke="#ff9f1c" strokeWidth="4" strokeDasharray="10 8" opacity=".75" />}
      {path === "swing" && <g>
        <path d="M200 300 L230 30 M400 300 L370 30" stroke="#6b4223" strokeWidth="10" strokeLinecap="round" /><rect x="220" y="24" width="160" height="12" rx="6" fill="#7a4f26" />
        <g transform={`rotate(${(-sw * 180) / Math.PI} 300 36)`}>
          <line x1="285" y1="36" x2="285" y2="230" stroke="#4b3a2a" strokeWidth="3" /><line x1="315" y1="36" x2="315" y2="230" stroke="#4b3a2a" strokeWidth="3" />
          <rect x="276" y="228" width="48" height="8" rx="3" fill="#a8743f" />
          <Child x={300} y={262} s={0.62} shirt="#e0634a" mood="happy" /></g></g>}
      {(!path || path === "line") && <Car x={x} y={y + 20} c="#3b6fd1" roll={x} id="mtc" />}
      {path === "circle" && <Ball x={x} y={y} r={22} c="#e23d3d" id="mtb" />}
      {path === "zigzag" && <Football x={x} y={y} r={24} rot={t * 900} />}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {([["line", "خطّ مستقيم"], ["zigzag", "متعرّج"], ["circle", "دائريّ"], ["swing", "إلى الأمام والخلف"]] as const).map(([k, t]) =>
        <Btn key={k} on={path === k} onClick={() => go(k)}>{t}</Btn>)}
    </div>
  </>);
}

/* ------------------------------------------------------------------ 2. pushing, pulling and stopping */
function ForceLab({ say, mark }: Api) {
  const [x, setXs] = useState(120), xr = useRef(120), v = useRef(0), [moving, setMoving] = useState(false), act = useRef("");
  const setX = (n: number) => { xr.current = n; setXs(n); };
  const [hand, setHand] = useState<{ x: number; k: "push" | "pull" | "stop" } | null>(null);
  useLoop(moving, (dt) => {
    let n = xr.current + v.current * dt;
    v.current -= Math.sign(v.current) * 120 * dt;
    if (n > 540 || n < 70) { n = Math.max(70, Math.min(540, n)); v.current = 0; }
    setX(n);
    if (Math.abs(v.current) < 6) { v.current = 0; setMoving(false); if (act.current) { mark(act.current); say(act.current); act.current = ""; } }
  });
  const stop = () => { if (!moving) return; v.current = 0; setMoving(false); setHand({ x: x + 70, k: "stop" }); setTimeout(() => setHand(null), 700); mark("stop"); say("stop"); act.current = ""; };
  /* the child moves the car by hand: the speed of the flick when the finger lifts sets the push or the pull */
  const fl = useRef({ vx: 0, t: 0, d: 0 });
  const grab = useSvgDrag((dx) => {
    if (moving) return;
    const now = performance.now(), dt = Math.max(8, now - fl.current.t) / 1000;
    fl.current = { vx: 0.6 * fl.current.vx + 0.4 * (dx / dt), t: now, d: fl.current.d + dx };
    setX(Math.max(70, Math.min(540, xr.current + dx)));
  }, () => {
    const { vx, d } = fl.current; fl.current = { vx: 0, t: 0, d: 0 };
    if (moving || Math.abs(d) < 8) return;
    if (vx > 0) { const hard = vx > 650; v.current = hard ? 400 : 170; act.current = hard ? "hard" : "soft"; setHand({ x: 70, k: "push" }); setTimeout(() => setHand(null), 500); }
    else { v.current = -Math.min(320, Math.max(160, -vx * 0.5)); act.current = "pull"; setHand({ x: 60, k: "pull" }); setTimeout(() => setHand(null), 900); }
    setMoving(true);
  });
  const arrow = (x1: number, x2: number, c: string) => <g stroke={c} strokeWidth="7" strokeLinecap="round"><line x1={x1} y1="150" x2={x2} y2="150" /><path d={`M${x2} 150 l${x2 > x1 ? -14 : 14} -10 M${x2} 150 l${x2 > x1 ? -14 : 14} 10`} /></g>;
  return (<>
    <Stage>
      <LabRoom bench={240} id="frc" />
      {[1, 2, 3, 4, 5].map((i) => <line key={i} x1={i * 100} y1="240" x2={i * 100} y2="254" stroke="#5a3616" strokeWidth="2" />)}
      {act.current === "pull" && moving && <line x1="60" y1="222" x2={x - 60} y2="222" stroke="#444" strokeWidth="3" />}
      <g {...grab} onClick={() => { if (moving) stop(); }}><rect x={x - 80} y={170} width={160} height={80} fill="transparent" /><Car x={x} y={240} s={0.9} c="#e0634a" roll={x} id="frcar" /></g>
      {hand?.k === "push" && arrow(30, 110, "#16a34a")}
      {hand?.k === "pull" && arrow(150, 40, "#2563eb")}
      {hand?.k === "stop" && arrow(hand.x + 60, hand.x - 10, "#dc2626")}
      {hand && <Plate x={300} y={40}>{hand.k === "push" ? "دفع" : hand.k === "pull" ? "سحب" : "إيقاف"}</Plate>}
    </Stage>
    <p className="mt-3 text-center text-base text-slate">👆 ادفعِ السيّارةَ بإصبعك إلى الأمام (خفيفاً أو بقوّة)، أو اسحبها إلى الخلف، والمسها وهي تتحرّك لتوقفها.</p>
  </>);
}

/* ------------------------------------------------------------------ 3. magnets */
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
  /* by hand: the child slides the right magnet toward the left one; close enough, they snap together or jump apart */
  const drag = useSvgDrag((dx) => {
    if (run) return;
    const n = Math.max(0, Math.min(300, gr.current + dx * 2)); gr.current = n; setGap(n);
    if (n < 70) setRun(same ? "out" : "in");
  });
  const reset = () => { setRun(null); gr.current = 120; setGap(120); };
  const lx = 300 - gap / 2 - 160, rx = 300 + gap / 2;
  return (<>
    <Stage h={260}>
      <LabRoom h={260} bench={170} id="mgr" />
      <BarMagnet x={lx} y={110} flip={fl} onClick={() => { reset(); setFl(!fl); }} />
      <g {...drag}><rect x={rx - 10} y={70} width={180} height={90} fill="transparent" /><BarMagnet x={rx} y={110} flip={fr} onClick={() => { reset(); setFr(!fr); }} /></g>
      {gap < 60 && [0, 1, 2].map((i) => <path key={i} d={`M${300 - 30 - i * 10} ${120 - i * 10} q${30 + i * 10} ${-20 - i * 8} ${60 + i * 20} 0`} fill="none" stroke="#f2c230" strokeWidth="2" opacity={0.8 - i * 0.2} />)}
      <text x="300" y="215" textAnchor="middle" fontSize="17" fill="#fff" fontWeight="700">👆 اسحبِ المغناطيسَ الأيمنَ نحوَ الأيسر</text>
      <text x="300" y="240" textAnchor="middle" fontSize="15" fill="#fff" opacity=".85">والمسْ أيَّ مغناطيسٍ لتقلبَه</text>
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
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
    <svg viewBox="0 0 600 340" className="w-full select-none rounded-2xl" style={{ background: "#050816" }}>
      <rect width="600" height="340" fill="#050816" /><Starfield w={600} h={340} id="skst" t={a * 3} />
      <ellipse cx="330" cy="170" rx="190" ry="95" fill="none" stroke="#fff" strokeOpacity=".18" strokeDasharray="4 6" />
      {ey < 170 && <g onClick={() => tap("earth")} style={{ cursor: "pointer" }}><Globe cx={ex} cy={ey} r={20} center={[30 + a * 300, 10]} sun={[30 + a * 300 + 90, 0]} id="skg1" highlight={[]} /></g>}
      <g onClick={() => tap("sun")} style={{ cursor: "pointer" }}><Sun x={330} y={170} r={58} t={a * 3} id="sksun" />
        {done.has("sun") && <text x="330" y="170" textAnchor="middle" dominantBaseline="central" fontSize="22" fontWeight="700" fill="#5a2a00">الشّمس</text>}</g>
      {ey >= 170 && <g onClick={() => tap("earth")} style={{ cursor: "pointer" }}><Globe cx={ex} cy={ey} r={22} center={[30 + a * 300, 10]} sun={[30 + a * 300 + 90, 0]} id="skg2" highlight={[]} /></g>}
      {done.has("earth") && <text x={ex} y={ey + 40} textAnchor="middle" fill="#fff" fontSize="18">الأرض</text>}
      <g onClick={() => tap("moon")} style={{ cursor: "pointer" }}>
        <defs><radialGradient id="skmoon" cx=".35" cy=".35" r=".8"><stop offset="0" stopColor="#f4f4f4" /><stop offset=".7" stopColor="#a9a9a9" /><stop offset="1" stopColor="#4a4a4a" /></radialGradient></defs>
        <circle cx={mx} cy={my} r="10" fill="url(#skmoon)" /><circle cx={mx - 3} cy={my + 2} r="2" fill="#8a8a8a" /><circle cx={mx + 3} cy={my - 3} r="1.4" fill="#8a8a8a" />
        <circle cx={mx} cy={my} r="16" fill="transparent" />
        {done.has("moon") && <text x={mx} y={my - 20} textAnchor="middle" fill="#fff" fontSize="16">القمر</text>}
      </g>
    </svg>
    <p className="mt-3 text-center text-slate">ألمسُ الشّمسَ، ثمّ الأرضَ، ثمّ القمرَ الصّغير.</p>
  </>);
}

/* ------------------------------------------------------------------ 5. the four seasons */
const SEASON = {
  winter: { sky: ["#9fb3c8", "#e3e9ef"], ground: ["#f4f7fb", "#cfd9e3"], leaves: null, sun: 0.35, shirt: "#c0392b", coat: true, hours: 0.35 },
  spring: { sky: ["#6fb8ef", "#dff0fb"], ground: ["#a6dd7f", "#5f9e45"], leaves: "#5cbf62", sun: 0.6, shirt: "#5fb3e8", coat: false, hours: 0.6 },
  summer: { sky: ["#3f9ee8", "#cfe9fa"], ground: ["#d9d46b", "#a8a13c"], leaves: "#2d8a46", sun: 1, shirt: "#ffb347", coat: false, hours: 0.85 },
  autumn: { sky: ["#e9b57a", "#fbe6c8"], ground: ["#d9a066", "#a8703c"], leaves: "#e0822a", sun: 0.55, shirt: "#8a5a2b", coat: true, hours: 0.5 },
} as const;
function SeasonLab({ say, mark }: Api) {
  const [k, setK] = useState<keyof typeof SEASON>("spring"), [t, setT] = useState(0);
  useLoop(true, (dt) => setT((x) => x + dt));
  const s = SEASON[k];
  const pick = (n: keyof typeof SEASON) => { setK(n); mark(n); say(n); };
  const crown = [[200, 95], [150, 112], [255, 115], [172, 78], [230, 80], [200, 130], [130, 140], [270, 142]];
  return (<>
    <Stage h={330}>
      <Outdoor h={330} horizon={250} id={`ss${k}`} sky={[s.sky[0], s.sky[1]]} ground={[s.ground[0], s.ground[1]]} hills={k === "winter" ? "#dfe6ee" : "#8fb59a"} />
      <Sun x={520} y={60 - s.sun * 10} r={18 + s.sun * 14} t={t} id="sssun" />
      {k === "winter" && <g fill="#fff" opacity=".9"><ellipse cx="460" cy="70" rx="70" ry="22" /><ellipse cx="500" cy="58" rx="40" ry="20" /></g>}
      <path d="M190 262 q4 -60 -2 -112 h24 q-6 52 -2 112z" fill="#6b4223" />
      <path d="M200 170 L150 120 M202 178 L258 122 M200 150 L200 92 M201 160 L132 146 M203 166 L270 150" stroke="#6b4223" strokeWidth="8" strokeLinecap="round" />
      {s.leaves && crown.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={k === "autumn" ? 28 : 36} fill={s.leaves!} opacity={k === "autumn" ? 0.85 : 0.95} />)}
      {s.leaves && crown.map(([x, y], i) => <circle key={`h${i}`} cx={x - 8} cy={y - 10} r="14" fill="#fff" opacity=".12" />)}
      {k === "winter" && <path d="M150 116 h18 M190 90 h22 M245 116 h22 M126 142 h14 M262 146 h16" stroke="#fff" strokeWidth="7" strokeLinecap="round" />}
      {k === "spring" && crown.map(([x, y], i) => <g key={`f${i}`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={x + 8} cy={y - 6} rx="4" ry="7" fill="#ffc0d6" transform={`rotate(${r} ${x + 8} ${y + 1})`} />)}<circle cx={x + 8} cy={y + 1} r="3" fill="#f2c230" /></g>)}
      {k === "summer" && crown.slice(0, 6).map(([x, y], i) => <circle key={`p${i}`} cx={x + 10} cy={y + 8} r="7" fill="#f28c3a" stroke="#b5521a" />)}
      {k === "winter" && Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 47 + 20 + 10 * Math.sin(t + i)) % 600} cy={(t * 40 + i * 37) % 330} r={1.5 + (i % 3)} fill="#fff" />)}
      {k === "winter" && Array.from({ length: 14 }, (_, i) => <line key={`r${i}`} x1={(i * 53) % 600} y1={(t * 200 + i * 47) % 330} x2={(i * 53) % 600 - 4} y2={(t * 200 + i * 47) % 330 + 12} stroke="#e6eef6" strokeWidth="1.5" />)}
      {k === "autumn" && Array.from({ length: 14 }, (_, i) => { const lx = (i * 41 + 120 + 20 * Math.sin(t * 1.5 + i)) % 600, ly = (t * 50 + i * 37) % 260; return <ellipse key={i} cx={lx} cy={ly} rx="6" ry="3.5" fill={i % 2 ? "#e0822a" : "#c4521e"} transform={`rotate(${t * 120 + i * 40} ${lx} ${ly})`} />; })}
      {k === "autumn" && [0, 1, 2, 3, 4].map((i) => <Bird key={i} x={((t * 40 + i * 30) % 700) - 50 + (i % 2) * 20} y={70 + i * 12} s={1} t={t + i} />)}
      {k === "spring" && <><Sheep x={420} y={262} s={1.1} /><Sheep x={470} y={270} s={0.6} /></>}
      {k === "summer" && Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${330 + i * 40} 250 q6 -8 0 -16 q-6 -8 0 -16`} stroke="#fff" strokeOpacity=".35" strokeWidth="2" fill="none" transform={`translate(0 ${-((t * 20 + i * 8) % 30)})`} />)}
      <Child x={340} y={268} s={0.8} shirt={s.shirt} mood={k === "summer" ? "hot" : "happy"} />
      {s.coat && <path d="M322 186 q18 -6 36 0" stroke="#f2c230" strokeWidth="6" fill="none" />}
      {k === "summer" && <path d="M322 168 q18 -22 36 0z" fill="#e74c3c" />}
      <text x="110" y="312" fontSize="15" fill="#1f2937" fontWeight="700">ساعات النّهار</text>
      <rect x="120" y="302" width="200" height="14" rx="7" fill="#fff" opacity=".8" /><rect x="120" y="302" width={200 * s.hours} height="14" rx="7" fill="#ff9f1c" />
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {([["winter", "الشّتاء"], ["spring", "الرّبيع"], ["summer", "الصّيف"], ["autumn", "الخريف"]] as const).map(([n, t]) =>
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
      <Outdoor horizon={250} id="dun" sky={["#7fbde8", "#fbe8c4"]} ground={["#f0c98a", "#c99550"]} hills="#e9c38a" />
      <defs><linearGradient id="dnsand" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f7d79c" /><stop offset=".6" stopColor="#e0ad62" /><stop offset="1" stopColor="#b9853f" /></linearGradient></defs>
      <path d={`M300 252 Q ${360 + h} ${250 - h * 1.4} ${430 + h * 1.6} 252 Z`} fill="url(#dnsand)" />
      <path d={`M${330 + h * 0.6} ${250 - h * 0.6} q20 -6 40 0`} stroke="#fff" strokeOpacity=".35" fill="none" />
      <Stone x={300} y={256} s={1.1} id="dnst" />
      {blow && Array.from({ length: 6 }, (_, i) => <path key={`w${i}`} d={`M${((t * 260 + i * 70) % 420) - 80} ${120 + i * 22} q30 -10 60 0 q20 6 40 -4`} fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="3" strokeLinecap="round" />)}
      {blow && Array.from({ length: 26 }, (_, i) => { const p = (t * 1.3 + i / 26) % 1; return <circle key={i} cx={20 + p * 300} cy={170 + ((i * 29) % 60) + p * 40} r="2.5" fill="#b9853f" />; })}
    </Stage>
    <div className="mt-4 flex justify-center gap-2">
      <Btn onClick={() => { tr.current = 0; setT(0); setBlow(true); }} disabled={blow || n >= 3}>تهبُّ الرّياح ({n}/3)</Btn>
      <Btn onClick={() => { setN(0); setBlow(false); }}>من جديد</Btn>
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
      <defs><pattern id="tptile" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#e9f1f6" /><path d="M0 0 H40 M0 0 V40" stroke="#c9d6df" /></pattern></defs>
      <rect width="600" height="320" fill="url(#tptile)" /><rect y="250" width="600" height="70" fill="#cfd8df" />
      <rect x="150" y="40" width="160" height="100" rx="8" fill="#dfeef7" stroke="#9fb3c0" strokeWidth="4" /><path d="M170 60 l40 60 M200 56 l30 44" stroke="#fff" strokeWidth="4" opacity=".7" />
      <Basin x={230} y={190} flow={flowing ? 1 : 0} t={t} />
      {mode === "cup" && <Glass x={263} y={250} w={36} h={50} id="tpcup"><rect x="240" y={250 - Math.min(1, t / 1.2) * 38} width="50" height="50" fill="#7fd0f5" opacity=".7" /></Glass>}
      <Child x={90} y={300} s={1} shirt="#4fa3e0" arm={mode ? 40 : 0}>{mode && <g><rect x="26" y="-74" width="4" height="30" fill="#2f86c6" /><rect x="24" y="-80" width="8" height="8" fill="#fff" stroke="#ccc" /></g>}</Child>
      <text x="460" y="50" fontSize="18" fill="#333" textAnchor="middle" fontWeight="700">الماء المستعمَل</text>
      <Glass x={460} y={275} w={70} h={205} id="tpmeter"><rect x="420" y={275 - Math.min(200, litres * 15)} width="80" height={Math.min(200, litres * 15)} fill="#4cc9f0" opacity=".7" /></Glass>
      <text x="460" y="302" fontSize="20" fontWeight="700" textAnchor="middle">{litres.toFixed(1)} لتر</text>
      {Object.entries(res).map(([k, v], i) => <text key={k} x="555" y={120 + i * 40} fontSize="15" fontWeight="700" textAnchor="middle">{k === "open" ? "الصنبور" : "الكوب"}: {v} لتر</text>)}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Btn on={mode === "open"} onClick={() => { tr.current = 0; setT(0); setMode("open"); }} disabled={mode !== null && t < 6}>أترك الصّنبورَ مفتوحاً</Btn>
      <Btn on={mode === "cup"} onClick={() => { tr.current = 0; setT(0); setMode("cup"); }} disabled={mode !== null && t < 6}>أستخدمُ الكوب</Btn>
    </div>
  </>);
}

/* ------------------------------------------------------------------ 8. testing materials with water and a magnet */
const MATS = [
  { k: "sponge", e: "🧽", t: "إسفنج", absorb: true, iron: false }, { k: "towel", e: "🧻", t: "ورق تنشيف", absorb: true, iron: false },
  { k: "umbrella", e: "☂️", t: "مِظلّة", absorb: false, iron: false }, { k: "glass", e: "🫙", t: "زجاج", absorb: false, iron: false },
  { k: "nail", e: "🔩", t: "مسمار حديد", absorb: false, iron: true }, { k: "wood", e: "🪵", t: "خشب", absorb: false, iron: false },
];
/** Small drawn pictures of the materials (no emoji). */
function MatIcon({ k, wet }: { k: string; wet: boolean }) {
  const drop = wet && <path d="M18 -34 q6 10 0 14 q-6 -4 0 -14z" fill="#4cc9f0" />;
  if (k === "sponge") return <g><rect x="-30" y="-16" width="60" height="34" rx="6" fill="#f6d34a" /><rect x="-30" y="-24" width="60" height="10" rx="4" fill="#3fa55b" />
    {[[-18, 0], [-4, 8], [10, -2], [20, 10], [-22, 12]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="#d9a92a" />)}{wet && <rect x="-30" y="-16" width="60" height="34" rx="6" fill="#4cc9f0" opacity=".35" />}{drop}</g>;
  if (k === "towel") return <g><ellipse cx="0" cy="0" rx="22" ry="28" fill="#fbfbf8" stroke="#d9d6cc" /><ellipse cx="0" cy="0" rx="7" ry="9" fill="#d9d6cc" /><path d="M20 -10 h14 v34 h-14" fill="#fbfbf8" stroke="#d9d6cc" />{wet && <ellipse cx="6" cy="6" rx="16" ry="12" fill="#4cc9f0" opacity=".35" />}{drop}</g>;
  if (k === "umbrella") return <g><path d="M-32 0 q32 -46 64 0 q-8 -6 -16 0 q-8 -6 -16 0 q-8 -6 -16 0 q-8 -6 -16 0z" fill="#e23d3d" /><path d="M0 -2 v30 q0 6 -6 6" stroke="#333" strokeWidth="3" fill="none" />{wet && [-20, 0, 20].map((x) => <circle key={x} cx={x} cy="-24" r="3" fill="#4cc9f0" />)}</g>;
  if (k === "glass") return <g><path d="M-18 -28 h36 l-4 56 h-28z" fill="#e8f5fc" fillOpacity=".6" stroke="#8fb3c7" strokeWidth="3" /><rect x="-12" y="-22" width="4" height="36" rx="2" fill="#fff" />{wet && <circle cx="4" cy="-32" r="3" fill="#4cc9f0" />}</g>;
  if (k === "nail") return <g transform="rotate(-30)"><rect x="-4" y="-26" width="8" height="48" fill="#8a929c" /><rect x="-12" y="-30" width="24" height="6" rx="2" fill="#6b7480" /><path d="M-4 22 l4 10 l4 -10z" fill="#8a929c" /><rect x="-3" y="-24" width="2" height="44" fill="#fff" opacity=".5" /></g>;
  return <g><rect x="-30" y="-14" width="60" height="28" rx="3" fill="#b37a3e" /><ellipse cx="30" cy="0" rx="5" ry="14" fill="#e0b27a" /><path d="M-26 -6 q20 6 40 0 M-26 6 q20 -6 44 2" stroke="#7a4d20" strokeOpacity=".5" fill="none" />{wet && <circle cx="0" cy="-20" r="3" fill="#4cc9f0" />}</g>;
}
function MaterialLab({ say, mark }: Api) {
  const [tool, setTool] = useState<"water" | "magnet">("water"), [seen, setSeen] = useState<Record<string, string>>({});
  const test = (m: (typeof MATS)[number]) => {
    const r = tool === "water" ? (m.absorb ? "absorb" : "proof") : (m.iron ? "attract" : "no");
    setSeen((s) => ({ ...s, [`${tool}-${m.k}`]: r })); mark(r); say(r);
  };
  const tag = { absorb: "يمتصّ الماء", proof: "مقاوِم للماء", attract: "يُجذَب", no: "لا يُجذَب" } as Record<string, string>;
  return (<>
    <div className="flex justify-center gap-2">
      <Btn on={tool === "water"} onClick={() => setTool("water")}>أسكبُ الماء</Btn>
      <Btn on={tool === "magnet"} onClick={() => setTool("magnet")}>أقرّبُ المغناطيس</Btn>
    </div>
    <div className="mt-4 grid grid-cols-3 gap-3 md:grid-cols-6">
      {MATS.map((m) => { const r = seen[`${tool}-${m.k}`]; return (
        <button key={m.k} type="button" onClick={() => test(m)} className={`rounded-2xl border-2 p-3 text-center transition ${r ? "border-ok bg-ok/10" : "border-line bg-white hover:border-ink"}`}>
          <svg viewBox="-40 -40 80 80" className="mx-auto h-16 w-16"><MatIcon k={m.k} wet={r === "absorb" || r === "proof"} /></svg><div className="mt-1">{m.t}</div>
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
      <Btn on={sub === "solid"} onClick={() => setSub("solid")}>مكعّب (صلب)</Btn>
      <Btn on={sub === "liquid"} onClick={() => setSub("liquid")}>عصير (سائل)</Btn>
      <Btn on={sub === "gas"} onClick={() => setSub("gas")}>هواء (غاز)</Btn>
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
            {f === "solid" && <g><rect x={x + w / 2 - 35} y={240 - 70} width="70" height="70" rx="6" fill="#bfe6fb" stroke="#6fb6dd" strokeWidth="3" /><path d={`M${x + w / 2 - 24} 184 h30`} stroke="#fff" strokeWidth="5" strokeLinecap="round" /></g>}
            <path d={C.d + " Z"} fill="#dff1fb" opacity=".25" />
            <path d={C.d} fill="none" stroke="#8fb3c7" strokeWidth="6" strokeLinejoin="round" />
            <path d={C.d} fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </button>); })}
    </div>
    <p className="mt-3 text-center text-slate">أختارُ المادّةَ، ثمّ ألمسُ الوعاءَ لأضعَها فيه.</p>
  </>);
}

const LABS: Record<string, (a: Api) => ReactNode> = {
  motion: (a) => <MotionLab {...a} />, force: (a) => <ForceLab {...a} />, magnet: (a) => <MagnetLab {...a} />, sky: (a) => <SkyLab {...a} />,
  seasons: (a) => <SeasonLab {...a} />, dune: (a) => <DuneLab {...a} />, tap: (a) => <TapLab {...a} />, material: (a) => <MaterialLab {...a} />,
  states: (a) => <StateLab {...a} />, ...G2_LABS, ...G3_LABS, ...G4_LABS, ...G1T1_LABS, ...G2T1_LABS, ...G3T1_LABS, ...G4T1_LABS,
};

/** The lab step: intro line, the lab, the task chips, and «التالي» once every task is done. */
export function LabStepView({ s, lang, onNext }: { s: LabStep; lang: "ar" | "en"; onNext: () => void }) {
  const [done, setDone] = useState<Set<string>>(new Set()), [line, setLine] = useState("");
  useEffect(() => { speak(s.say, lang, s.audio); return () => stopSpeaking(); }, [s]); // eslint-disable-line react-hooks/exhaustive-deps
  const api: Api = {
    say: (k) => { if (!s.msgs[k]) return; setLine(s.msgs[k]); speak(s.msgs[k], lang, s.msgsAudio?.[k]); },
    mark: (k) => setDone((d) => (d.has(k) ? d : new Set(d).add(k))),
    done,
  };
  const all = s.tasks.every((t) => done.has(t.id));
  return (
    <div className="mx-auto max-w-3xl rounded-3xl border-4 border-[#bde0fe] bg-white p-5 md:p-8" dir={lang === "en" ? "ltr" : "rtl"}>
      <div className="flex items-center justify-center gap-2"><span className="rounded-full bg-[#e0f2ff] px-4 py-1 text-sm font-bold text-[#1d6fa5]">{SOCIAL_LABS[s.kind] ? `🧭 ${L(lang, "نشاطي", "My activity")}` : `🔬 ${L(lang, "مختبري", "My lab")}`}</span></div>
      <h3 className="display mt-3 text-center text-3xl">{s.title}</h3>
      <p className="mx-auto mt-2 max-w-2xl text-center text-lg leading-relaxed">{s.say}</p>
      <div className="mt-5"><Viewer label={L(lang, "ملء الشاشة", "Full screen")}>{SOCIAL_LABS[s.kind] ? SOCIAL_LABS[s.kind]({ ...api, mode: s.mode, bins: s.bins, items: s.items, has: (k) => k in s.msgs, lang }) : LABS[s.kind]?.(api)}</Viewer></div>
      {/* Grade 2 children read: the lab's spoken line is also shown (G2 science labs, or any step with caption). */}
      {line && (s.kind in G2_LABS || s.kind in G3_LABS || s.kind in G4_LABS || s.caption) && <p className="mx-auto mt-4 max-w-2xl rounded-2xl bg-[#fff7e0] px-4 py-3 text-center text-lg leading-relaxed">{line}</p>}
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
