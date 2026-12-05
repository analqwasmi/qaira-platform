"use client";
/* Grade 3 science virtual labs (term 2): particles of the three states, weighing with gram masses, separating mixtures,
 * the landforms of the Earth, how a fossil forms, the senses that warn of danger, and a safe street.
 * Every line they say comes from the lesson JSON (msgs), like the Grade 1 and 2 labs, and is shown as a caption. */
import { useRef, useState, type ReactNode } from "react";
import { type Api, useLoop, Btn, Stage } from "./kit";
import { LabRoom, Floor, Magnet, Plate } from "./props";
import { Relief } from "../social/mapfx";
import { Apple, TennisBall, Brass, Balance, Glass, Bowl, Outdoor, Child, Car, Bike, TrafficLight, Dino, Pot, Burner } from "./props2";

/* ------------------------------------------------------------------ particles: solid, liquid, gas */
type St = "solid" | "liquid" | "gas";
function ParticlesLab({ say, mark }: Api) {
  const [st, setSt] = useState<St | null>(null), [jar, setJar] = useState<"tall" | "wide">("tall"), [t, setT] = useState(0);
  useLoop(true, (dt) => setT((x) => x + dt));
  const pick = (s: St) => { setSt(s); setJar("tall"); mark(s); say(s); };
  const pour = () => { if (!st) return; const j = jar === "tall" ? "wide" : "tall"; setJar(j); mark("pour"); say(`pour-${st}`); };
  // container: tall (x 200..320) or wide (x 140..460), bottom y 290
  const box = jar === "tall" ? { x: 210, w: 120, top: 60 } : { x: 130, w: 300, top: 170 };
  const dots: ReactNode[] = [];
  if (st === "solid") {
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++)
      dots.push(<circle key={`${r}-${c}`} cx={box.x + box.w / 2 - 54 + c * 36 + 2 * Math.sin(t * 20 + r + c)} cy={290 - 18 - r * 36 + 2 * Math.cos(t * 18 + c)} r="16" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="2" />);
  } else if (st === "liquid") {
    const per = Math.floor(box.w / 34), n = 16;
    for (let i = 0; i < n; i++) { const r = Math.floor(i / per), c = i % per;
      dots.push(<circle key={i} cx={box.x + 18 + c * 34 + 6 * Math.sin(t * 3 + i)} cy={290 - 18 - r * 32 + 4 * Math.cos(t * 2.5 + i * 1.7)} r="15" fill="#38bdf8" stroke="#0369a1" strokeWidth="2" />); }
  } else if (st === "gas") {
    for (let i = 0; i < 9; i++) { const ph = i * 2.1;
      const x = box.x + 14 + ((Math.sin(t * (0.9 + i * 0.13) + ph) + 1) / 2) * (box.w - 28), y = box.top + 14 + ((Math.cos(t * (0.8 + i * 0.11) + ph * 1.3) + 1) / 2) * (290 - box.top - 28);
      dots.push(<circle key={i} cx={x} cy={y} r="11" fill="#c4b5fd" stroke="#6d28d9" strokeWidth="2" />); }
  }
  const lv = st === "liquid" ? 290 - Math.ceil(16 / Math.floor(box.w / 34)) * 32 - 4 : null;
  const name = st === "solid" ? "صلبة" : st === "liquid" ? "سائلة" : st === "gas" ? "غازيّة" : "أختارُ حالةً";
  return (<>
    <Stage>
      <LabRoom bench={290} id="ptl" />
      <Glass x={box.x + box.w / 2} y={290} w={box.w} h={290 - box.top} id={`ptg${jar}`} lip={st !== "gas"}>
        {lv !== null && <rect x={box.x} y={lv} width={box.w} height={290 - lv} fill="#7cc8f0" opacity=".45" />}
        {dots}
      </Glass>
      {st === "gas" && <rect x={box.x - 4} y={box.top - 10} width={box.w + 8} height="12" rx="4" fill="#5b6672" />}
      <circle cx="500" cy="150" r="78" fill="#fff" stroke="#334155" strokeWidth="6" /><circle cx="500" cy="150" r="70" fill="#eef6fb" />
      <clipPath id="ptlens"><circle cx="500" cy="150" r="70" /></clipPath>
      <g clipPath="url(#ptlens)">{st && Array.from({ length: st === "solid" ? 16 : st === "liquid" ? 11 : 5 }, (_, i) => {
        const g = st === "solid" ? [440 + (i % 4) * 40, 90 + Math.floor(i / 4) * 40] : st === "liquid" ? [446 + (i % 4) * 36 + 6 * Math.sin(t * 3 + i), 110 + Math.floor(i / 4) * 34 + 5 * Math.cos(t * 2 + i)] : [500 + 55 * Math.sin(t * (0.9 + i * 0.2) + i * 2), 150 + 55 * Math.cos(t * (0.8 + i * 0.17) + i)];
        return <circle key={i} cx={g[0]} cy={g[1]} r="16" fill={st === "gas" ? "#c4b5fd" : "#60a5fa"} stroke={st === "gas" ? "#6d28d9" : "#1d4ed8"} strokeWidth="2" />; })}</g>
      <rect x="548" y="200" width="16" height="70" rx="6" fill="#334155" transform="rotate(-40 556 210)" />
      <Plate x={500} y={36}>{st ? `المادّة ${name}` : name}</Plate>
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Btn on={st === "solid"} onClick={() => pick("solid")}>مادّةٌ صلبة</Btn>
      <Btn on={st === "liquid"} onClick={() => pick("liquid")}>مادّةٌ سائلة</Btn>
      <Btn on={st === "gas"} onClick={() => pick("gas")}>مادّةٌ غازيّة</Btn>
      <Btn onClick={pour} disabled={!st}>أنقلُها إلى وعاءٍ آخر</Btn>
    </div>
  </>);
}

