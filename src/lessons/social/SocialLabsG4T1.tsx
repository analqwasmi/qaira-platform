"use client";
/* Grade 4 term 1 social-studies activities (shown through the "lab" step like SocialLabs.tsx), all by hand:
 *   ancient   drag the Edomites, Moabites, Ammonites and Nabataeans to their capitals on the map of Jordan
 *   tline     a timeline rope: drag each event card to its year (years and cards come from the lesson: bins and items)
 *   costume   dress the grandfather and the grandmother in Jordanian traditional dress
 *   farm2     rain-fed and irrigated farming: drag the rain cloud over the wheat, lay the pipe to the vegetables, drive the tractor
 *   power     light the city with clean energy: carry the solar panels to the desert, the wind turbine to the ridge, plug in the car
 *   reserve4  carry the Arabian oryx, the rosefinch, the oak and the ibex to their nature reserves on the map of Jordan
 * Every sentence an activity says is in the lesson JSON (s.msgs). */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { chime } from "../speak";
import type { SApi } from "./SocialLabs";
import { useSvgDrags } from "../Viewer";
import { useLoop } from "../science/kit";
import { Relief, Shadow } from "./mapfx";

type P2 = [number, number];
const Pill = ({ x, y, children }: { x: number; y: number; children: string }) => {
  const w = Math.max(160, children.length * 8.2 + 34);
  return <g pointerEvents="none"><rect x={x - w / 2} y={y - 16} width={w} height="32" rx="16" fill="#0b1226" fillOpacity=".78" /><text x={x} y={y + 1} fontSize="15" fill="#fff" fontWeight="700" textAnchor="middle" dominantBaseline="central">{children}</text></g>;
};
const Tx = ({ x, y, s = 14, c = "#1f2937", children }: { x: number; y: number; s?: number; c?: string; children: ReactNode }) => (
  <text x={x} y={y} fontSize={s} fill={c} fontWeight="700" textAnchor="middle" dominantBaseline="central" pointerEvents="none"
    style={{ paintOrder: "stroke", stroke: c === "#fff" ? "#0f172acc" : "#ffffffd8", strokeWidth: 3 }}>{children}</text>
);
const useT = () => { const [t, setT] = useState(0); useLoop(true, (_dt, time) => setT(time)); return t; };
const useWarn = (say: (k: string) => void) => { const last = useRef(0); return (k: string) => { if (performance.now() - last.current > 2400) { last.current = performance.now(); say(k); chime(false); } }; };
const near = (a: P2, b: P2, r: number) => Math.hypot(a[0] - b[0], a[1] - b[1]) < r;
/** Things the child carries; drop() answers where it lands (a point) or null to fly home. */
function useCarry(home: Record<string, P2>, drop: (k: string, x: number, y: number) => P2 | null) {
  const [pos, setPos] = useState<Record<string, P2>>(home), cur = useRef(pos); cur.current = pos;
  const [put, setPut] = useState<Set<string>>(new Set()), putR = useRef(put);
  const grip = useSvgDrags((k, dx, dy) => { if (putR.current.has(k)) return; const n: P2 = [cur.current[k][0] + dx, cur.current[k][1] + dy]; cur.current = { ...cur.current, [k]: n }; setPos(cur.current); },
    (k) => { if (putR.current.has(k)) return; const [x, y] = cur.current[k]; const to = drop(k, x, y);
      if (to) { putR.current = new Set(putR.current).add(k); setPut(putR.current); cur.current = { ...cur.current, [k]: to }; setPos(cur.current); } else { cur.current = { ...cur.current, [k]: home[k] }; setPos(cur.current); } });
  return { pos, grip, put };
}

/* ------------------------------------------------------------------ the map of Jordan (same outline and projection as SocialLabs) */
const P = (lon: number, lat: number): P2 => [60 + (lon - 34.8) * 105, 30 + (33.45 - lat) * 105];
const JO: [number, number][] = [[35.57, 32.64], [35.8, 32.72], [36.1, 32.52], [36.48, 32.38], [36.84, 32.31], [38.79, 33.37], [39.29, 32.24], [37.0, 31.5],
  [38.0, 30.5], [37.67, 30.34], [37.5, 29.97], [36.75, 29.87], [36.5, 29.5], [36.07, 29.19], [34.96, 29.36], [35.0, 29.6], [35.33, 30.5], [35.42, 31.1], [35.55, 31.75], [35.55, 32.4]];
