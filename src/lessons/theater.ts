"use client";
/* The big-screen mode of a lesson film or video: it fills the whole screen, and on a phone held upright it is laid on
 * its side (rotated a quarter turn) so the picture and the words are as big as the phone allows. Plain CSS, because
 * iPhone Safari has no fullscreen for anything but a <video>. */
import { useEffect, useState, type CSSProperties } from "react";

const BAR = 72;   // the control bar under the picture

export function useTheater() {
  const [big, setBig] = useState(false);
  const [vp, setVp] = useState({ w: 0, h: 0 });
  useEffect(() => {
    if (!big) return;
    const fit = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setBig(false); };
    fit();
    window.addEventListener("resize", fit);
    window.addEventListener("keydown", esc);
    const was = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("resize", fit); window.removeEventListener("keydown", esc); document.body.style.overflow = was; };
  }, [big]);
  const open = () => { setVp({ w: window.innerWidth, h: window.innerHeight }); setBig(true); };
  const turn = big && vp.h > vp.w;
  const long = turn ? vp.h : vp.w, short = turn ? vp.w : vp.h;
  const width = Math.max(200, Math.min(long - 12, ((short - BAR - 8) * 16) / 9));
  const box: CSSProperties | undefined = big ? { width, flex: "none", transform: turn ? "rotate(90deg)" : undefined } : undefined;
  return { big, open, close: () => setBig(false), toggle: () => (big ? setBig(false) : open()), box };
}
