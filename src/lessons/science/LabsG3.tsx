"use client";
/* Grade 3 science virtual labs (term 2): particles of the three states, weighing with gram masses, separating mixtures,
 * the landforms of the Earth, how a fossil forms, the senses that warn of danger, and a safe street.
 * Every line they say comes from the lesson JSON (msgs), like the Grade 1 and 2 labs, and is shown as a caption. */
import { useRef, useState, type ReactNode } from "react";
import { type Api, useLoop, Btn, Stage, E } from "./kit";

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
  return (<>
    <Stage>
      {lv !== null && <rect x={box.x + 2} y={lv} width={box.w - 4} height={290 - lv} fill="#bae6fd" opacity=".6" />}
      {dots}
      <path d={`M${box.x} ${box.top} L${box.x} 290 L${box.x + box.w} 290 L${box.x + box.w} ${box.top}`} fill="none" stroke="#334155" strokeWidth="6" strokeLinejoin="round" />
      {st === "gas" && <line x1={box.x} y1={box.top} x2={box.x + box.w} y2={box.top} stroke="#334155" strokeWidth="4" strokeDasharray="8 6" />}
      <text x="520" y="60" fontSize="24" fontWeight="700" textAnchor="middle">{st === "solid" ? "🧊 صلبة" : st === "liquid" ? "💧 سائلة" : st === "gas" ? "🎈 غازيّة" : "؟"}</text>
      <text x="520" y="100" fontSize="15" textAnchor="middle" fill="#475569">{st === "solid" ? "متقاربةٌ ومتراصّة" : st === "liquid" ? "متقاربةٌ غيرُ متراصّة" : st === "gas" ? "متباعدةٌ جدّاً" : "أختارُ حالةً"}</text>
      <text x="520" y="250" fontSize="15" textAnchor="middle" fill="#475569">🔍 الجُسيماتُ مكبّرة</text>
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Btn on={st === "solid"} onClick={() => pick("solid")}>🧊 مادّةٌ صلبة</Btn>
      <Btn on={st === "liquid"} onClick={() => pick("liquid")}>💧 مادّةٌ سائلة</Btn>
      <Btn on={st === "gas"} onClick={() => pick("gas")}>🎈 مادّةٌ غازيّة</Btn>
      <Btn onClick={pour} disabled={!st}>🫙 أنقلُها إلى وعاءٍ آخر</Btn>
    </div>
  </>);
}

