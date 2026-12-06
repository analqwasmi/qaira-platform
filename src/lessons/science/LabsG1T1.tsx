"use client";
/* Grade 1 science virtual labs (term 1), all played by hand: the child taps and drags the things in the scene.
 *   alike      four children: tap the head, the hands and the legs (everyone has them), then the hair (it differs)
 *   needs      drag water, food, fresh air and a home to the child
 *   wash       rub the floury "germs" off the hands with water only, then with soap and water
 *   parts      build a plant by dragging its roots, stem, leaves, flower and fruit onto it
 *   light      water two plants, hide one under a box, drag the Sun across the sky for a week, then lift the box
 *   body       tap the head, the torso and the limbs of a rabbit
 *   feed       drag grass to the cow and meat to the lion; take the rabbit home to its burrow
 *   habitat    drag each animal to the place where it lives
 *   chain      build a food chain: grass, grasshopper, frog, snake, eagle
 * Every line they say comes from the lesson JSON (msgs). */
import { useRef, useState, type ReactNode } from "react";
import { type Api, useLoop, Stage } from "./kit";
import { LabRoom, Plate } from "./props";
import { Outdoor, Child, Glass } from "./props2";
import { Camel, Cow, Lion, Rabbit, PolarBear, Monkey, Fish, Grasshopper, Frog, Snake, Eagle, Grass, Plant, Hands } from "./props3";
import { useSvgDrag, useSvgDrags } from "../Viewer";
import { chime } from "../speak";

const useT = () => { const [t, setT] = useState(0); useLoop(true, (dt) => setT((x) => x + dt)); return t; };
const Hint = ({ x, y, children, c = "#1f2937" }: { x: number; y: number; children: string; c?: string }) => (
  <text x={x} y={y} fontSize="15" fontWeight="700" fill={c} textAnchor="middle" style={{ paintOrder: "stroke", stroke: "#ffffffcc", strokeWidth: 4 }}>{children}</text>
);

/** Something the child can pick up and drop on a target. Returns its position while it is held. */
function useCarry(home: Record<string, [number, number]>, drop: (k: string, x: number, y: number) => boolean) {
  const [pos, setPos] = useState<Record<string, [number, number]>>(home), [held, setHeld] = useState<string | null>(null);
  const cur = useRef(pos); cur.current = pos;
  const grip = useSvgDrags((k, dx, dy) => { setHeld(k); setPos((p) => ({ ...p, [k]: [p[k][0] + dx, p[k][1] + dy] })); },
    (k) => { setHeld(null); const [x, y] = cur.current[k]; if (!drop(k, x, y)) setPos((p) => ({ ...p, [k]: home[k] })); });
  return { pos, held, grip, setPos };
}

/* ------------------------------------------------------------------ alike: we are alike and we differ */
const KIDS = [
  { x: 110, shirt: "#e76f51", hair: "#2b1d12", hc: "شعرٌ أسود" }, { x: 240, shirt: "#2a9d8f", hair: "#d9a441", hc: "شعرٌ أشقر" },
  { x: 370, shirt: "#8e5ac8", hair: "#8a4b22", hc: "شعرٌ بنّيّ" }, { x: 500, shirt: "#f4a261", hair: "#5a3218", hc: "شعرٌ مجعّد" },
];
function AlikeLab({ say, mark, done }: Api) {
  const [on, setOn] = useState<string | null>(null);
  const tap = (k: string) => { setOn(k); mark(k); say(k); chime(true); };
  const glow = (k: string) => (on === k ? 1 : 0);
  return (<>
    <Stage h={320}>
      <Outdoor w={600} h={320} horizon={210} id="alk" />
      {KIDS.map((c, i) => { const s = 1.05, y = 300; return (<g key={i}>
        <Child x={c.x} y={y} s={s} shirt={c.shirt} hair={c.hair} t={i} />
        <circle cx={c.x} cy={y - 130 * s} r={26} fill="#ffd166" opacity={glow("head") * 0.35} onClick={() => tap("head")} style={{ cursor: "pointer" }} />
        <circle cx={c.x - 23 * s} cy={y - 63 * s} r={13} fill="#ffd166" opacity={glow("hands") * 0.5} onClick={() => tap("hands")} style={{ cursor: "pointer" }} />
        <circle cx={c.x + 23 * s} cy={y - 63 * s} r={13} fill="#ffd166" opacity={glow("hands") * 0.5} onClick={() => tap("hands")} style={{ cursor: "pointer" }} />
        <rect x={c.x - 16} y={y - 56 * s} width={32} height={54 * s} rx="8" fill="#ffd166" opacity={glow("legs") * 0.4} onClick={() => tap("legs")} style={{ cursor: "pointer" }} />
        <path d={`M${c.x - 22} ${y - 135 * s} q4 -24 22 -22 q20 0 20 20`} stroke="transparent" strokeWidth="16" fill="none" onClick={() => tap("diff")} style={{ cursor: "pointer" }} />
        {(on === "diff" || done.has("diff")) && <g><rect x={c.x - 54} y={y - 180 * s - 15} width="108" height="30" rx="15" fill="#0b1226" fillOpacity=".78" />
          <text x={c.x} y={y - 180 * s + 1} fill="#fff" fontSize="14" fontWeight="700" textAnchor="middle" dominantBaseline="central">{c.hc}</text></g>}
      </g>); })}
      {on && on !== "diff" && <Plate x={300} y={28}>{on === "head" ? "لكلٍّ منّا رأس" : on === "hands" ? "لكلٍّ منّا يدان" : "لكلٍّ منّا رجلان"}</Plate>}
      {!on && <Hint x={300} y={26}>👆 المسْ رأسَ أيِّ طفل، ثمّ يدَيه، ثمّ رجلَيه، ثمّ شعرَه</Hint>}
    </Stage>
  </>);
}

