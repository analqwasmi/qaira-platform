"use client";
/* «أقرأُ العددَ بصوتي»: the child reads a number aloud; the recogniser writes what it heard and we read the number in it
 * (digits, Fusha or Jordanian words). The heard number is laid under the asked one, place by place, so a slip shows
 * exactly which place was read wrong. A number that isn't the asked one counts as a try; hearing nothing does not. */
import { useState } from "react";
import type { Question } from "../schema";
import { speak } from "../speak";
import { useMic } from "./mic";
import { arWords, heardNumber, PLACE_AR } from "./arnum";

type Q = Extract<Question, { type: "saynum" }>;
/* the same colours as the place-value chart, from the ones up */
const COL = ["#ff6b9a", "#2fb35a", "#3d8bff", "#f39c12", "#16a085", "#8e44ad", "#e67e22", "#2c3e50", "#c0392b"];
const SHORT = ["آحاد", "عشرات", "مئات", "آحاد ألوف", "عشرات ألوف", "مئات ألوف", "آحاد ملايين", "عشرات ملايين", "مئات ملايين"];

function Digits({ n, vs, size = "big", win }: { n: number; vs?: number; size?: "big" | "small"; win?: boolean }) {
  const ds = String(n).split("").map(Number), L = ds.length, want = vs !== undefined ? String(vs) : null;
  return (
    <div dir="ltr" className="flex items-start justify-center gap-1 sm:gap-1.5">
      {ds.map((d, i) => {
        const place = L - 1 - i, gap = place % 3 === 2 && i > 0;
        const state = want === null ? "idle" : want[want.length - 1 - place] === String(d) ? "ok" : "bad";   // compare place by place
        return (
          <div key={i} className={`flex flex-col items-center ${gap ? "ml-2.5 sm:ml-4" : ""}`}>
            <div className={`grid place-items-center rounded-2xl font-black tabular-nums shadow-[inset_0_-5px_0_rgba(0,0,0,.18)] transition
                ${size === "big" ? "h-16 w-11 text-[2.6rem] sm:h-24 sm:w-16 sm:text-[3.6rem]" : "h-11 w-8 text-2xl sm:h-14 sm:w-11 sm:text-[2rem]"}
                ${state === "bad" ? "animate-[shake_.4s_ease] ring-4 ring-[#ff4d4f]" : state === "ok" || win ? "ring-4 ring-[#36d27a]" : ""}`}
              style={{ animation: win ? `av-pop .5s ease ${i * 0.09}s both` : undefined, boxShadow: win ? "0 0 24px #36d27a99, inset 0 -5px 0 rgba(0,0,0,.18)" : undefined, background: state === "bad" ? "#ffe3e3" : size === "big" ? COL[place] : "#fff", color: state === "bad" ? "#d62f2f" : size === "big" ? "#fff" : COL[place] }}>
              {d}
            </div>
            {size === "big" && <span className="mt-1 w-12 text-center text-[10px] font-bold leading-tight text-white/75 sm:w-16 sm:text-xs" dir="rtl">{SHORT[place]}</span>}
          </div>
        );
      })}
    </div>
  );
}

