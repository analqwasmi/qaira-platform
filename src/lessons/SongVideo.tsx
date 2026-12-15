"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Step } from "./schema";
import { Confetti, Mascot, PALS, RoundBtn, palVars, sfx } from "./AnimVideo";
import { Hl } from "./Hl";
import "./kids-video.css";
import { World, isWorld, pickWorld, textSeed } from "./worlds";

type Song = Extract<Step, { type: "song" }>;
const L = (lang: "ar" | "en", ar: string, en: string) => (lang === "ar" ? ar : en);
const words = (t: string) => t.split(/\s+/).filter(Boolean);
const weight = (t: string) => Math.max(4, t.replace(/[\sً-ٰٟ.,،…!؟]/g, "").length);

/* ---------- instrumental backing, made in the browser (used until the sung recording arrives) ---------- */
const NOTE = (n: number) => 261.63 * Math.pow(2, n / 12); // semitones from middle C
// two bars per lyric line, four chords per two lines: C G Am F
const CHORDS = [[0, 4, 7], [7, 11, 14], [9, 12, 16], [5, 9, 12]];
const TUNE = [12, 16, 19, 16, 14, 16, 12, 7]; // a bright bell figure, one note per eighth

function backing(bpm: number) {
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  const ctx = new AC(), out = ctx.createGain(); out.gain.value = 0.55; out.connect(ctx.destination);
  const beat = 60 / bpm; let next = ctx.currentTime + 0.1, step = 0, timer = 0, chorus = false;
  const tone = (f: number, at: number, len: number, type: OscillatorType, vol: number) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, at + len);
    o.connect(g).connect(out); o.start(at); o.stop(at + len + 0.05);
  };
  const noise = (at: number, len: number, vol: number, hp: number) => {
    const b = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * len), ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = b; f.type = "highpass"; f.frequency.value = hp; g.gain.value = vol;
    s.connect(f).connect(g).connect(out); s.start(at);
  };
  const tick = () => {
    while (next < ctx.currentTime + 0.25) {
      const e = step % 8, bar = Math.floor(step / 8), ch = CHORDS[bar % 4];
      if (e % 4 === 0) tone(NOTE(ch[0] - 24), next, beat * 1.6, "triangle", 0.22);          // bass on 1 and 3
      if (e % 4 === 2) ch.forEach((n) => tone(NOTE(n - 12), next, beat * 0.8, "square", 0.025)); // chord on 2 and 4
      tone(NOTE(TUNE[(e + bar * 2) % 8] + (ch[0] > 6 ? -3 : 0)), next, beat * 0.45, "sine", 0.05); // bells
      noise(next, 0.04, 0.05, 7000);                                                         // hi-hat
      if (chorus && e % 4 === 2) noise(next, 0.12, 0.18, 1200);                              // claps in the chorus
      next += beat / 2; step++;
    }
  };
  return {
    start() { timer = window.setInterval(tick, 60); tick(); },
    pause() { window.clearInterval(timer); ctx.suspend(); },
    resume() { ctx.resume(); next = ctx.currentTime + 0.05; timer = window.setInterval(tick, 60); },
    chorus(on: boolean) { chorus = on; },
    stop() { window.clearInterval(timer); ctx.close(); },
  };
}

/** Lesson / unit song as a lyric video: the owl dances, notes float up, and each line is sung word by word.
 *  The lesson's letter stays colored in the lyrics. Plays the recorded song when there is one. */
