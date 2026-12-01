"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Panel, Slider, Readout, Challenge, DataTable } from "./ui";
import type { LabProps } from "./types";
import { useT } from "@/i18n/client";

type Bubble = { id: number; x: number; y: number; r: number };

export default function EnzymeLab({ onComplete }: LabProps) {
  const t = useT();
  const opt = useMemo(() => 34 + Math.round(Math.random() * 8), []); // hidden optimum °C
  const [T, setT] = useState(25);
  const [pH, setPH] = useState(7);
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [vol, setVol] = useState(0);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [rows, setRows] = useState<{ T: number; pH: number; rate: number }[]>([]);
  const [check, setCheck] = useState<null | { ok: boolean; msg: string }>(null);
  const raf = useRef(0);

  const rate = useMemo(() => {
    const tf = T <= opt ? Math.exp(-((T - opt) ** 2) / (2 * 11 ** 2)) : Math.exp(-((T - opt) ** 2) / (2 * 6 ** 2));
    const pf = Math.exp(-((pH - 7) ** 2) / (2 * 1.4 ** 2));
    return 1.6 * tf * pf; // mL O2 per 10 s
  }, [T, pH, opt]);

  useEffect(() => {
    if (!running) return;
    let prev = performance.now(), sim = 0, v = 0, id = 0;
    const loop = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.05) * 6; prev = now; // 6x speed
      sim += dt; v += (rate / 10) * dt * (1 + (Math.random() - 0.5) * 0.1);
      setElapsed(sim); setVol(v);
      setBubbles((bs) => {
        const nb = bs.map((b) => ({ ...b, y: b.y - (1.2 + b.r * 0.3) })).filter((b) => b.y > 70);
        if (Math.random() < rate * 0.5) nb.push({ id: id++, x: 175 + Math.random() * 70, y: 300, r: 2 + Math.random() * 3 });
        return nb;
      });
      if (sim >= 60) {
        setRunning(false);
        setRows((r) => [...r, { T, pH, rate: v / 6 }].slice(-8));
        return;
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf.current);
  }, [running]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <Panel>
        <svg viewBox="0 0 520 360" className="block w-full">
          {/* water bath */}
          <rect x="120" y="180" width="180" height="150" fill={`rgba(${120 + T * 1.5},${140 - T * 0.4},${200 - T * 1.6},0.18)`} />
          <line x1="120" y1="180" x2="300" y2="180" stroke="#F3EEE4" strokeOpacity=".3" />
          {/* test tube */}
          <path d="M170 80 V300 a40 30 0 0 0 80 0 V80" fill="none" stroke="#F3EEE4" strokeOpacity=".8" strokeWidth="1.5" />
          <path d="M171 150 V300 a39 29 0 0 0 78 0 V150 Z" fill="#cfd9e6" fillOpacity=".18" />
          {bubbles.map((b) => <circle key={b.id} cx={b.x} cy={b.y} r={b.r} fill="none" stroke="#F3EEE4" strokeOpacity=".8" />)}
          {/* delivery tube to gas syringe */}
          <path d="M210 80 V50 H400 V90" fill="none" stroke="#F3EEE4" strokeOpacity=".4" strokeWidth="3" />
          <rect x="360" y="90" width="80" height="210" fill="none" stroke="#F3EEE4" strokeOpacity=".7" />
          <rect x="361" y="91" width="78" height={Math.min(208, vol * 13)} fill="#D9BC85" fillOpacity=".35" />
          {Array.from({ length: 9 }).map((_, i) => (
            <g key={i}>
              <line x1="440" y1={91 + i * 26} x2="448" y2={91 + i * 26} stroke="#F3EEE4" strokeOpacity=".5" />
              <text x="452" y={94 + i * 26} fontSize="9" fill="#F3EEE4" fillOpacity=".5">{i * 2}</text>
            </g>
          ))}
          <text x="400" y="320" fontSize="10" fill="#F3EEE4" fillOpacity=".5" textAnchor="middle">O₂ mL</text>
          <text x="210" y="350" fontSize="10" fill="#F3EEE4" fillOpacity=".5" textAnchor="middle">catalase + H₂O₂</text>
        </svg>
        <div className="grid grid-cols-3 gap-4 px-5 pb-5">
          <Readout label="time" value={elapsed.toFixed(0)} unit="s / 60" />
          <Readout label="O₂ collected" value={vol.toFixed(2)} unit="mL" />
          <Readout label="bath" value={T.toFixed(0)} unit="°C" />
        </div>
      </Panel>
      <div className="space-y-5">
        <div className="space-y-5 border border-line bg-white p-5">
          <Slider label={t("درجة حرارة الحمّام المائي", "Water-bath temperature")} value={T} min={0} max={80} step={1} unit="°C" onChange={setT} disabled={running} />
          <Slider label={t("الرقم الهيدروجيني للمحلول", "Solution pH")} value={pH} min={2} max={12} step={0.5} unit="pH" onChange={setPH} disabled={running} />
          <button className="btn btn-ink w-full" disabled={running}
            onClick={() => { setVol(0); setElapsed(0); setBubbles([]); setRunning(true); }}>
            {t("ابدأ القياس لمدة 60 ثانية", "Run a 60-second measurement")}
          </button>
        </div>
        <DataTable cols={["T (°C)", "pH", "rate (mL/10s)"]}
          rows={rows.map((r) => [r.T, r.pH, r.rate.toFixed(2)])}
          empty={t("غيّر درجة الحرارة وسجّل معدل إنتاج الأكسجين", "Vary the temperature and record the oxygen rate")} />
        <Challenge
          prompt={<>{t("عند pH = 7، ما درجة الحرارة المثلى لعمل إنزيم الكاتاليز في هذه العينة؟ استخدم خمس قراءات على الأقل.", "At pH 7, what is the optimum temperature for catalase in this sample? Use at least five readings.")}</>}
          unit="°C"
          result={check}
          onCheck={(v) => {
            if (rows.length < 5) return setCheck({ ok: false, msg: t(`تحتاج ${5 - rows.length} قراءات إضافية قبل الحكم.`, `You need ${5 - rows.length} more reading(s) first.`) });
            const ok = Math.abs(v - opt) <= 3;
            setCheck({ ok, msg: ok ? t(`صحيح، الذروة قرب ${opt} °C.`, `Correct — the peak is near ${opt} °C.`) : t("ارسم المعدل مقابل الحرارة وابحث عن القمة بين أعلى قراءتين.", "Plot rate against temperature and look for the peak between your two highest readings.") });
            if (ok) onComplete?.({ score: Math.max(50, 100 - Math.abs(v - opt) * 10), data: { rows, answer: v } });
          }}
        />
      </div>
    </div>
  );
}
