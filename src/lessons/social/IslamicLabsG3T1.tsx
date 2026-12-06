"use client";
/* Grade 3 term 1 Islamic-education activities (shown through the "lab" step like SocialLabs.tsx), all by hand:
 *   pray   a child on a prayer rug: move him with a finger through one rak'a (takbir, qiyam, ruku', i'tidal, sujud, julus, sujud, rise)
 *   adha   a busy street: carry the stone, the broken glass, the banana peel and the branch off the road, then watch people pass safely
 *   sai    the valley of Makkah: run the footsteps between as-Safa and al-Marwa seven times, then Zamzam springs and the jug is filled
 * Every sentence an activity says is in the lesson JSON (s.msgs). */
import { useRef, useState, type ReactNode } from "react";
import { chime } from "../speak";
import type { SApi } from "./SocialLabs";
import { useSvgDrags } from "../Viewer";
import { useLoop } from "../science/kit";

type P2 = [number, number];
const Pill = ({ x, y, children }: { x: number; y: number; children: string }) => {
  const w = Math.max(160, children.length * 8.2 + 34);
  return <g pointerEvents="none"><rect x={x - w / 2} y={y - 16} width={w} height="32" rx="16" fill="#0b1226" fillOpacity=".78" /><text x={x} y={y + 1} fontSize="15" fill="#fff" fontWeight="700" textAnchor="middle" dominantBaseline="central">{children}</text></g>;
};
const useT = () => { const [t, setT] = useState(0); useLoop(true, (_dt, time) => setT(time)); return t; };
const useWarn = (say: (k: string) => void) => { const last = useRef(0); return (k: string) => { if (performance.now() - last.current > 2400) { last.current = performance.now(); say(k); chime(false); } }; };
const mix = (a: P2, b: P2, u: number): P2 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];

