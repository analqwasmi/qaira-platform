"use client";
/* Grade 2 science virtual labs (term 2): the body, drinking water, sound, light through materials, a two-pan balance,
 * heat conduction and the changes of state. Every line they say comes from the lesson JSON (msgs), like the Grade 1 labs. */
import { useRef, useState, type ReactNode } from "react";
import { type Api, useLoop, Btn, Stage, E } from "./kit";

/** A short tone for the sound lab (no audio files needed). */
let actx: AudioContext | null = null;
function tone(freq: number, gain: number, dur = 0.9) {
  try {
    actx ??= new AudioContext();
    const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
    o.type = "triangle"; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur);
  } catch { /* no audio */ }
}

/* ------------------------------------------------------------------ body: the internal organs */
const ORGANS = [
  { k: "brain", t: "🧠 الدِّماغ", c: "#f4a6c0" }, { k: "lungs", t: "🫁 الرِّئتان", c: "#ff8fa3" },
  { k: "heart", t: "❤️ القلب", c: "#e63946" }, { k: "stomach", t: "🟠 المعدة", c: "#f4a261" },
] as const;
function BodyLab({ say, mark }: Api) {
  const [on, setOn] = useState<string | null>(null), [t, setT] = useState(0);
  useLoop(true, (dt) => setT((x) => x + dt));
  const pick = (k: string) => { setOn(k); mark(k); say(k); };
  const op = (k: string) => (on === null || on === k ? 1 : 0.25);
  const beat = on === "heart" ? 1 + 0.12 * Math.max(0, Math.sin(t * 7)) : 1, breath = on === "lungs" ? 1 + 0.08 * Math.sin(t * 2.5) : 1;
  return (<>
    <Stage h={340}>
      {/* silhouette */}
      <g fill="#ffe0c2" stroke="#e0a878" strokeWidth="3">
        <circle cx="300" cy="62" r="46" />
        <rect x="282" y="104" width="36" height="22" />
        <rect x="236" y="122" width="128" height="150" rx="40" />
        <rect x="196" y="130" width="34" height="130" rx="17" /><rect x="370" y="130" width="34" height="130" rx="17" />
        <rect x="248" y="262" width="44" height="74" rx="18" /><rect x="308" y="262" width="44" height="74" rx="18" />
      </g>
      <g onClick={() => pick("brain")} style={{ cursor: "pointer" }} opacity={op("brain")}>
        <ellipse cx="300" cy="52" rx="34" ry="24" fill="#f4a6c0" stroke="#c9577d" strokeWidth="3" />
        <path d="M276 48 q12 -14 24 0 q12 -14 24 0 M280 60 q10 -8 20 0 q10 -8 20 0" fill="none" stroke="#c9577d" strokeWidth="2.5" />
      </g>
      <g onClick={() => pick("lungs")} style={{ cursor: "pointer", transformOrigin: "300px 175px", transform: `scale(${breath})` }} opacity={op("lungs")}>
        <ellipse cx="270" cy="175" rx="24" ry="40" fill="#ff8fa3" stroke="#c9184a" strokeWidth="3" />
        <ellipse cx="330" cy="175" rx="24" ry="40" fill="#ff8fa3" stroke="#c9184a" strokeWidth="3" />
        <rect x="296" y="128" width="8" height="26" fill="#c9184a" />
      </g>
      <g onClick={() => pick("heart")} style={{ cursor: "pointer", transformOrigin: "306px 186px", transform: `scale(${beat})` }} opacity={op("heart")}>
        <path d="M306 206 C276 186 286 164 306 176 C326 164 336 186 306 206 Z" fill="#e63946" stroke="#9d0208" strokeWidth="3" />
      </g>
      <g onClick={() => pick("stomach")} style={{ cursor: "pointer" }} opacity={op("stomach")}>
        <path d="M300 226 C340 220 346 250 324 258 C304 266 282 256 288 240 C292 232 300 236 300 226 Z" fill="#f4a261" stroke="#b5651d" strokeWidth="3" />
      </g>
      {on && <text x="500" y="60" fontSize="24" fontWeight="700" textAnchor="middle" fill="#1f2937">{ORGANS.find((o) => o.k === on)!.t}</text>}
      <text x="90" y="60" fontSize="16" textAnchor="middle" fill="#64748b">ألمسُ العضو</text>
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {ORGANS.map((o) => <Btn key={o.k} on={on === o.k} onClick={() => pick(o.k)}>{o.t}</Btn>)}
    </div>
  </>);
}

