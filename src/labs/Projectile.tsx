"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Panel, Slider, Readout, DataTable } from "./ui";
import type { LabProps } from "./types";
import { useT } from "@/i18n/client";

const g = 9.81;
type Shot = { pts: [number, number][]; range: number; tmax: number; hmax: number; angle: number; v: number };

export default function ProjectileLab({ onComplete }: LabProps) {
  const tr = useT();
  const [angle, setAngle] = useState(40);
  const [v, setV] = useState(18);
  const [h0, setH0] = useState(0);
  const [shots, setShots] = useState<Shot[]>([]);
  const [flying, setFlying] = useState<[number, number] | null>(null);
  const [msg, setMsg] = useState<null | { ok: boolean; text: string }>(null);
  const [tries, setTries] = useState(0);
  const target = useMemo(() => 22 + Math.round(Math.random() * 14), []);
  const raf = useRef(0);

  const W = 560, H = 320, X0 = 40, Y0 = 280, sx = 12; // 12 px per metre
  const toPx = (x: number, y: number): [number, number] => [X0 + x * sx, Y0 - y * sx];

  const fire = () => {
    const a = (angle * Math.PI) / 180, vx = v * Math.cos(a), vy = v * Math.sin(a);
    const tf = (vy + Math.sqrt(vy * vy + 2 * g * h0)) / g;
    const pts: [number, number][] = [];
    for (let i = 0; i <= 80; i++) { const t = (tf * i) / 80; pts.push([vx * t, h0 + vy * t - 0.5 * g * t * t]); }
    const shot: Shot = { pts, range: vx * tf, tmax: tf, hmax: h0 + (vy * vy) / (2 * g), angle, v };
    cancelAnimationFrame(raf.current);
    const start = performance.now();
    const loop = (now: number) => {
      const t = Math.min(((now - start) / 1000) * 1.4, tf);
      setFlying([vx * t, h0 + vy * t - 0.5 * g * t * t]);
      if (t < tf) raf.current = requestAnimationFrame(loop);
      else {
        setFlying(null);
        setShots((s) => [...s.slice(-5), shot]);
        const n = tries + 1; setTries(n);
        const hit = Math.abs(shot.range - target) <= 0.8;
        setMsg(hit ? { ok: true, text: tr(`إصابة! المدى ${shot.range.toFixed(2)} m بعد ${n} محاولة.`, `Hit! Range ${shot.range.toFixed(2)} m after ${n} attempt(s).`) }
          : { ok: false, text: tr(`المدى ${shot.range.toFixed(2)} m. ${shot.range < target ? "قصيرة" : "طويلة"} بـ ${Math.abs(shot.range - target).toFixed(2)} m.`, `Range ${shot.range.toFixed(2)} m — ${Math.abs(shot.range - target).toFixed(2)} m ${shot.range < target ? "short" : "long"}.`) });
        if (hit) onComplete?.({ score: Math.max(40, 100 - (n - 1) * 12), data: { tries: n, angle, v, h0 } });
      }
    };
    raf.current = requestAnimationFrame(loop);
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const last = shots[shots.length - 1];
  const a = (angle * Math.PI) / 180;
  const [cx, cy] = toPx(0, h0);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <Panel>
        <svg viewBox={`0 0 ${W} ${H}`} className="block w-full">
          <line x1="0" y1={Y0} x2={W} y2={Y0} stroke="#F1FBF4" strokeOpacity=".5" />
          {Array.from({ length: 11 }).map((_, i) => (
            <g key={i}>
              <line x1={X0 + i * 5 * sx} y1={Y0} x2={X0 + i * 5 * sx} y2={Y0 + 6} stroke="#F1FBF4" strokeOpacity=".4" />
              <text x={X0 + i * 5 * sx} y={Y0 + 18} fontSize="9" fill="#F1FBF4" fillOpacity=".45" textAnchor="middle">{i * 5}</text>
            </g>
          ))}
          {/* target */}
          <rect x={X0 + (target - 0.8) * sx} y={Y0 - 4} width={1.6 * sx} height="4" fill="#FFB066" />
          <line x1={X0 + target * sx} y1={Y0 - 4} x2={X0 + target * sx} y2={Y0 - 34} stroke="#FFB066" />
          <path d={`M ${X0 + target * sx} ${Y0 - 34} l 14 5 l -14 5 z`} fill="#FFB066" />
          {/* platform */}
          {h0 > 0 && <rect x={X0 - 20} y={cy} width="24" height={Y0 - cy} fill="#F1FBF4" fillOpacity=".12" />}
          {shots.map((s, i) => (
            <polyline key={i} fill="none" stroke="#F1FBF4" strokeOpacity={0.15 + (0.6 * (i + 1)) / shots.length}
              strokeDasharray={i === shots.length - 1 ? "" : "3 4"}
              points={s.pts.map(([x, y]) => toPx(x, y).join(",")).join(" ")} />
          ))}
          {/* cannon */}
          <line x1={cx} y1={cy} x2={cx + Math.cos(a) * 30} y2={cy - Math.sin(a) * 30} stroke="#F1FBF4" strokeWidth="7" strokeLinecap="round" />
          <circle cx={cx} cy={cy} r="8" fill="#F1FBF4" />
          {flying && <circle cx={toPx(...flying)[0]} cy={toPx(...flying)[1]} r="5" fill="#FFB066" />}
        </svg>
        <div className="grid grid-cols-4 gap-4 px-5 pb-5">
          <Readout label="range" value={last ? last.range.toFixed(2) : "—"} unit="m" />
          <Readout label="max height" value={last ? last.hmax.toFixed(2) : "—"} unit="m" />
          <Readout label="flight time" value={last ? last.tmax.toFixed(2) : "—"} unit="s" />
          <Readout label="target" value={String(target)} unit="m" />
        </div>
      </Panel>
      <div className="space-y-5">
        <div className="space-y-5 border border-line bg-white p-5">
          <Slider label={tr("زاوية الإطلاق", "Launch angle")} value={angle} min={5} max={85} step={1} unit="°" onChange={setAngle} />
          <Slider label={tr("السرعة الابتدائية", "Initial speed")} value={v} min={5} max={25} step={0.5} unit="m/s" onChange={setV} />
          <Slider label={tr("ارتفاع المنصة", "Platform height")} value={h0} min={0} max={8} step={0.5} unit="m" onChange={setH0} />
          <button className="btn btn-ink w-full" onClick={fire} disabled={!!flying}>{tr("أطلق", "Fire")}</button>
          {msg && <p className={`text-sm ${msg.ok ? "text-ok" : "text-bad"}`}>{msg.text}</p>}
          <p className="text-xs leading-6 text-slate">
            {tr("المهمة: أصب الهدف البرتقالي على بعد", "Mission: hit the orange target at")} <span className="num">{target} m</span> {tr("بأقل عدد من المحاولات. احسب قبل الإطلاق: R = v²·sin(2θ)/g عندما يكون الارتفاع صفراً.", "in as few shots as possible. Calculate first: R = v²·sin(2θ)/g when height is zero.")}
          </p>
        </div>
        <DataTable cols={["θ (°)", "v (m/s)", "R (m)", "H (m)"]}
          rows={shots.slice().reverse().map((s) => [s.angle, s.v.toFixed(1), s.range.toFixed(2), s.hmax.toFixed(2)])}
          empty={tr("لم تُطلق أي قذيفة بعد", "No shots fired yet")} />
      </div>
    </div>
  );
}