/* ------------------------------------------------------------------ needs: what I need to live */
const NEED_HOME: Record<string, [number, number]> = { water: [70, 120], food: [70, 230], air: [530, 120], home: [530, 230] };
function NeedsLab({ say, mark, done }: Api) {
  const t = useT();
  const { pos, held, grip } = useCarry(NEED_HOME, (k, x, y) => {
    if (Math.hypot(x - 300, y - 200) > 110) return false;
    mark(k); say(k); chime(true); return false; // the thing goes back to its shelf; the child keeps it in the meter
  });
  const got = ["water", "food", "air", "home"].filter((k) => done.has(k)).length;
  const g = { water: grip("water"), food: grip("food"), air: grip("air"), home: grip("home") };
  return (<>
    <Stage h={320}>
      <LabRoom h={320} bench={290} id="nds" />
      <Child x={300} y={290} s={1.2} t={t} mood={got >= 4 ? "happy" : got >= 2 ? "calm" : "sad"} shirt="#3a86ff" />
      <g transform="translate(300 34)"><rect x="-90" y="-10" width="180" height="20" rx="10" fill="#e2e8f0" stroke="#94a3b8" />
        <rect x="-90" y="-10" width={45 * got} height="20" rx="10" fill={got >= 4 ? "#22c55e" : "#f59e0b"} style={{ transition: "width .4s" }} />
        <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1f2937">{got}/4</text></g>
      <g {...g.water} opacity={held && held !== "water" ? 0.6 : 1}><circle cx={pos.water[0]} cy={pos.water[1]} r="40" fill="transparent" />
        <Glass x={pos.water[0] - 22} y={pos.water[1] - 30} w={44} h={60} id="ndw"><rect x="-10" y="18" width="70" height="60" fill="#7cc4f2" opacity=".85" /></Glass><Hint x={pos.water[0]} y={pos.water[1] + 50}>الماء</Hint></g>
      <g {...g.food}><circle cx={pos.food[0]} cy={pos.food[1]} r="40" fill="transparent" />
        <ellipse cx={pos.food[0]} cy={pos.food[1] + 10} rx="38" ry="12" fill="#f1f1ee" stroke="#cbd5e1" /><circle cx={pos.food[0] - 14} cy={pos.food[1] + 2} r="10" fill="#e23d3d" />
        <path d={`M${pos.food[0]} ${pos.food[1] + 8} q10 -22 22 -4z`} fill="#4caf50" /><rect x={pos.food[0] - 4} y={pos.food[1] - 6} width="16" height="12" rx="4" fill="#f2c26b" /><Hint x={pos.food[0]} y={pos.food[1] + 42}>الغذاء</Hint></g>
      <g {...g.air}><circle cx={pos.air[0]} cy={pos.air[1]} r="40" fill="transparent" />
        <rect x={pos.air[0] - 30} y={pos.air[1] - 32} width="60" height="56" rx="4" fill="#bfe6ff" stroke="#8a6a46" strokeWidth="5" />
        {[0, 1, 2].map((i) => <path key={i} d={`M${pos.air[0] - 20} ${pos.air[1] - 14 + i * 12} q10 ${-6 + Math.sin(t * 3 + i) * 4} 20 0 t20 0`} stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />)}<Hint x={pos.air[0]} y={pos.air[1] + 46}>الهواء</Hint></g>
      <g {...g.home}><circle cx={pos.home[0]} cy={pos.home[1]} r="40" fill="transparent" />
        <path d={`M${pos.home[0] - 30} ${pos.home[1] - 4} l30 -28 l30 28z`} fill="#c0392b" /><rect x={pos.home[0] - 24} y={pos.home[1] - 4} width="48" height="36" fill="#f5e6c8" stroke="#a37b4c" />
        <rect x={pos.home[0] - 6} y={pos.home[1] + 12} width="12" height="20" fill="#8a5a32" /><rect x={pos.home[0] + 8} y={pos.home[1] + 2} width="10" height="10" fill="#9fd3ff" /><Hint x={pos.home[0]} y={pos.home[1] + 50}>المسكن</Hint></g>
      {!got && <Hint x={300} y={68}>👆 اسحبْ ما يحتاجُه الطفلُ إليه</Hint>}
    </Stage>
  </>);
}