const JOPTS = JO.map(([lo, la]) => P(lo, la).join(",")).join(" ");
function JordanMap({ id }: { id: string }) {
  const [ds] = [P(35.5, 31.5)];
  return (<g>
    <defs><linearGradient id={`${id}-l`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c99a55" /><stop offset=".35" stopColor="#e9cd92" /><stop offset="1" stopColor="#f3e2b6" /></linearGradient>
      <Relief id={`${id}-r`} scale={3} freq={0.035} /><Shadow id={`${id}-s`} o={0.3} d={4} />
      <linearGradient id={`${id}-sea`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe3f3" /><stop offset="1" stopColor="#9fd0ea" /></linearGradient></defs>
    <rect width="700" height="500" fill={`url(#${id}-sea)`} opacity=".55" />
    <polygon points={JOPTS} fill={`url(#${id}-l)`} stroke="#7a5a2a" strokeWidth="3" strokeLinejoin="round" filter={`url(#${id}-s)`} />
    <polygon points={JOPTS} fill="#8b6a3a" opacity=".22" filter={`url(#${id}-r)`} />
    <ellipse cx={ds[0]} cy={ds[1]} rx="7" ry="26" fill="#5fb0d8" stroke="#3b88b5" />
    <path d={`M${P(35.57, 32.64).join(" ")} Q${P(35.58, 32.1).join(" ")} ${P(35.55, 31.78).join(" ")}`} stroke="#3b88b5" strokeWidth="3" fill="none" />
    <path d={`M${P(34.96, 29.36).join(" ")} l-8 18`} stroke="#3b88b5" strokeWidth="6" strokeLinecap="round" />
    <Tx x={P(38.2, 31.2)[0]} y={P(38.2, 31.2)[1]} s={22} c="#7a5a2a">الْأُرْدُنُّ</Tx>
  </g>);
}

/* ------------------------------------------------------------------ ancient: the old kingdoms and their capitals */
const KD: Record<string, { at: P2; c: string; e: string; n: string; cap: string }> = {
  ammon: { at: P(35.93, 31.95), c: "#7c3aed", e: "🏰", n: "العمّونيّون", cap: "ربّة عمّون" },
  moab: { at: P(35.78, 31.5), c: "#2563eb", e: "🗿", n: "المؤابيّون", cap: "ذيبان" },
  edom: { at: P(35.62, 30.73), c: "#ea580c", e: "🏺", n: "الأدوميّون", cap: "بُصَيرا" },
  nabat: { at: P(35.44, 30.33), c: "#be123c", e: "🏛️", n: "الأنباط", cap: "البترا" },
};
const KD_HOME: Record<string, P2> = { ammon: [628, 110], moab: [628, 200], edom: [628, 290], nabat: [628, 380] };
function AncientLab(a: SApi) {
  const t = useT(), warn = useWarn(a.say);
  const { pos, grip, put } = useCarry(KD_HOME, (k, x, y) => {
    const hit = Object.keys(KD).find((n) => near([x, y], KD[n].at, 38));
    if (hit === k) { a.say(k); a.mark(k); chime(true); return KD[k].at; }
    if (hit) warn("no");
    return null;
  });
  return (<svg viewBox="0 0 700 500" className="w-full select-none rounded-2xl">
    <JordanMap id="anc" />
    {Object.keys(KD).map((k) => { const { at, c, cap } = KD[k], on = put.has(k);
      return <g key={k}>{on && <ellipse cx={at[0]} cy={at[1]} rx={46 + Math.sin(t * 2) * 2} ry="30" fill={c} opacity=".28" />}
        <circle cx={at[0]} cy={at[1]} r="7" fill={on ? c : "#fff"} stroke={c} strokeWidth="3" />
        {!on && <circle cx={at[0]} cy={at[1]} r={16 + (t * 18) % 14} fill="none" stroke={c} strokeOpacity=".5" strokeWidth="2" />}
        <Tx x={at[0] - 62} y={at[1]} s={13} c="#3b2a14">{cap}</Tx></g>; })}
    {Object.keys(KD).map((k) => { const [x, y] = pos[k], { c, e, n } = KD[k], on = put.has(k);
      return <g key={k} {...(on ? {} : grip(k))}><circle cx={x} cy={y} r={on ? 20 : 34} fill="#fff" stroke={c} strokeWidth="4" />
        <text x={x} y={y + (on ? 1 : -4)} fontSize={on ? 18 : 26} textAnchor="middle" dominantBaseline="central">{e}</text>
        {on ? <Tx x={x + 4} y={y - 32} s={13} c={c}>{n}</Tx> : <Tx x={x} y={y + 24} s={11} c={c}>{n}</Tx>}</g>; })}
    <Pill x={300} y={24}>{put.size === 4 ? "ممالكُ قديمةٌ قامتْ على أرضِ الأردنّ" : "👆 اسحبْ كلَّ مملكةٍ إلى عاصمتِها على الخريطة"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ tline: drag each event to its year on the rope */
function TlineLab(a: SApi) {
  const warn = useWarn(a.say), bins = a.bins ?? [], items = a.items ?? [];
  const n = bins.length, px = (i: number) => 560 - (i * 480) / Math.max(1, n - 1);       // right to left, like the book
  const gap = n > 1 ? 480 / (n - 1) : 480, slotW = Math.min(132, gap - 6);
  const PEG: Record<string, P2> = Object.fromEntries(bins.map((b, i) => [b.id, [px(i), 118]]));
  const HOME: Record<string, P2> = Object.fromEntries(items.map((it, i) => [it.id, [520 - (i % 3) * 200, 268 + Math.floor(i / 3) * 70]]));
  const [stack, setStack] = useState<Record<string, number>>({});
  const { pos, grip, put } = useCarry(HOME, (k, x, y) => {
    const it = items.find((i) => i.id === k)!; const hit = bins.find((b) => near([x, y], [PEG[b.id][0], PEG[b.id][1] + 50], 60));
    if (hit && hit.id === it.bin) { const s = stack[hit.id] ?? 0; setStack((m) => ({ ...m, [hit.id]: s + 1 })); a.say(k); chime(true);
      if (items.filter((i) => i.bin === hit.id).length === s + 1) a.mark(hit.id); return [PEG[hit.id][0], 170 + s * 60]; }
    if (hit) warn("no");
    return null;
  });
  const H = 268 + Math.ceil(items.length / 3) * 70 + 10;
  return (<svg viewBox={`0 0 640 ${H}`} className="w-full select-none rounded-2xl">
    <defs><linearGradient id="tl-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf6e3" /><stop offset="1" stopColor="#efe2c1" /></linearGradient></defs>
    <rect width="640" height={H} fill="url(#tl-bg)" />
    <path d={`M40 112 Q320 ${126} 620 112`} stroke="#8a6238" strokeWidth="7" fill="none" strokeLinecap="round" />
    <path d="M40 112 l-14 -8 v16z" fill="#8a6238" />
    {bins.map((b) => { const [x, y] = PEG[b.id], done = a.done.has(b.id);
      return <g key={b.id}><rect x={x - 3} y={y - 10} width="6" height="40" fill="#6b4a26" />
        <rect x={x - 44} y={y - 50} width="88" height="34" rx="17" fill={done ? "#16a34a" : "#7c3aed"} stroke="#fff" strokeWidth="3" /><Tx x={x} y={y - 33} s={16} c="#fff">{b.t}</Tx>
        <rect x={x - slotW / 2} y={y + 22} width={slotW} height="60" rx="10" fill="#fff" fillOpacity=".5" stroke="#a78bfa" strokeDasharray="6 5" /></g>; })}
    {items.map((it) => { const [x, y] = pos[it.id], on = put.has(it.id), w = on ? Math.min(128, gap - 10) : 128;
      return <g key={it.id} {...(on ? {} : grip(it.id))}><rect x={x - w / 2} y={y - 28} width={w} height="56" rx="10" fill="#fff" stroke={on ? "#16a34a" : "#cbd5e1"} strokeWidth="2.5" />
        <text x={x + w / 2 - 16} y={y + 1} fontSize="18" textAnchor="middle" dominantBaseline="central">{it.e}</text>
        {/* plain SVG text (Safari leaves HTML in a foreignObject blank inside a zoomed view) */}
        {(() => { const ls = wrapWords(it.t, Math.max(8, Math.floor((w - 34) / 6.2))); return <text x={x - 15} y={y - ((ls.length - 1) * 13) / 2} fontSize="11" fontWeight="700" fill="#1f2937" textAnchor="middle" dominantBaseline="central">{ls.map((l, li) => <tspan key={li} x={x - 15} dy={li ? 13 : 0}>{l}</tspan>)}</text>; })()}</g>; })}
    <Pill x={320} y={24}>{put.size === items.length ? "خطُّ الزمنِ مكتمل!" : "👆 اسحبْ كلَّ حدثٍ إلى سنتِه على خطِّ الزمن"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ costume: Jordanian traditional dress */
const CO_HOME: Record<string, P2> = { shmagh: [60, 120], agal: [60, 220], bisht: [60, 330], thob: [580, 120], scarf: [580, 220], belt: [580, 330] };
const CO_WHO: Record<string, "man" | "woman"> = { shmagh: "man", agal: "man", bisht: "man", thob: "woman", scarf: "woman", belt: "woman" };
const MAN: P2 = [230, 260], WOMAN: P2 = [410, 260];
function Garment({ k, s = 1 }: { k: string; s?: number }) {
  return <g transform={`scale(${s})`}>{
    k === "shmagh" ? <g><path d="M-26 -6 q26 -30 52 0 l8 30 q-34 12 -68 0z" fill="#fff" stroke="#b91c1c" strokeWidth="2" />
      {[-18, -8, 2, 12].map((x) => <path key={x} d={`M${x} -14 l6 36`} stroke="#dc2626" strokeWidth="2.5" strokeDasharray="3 3" />)}</g>
    : k === "agal" ? <g><ellipse cx="0" cy="0" rx="26" ry="8" fill="none" stroke="#111" strokeWidth="5" /><ellipse cx="0" cy="-5" rx="24" ry="7" fill="none" stroke="#222" strokeWidth="4" /></g>
    : k === "bisht" ? <g><path d="M-30 -30 l-10 70 h80 l-10 -70 q-30 -10 -60 0z" fill="#7a4a24" /><path d="M-30 -30 l-6 66 M30 -30 l6 66" stroke="#e2b04a" strokeWidth="3" /></g>
    : k === "thob" ? <g><path d="M-26 -32 l-14 72 h80 l-14 -72 q-26 -8 -52 0z" fill="#1f1f2e" /><rect x="-12" y="-28" width="24" height="40" fill="#b91c1c" />
      {[-8, 0, 8].map((x) => [-22, -12, -2, 8].map((y) => <path key={`${x}${y}`} d={`M${x - 3} ${y} l6 6 m-6 0 l6 -6`} stroke="#fde68a" strokeWidth="1.5" />))}
      <path d="M-38 36 h76" stroke="#b91c1c" strokeWidth="6" /></g>
    : k === "scarf" ? <g><path d="M-24 -4 q24 -34 48 0 l6 34 q-30 10 -60 0z" fill="#f8fafc" stroke="#cbd5e1" /><path d="M-22 -2 q22 -12 44 0" stroke="#b91c1c" strokeWidth="5" fill="none" /></g>
    : <g><rect x="-30" y="-7" width="60" height="14" rx="4" fill="#b91c1c" /><path d="M-26 0 h52" stroke="#fde68a" strokeWidth="2" strokeDasharray="4 3" /></g>}</g>;
}
function Person({ at, who, worn, t }: { at: P2; who: "man" | "woman"; worn: Set<string>; t: number }) {
  const [x, y] = at, b = Math.sin(t * 1.6) * 1.2, skin = "#e0ac7e";
  return (<g transform={`translate(${x} ${y + b})`}>
    <ellipse cx="0" cy="150" rx="60" ry="9" fill="#000" opacity=".15" />
    {/* body */}
    <path d="M-34 -40 l-16 186 h100 l-16 -186 q-34 -14 -68 0z" fill={who === "man" ? "#f8fafc" : "#3f3f5a"} stroke="#cbd5e1" />
    <rect x="-8" y="-62" width="16" height="22" fill={skin} />
    <ellipse cx="0" cy="-86" rx="26" ry="30" fill={skin} />
    <circle cx="-9" cy="-90" r="3" fill="#2b1d12" /><circle cx="9" cy="-90" r="3" fill="#2b1d12" /><path d="M-8 -72 q8 6 16 0" stroke="#7a3d1f" strokeWidth="2.5" fill="none" />
    {who === "man" ? <path d="M-18 -70 q18 26 36 0 q-4 18 -18 20 q-14 -2 -18 -20z" fill="#e5e7eb" /> : <path d="M-26 -96 q26 -34 52 0 q-6 -20 -26 -22 q-20 2 -26 22z" fill="#2b1d12" />}
    <path d="M-50 146 h20 M30 146 h20" stroke="#4b3621" strokeWidth="8" strokeLinecap="round" />
    {/* garments, worn */}
    {who === "man" && worn.has("bisht") && <g transform="translate(0 40) scale(1.7 2.4)"><Garment k="bisht" /></g>}
    {who === "man" && worn.has("shmagh") && <g transform="translate(0 -104) scale(1.25)"><Garment k="shmagh" /></g>}
    {who === "man" && worn.has("agal") && <g transform="translate(0 -110)"><Garment k="agal" /></g>}
    {who === "woman" && worn.has("thob") && <g transform="translate(0 46) scale(1.6 2.55)"><Garment k="thob" /></g>}
    {who === "woman" && worn.has("belt") && <g transform="translate(0 30) scale(1.2)"><Garment k="belt" /></g>}
    {who === "woman" && worn.has("scarf") && <g transform="translate(0 -104) scale(1.3)"><Garment k="scarf" /></g>}
  </g>);
}
function CostumeLab(a: SApi) {
  const t = useT(), warn = useWarn(a.say);
  const [worn, setWorn] = useState<Set<string>>(new Set());
  const { pos, grip, put } = useCarry(CO_HOME, (k, x, y) => {
    const onMan = near([x, y], [MAN[0], MAN[1] - 30], 110), onWoman = near([x, y], [WOMAN[0], WOMAN[1] - 30], 110);
    const want = CO_WHO[k];
    if ((want === "man" && onMan) || (want === "woman" && onWoman)) {
      const n = new Set(worn).add(k); setWorn(n); a.say(k); chime(true);
      if (["shmagh", "agal", "bisht"].every((g) => n.has(g))) a.mark("man");
      if (["thob", "scarf", "belt"].every((g) => n.has(g))) a.mark("woman");
      return [-200, -200];
    }
    if (onMan || onWoman) warn("no");
    return null;
  });
  return (<svg viewBox="0 0 640 440" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="co-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6e7c8" /><stop offset="1" stopColor="#d9b98a" /></linearGradient>
      <pattern id="co-rug" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#9f1d1d" /><path d="M0 12 l12 -12 l12 12 l-12 12z" fill="#7f1414" /><circle cx="12" cy="12" r="3" fill="#f2c14e" /></pattern></defs>
    <rect width="640" height="440" fill="url(#co-bg)" />
    <path d="M120 40 h400 v40 l-20 -10 l-20 10 l-20 -10 l-20 10 l-20 -10 l-20 10 l-20 -10 l-20 10 l-20 -10 l-20 10 l-20 -10 l-20 10 l-20 -10 l-20 10 l-20 -10 l-20 10 l-20 -10 l-20 10 l-20 -10 l-20 10z" fill="#3b2a1a" opacity=".85" />
    <rect x="130" y="404" width="380" height="30" fill="url(#co-rug)" />
    <Person at={MAN} who="man" worn={worn} t={t} /><Person at={WOMAN} who="woman" worn={worn} t={t + 1} />
    <Tx x={MAN[0]} y={428} c="#fff">الْجَدُّ</Tx><Tx x={WOMAN[0]} y={428} c="#fff">الْجَدَّةُ</Tx>
    {Object.keys(CO_HOME).filter((k) => !put.has(k)).map((k) => { const [x, y] = pos[k];
      return <g key={k} {...grip(k)}><circle cx={x} cy={y} r="40" fill="#fff" fillOpacity=".85" stroke="#b45309" strokeWidth="2.5" />
        <g transform={`translate(${x} ${y - 4})`}><Garment k={k} s={k === "bisht" || k === "thob" ? 0.55 : 0.8} /></g>
        <Tx x={x} y={y + 30} s={11} c="#7c2d12">{{ shmagh: "الشماغ", agal: "العقال", bisht: "البشت", thob: "الثوب المطرّز", scarf: "غطاء الرأس", belt: "الحزام" }[k]!}</Tx></g>; })}
    <Pill x={320} y={22}>{put.size === 6 ? "أزياءٌ شعبيّةٌ أردنيّةٌ جميلة" : "👆 ألبسِ الجدَّ والجدّةَ أزياءَهما الشعبيّة"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ farm2: rain-fed and irrigated farming */
function Farm2Lab(a: SApi) {
  const t = useT();
  const HOME: Record<string, P2> = { cloud: [120, 70], pipe: [560, 300], tractor: [80, 340] };
  const [rain, setRain] = useState(0), [water, setWater] = useState(0), [plow, setPlow] = useState(0);
  useLoop(rain > 0 && rain < 1, (dt) => setRain((v) => Math.min(1, v + dt / 3)));
  useLoop(water > 0 && water < 1, (dt) => setWater((v) => Math.min(1, v + dt / 3)));
  useEffect(() => { if (rain === 1) { a.mark("rain"); a.say("rain"); chime(true); } }, [rain === 1]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (water === 1) { a.mark("irrigate"); a.say("irrigate"); chime(true); } }, [water === 1]); // eslint-disable-line react-hooks/exhaustive-deps
  const tr = useRef<P2>(HOME.tractor), [trx, setTrx] = useState<P2>(HOME.tractor);
  const { pos, grip, put } = useCarry({ cloud: HOME.cloud, pipe: HOME.pipe }, (k, x, y) => {
    if (k === "cloud" && x > 60 && x < 280 && y < 200) { setRain(0.01); return [170, 80]; }
    if (k === "pipe" && x > 360 && x < 600 && y > 150 && y < 300) { setWater(0.01); return [470, 236]; }
    return null;
  });
  const gripT = useSvgDrags((_k, dx) => { if (plow >= 1) return; const nx = Math.max(40, Math.min(300, tr.current[0] + dx)); tr.current = [nx, HOME.tractor[1]]; setTrx(tr.current);
    const p = (nx - 40) / 260; if (p > plow) setPlow(p); if (p >= 0.98 && !a.done.has("tractor")) { a.mark("tractor"); a.say("tractor"); chime(true); } });
  return (<svg viewBox="0 0 640 400" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="f2-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ecdf4" /><stop offset="1" stopColor="#e6f5ff" /></linearGradient></defs>
    <rect width="640" height="400" fill="url(#f2-sky)" /><path d="M0 190 q160 -40 320 -10 t320 0 v220 h-640z" fill="#a8c97a" />
    {/* wheat field (rain-fed) */}
    <path d="M30 210 h270 l20 150 h-310z" fill={`rgb(${150 + plow * 20},${120 - plow * 30},${70 - plow * 20})`} />
    {Array.from({ length: 6 }, (_, r) => <path key={r} d={`M${30 - r * 3} ${220 + r * 24} h${270 + r * 7}`} stroke="#6b4a26" strokeWidth="2" strokeDasharray={plow > r / 6 ? undefined : "2 10"} opacity=".6" />)}
    {Array.from({ length: 30 }, (_, i) => { const x = 40 + (i % 10) * 27, y = 236 + Math.floor(i / 10) * 40, h = 8 + rain * 34; return <g key={i}><path d={`M${x} ${y} v${-h}`} stroke={rain >= 1 ? "#d4a017" : "#5c9a3a"} strokeWidth="3" />
      {rain > 0.6 && <ellipse cx={x} cy={y - h} rx="3.5" ry="7" fill={rain >= 1 ? "#e9b923" : "#7cb342"} />}</g>; })}
    <Tx x={165} y={380}>زراعةٌ بعليّة: قمح</Tx>
    {/* vegetable field (irrigated) */}
    <path d="M360 210 h250 l20 150 h-290z" fill="#7a5a3a" />
    {Array.from({ length: 4 }, (_, r) => <g key={r}><path d={`M${365 - r * 3} ${232 + r * 32} h${250 + r * 6}`} stroke="#5d4127" strokeWidth="6" />
      {Array.from({ length: 7 }, (_, i) => { const x = 380 + i * 34 - r * 2, y = 228 + r * 32, g = water; return <g key={i}><path d={`M${x} ${y} q-8 ${-10 * g - 4} 0 ${-16 * g - 6} q8 ${6 * g} 0 ${16 * g + 6}`} fill="#4caf50" />
        {g > 0.7 && <circle cx={x + 6} cy={y - 8} r={4 * g} fill="#e53935" />}</g>; })}</g>)}
    {water > 0 && Array.from({ length: 4 }, (_, i) => <path key={i} d={`M${400 + i * 60} 214 q${10} ${-30 - Math.sin(t * 8 + i) * 6} 24 0`} stroke="#60a5fa" strokeWidth="2.5" fill="none" strokeDasharray="3 4" opacity=".9" />)}
    <Tx x={490} y={380}>زراعةٌ مرويّة: خضراوات</Tx>
    {/* canal */}
    <rect x="612" y="180" width="28" height="220" fill="#4f9fd6" /><Tx x={612} y={170} s={12}>قناة</Tx>
    {put.has("pipe") && <path d="M626 236 H370" stroke="#374151" strokeWidth="7" />}
    {/* cloud */}
    <g {...(put.has("cloud") ? {} : grip("cloud"))} transform={`translate(${pos.cloud[0]} ${pos.cloud[1]})`}>
      <path d="M-50 10 q-6 -30 26 -30 q10 -24 40 -14 q30 -8 34 20 q20 4 12 24z" fill={rain > 0 && rain < 1 ? "#94a3b8" : "#fff"} stroke="#cbd5e1" strokeWidth="2" />
      {rain > 0 && rain < 1 && Array.from({ length: 8 }, (_, i) => { const k = (t * 1.6 + i / 8) % 1; return <path key={i} d={`M${-40 + i * 12} ${14 + k * 110} l-3 10`} stroke="#3b82f6" strokeWidth="2.5" />; })}
      {!put.has("cloud") && <Tx x={0} y={0} s={12}>غيمة</Tx>}</g>
    {/* pipe */}
    {!put.has("pipe") && <g {...grip("pipe")} transform={`translate(${pos.pipe[0]} ${pos.pipe[1]})`}><circle r="34" fill="#fff" fillOpacity=".6" /><path d="M-26 6 h40 v-16" stroke="#374151" strokeWidth="7" fill="none" /><circle cx="14" cy="-14" r="6" fill="#60a5fa" />
      <Tx x={0} y={24} s={11}>أنبوبُ الريّ</Tx></g>}
    {/* tractor */}
    <g {...gripT("t")} transform={`translate(${trx[0]} ${trx[1]})`}><rect x="-36" y="-40" width="56" height="70" fill="transparent" />
      <rect x="-26" y="-22" width="36" height="22" rx="3" fill="#c62828" /><rect x="-8" y="-38" width="18" height="18" fill="#90caf9" stroke="#c62828" strokeWidth="3" />
      <circle cx="-16" cy="4" r="14" fill="#222" /><circle cx="-16" cy="4" r="6" fill="#999" /><circle cx="12" cy="8" r="9" fill="#222" /><path d="M-42 -4 h16 M-42 4 l-6 8 M-34 4 l-6 8" stroke="#555" strokeWidth="3" /></g>
    <Pill x={320} y={22}>{!a.done.has("tractor") ? "👆 اسحبِ الجرّارَ ليحرثَ حقلَ القمح" : !a.done.has("rain") ? "👆 اسحبِ الغيمةَ فوقَ حقلِ القمح" : !a.done.has("irrigate") ? "👆 مُدَّ أنبوبَ الريِّ من القناةِ إلى الخضراوات" : "زراعةٌ بعليّةٌ ومرويّة!"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ power: light the city with clean energy */
function PowerLab(a: SApi) {
  const t = useT();
  const HOME: Record<string, P2> = { solar: [70, 330], wind: [180, 330], car: [560, 340] };
  const SPOT: Record<string, P2> = { solar: [110, 220], wind: [520, 150], car: [395, 300] };
  const { pos, grip, put } = useCarry(HOME, (k, x, y) => { if (near([x, y], SPOT[k], 60)) { a.mark(k); a.say(k); chime(true); return SPOT[k]; } return null; });
  const lit = (put.has("solar") ? 0.5 : 0) + (put.has("wind") ? 0.5 : 0);
  return (<svg viewBox="0 0 640 400" className="w-full select-none rounded-2xl">
    <defs><linearGradient id="pw-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={lit >= 1 ? "#1e3a8a" : "#334155"} /><stop offset="1" stopColor={lit >= 1 ? "#f59e0b" : "#64748b"} /></linearGradient></defs>
    <rect width="640" height="400" fill="url(#pw-sky)" />
    <circle cx="80" cy="70" r="30" fill="#fde047" /><circle cx="80" cy="70" r={42 + Math.sin(t * 2) * 3} fill="#fde047" opacity=".25" />
    {/* desert plot and ridge */}
    <path d="M0 250 q120 -30 220 0 v150 h-220z" fill="#e8c88a" /><Tx x={110} y={268} s={12}>صحراءُ مشمسة</Tx>
    <path d="M420 200 q100 -80 220 -40 v240 h-220z" fill="#7a9a5a" /><Tx x={540} y={215} s={12}>مرتفعٌ كثيرُ الرياح</Tx>
    {[0, 1, 2].map((i) => <path key={i} d={`M${440 + i * 50} ${120 + i * 10} q20 -8 40 0`} stroke="#e2e8f0" strokeWidth="2" fill="none" strokeDasharray="6 6" strokeDashoffset={-t * 30} opacity=".7" />)}
    {/* city */}
    <rect x="220" y="240" width="200" height="160" fill="#475569" />
    {[[232, 170, 40], [280, 140, 46], [334, 190, 36], [376, 160, 40]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height={240 - y + 160} fill="#334155" />
      {Array.from({ length: 12 }, (_, j) => <rect key={j} x={x + 6 + (j % 3) * (w / 3.4)} y={y + 10 + Math.floor(j / 3) * 18} width="8" height="10" fill={(j * 7 + i) % 10 < lit * 10 ? "#fde68a" : "#1e293b"} />)}</g>)}
    <path d="M220 330 h200" stroke="#94a3b8" strokeWidth="14" /><path d="M220 330 h200" stroke="#fff" strokeWidth="2" strokeDasharray="10 10" />
    <rect x="380" y="282" width="12" height="30" fill="#0f766e" /><Tx x={386} y={272} s={10} c="#fff">شاحن</Tx>
    {/* items */}
    {(["solar", "wind", "car"] as const).map((k) => { const [x, y] = pos[k], on = put.has(k);
      return <g key={k} {...(on ? {} : grip(k))} transform={`translate(${x} ${y})`}><circle r="40" fill="#fff" fillOpacity={on ? 0 : 0.7} />
        {k === "solar" ? <g>{[-36, 0].map((dx) => <g key={dx} transform={`translate(${dx} 0) skewX(-12)`}><rect x="0" y="-18" width="34" height="24" fill="#1e40af" stroke="#cbd5e1" strokeWidth="2" /><path d="M11 -18 v24 M22 -18 v24 M0 -6 h34" stroke="#93c5fd" /></g>)}<path d="M-20 6 v12 M14 6 v12" stroke="#64748b" strokeWidth="3" /></g>
          : k === "wind" ? <g><path d="M-3 40 l2 -70 h2 l2 70z" fill="#f1f5f9" /><g transform={`translate(0 -32) rotate(${on ? t * 160 : 0})`}>{[0, 120, 240].map((r) => <path key={r} transform={`rotate(${r})`} d="M0 0 q4 -16 0 -34 q-4 18 0 34z" fill="#fff" stroke="#94a3b8" />)}<circle r="3" fill="#94a3b8" /></g></g>
            : <g><path d="M-30 6 q2 -14 14 -16 l8 -10 h22 l10 10 q12 2 12 16z" fill="#0ea5e9" /><circle cx="-16" cy="8" r="6" fill="#111" /><circle cx="18" cy="8" r="6" fill="#111" /><text x="-2" y="-2" fontSize="12" textAnchor="middle">⚡</text></g>}
        {!on && <Tx x={0} y={32} s={11}>{{ solar: "ألواحٌ شمسيّة", wind: "توربينُ رياح", car: "سيّارةٌ كهربائيّة" }[k]}</Tx>}</g>; })}
    <Pill x={320} y={22}>{lit < 1 ? "👆 ضعِ الألواحَ في الصحراءِ والتوربينَ على المرتفع" : !put.has("car") ? "👆 اشحنِ السيّارةَ الكهربائيّة" : "طاقةٌ متجدّدةٌ نظيفة!"}</Pill>
  </svg>);
}

/* ------------------------------------------------------------------ reserve4: living symbols to their nature reserves */
const RS: Record<string, { at: P2; n: string; c: string }> = {
  shaumari: { at: P(36.95, 31.74), n: "محميّة الشومري", c: "#b45309" }, ajloun: { at: P(35.78, 32.36), n: "محميّة عجلون", c: "#15803d" },
  mujib: { at: P(35.6, 31.45), n: "محميّة الموجب", c: "#0369a1" }, dana: { at: P(35.62, 30.67), n: "محميّة ضانا", c: "#be123c" },
};
const RS_ITEM: Record<string, { to: string; n: string }> = { oryx: { to: "shaumari", n: "المها العربيّ" }, oak: { to: "ajloun", n: "شجرة البلّوط" }, ibex: { to: "mujib", n: "الوعل النوبيّ" }, finch: { to: "dana", n: "العصفور الورديّ" } };
const RS_HOME: Record<string, P2> = { oryx: [628, 110], oak: [628, 200], ibex: [628, 290], finch: [628, 380] };
function Critter({ k }: { k: string }) {
  if (k === "oryx") return <g><path d="M-18 -2 q0 -12 14 -12 h18 q8 0 8 10 v8 h-40z" fill="#f8fafc" stroke="#94a3b8" /><path d="M-14 6 v14 M-6 6 v14 M6 6 v14 M14 6 v14" stroke="#5b4636" strokeWidth="2.5" />
    <path d="M18 -10 q8 -2 10 6 l-6 2z" fill="#f8fafc" stroke="#94a3b8" /><path d="M22 -10 l8 -22 M24 -9 l10 -21" stroke="#3f3a36" strokeWidth="2" /><path d="M22 -4 h6" stroke="#3f3a36" strokeWidth="2" /></g>;
  if (k === "ibex") return <g><path d="M-18 -2 q0 -12 14 -12 h18 q8 0 8 10 v8 h-40z" fill="#c8a27a" /><path d="M-14 6 v14 M-6 6 v14 M6 6 v14 M14 6 v14" stroke="#6b4a26" strokeWidth="2.5" />
    <path d="M18 -10 q8 -2 10 6 l-6 2z" fill="#c8a27a" /><path d="M22 -10 q-14 -26 -24 -6" stroke="#5b4636" strokeWidth="3" fill="none" /><path d="M26 0 q2 6 -2 8" stroke="#5b4636" strokeWidth="2" fill="none" /></g>;
  if (k === "oak") return <g><rect x="-4" y="0" width="8" height="22" fill="#6b4a26" /><circle cx="0" cy="-10" r="18" fill="#3f7d2c" /><circle cx="-12" cy="-2" r="11" fill="#4d9134" /><circle cx="12" cy="-2" r="11" fill="#4d9134" /></g>;
  return <g><ellipse cx="0" cy="2" rx="14" ry="10" fill="#9a7b6a" /><circle cx="11" cy="-6" r="8" fill="#e11d48" /><ellipse cx="2" cy="-2" rx="10" ry="6" fill="#f43f5e" /><path d="M18 -6 l6 1 l-6 2z" fill="#444" /><circle cx="13" cy="-8" r="1.5" fill="#111" /><path d="M-14 4 l-8 4" stroke="#7a5a4a" strokeWidth="3" /></g>;
}
function Reserve4Lab(a: SApi) {
  const t = useT(), warn = useWarn(a.say);
  const { pos, grip, put } = useCarry(RS_HOME, (k, x, y) => {
    const hit = Object.keys(RS).find((r) => near([x, y], RS[r].at, 40));
    if (hit === RS_ITEM[k].to) { a.say(k); a.mark(k); chime(true); return RS[hit].at; }
    if (hit) warn("no");
    return null;
  });
  return (<svg viewBox="0 0 700 500" className="w-full select-none rounded-2xl">
    <JordanMap id="rs" />
    {Object.keys(RS).map((r) => { const { at, n, c } = RS[r]; return <g key={r}><circle cx={at[0]} cy={at[1]} r="26" fill={c} opacity=".18" stroke={c} strokeWidth="2" strokeDasharray="5 4" strokeDashoffset={-t * 10} />
      <Tx x={at[0] + (r === "shaumari" ? 0 : -78)} y={at[1] + (r === "shaumari" ? 38 : 0)} s={12} c={c}>{n}</Tx></g>; })}
    {Object.keys(RS_ITEM).map((k) => { const [x, y] = pos[k], on = put.has(k);
      return <g key={k} {...(on ? {} : grip(k))}><circle cx={x} cy={y} r={on ? 22 : 34} fill="#fff" stroke="#64748b" strokeWidth="2.5" />
        <g transform={`translate(${x} ${y - (on ? 0 : 4)}) scale(${on ? 0.7 : 1})`}><Critter k={k} /></g>{!on && <Tx x={x} y={y + 26} s={10}>{RS_ITEM[k].n}</Tx>}</g>; })}
    <Pill x={300} y={24}>{put.size === 4 ? "المحميّاتُ تحمي رموزَ الحياةِ البرّيّة" : "👆 اسحبْ كلَّ كائنٍ إلى المحميّةِ التي تحميه"}</Pill>
  </svg>);
}

export const G4T1_SOCIAL: Record<string, (a: SApi) => ReactNode> = {
  ancient: (a) => <AncientLab {...a} />, tline: (a) => <TlineLab {...a} />, costume: (a) => <CostumeLab {...a} />,
  farm2: (a) => <Farm2Lab {...a} />, power: (a) => <PowerLab {...a} />, reserve4: (a) => <Reserve4Lab {...a} />,
};

/** words split into lines of at most n letters, for SVG text */
function wrapWords(s: string, n: number): string[] {
  const out: string[] = []; let cur = "";
  for (const w of s.split(/\s+/)) { if (cur && (cur + " " + w).length > n) { out.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; }
  if (cur) out.push(cur);
  return out.slice(0, 4);
}