/* ------------------------------------------------------------------ weigh: a two-pan balance with gram masses */
const THINGS = [{ k: "apple", t: "تفّاحة", g: 180 }, { k: "ball", t: "كرة تنس", g: 60 }] as const;
const MASSES = [100, 50, 20, 10] as const;
function WeighLab({ say, mark }: Api) {
  const [it, setIt] = useState<(typeof THINGS)[number] | null>(null), [ws, setWs] = useState<number[]>([]), [ang, setAng] = useState(0);
  const sum = ws.reduce((a, b) => a + b, 0), diff = it ? it.g - sum : -sum;
  const target = Math.max(-12, Math.min(12, -diff / 6));
  useLoop(Math.abs(ang - target) > 0.05, (dt) => setAng((a) => a + (target - a) * Math.min(1, dt * 3)));
  const check = (nws: number[]) => {
    if (!it) return; const s = nws.reduce((a, b) => a + b, 0);
    if (s === it.g) { setTimeout(() => { mark(it.k); say(it.k); }, 900); } else if (s > it.g) say("less");
  };
  const add = (g: number) => { if (!it) { say("first"); return; } const n = [...ws, g]; setWs(n); check(n); };
  const take = (i: number) => { const n = ws.filter((_, j) => j !== i); setWs(n); check(n); };
  const choose = (x: (typeof THINGS)[number]) => { setIt(x); setWs([]); };
  return (<>
    <Stage h={340}>
      <LabRoom h={340} bench={300} id="wgl" />
      <Balance y={318} ang={ang} id="wgb"
        left={(x, y) => it && (it.k === "apple" ? <Apple x={x} y={y - 26} r={28} id="wgap" /> : <TennisBall x={x} y={y - 20} r={20} id="wgtb" />)}
        right={(x, y) => <g>{ws.map((g, i) => <g key={i} onClick={() => take(i)} style={{ cursor: "pointer" }}><Brass x={x - 42 + (i % 4) * 28} y={y - Math.floor(i / 4) * 30} g={g} id={`wgm${i}`} /></g>)}</g>} />
      <Plate x={300} y={30}>{!it ? "أختارُ جسماً" : diff === 0 ? `توازنتِ الكفّتان: ${it.g} g` : `العيارات: ${sum} g`}</Plate>
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {THINGS.map((x) => <Btn key={x.k} on={it?.k === x.k} onClick={() => choose(x)}>{x.t}</Btn>)}
    </div>
    <div className="mt-2 flex flex-wrap justify-center gap-2">
      {MASSES.map((g) => <Btn key={g} onClick={() => add(g)}>➕ {g} g</Btn>)}
    </div>
    <p className="mt-3 text-center text-slate">أضعُ الجسمَ في كفّة، ثمّ أضيفُ العياراتِ إلى الكفّةِ الأخرى حتّى تتوازنَ الكفّتان. ألمسُ العيارَ لأرفعَه.</p>
  </>);
}