/* ------------------------------------------------------------------ wash: why we wash our hands with soap */
type Germ = { x: number; y: number; stuck: boolean };
const GERMS: Germ[] = Array.from({ length: 70 }, (_, i) => ({ x: -205 + ((i * 53) % 410), y: -10 + ((i * 37) % 120) - 50, stuck: i % 5 !== 0 }));
function WashLab({ say, mark }: Api) {
  const [tool, setTool] = useState<"water" | "soap" | null>(null), [left, setLeft] = useState<Germ[]>(GERMS), [bub, setBub] = useState<[number, number][]>([]);
  const said = useRef<Set<string>>(new Set()), leftRef = useRef<Germ[]>(GERMS);
  const rub = useSvgDrag((_dx, _dy, x, y) => {
    if (!tool) return;
    const hx = x - 300, hy = y - 170;
    const g = leftRef.current;
    let n = g.filter((p) => Math.hypot(p.x - hx, p.y - hy) > 34 || (tool === "water" && p.stuck));
    const loose = n.filter((p) => !p.stuck).length;  // water only rinses the loose germs; most of them gone is enough
    if (tool === "water" && loose <= 4 && !said.current.has("water")) { said.current.add("water"); mark("water"); say("water"); }
    if (tool === "soap" && n.length <= 10) { n = []; if (!said.current.has("soap")) { said.current.add("soap"); mark("soap"); say("soap"); chime(true); } }
    if (n.length !== g.length) { leftRef.current = n; setLeft(n); }
    if (tool === "soap") setBub((b) => [...b.slice(-40), [hx + (Math.random() - 0.5) * 30, hy + (Math.random() - 0.5) * 30]]);
  });
  const pick = (k: "water" | "soap") => { setTool(k); if (k === "soap") return; leftRef.current = GERMS; setLeft(GERMS); setBub([]); };
  return (<>
    <Stage h={320}>
      <defs><linearGradient id="wsbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9f3fb" /><stop offset="1" stopColor="#cfe0ee" /></linearGradient></defs>
      <rect width="600" height="320" fill="url(#wsbg)" />
      {[...Array(8)].map((_, i) => <rect key={i} x={i * 80} y="0" width="78" height="320" fill="#fff" opacity=".18" />)}
      <g {...rub}><rect x="60" y="40" width="480" height="260" fill="transparent" />
        <Hands x={300} y={170} s={1} id="wsh">
          {left.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="5" fill="#fffef6" stroke="#e5dcc6" strokeWidth=".8" />)}
          {bub.map(([x, y], i) => <circle key={`b${i}`} cx={x} cy={y} r={6 + (i % 4) * 2} fill="#fff" fillOpacity=".55" stroke="#bfe3ff" />)}
        </Hands>
      </g>
      {tool === "water" && [...Array(6)].map((_, i) => <path key={i} d={`M${240 + i * 24} 0 v40`} stroke="#7cc4f2" strokeWidth="3" opacity=".7" strokeDasharray="6 8" />)}
      <Hint x={300} y={312}>{tool ? "👆 افركْ يديك بإصبعك" : "اختر: الماءُ وحدَه، أم الماءُ والصابون"}</Hint>
      <g onClick={() => pick("water")} style={{ cursor: "pointer" }}><circle cx="50" cy="60" r="34" fill={tool === "water" ? "#dbeafe" : "#fff"} stroke="#3b82f6" strokeWidth="3" />
        <path d="M50 38 q14 18 0 34 q-14 -16 0 -34z" fill="#3b82f6" /><Hint x={50} y={112}>الماء</Hint></g>
      <g onClick={() => pick("soap")} style={{ cursor: "pointer" }}><circle cx="550" cy="60" r="34" fill={tool === "soap" ? "#fce7f3" : "#fff"} stroke="#ec4899" strokeWidth="3" />
        <rect x="530" y="48" width="40" height="24" rx="10" fill="#f9a8d4" /><circle cx="560" cy="44" r="6" fill="#fff" stroke="#f9a8d4" /><Hint x={550} y={112}>الصابون</Hint></g>
    </Stage>
  </>);
}