export function SayNumQ({ q, done, onRight, onWrong }: { q: Q; done: boolean; onRight: () => void; onWrong: () => void }) {
  const mic = useMic();
  const [said, setSaid] = useState("");
  const [heard, setHeard] = useState<number | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [ok, setOk] = useState(false);
  const [showWords, setShowWords] = useState(false);
  const words = arWords(q.n);

  const judge = (texts: string[]) => {
    const nums = texts.map(heardNumber).filter((x): x is number => x !== null);
    return nums.includes(q.n) ? q.n : nums[0] ?? null;
  };
  const start = () => {
    setSaid(""); setHeard(null); setNote(null);
    let won = false;
    mic.listen(["ar-JO", "ar-SA", "ar"], (h) => {
      setSaid(h.text);
      const n = judge([h.text, ...h.alts]); setHeard(n);
      if (n === q.n && !won) { won = true; mic.stop(); }
    }, (h, err) => {
      if (!h) { setNote(err === "denied" ? "اسمحْ للمتصفّحِ باستعمالِ الميكروفون، ثمّ جرّبْ مرّةً أخرى." : err === "network" ? "الاتّصالُ ضعيف، جرّبْ مرّةً أخرى." : "لم أسمعْك جيّداً. اقتربْ من الميكروفون وجرّبْ مرّةً أخرى."); return; }
      const n = judge([h.text, ...h.alts]); setHeard(n);
      if (n === q.n) { setOk(true); onRight(); return; }
      if (n === null) { setNote("سمعتُ كلاماً بلا عدد. اقرأ العددَ كاملاً بصوتٍ واضح."); return; }
      const a = String(q.n), b = String(n);
      let slip = -1;
      if (a.length === b.length) for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) { slip = a.length - 1 - i; break; }
      setNote(a.length !== b.length
        ? `العددُ الذي قرأتَه فيه ${b.length} منازل، والمطلوبُ فيه ${a.length}. انتبهْ للدورات.`
        : `انتبهْ لمنزلةِ ${PLACE_AR[slip]}.`);
      onWrong();
    });
  };

  const solved = ok || done;
  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-[radial-gradient(120%_90%_at_50%_0%,#2b3f8f_0%,#16204d_55%,#0d1430_100%)] px-3 pb-6 pt-5 text-white shadow-xl sm:px-6" dir="rtl">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-40 [background:radial-gradient(circle_at_15%_20%,#ffffff22_0_2px,transparent_3px),radial-gradient(circle_at_80%_30%,#ffffff1a_0_2px,transparent_3px),radial-gradient(circle_at_60%_80%,#ffffff14_0_2px,transparent_3px)] [background-size:120px_120px]" />
      <div className="relative flex items-center justify-center gap-2 text-sm font-bold text-[#ffd76a]"><span>🎙️</span><span>أقرأُ العددَ بصوتي</span></div>

      <div className="relative mt-4"><Digits n={q.n} win={ok} /></div>

      {(solved || showWords) && <p className="relative mt-4 text-center text-lg font-bold leading-relaxed text-[#bfe7ff] sm:text-xl">{words}</p>}

      {!solved && mic.supported !== false && (
        <div className="relative mt-6 flex flex-col items-center gap-3">
          <button type="button" onClick={() => (mic.live ? mic.stop() : start())} aria-label={mic.live ? "توقّف" : "ابدأ القراءة"}
            className="relative grid h-24 w-24 place-items-center rounded-full outline-none sm:h-28 sm:w-28">
            {mic.live && <>
              <span className="absolute inset-0 animate-ping rounded-full bg-[#ff5c7a]/40" />
              <span className="absolute -inset-3 animate-[av-glow_1.2s_ease-in-out_infinite] rounded-full bg-[#ff5c7a]/25" />
            </>}
            <span className={`relative grid h-full w-full place-items-center rounded-full shadow-[0_10px_30px_rgba(0,0,0,.35),inset_0_-6px_0_rgba(0,0,0,.2)] transition ${mic.live ? "bg-[#ff3d63] scale-105" : "bg-[linear-gradient(160deg,#3ee07f,#17a957)] hover:scale-105"}`}>
              <svg viewBox="0 0 24 24" className="h-11 w-11" fill="#fff"><rect x="8.5" y="2.5" width="7" height="12" rx="3.5" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" /><path d="M12 17.5v3.5M8.5 21h7" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></svg>
            </span>
          </button>
          {mic.live && (
            <div className="flex h-7 items-end gap-1" aria-hidden>
              {Array.from({ length: 9 }, (_, i) => <span key={i} className="w-1.5 rounded-full bg-[#ffd76a]" style={{ height: mic.voice ? `${30 + ((i * 37) % 70)}%` : "20%", animation: mic.voice ? `av-bob ${0.5 + (i % 4) * 0.12}s ease-in-out ${i * 0.05}s infinite` : undefined, transition: "height .2s" }} />)}
            </div>
          )}
          <p className="text-center text-base text-white/85">{mic.live ? (mic.voice ? "أسمعُك…" : "تفضّلْ، اقرأ العدد الآن") : "ألمسُ الميكروفون، ثمّ أقرأُ العددَ كاملاً"}</p>
          {!showWords && <button type="button" onClick={() => { setShowWords(true); speak(words, "ar", q.readAudio); }} className="text-sm text-white/60 underline underline-offset-4">أحتاجُ مساعدة: كيف يُقرأ؟</button>}
        </div>
      )}

      {said && (
        <div className="relative mx-auto mt-4 max-w-md rounded-2xl bg-white/10 px-4 py-3 text-center backdrop-blur">
          <p className="text-xs font-bold text-white/60">سمعتُ:</p>
          <p className="mt-0.5 text-lg leading-relaxed">«{said}»</p>
          {heard !== null && heard !== q.n && <div className="mt-3"><Digits n={heard} vs={q.n} size="small" /></div>}
        </div>
      )}
      {note && !solved && <p className="relative mt-3 text-center font-bold text-[#ffb3b3]">{note}</p>}
      {ok && <p className="relative mt-4 animate-[av-pop_.5s_ease_both] text-center text-2xl font-black text-[#6dffa8]">✓ قرأتَ العددَ قراءةً صحيحة!</p>}

      {!solved && mic.supported === false && (
        <div className="relative mt-6 flex flex-col items-center gap-3 text-center">
          <p className="text-white/85">هذا المتصفّحُ لا يسمعُ الصوت. أقرأُ العددَ بصوتي أمامَ معلّمي أو أحدِ أهلي.</p>
          {!showWords && <button type="button" onClick={() => { setShowWords(true); speak(words, "ar", q.readAudio); }} className="text-sm text-white/70 underline">كيف يُقرأ؟</button>}
          <button type="button" onClick={() => { setOk(true); onRight(); }} className="btn !bg-[#2fbf5b] !px-8 !py-3 text-lg !text-white">✅ قرأتُه</button>
        </div>
      )}
    </div>
  );
}
