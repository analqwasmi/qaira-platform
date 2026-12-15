"use client";
/* Grade 1 term 1 social-studies activities (shown through the "lab" step like the ones in SocialLabs.tsx):
 *   traffic  a street crossing: touch the lamps of the traffic light and watch the car stop, slow down and go;
 *            when the light is red for the cars, walk the child across the zebra crossing with your finger
 *   flag     build the flag of Jordan: drag each colour (and the seven-pointed star) onto its place, then watch it wave
 * Every sentence an activity says is in the lesson JSON (s.msgs). */
import { useRef, useState, type ReactNode } from "react";
import { chime } from "../speak";
import type { SApi } from "./SocialLabs";
import { useSvgDrag, useSvgDrags } from "../Viewer";
import { Child, Car } from "../science/props2";
import { useLoop } from "../science/kit";

const Tx = ({ x, y, s = 18, c = "#1f2937", w = 700, children }: { x: number; y: number; s?: number; c?: string; w?: number; children: ReactNode }) => (
  <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor="middle" dominantBaseline="central" style={{ fontFamily: "inherit" }}>{children}</text>
);
const Pill = ({ x, y, children, c = "#0b1226" }: { x: number; y: number; children: string; c?: string }) => {
  const w = Math.max(120, children.length * 8.2 + 34);
  return <g><rect x={x - w / 2} y={y - 16} width={w} height="32" rx="16" fill={c} fillOpacity=".8" /><Tx x={x} y={y + 1} s={15} c="#fff">{children}</Tx></g>;
};

