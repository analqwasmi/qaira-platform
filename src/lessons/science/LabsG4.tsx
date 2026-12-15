"use client";
/* Grade 4 science virtual labs (term 2): light in straight lines, reflection, see-through materials, shadows,
 * day and night, the seasons, forces and friction, energy changes, a simple circuit, conductors and insulators.
 * Every line they say comes from the lesson JSON (msgs) and is shown as a caption, like the Grade 2 and 3 labs. */
import { useSvgDrag } from "../Viewer";
import { useEffect, useState, type ReactNode } from "react";
import { type Api, useLoop, Btn, Stage } from "./kit";
import { Globe, isDay } from "../globe";
import { Ball, Balloon, Battery, Beam, Box, Bulb, Candle, Clip, Floor, Football, LabRoom, Magnet, Plate, Sheet, Switch, Teddy, Torch, Tree, Wire } from "./props";
import { Starfield, Sun, useClock } from "../social/space";
import { Relief } from "../social/mapfx";

/* ------------------------------------------------------------------ rays: light travels in straight lines */
function RaysLab({ say, mark }: Api) {
  const t = useClock(true);
  const [shift, setShift] = useState(false), [block, setBlock] = useState(false), [on, setOn] = useState(false);
  const cards = [170, 250, 330, 410];
  const stopAt = !on ? null : block ? 290 : shift ? 250 : 520;
  const go = (s: boolean, b: boolean) => {
    setOn(true); setShift(s); setBlock(b);
    if (b) { mark("block"); say("block"); } else if (s) { mark("shift"); say("shift"); } else { mark("aligned"); say("aligned"); }
  };
  return (<>
    <Stage h={280}>
      <LabRoom h={280} bench={222} id="ry" tone="dark" />
      <Candle x={60} y={222} t={t} s={1.05} />
      {stopAt !== null && <><Beam x1={68} y1={150} x2={stopAt} yTop={146} yBot={154} id="ryb" spread={2} o={0.95} />
        <line x1="68" y1="150" x2={stopAt} y2="150" stroke="#fff6c2" strokeWidth="2" opacity=".9" /></>}
      {cards.map((x, i) => { const dy = shift && i === 1 ? 46 : 0; return <g key={x} transform={`translate(0 ${dy})`} style={{ transition: "transform .5s" }}>
        <Sheet x={x} y={222 - dy} h={130} kind="card" holeY={150} /></g>; })}
      {block && <Sheet x={290} y={222} h={128} kind="metal" w={10} />}
      <Sheet x={528} y={222} h={160} kind="screen" w={16} />
      {stopAt === 520 && <><circle cx="524" cy="150" r="22" fill="#fff3b0" opacity=".35" /><circle cx="524" cy="150" r="9" fill="#fff6c2" /></>}
      <text x="528" y="50" fontSize="15" textAnchor="middle" fill="#e5e7eb">الحاجز</text>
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
  const t = useClock(true);
  const [s, setS] = useState<(typeof SURF)[number] | null>(null);
  const pick = (x: (typeof SURF)[number]) => { setS(x); say(x.k); mark(x.smooth ? "smooth" : "rough"); };
  const xs = [190, 260, 330], out = s ? (s.smooth ? [45, 45, 45] : [20, 70, 40]) : [];
  return (<>
    <Stage h={300}>
      <LabRoom h={300} bench={236} id="rf" tone="dark" />
      <defs>
        <linearGradient id="rfmir" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8fa3b5" /><stop offset=".3" stopColor="#f4f8fb" /><stop offset=".55" stopColor="#a9bccb" /><stop offset=".8" stopColor="#eef4f8" /><stop offset="1" stopColor="#8fa3b5" /></linearGradient>
        <linearGradient id="rfwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fb6e8" /><stop offset="1" stopColor="#1f5f99" /></linearGradient>
        <pattern id="rfbrick" width="40" height="16" patternUnits="userSpaceOnUse"><rect width="40" height="16" fill="#a7552c" /><path d="M0 8 h40 M20 0 v8 M0 8 v8 M40 8 v8" stroke="#e2c6a6" strokeWidth="2" /></pattern>
        <filter id="rfglow"><feGaussianBlur stdDeviation="2.5" /></filter>
      </defs>
      <Torch x={86} y={66} dir={1} s={0.8} />
      {xs.map((x, i) => <g key={x}>
        <line x1={x - 140} y1="80" x2={x} y2="220" stroke="#ff5a4e" strokeWidth="7" opacity=".35" filter="url(#rfglow)" />
        <line x1={x - 140} y1="80" x2={x} y2="220" stroke="#ff8a7a" strokeWidth="2.5" strokeDasharray="10 6" strokeDashoffset={-t * 40} />
        {s && (() => { const a = (out[i] * Math.PI) / 180, l = 170, ex = x + l * Math.cos(a), ey = 220 - l * Math.sin(a);
          return <><line x1={x} y1="220" x2={ex} y2={ey} stroke="#5ab0ff" strokeWidth="7" opacity=".35" filter="url(#rfglow)" />
            <line x1={x} y1="220" x2={ex} y2={ey} stroke="#9fd0ff" strokeWidth="2.5" strokeDasharray="10 6" strokeDashoffset={-t * 40} /></>; })()}
      </g>)}
      {!s && <rect x="120" y="220" width="320" height="16" rx="2" fill="#6b7280" />}
      {s?.k === "mirror" && <><rect x="120" y="220" width="320" height="10" fill="url(#rfmir)" /><rect x="120" y="230" width="320" height="6" fill="#4b5563" /></>}
      {s?.k === "calm" && <><rect x="120" y="220" width="320" height="16" fill="url(#rfwater)" /><line x1="130" y1="222" x2="430" y2="222" stroke="#e0f4ff" strokeWidth="1.5" /></>}
      {s?.k === "wall" && <path d="M120 220 l20 -8 l20 10 l20 -9 l20 8 l20 -10 l20 9 l20 -7 l20 10 l20 -9 l20 8 l20 -10 l20 9 l20 -8 l20 10 l20 -9 l0 20 l-320 0z" fill="url(#rfbrick)" stroke="#6e3418" />}
      {s?.k === "wavy" && <path d={`M120 ${222 + Math.sin(t * 3) * 2} ${Array.from({ length: 8 }, (_, k) => `q20 ${-14 + Math.sin(t * 3 + k) * 4} 40 0`).join(" ")} l0 20 l-320 0z`} fill="url(#rfwater)" />}
      <text x="150" y="40" fontSize="15" fill="#ff8a7a" textAnchor="middle">أشعّةٌ ساقطة</text>
      {s && <text x="480" y="40" fontSize="15" fill="#9fd0ff" textAnchor="middle">أشعّةٌ منعكسة</text>}
      {s && <Plate x={300} y={268}>{s.smooth ? "انعكاسٌ منتظم" : "انعكاسٌ غيرُ منتظم"}</Plate>}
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
      <LabRoom h={260} bench={214} id="st" tone="dark" />
      <Torch x={70} y={130} dir={1} />
      <Beam x1={78} y1={130} x2={300} yTop={70} yBot={190} id="stb1" />
      {m && m.pass > 0 && <Beam x1={306} y1={130} x2={530} yTop={48} yBot={212} id="stb2" o={0.7 * m.pass} spread={m.pass < 1 ? 10 : 4} />}
      <Sheet x={306} y={214} h={160} kind={m?.k === "glass" ? "glass" : m?.k === "paper" ? "paper" : m?.k === "wood" ? "wood" : "metal"} w={12} />
      <Sheet x={538} y={214} h={190} kind="screen" w={14} />
      {m && m.pass > 0 && <ellipse cx="531" cy="130" rx="6" ry={70} fill="#fff6c2" opacity={0.85 * m.pass} />}
      {m && m.pass === 0 && <ellipse cx="531" cy="130" rx="6" ry="70" fill="#000" opacity=".35" />}
      {m && <Plate x={420} y={240}>{m.pass === 1 ? "مادّةٌ شفّافة" : m.pass > 0 ? "مادّةٌ شبهُ شفّافة" : "مادّةٌ معتمة"}</Plate>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">{MATS.map((x) => <Btn key={x.k} on={m?.k === x.k} onClick={() => pick(x)}>{x.t}</Btn>)}</div>
  </>);
}

/* ------------------------------------------------------------------ shadow: the Sun's place and the torch's distance */
function ShadowLab({ say, mark }: Api) {
  const t = useClock(true);
  /* by hand: the child drags the Sun across the sky (east to west) or slides the torch along the bench */
  const [mode, setMode] = useState<"sun" | "torch">("sun"), [p, setP] = useState(0.12), [tx, setTx] = useState(80), [moved, setMoved] = useState(false);
  const tree = { x: 300, y: 240 };
  const sx = 70 + p * 460, sy = 205 - Math.sin(p * Math.PI) * 165;
  const w = (0.5 - p) * 440, noon = Math.abs(w) < 30;
  const warm = Math.min(1, Math.abs(p - 0.5) * 2.2);
  const mix = (a: number[], b: number[]) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * warm)).join(",")})`;
  const near = (tx - 70) / 200, size = 80 + near * 75;
  const sunDrag = useSvgDrag((dx) => { setMoved(true); setP((v) => Math.min(1, Math.max(0, v + dx / 460))); }, () => {
    const k = p < 0.3 ? "morning" : p > 0.7 ? "evening" : p > 0.4 && p < 0.6 ? "noon" : null; if (k) { mark(k); say(k); } });
  const torchDrag = useSvgDrag((dx) => { setMoved(true); setTx((v) => Math.min(270, Math.max(70, v + dx))); }, () => {
    const k = tx > 215 ? "near" : tx < 125 ? "far" : null; if (k) { mark(k); say(k); } });
  return (<>
    <Stage h={300}>
      {mode === "sun" ? <>
        <defs><linearGradient id="shsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix([79, 168, 232], [245, 158, 91])} /><stop offset="1" stopColor={mix([207, 233, 250], [253, 226, 184])} /></linearGradient>
          <linearGradient id="shgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8cc36a" /><stop offset="1" stopColor="#4f8a3a" /></linearGradient>
          <filter id="shbl"><feGaussianBlur stdDeviation="3" /></filter></defs>
        <rect width="600" height="300" fill="url(#shsky)" />
        <path d="M70 205 Q300 -125 530 205" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="2" strokeDasharray="6 8" />
        <path d="M0 240 Q150 214 300 232 T600 226 L600 240Z" fill="#9cc79a" opacity=".6" />
        <rect x="0" y="240" width="600" height="60" fill="url(#shgr)" />
        {!noon && <path d={`M${tree.x - 10} ${tree.y + 2} L${tree.x + w - 30 * Math.sign(w)} ${tree.y + 6} Q${tree.x + w} ${tree.y + 14} ${tree.x + w - 26 * Math.sign(w)} ${tree.y + 16} L${tree.x + 10} ${tree.y + 10}Z`} fill="#0b2a12" opacity=".45" filter="url(#shbl)" />}
        <ellipse cx={tree.x} cy={tree.y + 6} rx="34" ry="8" fill="#0b2a12" opacity={noon ? 0.5 : 0.2} filter="url(#shbl)" />
        <Tree x={tree.x} y={tree.y + 6} s={1} />
        <g {...sunDrag}><circle cx={sx} cy={sy} r="46" fill="transparent" /><Sun x={sx} y={sy} r={26} t={t} id="shsun" /></g>
        {!moved && <text x={sx + 40} y={sy - 34} fontSize="15" fill="#fff" fontWeight="700">👆 اسحبِ الشمسَ عبرَ السّماء</text>}
        <text x="40" y="285" fontSize="15" fill="#fff" fontWeight="700">الشرق</text><text x="560" y="285" fontSize="15" textAnchor="end" fill="#fff" fontWeight="700">الغرب</text>
      </> : <>
        <LabRoom h={300} bench={232} id="shr" tone="dark" />
        <Sheet x={508} y={232} h={200} kind="screen" w={14} />
        <Beam x1={tx + 12} y1={150} x2={502} yTop={40} yBot={226} id="shbm" o={0.5} spread={8} />
        <defs><filter id="shsil"><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .6 0" /><feGaussianBlur stdDeviation={1 + near} /></filter></defs>
        <g filter="url(#shsil)" transform={`translate(503 ${150 + size * 0.5}) scale(${0.3 * size / 100} ${size / 100})`}><Teddy x={0} y={0} /></g>
        <g {...torchDrag}><rect x={tx - 40} y={115} width={90} height={70} fill="transparent" /><Torch x={tx} y={150} dir={1} /></g>
        {!moved && <text x={tx + 10} y={100} fontSize="15" fill="#fde68a" fontWeight="700" textAnchor="middle">👆 حرّكِ المصباحَ قريباً وبعيداً</text>}
        <Teddy x={380} y={232} s={0.95} />
      </>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Btn on={mode === "sun"} onClick={() => { setMode("sun"); setMoved(false); }}>☀️ الشمسُ والشّجرة</Btn>
      <Btn on={mode === "torch"} onClick={() => { setMode("torch"); setMoved(false); }}>🔦 المصباحُ والدّمية</Btn>
    </div>
  </>);
}

/* ------------------------------------------------------------------ spin: the Earth turns on its axis */
function SpinLab({ say, mark, done }: Api) {
  const [a, setA] = useState(0), [run, setRun] = useState(false), [hours, setHours] = useState(0);
  const t = useClock(true);
  useLoop(run, (dt) => {
    setA((x) => Math.min(360, x + dt * 40));
    setHours((h) => Math.min(24, h + (dt * 40) / 15));
  });
  useEffect(() => { if (run && a >= 360) { setRun(false); setA(0); mark("full"); say("full"); } }, [run, a, mark, say]);
  /* the Sun is to the left; the face we look at is 50° east of the noon line, so most of the disc is lit and a crescent is in night */
  const centerLon = 36 + 30 - a, sun: [number, number] = [centerLon - 50, 0];
  const jo: [number, number] = [36, 31], day = isDay(jo, sun);
  const check = () => { mark(day ? "day" : "night"); say(day ? "day" : "night"); };
  const cx = 380, cy = 160, r = 120;
  /* the child turns the Earth by hand: a drag to the right turns it eastward (as it really turns) */
  const [turned, setTurned] = useState(false);
  const spin = useSvgDrag((dx) => { if (run) return; setTurned(true); setA((x) => ((x + dx * 0.6) % 360 + 360) % 360); });
  return (<>
    <Stage h={320}>
      <Starfield w={600} h={320} id="spn" t={t} n={110} />
      <Sun x={-40} y={160} r={120} t={t} id="spn" />
      {[-90, -45, 0, 45, 90].map((d) => <line key={d} x1="85" y1={160 + d} x2={cx - Math.sqrt(Math.max(0, r * r - d * d)) - 4} y2={160 + d} stroke="#ffe08a" strokeOpacity={0.35 - Math.abs(d) / 400} strokeWidth="2" strokeDasharray="12 10" strokeDashoffset={-t * 30} />)}
      <line x1={cx + Math.sin(23.4 * Math.PI / 180) * (r + 30)} y1={cy - Math.cos(23.4 * Math.PI / 180) * (r + 30)} x2={cx - Math.sin(23.4 * Math.PI / 180) * (r + 30)} y2={cy + Math.cos(23.4 * Math.PI / 180) * (r + 30)} stroke="#f87171" strokeWidth="2.5" strokeDasharray="8 6" opacity=".9" />
      <g {...spin}><circle cx={cx} cy={cy} r={r + 6} fill="transparent" />
        <Globe cx={cx} cy={cy} r={r} center={[centerLon, 20]} sun={sun} id="spnG" tilt={23.4} marks={[{ lon: 36, lat: 31, label: "بلدي" }]} /></g>
      {!turned && <text x={cx} y={22} fill="#e2e8f0" fontSize="15" textAnchor="middle">👆 اسحبِ الأرضَ بإصبعك لتدور</text>}
      <text x={cx - 90} y="306" fill="#fde68a" fontSize="15" textAnchor="middle">☀️ نهار</text><text x={cx + 110} y="306" fill="#94a3b8" fontSize="15" textAnchor="middle">🌙 ليل</text>
      <g transform="translate(540 36)"><rect x="-52" y="-18" width="104" height="36" rx="18" fill="#0b1226" fillOpacity=".8" stroke="#fde68a" strokeOpacity=".4" />
        <text x="0" y="1" fill="#fff" fontSize="17" fontWeight="700" textAnchor="middle" dominantBaseline="central">⏱️ {Math.round(hours)} ساعة</text></g>
      {done.has("full") && <text x="540" y="76" fill="#86efac" fontSize="15" textAnchor="middle">دورةٌ كاملة = ٢٤ ساعة</text>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">
      <Btn on={run} onClick={() => { setA(0); setHours(0); setRun(true); }}>▶️ دورةٌ كاملة</Btn>
      <Btn onClick={check}>❓ ليلٌ أم نهارٌ في بلدي؟</Btn>
    </div>
  </>);
}

/* ------------------------------------------------------------------ orbit: the seasons in the northern half */
const POS = [{ k: "spring", x: 300, y: 50, t: "ربيع" }, { k: "summer", x: 90, y: 150, t: "صيف" }, { k: "autumn", x: 300, y: 250, t: "خريف" }, { k: "winter", x: 510, y: 150, t: "شتاء" }] as const;
function OrbitLab({ say, mark, done }: Api) {
  /* by hand: the child carries the Earth around its orbit; at each of the four marked places the season shows */
  const [ang, setAng] = useState(-Math.PI / 2 + 0.6), [moved, setMoved] = useState(false);
  const t = useClock(true);
  const ex = 300 + 210 * Math.cos(ang), ey = 150 + 100 * Math.sin(ang);
  const dif = (q: number) => Math.abs(Math.atan2(Math.sin(ang - q), Math.cos(ang - q)));
  const AT: Record<string, number> = { spring: -Math.PI / 2, summer: Math.PI, autumn: Math.PI / 2, winter: 0 };
  const here = POS.find((x) => dif(AT[x.k]) < 0.22) ?? null;
  const drag = useSvgDrag((_dx, _dy, x, y) => { setMoved(true); setAng(Math.atan2((y - 150) / 100, (x - 300) / 210)); }, () => { if (here) { mark(here.k); say(here.k); } });
  const dx = 300 - ex, dy = 150 - ey, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, rr = 30;
  const cen: [number, number] = [20 + t * 30, 15];
  return (<>
    <Stage h={300}>
      <Starfield w={600} h={300} id="orb" t={t} n={100} />
      <ellipse cx="300" cy="150" rx="210" ry="100" fill="none" stroke="#9fb3d9" strokeOpacity=".35" strokeWidth="1.5" />
      <ellipse cx="300" cy="150" rx="210" ry="100" fill="none" stroke="#fde68a" strokeOpacity=".6" strokeWidth="2" strokeDasharray="4 16" strokeDashoffset={-t * 20} />
      <Sun x={300} y={150} r={34} t={t} id="orb" />
      {POS.map((x, i) => <g key={x.k}>
        <circle cx={x.x} cy={x.y} r="9" fill={here?.k === x.k ? "#fde047" : "#334155"} stroke="#cbd5e1" strokeWidth="1.5" />
        <text x={x.x} y={x.y + 1} fontSize="11" fill={here?.k === x.k ? "#1e293b" : "#e2e8f0"} textAnchor="middle" dominantBaseline="central" fontWeight="700">{"١٢٣٤"[i]}</text>
        {done.has(x.k) && <text x={x.x} y={x.y + (x.y > 200 ? -48 : 50)} fill="#fde68a" fontSize="15" fontWeight="700" textAnchor="middle">{x.t}</text>}
      </g>)}
      <g {...drag}>
        <circle cx={ex} cy={ey} r={rr + 16} fill="transparent" />
        {here && <circle cx={ex} cy={ey} r={rr + 8} fill="none" stroke="#fde047" strokeWidth="2.5" opacity={0.6 + 0.4 * Math.sin(t * 4)} />}
        <line x1={ex + Math.sin(0.41) * (rr + 14)} y1={ey - Math.cos(0.41) * (rr + 14)} x2={ex - Math.sin(0.41) * (rr + 14)} y2={ey + Math.cos(0.41) * (rr + 14)} stroke="#f87171" strokeWidth="2" />
        <Globe cx={ex} cy={ey} r={rr} center={cen} sun={[cen[0] + 88 * ux, cen[1] - 88 * uy]} id="orbE" tilt={23.4} highlight={[]} />
        <text x={ex + Math.sin(0.41) * (rr + 22)} y={ey - Math.cos(0.41) * (rr + 22)} fill="#cbd5e1" fontSize="12" textAnchor="middle">ش</text>
      </g>
      <text x="300" y="293" fill="#94a3b8" fontSize="13" textAnchor="middle">{moved ? "أوقفِ الأرضَ عند كلِّ رقمٍ لأعرفَ الفصلَ في نصفِ الكرةِ الشماليّ" : "👆 اسحبِ الأرضَ بإصبعك حولَ الشمس"}</text>
    </Stage>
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
      <LabRoom h={300} bench={262} id="fo" />
      <defs><pattern id="foice" width="60" height="14" patternUnits="userSpaceOnUse"><rect width="60" height="14" fill="#d8eefa" /><path d="M5 4 l20 2 M35 9 l18 -2" stroke="#fff" strokeWidth="2" /></pattern>
        <pattern id="focarpet" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#8a4b2a" /><circle cx="2" cy="2" r="1.4" fill="#6e3518" /><circle cx="6" cy="6" r="1.4" fill="#a35d36" /></pattern></defs>
      {m === "friction" && <>
        <rect x="40" y="110" width="520" height="14" rx="3" fill="url(#foice)" stroke="#9cc7e0" /><text x="300" y="142" fontSize="14" textAnchor="middle" fill="#334155">سطحٌ أملس (جليد)</text>
        <rect x="40" y="244" width="520" height="16" rx="3" fill="url(#focarpet)" /><text x="300" y="285" fontSize="14" textAnchor="middle" fill="#fff">سطحٌ خشن (سجّاد)</text>
        <Box x={60 + 400 * ease} y={66} />
        <Box x={60 + 140 * ease} y={200} />
        {t > 0.3 && <><line x1={90 + 140 * ease} y1="236" x2={44 + 140 * ease} y2="236" stroke="#0d9488" strokeWidth="5" strokeLinecap="round" /><polygon points={`${38 + 140 * ease},236 ${48 + 140 * ease},230 ${48 + 140 * ease},242`} fill="#0d9488" />
          <text x={70 + 140 * ease} y="190" fontSize="13" fill="#0d9488" fontWeight="700" textAnchor="middle">قوّةُ احتكاك</text></>}
      </>}
      {m === "gravity" && <>
        <rect x="292" y="20" width="16" height="40" rx="4" fill="#4b5563" /><rect x="260" y="14" width="80" height="10" rx="4" fill="#6b7280" />
        <path d={`M286 58 l${t > 0.05 ? -8 : 0} 18 M314 58 l${t > 0.05 ? 8 : 0} 18`} stroke="#9aa3ad" strokeWidth="5" strokeLinecap="round" />
        <Floor x={300} y={262} rx={20 + 20 * t * t} o={0.15 + 0.2 * t * t} />
        <Football x={300} y={94 + 146 * t * t} r={22} rot={t * 240} />
        <line x1="360" y1="100" x2="360" y2="200" stroke="#dc2626" strokeWidth="4" /><polygon points="352,200 368,200 360,214" fill="#dc2626" />
        <text x="430" y="160" fontSize="14" fill="#dc2626" fontWeight="700" textAnchor="middle">الجاذبيّةُ الأرضيّة</text>
      </>}
      {m === "magnet" && <>
        <Magnet x={500} y={222} s={1} />
        <Clip x={120 + 300 * ease} y={238} rot={ease * 20} />
        {[0, 1, 2].map((i) => <path key={i} d={`M456 ${222 - 22 + i * 22} q-40 ${-8 + i * 8} -80 0`} fill="none" stroke="#94a3b8" strokeDasharray="3 5" opacity=".7" />)}
        <text x="270" y="140" fontSize="14" textAnchor="middle" fill="#334155" fontWeight="700">تجذبُ دونَ أن تلامسَ!</text>
      </>}
      {m === "electric" && <>
        <rect x="200" y="6" width="200" height="8" rx="4" fill="#6b7280" />
        {[-1, 1].map((d) => { const a = d * 0.35 * ease, x = 300 + d * 30 + Math.sin(a) * 170, y = 10 + Math.cos(a) * 170;
          return <g key={d}><line x1={300 + d * 30} y1="12" x2={x} y2={y} stroke="#64748b" strokeWidth="1.5" /><Balloon x={x} y={y + 32} id={`fob${d}`} />
            <text x={x} y={y + 36} fill="#fff" fontSize="16" fontWeight="800" textAnchor="middle">− −</text></g>; })}
        <text x="300" y="290" fontSize="14" textAnchor="middle" fill="#fff" fontWeight="700">تنافرٌ بسببِ الشحناتِ المتشابهة</text>
      </>}
      {!m && <Plate x={300} y={150}>اخترْ تجربةً من الأسفل</Plate>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">{FORCES.map((x) => <Btn key={x.k} on={m === x.k} onClick={() => go(x.k)}>{x.t}</Btn>)}</div>
  </>);
}

/* ------------------------------------------------------------------ energy: potential energy turns into kinetic energy */
function EnergyLab({ say, mark, done }: Api) {
  /* by hand: the child lifts the ball up the stand to any height and lets go; the higher it starts, the deeper the dent */
  const ground = 236, LOW = 150, HIGH = 40;
  const [top, setTop] = useState(LOW), [t, setT] = useState(0), [run, setRun] = useState(false), [dents, setDents] = useState<{ x: number; d: number }[]>([]), [held, setHeld] = useState(false);
  const fall = 0.45 + 0.45 * (ground - top) / (ground - HIGH);
  useLoop(run, (dt) => setT((x) => Math.min(1, x + dt / fall)));
  const bx = t >= 1 && !run && dents.length ? dents[dents.length - 1].x : 300 + (dents.length % 3 - 1) * 46;
  useEffect(() => { if (run && t >= 1) {
    setRun(false); const depth = (ground - top) / (ground - HIGH);
    setDents((d) => [...d.slice(-2), { x: bx, d: depth }]);
    const k = depth > 0.78 ? "high" : depth < 0.5 ? "low" : null; if (k) { mark(k); say(k); }
  } }, [run, t, top, bx, mark, say]);
  const y = top + (ground - top) * t * t, pe = 1 - t * t, scale = (ground - top) / (ground - HIGH);
  const drag = useSvgDrag((_dx, dy) => { if (run) return; const from = t > 0 ? Math.min(210, y) : top; setHeld(true); setT(0); setTop(Math.max(HIGH, Math.min(210, from + dy))); }, () => { setHeld(false); setT(0); setRun(true); });
  return (<>
    <Stage h={300}>
      <LabRoom h={300} bench={262} id="en" />
      <defs><linearGradient id="enclay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9a58f" /><stop offset="1" stopColor="#7d6a55" /></linearGradient></defs>
      <rect x="176" y="246" width="248" height="22" rx="6" fill="#5b4a3a" /><rect x="180" y="248" width="240" height="16" rx="5" fill="url(#enclay)" />
      <text x="300" y="285" fontSize="13" textAnchor="middle" fill="#fff" fontWeight="700">طين</text>
      {dents.map((v, i) => <ellipse key={i} cx={v.x} cy={251 + v.d * 3} rx={10 + v.d * 16} ry={3 + v.d * 6} fill={v.d > 0.6 ? "#3a2d20" : "#4a3b2c"} />)}
      <rect x="146" y="30" width="8" height="232" rx="3" fill="#9aa3ad" />
      {[HIGH, LOW].map((yy) => <rect key={yy} x="146" y={yy - 2} width="40" height="4" fill="#6b7280" />)}
      <text x="196" y="44" fontSize="13" textAnchor="start" fill="#334155" fontWeight="700">عالٍ</text><text x="196" y="154" fontSize="13" textAnchor="start" fill="#334155" fontWeight="700">منخفض</text>
      {(held || !run) && t === 0 && <line x1="154" y1={top} x2={bx - 16} y2={top} stroke="#64748b" strokeDasharray="4 4" />}
      <Floor x={bx} y={250} rx={8 + 10 * t * t} o={0.1 + 0.25 * t * t} />
      <g {...drag}><circle cx={bx} cy={y} r="30" fill="transparent" /><Ball x={bx} y={y} r={14} c="#6b7280" id="enball" /></g>
      {!run && t === 0 && !held && <text x={bx + 40} y={top - 26} fontSize="13" fill="#334155" fontWeight="700" textAnchor="middle">👆 ارفعِ الكرةَ ثمّ أفلتْها</text>}
      <g><text x="500" y="40" fontSize="13" textAnchor="middle" fill="#334155" fontWeight="700">طاقةُ الوضع</text><rect x="470" y="50" width="60" height="100" rx="6" fill="#e2e8f0" stroke="#94a3b8" />
        <rect x="470" y={150 - 100 * pe * scale} width="60" height={100 * pe * scale} rx="6" fill="#8b5cf6" /></g>
      <g><text x="500" y="180" fontSize="13" textAnchor="middle" fill="#334155" fontWeight="700">الطاقةُ الحركيّة</text><rect x="470" y="190" width="60" height="70" rx="6" fill="#e2e8f0" stroke="#94a3b8" />
        <rect x="470" y={260 - 70 * (1 - pe) * scale} width="60" height={70 * (1 - pe) * scale} rx="6" fill="#f97316" /></g>
      {done.has("low") && done.has("high") && <text x="300" y="20" fontSize="14" textAnchor="middle" fill="#7c3aed" fontWeight="700">كلّما زادَ الارتفاعُ زادتْ طاقةُ الوضع، فغاصتِ الكرةُ أكثر</text>}
    </Stage>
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
      <LabRoom h={300} bench={250} id="ci" tone={lit ? "lab" : "dark"} />
      <Wire d="M150 196 L150 110 Q150 96 164 96 L282 96" />
      <Wire d="M318 96 L436 96 Q450 96 450 110 L450 216 Q450 230 436 230 L338 230" c="#2563eb" />
      {cut ? <><Wire d="M436 230 L380 230" c="#2563eb" /><Wire d="M352 230 L338 230" c="#2563eb" /><circle cx="380" cy="230" r="3" fill="#c87533" /><circle cx="352" cy="230" r="3" fill="#c87533" /></>
        : <Wire d="M436 230 L338 230" c="#2563eb" />}
      <Wire d="M262 230 L164 230 Q150 230 150 216 L150 214" />
      <Switch x={300} y={230} closed={closed} />
            <g transform="rotate(-90 150 205)"><Battery x={150} y={205} w={70} /></g>
      <Bulb x={300} y={70} on={lit} s={1} />
      <text x="300" y="282" fontSize="14" textAnchor="middle" fill={lit ? "#334155" : "#e5e7eb"} fontWeight="700">المفتاحُ الكهربائيّ: {closed ? "مغلق" : "مفتوح"}</text>
      <text x="96" y="208" fontSize="13" textAnchor="middle" fill={lit ? "#334155" : "#e5e7eb"}>بطّاريّة</text>
      {lit && [0, 0.33, 0.66].map((o) => <circle key={o} r="4" fill="#ffe27a"><animateMotion dur="2.4s" begin={`${o * 2.4}s`} repeatCount="indefinite" path="M150 170 L150 96 L450 96 L450 230 L150 230 L150 240" /></circle>)}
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
      <LabRoom h={300} bench={250} id="co" tone={lit ? "lab" : "dark"} />
      <Wire d="M150 186 L150 100 Q150 90 164 90 L282 90" /><Wire d="M318 90 L436 90 Q450 90 450 104 L450 216 Q450 230 436 230 L362 230" c="#2563eb" />
      <Wire d="M238 230 L164 230 Q150 230 150 216 L150 214" />
      <g transform="rotate(-90 150 200)"><Battery x={150} y={200} w={64} /></g>
      <Bulb x={300} y={64} on={lit} />
      <g><rect x="230" y="222" width="12" height="16" rx="3" fill="#2b2f36" /><rect x="358" y="222" width="12" height="16" rx="3" fill="#2b2f36" /></g>
      {r ? <g><rect x="236" y="221" width="128" height="18" rx="6" fill={r.c} stroke="#1f2937" strokeOpacity=".5" />
        <rect x="240" y="223" width="120" height="5" rx="2.5" fill="#fff" opacity={r.k === "glass" ? 0.7 : 0.35} /></g>
        : <text x="300" y="214" fontSize="14" textAnchor="middle" fill="#e5e7eb">ضعْ مادّةً في الفجوة 👇</text>}
      {r && <Plate x={300} y={274} c={r.ok ? "#14532d" : "#7f1d1d"}>{r.ok ? "مادّةٌ موصلة" : "مادّةٌ عازلة"}</Plate>}
      <g transform="translate(470 30)"><rect x="-10" y="-14" width="124" height={30 + ROD.filter((x) => done.has(x.k)).length * 22} rx="8" fill="#fffdf6" stroke="#d6c7a1" />
        <text x="52" y="2" fontSize="13" textAnchor="middle" fontWeight="700">جدولُ ملاحظاتي</text>
        {ROD.filter((x) => done.has(x.k)).map((x, i) => <text key={x.k} x="52" y={26 + i * 22} fontSize="13" textAnchor="middle">{x.t.split(" ")[1]}: {x.ok ? "💡 يضيء" : "⚫ لا يضيء"}</text>)}</g>
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">{ROD.map((x) => <Btn key={x.k} on={r?.k === x.k} onClick={() => pick(x)}>{x.t}</Btn>)}</div>
  </>);
}

/* ------------------------------------------------------------------ watercycle: evaporation, condensation, precipitation, collection */
const WC = [{ k: "evap", t: "☀️ التبخّر" }, { k: "cond", t: "☁️ التكاثف" }, { k: "rain", t: "🌧️ الهطل" }, { k: "flow", t: "🏞️ الجريان والتسرّب" }] as const;
function WaterCycleLab({ say, mark, done }: Api) {
  const tt = useClock(true);
  const [s, setS] = useState<string | null>(null);
  const go = (k: string) => { setS(k); mark(k); say(k); };
  return (<>
    <Stage h={300}>
      <defs>
        <linearGradient id="wcsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={s === "rain" ? "#7d8da0" : "#5ea9e6"} /><stop offset="1" stopColor={s === "rain" ? "#c3ccd6" : "#d8eefa"} /></linearGradient>
        <linearGradient id="wcsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a9ad9" /><stop offset="1" stopColor="#0f4c81" /></linearGradient>
        <linearGradient id="wcsoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a5230" /><stop offset="1" stopColor="#4a2f18" /></linearGradient>
        <linearGradient id="wcmt" x1="0" x2="1"><stop offset="0" stopColor="#9a9187" /><stop offset="1" stopColor="#6b635b" /></linearGradient>
        <Relief id="wcrel" scale={3} freq={0.05} />
      </defs>
      <rect width="600" height="300" fill="url(#wcsky)" />
      <Sun x={540} y={50} r={26} t={tt} id="wcsun" />
      <g filter="url(#wcrel)"><path d="M0 230 L120 110 L200 180 L260 140 L340 230 Z" fill="url(#wcmt)" /></g>
      <path d="M120 110 L104 128 L116 126 L126 134 L140 126Z" fill="#fff" /><path d="M120 110 L200 180 L180 200 L140 150Z" fill="#000" opacity=".15" />
      <path d="M0 230 Q160 214 330 230 L330 300 L0 300Z" fill="#6aa84f" />
      <rect x="0" y="236" width="330" height="64" fill="url(#wcsoil)" /><rect x="0" y="232" width="330" height="8" fill="#5c9a45" />
      {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(i * 47) % 320 + 6} cy={250 + (i * 13) % 44} r={1.5 + (i % 3)} fill="#3a2410" opacity=".5" />)}
      <rect x="0" y="282" width="330" height="18" fill="#3b82c4" opacity={s === "flow" ? 0.75 : 0.35} />
      <rect x="320" y="230" width="280" height="70" fill="url(#wcsea)" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${320 - ((tt * 20 + i * 30) % 40)} ${240 + i * 18} ${"q10 -4 20 0 ".repeat(15)}`} fill="none" stroke="#bfe8ff" strokeOpacity=".5" strokeWidth="1.5" />)}
      {(s === "evap" || done.has("evap")) && [400, 450, 500, 550].map((x, i) => [0, 1, 2].map((k) => { const p = ((tt * 0.35 + k / 3 + i * 0.13) % 1); return (
        <path key={`${x}${k}`} d={`M${x + Math.sin(p * 8) * 4} ${226 - p * 150} q5 -8 0 -16`} fill="none" stroke="#e6f6ff" strokeWidth="3" strokeLinecap="round" opacity={(s === "evap" ? 0.9 : 0.3) * (1 - p)} />); }))}
      {(s === "cond" || s === "rain" || done.has("cond")) && <g opacity={s === "cond" || s === "rain" ? 1 : 0.5} transform={`translate(${Math.sin(tt * 0.4) * 6} 0)`}>
        {[[230, 66, 46], [270, 50, 40], [310, 64, 42], [250, 80, 50], [292, 82, 46]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r * (s === "cond" ? Math.min(1, 0.6 + tt * 0.1) : 1)} fill={s === "rain" ? "#7b8898" : "#f6f9fc"} />)}
        <ellipse cx="270" cy="98" rx="80" ry="14" fill={s === "rain" ? "#5d6a79" : "#d5dee8"} /></g>}
      {s === "rain" && Array.from({ length: 30 }, (_, i) => { const x = 200 + (i * 37) % 150, y = 100 + ((tt * 220 + i * 53) % 130); return <line key={i} x1={x} y1={y} x2={x - 3} y2={y + 12} stroke="#dbeafe" strokeWidth="2" strokeLinecap="round" />; })}
      {s === "flow" && <><path d="M140 150 q40 40 80 50 t110 40" fill="none" stroke="#3b9be0" strokeWidth="7" strokeLinecap="round" />
        <path d="M140 150 q40 40 80 50 t110 40" fill="none" stroke="#e0f4ff" strokeWidth="2" strokeDasharray="6 10" strokeDashoffset={-tt * 40} />
        {[0, 1, 2, 3].map((i) => { const p = (tt * 0.4 + i / 4) % 1; return <circle key={i} cx={200 + i * 18} cy={240 + p * 42} r="3" fill="#7cc4ff" opacity={1 - p} />; })}
        <text x="160" y="295" fontSize="12" fill="#fff" fontWeight="700">مياهٌ جوفيّة</text></>}
      {s && <Plate x={300} y={22}>{WC.find((x) => x.k === s)!.t}</Plate>}
    </Stage>
    <div className="mt-4 flex flex-wrap justify-center gap-2">{WC.map((x) => <Btn key={x.k} on={s === x.k} onClick={() => go(x.k)}>{x.t}</Btn>)}</div>
  </>);
}

export const G4_LABS: Record<string, (a: Api) => ReactNode> = {
  rays: (a) => <RaysLab {...a} />, reflect: (a) => <ReflectLab {...a} />, seethru: (a) => <SeeThruLab {...a} />, shadow: (a) => <ShadowLab {...a} />,
  spin: (a) => <SpinLab {...a} />, orbit: (a) => <OrbitLab {...a} />, forces: (a) => <ForcesLab {...a} />, energy: (a) => <EnergyLab {...a} />,
  circuit: (a) => <CircuitLab {...a} />, conduct: (a) => <ConductLab {...a} />, watercycle: (a) => <WaterCycleLab {...a} />,
};