/* ------------------------------------------------------------------ parts: build a plant */
const PARTS = ["roots", "stem", "leaves", "flower", "fruit"] as const;
const PART_T: Record<string, string> = { roots: "الجذور", stem: "الساق", leaves: "الأوراق", flower: "الزهرة", fruit: "الثمرة" };
const PART_HOME: Record<string, [number, number]> = { roots: [70, 70], stem: [70, 150], leaves: [70, 230], flower: [530, 90], fruit: [530, 200] };
function PartsLab({ say, mark, done }: Api) {
  const [show, setShow] = useState<string[]>([]), [hl, setHl] = useState<string | null>(null);
  const { pos, grip } = useCarry(PART_HOME, (k, x, y) => {
    if (Math.abs(x - 300) > 110 || y < 40) return false;
    const need = PARTS.indexOf(k as (typeof PARTS)[number]), first = PARTS.findIndex((p) => !show.includes(p));
    if (need !== first) { say("order"); chime(false); return false; }
    setShow((s) => [...s, k]); setHl(k); mark(k); say(k); chime(true); return true;
  });
  const g = Object.fromEntries(PARTS.map((k) => [k, grip(k)]));
  return (<>
    <Stage h={320}>
      <defs><linearGradient id="ptsoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5a32" /><stop offset="1" stopColor="#5a3818" /></linearGradient></defs>
      <rect width="600" height="320" fill="#eaf6ff" /><rect y="230" width="600" height="90" fill="url(#ptsoil)" />
      {[...Array(30)].map((_, i) => <circle key={i} cx={(i * 47) % 600} cy={240 + ((i * 29) % 70)} r={1.5 + (i % 3)} fill="#3d2410" opacity=".4" />)}
      <Plant x={300} y={232} s={1.15} id="ptp" show={show} hl={hl} />
      {PARTS.filter((k) => !show.includes(k)).map((k) => { const [x, y] = pos[k]; return (
        <g key={k} {...g[k]}><rect x={x - 48} y={y - 30} width="96" height="60" rx="14" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
          <g transform={`translate(${x} ${y + (k === "roots" ? -6 : k === "stem" ? 26 : k === "leaves" ? 46 : k === "flower" ? 124 : 70)}) scale(.36)`} pointerEvents="none">
            <Plant x={0} y={0} id={`pi${k}`} show={[k]} /></g>
          <text x={x} y={y + 24} fontSize="13" textAnchor="middle" fontWeight="700" fill="#334155">{PART_T[k]}</text></g>); })}
      {show.length === 0 && <Hint x={300} y={30}>👆 ابنِ النبتة: اسحبِ الجذورَ أوّلاً إلى التربة</Hint>}
      {done.has("fruit") && <Hint x={300} y={30} c="#15803d">اكتملتِ النبتة! 🌱</Hint>}
    </Stage>
  </>);
}