/* ------------------------------------------------------------------ traffic */
type Lamp = "red" | "yellow" | "green";
const LAMP: Record<Lamp, [string, string, string]> = { red: ["#ff4d3d", "#4a1f1b", "قِفْ"], yellow: ["#ffc531", "#4a3c14", "اسْتَعِدَّ"], green: ["#2bd96a", "#173a25", "انْطَلِقْ"] };
const STOP = 196;            // where the car's nose stops, before the zebra crossing
const KID0: [number, number] = [340, 404];
function TrafficLab(a: SApi) {
  const [lamp, setLamp] = useState<Lamp>("green"), [t, setT] = useState(0), [kid, setKid] = useState<[number, number]>(KID0), [over, setOver] = useState(false);
  const car = useRef({ x: -80, v: 150, roll: 0 }), warned = useRef(0);
  useLoop(true, (step, time) => {
    const dt = Math.min(0.05, step); setT(time);
    const c = car.current, want = lamp === "green" ? 150 : lamp === "yellow" ? 60 : 0;
    const before = c.x + 60 < STOP + 4 && c.x > -60;  // the car has not reached the crossing yet
    let target = want;
    if (lamp === "red" && before) target = Math.max(0, Math.min(150, (STOP - 60 - c.x) * 2.2));
    if (lamp === "red" && !before) target = 150;     // already past the line: it drives on
    c.v += (target - c.v) * Math.min(1, dt * 3.5);
    c.x += c.v * dt; c.roll += c.v * dt;
    if (c.x > 720) c.x = -90;
  });
  const stopped = car.current.x + 60 <= STOP + 6;   // red and still behind the stop line: it is braking for us
  const tap = (k: Lamp) => { setLamp(k); a.say(k); a.mark(k); chime(true); };
  const walk = useSvgDrag((dx, dy) => {
    if (over) return;
    if (!(lamp === "red" && (stopped || car.current.x < -50 || car.current.x > 420))) {
      if (performance.now() - warned.current > 2500) { warned.current = performance.now(); a.say("wait"); chime(false); }
      return;
    }
    setKid(([x, y]) => [Math.max(300, Math.min(380, x + dx)), Math.max(196, Math.min(404, y + dy))]);
  }, () => {
    if (over) return;
    if (kid[1] < 222) { setOver(true); setKid([kid[0], 206]); a.say("cross"); a.mark("cross"); chime(true); }
    else setKid(KID0);
  });
  const c = car.current;
  return (<>
    <svg viewBox="0 0 640 430" className="w-full select-none rounded-2xl">
      <defs>
        <linearGradient id="trsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fb8e6" /><stop offset="1" stopColor="#d9ecf8" /></linearGradient>
        <linearGradient id="trroad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a4f56" /><stop offset="1" stopColor="#34383d" /></linearGradient>
        <linearGradient id="trwalk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8d2c4" /><stop offset="1" stopColor="#bdb5a3" /></linearGradient>
        {(["red", "yellow", "green"] as Lamp[]).map((k) => <radialGradient key={k} id={`tl-${k}`}><stop offset="0" stopColor="#fff" stopOpacity=".9" /><stop offset=".35" stopColor={LAMP[k][0]} /><stop offset="1" stopColor={LAMP[k][0]} stopOpacity=".85" /></radialGradient>)}
      </defs>
      <rect width="640" height="430" fill="url(#trsky)" />
      {/* the city behind */}
      {[[0, 70, 90], [80, 40, 70], [140, 95, 110], [240, 55, 80], [310, 30, 120], [420, 80, 90], [500, 50, 140], [580, 90, 60]].map(([x, top, w], i) => (
        <g key={i}><rect x={x} y={top} width={w} height={190 - top} fill={i % 2 ? "#c8b89c" : "#d9cbb0"} />
          {Array.from({ length: Math.floor((170 - top) / 26) }, (_, r) => Array.from({ length: Math.floor(w / 24) }, (_, q) => <rect key={`${r}-${q}`} x={x + 8 + q * 24} y={top + 10 + r * 26} width="12" height="14" fill="#7d8fa3" opacity=".55" />))}</g>))}
      <rect y="186" width="640" height="34" fill="url(#trwalk)" /><rect y="186" width="640" height="4" fill="#9c9483" />
      <rect y="220" width="640" height="150" fill="url(#trroad)" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={i * 90 + 10} y="292" width="50" height="5" fill="#f4f1e8" opacity={i === 3 || i === 4 ? 0 : 0.8} />)}
      {/* zebra crossing */}
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x="300" y={226 + i * 18} width="80" height="11" fill="#f6f4ee" />)}
      <rect x={STOP} y="222" width="5" height="146" fill="#f6f4ee" opacity=".9" />
      <rect y="370" width="640" height="60" fill="url(#trwalk)" /><rect y="370" width="640" height="4" fill="#9c9483" />
      {/* the car */}
      <Car x={c.x} y={346} s={1.15} c="#c0392b" roll={c.roll} id="trcar" />
      {c.v < 30 && c.x > -40 && c.x < 220 && <g><rect x={c.x - 72} y={346 - 37} width="6" height="8" rx="2" fill="#ff2a2a" /><circle cx={c.x - 69} cy={346 - 33} r="10" fill="#ff2a2a" opacity=".35" /></g>}
      {/* the child */}
      <g {...walk}><circle cx={kid[0]} cy={kid[1] - 70} r="52" fill="transparent" />
        <Child x={kid[0]} y={kid[1]} s={0.62} t={t} walk={kid[1] !== KID0[1] && !over} shirt="#2a9d8f" mood={over ? "happy" : "calm"} /></g>
      {/* the traffic light, touched lamp by lamp */}
      <g transform="translate(500 30)">
        <rect x="-5" y="150" width="10" height="190" fill="#3d454e" /><rect x="-5" y="150" width="3" height="190" fill="#59626c" />
        <rect x="-34" y="0" width="68" height="160" rx="14" fill="#1b1f24" /><rect x="-34" y="0" width="68" height="160" rx="14" fill="none" stroke="#3a414a" strokeWidth="3" />
        {(["red", "yellow", "green"] as Lamp[]).map((k, i) => (
          <g key={k} onClick={() => tap(k)} style={{ cursor: "pointer" }}>
            <circle cx="0" cy={30 + i * 50} r="21" fill="#0d1013" />
            <circle cx="0" cy={30 + i * 50} r="18" fill={lamp === k ? `url(#tl-${k})` : LAMP[k][1]} />
            {lamp === k && <circle cx="0" cy={30 + i * 50} r={32 + Math.sin(t * 5) * 2} fill={LAMP[k][0]} opacity=".22" />}
            <path d={`M-22 ${12 + i * 50} q22 -12 44 0`} stroke="#0d1013" strokeWidth="6" fill="none" />
          </g>))}
        <rect x={-112} y={14 + (["red", "yellow", "green"] as Lamp[]).indexOf(lamp) * 50} width="66" height="30" rx="15" fill="#fff" opacity=".92" />
        <Tx x={-79} y={30 + (["red", "yellow", "green"] as Lamp[]).indexOf(lamp) * 50} s={17} c={lamp === "yellow" ? "#8a6400" : lamp === "red" ? "#b42318" : "#11793d"}>{LAMP[lamp][2]}</Tx>
      </g>
      {/* the pedestrian signal */}
      <g transform="translate(272 120)"><rect x="-3" y="40" width="6" height="66" fill="#3d454e" /><rect x="-20" y="0" width="40" height="44" rx="6" fill="#1b1f24" />
        <Tx x={0} y={22} s={26}>{lamp === "red" ? "🚶" : "🧍"}</Tx>
        <rect x="-17" y="3" width="34" height="38" rx="5" fill={lamp === "red" ? "#2bd96a" : "#ff4d3d"} opacity=".22" /></g>
      <Pill x={170} y={28}>{over ? "عبرتُ الشارعَ بأمان!" : lamp === "red" ? "👆 الآن اسحبِ الطفلَ على ممرِّ المشاة" : "👆 المسْ أضواءَ الإشارة"}</Pill>
    </svg>
    <p className="mt-3 text-center text-slate">ألمسُ كلَّ ضوءٍ في الإشارة، ثمّ أعبرُ الشارعَ من ممرِّ المشاةِ حينَ تقفُ السيّارات.</p>
  </>);
}

