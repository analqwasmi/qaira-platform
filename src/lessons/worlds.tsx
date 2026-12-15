"use client";
/* Scene backdrops for the lesson videos: each lesson gets a world that fits its topic (space, sea, desert, forest, town, farm,
 * mountains in winter, mosque courtyard, science lab, classroom, ancient city, night town), drawn in layers with soft light and
 * slow motion (waves, drifting clouds, birds, twinkling stars, moving cars, bubbling flasks). Inside one video the camera pans a
 * little and the light shifts from shot to shot, so no two shots look the same. */
import type { ReactNode } from "react";

export type WorldName = "space" | "sea" | "desert" | "forest" | "town" | "farm" | "winter" | "mosque" | "lab" | "class" | "ancient" | "night";
const ALL: WorldName[] = ["space", "sea", "desert", "forest", "town", "farm", "winter", "mosque", "lab", "class", "ancient", "night"];

/* topic words (Arabic and English) → world; the first rule that matches the video's title and narration wins */
const RULES: [RegExp, WorldName][] = [
  [/كوكب|كواكب|الشمسيّة|الشمسية|الفضاء|القمر|نجم|مدار|planet|solar|space|moon|star|astronaut/i, "space"],
  [/بحر|البحر|سمك|أسماك|مرجان|العقبة|مياه|نهر|بحيرة|محيط|غوّاص|لؤلؤ|sea|ocean|fish|river|lake|water|boat|sail|beach/i, "sea"],
  [/صحراء|صحراو|إبل|ناقة|وادي رم|كثبان|البتراء|الأنباط|desert|camel|dune|petra/i, "desert"],
  [/شتاء|ثلج|مطر|برد|جبال|جبل|طقس|غيوم|snow|winter|rain|weather|mountain|cold/i, "winter"],
  [/مسجد|صلاة|الصلاة|وضوء|القرآن|سورة|الحديث|النبيّ|النبي|رمضان|الحجّ|الحج|العيد|(^|\s)عيد|الصحابة|mosque|eid|ramadan/i, "mosque"],
  [/مزرعة|حقل|قمح|زراعة|فلّاح|فلاح|بقرة|دجاج|خراف|حصاد|farm|cow|chicken|harvest|sheep|goat/i, "farm"],
  [/غابة|شجر|أشجار|نبات|نباتات|زهرة|أزهار|طائر|طيور|حيوان|حيوانات|عجلون|forest|tree|plant|flower|bird|animal|wild|nest|jungle/i, "forest"],
  [/تاريخ|حضارة|حضارات|آثار|أثريّة|قلعة|جرش|الماضي|متحف|قديم|history|museum|ancient|castle|coin|past|roman|colosseum/i, "ancient"],
  [/مختبر|تجربة|مادّة|المادة|مغناطيس|كهرباء|دارة|ضوء|طاقة|قوّة|قوة|جسم|عضو|أعضاء|الرئة|القلب|lab|experiment|magnet|electric|energy|force|light/i, "lab"],
  [/مدينة|المدينة|شارع|سوق|مدرسة|حيّ|وطني|عمّان|عمان|الأردنّ|مواصلات|سيّارة|حافلة|town|city|street|market|shop|bus|car|train|transport|place/i, "town"],
  [/(^|\s)(ال)?ليل|نوم|حلم|night|sleep|dream/i, "night"],
];
export function pickWorld(text: string, seed = 0): WorldName {
  for (const [re, w] of RULES) if (re.test(text)) return w;
  let h = seed; for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return (["class", "town", "forest", "farm", "sea", "night"] as WorldName[])[h % 6];
}
/** a small number from the lesson text, to pick between variants of the same world */
export const textSeed = (text: string) => { let h = 7; for (const ch of text) h = (h * 33 + ch.charCodeAt(0)) >>> 0; return h; };
export const isWorld = (w?: string): w is WorldName => !!w && (ALL as string[]).includes(w);

/* ---------- shared pieces ---------- */
const rnd = (i: number, s: number) => { const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };
const Sky = ({ id, a, b, c }: { id: string; a: string; b: string; c?: string }) => (<>
  <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} />{c && <stop offset=".6" stopColor={c} />}<stop offset="1" stopColor={b} /></linearGradient></defs>
  <rect x="-60" width="520" height="225" fill={`url(#${id})`} />
