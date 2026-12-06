"use client";
/* Grade 2 term 1 Islamic-education activities (shown through the "lab" step like SocialLabs.tsx), all by hand:
 *   qibla      turn the arrow on the compass, with a finger, until it points to the qibla; the prayer rug turns with it
 *   wudu       turn the tap on by hand, carry water to each part of the body in the order of wudu, then turn the tap off
 *   cleanroom  a messy bedroom: put the toys in the box, the clothes in the basket, the rubbish in the bin, and sweep the dust
 * Every sentence an activity says is in the lesson JSON (s.msgs). */
import { useRef, useState, type ReactNode } from "react";
import { chime } from "../speak";
import type { SApi } from "./SocialLabs";
import { useSvgDrags } from "../Viewer";
import { useLoop } from "../science/kit";

const Pill = ({ x, y, children }: { x: number; y: number; children: string }) => {
  const w = Math.max(140, children.length * 8.2 + 34);
  return <g pointerEvents="none"><rect x={x - w / 2} y={y - 16} width={w} height="32" rx="16" fill="#0b1226" fillOpacity=".8" /><text x={x} y={y + 1} fontSize="15" fill="#fff" fontWeight="700" textAnchor="middle" dominantBaseline="central">{children}</text></g>;
};
const useT = () => { const [t, setT] = useState(0); useLoop(true, (_dt, time) => setT(time)); return t; };
const ang = (x: number, y: number, cx: number, cy: number) => (Math.atan2(x - cx, cy - y) * 180) / Math.PI; // 0 = up (north), clockwise