/* ------------------------------------------------------------------ separate: four mixtures, four ways */
const MIXES = [
  { k: "nails", t: "طحين ومسامير وعدس", tool: "magnet" }, { k: "flour", t: "طحين وعدس", tool: "sieve" },
  { k: "mud", t: "ماء وتربة", tool: "filter" }, { k: "beans", t: "فاصولياء حمراء وبيضاء", tool: "hand" },
] as const;
const TOOLS = [{ k: "hand", t: "باليد" }, { k: "sieve", t: "الغربال" }, { k: "magnet", t: "المغناطيس" }, { k: "filter", t: "ورق الترشيح" }] as const;
function SeparateLab({ say, mark, done }: Api) {
  const [mi, setMi] = useState(0), [ok, setOk] = useState<Set<string>>(new Set()), [t, setT] = useState(0), t0 = useRef(-9);
  useLoop(true, (dt) => setT((x) => x + dt));
  const m = MIXES[mi], sep = ok.has(m.k), a = Math.min(1, (t - t0.current) / 1.2);
  const use = (tool: string) => {
    if (sep) return;
    if (tool !== m.tool) { say(`no-${tool}`); return; }
    t0.current = t; setOk((s) => new Set(s).add(m.k)); setTimeout(() => { mark(tool); say(m.tool); }, 900);
  };
  const seed = (i: number) => [(i * 73) % 100, (i * 41) % 60];
  const bowl = (x: number, kids: ReactNode, label: string) => (<g>
    <Bowl x={x} y={282} w={170} id={`sb${x}`}>{kids}</Bowl><text x={x} y="306" fontSize="15" fontWeight="700" textAnchor="middle" fill="#fff">{label}</text></g>);
  let scene: ReactNode = null;
  if (m.k === "nails") scene = (<>
    {bowl(200, <>{Array.from({ length: 14 }, (_, i) => <circle key={i} cx={150 + seed(i)[0]} cy={215 + seed(i)[1] / 3} r="4" fill="#fafaf9" stroke="#a8a29e" />)}
      {Array.from({ length: 8 }, (_, i) => <ellipse key={`l${i}`} cx={160 + seed(i + 3)[0] * 0.8} cy={222 + seed(i + 5)[1] / 4} rx="7" ry="5" fill="#a16207" />)}
      {Array.from({ length: 5 }, (_, i) => <rect key={`n${i}`} x={sep ? 395 + i * 14 + (1 - a) * -200 : 165 + i * 16} y={sep ? 120 + (1 - a) * 90 : 210 + (i % 2) * 8} width="4" height="26" fill="#475569" transform={`rotate(${sep ? 0 : 30 + i * 20} ${sep ? 397 + i * 14 : 167 + i * 16} ${sep ? 130 : 220})`} />)}</>, "الخليط")}
    {sep && <g transform="rotate(-90 430 70)"><Magnet x={430} y={70} s={0.8} /></g>}</>);
  if (m.k === "flour") scene = (<>
    {bowl(200, Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={160 + seed(i)[0] * 0.8} cy={sep ? 140 - a * 0 : 222 + seed(i)[1] / 4} rx="7" ry="5" fill="#a16207" opacity={sep ? 0 : 1} />), "الخليط")}
    {sep && <g><ellipse cx="420" cy="140" rx="80" ry="16" fill="#fde68a" stroke="#a16207" strokeWidth="3" />
      {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={370 + i * 13} cy={136} rx="7" ry="5" fill="#a16207" />)}
      {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={360 + (i * 11) % 120} cy={160 + ((t * 60 + i * 23) % 110)} r="3" fill="#f5f5f4" stroke="#d6d3d1" />)}
      {bowl(420, <ellipse cx="420" cy="250" rx="60" ry="14" fill="#f5f5f4" opacity={a} />, "الطحين")}</g>}</>);
  if (m.k === "mud") scene = (<>
    <Glass x={200} y={282} w={120} h={150} id="sgmud"><rect x="130" y="150" width="140" height="140" fill="#8a5a22" opacity={sep ? 0.25 : 0.75} /></Glass>
    {sep && <g><path d="M360 90 L480 90 L428 160 V182 H412 V160 Z" fill="#e8f5fc" fillOpacity=".5" stroke="#8fb3c7" strokeWidth="3" /><path d="M368 96 L472 96 L420 156 Z" fill="#fef3c7" stroke="#d6b26a" />
      <path d="M380 104 L460 104 L420 150 Z" fill="#8a5a22" opacity={a} />
      <Glass x={420} y={282} w={110} h={95} id="sgclear"><rect x="360" y={282 - 70 * a} width="120" height={70 * a} fill="#7cc8f0" opacity=".55" /></Glass>
      <rect x="418" y="182" width="4" height={100 - 70 * a} fill="#7cc8f0" opacity=".8" />
      <text x="420" y="306" fontSize="15" fontWeight="700" textAnchor="middle" fill="#fff">ماءٌ نقيّ</text></g>}
    <text x="200" y="306" fontSize="15" fontWeight="700" textAnchor="middle" fill="#fff">ماءٌ وتربة</text></>);
  if (m.k === "beans") scene = (<>
    {bowl(200, Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={150 + seed(i)[0]} cy={220 + seed(i)[1] / 3} rx="9" ry="6" fill={i % 2 ? "#f5f5f4" : "#b91c1c"} stroke="#78716c" opacity={sep ? 0 : 1} />), "الخليط")}
    {sep && <>{bowl(380, Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={350 + i * 12} cy={230 + (i % 2) * 8} rx="9" ry="6" fill="#b91c1c" />), "حمراء")}
      {bowl(520, Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={490 + i * 12} cy={230 + (i % 2) * 8} rx="9" ry="6" fill="#f5f5f4" stroke="#78716c" />), "بيضاء")}</>}</>);
  return (<>
    <div className="flex flex-wrap justify-center gap-2">
      {MIXES.map((x, i) => <Btn key={x.k} on={mi === i} onClick={() => setMi(i)}>{ok.has(x.k) ? "✅ " : ""}{x.t}</Btn>)}
    </div>
    <div className="mt-3"><Stage><LabRoom bench={282} id="sepr" />{scene}<Plate x={300} y={30}>{sep ? "فُصلتِ المكوّنات" : "أيُّ طريقةٍ تفصلُ هذا الخليط؟"}</Plate></Stage></div>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {TOOLS.map((x) => <Btn key={x.k} on={done.has(x.k)} onClick={() => use(x.k)} disabled={sep}>{x.t}</Btn>)}
    </div>
  </>);
}

