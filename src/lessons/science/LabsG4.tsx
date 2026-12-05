"use client";
/* Grade 4 science virtual labs (term 2): light in straight lines, reflection, see-through materials, shadows,
 * day and night, the seasons, forces and friction, energy changes, a simple circuit, conductors and insulators.
 * Every line they say comes from the lesson JSON (msgs) and is shown as a caption, like the Grade 2 and 3 labs. */
import { useEffect, useState, type ReactNode } from "react";
import { type Api, useLoop, Btn, Stage, E } from "./kit";
import { Globe, isDay } from "../globe";
import { Starfield, Sun, useClock } from "../social/space";

/* ------------------------------------------------------------------ rays: light travels in straight lines */
function RaysLab({ say, mark }: Api) {
  const [shift, setShift] = useState(false), [block, setBlock] = useState(false), [on, setOn] = useState(false);
  const cards = [170, 250, 330, 410];
  const stopAt = !on ? null : block ? 290 : shift ? 250 : 520;
  const go = (s: boolean, b: boolean) => {
    setOn(true); setShift(s); setBlock(b);
    if (b) { mark("block"); say("block"); } else if (s) { mark("shift"); say("shift"); } else { mark("aligned"); say("aligned"); }
  };
  return (<>
    <Stage h={280}>
      <rect x="0" y="220" width="600" height="60" fill="#d6b48a" />
      <E x={60} y={170} s={56}>🕯️</E>
      {stopAt !== null && <><line x1="74" y1="150" x2={stopAt} y2="150" stroke="#facc15" strokeWidth="10" opacity=".75" />
        <line x1="74" y1="150" x2={stopAt} y2="150" stroke="#fde047" strokeWidth="3" /></>}
      {cards.map((x, i) => { const dy = shift && i === 1 ? 46 : 0; return (<g key={x}>
        <rect x={x - 6} y={92 + dy} width="12" height={128 - dy} fill="#c08a4a" stroke="#7c4a12" strokeWidth="2" />
        <circle cx={x} cy={150 + dy} r="6" fill="#1f2937" /></g>); })}
      {block && <rect x="284" y="96" width="12" height="124" fill="#94a3b8" stroke="#334155" strokeWidth="2" />}
      <rect x="520" y="70" width="16" height="150" fill="#f8fafc" stroke="#334155" strokeWidth="3" />
      {stopAt === 520 && <circle cx="522" cy="150" r="16" fill="#fde047" opacity=".9" />}
      <text x="528" y="58" fontSize="15" textAnchor="middle">الحاجز</text>
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Btn on={on && !shift && !block} onClick={() => go(false, false)}>📏 الثقوبُ على استقامةٍ واحدة</Btn>
      <Btn on={shift} onClick={() => go(true, false)}>↕️ أُزيحُ القرصَ الثاني</Btn>
      <Btn on={block} onClick={() => go(false, true)}>📦 أضعُ قطعةَ كرتونٍ بينَ الأقراص</Btn>
    </div>
  </>);
}

/* ------------------------------------------------------------------ reflect: regular and diffuse reflection */
const SURF = [{ k: "mirror", t: "🪞 مرآة", smooth: true }, { k: "calm", t: "🏞️ ماءٌ ساكن", smooth: true },
  { k: "wall", t: "🧱 جدار", smooth: false }, { k: "wavy", t: "🌊 ماءٌ متحرّك", smooth: false }] as const;