/* ------------------------------------------------------------------ water: eight cups a day */
function WaterLab({ say, mark }: Api) {
  const [n, setN] = useState(0);
  const drink = () => { if (n >= 8) return; const m = n + 1; setN(m); if (m === 4) say("half"); if (m === 8) { mark("eight"); say("eight"); } };
  const face = n >= 8 ? "😄" : n >= 4 ? "🙂" : "🥵";
  return (<>
    <Stage h={260}>
      <E x={90} y={120} s={90}>{face}</E>
      {Array.from({ length: 8 }, (_, i) => { const x = 190 + (i % 4) * 100, y = 40 + Math.floor(i / 4) * 110, full = i >= n; return (
        <g key={i} onClick={drink} style={{ cursor: "pointer" }}>
          <path d={`M${x} ${y} L${x + 60} ${y} L${x + 52} ${y + 85} L${x + 8} ${y + 85} Z`} fill="#fff" stroke="#94a3b8" strokeWidth="3" />
          {full && <path d={`M${x + 3} ${y + 15} L${x + 57} ${y + 15} L${x + 52} ${y + 85} L${x + 8} ${y + 85} Z`} fill="#4cc9f0" opacity=".8" />}
          {!full && <text x={x + 30} y={y + 55} fontSize="26" textAnchor="middle">✔️</text>}
        </g>); })}
      <text x="90" y="215" fontSize="22" fontWeight="700" textAnchor="middle">{n} / 8</text>
    </Stage>
    <div className="mt-4 flex justify-center"><Btn onClick={drink} disabled={n >= 8}>🥛 أشربُ كوباً</Btn></div>
  </>);
}

/* ------------------------------------------------------------------ sound: soft/loud on a drum, high/low on a ruler */
function SoundLab({ say, mark }: Api) {
  const [drum, setDrum] = useState<{ k: string; t0: number } | null>(null), [ruler, setRuler] = useState<{ k: string; t0: number } | null>(null);
  const [t, setT] = useState(0), tr = useRef(0);
  useLoop(true, (dt) => { tr.current += dt; setT(tr.current); });
  const hit = (k: "soft" | "loud") => { setDrum({ k, t0: tr.current }); tone(196, k === "loud" ? 0.5 : 0.06, 1.2); mark(k); setTimeout(() => say(k), 500); };
  const pluck = (k: "high" | "low") => { setRuler({ k, t0: tr.current }); tone(k === "high" ? 660 : 150, 0.25, 1.4); mark(k); setTimeout(() => say(k), 500); };
  const da = drum ? Math.max(0, 1 - (t - drum.t0) / 1.6) * (drum.k === "loud" ? 1 : 0.3) : 0;
  const ra = ruler ? Math.max(0, 1 - (t - ruler.t0) / 1.8) : 0, rf = ruler?.k === "high" ? 26 : 8, len = ruler?.k === "high" ? 70 : 170;
  const rings = (cx: number, cy: number, a: number, base: number) => a > 0 && [0, 1, 2].map((i) => { const r = base + (((t * 90) + i * 40) % 120); return <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke="#ff9f1c" strokeWidth={2 + 5 * a} opacity={a * (1 - (r - base) / 120)} />; });
  return (<>
    <Stage>
      {rings(160, 170, da, 70)}
      <ellipse cx="160" cy="230" rx="90" ry="22" fill="#b5651d" /><rect x="70" y="160" width="180" height="70" fill="#d97706" /><rect x="70" y="160" width="180" height="70" fill="none" stroke="#92400e" strokeWidth="3" />
      <ellipse cx="160" cy={160 + da * 6 * Math.sin(t * 60)} rx="90" ry="22" fill="#fef3c7" stroke="#92400e" strokeWidth="3" />
      <E x={160} y={100} s={44}>🥁</E>
      <text x="160" y="290" fontSize="18" textAnchor="middle">الطبل</text>
      {/* ruler on a table edge */}
      <rect x="330" y="200" width="150" height="16" fill="#8b5e34" /><rect x="340" y="216" width="14" height="80" fill="#8b5e34" />
      <rect x={480 - 170} y="190" width="170" height="8" fill="#60a5fa" opacity=".35" />
      <g transform={`rotate(${ra * 14 * Math.sin(t * rf)} 480 194)`}><rect x="480" y="190" width={len} height="8" rx="2" fill="#3b82f6" /></g>
      <E x={420} y={176} s={30}>✋</E>
      {rings(480 + len, 194, ra * 0.8, 10)}
      <text x="500" y="290" fontSize="18" textAnchor="middle">المسطرة</text>
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Btn onClick={() => hit("soft")}>🤏 أطرقُ الطبلَ برفق</Btn>
      <Btn onClick={() => hit("loud")}>💪 أطرقُ الطبلَ بقوّة</Btn>
      <Btn onClick={() => pluck("high")}>📏 طرفٌ قصير</Btn>
      <Btn onClick={() => pluck("low")}>📏 طرفٌ طويل</Btn>
    </div>
  </>);
}