export default function SongStep({ s, lang, onNext }: { s: Song; lang: "ar" | "en"; onNext: () => void }) {
  const [state, setState] = useState<"idle" | "play" | "pause" | "end">("idle");
  const [t, setT] = useState(0);
  const [dur, setDur] = useState(0);
  const audio = useRef<HTMLAudioElement | null>(null);
  const music = useRef<ReturnType<typeof backing>>(null);
  const clock = useRef({ at: 0, base: 0 });

  const beat = 60 / s.bpm, lineDur = beat * 8, intro = beat * 4;
  // when each line starts: given times, else spread over the recording by length, else on the beat
  const starts = useMemo(() => {
    if (s.times?.length === s.lines.length) return s.times;
    if (s.audio && dur) {
      const a = dur * 0.07, b = dur * 0.95, w = s.lines.map((l) => weight(l.t)), tot = w.reduce((x, y) => x + y, 0);
      let acc = a; return w.map((x) => { const v = acc; acc += ((b - a) * x) / tot; return v; });
    }
    return s.lines.map((_, i) => intro + i * lineDur);
  }, [s, dur, intro, lineDur]);
  const total = s.audio ? dur || 1 : intro + s.lines.length * lineDur + beat * 2;

  let k = -1; for (let i = 0; i < starts.length; i++) if (t >= starts[i]) k = i;
  const end = (i: number) => (i + 1 < starts.length ? starts[i + 1] : s.audio ? dur * 0.97 : starts[i] + lineDur);
  const line = s.lines[k], ws = line ? words(line.t) : [];
  const frac = line ? Math.min(1, (t - starts[k]) / Math.max(0.5, (end(k) - starts[k]) * 0.85)) : 0;
  const lit = Math.floor(frac * ws.length + 0.25);
  const chorus = !!line?.chorus;
  const block = s.lines.slice(0, k + 1).filter((l, i, a) => l.chorus && !a[i - 1]?.chorus).length; // chorus count so far
  const wtext = useMemo(() => `${s.title} ${s.lines.map((l) => l.t).join(" ")}`, [s]);
  const world = useMemo(() => (isWorld(s.world) ? s.world : pickWorld(wtext, s.lines.length)), [s, wtext]);
  const wv = useMemo(() => textSeed(wtext), [wtext]);
  const p = PALS[(chorus ? 3 + block : k < 0 ? 0 : 1 + Math.floor(k / 4)) % PALS.length];

  // clock
  useEffect(() => {
    if (state !== "play") return;
    let raf = 0;
    const loop = () => {
      const now = audio.current && s.audio ? audio.current.currentTime : clock.current.base + (performance.now() - clock.current.at) / 1000;
      setT(now);
      if (!s.audio && now >= total) { setState("end"); return; }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [state, s.audio, total]);
  useEffect(() => { music.current?.chorus(chorus); }, [chorus]);
  useEffect(() => { if (state === "end") { music.current?.stop(); music.current = null; sfx("tada", true); } }, [state]);
  useEffect(() => () => { music.current?.stop(); audio.current?.pause(); }, []);

  const play = () => {
    if (state === "pause") {
      clock.current.at = performance.now();
      if (s.audio) audio.current?.play().catch(() => {}); else music.current?.resume();
      setState("play"); return;
    }
    setT(0); clock.current = { at: performance.now(), base: 0 };
    if (s.audio) {
      audio.current?.pause();
      const a = new Audio(s.audio); audio.current = a;
      a.onloadedmetadata = () => setDur(a.duration);
      a.onended = () => setState("end");
      a.play().catch(() => setState("pause"));
    } else {
      music.current?.stop(); music.current = backing(s.bpm); music.current?.start();
    }
    setState("play");
  };
  const pause = () => {
    clock.current.base = t;
    if (s.audio) audio.current?.pause(); else music.current?.pause();
    setState("pause");
  };

  const notes = useMemo(() => Array.from({ length: 9 }, (_, i) => ({ x: 6 + ((i * 37) % 88), d: (i * 0.7) % 5, s: 3.5 + (i % 3) * 1.4, c: ["♪", "♫", "♬", "🎵"][i % 4] })), []);

  return (
    <div className="mx-auto max-w-4xl">
      <h3 className="display mb-4 text-center text-3xl">🎵 {s.title}</h3>
      <div className="kv relative aspect-video overflow-clip rounded-[28px] shadow-[0_10px_0_rgba(0,0,0,.08),0_20px_40px_rgba(30,60,120,.18)] ring-[6px] ring-white"
        dir="rtl" style={{ containerType: "size", ...palVars(p) }}>
        <World name={world} shot={k + 1} v={wv} />

        {state !== "idle" && notes.map((n, i) => (
          <span key={i} className="kv-note absolute bottom-[8cqh] font-bold" aria-hidden
            style={{ left: `${n.x}%`, fontSize: `${n.s * 2}cqh`, color: p.tiles[i % 4], animationDelay: `${n.d}s`, animationPlayState: state === "play" ? "running" : "paused" }}>{n.c}</span>
        ))}

        {state !== "idle" && state !== "end" && (
          <>
            <span className="kv-txt absolute inset-x-0 top-[4cqh] mx-auto w-fit rounded-full bg-white px-[4cqh] py-[.8cqh] text-[5cqh]"
              style={{ textShadow: "none", boxShadow: `0 0 0 .8cqh ${p.tiles[0]}` }}>
              {chorus ? "⭐ " : "🎵 "}{s.title}
            </span>
            {k < 0 ? (
              <div key="intro" className="kv-pop absolute inset-0 flex items-center justify-center">
                <span className="kv-txt text-[11cqh]">{L(lang, "يلّا نغنّي!", "Let's sing!")}</span>
              </div>
            ) : (
              <div key={`l${k}`} className="absolute inset-x-[4cqh] top-[22cqh] flex flex-col items-center gap-[4cqh] text-center">
                <p className="kv-rise kv-txt text-[11cqh] leading-[1.35]">
                  {ws.map((w, j) => (
                    <span key={j} className="inline-block transition-all duration-200"
                      style={{ opacity: j < lit ? 1 : 0.5, transform: j === lit - 1 ? "translateY(-1.2cqh) scale(1.08)" : "none" }}>
                      <Hl text={w} outlined />{j < ws.length - 1 ? " " : ""}
                    </span>
                  ))}
                </p>
                {s.lines[k + 1] && <p className="kv-font text-[5.5cqh] font-bold opacity-60" style={{ color: p.ink }}>{s.lines[k + 1].t}</p>}
              </div>
            )}
            {chorus && <Confetti key={`c${block}`} n={30} delay={0} />}
            <Mascot talking={state === "play" && k >= 0} cheer={state === "play"} className="absolute bottom-[3cqh] left-[3cqh] z-[5] h-[26cqh] w-[24cqh]" />
            <Mascot talking={false} cheer={state === "play" && chorus} className="absolute bottom-[3cqh] right-[3cqh] z-[5] h-[20cqh] w-[18cqh] -scale-x-100" />
          </>
        )}

        {state === "idle" && (
          <button type="button" onClick={play} className="absolute inset-0 flex flex-col items-center justify-center gap-[3cqh]">
            <div className="flex items-end gap-[3cqh]">
              <Mascot cheer className="kv-pop h-[36cqh] w-[33cqh]" />
              <span className="kv-pulse mb-[8cqh] flex h-[20cqh] w-[20cqh] items-center justify-center rounded-full text-[9cqh] text-white" style={{ background: p.hi }}>▶</span>
            </div>
            <span className="kv-txt text-[6.5cqh]">🎵 {L(lang, s.kind === "unit" ? "أغنية الوحدة" : "أغنية الدرس", s.kind === "unit" ? "Unit song" : "Lesson song")}</span>
          </button>
        )}

        {state === "end" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-[3cqh]">
            <Confetti n={44} />
            <span className="kv-pop text-[22cqh] leading-none">👏</span>
            <span className="kv-pop kv-txt text-[10cqh]" style={{ animationDelay: ".2s" }}>{L(lang, "برافو! غنّيت معنا", "Bravo! You sang along")}</span>
          </div>
        )}

        {state !== "idle" && (
          <div className="absolute inset-x-0 bottom-0 h-[1.2cqh] bg-white/50">
            <div className="h-full" style={{ width: `${Math.min(100, (t / total) * 100)}%`, background: p.hi }} />
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-center gap-3">
        {state === "play"
          ? <RoundBtn color="#7a6cff" onClick={pause} aria-label="pause song">⏸</RoundBtn>
          : <RoundBtn color="#3ec7a6" onClick={play} aria-label="play song">▶</RoundBtn>}
        <RoundBtn color="#ff9f1c" onClick={() => { setState("idle"); music.current?.stop(); music.current = null; audio.current?.pause(); setT(0); setTimeout(play, 0); }} aria-label="replay song">↻</RoundBtn>
        <button type="button" onClick={() => { music.current?.stop(); music.current = null; audio.current?.pause(); onNext(); }}
          className="btn btn-ink !px-10 !py-3.5 text-lg">
          {L(lang, "التالي", "Next")}
        </button>
      </div>
    </div>
  );
}