/* ------------------------------------------------------------------ earth: landforms and water */
const LAND = [
  { k: "mountain", t: "جبل" }, { k: "valley", t: "وادٍ" }, { k: "plain", t: "سهل" }, { k: "island", t: "جزيرة" },
  { k: "river", t: "نهر" }, { k: "sea", t: "بحر" }, { k: "ocean", t: "محيط" },
] as const;
function EarthLab({ say, mark }: Api) {
  const [on, setOn] = useState<string | null>(null), [t, setT] = useState(0);
  useLoop(true, (dt) => setT((x) => x + dt));
  const pick = (k: string) => { setOn(k); mark(k); say(k); };
  const hl = (k: string) => ({ cursor: "pointer", opacity: on === null || on === k ? 1 : 0.35, transition: "opacity .3s" });
  return (<>
    <Stage h={330}>
      <defs>
        <linearGradient id="ersky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5ea9e6" /><stop offset="1" stopColor="#e3f1fb" /></linearGradient>
        <linearGradient id="eroc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f6fb0" /><stop offset="1" stopColor="#0b3a6b" /></linearGradient>
        <linearGradient id="ersea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4fb0e6" /><stop offset="1" stopColor="#1f6fb0" /></linearGradient>
        <linearGradient id="ergr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9ccf6e" /><stop offset="1" stopColor="#5c9a45" /></linearGradient>
        <linearGradient id="errock" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b5ada2" /><stop offset="1" stopColor="#6f685f" /></linearGradient>
        <linearGradient id="ersand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6dfa6" /><stop offset="1" stopColor="#d9ae66" /></linearGradient>
        <Relief id="errel" scale={4} freq={0.04} />
      </defs>
      <rect width="600" height="330" fill="url(#ersky)" />
      <circle cx="540" cy="50" r="22" fill="#ffe27a" /><circle cx="540" cy="50" r="40" fill="#fff3b0" opacity=".35" />
      <path d="M0 160 Q120 110 250 140 T420 135 L420 170 L0 170Z" fill="#9bbfa0" opacity=".6" />
      <g onClick={() => pick("ocean")} style={hl("ocean")}><path d="M0 235 Q300 222 600 232 L600 330 L0 330Z" fill="url(#eroc)" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${((i * 140 + t * 18) % 700) - 60} ${262 + (i % 3) * 20} q12 -6 24 0 q12 6 24 0`} fill="none" stroke="#9fd0f2" strokeOpacity=".7" strokeWidth="2" />)}</g>
      <g onClick={() => pick("sea")} style={hl("sea")}><path d="M400 232 Q430 196 488 198 Q560 202 600 220 L600 232 Z" fill="url(#ersea)" />
        <path d="M430 222 q20 -6 40 0 M500 214 q16 -5 32 0" stroke="#fff" strokeOpacity=".6" strokeWidth="2" fill="none" /></g>
      <path d="M0 236 L0 158 Q200 148 405 160 Q420 200 400 236 Z" fill="url(#ergr)" />
      <g onClick={() => pick("plain")} style={hl("plain")}><path d="M250 175 h130 q12 25 0 55 h-130 q-10 -28 0 -55z" fill="#86b94a" />
        {Array.from({ length: 10 }, (_, i) => <g key={i}><path d={`M${262 + i * 12} 226 q2 -18 ${4 + Math.sin(t * 2 + i)} -30`} stroke="#d9b44a" strokeWidth="2.5" fill="none" /><ellipse cx={266 + i * 12 + Math.sin(t * 2 + i)} cy="194" rx="2.6" ry="6" fill="#e8c55a" /></g>)}</g>
      <g onClick={() => pick("mountain")} style={hl("mountain")}><g filter="url(#errel)"><path d="M0 168 L80 34 L165 168 Z" fill="url(#errock)" /></g>
        <path d="M80 34 L165 168 L110 168Z" fill="#000" opacity=".18" /><path d="M62 66 L80 34 L98 66 L90 60 L80 72 L70 60Z" fill="#fff" /></g>
      <g filter="url(#errel)"><path d="M140 168 L205 70 L265 168 Z" fill="url(#errock)" /></g><path d="M205 70 L265 168 L222 168Z" fill="#000" opacity=".18" />
      <g onClick={() => pick("valley")} style={hl("valley")}><path d="M150 168 Q178 214 204 214 Q230 214 250 168 Z" fill="#4c7d26" /><path d="M150 168 Q176 210 192 214 Q170 200 162 168Z" fill="#000" opacity=".2" /></g>
      <g onClick={() => pick("river")} style={hl("river")}><path d="M196 208 C220 222 240 214 262 230 S340 236 404 232" fill="none" stroke="#3b9be0" strokeWidth="9" strokeLinecap="round" />
        <path d="M196 208 C220 222 240 214 262 230 S340 236 404 232" fill="none" stroke="#bfe6ff" strokeWidth="2" strokeDasharray="5 9" strokeDashoffset={-t * 30} /></g>
      <g onClick={() => pick("island")} style={hl("island")}><ellipse cx="490" cy="290" rx="62" ry="16" fill="#0b3a6b" opacity=".4" /><path d="M430 290 q60 -26 120 0 q-60 10 -120 0z" fill="url(#ersand)" />
        <path d="M488 286 q-4 -30 6 -56" stroke="#7a4f26" strokeWidth="5" fill="none" />
        {[-60, -20, 20, 60, 100].map((r) => <path key={r} d="M494 230 q22 -6 40 10 q-22 -4 -40 -10z" fill="#3f8f3a" transform={`rotate(${r + 4 * Math.sin(t * 1.5)} 494 230)`} />)}</g>
      {on && <Plate x={300} y={30}>{LAND.find((l) => l.k === on)!.t}</Plate>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {LAND.map((l) => <Btn key={l.k} on={on === l.k} onClick={() => pick(l.k)}>{l.t}</Btn>)}
    </div>
    <p className="mt-3 text-center text-slate">ألمسُ كلَّ شكلٍ في الصورة، أو اختر اسمَه.</p>
  </>);
}

/* ------------------------------------------------------------------ fossil: from a living animal to a fossil, and a trace */
const STAGES = [{ k: "die", t: "١. موتُ كائنٍ حيّ" }, { k: "bury", t: "٢. دفنُه في الرمل والطين" }, { k: "decay", t: "٣. تحلّلُ الأجزاءِ الرخوة" }, { k: "fossil", t: "٤. تكوّنُ الأحفورة" }] as const;
function FossilLab({ say, mark, done }: Api) {
  const [s, setS] = useState(-1), [steps, setSteps] = useState(0);
  const next = (i: number) => { if (i !== s + 1) { say("order"); return; } setS(i); mark(STAGES[i].k); say(STAGES[i].k); };
  const press = () => { if (steps >= 3) return; const n = steps + 1; setSteps(n); if (n === 3) { mark("trace"); say("trace"); } };
  const layers = ["#e7c9a0", "#d6a970", "#b9874f", "#9c6b3a"];
  const print = (x: number, y: number, k: number) => (<g key={k} transform={`translate(${x} ${y}) rotate(-12)`} fill="#8a3a5c" opacity=".75">
    <ellipse cx="0" cy="8" rx="9" ry="7" /><path d="M-4 2 L-14 -14 L-8 -15 L-1 0Z M0 0 L0 -20 L5 -20 L4 0Z M4 2 L14 -14 L18 -10 L8 3Z" /></g>);
  return (<>
    <Stage h={300}>
      <defs>
        <linearGradient id="fssky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8cc8ee" /><stop offset="1" stopColor="#e6f3fb" /></linearGradient>
        <pattern id="fsgrain" width="16" height="10" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="#000" opacity=".12" /><circle cx="11" cy="7" r="1.2" fill="#fff" opacity=".18" /></pattern>
        <radialGradient id="fsclay" cx=".4" cy=".3" r=".9"><stop offset="0" stopColor="#f7c2da" /><stop offset="1" stopColor="#d77aa4" /></radialGradient>
      </defs>
      <rect x="0" y="0" width="360" height="300" fill="url(#fssky)" />
      <path d="M0 210 Q90 180 180 200 T360 190 V220 H0Z" fill="#a9c8a0" opacity=".6" />
      {s <= 0 && <Dino x={190} y={s === 0 ? 246 : 228} s={s === 0 ? 0.95 : 1} lying={s === 0} />}
      {layers.slice(0, s <= 0 ? 1 : Math.min(4, s + 1)).map((c, i) => <g key={i}><path d={`M0 ${258 - i * 42} Q180 ${250 - i * 42} 360 ${258 - i * 42} V${300 - i * 42} H0Z`} fill={c} /><path d={`M0 ${258 - i * 42} Q180 ${250 - i * 42} 360 ${258 - i * 42} V${300 - i * 42} H0Z`} fill="url(#fsgrain)" /></g>)}
      {s >= 1 && <Dino x={190} y={250} s={0.85} lying bones={s >= 2} o={s === 1 ? 0.55 : s === 3 ? 0.9 : 0.75} c="#6c8c5a" />}
      {s === 3 && <Plate x={180} y={30}>أحفورةٌ في الصخر</Plate>}
      <Floor x={480} y={262} rx={110} />
      <rect x="380" y="150" width="200" height="110" rx="14" fill="url(#fsclay)" /><rect x="380" y="150" width="200" height="110" rx="14" fill="url(#fsgrain)" />
      {Array.from({ length: steps }, (_, i) => print(420 + i * 60, 205 - (i % 2) * 22, i))}
      <text x="480" y="285" fontSize="15" fontWeight="700" textAnchor="middle">طبقةُ المعجون</text>
      {steps < 3 && <Dino x={470 + steps * 30} y={140} s={0.42} c="#e08a2a" />}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {STAGES.map((x, i) => <Btn key={x.k} on={done.has(x.k)} onClick={() => next(i)}>{x.t}</Btn>)}
    </div>
    <div className="mt-2 flex justify-center"><Btn on={done.has("trace")} onClick={press}>أضغطُ قدمَ اللعبةِ على المعجون</Btn></div>
  </>);
}

/* ------------------------------------------------------------------ senses: which sense warns me? */
const HAZ = [
  { k: "alarm", t: "صوتُ جهازِ إنذارِ الحريق", sense: "hear" }, { k: "gas", t: "رائحةُ غازٍ في المطبخ", sense: "smell" },
  { k: "food", t: "طعامٌ طعمُه غيرُ مستساغ", sense: "taste" }, { k: "hole", t: "حفرةٌ في الطريق", sense: "see" },
  { k: "hot", t: "قِدرٌ ساخنة", sense: "touch" },
] as const;
const SENSES = [{ k: "see", t: "👁️ البصر" }, { k: "hear", t: "👂 السمع" }, { k: "smell", t: "👃 الشمّ" }, { k: "taste", t: "👅 التذوّق" }, { k: "touch", t: "✋ اللمس" }] as const;
function Hazard({ k, t }: { k: string; t: number }) {
  if (k === "alarm") return (<g>
    <rect width="600" height="250" fill="#eef1f4" /><rect width="600" height="40" fill="#dfe4ea" />
    <ellipse cx="300" cy="48" rx="56" ry="14" fill="#c9d0d8" /><path d="M244 40 h112 v8 q-56 22 -112 0z" fill="#f7f9fb" stroke="#b8c0ca" />
    <circle cx="300" cy="52" r="5" fill={Math.sin(t * 10) > 0 ? "#ff3b30" : "#7a1e1a"} />
    {[0, 1, 2].map((i) => { const r = 20 + ((t * 60 + i * 30) % 90); return <path key={i} d={`M${300 - r} ${60 + r * 0.5} q${r} ${r * 0.7} ${2 * r} 0`} fill="none" stroke="#ff7a1a" strokeWidth="3" opacity={1 - r / 110} />; })}
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={120 + i * 16 + 8 * Math.sin(t + i)} cy={200 - ((t * 25 + i * 30) % 120)} r={14 + i * 3} fill="#8b8f96" opacity=".35" />)}
  </g>);
  if (k === "gas") return (<g>
    <rect width="600" height="250" fill="#f3ece2" />{Array.from({ length: 15 }, (_, i) => <rect key={i} x={i * 40} y="0" width="39" height="110" fill="#fff" stroke="#e5dccd" />)}
    <rect x="170" y="150" width="260" height="100" fill="#d8dde2" /><rect x="160" y="140" width="280" height="14" rx="4" fill="#2b3036" />
    {[230, 370].map((x) => <g key={x}><ellipse cx={x} cy="138" rx="32" ry="6" fill="#40464d" /><circle cx={x} cy="138" r="8" fill="#15181b" /></g>)}
    {[200, 260, 340, 400].map((x) => <circle key={x} cx={x} cy="196" r="9" fill="#9aa3ad" stroke="#3d454e" strokeWidth="2" />)}
    {[0, 1, 2].map((i) => <path key={i} d={`M${220 + i * 70} ${130 - ((t * 20 + i * 25) % 70)} q14 -12 0 -24 q-14 -12 0 -24`} fill="none" stroke="#9bc46a" strokeWidth="5" strokeLinecap="round" opacity=".55" />)}
  </g>);
  if (k === "food") return (<g>
    <rect width="600" height="250" fill="#f6efe3" /><rect y="170" width="600" height="80" fill="#c69a6b" />
    <ellipse cx="300" cy="178" rx="120" ry="26" fill="#000" opacity=".15" /><ellipse cx="300" cy="170" rx="120" ry="26" fill="#fff" stroke="#d9dee3" strokeWidth="3" /><ellipse cx="300" cy="168" rx="86" ry="17" fill="#eef1f4" />
    <path d="M240 168 q10 -34 60 -36 q50 2 60 36 q-60 10 -120 0z" fill="#d9a35a" /><path d="M244 164 q56 -26 112 0" fill="none" stroke="#b07a35" strokeWidth="3" />
    {[[262, 152], [300, 140], [330, 156], [285, 160]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6 + (i % 2) * 3} fill="#5f8a3a" opacity=".85" />)}
    {[0, 1].map((i) => <path key={i} d={`M${280 + i * 40} ${120 - ((t * 15 + i * 20) % 40)} q8 -8 0 -16`} fill="none" stroke="#7a8a3a" strokeWidth="3" opacity=".5" />)}
  </g>);
  if (k === "hole") return (<g>
    <rect width="600" height="250" fill="#9fd0f2" /><rect y="90" width="600" height="160" fill="#5b636c" />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={i * 130 + 20} y="160" width="70" height="6" fill="#f2d24a" />)}
    <ellipse cx="300" cy="200" rx="90" ry="28" fill="#2b2f33" /><ellipse cx="300" cy="205" rx="74" ry="18" fill="#15181b" />
    <path d="M212 196 q10 -14 30 -12 M380 194 q-8 -12 -26 -14" stroke="#7d858e" strokeWidth="4" fill="none" />
    {[160, 440].map((x) => <g key={x}><path d={`M${x - 18} 210 L${x} 150 L${x + 18} 210Z`} fill="#ff7a1a" /><path d={`M${x - 11} 186 h22 l-3 -12 h-16z`} fill="#fff" /><rect x={x - 24} y="208" width="48" height="8" rx="2" fill="#1f2328" /></g>)}
  </g>);
  return (<g>
    <rect width="600" height="250" fill="#f3ece2" />
    <Pot x={300} y={200} w={180} h={80} id="hzpot" /><Burner x={300} y={200} t={t} w={150} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${255 + i * 45} ${112 - ((t * 30 + i * 20) % 60)} q12 -12 0 -24 q-12 -12 0 -24`} fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".7" />)}
    <path d="M190 140 q-18 -6 -24 -20" stroke="#ff3b30" strokeWidth="3" fill="none" /><path d="M410 140 q18 -6 24 -20" stroke="#ff3b30" strokeWidth="3" fill="none" />
  </g>);
}
function SensesLab({ say, mark, done }: Api) {
  const [i, setI] = useState(0), h = HAZ[i], [t, setT] = useState(0);
  useLoop(true, (dt) => setT((x) => x + dt));
  const answer = (s: string) => {
    if (s !== h.sense) { say("no"); return; }
    mark(h.k); say(h.k); setTimeout(() => setI((x) => (x + 1) % HAZ.length), 2600);
  };
  return (<>
    <Stage h={250}>
      <Hazard k={h.k} t={t} />
      <Plate x={300} y={228}>{h.t}</Plate>
      {done.has(h.k) && <g><circle cx="550" cy="40" r="22" fill="#16a34a" /><path d="M540 40 l7 8 l14 -16" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" /></g>}
    </Stage>
    <p className="mt-3 text-center text-lg font-bold text-slate">أيُّ حاسّةٍ تنبّهني إلى هذا الخطر؟</p>
    <div className="mt-2 flex flex-wrap justify-center gap-2">
      {SENSES.map((s) => <Btn key={s.k} onClick={() => answer(s.k)}>{s.t}</Btn>)}
    </div>
    <div className="mt-2 flex flex-wrap justify-center gap-1">
      {HAZ.map((x, j) => <button key={x.k} type="button" onClick={() => setI(j)} className={`rounded-full px-3 py-1 text-sm ${j === i ? "bg-[#fde68a] font-bold" : "bg-[#eef0f6]"}`}>{done.has(x.k) ? "✓ " : ""}{j + 1}</button>)}
    </div>
  </>);
}

/* ------------------------------------------------------------------ street: crossing, a helmet, a seat belt */
function StreetLab({ say, mark, done }: Api) {
  const [t, setT] = useState(0), [kid, setKid] = useState<"wait" | "cross" | "mid">("wait"), [helmet, setHelmet] = useState(false), [belt, setBelt] = useState(false), t0 = useRef(0);
  useLoop(true, (dt) => setT((x) => x + dt));
  const green = Math.floor(t / 4) % 2 === 1;
  const cross = (where: "zebra" | "mid") => {
    if (where === "mid") { setKid("mid"); say("mid"); setTimeout(() => setKid("wait"), 1500); return; }
    if (!green) { say("red"); return; }
    t0.current = t; setKid("cross"); mark("cross"); say("cross"); setTimeout(() => setKid("wait"), 3000);
  };
  const carX = green ? 40 : ((t * 160) % 760) - 120, p = Math.min(1, (t - t0.current) / 2.6);
  const ky = kid === "cross" ? 262 - p * 190 : kid === "mid" ? 200 : 262, kx = kid === "mid" ? 130 : 300;
  return (<>
    <Stage h={300}>
      <Outdoor h={300} horizon={70} id="str" ground={["#8cc36a", "#6aa04f"]} />
      <rect x="0" y="62" width="600" height="14" fill="#c9cfd5" /><rect x="0" y="226" width="600" height="14" fill="#c9cfd5" />
      <rect x="0" y="76" width="600" height="150" fill="#4b535c" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x="250" y={82 + i * 20} width="100" height="11" fill="#f4f6f8" />)}
      <line x1="0" y1="151" x2="600" y2="151" stroke="#f2d24a" strokeWidth="3" strokeDasharray="24 18" />
      <Car x={carX} y={140} c="#d94b3d" roll={carX} id="stc" />
      <TrafficLight x={400} y={120} green={green} />
      <Child x={kx} y={ky} s={0.55} t={t} walk={kid === "cross" && p < 1} shirt="#f2a33a" mood={kid === "mid" ? "sad" : "happy"} />
      <g transform="translate(90 290)"><Bike x={0} y={0} s={0.9} />
        <Child x={-6} y={-30} s={0.5} shirt="#3b82f6" mood="happy" />
        {helmet && <path d="M-22 -101 q16 -22 34 0 z" fill="#e23d3d" stroke="#8a1d1d" strokeWidth="1.5" />}</g>
      <g><Car x={520} y={292} c="#3b6fd1" s={0.95} dir={-1} id="stc2" />
        <circle cx="512" cy="248" r="10" fill="#f1c7a3" />{belt && <path d="M500 250 L524 274" stroke="#1f2937" strokeWidth="4" />}</g>
      {belt && <Plate x={500} y={30}>حزامُ الأمان ✓</Plate>}
      {helmet && <Plate x={110} y={30}>الخوذة ✓</Plate>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Btn on={done.has("cross")} onClick={() => cross("zebra")}>أعبرُ من ممرِّ المشاة</Btn>
      <Btn onClick={() => cross("mid")}>أعبرُ من وسطِ الشارع</Btn>
      <Btn on={helmet} onClick={() => { setHelmet(true); mark("helmet"); say("helmet"); }}>ألبسُ الخوذة</Btn>
      <Btn on={belt} onClick={() => { setBelt(true); mark("belt"); say("belt"); }}>أضعُ حزامَ الأمان</Btn>
    </div>
  </>);
}

export const G3_LABS: Record<string, (a: Api) => ReactNode> = {
  particles: (a) => <ParticlesLab {...a} />, weigh: (a) => <WeighLab {...a} />, separate: (a) => <SeparateLab {...a} />,
  earth: (a) => <EarthLab {...a} />, fossil: (a) => <FossilLab {...a} />, senses: (a) => <SensesLab {...a} />, street: (a) => <StreetLab {...a} />,
};