/* ------------------------------------------------------------------ light: what lets light through */
const SHEETS = [
  { k: "glass", t: "لوح زجاجيّ", c: "#bae6fd", clear: true }, { k: "wrap", t: "ورق تغليف بلاستيكيّ", c: "#e0f2fe", clear: true },
  { k: "wood", t: "لوح خشبيّ", c: "#a16207", clear: false }, { k: "book", t: "كتاب", c: "#dc2626", clear: false },
  { k: "foil", t: "رقائق الألومنيوم", c: "#9ca3af", clear: false },
] as const;
function LightLab({ say, mark }: Api) {
  const [m, setM] = useState<(typeof SHEETS)[number] | null>(null), [on, setOn] = useState(false);
  const put = (s: (typeof SHEETS)[number]) => { setM(s); setOn(true); mark(s.k); say(s.k); };
  return (<>
    <Stage>
      <rect x="0" y="0" width="600" height="320" fill="#1e293b" />
      <rect x="530" y="20" width="40" height="280" fill="#f1f5f9" />
      <g transform="rotate(45 70 160) matrix(-1 0 0 1 140 0)"><E x={70} y={160} s={56}>🔦</E></g>
      {on && <polygon points={`105,150 105,170 300,${m ? 200 : 260} 300,${m ? 120 : 60}`} fill="#fde68a" opacity=".55" />}
      {on && (!m || m.clear) && <polygon points={`300,${m ? 120 : 60} 300,${m ? 200 : 260} 530,250 530,70`} fill="#fde68a" opacity={m ? 0.4 : 0.55} />}
      {on && (!m || m.clear) && <ellipse cx="550" cy="160" rx="18" ry="80" fill="#fef9c3" />}
      {on && m && !m.clear && <ellipse cx="550" cy="160" rx="18" ry="60" fill="#0f172a" />}
      {m && <rect x="294" y="100" width="14" height="120" fill={m.c} opacity={m.clear ? 0.55 : 1} stroke="#e2e8f0" strokeWidth="2" />}
      {m && <text x="300" y="250" fontSize="18" fill="#fff" textAnchor="middle">{m.t}</text>}
      {m && <text x="300" y="290" fontSize="20" fontWeight="700" fill={m.clear ? "#fde68a" : "#93c5fd"} textAnchor="middle">{m.clear ? "✨ يَنفُذُ منه الضوء: جسمٌ شفّاف" : "🌑 لا يَنفُذُ منه الضوء: جسمٌ معتم"}</text>}
      <text x="550" y="24" fontSize="14" fill="#334155" textAnchor="middle" dominantBaseline="hanging">الحائط</text>
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {SHEETS.map((s) => <Btn key={s.k} on={m?.k === s.k} onClick={() => put(s)}>{s.t}</Btn>)}
    </div>
  </>);
}

