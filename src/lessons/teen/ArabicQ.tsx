"use client";
/* Grades 5–8 Arabic workshops (questions):
 *   read:  a book text to read in a clear Naskh hand with full tashkeel. Highlighted words show their meaning when
 *          tapped; a stopwatch measures the silent reading and gives the speed in words a minute.
 *   irab:  the إعراب workshop. The sentence is shown word by word; for each word under study the student picks its
 *          role (مبتدأ، خبر، فاعل …), its case (مرفوع، منصوب، مجرور) and its sign, then sees the full إعراب line written
 *          the way the book writes it. A wrong field turns red; after two misses it shows the answer.
 *   write: the writing (or speaking) workshop. The student writes in a box (or records their voice); automatic checks
 *          light up as the text meets them (length, a comma, a full stop, tanween …), then the student ticks the
 *          rubric and hands in, and a model answer is shown to compare with.
 *   hand:  handwriting: the model words are drawn faintly in Ruq'a (or Naskh) on a ruled line; the student writes over
 *          them with a finger or a pen until most of the model is covered. */
import { useEffect, useMemo, useRef, useState } from "react";
import type { Question } from "../schema";

type ReadQT = Extract<Question, { type: "read" }>;
type IrabQT = Extract<Question, { type: "irab" }>;
type WriteQT = Extract<Question, { type: "write" }>;
type HandQT = Extract<Question, { type: "hand" }>;