function ReflectLab({ say, mark }: Api) {
  const [s, setS] = useState<(typeof SURF)[number] | null>(null);
  const pick = (x: (typeof SURF)[number]) => { setS(x); say(x.k); mark(x.smooth ? "smooth" : "rough"); };
  const xs = [190, 260, 330], out = s ? (s.smooth ? [45, 45, 45] : [20, 70, 40]) : [];
  return (<>
    <Stage h={300}>
      {xs.map((x, i) => <g key={x}>
        <line x1={x - 140} y1="80" x2={x} y2="220" stroke="#ef4444" strokeWidth="3" markerEnd="" />
        <polygon points={`${x - 8},${212} ${x},${220} ${x - 12},${222}`} fill="#ef4444" />
        {s && (() => { const a = (out[i] * Math.PI) / 180, l = 170, ex = x + l * Math.cos(a), ey = 220 - l * Math.sin(a);
          return <line x1={x} y1="220" x2={ex} y2={ey} stroke="#2563eb" strokeWidth="3" />; })()}
      </g>)}
      {!s && <rect x="120" y="220" width="320" height="12" fill="#cbd5e1" />}
      {s?.k === "mirror" && <rect x="120" y="220" width="320" height="12" fill="#bae6fd" stroke="#0369a1" strokeWidth="2" />}
      {s?.k === "calm" && <rect x="120" y="220" width="320" height="16" fill="#38bdf8" />}
      {s?.k === "wall" && <path d="M120 220 l20 -8 l20 10 l20 -9 l20 8 l20 -10 l20 9 l20 -7 l20 10 l20 -9 l20 8 l20 -10 l20 9 l20 -8 l20 10 l20 -9 l0 20 l-320 0z" fill="#b45309" />}
      {s?.k === "wavy" && <path d="M120 222 q20 -14 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 l0 20 l-320 0z" fill="#0ea5e9" />}
      <text x="70" y="70" fontSize="15" fill="#ef4444">أشعّةٌ ساقطة</text>
      {s && <text x="480" y="70" fontSize="15" fill="#2563eb" textAnchor="middle">أشعّةٌ منعكسة</text>}
      {s && <text x="300" y="270" fontSize="18" fontWeight="700" textAnchor="middle">{s.smooth ? "انعكاسٌ منتظم" : "انعكاسٌ غيرُ منتظم"}</text>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">{SURF.map((x) => <Btn key={x.k} on={s?.k === x.k} onClick={() => pick(x)}>{x.t}</Btn>)}</div>
  </>);
}

/* ------------------------------------------------------------------ seethru: transparent, translucent, opaque */
const MATS = [{ k: "glass", t: "🪟 زجاج", pass: 1 }, { k: "paper", t: "📜 ورقٌ مقوًّى رقيق", pass: 0.45 }, { k: "wood", t: "🪵 خشب", pass: 0 }] as const;
function SeeThruLab({ say, mark }: Api) {
  const [m, setM] = useState<(typeof MATS)[number] | null>(null);
  const pick = (x: (typeof MATS)[number]) => { setM(x); mark(x.k); say(x.k); };
  return (<>
    <Stage h={260}>
      <E x={60} y={130} s={52}>🔦</E>
      <polygon points="86,120 300,70 300,190 86,140" fill="#fde047" opacity=".6" />
      {m && m.pass > 0 && <polygon points="312,70 530,40 530,220 312,190" fill="#fde047" opacity={0.6 * m.pass} />}
      {m && m.pass === 0 && <polygon points="312,70 530,40 530,220 312,190" fill="#1f2937" opacity=".25" />}
      <rect x="300" y="60" width="12" height="140" fill={m?.k === "glass" ? "#bae6fd" : m?.k === "paper" ? "#fef3c7" : m?.k === "wood" ? "#a16207" : "#e2e8f0"} stroke="#334155" strokeWidth="2" opacity={m?.k === "glass" ? 0.7 : 1} />
      <rect x="530" y="30" width="14" height="200" fill="#f8fafc" stroke="#334155" strokeWidth="3" />
      {m && <text x="420" y="248" fontSize="18" fontWeight="700" textAnchor="middle">{m.pass === 1 ? "مادّةٌ شفّافة" : m.pass > 0 ? "مادّةٌ شبهُ شفّافة" : "مادّةٌ معتمة"}</text>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">{MATS.map((x) => <Btn key={x.k} on={m?.k === x.k} onClick={() => pick(x)}>{x.t}</Btn>)}</div>
  </>);
}

/* ------------------------------------------------------------------ shadow: the Sun's place and the torch's distance */
const SUNS = { morning: { x: 70, y: 200 }, noon: { x: 300, y: 40 }, evening: { x: 530, y: 200 } } as const;
function ShadowLab({ say, mark }: Api) {
  const [mode, setMode] = useState<"sun" | "torch">("sun"), [sun, setSun] = useState<keyof typeof SUNS | null>(null), [d, setD] = useState<"near" | "far" | null>(null);
  const tree = { x: 300, y: 240 };
  let shadow: ReactNode = null;
  if (mode === "sun" && sun) {
    const w = sun === "morning" ? 200 : sun === "noon" ? 0 : -200;
    shadow = <ellipse cx={tree.x + w / 2} cy={tree.y + 4} rx={Math.abs(w) / 2 + 14} ry="9" fill="#1f2937" opacity=".45" />;
  }
  const size = d === "near" ? 150 : d === "far" ? 80 : 0;
  return (<>
    <Stage h={300}>
      {mode === "sun" ? <>
        <rect x="0" y="240" width="600" height="60" fill="#86efac" />
        {sun && <E x={SUNS[sun].x} y={SUNS[sun].y} s={48}>☀️</E>}
        {shadow}
        <E x={tree.x} y={tree.y - 40} s={84}>🌳</E>
        <text x="40" y="285" fontSize="15">الشرق</text><text x="560" y="285" fontSize="15" textAnchor="end">الغرب</text>
      </> : <>
        <rect x="0" y="230" width="600" height="70" fill="#d6b48a" />
        <rect x="500" y="40" width="14" height="190" fill="#f8fafc" stroke="#334155" strokeWidth="3" />
        {d && <rect x="496" y={140 - size / 2} width="8" height={size} rx="3" fill="#1f2937" opacity=".55" />}
        {d && <E x={d === "near" ? 250 : 80} y={150} s={48}>🔦</E>}
        <E x={380} y={175} s={64}>🧸</E>
      </>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Btn on={mode === "sun" && sun === "morning"} onClick={() => { setMode("sun"); setSun("morning"); mark("morning"); say("morning"); }}>🌅 الصباح</Btn>
      <Btn on={mode === "sun" && sun === "noon"} onClick={() => { setMode("sun"); setSun("noon"); mark("noon"); say("noon"); }}>☀️ الظهيرة</Btn>
      <Btn on={mode === "sun" && sun === "evening"} onClick={() => { setMode("sun"); setSun("evening"); mark("evening"); say("evening"); }}>🌇 المساء</Btn>
      <Btn on={mode === "torch" && d === "near"} onClick={() => { setMode("torch"); setD("near"); mark("near"); say("near"); }}>🔦 المصباحُ قريب</Btn>
      <Btn on={mode === "torch" && d === "far"} onClick={() => { setMode("torch"); setD("far"); mark("far"); say("far"); }}>🔦 المصباحُ بعيد</Btn>
    </div>
  </>);
}

/* ------------------------------------------------------------------ spin: the Earth turns on its axis */
function SpinLab({ say, mark, done }: Api) {
  const [a, setA] = useState(0), [run, setRun] = useState(false), [hours, setHours] = useState(0), [turn, setTurn] = useState<number | null>(null);
  const t = useClock(true);
  useLoop(run, (dt) => {
    setA((x) => Math.min(360, x + dt * 40));
    setHours((h) => Math.min(24, h + (dt * 40) / 15));
  });
  useLoop(turn !== null, (dt) => setA((x) => { const n = x + dt * 60; if (turn !== null && n >= turn) { setTurn(null); return turn % 360; } return n; }));
  useEffect(() => { if (run && a >= 360) { setRun(false); setA(0); mark("full"); say("full"); } }, [run, a, mark, say]);
  /* the Sun is to the left; the face we look at is 50° east of the noon line, so most of the disc is lit and a crescent is in night */
  const centerLon = 36 + 30 - a, sun: [number, number] = [centerLon - 50, 0];
  const jo: [number, number] = [36, 31], day = isDay(jo, sun);
  const check = () => { mark(day ? "day" : "night"); say(day ? "day" : "night"); };
  const cx = 380, cy = 160, r = 120;
  return (<>
    <Stage h={320}>
      <Starfield w={600} h={320} id="spn" t={t} n={110} />
      <Sun x={-40} y={160} r={120} t={t} id="spn" />
      {[-90, -45, 0, 45, 90].map((d) => <line key={d} x1="85" y1={160 + d} x2={cx - Math.sqrt(Math.max(0, r * r - d * d)) - 4} y2={160 + d} stroke="#ffe08a" strokeOpacity={0.35 - Math.abs(d) / 400} strokeWidth="2" strokeDasharray="12 10" strokeDashoffset={-t * 30} />)}
      <line x1={cx + Math.sin(23.4 * Math.PI / 180) * (r + 30)} y1={cy - Math.cos(23.4 * Math.PI / 180) * (r + 30)} x2={cx - Math.sin(23.4 * Math.PI / 180) * (r + 30)} y2={cy + Math.cos(23.4 * Math.PI / 180) * (r + 30)} stroke="#f87171" strokeWidth="2.5" strokeDasharray="8 6" opacity=".9" />
      <Globe cx={cx} cy={cy} r={r} center={[centerLon, 20]} sun={sun} id="spnG" tilt={23.4} marks={[{ lon: 36, lat: 31, label: "بلدي" }]} />
      <text x={cx - 90} y="306" fill="#fde68a" fontSize="15" textAnchor="middle">☀️ نهار</text><text x={cx + 110} y="306" fill="#94a3b8" fontSize="15" textAnchor="middle">🌙 ليل</text>
      <g transform="translate(540 36)"><rect x="-52" y="-18" width="104" height="36" rx="18" fill="#0b1226" fillOpacity=".8" stroke="#fde68a" strokeOpacity=".4" />
        <text x="0" y="1" fill="#fff" fontSize="17" fontWeight="700" textAnchor="middle" dominantBaseline="central">⏱️ {Math.round(hours)} ساعة</text></g>
      {done.has("full") && <text x="540" y="76" fill="#86efac" fontSize="15" textAnchor="middle">دورةٌ كاملة = ٢٤ ساعة</text>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Btn onClick={() => { if (!run && turn === null) setTurn(a + 45); }}>🔄 أديرُ الأرضَ قليلاً</Btn>
      <Btn on={run} onClick={() => { setA(0); setHours(0); setRun(true); }}>▶️ دورةٌ كاملة</Btn>
      <Btn onClick={check}>❓ ليلٌ أم نهارٌ في بلدي؟</Btn>
    </div>
  </>);
}

/* ------------------------------------------------------------------ orbit: the seasons in the northern half */
const POS = [{ k: "spring", x: 300, y: 50, t: "ربيع" }, { k: "summer", x: 90, y: 150, t: "صيف" }, { k: "autumn", x: 300, y: 250, t: "خريف" }, { k: "winter", x: 510, y: 150, t: "شتاء" }] as const;
function OrbitLab({ say, mark, done }: Api) {
  const [p, setP] = useState<(typeof POS)[number] | null>(null);
  const t = useClock(true);
  const pick = (x: (typeof POS)[number]) => { setP(x); mark(x.k); say(x.k); };
  return (<>
    <Stage h={300}>
      <Starfield w={600} h={300} id="orb" t={t} n={100} />
      <ellipse cx="300" cy="150" rx="210" ry="100" fill="none" stroke="#9fb3d9" strokeOpacity=".35" strokeWidth="1.5" />
      <ellipse cx="300" cy="150" rx="210" ry="100" fill="none" stroke="#fde68a" strokeOpacity=".6" strokeWidth="2" strokeDasharray="4 16" strokeDashoffset={-t * 20} />
      <Sun x={300} y={150} r={34} t={t} id="orb" />
      {POS.map((x) => { const on = p?.k === x.k, dx = 300 - x.x, dy = 150 - x.y, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, rr = on ? 30 : 25;
        const cen: [number, number] = [20 + t * 30, 15]; return (<g key={x.k} onClick={() => pick(x)} style={{ cursor: "pointer" }}>
        {on && <circle cx={x.x} cy={x.y} r={rr + 8} fill="none" stroke="#fde047" strokeWidth="2.5" opacity={0.6 + 0.4 * Math.sin(t * 4)} />}
        <line x1={x.x + Math.sin(0.41) * (rr + 14)} y1={x.y - Math.cos(0.41) * (rr + 14)} x2={x.x - Math.sin(0.41) * (rr + 14)} y2={x.y + Math.cos(0.41) * (rr + 14)} stroke="#f87171" strokeWidth="2" />
        <Globe cx={x.x} cy={x.y} r={rr} center={cen} sun={[cen[0] + 88 * ux, cen[1] - 88 * uy]} id={`orb${x.k}`} tilt={23.4} highlight={[]} />
        <text x={x.x + Math.sin(0.41) * (rr + 22)} y={x.y - Math.cos(0.41) * (rr + 22)} fill="#cbd5e1" fontSize="12" textAnchor="middle">ش</text>
        {done.has(x.k) && <text x={x.x} y={x.y + rr + 24} fill="#fde68a" fontSize="15" fontWeight="700" textAnchor="middle">{x.t}</text>}
      </g>); })}
      <text x="300" y="293" fill="#94a3b8" fontSize="13" textAnchor="middle">ألمسُ الأرضَ في كلِّ موقعٍ لأعرفَ الفصلَ في نصفِ الكرةِ الشماليّ</text>
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">{POS.map((x, i) => <Btn key={x.k} on={p?.k === x.k} onClick={() => pick(x)}>🌍 الموقع {"١٢٣٤"[i]}{done.has(x.k) ? ` · ${x.t}` : ""}</Btn>)}</div>
  </>);
}

/* ------------------------------------------------------------------ forces: contact and non-contact forces */
const FORCES = [{ k: "friction", t: "📦 أدفعُ الصندوقين" }, { k: "gravity", t: "⚽ أُفلتُ الكرة" }, { k: "magnet", t: "🧲 أقرّبُ المغناطيس" }, { k: "electric", t: "🎈 أقرّبُ البالونين" }] as const;
function ForcesLab({ say, mark }: Api) {
  const [m, setM] = useState<string | null>(null), [t, setT] = useState(0), [run, setRun] = useState(false);
  useLoop(run, (dt) => setT((x) => Math.min(1, x + dt / 1.6)));
  useEffect(() => { if (run && t >= 1) setRun(false); }, [run, t]);
  const go = (k: string) => { setM(k); setT(0); setRun(true); mark(k); say(k); };
  const ease = 1 - (1 - t) * (1 - t);
  return (<>
    <Stage h={300}>
      {m === "friction" && <>
        <rect x="40" y="110" width="520" height="14" fill="#bae6fd" /><text x="300" y="145" fontSize="14" textAnchor="middle">سطحٌ أملس</text>
        <path d="M40 250 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l10 -6 l10 6 l0 14 l-520 0z" fill="#a16207" />
        <text x="300" y="285" fontSize="14" textAnchor="middle">سطحٌ خشن</text>
        <rect x={60 + 400 * ease} y="66" width="50" height="44" fill="#d6a15a" stroke="#7c4a12" strokeWidth="2" />
        <rect x={60 + 140 * ease} y="200" width="50" height="44" fill="#d6a15a" stroke="#7c4a12" strokeWidth="2" />
        {t > 0.3 && <><line x1={90 + 140 * ease} y1="236" x2={50 + 140 * ease} y2="236" stroke="#0d9488" strokeWidth="4" /><text x={40 + 140 * ease} y="196" fontSize="13" fill="#0d9488">قوّةُ احتكاك</text></>}
      </>}
      {m === "gravity" && <>
        <rect x="0" y="260" width="600" height="40" fill="#86efac" />
        <E x={300} y={40} s={44}>✋</E>
        <E x={300} y={80 + 160 * t * t} s={40}>⚽</E>
        <line x1="360" y1="90" x2="360" y2="200" stroke="#dc2626" strokeWidth="4" /><polygon points="352,200 368,200 360,214" fill="#dc2626" />
        <text x="420" y="160" fontSize="14" fill="#dc2626" textAnchor="middle">الجاذبيّةُ الأرضيّة</text>
      </>}
      {m === "magnet" && <>
        <rect x="0" y="200" width="600" height="20" fill="#e2e8f0" />
        <rect x="430" y="150" width="60" height="40" fill="#dc2626" /><rect x="490" y="150" width="60" height="40" fill="#2563eb" />
        <text x="460" y="176" fill="#fff" fontSize="18" textAnchor="middle">N</text><text x="520" y="176" fill="#fff" fontSize="18" textAnchor="middle">S</text>
        <E x={120 + 290 * ease} y={180} s={34}>📎</E>
        <text x="270" y="120" fontSize="14" textAnchor="middle">تجذبُ دونَ أن تلامسَ!</text>
      </>}
      {m === "electric" && <>
        <line x1="200" y1="10" x2="400" y2="10" stroke="#334155" strokeWidth="4" />
        {[-1, 1].map((d) => { const a = d * 0.35 * ease, x = 300 + d * 30 + Math.sin(a) * 170, y = 10 + Math.cos(a) * 170;
          return <g key={d}><line x1={300 + d * 30} y1="10" x2={x} y2={y} stroke="#64748b" strokeWidth="2" /><circle cx={x} cy={y + 30} r="32" fill="#ef4444" />
            <text x={x} y={y + 36} fill="#fff" fontSize="16" textAnchor="middle">− −</text></g>; })}
        <text x="300" y="285" fontSize="14" textAnchor="middle">تنافرٌ بسببِ الشحناتِ المتشابهة</text>
      </>}
      {!m && <text x="300" y="150" fontSize="18" textAnchor="middle">اخترْ تجربةً من الأسفل 👇</text>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">{FORCES.map((x) => <Btn key={x.k} on={m === x.k} onClick={() => go(x.k)}>{x.t}</Btn>)}</div>
  </>);
}

/* ------------------------------------------------------------------ energy: potential energy turns into kinetic energy */
function EnergyLab({ say, mark, done }: Api) {
  const [h, setH] = useState<"low" | "high">("low"), [t, setT] = useState(0), [run, setRun] = useState(false), [dents, setDents] = useState<string[]>([]);
  const top = h === "high" ? 40 : 150, ground = 236;
  useLoop(run, (dt) => setT((x) => Math.min(1, x + dt / (h === "high" ? 0.9 : 0.6))));
  useEffect(() => { if (run && t >= 1) { setRun(false); setDents((d) => [...d.filter((v) => v !== h), h]); mark(h); say(h); } }, [run, t, h, mark, say]);
  const y = top + (ground - top) * t * t, pe = 1 - t * t, scale = (ground - top) / (ground - 40);
  return (<>
    <Stage h={300}>
      <rect x="180" y="250" width="240" height="40" fill="#a3a3a3" rx="6" /><text x="300" y="282" fontSize="13" textAnchor="middle">طين</text>
      {dents.includes("low") && <ellipse cx="260" cy="252" rx="16" ry="5" fill="#525252" />}
      {dents.includes("high") && <ellipse cx="340" cy="254" rx="24" ry="9" fill="#404040" />}
      <line x1="150" y1="40" x2="150" y2="250" stroke="#64748b" strokeWidth="2" />
      <text x="140" y="44" fontSize="12" textAnchor="end">عالٍ</text><text x="140" y="154" fontSize="12" textAnchor="end">منخفض</text>
      <circle cx={h === "high" ? 340 : 260} cy={y} r="14" fill="#475569" stroke="#0f172a" strokeWidth="2" />
      <g><text x="500" y="40" fontSize="13" textAnchor="middle">طاقةُ الوضع</text><rect x="470" y="50" width="60" height="100" fill="#e2e8f0" />
        <rect x="470" y={150 - 100 * pe * scale} width="60" height={100 * pe * scale} fill="#8b5cf6" /></g>
      <g><text x="500" y="180" fontSize="13" textAnchor="middle">الطاقةُ الحركيّة</text><rect x="470" y="190" width="60" height="100" fill="#e2e8f0" />
        <rect x="470" y={290 - 100 * (1 - pe) * scale} width="60" height={100 * (1 - pe) * scale} fill="#f97316" /></g>
      {done.has("low") && done.has("high") && <text x="300" y="20" fontSize="14" textAnchor="middle" fill="#7c3aed">كلّما زادَ الارتفاعُ زادتْ طاقةُ الوضع، فغاصتِ الكرةُ أكثر</text>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Btn on={h === "low"} onClick={() => { setH("low"); setT(0); setRun(false); }}>⬇️ ارتفاعٌ منخفض</Btn>
      <Btn on={h === "high"} onClick={() => { setH("high"); setT(0); setRun(false); }}>⬆️ ارتفاعٌ عالٍ</Btn>
      <Btn on={run} onClick={() => { setT(0); setRun(true); }}>✋ أُفلتُ الكرة</Btn>
    </div>
  </>);
}

/* ------------------------------------------------------------------ circuit: a simple closed / open circuit */
function CircuitLab({ say, mark }: Api) {
  const [closed, setClosed] = useState(false), [cut, setCut] = useState(false);
  const lit = closed && !cut;
  const act = (c: boolean, k: boolean) => { setClosed(c); setCut(k);
    if (k) { mark("cut"); say("cut"); } else if (c) { mark("on"); say("on"); } else { mark("off"); say("off"); } };
  return (<>
    <Stage h={300}>
      {lit && <circle cx="300" cy="70" r="60" fill="#fde047" opacity=".45" />}
      <path d="M150 220 L150 70 L270 70" fill="none" stroke="#dc2626" strokeWidth="6" />
      <path d="M330 70 L450 70 L450 220" fill="none" stroke="#dc2626" strokeWidth="6" />
      {cut ? <><path d="M450 220 L360 220" stroke="#2563eb" strokeWidth="6" /><path d="M330 220 L320 220" stroke="#2563eb" strokeWidth="6" /><text x="340" y="250" fontSize="22" textAnchor="middle">✂️</text></>
        : <path d="M450 220 L320 220" stroke="#2563eb" strokeWidth="6" />}
      <path d="M280 220 L150 220" stroke="#2563eb" strokeWidth="6" />
      <g transform="translate(280 200)"><rect width="40" height="40" fill="#78716c" rx="4" />
        <line x1="4" y1="20" x2={closed ? 36 : 30} y2={closed ? 20 : 2} stroke="#e5e7eb" strokeWidth="5" /></g>
      <text x="300" y="275" fontSize="14" textAnchor="middle">المفتاحُ الكهربائيّ: {closed ? "مغلق" : "مفتوح"}</text>
      <circle cx="300" cy="62" r="26" fill={lit ? "#facc15" : "#e5e7eb"} stroke="#334155" strokeWidth="3" />
      <rect x="288" y="86" width="24" height="16" fill="#94a3b8" />
      <g transform="translate(110 120)"><rect width="80" height="44" fill="#f97316" rx="6" /><rect x="80" y="12" width="8" height="20" fill="#78716c" />
        <text x="20" y="28" fill="#fff" fontSize="18">−</text><text x="56" y="28" fill="#fff" fontSize="18">+</text></g>
      <text x="150" y="190" fontSize="13" textAnchor="middle">بطّاريّة</text><text x="300" y="20" fontSize="13" textAnchor="middle">مصباح</text>
      {lit && [0, 0.33, 0.66].map((o) => <circle key={o} r="5" fill="#fbbf24"><animateMotion dur="2s" begin={`${o * 2}s`} repeatCount="indefinite" path="M190 142 L150 142 L150 70 L450 70 L450 220 L150 220 L150 160" /></circle>)}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Btn on={closed && !cut} onClick={() => act(true, false)}>🔘 أُغلقُ المفتاح</Btn>
      <Btn on={!closed && !cut} onClick={() => act(false, false)}>⭕ أفتحُ المفتاح</Btn>
      <Btn on={cut} onClick={() => act(true, true)}>✂️ أقطعُ سلكاً</Btn>
    </div>
  </>);
}

/* ------------------------------------------------------------------ conduct: conductors and insulators */
const ROD = [{ k: "copper", t: "🟠 نحاس", c: "#c2410c", ok: true }, { k: "iron", t: "🔩 حديد", c: "#6b7280", ok: true }, { k: "graphite", t: "✏️ غرافيت", c: "#1f2937", ok: true },
  { k: "plastic", t: "🧴 بلاستيك", c: "#38bdf8", ok: false }, { k: "wood", t: "🪵 خشب", c: "#a16207", ok: false }, { k: "glass", t: "🥛 زجاج", c: "#bae6fd", ok: false }] as const;
function ConductLab({ say, mark, done }: Api) {
  const [r, setR] = useState<(typeof ROD)[number] | null>(null);
  const pick = (x: (typeof ROD)[number]) => { setR(x); mark(x.k); say(x.k); };
  const lit = !!r?.ok;
  return (<>
    <Stage h={300}>
      {lit && <circle cx="300" cy="62" r="58" fill="#fde047" opacity=".45" />}
      <path d="M200 160 L150 160 L150 70 L270 70 M330 70 L450 70 L450 220 L360 220 M240 220 L150 220 L150 180" fill="none" stroke="#dc2626" strokeWidth="6" />
      <circle cx="300" cy="62" r="26" fill={lit ? "#facc15" : "#e5e7eb"} stroke="#334155" strokeWidth="3" /><rect x="288" y="86" width="24" height="16" fill="#94a3b8" />
      <g transform="translate(110 150)"><rect width="80" height="40" fill="#f97316" rx="6" /><text x="40" y="26" fill="#fff" fontSize="14" textAnchor="middle">بطّاريّة</text></g>
      <circle cx="240" cy="220" r="7" fill="#111827" /><circle cx="360" cy="220" r="7" fill="#111827" />
      {r ? <rect x="236" y="212" width="128" height="16" rx="5" fill={r.c} stroke="#334155" strokeWidth="2" /> : <text x="300" y="250" fontSize="14" textAnchor="middle">ضعْ مادّةً في الفجوة 👇</text>}
      {r && <text x="300" y="262" fontSize="18" fontWeight="700" textAnchor="middle" fill={r.ok ? "#15803d" : "#b91c1c"}>{r.ok ? "مادّةٌ موصلة" : "مادّةٌ عازلة"}</text>}
      <g transform="translate(470 40)"><text x="50" y="0" fontSize="13" textAnchor="middle">جدولُ ملاحظاتي</text>
        {ROD.filter((x) => done.has(x.k)).map((x, i) => <text key={x.k} x="50" y={24 + i * 22} fontSize="13" textAnchor="middle">{x.t.split(" ")[1]}: {x.ok ? "💡 يضيء" : "⚫ لا يضيء"}</text>)}</g>
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">{ROD.map((x) => <Btn key={x.k} on={r?.k === x.k} onClick={() => pick(x)}>{x.t}</Btn>)}</div>
  </>);
}

/* ------------------------------------------------------------------ watercycle: evaporation, condensation, precipitation, collection */
const WC = [{ k: "evap", t: "☀️ التبخّر" }, { k: "cond", t: "☁️ التكاثف" }, { k: "rain", t: "🌧️ الهطل" }, { k: "flow", t: "🏞️ الجريان والتسرّب" }] as const;
function WaterCycleLab({ say, mark, done }: Api) {
  const [s, setS] = useState<string | null>(null);
  const go = (k: string) => { setS(k); mark(k); say(k); };
  return (<>
    <Stage h={300}>
      <rect x="0" y="0" width="600" height="300" fill="#e0f2fe" />
      <circle cx="540" cy="50" r="34" fill="#facc15" />
      <path d="M0 230 L120 110 L200 180 L260 140 L340 230 Z" fill="#a8a29e" /><path d="M120 110 L100 130 L140 130 Z" fill="#fff" />
      <rect x="320" y="230" width="280" height="70" fill="#0284c7" /><rect x="0" y="230" width="320" height="70" fill="#a16207" />
      {(s === "evap" || done.has("evap")) && [400, 450, 500].map((x) => <path key={x} d={`M${x} 225 q8 -15 0 -30 t0 -30 t0 -30`} fill="none" stroke="#7dd3fc" strokeWidth="3" strokeDasharray="5 5" opacity={s === "evap" ? 1 : 0.4} />)}
      {(s === "cond" || s === "rain" || done.has("cond")) && <g opacity={s === "cond" || s === "rain" ? 1 : 0.5}>
        <ellipse cx="250" cy="60" rx="70" ry="28" fill={s === "rain" ? "#64748b" : "#f8fafc"} /><ellipse cx="300" cy="50" rx="55" ry="28" fill={s === "rain" ? "#64748b" : "#f8fafc"} /></g>}
      {s === "rain" && [220, 250, 280, 310].map((x, i) => <line key={x} x1={x} y1={90 + (i % 2) * 15} x2={x - 6} y2={110 + (i % 2) * 15} stroke="#2563eb" strokeWidth="3" />)}
      {s === "flow" && <><path d="M140 150 q40 40 80 50 t110 40" fill="none" stroke="#0ea5e9" strokeWidth="6" />
        <path d="M200 245 l20 30 l40 10" fill="none" stroke="#38bdf8" strokeWidth="4" strokeDasharray="6 5" /><text x="200" y="295" fontSize="12" fill="#fff">مياهٌ جوفيّة</text></>}
      {s && <text x="300" y="25" fontSize="18" fontWeight="700" textAnchor="middle">{WC.find((x) => x.k === s)!.t}</text>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">{WC.map((x) => <Btn key={x.k} on={s === x.k} onClick={() => go(x.k)}>{x.t}</Btn>)}</div>
  </>);
}

export const G4_LABS: Record<string, (a: Api) => ReactNode> = {
  rays: (a) => <RaysLab {...a} />, reflect: (a) => <ReflectLab {...a} />, seethru: (a) => <SeeThruLab {...a} />, shadow: (a) => <ShadowLab {...a} />,
  spin: (a) => <SpinLab {...a} />, orbit: (a) => <OrbitLab {...a} />, forces: (a) => <ForcesLab {...a} />, energy: (a) => <EnergyLab {...a} />,
  circuit: (a) => <CircuitLab {...a} />, conduct: (a) => <ConductLab {...a} />, watercycle: (a) => <WaterCycleLab {...a} />,
};