/* ------------------------------------------------------------------ pray: one rak'a by hand */
type Pose = Record<"head" | "neck" | "hip" | "knee" | "ankle" | "toe" | "elbow" | "hand", P2>;
const LEGS_UP = { knee: [300, 272] as P2, ankle: [300, 330] as P2, toe: [322, 332] as P2, hip: [300, 214] as P2 };
const STAND: Pose = { ...LEGS_UP, neck: [302, 146], head: [306, 116], elbow: [302, 184], hand: [304, 214] };
const TAKBIR: Pose = { ...LEGS_UP, neck: [302, 146], head: [306, 116], elbow: [326, 150], hand: [318, 112] };
const QIYAM: Pose = { ...LEGS_UP, neck: [302, 146], head: [306, 116], elbow: [298, 186], hand: [322, 172] };
const RUKU: Pose = { ...LEGS_UP, neck: [372, 212], head: [402, 222], elbow: [340, 240], hand: [306, 266] };
const SUJUD: Pose = { hip: [292, 268], knee: [334, 324], ankle: [262, 326], toe: [252, 316], neck: [362, 292], head: [394, 308], elbow: [352, 312], hand: [374, 326] };
const JULUS: Pose = { hip: [282, 300], knee: [346, 322], ankle: [262, 326], toe: [252, 318], neck: [290, 226], head: [296, 196], elbow: [306, 270], hand: [334, 300] };
const PR_STEPS: { key: string; from: Pose; to: Pose; grab: "hand" | "head"; hint: string }[] = [
  { key: "takbir", from: STAND, to: TAKBIR, grab: "hand", hint: "👆 اسحب يديه إلى جانب أذنيه: تكبيرةُ الإحرام" },
  { key: "qiyam", from: TAKBIR, to: QIYAM, grab: "hand", hint: "👆 اسحب يديه إلى صدره: القيام" },
  { key: "ruku", from: QIYAM, to: RUKU, grab: "head", hint: "👆 اسحب رأسه إلى الأمام: الركوع" },
  { key: "itidal", from: RUKU, to: STAND, grab: "head", hint: "👆 اسحب رأسه إلى الأعلى: الاعتدال" },
  { key: "sujud", from: STAND, to: SUJUD, grab: "head", hint: "👆 اسحب رأسه إلى السجّادة: السجود" },
  { key: "julus", from: SUJUD, to: JULUS, grab: "head", hint: "👆 اسحب رأسه إلى الأعلى: الجلوس" },
  { key: "sujud2", from: JULUS, to: SUJUD, grab: "head", hint: "👆 اسحب رأسه إلى السجّادة: السجدةُ الثانية" },
  { key: "rise", from: SUJUD, to: STAND, grab: "head", hint: "👆 اسحب رأسه إلى الأعلى: أقومُ للركعة الثانية" },
];
function PrayLab(a: SApi) {
  const t = useT();
  const [stage, setStage] = useState(0), sR = useRef(0);
  const [u, setU] = useState(0), uR = useRef(0);
  const st = PR_STEPS[Math.min(stage, PR_STEPS.length - 1)], done = stage >= PR_STEPS.length;
  const pose = (done ? STAND : Object.fromEntries(Object.keys(st.from).map((k) => [k, mix(st.from[k as keyof Pose], st.to[k as keyof Pose], u)]))) as Pose;
  const grip = useSvgDrags((_k, dx, dy) => {
    if (sR.current >= PR_STEPS.length) return; const s = PR_STEPS[sR.current];
    const d: P2 = [s.to[s.grab][0] - s.from[s.grab][0], s.to[s.grab][1] - s.from[s.grab][1]], L2 = d[0] * d[0] + d[1] * d[1];
    uR.current = Math.max(0, Math.min(1, uR.current + (dx * d[0] + dy * d[1]) / L2)); setU(uR.current);
  }, () => {
    if (sR.current >= PR_STEPS.length) return;
    if (uR.current > 0.8) { const s = PR_STEPS[sR.current]; a.mark(s.key); a.say(s.key); chime(true); sR.current += 1; setStage(sR.current); }
    uR.current = 0; setU(0);
  });
  const limb = (p: P2[], w: number, c: string) => <polyline points={p.map((q) => q.join(",")).join(" ")} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
  const g = done ? null : pose[st.grab], target = done ? null : st.to[st.grab];
  const pulse = 1 + Math.sin(t * 5) * 0.12;
  return (<svg viewBox="0 0 640 400" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="pr-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbf3e4" /><stop offset="1" stopColor="#efdcbc" /></linearGradient>
      <linearGradient id="pr-rug" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8e1b2a" /><stop offset=".5" stopColor="#b42a3c" /><stop offset="1" stopColor="#8e1b2a" /></linearGradient>
      <radialGradient id="pr-lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#ffe9a8" stopOpacity=".7" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></radialGradient></defs>
    <rect width="640" height="400" fill="url(#pr-wall)" /><rect y="330" width="640" height="70" fill="#c89d6a" />
    {/* the mihrab arch on the qibla wall */}
    <path d="M520 330 V170 q0 -70 55 -90 q55 20 55 90 V330z" fill="#e8d2a8" stroke="#c9a46a" strokeWidth="4" /><path d="M540 330 V180 q0 -50 35 -66 q35 16 35 66 V330z" fill="#d9bd8a" />
    <circle cx="575" cy="150" r="60" fill="url(#pr-lamp)" /><path d="M575 100 v26" stroke="#8a6a3a" strokeWidth="2" /><path d="M565 126 h20 l-4 18 h-12z" fill="#e0b24a" />
    <text x="575" y="250" fontSize="13" fill="#7a5a2a" fontWeight="800" textAnchor="middle">القبلة ➜</text>
    {/* prayer rug */}
    <path d="M200 330 L470 330 L452 352 L182 352z" fill="url(#pr-rug)" stroke="#e0b24a" strokeWidth="3" /><path d="M215 334 L455 334 L443 348 L203 348z" fill="none" stroke="#f3d27a" strokeDasharray="6 4" />
    {/* the child, in profile, facing the qibla */}
    <g>
      {limb([pose.hip, pose.knee, pose.ankle, pose.toe], 22, "#2f4f7f")}
      <circle cx={pose.toe[0]} cy={pose.toe[1] - 3} r="6" fill="#f1c9a5" />
      {limb([pose.hip, pose.neck], 38, "#f0f4f8")}{limb([pose.hip, pose.neck], 30, "#ffffff")}
      <circle cx={pose.head[0]} cy={pose.head[1]} r="22" fill="#f1c9a5" />
      <path d={`M${pose.head[0] - 22} ${pose.head[1] - 4} a22 22 0 0 1 44 0 q-22 -10 -44 0z`} fill="#fff" stroke="#e5e7eb" />
      <circle cx={pose.head[0] + 10} cy={pose.head[1] + 1} r="2.4" fill="#3b2a1a" />
      {limb([pose.neck, pose.elbow, pose.hand], 14, "#e9eef5")}<circle cx={pose.hand[0]} cy={pose.hand[1]} r="7" fill="#f1c9a5" />
    </g>
    {/* what to move next */}
    {target && <circle cx={target[0]} cy={target[1]} r="16" fill="none" stroke="#22c55e" strokeWidth="3" strokeDasharray="5 5" opacity=".8" />}
    {g && <g {...grip("child")}><circle cx={g[0]} cy={g[1]} r={30} fill="transparent" /><circle cx={g[0]} cy={g[1]} r={26 * pulse} fill="none" stroke="#f59e0b" strokeWidth="3" /></g>}
    {/* the steps so far */}
    {PR_STEPS.map((s, i) => <circle key={s.key} cx={40 + i * 22} cy={380} r="7" fill={i < stage ? "#22c55e" : "#fff"} stroke="#9ca3af" />)}
    <Pill x={320} y={26}>{done ? "أتممتُ الركعةَ الأولى بخشوعٍ وإتقان" : st.hint}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ adha: remove harm from the road */
const HARM: [string, P2][] = [["stone", [180, 290]], ["glass", [330, 250]], ["peel", [450, 318]], ["branch", [250, 340]]];
function AdhaLab(a: SApi) {
  const t = useT(), warn = useWarn(a.say);
  const home = Object.fromEntries(HARM) as Record<string, P2>;
  const [pos, setPos] = useState(home), cur = useRef(home);
  const [gone, setGone] = useState<Set<string>>(new Set()), gR = useRef(gone);
  const grip = useSvgDrags((k, dx, dy) => { if (gR.current.has(k)) return; cur.current = { ...cur.current, [k]: [cur.current[k][0] + dx, cur.current[k][1] + dy] }; setPos(cur.current); },
    (k) => { if (gR.current.has(k)) return; const [x, y] = cur.current[k];
      if (y < 200) { const to: P2 = k === "stone" || k === "branch" ? [60 + gR.current.size * 30, 182] : [566, 168]; cur.current = { ...cur.current, [k]: to }; setPos(cur.current);
        gR.current = new Set(gR.current).add(k); setGone(gR.current); a.mark(k); a.say(k); chime(true); }
      else { if (y < 240) warn("up"); cur.current = { ...cur.current, [k]: home[k] }; setPos(cur.current); } });
  const clear = gR.current.size === HARM.length;
  const draw = (k: string, x: number, y: number, small: boolean) => { const s = small ? 0.55 : 1;
    return <g transform={`translate(${x} ${y}) scale(${s})`}>{k === "stone" ? <g><ellipse cx="0" cy="6" rx="30" ry="8" fill="#0003" /><path d="M-28 4 q-4 -22 14 -28 q22 -8 36 6 q10 14 0 24z" fill="#8d8a84" /><path d="M-14 -16 q10 -4 18 2" stroke="#b5b2ab" strokeWidth="4" fill="none" /></g>
      : k === "glass" ? <g><path d="M-22 6 l10 -20 l8 14z M2 8 l12 -24 l10 22z M-6 -6 l6 -12 l4 10z" fill="#9fe3d0" fillOpacity=".85" stroke="#4fb39a" /><path d="M14 -10 l3 -6" stroke="#fff" strokeWidth="2" /></g>
      : k === "peel" ? <g><path d="M-4 0 q-22 -6 -26 8 q14 -4 26 0 q-8 10 -2 18 q6 -12 6 -16 q14 8 24 2 q-12 -8 -24 -12z" fill="#f4d03f" stroke="#b7950b" /></g>
      : <g><path d="M-50 4 L50 -4" stroke="#6b4220" strokeWidth="10" strokeLinecap="round" /><path d="M-10 2 l-18 -18 M20 -2 l14 -18" stroke="#6b4220" strokeWidth="5" strokeLinecap="round" /><circle cx="-30" cy="-18" r="8" fill="#4ea347" /><circle cx="36" cy="-22" r="9" fill="#4ea347" /></g>}</g>; };
  const car = ((t * 140) % 900) - 120, kid = clear ? ((t * 50) % 760) - 60 : -999;
  return (<svg viewBox="0 0 640 400" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="ad-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ecbf2" /><stop offset="1" stopColor="#dff1fb" /></linearGradient></defs>
    <rect width="640" height="400" fill="url(#ad-sky)" />
    {[[20, 70, 90], [120, 40, 80], [210, 90, 110], [330, 55, 90], [430, 80, 70], [510, 30, 120]].map(([x, h, w], i) => <g key={i}><rect x={x} y={150 - h - 40} width={w} height={h + 40} fill={["#d9c7a3", "#e6d3ae", "#cdb892", "#e2cfa8", "#d4bf98", "#e9d8b6"][i]} />
      {Array.from({ length: 3 }, (_, j) => <rect key={j} x={x + 12 + j * (w / 3.2)} y={150 - h - 20} width="14" height="16" fill="#8fb8d8" />)}</g>)}
    {/* pavement and road */}
    <rect y="150" width="640" height="50" fill="#c7c2b8" />{Array.from({ length: 16 }, (_, i) => <line key={i} x1={i * 42} y1="150" x2={i * 42} y2="200" stroke="#a8a297" />)}
    <rect y="200" width="640" height="200" fill="#4a4d52" /><rect y="198" width="640" height="6" fill="#e5e1d8" />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 80 + 10} y="296" width="44" height="6" fill="#f2f2f2" />)}
    {/* the bin on the pavement */}
    <rect x="548" y="138" width="36" height="46" rx="4" fill="#2e8b57" /><rect x="544" y="132" width="44" height="8" rx="3" fill="#256f46" /><text x="566" y="166" fontSize="16" textAnchor="middle" fill="#fff">♻</text>
    {/* a car passes; once the road is clear a boy walks along the pavement */}
    <g transform={`translate(${car} 248)`} opacity={clear ? 1 : 0.35}><rect x="-50" y="-22" width="100" height="26" rx="8" fill="#e74c3c" /><path d="M-30 -22 l12 -18 h40 l12 18z" fill="#c0392b" /><path d="M-22 -22 l8 -13 h14 v13z M4 -22 v-13 h14 l8 13z" fill="#bfe3ff" /><circle cx="-28" cy="6" r="10" fill="#222" /><circle cx="28" cy="6" r="10" fill="#222" /></g>
    {clear && <g transform={`translate(${kid} 176)`}><circle cx="0" cy="-34" r="9" fill="#f1c9a5" /><rect x="-7" y="-25" width="14" height="20" rx="4" fill="#3b82f6" /><path d={`M-3 -5 l${Math.sin(t * 8) * 5} 14 M3 -5 l${-Math.sin(t * 8) * 5} 14`} stroke="#1f2937" strokeWidth="4" strokeLinecap="round" /></g>}
    {!clear && <rect x="0" y="152" width="640" height="46" fill="none" stroke="#22c55e" strokeWidth="3" strokeDasharray="8 6" opacity=".7" />}
    {HARM.map(([k]) => <g key={k} {...grip(k)}><rect x={pos[k][0] - 50} y={pos[k][1] - 30} width="100" height="50" fill="transparent" />{draw(k, pos[k][0], pos[k][1], gone.has(k))}</g>)}
    <Pill x={320} y={26}>{clear ? "الطريقُ آمن! إماطةُ الأذى عن الطريقِ صدقة" : "👆 اسحب كلّ أذًى من الشارع إلى الرصيف"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ sai: between as-Safa and al-Marwa */
const SAFA: P2 = [540, 230], MARWA: P2 = [100, 230], SPRING: P2 = [320, 340];
function SaiLab(a: SApi) {
  const t = useT(), warn = useWarn(a.say);
  const [p, setP] = useState<P2>([320, 260]), pR = useRef(p);
  const [runs, setRuns] = useState(0), rR = useRef(0), at = useRef<"" | "safa" | "marwa">("");
  const [jug, setJug] = useState<P2>([470, 360]), jR = useRef(jug), [full, setFull] = useState(false);
  const water = a.done.has("seven");
  const grip = useSvgDrags((k, dx, dy) => {
    if (k === "jug") { if (!water || full) return; jR.current = [jR.current[0] + dx, jR.current[1] + dy]; setJug(jR.current); return; }
    if (water) return; const n: P2 = [Math.max(60, Math.min(580, pR.current[0] + dx)), Math.max(200, Math.min(300, pR.current[1] + dy))]; pR.current = n; setP(n);
    const near = (q: P2) => Math.hypot(n[0] - q[0], n[1] - q[1]) < 45;
    if (near(SAFA) && at.current !== "safa") {
      if (at.current === "") { at.current = "safa"; a.mark("safa"); a.say("safa"); chime(true); }
      else { at.current = "safa"; rR.current += 1; setRuns(rR.current); chime(true); }
    } else if (near(MARWA) && at.current !== "marwa") {
      if (at.current === "") { warn("safa-first"); return; }
      at.current = "marwa"; rR.current += 1; setRuns(rR.current); chime(true);
    }
    if (rR.current >= 7 && !a.done.has("seven")) { a.mark("seven"); a.say("seven"); }
  }, (k) => {
    if (k !== "jug" || full) return;
    if (Math.hypot(jR.current[0] - SPRING[0], jR.current[1] - SPRING[1]) < 60) { jR.current = [SPRING[0] + 40, SPRING[1] - 4]; setJug(jR.current); setFull(true); a.mark("zamzam"); a.say("zamzam"); chime(true); }
    else { jR.current = [470, 360]; setJug(jR.current); }
  });
  const hill = (x: number, name: string) => <g><path d={`M${x - 90} 300 q30 -110 90 -120 q60 10 90 120z`} fill="#b48a5a" /><path d={`M${x - 60} 300 q20 -80 60 -92 q40 8 60 92z`} fill="#c79c69" />
    {[[-30, 250], [10, 232], [36, 262], [-6, 276]].map(([dx, y], i) => <ellipse key={i} cx={x + dx} cy={y} rx="12" ry="7" fill="#9c7448" />)}
    <text x={x} y="170" fontSize="18" fontWeight="800" fill="#5a3d1e" textAnchor="middle">{name}</text></g>;
  return (<svg viewBox="0 0 640 400" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="sa-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6b26b" /><stop offset=".6" stopColor="#fde3b0" /><stop offset="1" stopColor="#fff2d6" /></linearGradient>
      <radialGradient id="sa-sun" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#fff6c8" /><stop offset="1" stopColor="#ffd36b" stopOpacity="0" /></radialGradient></defs>
    <rect width="640" height="400" fill="url(#sa-sky)" /><circle cx="320" cy="90" r="70" fill="url(#sa-sun)" /><circle cx="320" cy="90" r="26" fill="#fff2b0" />
    <path d="M0 230 q160 -40 320 -10 q160 30 320 -20 V400 H0z" fill="#e9c58f" /><rect y="300" width="640" height="100" fill="#dcb57d" />
    {hill(MARWA[0], "المروة")}{hill(SAFA[0], "الصفا")}
    {/* the path between the two hills */}
    <path d={`M${MARWA[0]} 280 H${SAFA[0]}`} stroke="#f7e3bd" strokeWidth="26" strokeLinecap="round" opacity=".8" />
    {/* the spring of Zamzam */}
    {water ? <g><ellipse cx={SPRING[0]} cy={SPRING[1]} rx="54" ry="16" fill="#4fa8e0" /><ellipse cx={SPRING[0]} cy={SPRING[1] - 2} rx={30 + Math.sin(t * 4) * 6} ry="8" fill="#a7dcfa" opacity=".8" />
      {[0, 1, 2].map((i) => <circle key={i} cx={SPRING[0] - 16 + i * 16} cy={SPRING[1] - 10 - ((t * 40 + i * 12) % 30)} r="4" fill="#bfe6ff" />)}
      <text x={SPRING[0] - 64} y={SPRING[1] + 5} fontSize="15" fontWeight="800" fill="#1d5f8f" textAnchor="end">ماءُ زمزم</text></g>
      : <ellipse cx={SPRING[0]} cy={SPRING[1]} rx="40" ry="10" fill="#cfa66d" />}
    <path d="M200 330 q8 -50 4 -80 M204 250 q-30 -6 -40 10 M204 250 q30 -10 42 6 M204 252 q-16 -24 -38 -24 M204 252 q20 -26 40 -20" stroke="#4e7a2e" strokeWidth="5" fill="none" strokeLinecap="round" />
    {/* the footsteps the child moves */}
    {!water && <g {...grip("steps")}><circle cx={p[0]} cy={p[1]} r="34" fill="#fff" fillOpacity=".55" stroke="#f59e0b" strokeWidth="3" />
      <path d={`M${p[0] - 12} ${p[1] + 12} q-6 -16 2 -24 q8 4 4 24z M${p[0] + 6} ${p[1] + 2} q-6 -16 2 -24 q8 4 4 24z`} fill="#7a4e24" /></g>}
    {/* the jug, once the water flows */}
    {water && <g {...grip("jug")}><rect x={jug[0] - 30} y={jug[1] - 50} width="60" height="70" fill="transparent" />
      <path d={`M${jug[0] - 16} ${jug[1] - 36} h32 l6 10 q8 26 -4 44 h-36 q-12 -18 -4 -44z`} fill="#c97b3d" stroke="#8a4f20" strokeWidth="2" />
      {full && <path d={`M${jug[0] - 12} ${jug[1] - 26} h24`} stroke="#4fa8e0" strokeWidth="5" />}<path d={`M${jug[0] + 20} ${jug[1] - 20} q14 4 6 18`} stroke="#8a4f20" strokeWidth="3" fill="none" /></g>}
    {/* the count of the seven runs */}
    {Array.from({ length: 7 }, (_, i) => <g key={i}><circle cx={236 + i * 28} cy="382" r="11" fill={i < runs ? "#22c55e" : "#fff"} stroke="#9ca3af" /><text x={236 + i * 28} y="383" fontSize="11" fontWeight="800" textAnchor="middle" dominantBaseline="central" fill={i < runs ? "#fff" : "#6b7280"}>{i + 1}</text></g>)}
    <Pill x={320} y={26}>{full ? "شربنا من ماءِ زمزمَ المبارك" : water ? "👆 املأ الإبريق من ماء زمزم" : !a.done.has("safa") ? "👆 اسحب الخطوات إلى جبل الصفا أوّلاً" : `👆 اسعَ بين الصفا والمروة: ${"٠١٢٣٤٥٦٧"[runs]} من ٧`}</Pill>
  </svg>);
}

export const G3T1_ISLAMIC: Record<string, (a: SApi) => ReactNode> = {
  pray: (a) => <PrayLab {...a} />, adha: (a) => <AdhaLab {...a} />, sai: (a) => <SaiLab {...a} />,
};