/* ------------------------------------------------------------------ light: plants need light and water */
function LightLab({ say, mark, done }: Api) {
  const t = useT();
  const [water, setWater] = useState<[number, number]>([0, 0]), [days, setDays] = useState(0), [p, setP] = useState(0), [box, setBox] = useState<[number, number]>([420, 228]);
  const [can, setCan] = useState<[number, number]>([60, 210]), waterRef = useRef<[number, number]>([0, 0]);
  const wet = water[0] > 1 && water[1] > 1, open = Math.hypot(box[0] - 420, box[1] - 228) > 80;
  const canDrag = useSvgDrag((dx, dy) => { setCan(([x, y]) => [x + dx, y + dy]);
    const [cx, cy] = can, over: number = cy < 200 && cy > 60 ? (Math.abs(cx - 190) < 60 ? 0 : Math.abs(cx - 410) < 60 ? 1 : -1) : -1;
    if (over === 0 || over === 1) { const w = waterRef.current, n: [number, number] = [w[0], w[1]]; n[over] = Math.min(3, n[over] + 0.05);
      if (n[0] > 1 && n[1] > 1 && !(w[0] > 1 && w[1] > 1)) { mark("water"); say("water"); }
      waterRef.current = n; setWater(n); }
  }, () => setCan([60, 210]));
  const sunDrag = useSvgDrag((dx) => { if (!wet) return; setP((v) => { let n = v + dx / 420; if (n > 1) { n = 0; setDays((d) => Math.min(3, d + 1)); } return Math.max(0, n); }); });
  const boxDrag = useSvgDrag((dx, dy) => { if (days < 3 && !open) return; setBox(([x, y]) => [x + dx, y + dy]); },
    () => { if (days >= 3 && Math.hypot(box[0] - 420, box[1] - 228) > 80 && !done.has("dark")) { mark("light"); mark("dark"); say("dark"); } });
  const grow = Math.min(1, 0.45 + days * 0.15);
  const sx = 90 + p * 420, sy = 120 - Math.sin(p * Math.PI) * 90;
  return (<>
    <Stage h={320}>
      <defs><linearGradient id="lgsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8cc8f0" /><stop offset="1" stopColor="#e6f4fd" /></linearGradient></defs>
      <rect width="600" height="320" fill="url(#lgsky)" /><rect y="262" width="600" height="58" fill="#b98a5a" /><rect y="262" width="600" height="6" fill="#d9aa75" />
      <g {...sunDrag}><circle cx={sx} cy={sy} r="40" fill="transparent" /><circle cx={sx} cy={sy} r="24" fill="#ffd23f" /><circle cx={sx} cy={sy} r="32" fill="#ffd23f" opacity={0.25 + Math.sin(t * 3) * 0.08} /></g>
      <text x="530" y="30" fontSize="15" textAnchor="middle" fontWeight="700" fill="#1f2937">اليوم {days}/٣</text>
      {[190, 410].map((x, i) => (<g key={i}>
        <Plant x={x} y={230} s={0.9} h={grow} id={`lg${i}`} show={["stem", "leaves"]} wilt={i === 1 ? Math.min(1, days / 3) : water[0] < 1 ? 0.3 : 0} />
        <path d={`M${x - 40} 226 h80 l-10 38 h-60z`} fill="#c0643a" /><rect x={x - 44} y="222" width="88" height="10" rx="3" fill="#d9774a" />
        <ellipse cx={x} cy="228" rx="38" ry="5" fill={water[i] > 1 ? "#4a2e14" : "#7a5230"} />
      </g>))}
      <g {...boxDrag}><rect x={box[0] - 62} y={box[1] - 150} width="124" height="152" rx="4" fill="#c9a26b" stroke="#8a6a3e" strokeWidth="2" /><path d={`M${box[0] - 62} ${box[1] - 150} l20 -16 h84 l20 16`} fill="#b8915a" />
        <text x={box[0]} y={box[1] - 70} fontSize="14" textAnchor="middle" fill="#5a4022" fontWeight="700">صندوق مُظلم</text></g>
      <g {...canDrag} transform={`rotate(${water[0] + water[1] > 0 && can[1] < 200 ? -25 : 0} ${can[0]} ${can[1]})`}>
        <rect x={can[0] - 26} y={can[1] - 18} width="52" height="40" rx="8" fill="#2e8bc0" /><path d={`M${can[0] + 24} ${can[1] - 8} l34 -18 l4 6 l-34 20z`} fill="#2e8bc0" />
        <path d={`M${can[0] - 26} ${can[1] - 10} q-16 10 0 24`} stroke="#2e8bc0" strokeWidth="5" fill="none" /></g>
      <Hint x={300} y={300}>{!wet ? "👆 اسقِ النبتتين بإبريق الماء" : days < 3 ? "👆 اسحبِ الشمسَ عبرَ السماء لتمرَّ الأيّام" : open ? "قارنْ بين النبتتين" : "👆 ارفعِ الصندوقَ عن النبتة"}</Hint>
    </Stage>
  </>);
}