</>);
const Clouds = ({ o = 0.9, y = 0, tint = "#fff" }: { o?: number; y?: number; tint?: string }) => (<>
  {[{ y: 26, s: 1, d: 70, off: -10 }, { y: 50, s: 0.7, d: 95, off: -40 }, { y: 16, s: 0.55, d: 120, off: -80 }].map((c, i) => (
    <g key={i} className="kv-cloud" style={{ animationDuration: `${c.d}s`, animationDelay: `${c.off}s` }}>
      <g transform={`translate(0 ${c.y + y}) scale(${c.s})`} fill={tint} opacity={o}>
        <ellipse cx="40" cy="12" rx="34" ry="11" /><ellipse cx="60" cy="4" rx="22" ry="13" /><ellipse cx="82" cy="12" rx="22" ry="9" /><ellipse cx="58" cy="15" rx="40" ry="7" opacity=".6" />
      </g>
    </g>))}
</>);
const Birds = ({ c = "#2b3440", y = 40 }: { c?: string; y?: number }) => (
  <g className="kv-w-birds" fill="none" stroke={c} strokeWidth="1.3" strokeLinecap="round">
    {[[0, 0], [14, 6], [26, -3], [40, 8]].map(([x, yy], i) => <path key={i} className="kv-w-flap" style={{ animationDelay: `${i * 0.2}s` }} d={`M${x} ${y + yy} q4 -4 8 0 q4 -4 8 0`} />)}
  </g>);
