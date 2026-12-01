"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Panel, Slider, Readout, Challenge, DataTable } from "./ui";
import type { LabProps } from "./types";
import { useT } from "@/i18n/client";

const PLANETS = [
  { key: "earth", label: ["الأرض", "Earth"], g: 9.81 },
  { key: "moon", label: ["القمر", "Moon"], g: 1.62 },
  { key: "mars", label: ["المريخ", "Mars"], g: 3.71 },
  { key: "jupiter", label: ["المشتري", "Jupiter"], g: 24.79 },
];

export default function PendulumLab({ onComplete }: LabProps) {
  const tr = useT();
  const [L, setL] = useState(1.0);
  const [amp, setAmp] = useState(12);
  const [planet, setPlanet] = useState(PLANETS[0]);
  const [running, setRunning] = useState(false);
  const [theta, setTheta] = useState((12 * Math.PI) / 180);
  const [t, setT] = useState(0);
  const [swings, setSwings] = useState(0);
  const [measured, setMeasured] = useState<number | null>(null);
  const [rows, setRows] = useState<(string | number)[][]>([]);
  const [check, setCheck] = useState<null | { ok: boolean; msg: string }>(null);
  const target = useMemo(() => ({ L: 0.64 + Math.round(Math.random() * 6) * 0.12 }), []);

  const state = useRef({ th: theta, w: 0, t: 0, lastSign: 0, crossings: 0, firstCross: -1 });
  const raf = useRef<number>(0);

  const reset = () => {
    const th0 = (amp * Math.PI) / 180;
    state.current = { th: th0, w: 0, t: 0, lastSign: Math.sign(th0), crossings: 0, firstCross: -1 };
    setTheta(th0); setT(0); setSwings(0);
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { reset(); setMeasured(null); }, [L, amp, planet]);

  useEffect(() => {
    if (!running) return;
    let prev = performance.now();
    const g = planet.g;
    const f = (th: number) => -(g / L) * Math.sin(th);
    const tick = (now: number) => {
      let dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      const s = state.current;
      const h = 1 / 600;
      while (dt > 0) {
        const step = Math.min(h, dt); dt -= step;
        // RK4
        const k1t = s.w, k1w = f(s.th);
        const k2t = s.w + 0.5 * step * k1w, k2w = f(s.th + 0.5 * step * k1t);
        const k3t = s.w + 0.5 * step * k2w, k3w = f(s.th + 0.5 * step * k2t);
        const k4t = s.w + step * k3w, k4w = f(s.th + step * k3t);
        s.th += (step / 6) * (k1t + 2 * k2t + 2 * k3t + k4t);
        s.w += (step / 6) * (k1w + 2 * k2w + 2 * k3w + k4w);
        s.t += step;
        const sign = Math.sign(s.th);
        if (sign !== 0 && sign !== s.lastSign) {
          s.lastSign = sign;
          if (s.firstCross < 0) s.firstCross = s.t;
          else s.crossings++;
        }
      }
      setTheta(s.th); setT(s.t);
      const full = Math.floor(s.crossings / 2);
      setSwings(full);
      if (full >= 10 && s.firstCross >= 0) {
        // stop after 10 full oscillations, period = elapsed / 10
        const T = (s.t - s.firstCross) / (s.crossings / 2);
        setMeasured(T);
        setRunning(false);
        setRows((r) => [...r, [L.toFixed(2), planet.g.toFixed(2), amp, T.toFixed(3), (T * T).toFixed(3)]].slice(-8));
        return;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [running, L, planet]); // eslint-disable-line react-hooks/exhaustive-deps

  // drawing
  const W = 520, H = 380, px = W / 2, py = 30;
  const scale = 300 / 2.0; // 2 m max
  const bx = px + Math.sin(theta) * L * scale;
  const by = py + Math.cos(theta) * L * scale;
  const theory = 2 * Math.PI * Math.sqrt(L / planet.g);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <Panel>
        <svg viewBox={`0 0 ${W} ${H}`} className="block w-full">
          <line x1={px - 90} y1={py} x2={px + 90} y2={py} stroke="#F3EEE4" strokeOpacity=".5" strokeWidth="2" />
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={i} x1={px - 80 + i * 20} y1={py - 8} x2={px - 88 + i * 20} y2={py} stroke="#F3EEE4" strokeOpacity=".25" />
          ))}
          <path d={`M ${px} ${py + 46} A 46 46 0 0 ${theta > 0 ? 0 : 1} ${px + Math.sin(theta) * 46} ${py + Math.cos(theta) * 46}`}
            fill="none" stroke="#D9BC85" strokeOpacity=".6" />
          <line x1={px} y1={py} x2={px} y2={H - 10} stroke="#F3EEE4" strokeOpacity=".12" strokeDasharray="3 5" />
          <line x1={px} y1={py} x2={bx} y2={by} stroke="#F3EEE4" strokeWidth="1.5" />
          <circle cx={px} cy={py} r="4" fill="#F3EEE4" />
          <circle cx={bx} cy={by} r="15" fill="#D9BC85" />
          <circle cx={bx - 4} cy={by - 4} r="4" fill="#fff" fillOpacity=".35" />
        </svg>
        <div className="grid grid-cols-4 gap-4 px-5 pb-5">
          <Readout label="time" value={t.toFixed(2)} unit="s" />
          <Readout label="angle" value={((theta * 180) / Math.PI).toFixed(1)} unit="°" />
          <Readout label="oscillations" value={String(swings)} unit="/10" />
          <Readout label="period" value={measured ? measured.toFixed(3) : "—"} unit="s" />
        </div>
      </Panel>

      <div className="space-y-5">
        <div className="space-y-5 border border-line bg-white p-5">
          <Slider label={tr("طول الخيط", "String length")} value={L} min={0.2} max={2} step={0.01} unit="m" onChange={setL} disabled={running} />
          <Slider label={tr("زاوية الإزاحة", "Release angle")} value={amp} min={2} max={60} step={1} unit="°" onChange={setAmp} disabled={running} />
          <div>
            <div className="text-sm text-ink/80">{tr("الجاذبية", "Gravity")}</div>
            <div className="mt-2 grid grid-cols-4 gap-1">
              {PLANETS.map((p) => (
                <button key={p.key} disabled={running} onClick={() => setPlanet(p)}
                  className={`border px-2 py-1.5 text-xs transition ${planet.key === p.key ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"}`}>
                  {tr(p.label[0], p.label[1])}
                </button>
              ))}
            </div>
          </div>
          <button className="btn btn-ink w-full" onClick={() => { if (!running) { reset(); setMeasured(null); } setRunning(!running); }}>
            {running ? tr("إيقاف", "Stop") : tr("أطلق البندول وقِس 10 اهتزازات", "Release and time 10 oscillations")}
          </button>
          <p className="text-xs leading-6 text-slate">
            {tr("القيمة النظرية للزوايا الصغيرة:", "Small-angle theory:")} T = 2π√(L/g) = <span className="num">{theory.toFixed(3)} s</span>.{" "}
            {tr("جرّب زاوية كبيرة ولاحظ كيف يبتعد القياس عنها.", "Try a large angle and watch the measurement drift away from it.")}
          </p>
        </div>
        <DataTable cols={["L (m)", "g", "θ₀ (°)", "T (s)", "T²"]} rows={rows} empty={tr("أطلق البندول لتسجيل أول قياس", "Release the pendulum to record a first measurement")} />
        <Challenge
          prompt={<>{tr("على سطح الأرض، ما زمن الدورة لبندول طوله", "On Earth, what is the period of a pendulum of length")} <span className="num">{target.L.toFixed(2)} m</span> {tr("وزاوية صغيرة؟ تحقق بالتجربة أو بالحساب.", "at a small angle? Verify by experiment or calculation.")}</>}
          unit="s"
          result={check}
          onCheck={(v) => {
            const truth = 2 * Math.PI * Math.sqrt(target.L / 9.81);
            const err = Math.abs(v - truth) / truth;
            const ok = err < 0.03;
            setCheck({ ok, msg: ok ? tr(`إجابة دقيقة. القيمة ${truth.toFixed(3)} s.`, `Precise. The value is ${truth.toFixed(3)} s.`) : tr("ليست دقيقة بعد. قِس 10 اهتزازات بالطول المطلوب ثم اقسم الزمن على 10.", "Not yet. Time 10 oscillations at that length, then divide by 10.") });
            if (ok) onComplete?.({ score: Math.round(100 - err * 1000), data: { rows, answer: v, target: target.L } });
          }}
        />
      </div>
    </div>
  );
}