/* ------------------------------------------------------------------ body: the parts of an animal's body */
function BodyLab({ say, mark }: Api) {
  const [hl, setHl] = useState<string | null>(null);
  const tap = (k: string) => { setHl(k); mark(k); say(k); chime(true); };
  return (<>
    <Stage h={320}>
      <Outdoor w={600} h={320} horizon={200} id="bdy" />
      <Rabbit x={260} y={290} s={2.6} id="bdr" hl={hl} />
      <circle cx={260 + 30 * 2.6} cy={290 - 75 * 2.6} r="62" fill="transparent" onClick={() => tap("head")} style={{ cursor: "pointer" }} />
      <ellipse cx={260 - 4 * 2.6} cy={290 - 34 * 2.6} rx="78" ry="64" fill="transparent" onClick={() => tap("torso")} style={{ cursor: "pointer" }} />
      <rect x={260 - 45 * 2.6} y={290 - 16 * 2.6} width={80 * 2.6} height={18 * 2.6} fill="transparent" onClick={() => tap("limbs")} style={{ cursor: "pointer" }} />
      {hl && <Plate x={480} y={60}>{hl === "head" ? "الرأس" : hl === "torso" ? "الجذع" : "الأطراف"}</Plate>}
      {!hl && <Hint x={470} y={60}>👆 المسْ أجزاءَ جسمِ الأرنب</Hint>}
    </Stage>
  </>);
}

/* ------------------------------------------------------------------ feed: herbivores, carnivores and a shelter */
const FOOD_HOME: Record<string, [number, number]> = { grass: [250, 60], meat: [340, 60], bunny: [300, 260] };
function FeedLab({ say, mark, done }: Api) {
  const t = useT();
  const [ate, setAte] = useState<string[]>([]), [no, setNo] = useState<string | null>(null);
  const { pos, grip } = useCarry(FOOD_HOME, (k, x, y) => {
    const cow = Math.hypot(x - 130, y - 210) < 80, lion = Math.hypot(x - 480, y - 210) < 80, hole = Math.hypot(x - 520, y - 290) < 60 || (k === "bunny" && x > 440 && y > 230);
    if (k === "grass" && cow) { setAte((a) => [...a, k]); mark("herb"); say("herb"); chime(true); return true; }
    if (k === "meat" && lion) { setAte((a) => [...a, k]); mark("carn"); say("carn"); chime(true); return true; }
    if (k === "bunny" && hole) { setAte((a) => [...a, k]); mark("shelter"); say("shelter"); chime(true); return true; }
    if (cow || lion) { setNo(k); say(k === "grass" ? "no-grass" : "no-meat"); chime(false); setTimeout(() => setNo(null), 700); }
    return false;
  });
  const g = { grass: grip("grass"), meat: grip("meat"), bunny: grip("bunny") };
  return (<>
    <Stage h={320}>
      <Outdoor w={600} h={320} horizon={180} id="fed" />
      <path d="M470 300 q50 -40 110 0z" fill="#6b4a2a" /><ellipse cx="525" cy="296" rx="26" ry="14" fill="#2a1a0c" />
      <Cow x={130} y={250} s={0.95} id="fdc" t={ate.includes("grass") ? t : 0} />
      <Lion x={480} y={250} s={0.95} dir={-1} id="fdl" />
      {no && <text x={no === "grass" ? 480 : 130} y="120" fontSize="34" textAnchor="middle">✋</text>}
      {!ate.includes("grass") && <g {...g.grass}><circle cx={pos.grass[0]} cy={pos.grass[1]} r="34" fill="transparent" /><Grass x={pos.grass[0]} y={pos.grass[1] + 18} s={0.9} id="fdg" t={t} /><Hint x={pos.grass[0]} y={pos.grass[1] + 38}>عشب</Hint></g>}
      {!ate.includes("meat") && <g {...g.meat}><circle cx={pos.meat[0]} cy={pos.meat[1]} r="34" fill="transparent" />
        <path d={`M${pos.meat[0] - 26} ${pos.meat[1]} q6 -20 30 -16 q22 6 18 22 q-8 16 -30 12 q-22 -4 -18 -18z`} fill="#c0392b" /><path d={`M${pos.meat[0] - 10} ${pos.meat[1] - 4} q10 -6 20 0`} stroke="#f5d0c5" strokeWidth="3" fill="none" />
        <Hint x={pos.meat[0]} y={pos.meat[1] + 38}>لحم</Hint></g>}
      {!ate.includes("bunny") ? <g {...g.bunny}><circle cx={pos.bunny[0]} cy={pos.bunny[1] - 20} r="34" fill="transparent" /><Rabbit x={pos.bunny[0]} y={pos.bunny[1]} s={0.6} id="fdb" /></g>
        : <text x="525" y="268" fontSize="13" textAnchor="middle" fontWeight="700" fill="#fff">في الجُحر</text>}
      {!done.has("herb") && !done.has("carn") && <Hint x={300} y={120}>👆 أطعمْ كلَّ حيوانٍ طعامَه، ثمّ خُذِ الأرنبَ إلى جُحره</Hint>}
    </Stage>
  </>);
}

