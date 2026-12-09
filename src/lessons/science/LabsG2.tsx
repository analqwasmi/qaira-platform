"use client";
/* Grade 2 science virtual labs (term 2): the body, drinking water, sound, light through materials, a two-pan balance,
 * heat conduction and the changes of state. Every line they say comes from the lesson JSON (msgs), like the Grade 1 labs. */
import { useRef, useState, type ReactNode } from "react";
import { type Api, useLoop, Btn, Stage } from "./kit";
import { LabRoom, Torch, Beam, Sheet, Plate } from "./props";
import { Apple, Book, Stone, Eraser, Balance, Glass, Child, Drum, Pot, Burner, Thermo, Spoon } from "./props2";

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
  { k: "brain", t: "الدِّماغ" }, { k: "lungs", t: "الرِّئتان" }, { k: "heart", t: "القلب" }, { k: "stomach", t: "المعدة" },
] as const;
function BodyLab({ say, mark }: Api) {
  const [on, setOn] = useState<string | null>(null), [t, setT] = useState(0);
  useLoop(true, (dt) => setT((x) => x + dt));
  const pick = (k: string) => { setOn(k); mark(k); say(k); };
  const op = (k: string) => (on === null || on === k ? 1 : 0.3);
  const beat = on === "heart" ? 1 + 0.1 * Math.max(0, Math.sin(t * 7)) : 1, breath = on === "lungs" ? 1 + 0.07 * Math.sin(t * 2.5) : 1;
  return (<>
    <Stage h={340}>
      <defs>
        <radialGradient id="bdbg" cx=".5" cy=".4" r=".8"><stop offset="0" stopColor="#f5f9fc" /><stop offset="1" stopColor="#c9d8e4" /></radialGradient>
        <linearGradient id="bdskin" x1="0" x2="1"><stop offset="0" stopColor="#d9a27a" /><stop offset=".35" stopColor="#f6d2b4" /><stop offset=".7" stopColor="#f0c39e" /><stop offset="1" stopColor="#c98e66" /></linearGradient>
        <radialGradient id="bdbrain" cx=".4" cy=".35" r=".8"><stop offset="0" stopColor="#ffd3e0" /><stop offset="1" stopColor="#d77a98" /></radialGradient>
        <radialGradient id="bdlung" cx=".4" cy=".3" r=".9"><stop offset="0" stopColor="#ffb3bf" /><stop offset=".7" stopColor="#e0697f" /><stop offset="1" stopColor="#a8364d" /></radialGradient>
        <radialGradient id="bdheart" cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#ff6b6b" /><stop offset=".6" stopColor="#c81d25" /><stop offset="1" stopColor="#6e0b10" /></radialGradient>
        <radialGradient id="bdstom" cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#ffc9a8" /><stop offset=".7" stopColor="#e8875a" /><stop offset="1" stopColor="#a8532c" /></radialGradient>
      </defs>
      <rect width="600" height="340" fill="url(#bdbg)" />
      <g fill="url(#bdskin)">
        <ellipse cx="300" cy="62" rx="44" ry="50" />
        <rect x="284" y="104" width="32" height="24" />
        <path d="M236 150 q0 -28 30 -30 h68 q30 2 30 30 l-6 120 q-2 12 -14 12 h-88 q-12 0 -14 -12z" />
        <rect x="196" y="132" width="34" height="132" rx="17" transform="rotate(8 213 132)" /><rect x="370" y="132" width="34" height="132" rx="17" transform="rotate(-8 387 132)" />
        <rect x="252" y="270" width="42" height="70" rx="18" /><rect x="306" y="270" width="42" height="70" rx="18" />
      </g>
      <g onClick={() => pick("brain")} style={{ cursor: "pointer" }} opacity={op("brain")}>
        <path d="M266 58 q-4 -34 34 -36 q38 2 34 36 q2 18 -14 20 h-40 q-16 -2 -14 -20z" fill="url(#bdbrain)" stroke="#a84f6e" strokeWidth="2" />
        <path d="M300 24 v52 M274 44 q8 -8 14 0 q6 8 12 0 M302 40 q8 -8 14 0 q6 8 12 -2 M272 62 q10 -6 16 2 M312 60 q8 -6 16 2" fill="none" stroke="#a84f6e" strokeWidth="1.8" />
      </g>
      <g onClick={() => pick("lungs")} style={{ cursor: "pointer", transformOrigin: "300px 180px", transform: `scale(${breath})` }} opacity={op("lungs")}>
        <path d="M296 136 v24 l-18 10 M304 136 v24 l18 10" stroke="#e8e3dc" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M290 156 q-30 -8 -40 30 q-8 34 6 44 q20 8 34 -6z" fill="url(#bdlung)" stroke="#8a2a3c" strokeWidth="2" />
        <path d="M310 156 q30 -8 40 30 q8 34 -6 44 q-20 8 -34 -6z" fill="url(#bdlung)" stroke="#8a2a3c" strokeWidth="2" />
        <path d="M270 180 q8 6 14 0 M326 180 q-8 6 -14 0 M266 204 q10 6 20 0 M334 204 q-10 6 -20 0" stroke="#8a2a3c" strokeOpacity=".5" fill="none" />
      </g>
      <g onClick={() => pick("heart")} style={{ cursor: "pointer", transformOrigin: "308px 196px", transform: `scale(${beat})` }} opacity={op("heart")}>
        <path d="M304 172 q2 -14 12 -16 M314 172 q4 -12 12 -12" stroke="#c81d25" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M308 222 C284 206 286 176 304 180 C312 168 332 176 326 196 C322 208 316 214 308 222 Z" fill="url(#bdheart)" stroke="#5a0a0e" strokeWidth="2" />
      </g>
      <g onClick={() => pick("stomach")} style={{ cursor: "pointer" }} opacity={op("stomach")}>
        <path d="M296 230 q4 14 22 14 q22 -2 24 18 q0 20 -26 18 q-30 -4 -34 -22 q-2 -12 6 -16 q4 -6 2 -12z" fill="url(#bdstom)" stroke="#8a4220" strokeWidth="2" />
      </g>
      {on && <Plate x={490} y={50}>{ORGANS.find((o) => o.k === on)!.t}</Plate>}
      <text x="100" y="50" fontSize="16" textAnchor="middle" fill="#64748b">ألمسُ العضو</text>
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
  return (<>
    <Stage h={280}>
      <LabRoom h={280} bench={240} id="wtr" />
      <Child x={90} y={238} s={1.05} mood={n >= 8 ? "happy" : n >= 4 ? "calm" : "hot"} shirt="#e0634a" />
      {Array.from({ length: 8 }, (_, i) => { const x = 230 + (i % 4) * 92, y = i < 4 ? 126 : 238, full = i >= n; return (
        <g key={i} onClick={drink} style={{ cursor: "pointer" }}>
          {i < 4 && <rect x={x - 40} y={y} width="80" height="6" rx="2" fill="#b98a55" />}
          <Glass x={x} y={y} w={52} h={78} id={`wg${i}`}>{full && <rect x={x - 30} y={y - 66} width="60" height="70" fill="#7cc8f0" opacity=".6" />}</Glass>
        </g>); })}
      <Plate x={90} y={30}>{`${n} / 8`}</Plate>
    </Stage>
    <div className="mt-4 flex justify-center"><Btn onClick={drink} disabled={n >= 8}>أشربُ كوباً</Btn></div>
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
      <LabRoom bench={250} id="snd" />
      {rings(160, 180, da, 70)}
      <Drum x={160} y={250} w={190} h={86} t={t} shake={da} />
      <g transform={`translate(${200 - 60 * Math.max(0, 1 - (t - (drum?.t0 ?? -9)) * 3)} ${120 + 40 * Math.max(0, 1 - (t - (drum?.t0 ?? -9)) * 3)}) rotate(-30)`}>
        <rect x="0" y="-4" width="90" height="8" rx="4" fill="#c9935a" /><circle cx="0" cy="0" r="9" fill="#f3e2b3" stroke="#a87a3a" /></g>
      <text x="160" y="290" fontSize="17" fontWeight="700" textAnchor="middle" fill="#fff">الطبل</text>
      <rect x="250" y="236" width="150" height="14" fill="#7a4f26" />
      <rect x={400 - 170} y="230" width="170" height="8" fill="#e8c35a" opacity=".55" />
      <g transform={`rotate(${ra * 14 * Math.sin(t * rf)} 400 234)`}><rect x="400" y="230" width={len} height="8" rx="2" fill="#f2c94c" stroke="#a87a1a" />
        {Array.from({ length: Math.floor(len / 10) }, (_, i) => <line key={i} x1={404 + i * 10} x2={404 + i * 10} y1="230" y2={i % 5 ? 234 : 236} stroke="#6b4c0d" />)}</g>
      <g transform="translate(330 222)"><path d="M-30 6 q0 -16 20 -18 h44 q10 0 10 8 q0 8 -10 8 h-20 v4 h-44z" fill="#f1c7a3" stroke="#d9a27a" /></g>
      {rings(400 + len, 234, ra * 0.8, 10)}
      <text x="440" y="290" fontSize="17" fontWeight="700" textAnchor="middle" fill="#fff">المسطرة</text>
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Btn onClick={() => hit("soft")}>أطرقُ الطبلَ برفق</Btn>
      <Btn onClick={() => hit("loud")}>أطرقُ الطبلَ بقوّة</Btn>
      <Btn onClick={() => pluck("high")}>طرفٌ قصير</Btn>
      <Btn onClick={() => pluck("low")}>طرفٌ طويل</Btn>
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
  const kind = !m ? null : m.k === "glass" ? "glass" : m.k === "wrap" ? "glass" : m.k === "wood" ? "wood" : m.k === "foil" ? "metal" : "card";
  return (<>
    <Stage h={280}>
      <LabRoom h={280} bench={230} id="lgt" tone="dark" />
      <Torch x={70} y={140} dir={1} on={on} />
      {on && <Beam x1={78} y1={140} x2={300} yTop={80} yBot={200} id="lgb1" />}
      {on && (!m || m.clear) && <Beam x1={306} y1={140} x2={530} yTop={52} yBot={222} id="lgb2" o={m?.k === "wrap" ? 0.5 : 0.7} />}
      {kind && <Sheet x={306} y={230} h={170} kind={kind} w={m?.k === "book" ? 26 : 12} />}
      {m?.k === "book" && <rect x="293" y="62" width="26" height="164" fill="#c0392b" stroke="#7a1d12" />}
      {m?.k === "wrap" && <rect x="300" y="62" width="12" height="164" fill="#eaf6ff" opacity=".45" />}
      <Sheet x={538} y={230} h={200} kind="screen" w={14} />
      {on && (!m || m.clear) && <ellipse cx="531" cy="138" rx="6" ry="72" fill="#fff6c2" opacity=".85" />}
      {on && m && !m.clear && <ellipse cx="531" cy="138" rx="6" ry="60" fill="#000" opacity=".35" />}
      {m && <Plate x={300} y={258}>{m.clear ? `${m.t}: يَنفُذُ منه الضوء` : `${m.t}: لا يَنفُذُ منه الضوء`}</Plate>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {SHEETS.map((s) => <Btn key={s.k} on={m?.k === s.k} onClick={() => put(s)}>{s.t}</Btn>)}
    </div>
  </>);
}

/* ------------------------------------------------------------------ balance: comparing masses */
const WEIGHTS = [
  { k: "book", t: "كتاب", w: 3 }, { k: "book2", t: "كتاب مثله", w: 3 }, { k: "eraser", t: "ممحاة", w: 1 },
  { k: "apple", t: "تفّاحة", w: 2 }, { k: "stone", t: "حجر", w: 4 },
] as const;
function Thing({ k, x, y }: { k: string; x: number; y: number }) {
  if (k === "book") return <Book x={x} y={y} w={84} h={20} c="#c0392b" />;
  if (k === "book2") return <Book x={x} y={y} w={84} h={20} c="#2e8b57" />;
  if (k === "eraser") return <Eraser x={x} y={y} s={1.1} />;
  if (k === "apple") return <Apple x={x} y={y - 26} r={27} id={`bl${x | 0}`} />;
  return <Stone x={x} y={y} s={1.2} id={`bs${x | 0}`} />;
}
function BalanceLab({ say, mark }: Api) {
  const [l, setL] = useState<(typeof WEIGHTS)[number] | null>(null), [r, setR] = useState<(typeof WEIGHTS)[number] | null>(null);
  const [ang, setAng] = useState(0);
  const target = l && r ? Math.max(-12, Math.min(12, (r.w - l.w) * 5)) : l ? -12 : r ? 12 : 0;
  useLoop(Math.abs(ang - target) > 0.05, (dt) => setAng((a) => a + (target - a) * Math.min(1, dt * 3)));
  const put = (w: (typeof WEIGHTS)[number]) => {
    if (l?.k === w.k || r?.k === w.k) return;
    const nl = l ?? w, nr = l ? (r ?? w) : r;
    if (l && r) { setL(w); setR(null); return; }
    setL(nl); setR(nr);
    if (nl && nr) { const k = nl.w === nr.w ? "equal" : "heavier"; setTimeout(() => { mark(k); say(k); }, 900); }
  };
  return (<>
    <Stage h={340}>
      <LabRoom h={340} bench={300} id="blr" />
      <Balance y={318} ang={ang} id="blb"
        left={(x, y) => l && <g onClick={() => setL(null)} style={{ cursor: "pointer" }}><Thing k={l.k} x={x} y={y} /></g>}
        right={(x, y) => r && <g onClick={() => setR(null)} style={{ cursor: "pointer" }}><Thing k={r.k} x={x} y={y} /></g>} />
      {l && r && <Plate x={300} y={30}>{l.w === r.w ? "الكفّتان متساويتان" : `${l.w > r.w ? l.t : r.t}: كتلتُهُ أكبر`}</Plate>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {WEIGHTS.map((w) => <Btn key={w.k} on={l?.k === w.k || r?.k === w.k} onClick={() => put(w)}>{w.t}</Btn>)}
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
  return (<>
    <Stage>
      <LabRoom bench={290} id="hlr" />
      <Burner x={290} y={262} t={t} w={170} />
      <Pot x={290} y={262} w={220} h={100} id="hpot" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${240 + i * 50} ${150 - ((t * 30 + i * 20) % 50)} q10 -12 0 -24`} fill="none" stroke="#fff" strokeWidth="5" opacity=".6" strokeLinecap="round" />)}
      {sp && <Spoon x={330} y={178} len={200} rot={-35} mat={sp.k as "metal" | "wood" | "plastic"} heat={h} />}
      <Thermo x={540} y={230} h={190} v={sp ? h : 0.05} />
      <text x="540" y="262" fontSize="14" fontWeight="700" textAnchor="middle" fill="#fff">حرارةُ المقبض</text>
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      {SPOONS.map((s) => <Btn key={s.k} on={sp?.k === s.k} onClick={() => put(s)}>{s.t}</Btn>)}
    </div>
  </>);
}

/* ------------------------------------------------------------------ changes of state: heat and cool water */
type St = "solid" | "liquid" | "gas";
function ChangeLab({ say, mark }: Api) {
  const [st, setSt] = useState<St>("solid"), [t, setT] = useState(0), [busy, setBusy] = useState(false), [dir, setDir] = useState<"heat" | "cool">("heat");
  useLoop(true, (dt) => setT((x) => x + dt));
  const go = (dir: "heat" | "cool") => {
    setDir(dir);
    const next: Record<string, [St, string]> = { "solid-heat": ["liquid", "melt"], "liquid-heat": ["gas", "evaporate"], "gas-cool": ["liquid", "condense"], "liquid-cool": ["solid", "freeze"] };
    const n = next[`${st}-${dir}`];
    if (!n) { say(dir === "heat" ? "hot" : "cold"); return; }
    setBusy(true); setTimeout(() => { setSt(n[0]); setBusy(false); mark(n[1]); say(n[1]); }, 900);
  };
  const temp = st === "solid" ? -5 : st === "liquid" ? 25 : 100;
  return (<>
    <Stage>
      <LabRoom bench={290} id="chr" />
      <Burner x={290} y={262} t={t} w={160} on={busy && dir === "heat"} />
      <ellipse cx="290" cy="262" rx="120" ry="14" fill="#cfd6dd" stroke="#8a96a3" strokeWidth="2" />
      {st === "solid" && <g style={{ transform: busy ? "scale(.8)" : undefined, transformOrigin: "290px 255px", transition: "transform .9s" }}>
        <defs><linearGradient id="chice" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset=".5" stopColor="#bfe6fb" /><stop offset="1" stopColor="#6fb6dd" /></linearGradient></defs>
        <path d="M245 258 v-62 l22 -14 h66 v62 l-22 14z" fill="url(#chice)" stroke="#6fb6dd" /><path d="M245 196 l22 -14 h66 l-22 14z" fill="#e9f7ff" /><path d="M311 196 l22 -14 v62 l-22 14z" fill="#8cc8ea" />
        <path d="M258 210 l30 0 M256 222 l12 0" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></g>}
      {st === "liquid" && <ellipse cx="290" cy="258" rx={busy ? 80 : 108} ry="10" fill="#7cc8f0" opacity=".85" />}
      {st === "gas" && [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={230 + i * 30 + 10 * Math.sin(t * 2 + i)} cy={240 - ((t * 40 + i * 37) % 200)} r={12 + ((t * 40 + i * 37) % 200) / 20} fill="#eef2f6" opacity={0.85 - ((t * 40 + i * 37) % 200) / 260} />)}
      <Thermo x={500} y={250} h={210} v={(temp + 10) / 115} c={temp < 0 ? "#3b82f6" : "#e23d3d"} />
      <text x="500" y="282" fontSize="18" fontWeight="700" textAnchor="middle" fill="#fff">{temp}°س</text>
      <Plate x={110} y={40}>{st === "solid" ? "صلب" : st === "liquid" ? "سائل" : "غاز"}</Plate>
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Btn onClick={() => go("heat")} disabled={busy}>أُسخّن</Btn>
      <Btn onClick={() => go("cool")} disabled={busy}>أُبرّد</Btn>
    </div>
  </>);
}

export const G2_LABS: Record<string, (a: Api) => ReactNode> = {
  body: (a) => <BodyLab {...a} />, water: (a) => <WaterLab {...a} />, sound: (a) => <SoundLab {...a} />, light: (a) => <LightLab {...a} />,
  balance: (a) => <BalanceLab {...a} />, heat: (a) => <HeatLab {...a} />, change: (a) => <ChangeLab {...a} />,
};
