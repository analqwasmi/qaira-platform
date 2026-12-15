"use client";
/* Grade 2 term 1 Arabic activities (shown through the "lab" step like SocialLabs.tsx), all by hand:
 *   earthspin    turn the Earth with a finger: Maha's house faces the sun (day), turns away (night), and a whole turn is one day
 *   watercycle   Qatoora's journey: lift the sun, carry the vapour up to the cloud, join her friends, then let the heavy drop fall as rain
 *   crowpitcher  the crow and the jug: drop pebbles into the jug until the water rises, then bring the crow to drink
 * Every sentence an activity says is in the lesson JSON (s.msgs). */
import { useRef, useState } from "react";
import { chime } from "../speak";
import type { SApi } from "./SocialLabs";
import { useSvgDrags } from "../Viewer";
import { useLoop } from "../science/kit";

const Pill = ({ x, y, children }: { x: number; y: number; children: string }) => {
  const w = Math.max(160, children.length * 8.2 + 34);
  return <g pointerEvents="none"><rect x={x - w / 2} y={y - 16} width={w} height="32" rx="16" fill="#0b1226" fillOpacity=".78" /><text x={x} y={y + 1} fontSize="15" fill="#fff" fontWeight="700" textAnchor="middle" dominantBaseline="central">{children}</text></g>;
};
const useT = () => { const [t, setT] = useState(0); useLoop(true, (_dt, time) => setT(time)); return t; };
const ang = (x: number, y: number, cx: number, cy: number) => (Math.atan2(x - cx, cy - y) * 180) / Math.PI;
const D2R = Math.PI / 180;