/* ------------------------------------------------------------------ balance: comparing masses */
const WEIGHTS = [
  { k: "book", e: "📕", t: "كتاب", w: 3 }, { k: "book2", e: "📗", t: "كتاب مثله", w: 3 }, { k: "eraser", e: "🧽", t: "ممحاة", w: 1 },
  { k: "apple", e: "🍎", t: "تفّاحة", w: 2 }, { k: "stone", e: "🪨", t: "حجر", w: 4 },
] as const;
function BalanceLab({ say, mark }: Api) {
  const [l, setL] = useState<(typeof WEIGHTS)[number] | null>(null), [r, setR] = useState<(typeof WEIGHTS)[number] | null>(null);
  const [ang, setAng] = useState(0);
  const target = l && r ? Math.max(-14, Math.min(14, (r.w - l.w) * 5)) : l ? -14 : r ? 14 : 0;
  useLoop(Math.abs(ang - target) > 0.05, (dt) => setAng((a) => a + (target - a) * Math.min(1, dt * 4)));
  const put = (w: (typeof WEIGHTS)[number]) => {
    if (l?.k === w.k || r?.k === w.k) return;
    const nl = l ?? w, nr = l ? (r ?? w) : r;
    if (l && r) { setL(w); setR(null); return; }
    setL(nl); setR(nr);
    if (nl && nr) { const k = nl.w === nr.w ? "equal" : "heavier"; setTimeout(() => { mark(k); say(k); }, 900); }
  };
  const rad = (ang * Math.PI) / 180, lx = 300 - 170 * Math.cos(rad), ly = 110 - 170 * Math.sin(rad), rx = 300 + 170 * Math.cos(rad), ry = 110 + 170 * Math.sin(rad);
  const pan = (x: number, y: number, it: (typeof WEIGHTS)[number] | null, clear: () => void) => (
    <g onClick={clear} style={{ cursor: it ? "pointer" : undefined }}>
      <line x1={x - 50} y1={y + 70} x2={x} y2={y} stroke="#6b7280" strokeWidth="2" /><line x1={x + 50} y1={y + 70} x2={x} y2={y} stroke="#6b7280" strokeWidth="2" />
      <path d={`M${x - 65} ${y + 70} Q${x} ${y + 105} ${x + 65} ${y + 70} Z`} fill="#fbbf24" stroke="#b45309" strokeWidth="3" />
      {it && <E x={x} y={y + 52} s={46}>{it.e}</E>}
    </g>);
  return (<>
    <Stage>
      <rect x="290" y="110" width="20" height="170" fill="#78716c" /><rect x="220" y="280" width="160" height="20" rx="8" fill="#57534e" />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#44403c" strokeWidth="10" strokeLinecap="round" />
      <circle cx="300" cy="110" r="10" fill="#fbbf24" />
      {pan(lx, ly, l, () => setL(null))}{pan(rx, ry, r, () => setR(null))}
      {l && r && <text x="300" y="30" fontSize="20" fontWeight="700" textAnchor="middle">{l.w === r.w ? "⚖️ الكفّتان متساويتان" : `⬇️ ${l.w > r.w ? l.t : r.t}: كتلتُهُ أكبر`}</text>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {WEIGHTS.map((w) => <Btn key={w.k} on={l?.k === w.k || r?.k === w.k} onClick={() => put(w)}>{w.e} {w.t}</Btn>)}
    </div>
    <p className="mt-3 text-center text-slate">ألمسُ جسماً لأضعَهُ في كفّة، ثمّ جسماً آخرَ للكفّةِ الأخرى. ألمسُ الكفّةَ لأُفرغَها.</p>
  </>);
}

/* ------------------------------------------------------------------ heat: conductors and insulators */
const SPOONS = [
  { k: "metal", t: "ملعقة فلزّيّة (حديد)", c: "#9ca3af", hot: true }, { k: "wood", t: "ملعقة خشبيّة", c: "#b45309", hot: false },
  { k: "plastic", t: "ملعقة بلاستيكيّة", c: "#34d399", hot: false },
] as const;
function HeatLab({ say, mark }: Api) {
  const [sp, setSp] = useState<(typeof SPOONS)[number] | null>(null), [h, setH] = useState(0), hr = useRef(0), said = useRef(false);
  const [t, setT] = useState(0);
  useLoop(true, (dt, el) => {
    setT(el);
    if (!sp) return;
    const target = sp.hot ? 1 : 0.08; hr.current += (target - hr.current) * Math.min(1, dt * 0.9); setH(hr.current);
    if (!said.current && (sp.hot ? hr.current > 0.85 : el > 0)) { said.current = true; setTimeout(() => { mark(sp.k); say(sp.k); }, sp.hot ? 0 : 2500); }
  });
  const put = (s: (typeof SPOONS)[number]) => { setSp(s); hr.current = 0; setH(0); said.current = false; };
  const handle = sp ? `rgb(${Math.round(156 + 99 * h)},${Math.round(163 - 120 * h)},${Math.round(175 - 140 * h)})` : "#ccc";
  return (<>
    <Stage>
      <path d="M150 300 L450 300" stroke="#334155" strokeWidth="10" />
      {[0, 1, 2].map((i) => <E key={i} x={240 + i * 60} y={285} s={30}>🔥</E>)}
      <rect x="170" y="160" width="260" height="110" rx="14" fill="#64748b" /><rect x="160" y="150" width="280" height="18" rx="9" fill="#475569" />
      <rect x="180" y="170" width="240" height="90" rx="10" fill="#38bdf8" opacity=".5" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${230 + i * 60} ${140 - ((t * 30 + i * 20) % 50)} q10 -12 0 -24`} fill="none" stroke="#cbd5e1" strokeWidth="4" opacity=".7" />)}
      {sp && <g transform="rotate(-35 330 200)">
        <rect x="330" y="195" width="200" height="12" rx="6" fill={sp.hot ? handle : sp.c} />
        <ellipse cx="330" cy="201" rx="24" ry="14" fill={sp.c} />
      </g>}
      {/* thermometer on the handle */}
      <rect x="520" y="40" width="22" height="160" rx="11" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
      <rect x="526" y={190 - 140 * (sp ? h : 0)} width="10" height={140 * (sp ? h : 0) + 6} rx="5" fill="#ef4444" />
      <circle cx="531" cy="205" r="16" fill="#ef4444" />
      <text x="531" y="250" fontSize="15" textAnchor="middle">حرارةُ المقبض</text>
      {sp && h > 0.5 && <E x={470} y={70} s={34}>🥵</E>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {SPOONS.map((s) => <Btn key={s.k} on={sp?.k === s.k} onClick={() => put(s)}>🥄 {s.t}</Btn>)}
    </div>
  </>);
}

/* ------------------------------------------------------------------ changes of state: heat and cool water */
type St = "solid" | "liquid" | "gas";
function ChangeLab({ say, mark }: Api) {
  const [st, setSt] = useState<St>("solid"), [t, setT] = useState(0), [busy, setBusy] = useState(false);
  useLoop(true, (dt) => setT((x) => x + dt));
  const go = (dir: "heat" | "cool") => {
    const next: Record<string, [St, string]> = { "solid-heat": ["liquid", "melt"], "liquid-heat": ["gas", "evaporate"], "gas-cool": ["liquid", "condense"], "liquid-cool": ["solid", "freeze"] };
    const n = next[`${st}-${dir}`];
    if (!n) { say(dir === "heat" ? "hot" : "cold"); return; }
    setBusy(true); setTimeout(() => { setSt(n[0]); setBusy(false); mark(n[1]); say(n[1]); }, 900);
  };
  const temp = st === "solid" ? -5 : st === "liquid" ? 25 : 100;
  return (<>
    <Stage>
      <rect x="160" y="250" width="260" height="20" rx="8" fill="#94a3b8" />
      {st === "solid" && <g style={{ transform: busy ? "scale(.85)" : undefined, transformOrigin: "290px 230px", transition: "transform .9s" }}>
        <rect x="245" y="170" width="90" height="80" rx="10" fill="#bae6fd" stroke="#0284c7" strokeWidth="4" /><path d="M260 185 L285 185" stroke="#fff" strokeWidth="5" /></g>}
      {st === "liquid" && <ellipse cx="290" cy="245" rx={busy ? 90 : 120} ry="14" fill="#38bdf8" />}
      {st === "gas" && [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={230 + i * 30 + 10 * Math.sin(t * 2 + i)} cy={230 - ((t * 40 + i * 37) % 200)} r="14" fill="#e2e8f0" opacity=".85" />)}
      <rect x="480" y="40" width="26" height="200" rx="13" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
      <rect x="487" y={230 - (temp + 10) * 1.7} width="12" height={(temp + 10) * 1.7 + 6} rx="6" fill={temp < 0 ? "#3b82f6" : "#ef4444"} />
      <circle cx="493" cy="250" r="18" fill={temp < 0 ? "#3b82f6" : "#ef4444"} />
      <text x="493" y="300" fontSize="20" fontWeight="700" textAnchor="middle">{temp}°س</text>
      <text x="100" y="60" fontSize="22" fontWeight="700" textAnchor="middle">{st === "solid" ? "🧊 صلب" : st === "liquid" ? "💧 سائل" : "♨️ غاز"}</text>
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Btn onClick={() => go("heat")} disabled={busy}>🔥 أُسخّن</Btn>
      <Btn onClick={() => go("cool")} disabled={busy}>❄️ أُبرّد</Btn>
    </div>
  </>);
}

export const G2_LABS: Record<string, (a: Api) => ReactNode> = {
  body: (a) => <BodyLab {...a} />, water: (a) => <WaterLab {...a} />, sound: (a) => <SoundLab {...a} />, light: (a) => <LightLab {...a} />,
  balance: (a) => <BalanceLab {...a} />, heat: (a) => <HeatLab {...a} />, change: (a) => <ChangeLab {...a} />,
};