/* ------------------------------------------------------------------ qibla */
const QIBLA = 157; // from Amman, the qibla is a little east of south
function QiblaLab(a: SApi) {
  const t = useT();
  const [deg, setDeg] = useState(20), degR = useRef(20), told = useRef(0);
  const ok = a.done.has("qibla");
  const grip = useSvgDrags((_k, _dx, _dy, x, y) => { if (ok) return; const d = ang(x, y, 220, 220); degR.current = d; setDeg(d); }, () => {
    if (ok) return;
    const diff = Math.abs((((degR.current - QIBLA) % 360) + 540) % 360 - 180);
    if (diff < 18) { degR.current = QIBLA; setDeg(QIBLA); a.mark("qibla"); a.say("qibla"); chime(true); }
    else if (performance.now() - told.current > 2500) { told.current = performance.now(); a.say("far"); chime(false); }
  });
  const needle = Math.sin(t * 2.2) * 2;
  return (<svg viewBox="0 0 600 430" className="w-full select-none rounded-2xl">
    <defs><radialGradient id="qb-face" cx=".45" cy=".4" r=".7"><stop offset="0" stopColor="#fffdf5" /><stop offset="1" stopColor="#e8dcc0" /></radialGradient>
      <linearGradient id="qb-brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3d27a" /><stop offset=".5" stopColor="#b8862b" /><stop offset="1" stopColor="#7a5414" /></linearGradient>
      <linearGradient id="qb-room" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6efe2" /><stop offset="1" stopColor="#e6d8bd" /></linearGradient></defs>
    <rect width="600" height="430" fill="url(#qb-room)" />
    {/* the compass */}
    <circle cx="220" cy="226" r="168" fill="#00000022" /><circle cx="220" cy="220" r="168" fill="url(#qb-brass)" /><circle cx="220" cy="220" r="150" fill="url(#qb-face)" />
    {Array.from({ length: 72 }, (_, i) => { const r1 = i % 9 === 0 ? 128 : 138, A = (i * 5 * Math.PI) / 180; return <path key={i} d={`M${220 + Math.sin(A) * r1} ${220 - Math.cos(A) * r1} L${220 + Math.sin(A) * 146} ${220 - Math.cos(A) * 146}`} stroke="#6b5a3a" strokeWidth={i % 9 === 0 ? 2.5 : 1} />; })}
    {[["ش", 0], ["ق", 90], ["ج", 180], ["غ", 270]].map(([l, d]) => { const A = ((d as number) * Math.PI) / 180; return <text key={l as string} x={220 + Math.sin(A) * 110} y={220 - Math.cos(A) * 110} fontSize="24" fontWeight="800" fill={d === 0 ? "#b91c1c" : "#3b2f1c"} textAnchor="middle" dominantBaseline="central">{l}</text>; })}
    {/* magnetic needle, always north */}
    <g transform={`rotate(${needle} 220 220)`} pointerEvents="none"><path d="M220 140 l9 80 h-18z" fill="#dc2626" /><path d="M220 300 l9 -80 h-18z" fill="#94a3b8" /></g>
    {/* the arrow the child turns */}
    <g transform={`rotate(${deg} 220 220)`} {...(ok ? {} : grip("arrow"))}>
      <circle cx="220" cy="220" r="150" fill="transparent" />
      <path d="M220 96 l16 30 h-9 v94 h-14 v-94 h-9z" fill={ok ? "#16a34a" : "#0f766e"} stroke="#fff" strokeWidth="2" />
      <g transform="translate(220 80)"><rect x="-12" y="-12" width="24" height="24" fill="#111" /><rect x="-12" y="-6" width="24" height="4" fill="#d4a62a" /></g>
    </g>
    <circle cx="220" cy="220" r="12" fill="url(#qb-brass)" stroke="#5b3d0e" />
    {/* the prayer rug turns with the arrow */}
    <g transform={`translate(470 250) rotate(${deg})`}>
      <rect x="-46" y="-80" width="92" height="160" rx="6" fill="#7f1d1d" /><rect x="-38" y="-72" width="76" height="144" rx="4" fill="none" stroke="#d4a62a" strokeWidth="3" />
      <path d="M-26 -50 q26 -34 52 0 v30 h-52z" fill="#065f46" stroke="#d4a62a" strokeWidth="2" />{[-1, 1].map((s) => <path key={s} d={`M${s * 40} 80 v10 M${s * 30} 80 v10 M${s * 20} 80 v10`} stroke="#d4a62a" strokeWidth="2" />)}
    </g>
    {ok && <g transform="translate(470 92)"><rect x="-34" y="-30" width="68" height="60" fill="#111" /><rect x="-34" y="-16" width="68" height="9" fill="#d4a62a" /><rect x="-8" y="6" width="16" height="24" fill="#b8862b" />
      <text y="52" fontSize="15" fontWeight="800" fill="#065f46" textAnchor="middle">الكعبة المشرّفة</text></g>}
    <Pill x={300} y={404}>{ok ? "وجدتَ القبلة! نتّجهُ إليها في صلاتِنا" : "👆 أدِرِ السهمَ بإصبعِك حتّى يتّجهَ نحوَ القبلة"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ wudu */
const PARTS: [string, number, number, number][] = [ // key, x, y, hit radius (on the boy, centre x 360)
  ["hands", 296, 300, 30], ["mouth", 360, 148, 14], ["nose", 360, 130, 13], ["face", 360, 118, 34], ["arms", 300, 250, 34], ["head", 360, 64, 30], ["ears", 316, 122, 16], ["feet", 360, 404, 34],
];
function WuduLab(a: SApi) {
  const t = useT();
  const seq = PARTS.filter(([k]) => a.has(k)).map(([k]) => k);
  const [tap, setTap] = useState(0), tapR = useRef(0);            // tap handle angle 0 (off) .. 90 (on)
  const [drop, setDrop] = useState<[number, number]>([110, 250]), dropR = useRef(drop), [splash, setSplash] = useState<{ k: string; t: number } | null>(null);
  const told = useRef(0);
  const next = seq.find((k) => !a.done.has(k));
  const on = tap > 45, allDone = !next;
  const warn = (k: string) => { if (performance.now() - told.current > 2200) { told.current = performance.now(); a.say(k); chime(false); } };
  const grip = useSvgDrags((k, dx, dy, x, y) => {
    if (k === "tap") { const d = Math.max(0, Math.min(90, ((ang(x, y, 110, 100) + 360) % 360) - 90)); tapR.current = d; setTap(d);
      if (d > 45 && !a.done.has("tap")) { a.mark("tap"); a.say("tap"); chime(true); }
      if (d < 10 && allDone && a.has("close") && !a.done.has("close")) { a.mark("close"); a.say("close"); chime(true); }
      return; }
    if (!on) { warn("tap-first"); return; }
    const n: [number, number] = [dropR.current[0] + dx, dropR.current[1] + dy]; dropR.current = n; setDrop(n);
  }, (k) => {
    if (k !== "water") return;
    const [x, y] = dropR.current, home: [number, number] = [110, 250];
    dropR.current = home; setDrop(home);
    if (!next) return;
    const tgt = PARTS.find(([p]) => p === next)!;
    if (Math.hypot(x - tgt[1], y - tgt[2]) < tgt[3] + 16) { a.mark(next); a.say(next); chime(true); setSplash({ k: next, t: performance.now() }); return; }
    if (PARTS.some(([p, px, py, r]) => a.has(p) && Math.hypot(x - px, y - py) < r + 16)) warn(`first-${next}`);
  });
  const wet = (k: string) => a.done.has(k);
  const sp = splash && performance.now() - splash.t < 900 ? PARTS.find(([k]) => k === splash.k) : null;
  return (<svg viewBox="0 0 600 430" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="wd-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e0f2fe" /><stop offset="1" stopColor="#bae6fd" /></linearGradient>
      <linearGradient id="wd-steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9ca3af" /><stop offset=".5" stopColor="#f3f4f6" /><stop offset="1" stopColor="#6b7280" /></linearGradient>
      <linearGradient id="wd-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bae6fd" stopOpacity=".9" /><stop offset="1" stopColor="#38bdf8" stopOpacity=".6" /></linearGradient></defs>
    <rect width="600" height="430" fill="url(#wd-wall)" />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M0 ${i * 54} h600`} stroke="#fff" opacity=".6" />)}{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 54} 0 v430`} stroke="#fff" opacity=".6" />)}
    <rect y="380" width="600" height="50" fill="#cbd5e1" />
    {/* basin and tap */}
    <path d="M40 300 h150 l-14 30 h-122z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" /><rect x="50" y="330" width="130" height="50" fill="#e2e8f0" />
    <rect x="96" y="100" width="28" height="40" rx="5" fill="url(#wd-steel)" /><path d="M110 140 v20 q0 10 10 10 h18" stroke="url(#wd-steel)" strokeWidth="14" fill="none" strokeLinecap="round" />
    {on && <path d={`M141 176 q${Math.sin(t * 20) * 1.5} 60 0 124`} stroke="url(#wd-water)" strokeWidth={4 + tap / 30} fill="none" strokeLinecap="round" />}
    {on && <ellipse cx="141" cy="300" rx={18 + Math.sin(t * 9) * 3} ry="4" fill="#7dd3fc" opacity=".7" />}
    <g transform={`rotate(${tap} 110 100)`} {...grip("tap")}><circle cx="110" cy="100" r="34" fill="transparent" /><rect x="78" y="94" width="64" height="12" rx="6" fill="#ef4444" stroke="#991b1b" /><circle cx="110" cy="100" r="9" fill="url(#wd-steel)" /></g>
    {/* the boy */}
    <g>
      <rect x="330" y="300" width="22" height="96" rx="9" fill="#1e3a8a" /><rect x="368" y="300" width="22" height="96" rx="9" fill="#1e3a8a" />
      <ellipse cx="340" cy="404" rx="20" ry="8" fill="#f1c7a3" /><ellipse cx="380" cy="404" rx="20" ry="8" fill="#f1c7a3" />
      <path d="M318 180 h84 q12 0 12 14 v110 h-108 v-110 q0 -14 12 -14z" fill="#f8fafc" stroke="#cbd5e1" />
      <path d="M320 190 q-26 24 -24 60 q2 30 0 50" stroke="#f8fafc" strokeWidth="24" fill="none" strokeLinecap="round" /><path d="M400 190 q26 24 24 60 q-2 30 0 50" stroke="#f8fafc" strokeWidth="24" fill="none" strokeLinecap="round" />
      <path d="M300 236 q-4 30 -4 64" stroke="#f1c7a3" strokeWidth="16" fill="none" strokeLinecap="round" /><path d="M420 236 q4 30 4 64" stroke="#f1c7a3" strokeWidth="16" fill="none" strokeLinecap="round" />
      <circle cx="296" cy="304" r="13" fill="#f1c7a3" /><circle cx="424" cy="304" r="13" fill="#f1c7a3" />
      <rect x="348" y="160" width="24" height="24" fill="#f1c7a3" />
      <ellipse cx="360" cy="112" rx="44" ry="50" fill="#f1c7a3" /><ellipse cx="316" cy="120" rx="8" ry="13" fill="#e9b48c" /><ellipse cx="404" cy="120" rx="8" ry="13" fill="#e9b48c" />
      <path d="M316 96 q2 -44 44 -46 q42 2 44 46 q-10 -22 -44 -24 q-34 2 -44 24z" fill="#2b1d12" />
      <circle cx="344" cy="110" r="4.5" fill="#222" /><circle cx="376" cy="110" r="4.5" fill="#222" /><path d="M358 118 q2 12 -2 14" stroke="#c98d6a" strokeWidth="2.5" fill="none" />
      <path d="M346 146 q14 10 28 0" stroke="#9a3b2e" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* parts already washed glisten */}
      {PARTS.filter(([k]) => wet(k)).map(([k, x, y, r]) => <g key={k} pointerEvents="none">{[0, 1, 2].map((i) => <circle key={i} cx={x + Math.cos(i * 2.1 + t) * r * 0.6} cy={y + Math.sin(i * 2.1 + t) * r * 0.5} r="3" fill="#e0f2fe" stroke="#38bdf8" />)}
        {k === "hands" && <circle cx="424" cy="304" r="3" fill="#e0f2fe" stroke="#38bdf8" />}{k === "feet" && <circle cx="380" cy="400" r="3" fill="#e0f2fe" stroke="#38bdf8" />}</g>)}
      {next && on && (() => { const p = PARTS.find(([k]) => k === next)!; return <circle cx={p[1]} cy={p[2]} r={p[3] + 6 + Math.sin(t * 5) * 3} fill="none" stroke="#0ea5e9" strokeWidth="3" strokeDasharray="6 5" pointerEvents="none" />; })()}
    </g>
    {sp && Array.from({ length: 10 }, (_, i) => { const k = (performance.now() - splash!.t) / 900, A = i * 0.63; return <circle key={i} cx={sp[1] + Math.cos(A) * 40 * k} cy={sp[2] + Math.sin(A) * 30 * k + 30 * k * k} r={4 * (1 - k) + 1} fill="#7dd3fc" />; })}
    {/* the water the child carries in cupped hands */}
    {!allDone && <g {...grip("water")}><circle cx={drop[0]} cy={drop[1]} r="30" fill="transparent" />
      <path d={`M${drop[0] - 22} ${drop[1] - 4} q22 30 44 0 q-4 -6 -10 -4 q-12 10 -24 0 q-6 -2 -10 4z`} fill="#f1c7a3" stroke="#d9a07a" />
      {on && <ellipse cx={drop[0]} cy={drop[1] - 2} rx="12" ry="5" fill="#7dd3fc" />}</g>}
    <Pill x={300} y={28}>{a.done.has("close") || (allDone && !a.has("close")) ? "توضّأتَ وضوءاً صحيحاً، وحافظتَ على الماء" : allDone ? "👆 أغلقِ الصنبورَ حتّى لا نُسرفَ في الماء" : on ? "👆 احملِ الماءَ بيديكَ إلى العضوِ المضيء" : "👆 أدِرْ مقبضَ الصنبورِ بإصبعِك لتفتحَ الماء"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ cleanroom */
type Thing = { k: string; cat: "toys" | "clothes" | "trash"; at: [number, number]; draw: (x: number, y: number) => ReactNode };
const BINS = { toys: [110, 330], clothes: [300, 344], trash: [510, 344] } as const;
const THINGS: Thing[] = [
  { k: "car", cat: "toys", at: [180, 250], draw: (x, y) => <g transform={`translate(${x} ${y})`}><rect x="-22" y="-10" width="44" height="16" rx="5" fill="#dc2626" /><rect x="-12" y="-20" width="22" height="12" rx="3" fill="#fca5a5" /><circle cx="-12" cy="8" r="6" fill="#111" /><circle cx="12" cy="8" r="6" fill="#111" /></g> },
  { k: "teddy", cat: "toys", at: [430, 200], draw: (x, y) => <g transform={`translate(${x} ${y})`}><circle cx="-11" cy="-20" r="7" fill="#a16207" /><circle cx="11" cy="-20" r="7" fill="#a16207" /><circle cy="-10" r="14" fill="#b45309" /><ellipse cy="14" rx="15" ry="16" fill="#b45309" /><circle cx="-5" cy="-12" r="2" fill="#111" /><circle cx="5" cy="-12" r="2" fill="#111" /></g> },
  { k: "ball", cat: "toys", at: [560, 260], draw: (x, y) => <g transform={`translate(${x} ${y})`}><circle r="16" fill="#fff" stroke="#111" /><path d="M-6 -6 l6 -4 l6 4 l-2 7 h-8z" fill="#111" /></g> },
  { k: "shirt", cat: "clothes", at: [250, 196], draw: (x, y) => <g transform={`translate(${x} ${y})`}><path d="M-22 -16 l12 -6 q10 8 20 0 l12 6 l8 14 l-10 6 v22 h-40 v-22 l-10 -6z" fill="#2563eb" /></g> },
  { k: "socks", cat: "clothes", at: [470, 290], draw: (x, y) => <g transform={`translate(${x} ${y})`}><path d="M-14 -16 h10 v18 q0 8 10 8 v8 h-14 q-8 0 -8 -10z" fill="#f59e0b" /><path d="M2 -16 h10 v18 q0 8 10 8 v8 h-14 q-8 0 -8 -10z" fill="#fbbf24" /></g> },
  { k: "paper", cat: "trash", at: [360, 280], draw: (x, y) => <g transform={`translate(${x} ${y})`}><path d="M-12 -10 l8 -4 l10 3 l8 -2 l2 12 l-6 9 l-12 2 l-10 -6z" fill="#e5e7eb" stroke="#9ca3af" /></g> },
  { k: "peel", cat: "trash", at: [70, 220], draw: (x, y) => <g transform={`translate(${x} ${y})`}><path d="M0 -6 q-16 -2 -18 12 M0 -6 q16 -2 18 12 M0 -6 q-2 14 0 18" stroke="#facc15" strokeWidth="7" fill="none" strokeLinecap="round" /><circle cy="-8" r="4" fill="#854d0e" /></g> },
];
const DUST: [number, number][] = [[150, 300], [400, 250], [250, 290]];
function CleanRoomLab(a: SApi) {
  const t = useT();
  const cats = (["toys", "clothes", "trash"] as const).filter((c) => a.has(c));
  const things = THINGS.filter((x) => cats.includes(x.cat));
  const [pos, setPos] = useState<Record<string, [number, number]>>(Object.fromEntries(things.map((x) => [x.k, x.at])));
  const [put, setPut] = useState<Set<string>>(new Set()), putR = useRef(put);
  const [broom, setBroom] = useState<[number, number]>([560, 130]), broomR = useRef(broom), [dust, setDust] = useState(DUST.map(() => 1)), dustR = useRef(dust);
  const posR = useRef(pos); posR.current = pos;
  const grip = useSvgDrags((k, dx, dy) => {
    if (k === "broom") {
      const n: [number, number] = [broomR.current[0] + dx, broomR.current[1] + dy]; broomR.current = n; setBroom(n);
      if (!a.has("dust") || a.done.has("dust")) return;
      const sweep = Math.abs(dx) + Math.abs(dy), d = dustR.current.map((v, i) => Math.hypot(n[0] - DUST[i][0], n[1] + 60 - DUST[i][1]) < 46 ? Math.max(0, v - sweep / 260) : v);
      dustR.current = d; setDust(d);
      if (d.every((v) => v <= 0.05)) { a.mark("dust"); a.say("dust"); chime(true); }
      return;
    }
    setPos((p) => ({ ...p, [k]: [p[k][0] + dx, p[k][1] + dy] }));
  }, (k) => {
    if (k === "broom") return;
    const th = things.find((x) => x.k === k)!, [x, y] = posR.current[k];
    const into = (Object.keys(BINS) as (keyof typeof BINS)[]).find((c) => cats.includes(c) && Math.abs(x - BINS[c][0]) < 58 && Math.abs(y - BINS[c][1]) < 48);
    if (into === th.cat) {
      const s = new Set(putR.current); s.add(k); putR.current = s; setPut(s); chime(true);
      if (things.filter((q) => q.cat === th.cat).every((q) => s.has(q.k))) { a.mark(th.cat); a.say(th.cat); } else a.say(`in-${th.cat}`);
    } else { setPos((p) => ({ ...p, [k]: th.at })); if (into) { a.say(`no-${th.cat}`); chime(false); } }
  });
  const all = cats.every((c) => a.done.has(c)) && (!a.has("dust") || a.done.has("dust"));
  return (<svg viewBox="0 0 600 430" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="cr-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf2f8" /><stop offset="1" stopColor="#fce7f3" /></linearGradient>
      <linearGradient id="cr-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d6b98c" /><stop offset="1" stopColor="#b9925e" /></linearGradient></defs>
    <rect width="600" height="430" fill="url(#cr-wall)" /><rect y="180" width="600" height="250" fill="url(#cr-floor)" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i * 75 - 40} 180 L${i * 90 - 120} 430`} stroke="#a47c4a" opacity=".5" />)}
    <rect x="230" y="34" width="120" height="96" rx="4" fill="#bfdbfe" stroke="#fff" strokeWidth="8" /><path d="M290 34 v96" stroke="#fff" strokeWidth="5" />
    {/* bed */}
    <rect x="380" y="110" width="150" height="70" rx="8" fill="#fef3c7" /><rect x="380" y="96" width="14" height="94" fill="#92400e" /><rect x="390" y="118" width="40" height="22" rx="8" fill="#fff" /><rect x="430" y="126" width="100" height="54" fill="#f472b6" opacity=".85" />
    {/* containers */}
    <g transform={`translate(${BINS.toys[0]} ${BINS.toys[1]})`}><rect x="-50" y="-30" width="100" height="62" rx="6" fill="#f59e0b" stroke="#b45309" strokeWidth="3" /><text y="6" fontSize="14" fontWeight="800" fill="#7c2d12" textAnchor="middle">صندوق الألعاب</text></g>
    <g transform={`translate(${BINS.clothes[0]} ${BINS.clothes[1]})`}><path d="M-42 -26 h84 l-8 56 h-68z" fill="#d6c7a6" stroke="#8a7550" strokeWidth="3" />{[-20, 0, 20].map((x) => <path key={x} d={`M${x} -26 v56`} stroke="#8a7550" opacity=".6" />)}<text y="4" fontSize="13" fontWeight="800" fill="#4a3b20" textAnchor="middle">سلّة الغسيل</text></g>
    <g transform={`translate(${BINS.trash[0]} ${BINS.trash[1]})`}><path d="M-30 -28 h60 l-6 60 h-48z" fill="#64748b" stroke="#334155" strokeWidth="3" /><rect x="-34" y="-34" width="68" height="8" rx="3" fill="#334155" /><text y="4" fontSize="13" fontWeight="800" fill="#fff" textAnchor="middle">سلّة المهملات</text></g>
    {/* dust */}
    {a.has("dust") && DUST.map(([x, y], i) => dust[i] > 0.05 && <g key={i} opacity={dust[i]} pointerEvents="none">{Array.from({ length: 9 }, (_, j) => <circle key={j} cx={x + Math.cos(j * 1.7) * (8 + j * 2)} cy={y + Math.sin(j * 1.7) * 5} r={2 + (j % 3)} fill="#7c6a55" />)}</g>)}
    {things.filter((x) => !put.has(x.k)).map((x) => <g key={x.k} {...grip(x.k)}><circle cx={pos[x.k][0]} cy={pos[x.k][1]} r="28" fill="transparent" />{x.draw(pos[x.k][0], pos[x.k][1])}</g>)}
    {/* broom */}
    {a.has("dust") && <g {...grip("broom")} transform={`translate(${broom[0]} ${broom[1]}) rotate(${Math.sin(t * 6) * (a.done.has("dust") ? 0 : 3)})`}><rect x="-40" y="-30" width="80" height="120" fill="transparent" />
      <rect x="-3" y="-30" width="6" height="74" rx="3" fill="#a16207" /><path d="M-22 44 h44 l8 30 h-60z" fill="#eab308" />{[-20, -10, 0, 10, 20].map((x) => <path key={x} d={`M${x} 48 l${x / 4} 26`} stroke="#a16207" />)}</g>}
    <Pill x={300} y={404}>{all ? "غرفتي نظيفةٌ ومرتّبة!" : "👆 رتّبْ الغرفة: كلُّ شيءٍ إلى مكانِه، واكنسِ الغبار"}</Pill>
  </svg>);
}

export const G2T1_ISLAMIC: Record<string, (a: SApi) => ReactNode> = {
  qibla: (a) => <QiblaLab {...a} />, wudu: (a) => <WuduLab {...a} />, cleanroom: (a) => <CleanRoomLab {...a} />,
};