/* ------------------------------------------------------------------ earthspin */
const EX = 400, EY = 215, ER = 135;
const LAND: [number, number, number][] = [[20, 60, 34], [70, 40, 28], [150, 70, 38], [215, 30, 26], [290, 55, 30], [330, 85, 22]]; // angle, distance from centre, size
function EarthSpin(a: SApi) {
  const t = useT();
  const [rot, setRot] = useState(-30), rotR = useRef(-30), lastA = useRef<number | null>(null), turned = useRef(0);
  const grip = useSvgDrags((_k, _dx, _dy, x, y) => {
    const A = ang(x, y, EX, EY);
    if (lastA.current !== null) {
      let d = A - lastA.current; if (d > 180) d -= 360; if (d < -180) d += 360;
      rotR.current += d; turned.current += Math.abs(d); setRot(rotR.current);
      const s = Math.sin(rotR.current * D2R);
      if (s < -0.8 && !a.done.has("day")) { a.mark("day"); a.say("day"); chime(true); }
      if (s > 0.8 && !a.done.has("night")) { a.mark("night"); a.say("night"); chime(true); }
      if (turned.current >= 360 && a.has("full") && !a.done.has("full") && a.done.has("day") && a.done.has("night")) { a.mark("full"); a.say("full"); chime(true); }
    }
    lastA.current = A;
  }, () => { lastA.current = null; });
  const hx = EX + Math.sin(rot * D2R) * ER, hy = EY - Math.cos(rot * D2R) * ER;
  const light = Math.max(0, Math.min(1, 0.5 - Math.sin(rot * D2R) * 0.7));
  const stars = [[40, 30], [120, 60], [200, 24], [560, 40], [610, 120], [520, 380], [600, 300], [30, 380]];
  return (<svg viewBox="0 0 640 430" className="w-full select-none rounded-2xl">
    <defs>
      <radialGradient id="es-sun" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#fff7c2" /><stop offset=".45" stopColor="#ffd23f" /><stop offset=".75" stopColor="#ff9f1c" /><stop offset="1" stopColor="#ff9f1c" stopOpacity="0" /></radialGradient>
      <radialGradient id="es-sea" cx=".35" cy=".35" r=".75"><stop offset="0" stopColor="#4cc3ff" /><stop offset=".7" stopColor="#1565c0" /><stop offset="1" stopColor="#0b3a75" /></radialGradient>
      <linearGradient id="es-night" x1="0" y1="0" x2="1" y2="0"><stop offset=".5" stopColor="#020617" stopOpacity="0" /><stop offset=".56" stopColor="#020617" stopOpacity=".62" /><stop offset="1" stopColor="#020617" stopOpacity=".8" /></linearGradient>
      <clipPath id="es-clip"><circle cx={EX} cy={EY} r={ER} /></clipPath>
    </defs>
    <rect width="640" height="430" fill="#060b1f" />
    {stars.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.6 + (i % 3) * 0.6} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />)}
    {/* the sun, far to the left; its rays reach the Earth */}
    <circle cx="40" cy="215" r={150 + Math.sin(t * 1.5) * 6} fill="url(#es-sun)" />
    {[-60, -20, 20, 60].map((dy) => <path key={dy} d={`M150 ${215 + dy * 0.6} L${EX - ER - 6} ${215 + dy * 1.4}`} stroke="#ffd23f" strokeOpacity=".25" strokeWidth="6" strokeDasharray="14 12" strokeDashoffset={-t * 40} />)}
    {/* the Earth: oceans and land turn with the finger; the night side stays on the right */}
    <g {...grip("earth")}>
      <circle cx={EX} cy={EY + 8} r={ER} fill="#000" opacity=".35" />
      <circle cx={EX} cy={EY} r={ER} fill="url(#es-sea)" />
      <g clipPath="url(#es-clip)">
        <g transform={`rotate(${rot} ${EX} ${EY})`}>
          {LAND.map(([A, d, s], i) => { const x = EX + Math.sin(A * D2R) * d, y = EY - Math.cos(A * D2R) * d; return <path key={i} d={`M${x - s} ${y} q${s * 0.4} ${-s} ${s} ${-s * 0.7} q${s * 0.9} ${s * 0.1} ${s} ${s * 0.8} q${-s * 0.4} ${s * 0.9} ${-s * 1.1} ${s * 0.6} q${-s * 0.9} ${-s * 0.2} ${-s * 0.9} ${-s * 0.7}z`} fill={i % 2 ? "#5aa84a" : "#c9a96b"} stroke="#3f7d35" strokeWidth="1.5" />; })}
          <ellipse cx={EX} cy={EY - ER + 6} rx="60" ry="14" fill="#f1f5f9" opacity=".9" />
        </g>
        <rect x={EX - ER} y={EY - ER} width={ER * 2} height={ER * 2} fill="url(#es-night)" pointerEvents="none" />
      </g>
      <circle cx={EX} cy={EY} r={ER} fill="none" stroke="#bae6fd" strokeOpacity=".5" strokeWidth="3" />
      {/* Maha's house stands on the turning Earth */}
      <g transform={`translate(${hx} ${hy}) rotate(${rot})`} pointerEvents="none">
        <rect x="-13" y="-22" width="26" height="22" fill="#fde68a" stroke="#92400e" strokeWidth="2" /><path d="M-17 -22 L0 -38 L17 -22z" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2" />
        <rect x="-4" y="-13" width="8" height="13" fill="#92400e" /><rect x="-11" y="-18" width="6" height="6" fill={light > 0.5 ? "#7dd3fc" : "#fde047"} />
      </g>
    </g>
    {/* a window on Maha's sky */}
    <g transform="translate(520 64)" pointerEvents="none">
      <rect x="-62" y="-46" width="124" height="92" rx="12" fill={`rgb(${Math.round(15 + 110 * light)},${Math.round(23 + 170 * light)},${Math.round(60 + 190 * light)})`} stroke="#fff" strokeWidth="4" />
      {light > 0.5 ? <circle cx="20" cy="-14" r="16" fill="#ffd23f" /> : <><path d="M22 -30 a17 17 0 1 0 12 28 a13 13 0 1 1 -12 -28z" fill="#f8fafc" /><circle cx="-30" cy="-24" r="2" fill="#fff" /><circle cx="-12" cy="-6" r="1.6" fill="#fff" /></>}
      <rect x="-62" y="22" width="124" height="24" fill="#3f7d35" /><text y="64" fontSize="14" fontWeight="800" fill="#fff" textAnchor="middle">سماءُ بيتِ مها</text>
    </g>
    <Pill x={320} y={404}>{a.done.has("full") ? "دارتِ الأرضُ دورةً كاملة: ليلٌ ونهار" : "👆 أدِرِ الأرضَ بإصبعِك، وراقبْ بيتَ مها"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ watercycle */
type P2 = [number, number];
const LAKE: P2 = [170, 352], CLOUD: P2 = [470, 112];
function WaterCycle(a: SApi) {
  const t = useT();
  const [sun, setSun] = useState<P2>([70, 300]), sunR = useRef(sun);
  const [drop, setDrop] = useState<P2>(LAKE), dropR = useRef(drop);
  const FR: P2[] = [[400, 150], [540, 150], [470, 70]];
  const [friends, setFriends] = useState<P2[]>(FR), frR = useRef(FR);
  const [joined, setJoined] = useState<boolean[]>([false, false, false]), jnR = useRef([false, false, false]);
  const [rain, setRain] = useState(0), rainR = useRef(0);
  const told = useRef(0);
  const warn = (k: string) => { if (performance.now() - told.current > 2400) { told.current = performance.now(); a.say(k); chime(false); } };
  const hot = a.done.has("heat"), up = a.done.has("rise"), all = a.done.has("join"), wet = a.done.has("rain");
  useLoop(rain > 0 && rain < 1, (dt) => { rainR.current = Math.min(1, rainR.current + dt * 0.35); setRain(rainR.current); });
  const grip = useSvgDrags((k, dx, dy) => {
    if (k === "sun") { if (hot) return; const p: P2 = [Math.max(40, Math.min(300, sunR.current[0] + dx)), Math.max(50, Math.min(320, sunR.current[1] + dy))]; sunR.current = p; setSun(p);
      if (p[1] < 120) { a.mark("heat"); a.say("heat"); chime(true); } return; }
    if (k === "drop") {
      if (!hot) { warn("cold"); return; }
      if (up && !all) return;
      if (all) { const p: P2 = [dropR.current[0] + dx, Math.max(CLOUD[1], dropR.current[1] + dy)]; dropR.current = p; setDrop(p); return; }
      const p: P2 = [dropR.current[0] + dx, dropR.current[1] + dy]; dropR.current = p; setDrop(p); return; }
    const i = Number(k.slice(1)); if (!up || jnR.current[i]) return;
    const p: P2 = [frR.current[i][0] + dx, frR.current[i][1] + dy]; const f = [...frR.current]; f[i] = p; frR.current = f; setFriends(f);
  }, (k) => {
    if (k === "drop" && hot && !up) {
      if (Math.hypot(dropR.current[0] - CLOUD[0], dropR.current[1] - CLOUD[1]) < 90) { dropR.current = CLOUD; setDrop(CLOUD); a.mark("rise"); a.say("rise"); chime(true); }
      else { dropR.current = LAKE; setDrop(LAKE); warn("high"); }
    }
    if (k === "drop" && all && !wet) {
      if (dropR.current[1] > 260) { a.mark("rain"); a.say("rain"); chime(true); rainR.current = 0.01; setRain(0.01); dropR.current = LAKE; setDrop(LAKE); }
      else { dropR.current = CLOUD; setDrop(CLOUD); }
    }
    if (k[0] === "f") {
      const i = Number(k.slice(1));
      if (Math.hypot(frR.current[i][0] - dropR.current[0], frR.current[i][1] - dropR.current[1]) < 46) {
        const j = [...jnR.current]; j[i] = true; jnR.current = j; setJoined(j); chime(true);
        if (j.every(Boolean)) { a.mark("join"); a.say("join"); } else a.say("friend");
      } else { const f = [...frR.current]; f[i] = FR[i]; frR.current = f; setFriends(f); }
    }
  });
  const big = 1 + joined.filter(Boolean).length * 0.22;
  const sunHeat = Math.max(0, Math.min(1, (300 - sun[1]) / 180));
  const sky = `rgb(${Math.round(120 + 60 * sunHeat - (all && !wet ? 50 : 0))},${Math.round(170 + 50 * sunHeat - (all && !wet ? 50 : 0))},${Math.round(225 + 25 * sunHeat - (all && !wet ? 30 : 0))})`;
  const Drop = ({ x, y, s = 1, face = true, vapour = false }: { x: number; y: number; s?: number; face?: boolean; vapour?: boolean }) => (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={vapour ? 0.7 : 1}>
      <path d="M0 -26 C10 -12 20 -2 20 10 A20 20 0 0 1 -20 10 C-20 -2 -10 -12 0 -26z" fill={vapour ? "#e0f2fe" : "#38bdf8"} stroke={vapour ? "#bae6fd" : "#0369a1"} strokeWidth="2" />
      <ellipse cx="-7" cy="0" rx="4" ry="7" fill="#fff" opacity=".7" />
      {face && <><circle cx="-6" cy="10" r="2.6" fill="#0c4a6e" /><circle cx="6" cy="10" r="2.6" fill="#0c4a6e" /><path d="M-5 17 q5 5 10 0" stroke="#0c4a6e" strokeWidth="2" fill="none" /></>}
    </g>);
  return (<svg viewBox="0 0 640 430" className="w-full select-none rounded-2xl">
    <rect width="640" height="430" fill={sky} />
    {/* mountains, grass and the lake */}
    <path d="M0 300 L120 210 L210 280 L330 180 L460 290 L560 220 L640 270 V430 H0z" fill="#6b8f5a" /><path d="M300 200 L330 180 L360 205 L345 200 L330 210z" fill="#f8fafc" />
    <rect y="320" width="640" height="110" fill="#4d7c3a" />
    <ellipse cx={LAKE[0]} cy="365" rx="140" ry="34" fill="#1e88e5" stroke="#0d47a1" strokeWidth="3" /><ellipse cx={LAKE[0] - 30} cy="358" rx="60" ry="8" fill="#90caf9" opacity=".6" />
    {hot && !up && [0, 1, 2, 3].map((i) => <path key={i} d={`M${100 + i * 45} 340 q8 -14 0 -28 q-8 -14 0 -28`} stroke="#fff" strokeOpacity={0.5 + 0.3 * Math.sin(t * 3 + i)} strokeWidth="3" fill="none" transform={`translate(0 ${-((t * 22 + i * 12) % 30)})`} />)}
    {/* the cloud */}
    <g transform={`translate(${CLOUD[0]} ${CLOUD[1]})`}>
      {[[-70, 10, 40], [-30, -12, 48], [20, -18, 52], [66, 6, 40], [0, 18, 50]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={all && !wet ? "#94a3b8" : "#f8fafc"} />)}
    </g>
    {wet && rain < 1 && Array.from({ length: 26 }, (_, i) => { const x = 380 + (i * 37) % 200, y = 150 + ((t * 260 + i * 53) % 220); return <path key={i} d={`M${x} ${y} l-4 14`} stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" />; })}
    {/* the sun the child lifts */}
    <g transform={`translate(${sun[0]} ${sun[1]})`} {...(hot ? {} : grip("sun"))}>
      <circle r="58" fill="#ffd23f" opacity=".25" />{Array.from({ length: 10 }, (_, i) => <path key={i} d="M0 -46 v-14" stroke="#ff9f1c" strokeWidth="5" strokeLinecap="round" transform={`rotate(${i * 36 + t * 20})`} />)}
      <circle r="34" fill="#ffd23f" stroke="#f59e0b" strokeWidth="3" /><circle cx="-10" cy="-4" r="3" fill="#7c2d12" /><circle cx="10" cy="-4" r="3" fill="#7c2d12" /><path d="M-10 9 q10 8 20 0" stroke="#7c2d12" strokeWidth="3" fill="none" />
    </g>
    {/* friends waiting in the cloud */}
    {up && friends.map(([x, y], i) => joined[i] ? null : <g key={i} {...grip("f" + i)}><Drop x={x} y={y + Math.sin(t * 2 + i) * 3} s={0.75} /></g>)}
    {/* Qatoora */}
    {!(wet && rain < 1) && <g {...grip("drop")}><circle cx={drop[0]} cy={drop[1]} r="40" fill="transparent" /><Drop x={drop[0]} y={drop[1] + (up ? 0 : Math.sin(t * 2) * 3)} s={up ? big : 1} vapour={hot && !up} /></g>}
    <Pill x={320} y={410}>{wet ? "هطلتِ الأمطار، وعادت قطورةُ إلى البحيرة!" : !hot ? "👆 ارفعِ الشمسَ عالياً فوقَ البحيرة" : !up ? "👆 اسحبْ قطورةَ (البخار) إلى الغيمة" : !all ? "👆 اسحبْ صديقاتِها إليها لتتّحدَ معهنّ" : "👇 اسحبِ القطرةَ الكبيرةَ نحوَ الأرض"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ crowpitcher */
const JUG = { x: 400, top: 170, bottom: 352, mouth: 150 };
const PEB: P2[] = [[90, 380], [140, 392], [190, 382], [250, 394], [520, 388], [575, 380]];
function CrowPitcher(a: SApi) {
  const t = useT();
  const [peb, setPeb] = useState<P2[]>(PEB), pebR = useRef(PEB);
  const [inside, setInside] = useState<boolean[]>(PEB.map(() => false)), inR = useRef(PEB.map(() => false));
  const [crow, setCrow] = useState<P2>([150, 230]), crowR = useRef(crow);
  const told = useRef(0);
  const n = inside.filter(Boolean).length, need = 5;
  const full = a.done.has("full"), drank = a.done.has("drink");
  const level = JUG.bottom - 50 - Math.min(n, need) * 26;
  const warn = (k: string) => { if (performance.now() - told.current > 2400) { told.current = performance.now(); a.say(k); chime(false); } };
  const grip = useSvgDrags((k, dx, dy) => {
    if (k === "crow") { if (drank) return; const p: P2 = [crowR.current[0] + dx, crowR.current[1] + dy]; crowR.current = p; setCrow(p); return; }
    const i = Number(k.slice(1)); if (inR.current[i] || full) return;
    const f = [...pebR.current]; f[i] = [f[i][0] + dx, f[i][1] + dy]; pebR.current = f; setPeb(f);
  }, (k) => {
    if (k === "crow") {
      if (Math.hypot(crowR.current[0] - (JUG.x - 40), crowR.current[1] - (JUG.mouth - 30)) < 70) {
        if (full) { crowR.current = [JUG.x - 40, JUG.mouth - 30]; setCrow(crowR.current); a.mark("drink"); a.say("drink"); chime(true); }
        else { warn("low"); crowR.current = [150, 230]; setCrow(crowR.current); }
      } else if (!drank) { crowR.current = [150, 230]; setCrow(crowR.current); }
      return;
    }
    const i = Number(k.slice(1));
    const [x, y] = pebR.current[i];
    if (Math.abs(x - JUG.x) < 46 && y < JUG.mouth + 40 && y > JUG.mouth - 70) {
      const j = [...inR.current]; j[i] = true; inR.current = j; setInside(j); chime(true);
      const c = j.filter(Boolean).length;
      if (c === 1) { a.mark("stone"); a.say("stone"); }
      else if (c >= need && !a.done.has("full")) { a.mark("full"); a.say("full"); }
      else a.say("more");
    } else { const f = [...pebR.current]; f[i] = PEB[i]; pebR.current = f; setPeb(f); }
  });
  const sit = inside.map((v, i) => (v ? i : -1)).filter((i) => i >= 0);
  return (<svg viewBox="0 0 640 430" className="w-full select-none rounded-2xl">
    <defs>
      <linearGradient id="cp-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbbf24" /><stop offset=".6" stopColor="#fde68a" /><stop offset="1" stopColor="#fef3c7" /></linearGradient>
      <linearGradient id="cp-glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e0f2fe" stopOpacity=".55" /><stop offset=".3" stopColor="#ffffff" stopOpacity=".2" /><stop offset="1" stopColor="#bae6fd" stopOpacity=".55" /></linearGradient>
      <linearGradient id="cp-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#38bdf8" /><stop offset="1" stopColor="#0369a1" /></linearGradient>
      <clipPath id="cp-in"><path d={`M${JUG.x - 26} ${JUG.mouth} h52 v20 q50 30 52 110 q0 66 -40 72 h-76 q-40 -6 -40 -72 q2 -80 52 -110z`} /></clipPath>
    </defs>
    <rect width="640" height="430" fill="url(#cp-sky)" />
    <circle cx="560" cy="70" r={44 + Math.sin(t * 2) * 3} fill="#fff7c2" opacity=".9" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${120 + i * 160} 330 q20 -8 40 0`} stroke="#d97706" strokeOpacity=".35" strokeWidth="3" fill="none" transform={`translate(${Math.sin(t + i) * 6} ${-((t * 10 + i * 9) % 18)})`} />)}
    <path d="M0 340 Q160 320 320 338 T640 334 V430 H0z" fill="#d6b27a" /><path d="M0 362 Q200 352 640 366 V430 H0z" fill="#c49a5e" />
    {/* a house wall behind the jug */}
    <rect x="300" y="120" width="220" height="230" fill="#e7d3b0" stroke="#b08955" strokeWidth="3" /><rect x="470" y="200" width="40" height="150" fill="#8b5a2b" />
    {/* the jug: water rises with every pebble */}
    <g clipPath="url(#cp-in)">
      <rect x={JUG.x - 80} y={level} width="160" height={JUG.bottom - level + 40} fill="url(#cp-water)" />
      <path d={`M${JUG.x - 80} ${level} q20 ${-4 + Math.sin(t * 3) * 3} 40 0 t40 0 t40 0 t40 0`} stroke="#e0f2fe" strokeWidth="3" fill="none" />
      {sit.map((i, k) => <ellipse key={i} cx={JUG.x - 30 + (k % 3) * 28} cy={JUG.bottom - 6 - Math.floor(k / 3) * 22} rx="15" ry="11" fill="#6b7280" stroke="#374151" strokeWidth="2" />)}
    </g>
    <path d={`M${JUG.x - 26} ${JUG.mouth} h52 v20 q50 30 52 110 q0 66 -40 72 h-76 q-40 -6 -40 -72 q2 -80 52 -110z`} fill="url(#cp-glass)" stroke="#0f172a" strokeOpacity=".45" strokeWidth="3" />
    <ellipse cx={JUG.x} cy={JUG.mouth} rx="28" ry="7" fill="none" stroke="#0f172a" strokeOpacity=".45" strokeWidth="3" />
    {/* pebbles on the ground */}
    {peb.map(([x, y], i) => inside[i] ? null : <g key={i} {...(full ? {} : grip("p" + i))}><ellipse cx={x} cy={y} rx="17" ry="12" fill="#78716c" stroke="#44403c" strokeWidth="2" /><ellipse cx={x - 5} cy={y - 4} rx="5" ry="3" fill="#d6d3d1" opacity=".7" /></g>)}
    {/* the crow */}
    <g transform={`translate(${crow[0]} ${crow[1]}) ${drank ? `rotate(${18 + Math.sin(t * 6) * 6})` : ""}`} {...grip("crow")}>
      <ellipse cx="0" cy="10" rx="40" ry="28" fill="#111827" /><path d="M-36 4 L-78 -6 L-70 18z" fill="#1f2937" />
      <path d="M-6 2 q-30 10 -30 34 q24 -4 40 -20z" fill="#374151" />
      <circle cx="30" cy="-16" r="20" fill="#111827" /><circle cx="36" cy="-20" r="5" fill="#fff" /><circle cx="37" cy="-20" r="2.6" fill="#111" />
      <path d="M48 -18 L78 -10 L48 -6z" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
      <path d="M-6 36 v14 m14 -14 v14" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
    </g>
    <text x="610" y="40" fontSize="22" fontWeight="800" textAnchor="end" direction="ltr" fill="#7c2d12">{`${Math.min(n, need)} / ${need} 🪨`}</text>
    <Pill x={320} y={410}>{drank ? "شربَ الغرابُ وارتوى! من ثابرَ وصلَ إلى هدفِه" : full ? "👆 الماءُ قريب! اسحبِ الغرابَ إلى فوهةِ الإناء" : "👆 اسحبِ الحصى، وألقِها في الإناء"}</Pill>
  </svg>);
}

export const G2T1_ARABIC = {
  earthspin: (a: SApi) => <EarthSpin {...a} />,
  watercycle: (a: SApi) => <WaterCycle {...a} />,
  crowpitcher: (a: SApi) => <CrowPitcher {...a} />,
};