export const NASKH = { fontFamily: '"Noto Naskh Arabic", "Amiri", "Traditional Arabic", serif' } as const;
const RUQAA = '"Aref Ruqaa", "Noto Naskh Arabic", serif';
const DIA = /[ً-ٰٟـ]/g;
const plain = (s: string) => s.replace(DIA, "");
const wordsOf = (s: string) => plain(s).split(/[\s،,.؛:؟?!«»"()\-–]+/).filter(Boolean);
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/* ------------------------------------------------------------------ read */
export function ReadQ({ q, done, onRight }: { q: ReadQT; done: boolean; onRight: () => void }) {
  const [g, setG] = useState<number | null>(null);
  const [t0, setT0] = useState<number | null>(null);
  const [secs, setSecs] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const gloss = q.gloss ?? [];
  const n = useMemo(() => q.paras.reduce((a, p) => a + wordsOf(p).length, 0), [q.paras]);
  useEffect(() => { if (t0 === null || secs !== null) return; const h = setInterval(() => setNow(Date.now()), 250); return () => clearInterval(h); }, [t0, secs]);
  const re = gloss.length ? new RegExp(`(${gloss.map(([w]) => esc(w)).join("|")})`, "g") : null;
  const run = (p: string) => (re ? p.split(re) : [p]).map((part, i) => {
    const k = gloss.findIndex(([w]) => w === part);
    if (k < 0) return <span key={i}>{part}</span>;
    return <button key={i} type="button" onClick={() => setG(g === k ? null : k)}
      className={`rounded-md px-0.5 font-bold underline decoration-2 underline-offset-[6px] transition ${g === k ? "bg-orange/25 text-ink decoration-orange" : "text-forest decoration-leaf/60 hover:bg-sage"}`}>{part}</button>;
  });
  const el = secs ?? (t0 !== null ? (now - t0) / 1000 : 0);
  const wpm = secs ? Math.round((n / secs) * 60) : null;
  return (
    <div className="space-y-4">
      <article className="rounded-3xl border-2 border-line bg-[#fffdf7] p-5 shadow-sm md:p-8" style={NASKH}>
        {q.title && <h4 className="mb-4 text-center text-2xl font-bold text-forest md:text-3xl">{q.title}</h4>}
        {q.paras.map((p, i) => <p key={i} className="mb-4 text-[1.32rem] leading-[2.6rem] text-ink md:text-[1.5rem] md:leading-[3rem]" style={{ textIndent: "1.5em" }}>{run(p)}</p>)}
        {q.src && <p className="mt-2 text-start text-sm text-slate">{q.src}</p>}
      </article>
      {g !== null && gloss[g] && (
        <div className="rounded-2xl bg-orange/10 p-4 text-lg leading-8"><b style={NASKH}>{gloss[g][0]}</b>: {gloss[g][1]}</div>
      )}
      {gloss.length > 0 && g === null && <p className="text-sm text-slate">الكلماتُ الملوّنةُ لها معانٍ: اضغطْ على الكلمةِ لتعرفَ معناها.</p>}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-sage/50 p-4">
        <span className="text-lg">⏱️ القراءةُ الصامتة:</span>
        <span className="num text-2xl font-extrabold" dir="ltr">{Math.floor(el / 60)}:{String(Math.floor(el % 60)).padStart(2, "0")}</span>
        {t0 === null && !done && <button type="button" onClick={() => { setT0(Date.now()); setNow(Date.now()); }} className="btn btn-ink !px-6 !py-2">ابدأ</button>}
        {t0 !== null && secs === null && <button type="button" onClick={() => setSecs(Math.max(1, (Date.now() - t0) / 1000))} className="btn btn-ink !px-6 !py-2">أنهيتُ القراءة</button>}
        {wpm !== null && <span className="text-lg">قرأتَ <b className="num">{n}</b> كلمةً بسرعة <b className="num">{wpm}</b> كلمةً في الدقيقة{wpm > 260 ? " (هل قرأتَ كلّ الكلمات؟)" : ""}.</span>}
      </div>
      {!done && <button type="button" onClick={onRight} className="btn btn-ink w-full !py-3 text-lg">قرأتُ النصَّ وفهمتُه</button>}
    </div>
  );
}

/* ------------------------------------------------------------------ irab */
const CASES = ["مرفوعٌ", "منصوبٌ", "مجرورٌ"];
const VERB = (c: string) => (c.startsWith("مرفوع") ? "رفعِه" : c.startsWith("منصوب") ? "نصبِه" : c.startsWith("مجرور") ? "جرِّه" : "");
const SIGNS = ["الضمّةُ الظاهرةُ", "الفتحةُ الظاهرةُ", "الكسرةُ الظاهرةُ"];
type Field = "role" | "cas" | "sign";
const same = (a?: string, b?: string) => !!a && !!b && plain(a).replace(/\s+/g, " ").trim() === plain(b).replace(/\s+/g, " ").trim();

export function IrabQ({ q, done, onRight, onWrong }: { q: IrabQT; done: boolean; onRight: () => void; onWrong: () => void }) {
  const [k, setK] = useState(0);
  const [pick, setPick] = useState<Partial<Record<Field, string>>>({});
  const [bad, setBad] = useState<Partial<Record<Field, boolean>>>({});
  const [miss, setMiss] = useState(0);
  const [shown, setShown] = useState(false);
  const [missedOnce, setMissedOnce] = useState(false);
  const all = done || k >= q.parts.length;
  const part = q.parts[Math.min(k, q.parts.length - 1)];
  const fields: Field[] = (["role", "cas", "sign"] as Field[]).filter((f) => part[f]);
  const cases = q.parts.some((p) => p.cas?.startsWith("مبني")) ? [...CASES, "مبنيٌّ"] : CASES;
  const opts: Record<Field, string[]> = { role: q.roles, cas: cases, sign: q.signs ?? SIGNS };
  const label: Record<Field, string> = { role: "موقعُها في الجملة", cas: "حالتُها", sign: "علامتُها" };
  const full = (p: IrabQT["parts"][number]) => p.full ?? `${q.words[p.i]}: ${p.role}${p.cas ? ` ${p.cas}` : ""}${p.sign && p.cas && VERB(p.cas) ? `، وعلامةُ ${VERB(p.cas)} ${p.sign} على آخرِه` : ""}.`;
  const check = () => {
    const b: Partial<Record<Field, boolean>> = {};
    for (const f of fields) if (!same(pick[f], part[f])) b[f] = true;
    if (Object.keys(b).length === 0) { setBad({}); setMiss(0); setShown(false); setPick({}); if (k + 1 >= q.parts.length) { setK(q.parts.length); onRight(); } else setK(k + 1); return; }
    setBad(b);
    if (!missedOnce) { setMissedOnce(true); onWrong(); }
    if (miss + 1 >= 2) { setShown(true); setPick(Object.fromEntries(fields.map((f) => [f, part[f]!]))); setBad({}); }
    setMiss(miss + 1);
  };
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap justify-center gap-2 rounded-3xl bg-[#0f3d5e] p-5 text-white" style={NASKH}>
        {q.words.map((w, i) => {
          const pi = q.parts.findIndex((p) => p.i === i);
          const now = !all && pi === k, past = pi >= 0 && (all || pi < k);
          return <span key={i} className={`rounded-xl px-3 py-1 text-3xl leading-[3.2rem] transition md:text-4xl ${now ? "bg-orange text-ink ring-4 ring-orange/40" : past ? "bg-leaf/30" : pi >= 0 ? "underline decoration-orange decoration-2 underline-offset-8" : ""}`}>{w}</span>;
        })}
      </div>
      {!all && (
        <div className="space-y-3 rounded-3xl border-2 border-line bg-white p-4">
          <p className="text-lg">أُعربُ الكلمة: <b className="text-2xl" style={NASKH}>{q.words[part.i]}</b></p>
          {fields.map((f) => (
            <div key={f} className={`rounded-2xl p-3 ${bad[f] ? "bg-bad/10" : "bg-snow"}`}>
              <p className="mb-2 text-sm font-bold text-slate">{label[f]}{bad[f] ? " ✗" : ""}</p>
              <div className="flex flex-wrap gap-2">
                {opts[f].map((o) => (
                  <button key={o} type="button" onClick={() => { if (shown) return; setPick({ ...pick, [f]: o }); setBad({ ...bad, [f]: false }); }}
                    className={`rounded-xl border-2 px-4 py-2 text-lg transition ${same(pick[f], o) ? (shown ? "border-orange bg-orange/15" : "border-ink bg-ink text-white") : "border-line bg-white hover:border-ink"}`}>{o}</button>
                ))}
              </div>
            </div>
          ))}
          {shown && <p className="rounded-2xl bg-orange/10 p-3 text-lg leading-8">هذا هو الإعراب الصحيح: <b style={NASKH}>{full(part)}</b></p>}
          <button type="button" disabled={!shown && fields.some((f) => !pick[f])} onClick={shown ? () => { setShown(false); setMiss(0); setPick({}); if (k + 1 >= q.parts.length) { setK(q.parts.length); onRight(); } else setK(k + 1); } : check}
            className="btn btn-ink !px-10 !py-3 text-lg disabled:opacity-40">{shown ? "التالي" : "تحقّق"}</button>
        </div>
      )}
      {q.parts.some((_, i) => all || i < k) && (
        <div className="rounded-3xl border-2 border-leaf/40 bg-mint p-4" style={NASKH}>
          <p className="mb-1 text-sm font-bold text-green" style={{ fontFamily: "inherit" }}>الإعراب:</p>
          {q.parts.filter((_, i) => all || i < k).map((p, i) => <p key={i} className="text-xl leading-10">{full(p)}</p>)}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ write / speak */
export function WriteQ({ q, done, onRight, en = false }: { q: WriteQT; done: boolean; onRight: () => void; en?: boolean }) {
  const [text, setText] = useState(q.start ?? "");
  const [tick, setTick] = useState<boolean[]>(q.rubric.map(() => false));
  const [sent, setSent] = useState(false);
  const speak = q.mode === "speak";
  const n = wordsOf(text).length;
  const checks = (q.checks ?? []).map((c) => ({ ...c, ok: (plain(text).match(new RegExp(c.re, "gu")) ?? []).length >= (c.n ?? 1) }));
  const rec = useRecorder();
  const lenOk = speak ? rec.secs >= (q.secs ?? 30) * 0.6 || rec.fallback : n >= (q.min ?? 0);
  const ready = lenOk && checks.every((c) => c.ok) && tick.every(Boolean);
  const fin = done || sent;
  return (
    <div className="space-y-4">
      {!speak ? (
        <div>
          <textarea value={text} onChange={(e) => setText(e.target.value)} disabled={fin} rows={7} dir={en ? "ltr" : "rtl"} placeholder={en ? "Write here…" : "أكتبُ هنا…"}
            className="w-full rounded-2xl border-2 border-line bg-[#fffdf7] p-4 text-xl leading-9 outline-none focus:border-ink" style={NASKH} />
          <p className={`text-sm ${lenOk ? "text-green" : "text-slate"}`}>{en ? "Words: " : "عددُ الكلمات: "}<b className="num">{n}</b>{q.min ? (en ? ` (at least ${q.min})` : ` (المطلوب ${q.min} كلمةً على الأقلّ)`) : ""}</p>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-[#0f3d5e] p-5 text-white">
          {rec.state !== "rec" && !fin && <button type="button" onClick={rec.start} className="btn btn-ink !bg-orange !px-6 !py-3 text-lg !text-ink">🎙️ {rec.url ? (en ? "Record again" : "أعِدِ التسجيل") : (en ? "Start speaking" : "ابدأ التحدّث")}</button>}
          {rec.state === "rec" && <button type="button" onClick={rec.stop} className="btn !bg-bad !px-6 !py-3 text-lg text-white">⏹ {en ? "Stop" : "أنهيتُ"}</button>}
          <span className="num text-2xl font-extrabold" dir="ltr">{Math.floor(rec.secs / 60)}:{String(Math.floor(rec.secs % 60)).padStart(2, "0")}</span>
          {q.secs && <span className="text-sm text-white/75">الوقتُ المناسب نحوَ {q.secs <= 50 ? `${q.secs} ثانية` : q.secs <= 75 ? "دقيقة" : q.secs <= 105 ? "دقيقة ونصف" : q.secs <= 150 ? "دقيقتين" : `${Math.round(q.secs / 60)} دقائق`}</span>}
          {rec.url && <audio src={rec.url} controls className="h-10 max-w-full" />}
          {rec.err && <span className="w-full text-sm text-peach">لا يعمل الميكروفون هنا. تحدّثْ أمام معلّمك أو أحد أفراد أسرتك، ثمّ <button type="button" onClick={rec.skip} className="underline">اضغط هنا</button>.</span>}
        </div>
      )}
      {checks.length > 0 && (
        <ul className="grid gap-2 md:grid-cols-2">
          {checks.map((c, i) => <li key={i} className={`rounded-xl px-3 py-2 text-base ${c.ok ? "bg-ok/10 text-green" : "bg-snow text-slate"}`}>{c.ok ? "✓" : "○"} {c.t}</li>)}
        </ul>
      )}
      <div className="rounded-2xl border-2 border-line bg-white p-4">
        <p className="mb-2 font-bold">{en ? "Check your work before you hand it in:" : "أراجعُ عملي قبلَ التسليم:"}</p>
        {q.rubric.map((r, i) => (
          <label key={i} className="flex cursor-pointer items-start gap-3 py-1.5 text-lg leading-8">
            <input type="checkbox" checked={tick[i]} disabled={fin} onChange={() => setTick(tick.map((t, j) => (j === i ? !t : t)))} className="mt-2 h-5 w-5 accent-[#18A957]" />
            <span>{r}</span>
          </label>
        ))}
      </div>
      {!fin && <button type="button" disabled={!ready} onClick={() => { setSent(true); onRight(); }} className="btn btn-ink w-full !py-3 text-lg disabled:opacity-40">{speak ? (en ? "I am done" : "أنهيتُ حديثي") : (en ? "Hand in" : "أسلّمُ كتابتي")}</button>}
      {fin && q.sample && (
        <div className="rounded-3xl bg-mint p-5" style={en ? undefined : NASKH}>
          <p className="mb-2 text-sm font-bold text-green">{en ? "A model to compare with:" : "نموذجٌ أقارنُ به عملي:"}</p>
          {q.sample.split("\n").map((l, i) => <p key={i} className="text-xl leading-10">{l}</p>)}
        </div>
      )}
    </div>
  );
}

function useRecorder() {
  const [state, setState] = useState<"idle" | "rec" | "done">("idle");
  const [secs, setSecs] = useState(0);
  const [url, setUrl] = useState<string | null>(null);
  const [err, setErr] = useState(false);
  const [fallback, setFallback] = useState(false);
  const mr = useRef<MediaRecorder | null>(null), t0 = useRef(0), timer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => () => { if (timer.current) clearInterval(timer.current); mr.current?.stream.getTracks().forEach((t) => t.stop()); }, []);
  const start = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(s), chunks: Blob[] = [];
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = () => { s.getTracks().forEach((t) => t.stop()); setUrl(URL.createObjectURL(new Blob(chunks, { type: r.mimeType }))); setState("done"); };
      mr.current = r; r.start(); t0.current = Date.now(); setSecs(0); setUrl(null); setState("rec");
      timer.current = setInterval(() => setSecs((Date.now() - t0.current) / 1000), 250);
    } catch { setErr(true); }
  };
  const stop = () => { if (timer.current) clearInterval(timer.current); mr.current?.stop(); };
  return { state, secs, url, err, fallback, start, stop, skip: () => setFallback(true) };
}

/* ------------------------------------------------------------------ hand */
export function HandQ({ q, done, onRight }: { q: HandQT; done: boolean; onRight: () => void }) {
  const W = 1000, H = 300;
  const cv = useRef<HTMLCanvasElement | null>(null), ink = useRef<HTMLCanvasElement | null>(null);
  const model = useRef<[number, number][]>([]);
  const [pct, setPct] = useState(0);
  const [ok, setOk] = useState(false);
  const [mess, setMess] = useState(false);
  const font = q.font === "naskh" ? NASKH.fontFamily : RUQAA;
  const size = Math.min(150, Math.floor((W - 80) / Math.max(4, plain(q.text).length * 0.55)));
  useEffect(() => {
    let live = true;
    (document.fonts?.load(`${size}px ${font}`) ?? Promise.resolve()).then(() => {
      if (!live || !cv.current) return;
      const c = cv.current.getContext("2d")!;
      c.clearRect(0, 0, W, H);
      c.strokeStyle = "#cfe3d6"; c.lineWidth = 2;
      for (const y of [H * 0.72, H * 0.36]) { c.beginPath(); c.moveTo(20, y); c.lineTo(W - 20, y); c.stroke(); }
      c.font = `${size}px ${font}`; c.textAlign = "center"; c.direction = "rtl"; c.fillStyle = "#c9ccd1";
      c.fillText(q.text, W / 2, H * 0.72);
      const d = c.getImageData(0, 0, W, H).data, pts: [number, number][] = [];
      for (let y = 0; y < H; y += 4) for (let x = 0; x < W; x += 4) { const i = (y * W + x) * 4; if (d[i + 3] > 200 && d[i] < 215) pts.push([x, y]); }
      model.current = pts;
    });
    return () => { live = false; };
  }, [q.text, font, size]);
  const pos = (e: React.PointerEvent) => { const r = ink.current!.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H] as const; };
  const last = useRef<readonly [number, number] | null>(null);
  const down = (e: React.PointerEvent) => { if (done || ok) return; (e.target as Element).setPointerCapture(e.pointerId); last.current = pos(e); };
  const move = (e: React.PointerEvent) => {
    if (!last.current) return;
    const p = pos(e), c = ink.current!.getContext("2d")!;
    c.strokeStyle = "#0f3d5e"; c.lineWidth = Math.max(10, size / 9); c.lineCap = "round"; c.lineJoin = "round";
    c.beginPath(); c.moveTo(...last.current); c.lineTo(...p); c.stroke(); last.current = p;
  };
  const up = () => {
    if (!last.current) return; last.current = null;
    const d = ink.current!.getContext("2d")!.getImageData(0, 0, W, H).data, pts = model.current;
    if (!pts.length) return;
    const hit = pts.filter(([x, y]) => d[(y * W + x) * 4 + 3] > 0).length;
    let inked = 0; for (let y = 0; y < H; y += 4) for (let x = 0; x < W; x += 4) if (d[(y * W + x) * 4 + 3] > 0) inked++;
    setMess(inked > pts.length * 4);                       // scribbling over the whole box is not writing
    setPct(Math.round((100 * hit) / pts.length));
  };
  const clear = () => { ink.current!.getContext("2d")!.clearRect(0, 0, W, H); setPct(0); setMess(false); };
  const pass = pct >= 60 && !mess;
  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-3xl border-2 border-line bg-white" style={{ aspectRatio: `${W} / ${H}` }}>
        <canvas ref={cv} width={W} height={H} className="absolute inset-0 h-full w-full" />
        <canvas ref={ink} width={W} height={H} className="absolute inset-0 h-full w-full touch-none" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-line"><div className={`h-full transition-all ${pass ? "bg-leaf" : "bg-orange"}`} style={{ width: `${Math.min(100, pct)}%` }} /></div>
        <span className="num w-14 text-lg font-bold">{pct}%</span>
        {!done && !ok && <button type="button" onClick={clear} className="btn !border-2 !border-line !bg-white !px-5 !py-2">مسح</button>}
        {!done && !ok && <button type="button" disabled={!pass} onClick={() => { setOk(true); onRight(); }} className="btn btn-ink !px-8 !py-2 disabled:opacity-40">كتبتُها</button>}
      </div>
      {mess && <p className="text-base font-semibold text-bad">الحبرُ كثيرٌ خارجَ الحروف: أمسحُ وأكتبُ فوقَ الكلماتِ الرماديّةِ فقط.</p>}
      <p className="text-sm text-slate">أكتبُ فوقَ الكلماتِ الرماديّةِ بإصبعي أو بالقلم، من اليمين إلى اليسار، حتّى أغطّي معظمَها.</p>
    </div>
  );
}
