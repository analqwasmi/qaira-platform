"use client";
/* Grade 4 term 1 Islamic-education activities (shown through the "lab" step like SocialLabs.tsx), all by hand:
 *   prayready  get a boy ready to pray: pour the jug over him (wudu), dress him in a clean thob, carry the rug off the mud,
 *              turn the rug with a finger until it faces the Kaaba sign, and drag the sun up to noon until the adhan sounds
 *   sleep4     bedtime: dress the child in pyjamas, brush his teeth, pull the lamp cord, roll him onto his right side,
 *              then lift the sun out of the night window so he wakes for Fajr
 *   nile       the river: put the closed basket on the water, steer it between the rocks to Pharaoh's palace,
 *              then carry it back to the mother's house (no person is drawn; the basket stays closed)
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
const Tx = ({ x, y, s = 13, c = "#1f2937", children }: { x: number; y: number; s?: number; c?: string; children: ReactNode }) => (
  <text x={x} y={y} fontSize={s} fill={c} fontWeight="700" textAnchor="middle" dominantBaseline="central" pointerEvents="none"
    style={{ paintOrder: "stroke", stroke: c === "#fff" ? "#0f172acc" : "#ffffffd8", strokeWidth: 3 }}>{children}</text>
);
const useT = () => { const [t, setT] = useState(0); useLoop(true, (_dt, time) => setT(time)); return t; };
const useWarn = (say: (k: string) => void) => { const last = useRef(0); return (k: string) => { if (performance.now() - last.current > 2400) { last.current = performance.now(); say(k); chime(false); } }; };
const near = (a: P2, b: P2, r: number) => Math.hypot(a[0] - b[0], a[1] - b[1]) < r;
const deg = (r: number) => (r * 180) / Math.PI;

/* ------------------------------------------------------------------ prayready: the conditions of prayer by hand */
const PR_HOME: Record<string, P2> = { jug: [66, 366], thob: [594, 168], rug: [178, 346], sun: [52, 166] };
const BOY: P2 = [316, 220];
const MUD: P2 = [178, 352], CLEAN: P2 = [452, 344];
const KAABA: P2 = [560, 62];
function Boy({ thob, wet, t }: { thob: boolean; wet: number; t: number }) {
  const [x, y] = BOY;
  return <g transform={`translate(${x} ${y})`} pointerEvents="none">
    <ellipse cx="0" cy="104" rx="34" ry="7" fill="#0003" />
    {thob ? <path d="M-24 -30 q24 -10 48 0 l8 128 h-64z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
      : <g><rect x="-22" y="-30" width="44" height="58" rx="10" fill="#f59e0b" /><circle cx="-8" cy="-8" r="5" fill="#7c4a1e" opacity=".75" /><circle cx="10" cy="10" r="4" fill="#7c4a1e" opacity=".7" />
        <path d="M-22 26 h44 l-4 28 h-14 l-4 -16 l-4 16 h-14z" fill="#2563eb" /><rect x="-16" y="54" width="10" height="44" rx="4" fill="#e8b48e" /><rect x="6" y="54" width="10" height="44" rx="4" fill="#e8b48e" /></g>}
    {thob && <path d="M-6 -30 v40" stroke="#e2e8f0" strokeWidth="2" />}
    <rect x="-34" y="-24" width="12" height="46" rx="6" fill={thob ? "#f8fafc" : "#e8b48e"} stroke={thob ? "#cbd5e1" : "none"} /><rect x="22" y="-24" width="12" height="46" rx="6" fill={thob ? "#f8fafc" : "#e8b48e"} stroke={thob ? "#cbd5e1" : "none"} />
    <circle cx="-28" cy="26" r="7" fill="#e8b48e" /><circle cx="28" cy="26" r="7" fill="#e8b48e" />
    <rect x="-7" y="-40" width="14" height="12" fill="#e8b48e" />
    <circle cx="0" cy="-58" r="22" fill="#f1c9a5" /><path d="M-22 -62 q4 -24 24 -22 q20 0 20 22 q-10 -12 -22 -10 q-14 0 -22 10z" fill="#3b2314" />
    <circle cx="-8" cy="-58" r="2.6" fill="#1f2937" /><circle cx="8" cy="-58" r="2.6" fill="#1f2937" /><path d="M-7 -46 q7 6 14 0" stroke="#9a3412" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    {wet > 0 && [[-24, -70], [22, -66], [-30, 10], [32, 14], [0, -84]].map(([dx, dy], i) => <path key={i} transform={`translate(${dx} ${dy + ((t * 30 + i * 9) % 18)})`} d="M0 -6 q5 7 0 10 q-5 -3 0 -10z" fill="#38bdf8" opacity={0.85 * wet} />)}
  </g>;
}
function Rug({ at, ang, faced }: { at: P2; ang: number; faced: boolean }) {
  return <g transform={`translate(${at[0]} ${at[1]}) rotate(${ang})`}>
    <rect x="-70" y="-30" width="140" height="60" rx="6" fill="#7f1d1d" stroke={faced ? "#22c55e" : "#fbbf24"} strokeWidth="3" />
    <rect x="-60" y="-22" width="120" height="44" rx="4" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4 3" />
    <path d="M30 -18 q22 0 22 18 q0 18 -22 18z" fill="#991b1b" stroke="#fde68a" strokeWidth="2" />{/* the mihrab end is the front */}
    <circle cx="-40" cy="0" r="8" fill="none" stroke="#fde68a" strokeWidth="2" />
    {Array.from({ length: 7 }, (_, i) => <line key={i} x1="-70" y1={-26 + i * 9} x2="-78" y2={-26 + i * 9} stroke="#fde68a" strokeWidth="2" />)}
  </g>;
}
function PrayReadyLab(a: SApi) {
  const t = useT(), warn = useWarn(a.say);
  const [pos, setPos] = useState(PR_HOME), cur = useRef(pos); cur.current = pos;
  const [done, setDone] = useState<Set<string>>(new Set()), dR = useRef(done);
  const [ang, setAng] = useState(0), angR = useRef(0);
  const [wet, setWet] = useState(0);
  useLoop(wet > 0, (dt) => setWet((w) => Math.max(0, w - dt / 4)));
  const finish = (k: string) => { dR.current = new Set(dR.current).add(k); setDone(dR.current); a.mark(k); a.say(k); chime(true); };
  const target = deg(Math.atan2(KAABA[1] - CLEAN[1], KAABA[0] - CLEAN[0]));
  const grip = useSvgDrags((k, dx, dy, x, y) => {
    if (k === "knob") { if (dR.current.has("qibla")) return; const v = deg(Math.atan2(y - CLEAN[1], x - CLEAN[0])); angR.current = v; setAng(v);
      if (Math.abs(((v - target + 540) % 360) - 180) < 10) { angR.current = target; setAng(target); finish("qibla"); } return; }
    const done1 = (k === "jug" && dR.current.has("wudu")) || (k === "thob" && dR.current.has("clothes")) || (k === "rug" && dR.current.has("place")) || (k === "sun" && dR.current.has("time"));
    if (done1) return;
    let n: P2 = [cur.current[k][0] + dx, cur.current[k][1] + dy];
    if (k === "sun") n = [Math.max(40, Math.min(228, n[0])), Math.max(48, Math.min(176, n[1]))];
    cur.current = { ...cur.current, [k]: n }; setPos(cur.current);
  }, (k) => {
    if (k === "knob") return;
    const p = cur.current[k]; let to: P2 | null = null;
    if (k === "jug" && !dR.current.has("wudu") && near(p, [BOY[0], BOY[1] - 40], 90)) { setWet(1); finish("wudu"); to = PR_HOME.jug; }
    else if (k === "thob" && !dR.current.has("clothes") && near(p, BOY, 90)) { finish("clothes"); to = [-300, -300]; }
    else if (k === "rug" && !dR.current.has("place")) { if (near(p, CLEAN, 70)) { finish("place"); to = CLEAN; } else if (near(p, MUD, 80)) warn("dirty"); else warn("no"); }
    else if (k === "sun" && !dR.current.has("time")) { if (p[1] < 76 && Math.abs(p[0] - 134) < 40) { finish("time"); to = [134, 58]; } else { warn("early"); to = p; } }
    else if (!["jug", "thob", "rug", "sun"].includes(k)) return;
    if (dR.current.has("time") && k === "sun") to = [134, 58];
    cur.current = { ...cur.current, [k]: to ?? PR_HOME[k] }; setPos(cur.current);
  });
  const all = done.size === 5, noon = done.has("time"), sp = pos.sun, h = Math.max(0, Math.min(1, (176 - sp[1]) / 118));
  const sky = noon ? "#7cc4f0" : `rgb(${Math.round(250 - 120 * h)},${Math.round(170 + 30 * h)},${Math.round(120 + 120 * h)})`;
  const knob: P2 = [CLEAN[0] + Math.cos((ang * Math.PI) / 180) * 92, CLEAN[1] + Math.sin((ang * Math.PI) / 180) * 92];
  const rugAt = done.has("place") ? CLEAN : pos.rug;
  return (<svg viewBox="0 0 640 420" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="pr-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6ead4" /><stop offset="1" stopColor="#e9d6b4" /></linearGradient>
      <linearGradient id="pr-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9a77c" /><stop offset="1" stopColor="#a8845a" /></linearGradient></defs>
    <rect width="640" height="260" fill="url(#pr-wall)" /><rect y="256" width="640" height="164" fill="url(#pr-floor)" />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={i * 90 - 40} y1="420" x2={i * 70 + 40} y2="256" stroke="#9a7650" strokeOpacity=".35" />)}
    {/* the window: the sun moves along its arc */}
    <rect x="22" y="28" width="224" height="164" rx="8" fill="#7a5230" /><rect x="32" y="38" width="204" height="144" fill={sky} />
    <path d="M40 176 Q134 -10 228 176" stroke="#fff" strokeOpacity=".7" strokeDasharray="5 6" fill="none" />
    <path d="M32 160 q30 -18 60 -4 q26 -16 54 0 q30 -14 90 4 v22 h-204z" fill="#9bbf7a" /><rect x="126" y="122" width="10" height="44" fill="#e8dcc0" /><path d="M120 124 h22 l-11 -18z" fill="#e8dcc0" /><circle cx="131" cy="102" r="3" fill="#e8dcc0" />
    <g {...grip("sun")}><circle cx={sp[0]} cy={sp[1]} r="26" fill="transparent" /><circle cx={sp[0]} cy={sp[1]} r="17" fill="#fcd34d" stroke="#f59e0b" strokeWidth="3" />{!noon && <Tx x={sp[0]} y={sp[1] + 30} s={10}>اسحبني</Tx>}</g>
    <line x1="134" y1="38" x2="134" y2="182" stroke="#7a5230" strokeWidth="5" pointerEvents="none" />
    {noon && <g><Tx x={134} y={204} s={14} c="#065f46">🔊 اللهُ أكبرُ… حانَ وقتُ الظهر</Tx></g>}
    {/* the Kaaba sign on the wall shows the qibla */}
    <g><rect x={KAABA[0] - 48} y={KAABA[1] - 30} width="96" height="60" rx="8" fill="#fff" stroke="#16a34a" strokeWidth="2" /><rect x={KAABA[0] - 14} y={KAABA[1] - 22} width="28" height="26" fill="#111" /><rect x={KAABA[0] - 14} y={KAABA[1] - 16} width="28" height="4" fill="#d4af37" /><Tx x={KAABA[0]} y={KAABA[1] + 16} s={12} c="#065f46">الْقِبْلَةُ</Tx></g>
    {/* hanger with the clean thob */}
    {!done.has("clothes") && <path d="M594 112 v14 M570 134 l24 -10 l24 10" stroke="#6b7280" strokeWidth="3" fill="none" />}
    {!done.has("clothes") && <g {...grip("thob")} transform={`translate(${pos.thob[0]} ${pos.thob[1]})`}><rect x="-40" y="-40" width="80" height="120" fill="transparent" /><path d="M-26 -30 q26 -10 52 0 l10 84 h-72z" fill="#fff" stroke="#cbd5e1" strokeWidth="2" /><path d="M-26 -30 l-14 26 l10 6 l8 -12z M26 -30 l14 26 l-10 6 l-8 -12z" fill="#fff" stroke="#cbd5e1" /><Tx x={0} y={72} s={11}>ثوبٌ نظيف</Tx></g>}
    {/* the mud patch and the clean spot */}
    <ellipse cx={MUD[0]} cy={MUD[1]} rx="96" ry="34" fill="#6b4423" opacity=".85" /><ellipse cx={MUD[0] - 30} cy={MUD[1] - 6} rx="20" ry="7" fill="#83572f" />
    {!done.has("place") && <g><ellipse cx={CLEAN[0]} cy={CLEAN[1]} rx="92" ry="40" fill="#fff" fillOpacity=".25" stroke="#22c55e" strokeWidth="2.5" strokeDasharray="8 6" /><Tx x={CLEAN[0]} y={CLEAN[1] + 54} s={11} c="#065f46">مكانٌ طاهر</Tx></g>}
    <g {...(done.has("place") ? {} : grip("rug"))}><rect x={rugAt[0] - 76} y={rugAt[1] - 36} width="152" height="72" fill="transparent" /><Rug at={rugAt} ang={ang} faced={done.has("qibla")} /></g>
    {done.has("place") && !done.has("qibla") && <g {...grip("knob")}><line x1={CLEAN[0]} y1={CLEAN[1]} x2={knob[0]} y2={knob[1]} stroke="#fbbf24" strokeWidth="2" strokeDasharray="4 4" /><circle cx={knob[0]} cy={knob[1]} r="20" fill="#fbbf24" fillOpacity=".25" /><circle cx={knob[0]} cy={knob[1]} r="11" fill="#fbbf24" stroke="#fff" strokeWidth="3" /><Tx x={knob[0]} y={knob[1] + 24} s={10}>أدِرْني</Tx></g>}
    <Boy thob={done.has("clothes")} wet={wet} t={t} />
    {/* the jug */}
    <g {...grip("jug")} transform={`translate(${pos.jug[0]} ${pos.jug[1]})`}><rect x="-34" y="-40" width="68" height="70" fill="transparent" /><path d="M-18 24 q-8 -30 2 -40 h32 q10 10 2 40z" fill="#b87333" stroke="#7c4a1e" strokeWidth="2" /><path d="M14 -8 q20 -6 24 -20" stroke="#b87333" strokeWidth="6" fill="none" strokeLinecap="round" /><path d="M-18 -6 q-14 6 -12 20" stroke="#7c4a1e" strokeWidth="4" fill="none" /><rect x="-12" y="-22" width="24" height="8" rx="3" fill="#7c4a1e" />{!done.has("wudu") && <Tx x={0} y={40} s={11}>إبريقُ الوضوء</Tx>}</g>
    <Pill x={320} y={24}>{all ? "صلاتُه صحيحة! تحقّقتْ شروطُ صحّةِ الصلاة" : done.has("place") && !done.has("qibla") ? "👆 أدِرِ السجّادةَ حتّى يتّجهَ المحرابُ نحوَ القبلة" : "👆 جهّزْه للصلاة: الماء، الثوب، السجّادة، الشمس"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ sleep4: bedtime and waking by hand */
const SL_HOME: Record<string, P2> = { pj: [574, 300], brush: [470, 196], cord: [268, 150], sun: [582, 190] };
const KID: P2 = [150, 236];
function SleepLab(a: SApi) {
  const t = useT(), warn = useWarn(a.say);
  const [pos, setPos] = useState(SL_HOME), cur = useRef(pos); cur.current = pos;
  const [done, setDone] = useState<Set<string>>(new Set()), dR = useRef(done);
  const [roll, setRoll] = useState(0), rR = useRef(0);
  const finish = (k: string) => { dR.current = new Set(dR.current).add(k); setDone(dR.current); a.mark(k); a.say(k); chime(true); };
  const ready = () => ["pajamas", "brush", "light"].every((k) => dR.current.has(k));
  const grip = useSvgDrags((k, dx, dy) => {
    if (k === "kid") { if (!ready()) return; if (dR.current.has("side")) return; rR.current = Math.max(0, Math.min(1, rR.current + dx / 90)); setRoll(rR.current); if (rR.current >= 1) finish("side"); return; }
    if ((k === "pj" && dR.current.has("pajamas")) || (k === "brush" && dR.current.has("brush")) || (k === "cord" && dR.current.has("light")) || (k === "sun" && dR.current.has("wake"))) return;
    let n: P2 = [cur.current[k][0] + dx, cur.current[k][1] + dy];
    if (k === "cord") n = [SL_HOME.cord[0], Math.max(150, Math.min(214, n[1]))];
    if (k === "sun") { if (!dR.current.has("side")) { warn("first"); return; } n = [SL_HOME.sun[0], Math.max(70, Math.min(190, n[1]))]; }
    cur.current = { ...cur.current, [k]: n }; setPos(cur.current);
  }, (k) => {
    if (k === "kid") { if (!ready()) warn("first"); else if (!dR.current.has("side")) { rR.current = 0; setRoll(0); } return; }
    const p = cur.current[k]; let to: P2 | null = null;
    if (k === "pj" && !dR.current.has("pajamas")) { if (near(p, KID, 90)) { finish("pajamas"); to = [-300, -300]; } else warn("no"); }
    else if (k === "brush" && !dR.current.has("brush")) { if (near(p, [KID[0] + 4, KID[1] - 44], 60)) { finish("brush"); to = SL_HOME.brush; } else warn("no"); }
    else if (k === "cord" && !dR.current.has("light")) { if (p[1] > 200) { finish("light"); to = SL_HOME.cord; } }
    else if (k === "sun" && !dR.current.has("wake")) { if (p[1] < 96) { finish("wake"); to = [SL_HOME.sun[0], 80]; } else to = SL_HOME.sun; }
    else return;
    cur.current = { ...cur.current, [k]: to ?? SL_HOME[k] }; setPos(cur.current);
  });
  const lying = ready(), dark = done.has("light") && !done.has("wake"), morning = done.has("wake");
  const pj = done.has("pajamas");
  const sunY = pos.sun[1], dawn = Math.max(0, Math.min(1, (190 - sunY) / 104));
  const winSky = morning ? "#8fd0f5" : `rgb(${Math.round(20 + 200 * dawn)},${Math.round(30 + 140 * dawn)},${Math.round(70 + 120 * dawn)})`;
  return (<svg viewBox="0 0 640 400" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="sl-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dbe7f6" /><stop offset="1" stopColor="#c3d3ea" /></linearGradient></defs>
    <rect width="640" height="300" fill="url(#sl-wall)" /><rect y="296" width="640" height="104" fill="#b9936a" />
    {/* the window with the moon, and the sun waiting below the hills */}
    <rect x="482" y="60" width="140" height="150" rx="8" fill="#e5e7eb" /><rect x="492" y="70" width="120" height="130" fill={winSky} />
    <g clipPath="url(#sl-win)"><clipPath id="sl-win"><rect x="492" y="70" width="120" height="130" /></clipPath>
      {!morning && <g opacity={1 - dawn}><circle cx="580" cy="96" r="14" fill="#fef3c7" /><circle cx="586" cy="92" r="12" fill={winSky} />{[[510, 90], [540, 110], [600, 140], [520, 150]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={1.6 + (Math.sin(t * 3 + i) + 1) * 0.6} fill="#fff" />)}</g>}
      <path d="M492 186 q30 -14 60 -2 q30 -12 60 2 v14 h-120z" fill="#3f6b45" /></g>
    <g {...grip("sun")}><circle cx={pos.sun[0]} cy={pos.sun[1]} r="26" fill="transparent" /><circle cx={pos.sun[0]} cy={pos.sun[1]} r="16" fill="#fcd34d" stroke="#f59e0b" strokeWidth="3" clipPath="url(#sl-win)" /></g>
    <g pointerEvents="none"><line x1="552" y1="70" x2="552" y2="200" stroke="#e5e7eb" strokeWidth="4" /><line x1="492" y1="135" x2="612" y2="135" stroke="#e5e7eb" strokeWidth="4" /></g>
    {done.has("side") && !morning && <Tx x={552} y={46} s={11}>☝️ اسحبِ الشمسَ إلى الأعلى</Tx>}
    {/* bed */}
    <rect x="30" y="232" width="260" height="70" rx="10" fill="#8b5e34" /><rect x="22" y="180" width="18" height="122" rx="6" fill="#6f4a28" />
    <rect x="38" y="216" width="246" height="30" rx="10" fill="#f8fafc" /><ellipse cx="80" cy="214" rx="38" ry="16" fill="#fff" stroke="#e2e8f0" />
    {/* the child */}
    <g {...(lying && !done.has("side") ? grip("kid") : {})}>
      {lying ? <g>
        <rect x="70" y="190" width="200" height="70" fill="transparent" />
        <g transform={`translate(82 ${206 - (morning ? 26 : 0)}) rotate(${morning ? -60 : 0})`}><circle cx="0" cy="0" r="17" fill="#f1c9a5" /><path d="M-17 -2 q2 -18 18 -18 q14 0 16 14 q-10 -8 -18 -6 q-10 2 -16 10z" fill="#3b2314" />
          {roll < 0.5 ? <g><path d="M-6 -1 h5 M5 -1 h5" stroke="#1f2937" strokeWidth="2" strokeLinecap="round" /><path d="M-3 7 q3 2 6 0" stroke="#9a3412" strokeWidth="2" fill="none" /></g>
            : <g><path d="M4 -1 h6" stroke="#1f2937" strokeWidth="2" strokeLinecap="round" /><ellipse cx="-12" cy="2" rx="6" ry="9" fill="#e8b48e" /></g>}</g>
        <path d={`M100 ${214 - roll * 10} q80 ${-30 - roll * 14} 176 -6 v40 h-176z`} fill={pj ? "#93c5fd" : "#fbbf24"} stroke="#1e3a8a22" />
        <path d={`M104 ${226 - roll * 6} q86 -22 170 -2`} stroke="#fff" strokeOpacity=".5" strokeWidth="3" fill="none" />
        {roll > 0 && roll < 1 && <Tx x={190} y={176} s={11}>➡️ أدِرْه على جنبِه الأيمن</Tx>}
        {!done.has("side") && roll === 0 && <Tx x={190} y={176} s={11}>👆 اسحبه نحوَ اليمين ليَنامَ على جنبِه الأيمن</Tx>}
      </g> : <g transform={`translate(${KID[0]} ${KID[1]})`}>
        <rect x="-18" y="-28" width="36" height="44" rx="8" fill={pj ? "#93c5fd" : "#f97316"} />{pj && [[-8, -16], [6, -6], [-6, 6]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="#fff" />)}
        <rect x="-16" y="12" width="32" height="14" rx="5" fill={pj ? "#93c5fd" : "#1d4ed8"} /><rect x="-14" y="24" width="10" height="34" rx="4" fill={pj ? "#93c5fd" : "#e8b48e"} /><rect x="4" y="24" width="10" height="34" rx="4" fill={pj ? "#93c5fd" : "#e8b48e"} />
        <circle cx="0" cy="-46" r="18" fill="#f1c9a5" /><path d="M-18 -50 q4 -20 20 -18 q16 0 16 18 q-8 -10 -18 -8 q-12 0 -18 8z" fill="#3b2314" />
        <circle cx="-6" cy="-46" r="2.4" fill="#1f2937" /><circle cx="6" cy="-46" r="2.4" fill="#1f2937" />
        {done.has("brush") ? <path d="M-6 -37 q6 6 12 0" stroke="#fff" strokeWidth="3" fill="#fff" /> : <path d="M-5 -37 q5 4 10 0" stroke="#9a3412" strokeWidth="2" fill="none" />}
      </g>}
    </g>
    {/* night stand with the lamp and its pull cord */}
    <rect x="300" y="222" width="70" height="78" rx="6" fill="#a47148" /><rect x="304" y="238" width="62" height="4" fill="#7c4a1e" />
    <rect x="328" y="176" width="14" height="48" fill="#94a3b8" /><path d="M306 176 h58 l-12 -40 h-34z" fill={done.has("light") ? "#cbd5e1" : "#fde68a"} stroke="#b45309" />
    {!done.has("light") && <ellipse cx="335" cy="250" rx="120" ry="70" fill="#fde68a" opacity=".18" pointerEvents="none" />}
    <line x1="268" y1="128" x2={pos.cord[0]} y2={pos.cord[1]} stroke="#475569" strokeWidth="2" /><path d="M306 150 q-20 -18 -38 -22" stroke="#475569" strokeWidth="2" fill="none" />
    <g {...grip("cord")}><circle cx={pos.cord[0]} cy={pos.cord[1]} r="18" fill="transparent" /><circle cx={pos.cord[0]} cy={pos.cord[1]} r="7" fill="#f59e0b" stroke="#fff" strokeWidth="2" />{!done.has("light") && <Tx x={pos.cord[0] - 2} y={pos.cord[1] + 20} s={10}>اسحبْ لأسفل</Tx>}</g>
    {/* cup with the toothbrush, and the chair with the pyjamas */}
    <rect x="452" y="206" width="36" height="40" rx="6" fill="#e0f2fe" stroke="#7dd3fc" /><rect x="440" y="246" width="60" height="54" fill="#94a3b8" opacity=".5" />
    {!done.has("brush") && <g {...grip("brush")} transform={`translate(${pos.brush[0]} ${pos.brush[1]})`}><rect x="-22" y="-34" width="44" height="64" fill="transparent" /><rect x="-3" y="-30" width="6" height="52" rx="3" fill="#ec4899" /><rect x="-5" y="-34" width="10" height="10" rx="2" fill="#fff" stroke="#cbd5e1" />{Array.from({ length: 4 }, (_, i) => <line key={i} x1={-4 + i * 2.6} y1="-34" x2={-4 + i * 2.6} y2="-40" stroke="#38bdf8" strokeWidth="1.6" />)}</g>}
    <rect x="532" y="250" width="84" height="12" rx="4" fill="#7c4a1e" /><rect x="536" y="262" width="8" height="38" fill="#7c4a1e" /><rect x="604" y="262" width="8" height="38" fill="#7c4a1e" /><rect x="604" y="196" width="10" height="60" fill="#7c4a1e" />
    {!pj && <g {...grip("pj")} transform={`translate(${pos.pj[0]} ${pos.pj[1] - 60})`}><rect x="-36" y="-30" width="72" height="66" fill="transparent" /><rect x="-26" y="-22" width="52" height="34" rx="6" fill="#93c5fd" />{[[-12, -10], [8, -4], [-4, 4]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="#fff" />)}<rect x="-22" y="12" width="44" height="20" rx="5" fill="#60a5fa" /><Tx x={0} y={46} s={10}>ملابسُ النوم</Tx></g>}
    {dark && <rect width="640" height="400" fill="#0b1226" opacity=".45" pointerEvents="none" />}
    {morning && <rect width="640" height="400" fill="#fef3c7" opacity=".18" pointerEvents="none" />}
    <Pill x={320} y={24}>{morning ? "صباحُ الخير! استيقظَ نشيطاً لصلاةِ الفجر" : done.has("side") ? "👆 ارفعِ الشمسَ ليستيقظ" : lying ? "👆 أدِرْه على جنبِه الأيمن" : "👆 ملابسُ النوم، ثمَّ الفرشاة، ثمَّ المصباح"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ nile: the basket on the river */
const RIVER: P2[] = [[40, 150], [170, 196], [300, 168], [430, 236], [600, 300]];
const ROCKS: P2[] = [[300, 140], [250, 206], [430, 268], [500, 240]];
const HOUSE: P2 = [76, 70], PALACE: P2 = [560, 350], START: P2 = [70, 160];
const segDist = (p: P2, a: P2, b: P2) => { const dx = b[0] - a[0], dy = b[1] - a[1], u = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(p[0] - a[0] - u * dx, p[1] - a[1] - u * dy); };
const riverDist = (p: P2) => Math.min(...RIVER.slice(1).map((b, i) => segDist(p, RIVER[i], b)));
function NileLab(a: SApi) {
  const t = useT(), warn = useWarn(a.say);
  const home: P2 = [140, 92];
  const [pos, setPos] = useState<P2>(home), cur = useRef<P2>(home);
  const [stage, setStage] = useState(0), sR = useRef(0);          // 0 on the bank, 1 floating, 2 at the palace, 3 home
  const hit = useRef(false);
  const finish = (k: string, s: number) => { sR.current = s; setStage(s); a.mark(k); a.say(k); chime(true); };
  const grip = useSvgDrags((_k, dx, dy) => {
    if (sR.current === 3) return;
    const n: P2 = [cur.current[0] + dx, cur.current[1] + dy];
    if (sR.current === 1) {
      if (riverDist(n) > 40) return;                                 // the basket stays on the water
      if (ROCKS.some((r) => near(n, r, 22))) { hit.current = true; warn("rock"); return; }
    }
    cur.current = n; setPos(n);
  }, () => {
    const p = cur.current, s = sR.current;
    if (s === 0) { if (riverDist(p) < 40) { cur.current = START; setPos(START); finish("river", 1); } else { if (!near(p, home, 30)) warn("no"); cur.current = home; setPos(home); } }
    else if (s === 1) { if (near(p, [590, 300], 50)) { cur.current = [PALACE[0] - 6, PALACE[1] - 30]; setPos(cur.current); finish("float", 2); } }
    else if (s === 2) { if (near(p, HOUSE, 70)) { cur.current = [HOUSE[0] + 54, HOUSE[1] + 20]; setPos(cur.current); finish("home", 3); } else { cur.current = [PALACE[0] - 6, PALACE[1] - 30]; setPos(cur.current); } }
  });
  const river = "M" + RIVER.map((p) => p.join(" ")).join(" L");
  const bob = stage === 1 ? Math.sin(t * 3) * 2 : 0;
  return (<svg viewBox="0 0 640 400" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="nl-land" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9d8a6" /><stop offset="1" stopColor="#d9c08a" /></linearGradient>
      <linearGradient id="nl-water" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3ba3d6" /><stop offset="1" stopColor="#1f6f9f" /></linearGradient></defs>
    <rect width="640" height="400" fill="url(#nl-land)" />
    {/* reeds and palms on the banks */}
    {[[30, 210], [120, 250], [200, 130], [360, 120], [380, 300], [520, 200], [610, 250]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y} q-4 -26 2 -40 M${x + 6} ${y} q2 -22 10 -34 M${x - 6} ${y} q-8 -18 -4 -30`} stroke="#5b8a3a" strokeWidth="3" fill="none" /></g>)}
    {[[250, 70], [420, 90], [330, 340]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y + 50} q4 -30 0 -50`} stroke="#7c5a2e" strokeWidth="6" fill="none" /><path d={`M${x} ${y} q-24 -6 -36 8 M${x} ${y} q24 -6 36 8 M${x} ${y} q-14 -18 -30 -16 M${x} ${y} q14 -18 30 -16`} stroke="#3f7a32" strokeWidth="6" fill="none" strokeLinecap="round" /></g>)}
    <path d={river} stroke="url(#nl-water)" strokeWidth="84" fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <path d={river} stroke="#7fd0f2" strokeOpacity=".5" strokeWidth="3" strokeDasharray="14 22" strokeDashoffset={-t * 30} fill="none" />
    <path d={river} stroke="#fff" strokeOpacity=".25" strokeWidth="1.5" strokeDasharray="6 30" strokeDashoffset={-t * 46} fill="none" transform="translate(0 14)" />
    {ROCKS.map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y + 6} rx="20" ry="7" fill="#0003" /><path d={`M${x - 18} ${y + 4} q-2 -16 12 -20 q16 -4 24 8 q4 12 -8 14z`} fill="#8d8a84" stroke="#6b6863" /></g>)}
    {/* the mother's house (top left) and Pharaoh's palace (bottom right) */}
    <g><rect x={HOUSE[0] - 44} y={HOUSE[1] - 22} width="88" height="52" fill="#d6b98a" stroke="#a8875a" /><rect x={HOUSE[0] - 10} y={HOUSE[1] + 6} width="20" height="24" fill="#7c5a2e" /><rect x={HOUSE[0] - 34} y={HOUSE[1] - 12} width="14" height="12" fill="#7c5a2e" /><rect x={HOUSE[0] - 48} y={HOUSE[1] - 28} width="96" height="8" fill="#a8875a" /><Tx x={HOUSE[0]} y={HOUSE[1] - 40} s={12}>بيتُ الأمّ</Tx></g>
    <g><rect x={PALACE[0] - 62} y={PALACE[1] - 40} width="124" height="74" fill="#e8d29a" stroke="#b8963e" />{[-48, -24, 0, 24, 48].map((d) => <rect key={d} x={PALACE[0] + d - 5} y={PALACE[1] - 34} width="10" height="62" fill="#f5e6b8" stroke="#b8963e" />)}<path d={`M${PALACE[0] - 70} ${PALACE[1] - 40} h140 l-14 -18 h-112z`} fill="#c9a84f" />
      {[0, 1, 2].map((i) => <rect key={i} x={PALACE[0] - 40 - i * 6} y={PALACE[1] - 54 - i * 6 + 92} width={80 + i * 12} height="6" fill="#d9c08a" opacity="0" />)}<Tx x={PALACE[0]} y={PALACE[1] - 66} s={12}>قصرُ فرعون</Tx></g>
    {stage === 1 && <circle cx="590" cy="300" r="44" fill="none" stroke="#fbbf24" strokeWidth="3" strokeDasharray="8 6" />}
    {stage === 0 && <circle cx={START[0]} cy={START[1]} r="34" fill="none" stroke="#fbbf24" strokeWidth="3" strokeDasharray="8 6" />}
    {stage === 2 && <circle cx={HOUSE[0]} cy={HOUSE[1]} r="62" fill="none" stroke="#22c55e" strokeWidth="3" strokeDasharray="8 6" />}
    {/* the closed basket */}
    <g {...(stage < 3 ? grip("basket") : {})} transform={`translate(${pos[0]} ${pos[1] + bob})`}>
      <rect x="-34" y="-26" width="68" height="50" fill="transparent" />
      {stage === 1 && <ellipse cx="0" cy="12" rx="36" ry="8" fill="#ffffff55" />}
      <path d="M-28 -6 h56 l-6 20 q-22 8 -44 0z" fill="#b07a3c" stroke="#7c4a1e" strokeWidth="2" />
      {[-18, -6, 6, 18].map((x) => <line key={x} x1={x} y1="-6" x2={x * 0.9} y2="14" stroke="#7c4a1e" strokeWidth="1.5" />)}
      <path d="M-28 -6 q28 -18 56 0" fill="#f5f0e1" stroke="#cbbf9e" strokeWidth="2" />
    </g>
    <Pill x={320} y={24}>{stage === 3 ? "صدقَ وعدُ الله! عادَ إلى أمِّه سالماً" : stage === 2 ? "👆 أعِدِ الصندوقَ إلى بيتِ الأمّ" : stage === 1 ? "👆 قُدِ الصندوقَ بينَ الصخورِ إلى القصر" : "👆 ضعِ الصندوقَ على ماءِ النهر"}</Pill>
  </svg>);
}

export const G4T1_ISLAMIC: Record<string, (a: SApi) => ReactNode> = {
  prayready: (a) => <PrayReadyLab {...a} />, sleep4: (a) => <SleepLab {...a} />, nile: (a) => <NileLab {...a} />,
};