/* ------------------------------------------------------------------ weigh: a two-pan balance with gram masses */
const THINGS = [{ k: "apple", e: "🍎", t: "تفّاحة", g: 180 }, { k: "ball", e: "🎾", t: "كرة تنس", g: 60 }] as const;
const MASSES = [100, 50, 20, 10] as const;
function WeighLab({ say, mark }: Api) {
  const [it, setIt] = useState<(typeof THINGS)[number] | null>(null), [ws, setWs] = useState<number[]>([]);
  const sum = ws.reduce((a, b) => a + b, 0), diff = it ? it.g - sum : -sum;
  const ang = Math.max(-14, Math.min(14, diff / 6));
  const check = (nws: number[]) => {
    if (!it) return; const s = nws.reduce((a, b) => a + b, 0);
    if (s === it.g) { setTimeout(() => { mark(it.k); say(it.k); }, 700); } else if (s > it.g) say("less");
  };
  const add = (g: number) => { if (!it) { say("first"); return; } const n = [...ws, g]; setWs(n); check(n); };
  const take = (i: number) => { const n = ws.filter((_, j) => j !== i); setWs(n); check(n); };
  const choose = (x: (typeof THINGS)[number]) => { setIt(x); setWs([]); };
  const rad = (ang * Math.PI) / 180, lx = 300 - 170 * Math.cos(rad), ly = 110 + 170 * Math.sin(rad), rx = 300 + 170 * Math.cos(rad), ry = 110 - 170 * Math.sin(rad);
  const pan = (x: number, y: number, kids: ReactNode) => (<g>
    <line x1={x - 50} y1={y + 70} x2={x} y2={y} stroke="#6b7280" strokeWidth="2" /><line x1={x + 50} y1={y + 70} x2={x} y2={y} stroke="#6b7280" strokeWidth="2" />
    <path d={`M${x - 65} ${y + 70} Q${x} ${y + 105} ${x + 65} ${y + 70} Z`} fill="#e5e7eb" stroke="#6b7280" strokeWidth="3" />{kids}</g>);
  return (<>
    <Stage>
      <rect x="290" y="110" width="20" height="170" fill="#b91c1c" /><rect x="220" y="280" width="160" height="20" rx="8" fill="#7f1d1d" />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#44403c" strokeWidth="10" strokeLinecap="round" />
      <circle cx="300" cy="110" r="10" fill="#fbbf24" />
      {pan(lx, ly, it && <E x={lx} y={ly + 52} s={48}>{it.e}</E>)}
      {pan(rx, ry, ws.map((g, i) => <g key={i} onClick={() => take(i)} style={{ cursor: "pointer" }}>
        <rect x={rx - 56 + (i % 4) * 28} y={ry + 50 - Math.floor(i / 4) * 24 - (g >= 50 ? 10 : 4)} width="24" height={g >= 50 ? 26 : 20} rx="4" fill="#a8a29e" stroke="#57534e" strokeWidth="2" />
        <text x={rx - 44 + (i % 4) * 28} y={ry + 62 - Math.floor(i / 4) * 24 - (g >= 50 ? 4 : 0)} fontSize="10" textAnchor="middle">{g}</text></g>))}
      <text x="300" y="30" fontSize="20" fontWeight="700" textAnchor="middle">{!it ? "أختارُ جسماً" : diff === 0 ? `⚖️ توازنتِ الكفّتان: ${it.g} g` : `العياراتُ: ${sum} g`}</text>
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {THINGS.map((x) => <Btn key={x.k} on={it?.k === x.k} onClick={() => choose(x)}>{x.e} {x.t}</Btn>)}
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
const TOOLS = [{ k: "hand", t: "✋ باليد" }, { k: "sieve", t: "🥣 الغربال" }, { k: "magnet", t: "🧲 المغناطيس" }, { k: "filter", t: "☕ ورق الترشيح" }] as const;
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
    {kids}<path d={`M${x - 80} 200 Q${x} 300 ${x + 80} 200 Z`} fill="none" stroke="#9a3412" strokeWidth="5" /><text x={x} y="300" fontSize="15" textAnchor="middle">{label}</text></g>);
  let scene: ReactNode = null;
  if (m.k === "nails") scene = (<>
    {bowl(200, <>{Array.from({ length: 14 }, (_, i) => <circle key={i} cx={150 + seed(i)[0]} cy={215 + seed(i)[1] / 3} r="4" fill="#fafaf9" stroke="#a8a29e" />)}
      {Array.from({ length: 8 }, (_, i) => <ellipse key={`l${i}`} cx={160 + seed(i + 3)[0] * 0.8} cy={222 + seed(i + 5)[1] / 4} rx="7" ry="5" fill="#a16207" />)}
      {Array.from({ length: 5 }, (_, i) => <rect key={`n${i}`} x={sep ? 395 + i * 14 + (1 - a) * -200 : 165 + i * 16} y={sep ? 120 + (1 - a) * 90 : 210 + (i % 2) * 8} width="4" height="26" fill="#475569" transform={`rotate(${sep ? 0 : 30 + i * 20} ${sep ? 397 + i * 14 : 167 + i * 16} ${sep ? 130 : 220})`} />)}</>, "الخليط")}
    {sep && <E x={420} y={90} s={44}>🧲</E>}</>);
  if (m.k === "flour") scene = (<>
    {bowl(200, Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={160 + seed(i)[0] * 0.8} cy={sep ? 140 - a * 0 : 222 + seed(i)[1] / 4} rx="7" ry="5" fill="#a16207" opacity={sep ? 0 : 1} />), "الخليط")}
    {sep && <g><ellipse cx="420" cy="140" rx="80" ry="16" fill="#fde68a" stroke="#a16207" strokeWidth="3" />
      {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={370 + i * 13} cy={136} rx="7" ry="5" fill="#a16207" />)}
      {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={360 + (i * 11) % 120} cy={160 + ((t * 60 + i * 23) % 110)} r="3" fill="#f5f5f4" stroke="#d6d3d1" />)}
      {bowl(420, <ellipse cx="420" cy="250" rx="60" ry="14" fill="#f5f5f4" opacity={a} />, "الطحين")}</g>}</>);
  if (m.k === "mud") scene = (<>
    <path d="M140 120 L140 280 L260 280 L260 120" fill="#a16207" opacity={sep ? 0.15 : 0.6} stroke="#334155" strokeWidth="5" />
    {sep && <g><path d="M360 90 L480 90 L420 170 Z" fill="#fef3c7" stroke="#b45309" strokeWidth="3" /><path d="M370 100 L470 100 L420 160 Z" fill="#a16207" opacity={a} />
      <path d="M360 190 L360 290 L480 290 L480 190" fill="none" stroke="#334155" strokeWidth="5" /><rect x="363" y={290 - 60 * a} width="114" height={60 * a} fill="#7dd3fc" />
      <text x="420" y="310" fontSize="14" textAnchor="middle">ماءٌ نقيّ</text></g>}
    <text x="200" y="310" fontSize="14" textAnchor="middle">ماءٌ وتربة</text></>);
  if (m.k === "beans") scene = (<>
    {bowl(200, Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={150 + seed(i)[0]} cy={220 + seed(i)[1] / 3} rx="9" ry="6" fill={i % 2 ? "#f5f5f4" : "#b91c1c"} stroke="#78716c" opacity={sep ? 0 : 1} />), "الخليط")}
    {sep && <>{bowl(380, Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={350 + i * 12} cy={230 + (i % 2) * 8} rx="9" ry="6" fill="#b91c1c" />), "حمراء")}
      {bowl(520, Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={490 + i * 12} cy={230 + (i % 2) * 8} rx="9" ry="6" fill="#f5f5f4" stroke="#78716c" />), "بيضاء")}</>}</>);
  return (<>
    <div className="flex flex-wrap justify-center gap-2">
      {MIXES.map((x, i) => <Btn key={x.k} on={mi === i} onClick={() => setMi(i)}>{ok.has(x.k) ? "✅ " : ""}{x.t}</Btn>)}
    </div>
    <div className="mt-3"><Stage>{scene}<text x="300" y="30" fontSize="17" fontWeight="700" textAnchor="middle" fill="#475569">{sep ? "✅ فُصلتِ المكوّنات" : "أيُّ طريقةٍ تفصلُ هذا الخليط؟"}</text></Stage></div>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {TOOLS.map((x) => <Btn key={x.k} on={done.has(x.k)} onClick={() => use(x.k)} disabled={sep}>{x.t}</Btn>)}
    </div>
  </>);
}