const SunDisc = ({ x, y, r = 16, c = "#ffe08a" }: { x: number; y: number; r?: number; c?: string }) => (<>
  <defs><radialGradient id={`wsun${x}${y}`}><stop offset="0" stopColor="#fff8dc" /><stop offset=".5" stopColor={c} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient></defs>
  <circle cx={x} cy={y} r={r * 3} fill={`url(#wsun${x}${y})`} opacity=".55" /><circle cx={x} cy={y} r={r} fill={c} /><circle cx={x - r * 0.25} cy={y - r * 0.25} r={r * 0.55} fill="#fffbe8" opacity=".7" />
</>);
/* ---------- the worlds ---------- */
function Space() {
  return (<>
    <rect x="-60" width="520" height="225" fill="#050816" />
    <defs>
      <radialGradient id="wneb" cx=".7" cy=".3" r=".6"><stop offset="0" stopColor="#5b3aa8" stopOpacity=".55" /><stop offset="1" stopColor="#050816" stopOpacity="0" /></radialGradient>
      <radialGradient id="wneb2" cx=".2" cy=".8" r=".5"><stop offset="0" stopColor="#0f6b8f" stopOpacity=".45" /><stop offset="1" stopColor="#050816" stopOpacity="0" /></radialGradient>
      <radialGradient id="wplan" cx=".35" cy=".35" r=".8"><stop offset="0" stopColor="#9cc9ff" /><stop offset=".45" stopColor="#2f6fd1" /><stop offset="1" stopColor="#0a1a3d" /></radialGradient>
      <radialGradient id="wmoon" cx=".35" cy=".35" r=".8"><stop offset="0" stopColor="#f2f0ea" /><stop offset=".6" stopColor="#a9a59c" /><stop offset="1" stopColor="#3b3833" /></radialGradient>
    </defs>
    <rect x="-60" width="520" height="225" fill="url(#wneb)" /><rect x="-60" width="520" height="225" fill="url(#wneb2)" />
    {Array.from({ length: 110 }, (_, i) => <circle key={i} className={i % 4 ? undefined : "kv-twinkle"} style={{ animationDelay: `${(i % 7) * 0.4}s` }}
      cx={rnd(i, 1) * 520 - 60} cy={rnd(i, 2) * 225} r={i % 9 ? 0.6 : 1.3} fill="#fff" opacity={0.4 + (i % 5) * 0.12} />)}
    <g className="kv-w-float"><circle cx="352" cy="176" r="58" fill="url(#wplan)" />
      <path d="M310 160 q20 -12 36 -2 q10 8 24 2 q8 14 -10 20 q-22 6 -34 -4z M330 200 q16 -6 28 4 q-8 10 -22 6z" fill="#4c8f3e" opacity=".85" />
      <ellipse cx="352" cy="176" rx="58" ry="58" fill="none" stroke="#9cd2ff" strokeOpacity=".35" strokeWidth="3" /></g>
    <g className="kv-w-orbit" style={{ transformOrigin: "352px 176px" }}><circle cx="268" cy="150" r="9" fill="url(#wmoon)" /></g>
    <g className="kv-w-comet"><line x1="0" y1="0" x2="-40" y2="-14" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity=".7" /><circle r="1.8" fill="#fff" /></g>
  </>);
}
function Sea() {
  return (<>
    <Sky id="wsea-sky" a="#5fb3ea" c="#a9dcf5" b="#f3e3c3" />
    <SunDisc x={320} y={58} r={15} />
    <Clouds o={0.85} />
    <path d="M-60 120 L60 104 L120 112 L200 98 L260 110 L330 102 L460 116 L460 130 L-60 130Z" fill="#9a8a7a" opacity=".55" />
    <defs><linearGradient id="wwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a8fc9" /><stop offset=".5" stopColor="#1670a8" /><stop offset="1" stopColor="#0d4f7c" /></linearGradient></defs>
    <rect x="-60" y="124" width="520" height="101" fill="url(#wwater)" />
    <path d="M300 126 L340 126 L330 190 L310 190Z" fill="#fff6c8" opacity=".25" />
    {[0, 1, 2, 3].map((i) => <g key={i} className="kv-w-wave" style={{ animationDuration: `${7 + i * 2}s`, animationDelay: `${-i}s` }}>
      <path d={`M-80 ${140 + i * 20} ${"q 20 -5 40 0 ".repeat(14)}`} fill="none" stroke="#bfe8ff" strokeOpacity={0.55 - i * 0.1} strokeWidth="1.4" /></g>)}
    <g className="kv-w-boat"><path d="M0 0 L34 0 L28 9 L6 9Z" fill="#7a4b2a" /><path d="M16 0 L16 -30 L32 -4Z" fill="#fff" /><path d="M15 0 L15 -24 L3 -3Z" fill="#f3f3f3" /></g>
    <Birds c="#22313f" y={44} />
  </>);
}
function Desert() {
  return (<>
    <Sky id="wdes-sky" a="#f39b5b" c="#f7c98a" b="#fbe3b8" />
    <SunDisc x={300} y={78} r={20} c="#ffd27a" />
    <path d="M-60 120 L-20 70 L10 72 L30 50 L60 56 L80 118Z" fill="#b5603a" /><path d="M-20 70 L10 72 L30 50 L40 120 L-30 120Z" fill="#8e4527" opacity=".55" />
    <path d="M340 125 L360 76 L390 70 L400 52 L430 60 L460 124Z" fill="#a9552f" /><path d="M400 52 L430 60 L460 124 L410 124Z" fill="#7d3a1f" opacity=".5" />
    <path d="M-60 140 Q40 110 140 132 T340 122 T460 132 L460 225 L-60 225Z" fill="#e4a366" />
    <path d="M-60 168 Q60 142 180 162 T460 154 L460 225 L-60 225Z" fill="#d38b4e" />
    <path d="M-60 196 Q100 176 240 192 T460 186 L460 225 L-60 225Z" fill="#c27a3f" />
    <path d="M-60 168 Q60 142 180 162" fill="none" stroke="#f6c38f" strokeWidth="1.5" opacity=".6" />
    <g className="kv-w-walk"><g transform="translate(0 150) scale(.9)" fill="#4a2b18">
      <path d="M0 0 q6 -12 14 -10 q4 -10 12 -2 q8 -4 10 4 l6 -6 q4 2 2 6 l-6 6 l0 14 l-3 0 l-1 -12 l-14 0 l-1 12 l-3 0 l0 -12 l-8 0 l-1 12 l-3 0z" /></g></g>
    <rect x="-60" y="120" width="520" height="30" fill="#fff3d6" opacity=".12" className="kv-w-shimmer" />
  </>);
}
function Forest() {
  return (<>
    <Sky id="wfor-sky" a="#7cc2e8" c="#bfe3f2" b="#e9f5e0" />
    <Clouds o={0.8} />
    <defs><linearGradient id="wbeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff9d6" stopOpacity=".55" /><stop offset="1" stopColor="#fff9d6" stopOpacity="0" /></linearGradient></defs>
    {[[-40, "#5d8f6c"], [40, "#4f8560"], [120, "#5a9068"], [200, "#4a7d5a"], [280, "#55896a"], [360, "#4c8060"]].map(([x, c], i) =>
      <path key={i} d={`M${x} 140 l30 -70 l30 70z`} fill={c as string} opacity=".55" />)}
    {[-50, 10, 70, 130, 190, 250, 310, 370, 430].map((x, i) => <g key={i} transform={`translate(${x} ${150 - (i % 3) * 6})`}>
      <rect x="-3" y="10" width="6" height="40" fill="#5a3b24" />
      <ellipse cx="0" cy="0" rx={24 + (i % 2) * 6} ry={30} fill={i % 2 ? "#2f7a3e" : "#3b8c46"} /><ellipse cx="-8" cy="-8" rx="12" ry="14" fill="#5aa95a" opacity=".55" /></g>)}
    <path d="M150 0 L190 0 L260 225 L200 225Z" fill="url(#wbeam)" className="kv-w-beam" />
    <rect x="-60" y="186" width="520" height="40" fill="#3f7d38" /><rect x="-60" y="186" width="520" height="6" fill="#5c9c46" />
    {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${i * 20 - 50} 200 l3 -10 l3 10`} fill="#6fb04f" />)}
    <Birds y={36} />
  </>);
}
function Town() {
  return (<>
    <Sky id="wtown-sky" a="#79bde9" c="#b9def3" b="#f2ecdf" />
    <SunDisc x={60} y={46} r={13} />
    <Clouds o={0.85} />
    <path d="M-60 140 Q40 96 140 120 T340 106 T460 120 L460 160 L-60 160Z" fill="#c9b89c" />
    {Array.from({ length: 22 }, (_, i) => { const x = i * 24 - 60, h = 18 + ((i * 7) % 4) * 8, y = 128 - ((i * 13) % 3) * 8;
      return <g key={i}><rect x={x} y={y - h} width="22" height={h + 30} fill={["#eadfcc", "#e2d4bc", "#f1e8d8", "#d8c8ac"][i % 4]} stroke="#b7a588" strokeWidth=".6" />
        {[0, 1].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={x + 4 + c * 9} y={y - h + 5 + r * 9} width="5" height="5" fill="#6b8fb0" opacity=".7" />))}</g>; })}
    <rect x="-60" y="168" width="520" height="57" fill="#555b63" />
    <rect x="-60" y="164" width="520" height="5" fill="#bcb6ac" />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={i * 40 - 50} y="195" width="20" height="2.5" fill="#f2f2f2" opacity=".8" />)}
    <g className="kv-w-car"><rect x="0" y="176" width="34" height="11" rx="3" fill="#d94b3d" /><rect x="7" y="169" width="18" height="9" rx="3" fill="#d94b3d" /><rect x="9" y="171" width="14" height="5" fill="#bfe3ff" />
      <circle cx="8" cy="188" r="3.5" fill="#222" /><circle cx="26" cy="188" r="3.5" fill="#222" /></g>
    <g className="kv-w-car2"><rect x="0" y="202" width="38" height="12" rx="3" fill="#f2c230" /><rect x="8" y="195" width="20" height="9" rx="3" fill="#f2c230" /><circle cx="9" cy="215" r="3.5" fill="#222" /><circle cx="29" cy="215" r="3.5" fill="#222" /></g>
    {[30, 170, 330].map((x) => <g key={x}><rect x={x} y="140" width="3" height="26" fill="#5c4a3a" /><circle cx={x + 1.5} cy="138" r="10" fill="#4f9a4f" /></g>)}
  </>);
}
function Farm() {
  return (<>
    <Sky id="wfarm-sky" a="#6fb9ea" c="#b3dcf2" b="#fdf3d8" />
    <SunDisc x={330} y={50} r={16} />
    <Clouds o={0.9} />
    <path d="M-60 132 Q60 104 180 124 T460 116 L460 225 L-60 225Z" fill="#9cc65a" />
    <path d="M-60 160 Q80 140 220 156 T460 150 L460 225 L-60 225Z" fill="#d9b44a" />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${i * 34 - 60} 225 L${200 + (i - 8) * 6} 150`} stroke="#c49b33" strokeWidth="2" opacity=".55" />)}
    <g transform="translate(60 102)"><rect x="0" y="12" width="46" height="32" fill="#b23a2e" /><path d="M-4 14 L23 -6 L50 14Z" fill="#7d241c" /><rect x="17" y="24" width="12" height="20" fill="#f3e7d0" /><path d="M17 24 l12 20 M29 24 l-12 20" stroke="#b23a2e" strokeWidth="1.5" /></g>
    <g transform="translate(300 120)" className="kv-w-sway"><rect x="-2" y="0" width="4" height="26" fill="#6b4a2e" /><circle cx="0" cy="-6" r="16" fill="#4c9a3f" /><circle cx="-6" cy="-10" r="3" fill="#e2462f" /><circle cx="6" cy="-2" r="3" fill="#e2462f" /></g>
    <Birds y={52} />
  </>);
}
function Winter() {
  return (<>
    <Sky id="wwin-sky" a="#8fa6bd" c="#c4d2df" b="#eef3f7" />
    <path d="M-60 130 L20 60 L70 100 L130 40 L200 110 L260 70 L330 120 L390 56 L460 118 L460 160 L-60 160Z" fill="#7e8fa3" />
    <path d="M20 60 L34 74 L26 72 L14 80Z M130 40 L148 58 L136 56 L120 66Z M390 56 L408 74 L396 72 L380 82Z" fill="#fff" />
    <path d="M-60 150 Q80 124 220 146 T460 140 L460 225 L-60 225Z" fill="#eef4fa" />
    <path d="M-60 180 Q100 164 260 178 T460 172 L460 225 L-60 225Z" fill="#dfe9f3" />
    {[40, 110, 280, 350].map((x, i) => <g key={x} transform={`translate(${x} ${156 + (i % 2) * 8})`}><path d="M0 -34 L14 0 L-14 0Z" fill="#2f5d4a" /><path d="M0 -34 L8 -14 L-8 -14Z" fill="#fff" opacity=".85" /><rect x="-2" y="0" width="4" height="8" fill="#5a3b24" /></g>)}
    <Clouds o={0.75} tint="#f4f7fa" />
    {Array.from({ length: 60 }, (_, i) => <circle key={i} className="kv-w-snow" style={{ animationDuration: `${6 + (i % 5)}s`, animationDelay: `${-(i * 0.37) % 8}s` }}
      cx={(i * 47.3) % 520 - 60} cy="-6" r={0.8 + (i % 3) * 0.5} fill="#fff" opacity=".9" />)}
  </>);
}
function Mosque({ v = 0 }: { v?: number }) {
  if (v % 2) return (<>  {/* daytime courtyard: white stone, green dome, palms */}
    <Sky id="wmosd-sky" a="#6fb6e8" c="#b8dcf2" b="#f6ecd6" />
    <SunDisc x={340} y={44} r={14} />
    <Clouds o={0.85} />
    <defs><linearGradient id="wdome" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2f8f74" /><stop offset=".45" stopColor="#5cc0a0" /><stop offset="1" stopColor="#1f6b56" /></linearGradient>
      <linearGradient id="wstone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f6efe2" /><stop offset="1" stopColor="#ddd0b8" /></linearGradient></defs>
    <rect x="120" y="108" width="170" height="82" fill="url(#wstone)" /><path d="M150 108 a55 55 0 0 1 110 0z" fill="url(#wdome)" /><rect x="203" y="44" width="4" height="12" fill="#c9a24a" /><path d="M205 40 a5 5 0 1 0 3 8 a4 4 0 1 1 -3 -8z" fill="#c9a24a" />
    {[96, 300].map((x) => <g key={x}><rect x={x} y="56" width="14" height="134" fill="url(#wstone)" /><rect x={x - 3} y="92" width="20" height="5" fill="#cdbf9f" /><path d={`M${x} 56 l7 -18 l7 18z`} fill="#2f8f74" /></g>)}
    {[140, 170, 200, 230, 260].map((x) => <path key={x} d={`M${x} 190 v-30 a10 10 0 0 1 20 0 v30z`} fill="#6b5a44" opacity=".75" />)}
    {[30, 370].map((x, i) => <g key={x} className="kv-w-sway" transform={`translate(${x} 190)`}><path d="M0 0 q-3 -40 4 -78" stroke="#7a5a3a" strokeWidth="5" fill="none" />
      {[-60, -20, 20, 60, 100, 140].map((a) => <path key={a} d="M4 -78 q18 -8 30 6 q-16 -2 -30 -4z" fill={i ? "#3f8f3a" : "#4a9c42"} transform={`rotate(${a} 4 -78)`} />)}</g>)}
    <rect x="-60" y="190" width="520" height="35" fill="#efe4cc" />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={i * 40 - 60} y="190" width="20" height="35" fill="#e2d3b2" />)}
    <Birds y={36} />
  </>);
  return (<>
    <Sky id="wmos-sky" a="#3f5aa6" c="#e28b7a" b="#f9d7a1" />
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 61) % 460} cy={(i * 23) % 70} r=".7" fill="#fff" opacity=".6" />)}
    <path d="M330 30 a12 12 0 1 0 8 20 a10 10 0 1 1 -8 -20z" fill="#fff4c2" />
    <g fill="#2b2140">
      <rect x="120" y="110" width="170" height="80" /><path d="M150 110 a55 55 0 0 1 110 0z" /><rect x="203" y="44" width="4" height="12" />
      <rect x="96" y="60" width="14" height="130" /><path d="M96 60 l7 -16 l7 16z" /><rect x="300" y="60" width="14" height="130" /><path d="M300 60 l7 -16 l7 16z" />
    </g>
    {[140, 170, 200, 230, 260].map((x) => <path key={x} d={`M${x} 190 v-30 a10 10 0 0 1 20 0 v30z`} fill="#f7c873" opacity=".85" className="kv-w-glow" />)}
    <rect x="-60" y="190" width="520" height="35" fill="#e7d3b0" />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={i * 40 - 60} y="190" width="20" height="35" fill="#dcc49b" />)}
    {[20, 380].map((x) => <g key={x} className="kv-w-sway" style={{ transformOrigin: `${x}px 60px` }}><line x1={x} y1="0" x2={x} y2="60" stroke="#6b4a2e" /><path d={`M${x - 7} 60 h14 l-3 18 h-8z`} fill="#f2b54a" /><circle cx={x} cy="68" r="3" fill="#fff1b8" className="kv-w-glow" /></g>)}
  </>);
}
function Lab() {
  return (<>
    <defs><linearGradient id="wlab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfeef0" /><stop offset="1" stopColor="#b9d4d8" /></linearGradient></defs>
    <rect x="-60" width="520" height="225" fill="url(#wlab)" />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 44 - 60} y="0" width="1" height="160" fill="#a9c4c8" />)}
    <rect x="300" y="20" width="110" height="70" rx="4" fill="#cfe7f5" stroke="#8aa9b3" strokeWidth="3" /><path d="M300 55 h110 M355 20 v70" stroke="#8aa9b3" strokeWidth="2" />
    <rect x="20" y="40" width="160" height="6" fill="#8b6b4a" /><rect x="20" y="86" width="160" height="6" fill="#8b6b4a" />
    {[[30, "#4fb3a9"], [56, "#e8a23b"], [82, "#7b6cd9"], [110, "#e05a6a"], [138, "#58a6e8"], [160, "#5cc9a7"]].map(([x, c], i) =>
      <g key={i}><rect x={x as number} y={i % 2 ? 62 : 20} width="14" height={i % 2 ? 24 : 20} rx="3" fill={c as string} opacity=".85" /><rect x={(x as number) + 3} y={(i % 2 ? 58 : 16)} width="8" height="5" fill="#ddd" /></g>)}
    <rect x="-60" y="160" width="520" height="12" fill="#5d6b73" /><rect x="-60" y="172" width="520" height="53" fill="#8d9ba3" />
    <g transform="translate(250 160)"><path d="M-6 -40 h12 v14 l14 26 h-40 l14 -26z" fill="#e6f4f6" stroke="#9ab" strokeWidth="1.5" /><path d="M-15 -8 h30 l5 8 h-40z" fill="#5cc9a7" />
      {[0, 1, 2].map((i) => <circle key={i} className="kv-w-bubble" style={{ animationDelay: `${i * 0.7}s` }} cx={-4 + i * 4} cy="-10" r="2" fill="#bff3e2" />)}</g>
    <g transform="translate(330 160)"><rect x="-4" y="-50" width="8" height="50" rx="4" fill="#e6f4f6" stroke="#9ab" strokeWidth="1.5" /><rect x="-3" y="-22" width="6" height="21" rx="3" fill="#f0a23b" /></g>
  </>);
}
function Classroom() {
  return (<>
    <rect x="-60" width="520" height="225" fill="#f4ead8" />
    <rect x="-60" y="0" width="520" height="12" fill="#e8dcc4" />
    <rect x="60" y="28" width="280" height="110" rx="6" fill="#2f5d4a" stroke="#8a6a44" strokeWidth="6" />
    <path d="M90 60 q20 -10 40 0 t40 0 M90 84 h120 M90 104 h80" stroke="#e8f1ea" strokeWidth="2.5" fill="none" opacity=".6" strokeLinecap="round" />
    <rect x="70" y="136" width="260" height="5" fill="#8a6a44" /><rect x="250" y="131" width="14" height="5" fill="#fff" />
    <rect x="-50" y="30" width="80" height="80" fill="#cde9f7" stroke="#d9c8a6" strokeWidth="5" /><path d="M-10 30 v80 M-50 70 h80" stroke="#d9c8a6" strokeWidth="3" />
    <rect x="370" y="30" width="80" height="80" fill="#cde9f7" stroke="#d9c8a6" strokeWidth="5" /><path d="M410 30 v80 M370 70 h80" stroke="#d9c8a6" strokeWidth="3" />
    <g className="kv-cloud" style={{ animationDuration: "60s" }}><ellipse cx="0" cy="50" rx="14" ry="5" fill="#fff" /></g>
    <rect x="-60" y="166" width="520" height="59" fill="#c99d6b" />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={i * 40 - 60} y="166" width="1.5" height="59" fill="#b38654" />)}
    {[-30, 120, 270].map((x) => <g key={x}><rect x={x} y="176" width="90" height="10" rx="2" fill="#e4b77a" /><rect x={x + 6} y="186" width="5" height="30" fill="#7b5b3a" /><rect x={x + 79} y="186" width="5" height="30" fill="#7b5b3a" /></g>)}
    <g transform="translate(360 140)"><circle r="12" fill="#3f7fc1" /><path d="M-8 -4 q6 -6 10 2 q4 4 6 -2" stroke="#6bb36b" strokeWidth="4" fill="none" /><rect x="-1.5" y="12" width="3" height="16" fill="#7b5b3a" /></g>
  </>);
}
function Ancient() {
  return (<>
    <Sky id="wanc-sky" a="#86b9de" c="#cfe0e8" b="#f2e4c6" />
    <SunDisc x={340} y={50} r={14} />
    <Clouds o={0.8} />
    <path d="M-60 150 Q80 130 220 146 T460 140 L460 225 L-60 225Z" fill="#d9c49b" />
    <rect x="40" y="96" width="250" height="10" fill="#d7c29a" /><rect x="34" y="88" width="262" height="9" fill="#cdb68b" />
    {[50, 90, 130, 170, 210, 250].map((x, i) => <g key={x}>
      <rect x={x} y="106" width="16" height={i === 2 ? 30 : 64} fill="#e6d3ad" /><rect x={x + 3} y="106" width="2" height={i === 2 ? 30 : 64} fill="#c9b289" /><rect x={x + 10} y="106" width="2" height={i === 2 ? 30 : 64} fill="#c9b289" />
      <rect x={x - 3} y="168" width="22" height="6" fill="#cdb68b" /></g>)}
    <path d="M140 136 l10 -4 l6 6 l-8 4z M150 176 l14 -2 l4 6 l-16 2z" fill="#cdb68b" />
    <path d="M330 170 L330 120 a18 18 0 0 1 36 0 L366 170" fill="none" stroke="#d7c29a" strokeWidth="9" />
    <rect x="-60" y="178" width="520" height="47" fill="#cbb487" />
    {Array.from({ length: 18 }, (_, i) => <rect key={i} x={i * 30 - 60} y={180 + (i % 3) * 14} width="26" height="10" rx="2" fill="#d8c39a" opacity=".7" />)}
    <Birds y={40} />
  </>);
}
function NightTown() {
  return (<>
    <Sky id="wnight-sky" a="#0d1b3d" c="#22305e" b="#3a4878" />
    {Array.from({ length: 70 }, (_, i) => <circle key={i} className={i % 3 ? undefined : "kv-twinkle"} style={{ animationDelay: `${(i % 6) * 0.5}s` }} cx={rnd(i, 3) * 520 - 60} cy={rnd(i, 4) * 120} r={i % 8 ? 0.7 : 1.4} fill="#fff" />)}
    <circle cx="330" cy="46" r="20" fill="#f6efd1" /><circle cx="322" cy="40" r="4" fill="#e3dab8" /><circle cx="338" cy="52" r="3" fill="#e3dab8" />
    <circle cx="330" cy="46" r="40" fill="#f6efd1" opacity=".1" />
    <path d="M-60 150 Q60 118 180 138 T460 128 L460 225 L-60 225Z" fill="#1d2a4f" />
    {Array.from({ length: 18 }, (_, i) => { const x = i * 30 - 60, h = 24 + ((i * 11) % 4) * 9;
      return <g key={i}><rect x={x} y={160 - h} width="26" height={h + 65} fill={i % 2 ? "#26355f" : "#2d3c69"} />
        {[0, 1, 2].map((r) => <rect key={r} x={x + 5 + (r % 2) * 10} y={166 - h + r * 10} width="6" height="5" fill="#ffd77a" opacity={(i + r) % 3 ? 0.85 : 0.15} className={(i + r) % 4 ? undefined : "kv-w-glow"} />)}</g>; })}
    <rect x="-60" y="200" width="520" height="25" fill="#141d38" />
  </>);
}
const DRAW: Record<WorldName, (p: { v?: number }) => ReactNode> = {
  space: Space, sea: Sea, desert: Desert, forest: Forest, town: Town, farm: Farm, winter: Winter, mosque: Mosque, lab: Lab, class: Classroom, ancient: Ancient, night: NightTown,
};
/* light by shot: morning, noon, golden hour, soft overcast */
const LIGHT = [null, { c: "#ffd9a0", o: 0.12 }, { c: "#ff9e6b", o: 0.14 }, { c: "#b9d2ff", o: 0.1 }, { c: "#fff1c9", o: 0.1 }];

/** The world behind a video shot. `shot` pans the camera and changes the light, so consecutive shots differ. */
export function World({ name, shot = 0, v = 0 }: { name: WorldName; shot?: number; v?: number }) {
  const D = DRAW[name];
  const pan = ((shot * 23) % 60) - 30, zoom = 1 + (shot % 3) * 0.04, l = name === "space" || name === "night" ? null : LIGHT[shot % LIGHT.length];
  return (
    <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
      <g className="kv-w-cam" style={{ transform: `translateX(${pan}px) scale(${zoom})`, transformOrigin: "200px 140px" }}><D v={v} /></g>
      {l && <rect width="400" height="225" fill={l.c} opacity={l.o} />}
      <defs><radialGradient id="wvig" cx=".5" cy=".45" r=".75"><stop offset=".55" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".22" /></radialGradient></defs>
      <rect width="400" height="225" fill="url(#wvig)" />
    </svg>
  );
}