/* ------------------------------------------------------------------ habitat: where each animal lives */
const ZONES = [
  { k: "desert", x: 0, t: "الصحراء", a: "#f2d49b", b: "#d9a95c" }, { k: "polar", x: 150, t: "المنطقة القطبيّة", a: "#eaf4fb", b: "#cfe3f1" },
  { k: "forest", x: 300, t: "الغابة", a: "#7cc36a", b: "#2f6b2a" }, { k: "water", x: 450, t: "البيئة المائيّة", a: "#6cc4f0", b: "#1f6fa8" },
];
const BEAST_HOME: Record<string, [number, number]> = { camel: [120, 300], bear: [250, 300], monkey: [350, 300], fish: [480, 300] };
const BEAST_ZONE: Record<string, string> = { camel: "desert", bear: "polar", monkey: "forest", fish: "water" };
function HabitatLab({ say, mark }: Api) {
  const t = useT();
  const [home, setHome] = useState<Record<string, [number, number]>>({});
  const { pos, grip } = useCarry(BEAST_HOME, (k, x, y) => {
    const z = ZONES.find((zz) => x > zz.x && x < zz.x + 150 && y < 230);
    if (!z) return false;
    if (z.k !== BEAST_ZONE[k]) { say(`no-${k}`); chime(false); return false; }
    setHome((h) => ({ ...h, [k]: [z.x + 75, 190] })); mark(z.k); say(z.k); chime(true); return true;
  });
  const g = { camel: grip("camel"), bear: grip("bear"), monkey: grip("monkey"), fish: grip("fish") };
  const draw = (k: string, x: number, y: number, s: number) => k === "camel" ? <Camel x={x} y={y} s={s * 0.5} id="hbc" t={t} /> : k === "bear" ? <PolarBear x={x} y={y} s={s * 0.45} id="hbb" />
    : k === "monkey" ? <Monkey x={x} y={y} s={s * 0.8} id="hbm" /> : <Fish x={x} y={y - 20} s={s * 0.7} id="hbf" t={t} />;
  return (<>
    <Stage h={340}>
      {ZONES.map((z) => <g key={z.k}><defs><linearGradient id={`hz-${z.k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={z.a} /><stop offset="1" stopColor={z.b} /></linearGradient></defs>
        <rect x={z.x} y="0" width="150" height="235" fill={`url(#hz-${z.k})`} />
        {z.k === "desert" && <><path d="M0 200 q40 -30 80 -6 q40 -24 70 0 v41 h-150z" fill="#e2b56a" /><circle cx="118" cy="40" r="16" fill="#ffd23f" /></>}
        {z.k === "polar" && <><path d="M150 205 q40 -18 80 0 q40 -14 70 0 v30 h-150z" fill="#fff" />{[...Array(12)].map((_, i) => <circle key={i} cx={160 + ((i * 37) % 130)} cy={((t * 30 + i * 41) % 200)} r="2.4" fill="#fff" />)}</>}
        {z.k === "forest" && [320, 360, 400, 435].map((x, i) => <g key={i}><rect x={x - 4} y={120 + (i % 2) * 20} width="8" height="110" fill="#5a3a1e" /><circle cx={x} cy={110 + (i % 2) * 20} r="30" fill={i % 2 ? "#2f7d32" : "#3f9a3a"} /></g>)}
        {z.k === "water" && [...Array(6)].map((_, i) => <path key={i} d={`M${460 + i * 22} 230 q6 -${20 + (i % 3) * 10} 0 -${40 + (i % 3) * 14}`} stroke="#2f8f5a" strokeWidth="4" fill="none" />)}
        <rect x={z.x + 10} y="8" width="130" height="26" rx="13" fill="#ffffffd9" /><text x={z.x + 75} y="26" fontSize="14" fontWeight="700" textAnchor="middle" fill="#1f2937">{z.t}</text>
      </g>)}
      <rect y="235" width="600" height="105" fill="#f6efe2" />
      {Object.entries(home).map(([k, [x, y]]) => <g key={k}>{draw(k, x, y, 1)}</g>)}
      {Object.keys(BEAST_HOME).filter((k) => !home[k]).map((k) => <g key={k} {...g[k as keyof typeof g]}><circle cx={pos[k][0]} cy={pos[k][1] - 30} r="44" fill="transparent" />{draw(k, pos[k][0], pos[k][1], 1)}</g>)}
      {!Object.keys(home).length && <Hint x={300} y={258}>👆 اسحبْ كلَّ حيوانٍ إلى البيئةِ التي يعيشُ فيها</Hint>}
    </Stage>
  </>);
}

/* ------------------------------------------------------------------ chain: a food chain */
const CHAIN = ["grass", "hopper", "frog", "snake", "eagle"] as const;
const CHAIN_T: Record<string, string> = { grass: "عشب", hopper: "جرادة", frog: "ضفدع", snake: "أفعى", eagle: "صقر" };
const CHAIN_HOME: Record<string, [number, number]> = { eagle: [80, 290], frog: [200, 290], grass: [320, 290], snake: [430, 290], hopper: [530, 290] };
function ChainLab({ say, mark }: Api) {
  const t = useT();
  const [built, setBuilt] = useState<string[]>([]);
  const slot = (i: number): [number, number] => [530 - i * 115, 150];  // right to left, as Arabic reads
  const { pos, grip } = useCarry(CHAIN_HOME, (k, x, y) => {
    const i = built.length, [sx, sy] = slot(i);
    if (Math.hypot(x - sx, y - sy) > 70) return false;
    if (CHAIN[i] !== k) { say("order"); chime(false); return false; }
    const n = [...built, k]; setBuilt(n); say(k); chime(true); if (n.length === CHAIN.length) mark("chain"); return true;
  });
  const g = Object.fromEntries(CHAIN.map((k) => [k, grip(k)]));
  const draw = (k: string, x: number, y: number) => k === "grass" ? <Grass x={x} y={y + 20} id="chg" t={t} /> : k === "hopper" ? <Grasshopper x={x} y={y + 14} s={0.9} id="chh" />
    : k === "frog" ? <Frog x={x} y={y + 22} s={0.9} id="chf" /> : k === "snake" ? <Snake x={x} y={y + 24} s={0.75} id="chs" t={t} /> : <Eagle x={x} y={y + 26} s={0.75} id="che" />;
  return (<>
    <Stage h={340}>
      <Outdoor w={600} h={340} horizon={220} id="chn" />
      {CHAIN.map((_, i) => { const [x, y] = slot(i); return (<g key={i}>
        <rect x={x - 50} y={y - 50} width="100" height="96" rx="16" fill={built[i] ? "#ffffffcc" : "#ffffff66"} stroke={i === built.length ? "#2f80ed" : "#94a3b8"} strokeWidth={i === built.length ? 3 : 2} strokeDasharray={built[i] ? "0" : "6 5"} />
        {built[i] && <>{draw(built[i], x, y)}<text x={x} y={y + 40} fontSize="13" textAnchor="middle" fontWeight="700" fill="#1f2937">{CHAIN_T[built[i]]}</text></>}
        {i < CHAIN.length - 1 && <path d={`M${x - 52} ${y} h-10 m6 -6 l-6 6 l6 6`} stroke="#c2410c" strokeWidth="3" fill="none" />}
      </g>); })}
      {CHAIN.filter((k) => !built.includes(k)).map((k) => <g key={k} {...g[k]}><circle cx={pos[k][0]} cy={pos[k][1] - 10} r="38" fill="transparent" />{draw(k, pos[k][0], pos[k][1] - 20)}
        <text x={pos[k][0]} y={pos[k][1] + 22} fontSize="13" textAnchor="middle" fontWeight="700" fill="#1f2937">{CHAIN_T[k]}</text></g>)}
      <Hint x={300} y={30}>{built.length === CHAIN.length ? "سلسلةٌ غذائيّةٌ كاملة!" : "👆 اسحبْ الكائناتِ بالترتيب: من يأكلُ مَن؟"}</Hint>
    </Stage>
  </>);
}

export const G1T1_LABS: Record<string, (a: Api) => ReactNode> = {
  alike: (a) => <AlikeLab {...a} />, needs: (a) => <NeedsLab {...a} />, wash: (a) => <WashLab {...a} />,
  parts: (a) => <PartsLab {...a} />, light: (a) => <LightLab {...a} />, body: (a) => <BodyLab {...a} />, feed: (a) => <FeedLab {...a} />,
  habitat: (a) => <HabitatLab {...a} />, chain: (a) => <ChainLab {...a} />,
};