/* ------------------------------------------------------------------ earth: landforms and water */
const LAND = [
  { k: "mountain", t: "⛰️ جبل" }, { k: "valley", t: "🏞️ وادٍ" }, { k: "plain", t: "🌾 سهل" }, { k: "island", t: "🏝️ جزيرة" },
  { k: "river", t: "〰️ نهر" }, { k: "sea", t: "🌊 بحر" }, { k: "ocean", t: "🌐 محيط" },
] as const;
function EarthLab({ say, mark }: Api) {
  const [on, setOn] = useState<string | null>(null), [t, setT] = useState(0);
  useLoop(true, (dt) => setT((x) => x + dt));
  const pick = (k: string) => { setOn(k); mark(k); say(k); };
  const hl = (k: string) => ({ cursor: "pointer", opacity: on === null || on === k ? 1 : 0.35, transition: "opacity .3s" });
  return (<>
    <Stage h={330}>
      <rect x="0" y="0" width="600" height="330" fill="#bfdbfe" />
      <g onClick={() => pick("ocean")} style={hl("ocean")}><rect x="0" y="230" width="600" height="100" fill="#1d4ed8" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${(i * 160 + t * 20) % 640 - 40} 270 q15 -8 30 0`} fill="none" stroke="#93c5fd" strokeWidth="3" />)}</g>
      <g onClick={() => pick("sea")} style={hl("sea")}><path d="M380 230 Q420 190 480 200 Q540 210 560 230 Z" fill="#3b82f6" /></g>
      <path d="M0 230 L0 150 L380 150 L380 230 Z" fill="#a3e635" />
      <g onClick={() => pick("plain")} style={hl("plain")}><rect x="250" y="150" width="130" height="80" fill="#84cc16" />
        {[0, 1, 2, 3, 4].map((i) => <E key={i} x={270 + i * 24} y={190} s={18}>🌾</E>)}</g>
      <g onClick={() => pick("mountain")} style={hl("mountain")}><path d="M10 160 L80 40 L150 160 Z" fill="#a8a29e" /><path d="M64 68 L80 40 L96 68 Z" fill="#fff" /></g>
      <g onClick={() => pick("valley")} style={hl("valley")}><path d="M150 160 L170 200 L190 200 L210 160 Z" fill="#65a30d" /></g>
      <path d="M140 160 L200 60 L260 160 Z" fill="#d6d3d1" />
      <g onClick={() => pick("river")} style={hl("river")}><path d="M180 200 C200 215 230 205 260 222 S330 228 380 232" fill="none" stroke="#38bdf8" strokeWidth="10" strokeLinecap="round" /></g>
      <g onClick={() => pick("island")} style={hl("island")}><ellipse cx="500" cy="285" rx="50" ry="16" fill="#fde68a" /><text x="500" y="272" fontSize="30" textAnchor="middle">🌴</text></g>
      {on && <text x="470" y="40" fontSize="24" fontWeight="700" textAnchor="middle">{LAND.find((l) => l.k === on)!.t}</text>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {LAND.map((l) => <Btn key={l.k} on={on === l.k} onClick={() => pick(l.k)}>{l.t}</Btn>)}
    </div>
    <p className="mt-3 text-center text-slate">ألمسُ كلَّ شكلٍ في الصورة، أو اختر اسمَه.</p>
  </>);
}

/* ------------------------------------------------------------------ fossil: from a living animal to a fossil, and a trace */
const STAGES = [{ k: "die", t: "1️⃣ موتُ كائنٍ حيّ" }, { k: "bury", t: "2️⃣ دفنُه في الرمل والطين" }, { k: "decay", t: "3️⃣ تحلّلُ الأجزاءِ الرخوة" }, { k: "fossil", t: "4️⃣ تكوّنُ الأحفورة" }] as const;
function FossilLab({ say, mark, done }: Api) {
  const [s, setS] = useState(-1), [steps, setSteps] = useState(0);
  const next = (i: number) => { if (i !== s + 1) { say("order"); return; } setS(i); mark(STAGES[i].k); say(STAGES[i].k); };
  const press = () => { if (steps >= 3) return; const n = steps + 1; setSteps(n); if (n === 3) { mark("trace"); say("trace"); } };
  const layers = ["#e7c9a0", "#d6a970", "#b9874f", "#9c6b3a"];
  return (<>
    <Stage h={300}>
      <rect x="0" y="0" width="360" height="300" fill="#e0f2fe" />
      {s <= 0 && <E x={180} y={s === 0 ? 236 : 214} s={64} style={{ transform: s === 0 ? "rotate(90deg)" : undefined, transformOrigin: "180px 230px", transformBox: "view-box" }}>🦕</E>}
      {layers.slice(0, s <= 0 ? 1 : Math.min(4, s + 1)).map((c, i) => <rect key={i} x="0" y={258 - i * 42} width="360" height="42" fill={c} opacity={i === 0 ? 1 : 0.92} />)}
      {s >= 1 && <E x={180} y={232} s={s === 1 ? 60 : 56} style={{ opacity: s === 1 ? 0.7 : 0.85, filter: s === 3 ? "sepia(1) brightness(.55)" : s === 2 ? "grayscale(1)" : undefined }}>{s === 1 ? "🦕" : "🦴"}</E>}
      {s === 3 && <text x="180" y="150" fontSize="18" fontWeight="700" textAnchor="middle">🪨 أحفورةٌ في الصخر</text>}
      {/* clay tray for the trace */}
      <rect x="380" y="150" width="200" height="110" rx="12" fill="#f9a8d4" stroke="#be185d" strokeWidth="3" />
      {Array.from({ length: steps }, (_, i) => <E key={i} x={420 + i * 60} y={205 - (i % 2) * 20} s={30} style={{ filter: "brightness(.5)" }}>🐾</E>)}
      <text x="480" y="285" fontSize="15" textAnchor="middle">طبقةُ المعجون</text>
      <E x={480} y={90} s={52}>{steps < 3 ? "🦖" : "👣"}</E>
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {STAGES.map((x, i) => <Btn key={x.k} on={done.has(x.k)} onClick={() => next(i)}>{x.t}</Btn>)}
    </div>
    <div className="mt-2 flex justify-center"><Btn on={done.has("trace")} onClick={press}>🐾 أضغطُ قدمَ اللعبةِ على المعجون</Btn></div>
  </>);
}

/* ------------------------------------------------------------------ senses: which sense warns me? */
const HAZ = [
  { k: "alarm", e: "🚨", t: "صوتُ جهازِ إنذارِ الحريق", sense: "hear" }, { k: "gas", e: "💨", t: "رائحةُ غازٍ في المطبخ", sense: "smell" },
  { k: "food", e: "🤢", t: "طعامٌ طعمُه غيرُ مستساغ", sense: "taste" }, { k: "hole", e: "🕳️", t: "حفرةٌ في الطريق", sense: "see" },
  { k: "hot", e: "♨️", t: "قِدرٌ ساخنة", sense: "touch" },
] as const;
const SENSES = [{ k: "see", t: "👁️ البصر" }, { k: "hear", t: "👂 السمع" }, { k: "smell", t: "👃 الشمّ" }, { k: "taste", t: "👅 التذوّق" }, { k: "touch", t: "✋ اللمس" }] as const;
function SensesLab({ say, mark, done }: Api) {
  const [i, setI] = useState(0), h = HAZ[i];
  const answer = (s: string) => {
    if (s !== h.sense) { say("no"); return; }
    mark(h.k); say(h.k); setTimeout(() => setI((x) => (x + 1) % HAZ.length), 2600);
  };
  return (<>
    <Stage h={240}>
      <E x={300} y={95} s={96}>{h.e}</E>
      <text x="300" y="190" fontSize="24" fontWeight="700" textAnchor="middle">{h.t}</text>
      <text x="300" y="225" fontSize="16" textAnchor="middle" fill="#475569">أيُّ حاسّةٍ تنبّهني إلى هذا الخطر؟</text>
      {done.has(h.k) && <E x={520} y={60} s={44}>✅</E>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {SENSES.map((s) => <Btn key={s.k} onClick={() => answer(s.k)}>{s.t}</Btn>)}
    </div>
    <div className="mt-2 flex flex-wrap justify-center gap-1">
      {HAZ.map((x, j) => <button key={x.k} type="button" onClick={() => setI(j)} className={`rounded-full px-2 text-2xl ${j === i ? "bg-[#fde68a]" : ""}`}>{x.e}</button>)}
    </div>
  </>);
}

/* ------------------------------------------------------------------ street: crossing, a helmet, a seat belt */
function StreetLab({ say, mark, done }: Api) {
  const [t, setT] = useState(0), [kid, setKid] = useState<"wait" | "cross" | "mid">("wait"), [helmet, setHelmet] = useState(false), [belt, setBelt] = useState(false);
  useLoop(true, (dt) => setT((x) => x + dt));
  const green = Math.floor(t / 4) % 2 === 1;
  const cross = (where: "zebra" | "mid") => {
    if (where === "mid") { setKid("mid"); say("mid"); setTimeout(() => setKid("wait"), 1500); return; }
    if (!green) { say("red"); return; }
    setKid("cross"); mark("cross"); say("cross"); setTimeout(() => setKid("wait"), 3000);
  };
  const carX = green ? 40 : ((t * 160) % 760) - 120;
  return (<>
    <Stage h={300}>
      <rect x="0" y="0" width="600" height="300" fill="#dcfce7" />
      <rect x="0" y="110" width="600" height="110" fill="#475569" />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x="250" y={115 + i * 18} width="100" height="10" fill="#fff" />)}
      <line x1="0" y1="165" x2="600" y2="165" stroke="#fde047" strokeWidth="3" strokeDasharray="20 16" />
      <E x={carX} y={140} s={50} style={{ transform: "scaleX(-1)", transformBox: "fill-box", transformOrigin: "center" }}>🚗</E>
      <rect x="390" y="20" width="44" height="80" rx="8" fill="#1f2937" />
      <circle cx="412" cy="42" r="14" fill={green ? "#4b5563" : "#ef4444"} /><circle cx="412" cy="78" r="14" fill={green ? "#22c55e" : "#4b5563"} />
      <text x="490" y="64" fontSize="17" fontWeight="700" textAnchor="middle">{green ? "🚶 اعبُر" : "✋ قِف"}</text>
      <E x={kid === "mid" ? 120 : 300} y={kid === "cross" ? 250 - Math.min(1, (t % 4) / 2) * 200 : kid === "mid" ? 170 : 255} s={44}>🧒</E>
      <E x={90} y={262} s={40}>{helmet ? "🚴" : "🚲"}</E>
      <E x={520} y={262} s={40}>{belt ? "🧑‍🦱" : "🚙"}</E>
      {helmet && <text x="90" y="225" fontSize="14" textAnchor="middle">⛑️ خوذة</text>}
      {belt && <text x="520" y="225" fontSize="14" textAnchor="middle">حزامُ الأمان ✔️</text>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Btn on={done.has("cross")} onClick={() => cross("zebra")}>🚸 أعبرُ من ممرِّ المشاة</Btn>
      <Btn onClick={() => cross("mid")}>⚠️ أعبرُ من وسطِ الشارع</Btn>
      <Btn on={helmet} onClick={() => { setHelmet(true); mark("helmet"); say("helmet"); }}>⛑️ ألبسُ الخوذة</Btn>
      <Btn on={belt} onClick={() => { setBelt(true); mark("belt"); say("belt"); }}>🔒 أضعُ حزامَ الأمان</Btn>
    </div>
  </>);
}

export const G3_LABS: Record<string, (a: Api) => ReactNode> = {
  particles: (a) => <ParticlesLab {...a} />, weigh: (a) => <WeighLab {...a} />, separate: (a) => <SeparateLab {...a} />,
  earth: (a) => <EarthLab {...a} />, fossil: (a) => <FossilLab {...a} />, senses: (a) => <SensesLab {...a} />, street: (a) => <StreetLab {...a} />,
};