/* ------------------------------------------------------------------ flag */
const FX = 120, FY = 70, FW = 420, FH = 240;     // the flag's box
const TRI: [number, number][] = [[FX, FY], [FX, FY + FH], [FX + FW * 0.5, FY + FH / 2]];
const STAR: [number, number] = [FX + 68, FY + FH / 2];
const star7 = (cx: number, cy: number, r: number) => Array.from({ length: 14 }, (_, i) => {
  const ang = -Math.PI / 2 + (i * Math.PI) / 7, rr = i % 2 ? r * 0.48 : r; return `${cx + rr * Math.cos(ang)},${cy + rr * Math.sin(ang)}`;
}).join(" ");
const inTri = (x: number, y: number) => { const [[x1, y1], [x2, y2], [x3, y3]] = TRI; const d = (x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1);
  const a = ((x2 - x) * (y3 - y) - (x3 - x) * (y2 - y)) / d, b = ((x3 - x) * (y1 - y) - (x1 - x) * (y3 - y)) / d; return a >= 0 && b >= 0 && a + b <= 1; };
type Part = "top" | "mid" | "bot" | "tri" | "star";
const PAINT: Record<string, { c: string; part: Part; t: string }> = {
  black: { c: "#141414", part: "top", t: "أَسْوَدُ" }, white: { c: "#ffffff", part: "mid", t: "أَبْيَضُ" }, green: { c: "#007a3d", part: "bot", t: "أَخْضَرُ" },
  red: { c: "#ce1126", part: "tri", t: "أَحْمَرُ" }, star: { c: "#ffffff", part: "star", t: "النَّجْمَةُ" },
};
const HOME: Record<string, [number, number]> = { black: [150, 372], white: [240, 372], green: [330, 372], red: [420, 372], star: [510, 372] };
function FlagLab(a: SApi) {
  const [done, setDone] = useState<Set<Part>>(new Set()), [pos, setPos] = useState(HOME), [bad, setBad] = useState<string | null>(null), [t, setT] = useState(0);
  useLoop(true, (_dt, time) => setT(time));
  const hit = (x: number, y: number, k: string): Part | null => {
    if (k === "star" && Math.hypot(x - STAR[0], y - STAR[1]) < 40) return "star";
    if (x < FX || x > FX + FW || y < FY || y > FY + FH) return null;
    if (inTri(x, y)) return "tri";
    return y < FY + FH / 3 ? "top" : y < FY + (2 * FH) / 3 ? "mid" : "bot";
  };
  const grip = useSvgDrags((k, dx, dy) => setPos((p) => ({ ...p, [k]: [p[k][0] + dx, p[k][1] + dy] })), (k) => {
    const [x, y] = pos[k], h = hit(x, y, k), want = PAINT[k].part;
    setPos((p) => ({ ...p, [k]: HOME[k] }));
    if (!h) return;
    if (want === "star" && !done.has("tri")) { a.say("star-first"); chime(false); return; }
    if (h !== want) { setBad(k); setTimeout(() => setBad(null), 600); a.say(`no-${k}`); chime(false); return; }
    const n = new Set(done).add(want); setDone(n); a.mark(want); chime(true);
    a.say(n.size === 5 ? "done" : want);
  });
  const all = done.size === 5, wave = all ? Math.sin(t * 2.4) : 0;
  const fillOf = (p: Part, c: string) => (done.has(p) ? c : "#f1f4f7");
  return (<>
    <svg viewBox="0 0 640 430" className="w-full select-none rounded-2xl">
      <defs>
        <linearGradient id="fgsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8cc4ee" /><stop offset="1" stopColor="#e4f2fb" /></linearGradient>
        <linearGradient id="fgfold" x1="0" y1="0" x2="1" y2="0" gradientTransform={`translate(${all ? (t * 0.35) % 1 : 0} 0)`} spreadMethod="repeat">
          {[0, 0.25, 0.5, 0.75, 1].map((o, i) => <stop key={i} offset={o} stopColor={i % 2 ? "#000" : "#fff"} stopOpacity={all ? (i % 2 ? 0.16 : 0.1) : 0} />)}
        </linearGradient>
        <linearGradient id="fgpole" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8d96a0" /><stop offset=".45" stopColor="#f2f5f8" /><stop offset="1" stopColor="#6b747e" /></linearGradient>
        <clipPath id="fgclip"><rect x={FX} y={FY} width={FW} height={FH} /></clipPath>
      </defs>
      <rect width="640" height="430" fill="url(#fgsky)" /><rect y="330" width="640" height="100" fill="#e9e2d1" /><rect y="330" width="640" height="3" fill="#cbbfa4" />
      <rect x={FX - 14} y={FY - 30} width="10" height="300" fill="url(#fgpole)" /><circle cx={FX - 9} cy={FY - 32} r="9" fill="#d4a017" />
      <g transform={`translate(${FX} ${FY + FH / 2}) skewY(${wave * 2.2}) scale(${1 - Math.abs(wave) * 0.015} 1) translate(${-FX} ${-(FY + FH / 2)})`}>
        <g clipPath="url(#fgclip)">
          <rect x={FX} y={FY} width={FW} height={FH / 3} fill={fillOf("top", "#141414")} />
          <rect x={FX} y={FY + FH / 3} width={FW} height={FH / 3} fill={fillOf("mid", "#ffffff")} />
          <rect x={FX} y={FY + (2 * FH) / 3} width={FW} height={FH / 3} fill={fillOf("bot", "#007a3d")} />
          <polygon points={TRI.map((p) => p.join(",")).join(" ")} fill={fillOf("tri", "#ce1126")} />
          {done.has("star") ? <polygon points={star7(STAR[0], STAR[1], 24)} fill="#fff" />
            : <polygon points={star7(STAR[0], STAR[1], 24)} fill="none" stroke={done.has("tri") ? "#fff" : "#b8c2cc"} strokeWidth="2" strokeDasharray="4 3" />}
          {!all && <>{[FY + FH / 3, FY + (2 * FH) / 3].map((y) => <line key={y} x1={FX} y1={y} x2={FX + FW} y2={y} stroke="#b8c2cc" strokeDasharray="6 5" strokeWidth="2" />)}
            <polygon points={TRI.map((p) => p.join(",")).join(" ")} fill="none" stroke="#b8c2cc" strokeDasharray="6 5" strokeWidth="2" /></>}
          <rect x={FX} y={FY} width={FW} height={FH} fill="url(#fgfold)" />
        </g>
        <rect x={FX} y={FY} width={FW} height={FH} fill="none" stroke={all ? "transparent" : "#94a3b8"} strokeWidth="2" />
      </g>
      {/* the paint pots and the star */}
      {Object.entries(PAINT).filter(([, v]) => !done.has(v.part)).map(([k, v]) => { const [x, y] = pos[k]; return (
        <g key={k} {...grip(k)} transform={bad === k ? `translate(${Math.sin(t * 60) * 5} 0)` : undefined}>
          <circle cx={x} cy={y} r="36" fill="transparent" />
          {k === "star" ? <><circle cx={x} cy={y} r="30" fill="#ce1126" /><polygon points={star7(x, y, 22)} fill="#fff" /></>
            : <><ellipse cx={x} cy={y + 24} rx="30" ry="7" fill="#000" opacity=".15" /><path d={`M${x - 28} ${y - 14} h56 l-5 38 q-23 8 -46 0z`} fill="#dfe5ea" stroke="#9aa6b2" strokeWidth="2" />
              <ellipse cx={x} cy={y - 14} rx="28" ry="9" fill={v.c} stroke="#6b7480" strokeWidth="2" /><ellipse cx={x - 8} cy={y - 16} rx="8" ry="3" fill="#fff" opacity={k === "white" ? 0 : 0.25} /></>}
          <Tx x={x} y={y + 46} s={14}>{v.t}</Tx>
        </g>); })}
      <Pill x={330} y={30}>{all ? "عَلَمُ وطني الأردنّ يرفرف!" : "👆 اسحبْ كلَّ لونٍ إلى مكانِه في العَلَم"}</Pill>
    </svg>
    <p className="mt-3 text-center text-slate">أسحبُ الألوانَ الأربعةَ والنجمةَ السباعيّةَ إلى أماكنِها في عَلَمِ وطني.</p>
  </>);
}

export const G1T1_SOCIAL: Record<string, (a: SApi) => ReactNode> = {
  traffic: (a) => <TrafficLab {...a} />, flag: (a) => <FlagLab {...a} />,
};
