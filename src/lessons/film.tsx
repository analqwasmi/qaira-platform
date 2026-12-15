"use client";
/* Film language for every code-made lesson video: each shot is filmed by a moving camera (push in, pull back, pan, crane,
 * a Dutch tilt, a move from the actors to the subject), shots are cut together with film transitions (whip pan, zoom
 * through, dissolve, iris), and two actors live in the set: سامي the child, who walks in, points, thinks and cheers, and
 * قيرا the owl, who narrates. The teaching content stays the subject of the frame; text is kept to the subtitle. */
import type { CSSProperties } from "react";
import type { Scene } from "./schema";

/** A camera move: start and end [scale, x %, y %, rotate deg]. x/y must stay within ±(scale-1)·50 so the set never shows an edge. */
type Move = [number, number, number, number, number, number, number, number];
const clampMove = (m: Move): Move => {
  const c = (v: number, s: number) => Math.max(-(s - 1) * 50, Math.min((s - 1) * 50, v));
  return [m[0], c(m[1], m[0]), c(m[2], m[0]), m[3], m[4], c(m[5], m[4]), c(m[6], m[4]), m[7]];
};
/* gentle moves for shots whose content must stay readable (letters, words, maths) */
const SOFT: Move[] = [
  [1.0, 0, 0, 0, 1.09, 0, -1, 0],      // slow push in
  [1.1, 0, -1, 0, 1.01, 0, 0, 0],      // pull back
  [1.08, 3, 0, 0, 1.08, -3, 0, 0],     // pan
  [1.08, 0, 3, 0, 1.04, 0, -1, 0],     // crane up
  [1.08, -3, 0, 0, 1.08, 3, 0, 0],     // pan the other way
];
/* bolder moves for story shots (a subject in the set, the actors around it) */
const BOLD: Move[] = [
  [1.55, 18, 8, 0, 1.12, 0, 0, 0],     // from the child's face to the subject (rack over)
  [1.02, 0, 0, -1.6, 1.22, 0, -3, 0.4], // Dutch push in
  [1.3, -10, 4, 0, 1.12, 5, 0, 0],     // tracking pan
  [1.45, 0, -10, 0, 1.06, 0, 0, 0],    // pull back to reveal
  [1.12, 0, 6, 0, 1.3, 0, -4, 0],      // crane up and in
  [1.55, -18, 8, 0, 1.15, 0, 0, 0],    // from the owl to the subject
];
const CONTENT = new Set(["letter", "word", "build", "row"]);
export const isContentShot = (s: Scene, math: boolean) => math || CONTENT.has(s.kind);

/** CSS variables that drive the camera of shot i for `dur` seconds. */
export function camera(s: Scene, i: number, dur: number, math: boolean): CSSProperties {
  const m = clampMove(isContentShot(s, math) ? SOFT[i % SOFT.length] : BOLD[i % BOLD.length]);
  return { "--s0": m[0], "--x0": `${m[1]}%`, "--y0": `${m[2]}%`, "--r0": `${m[3]}deg`, "--s1": m[4], "--x1": `${m[5]}%`, "--y1": `${m[6]}%`, "--r1": `${m[7]}deg`, "--cam": `${Math.max(3, dur + 0.8)}s` } as CSSProperties;
}
/** The cut into shot i: whip pan, zoom through, dissolve or iris. */
export const cut = (i: number) => `kv-cut-${i % 4}`;

type Pose = "walk" | "point" | "think" | "wave" | "cheer";
export const poseFor = (s: Scene, i: number, cheer: boolean): Pose => (cheer && i > 0 ? "cheer" : i === 0 ? "walk" : (["point", "think", "point", "wave"] as Pose[])[i % 4]);

/** سامي: the child actor, drawn in the same light as the sets. Stands with feet at the bottom of the box. */
export function Kid({ pose, className = "", style, shirt = "#2f8f6a" }: { pose: Pose; className?: string; style?: CSSProperties; shirt?: string }) {
  const skin = "#f2c6a0", skinD = "#d9a27a", hair = "#2b1d12", pants = "#2f4a7a";
  const arm = pose === "point" ? "kv-k-point" : pose === "wave" ? "kv-k-wave" : pose === "cheer" ? "kv-k-up" : pose === "think" ? "kv-k-chin" : "kv-k-swing";
  return (
    <div className={`${className} ${pose === "walk" ? "kv-k-walkin" : ""}`} style={style} aria-hidden>
      <div className={pose === "cheer" ? "kv-hop" : "kv-k-breathe"} style={{ height: "100%" }}>
        <svg viewBox="0 0 100 200" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="kd-sh" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".18" /><stop offset=".55" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".22" /></linearGradient>
            <radialGradient id="kd-face" cx=".4" cy=".35" r=".75"><stop offset="0" stopColor="#ffdcbf" /><stop offset=".7" stopColor={skin} /><stop offset="1" stopColor={skinD} /></radialGradient>
          </defs>
          <ellipse cx="50" cy="196" rx="30" ry="5" fill="#000" opacity=".2" />
          <g className={pose === "walk" ? "kv-k-legA" : ""} style={{ transformOrigin: "44px 120px" }}><rect x="37" y="118" width="13" height="70" rx="6" fill={pants} /><path d="M35 186 h18 q4 0 4 5 v3 h-24 v-4 q0 -4 2 -4z" fill="#1f2937" /></g>
          <g className={pose === "walk" ? "kv-k-legB" : ""} style={{ transformOrigin: "56px 120px" }}><rect x="51" y="118" width="13" height="70" rx="6" fill={pants} /><path d="M49 186 h18 q4 0 4 5 v3 h-24 v-4 q0 -4 2 -4z" fill="#1f2937" /></g>
          <path d="M30 76 q20 -10 40 0 l5 50 h-50z" fill={shirt} /><path d="M30 76 q20 -10 40 0 l5 50 h-50z" fill="url(#kd-sh)" />
          <path d="M42 70 l8 10 l8 -10" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="3" />
          <g className="kv-k-armL" style={{ transformOrigin: "32px 80px" }}><rect x="24" y="78" width="12" height="44" rx="6" fill={shirt} /><circle cx="30" cy="124" r="6.5" fill={skin} /></g>
          <g className={arm} style={{ transformOrigin: "68px 80px" }}><rect x="64" y="78" width="12" height="44" rx="6" fill={shirt} /><circle cx="70" cy="124" r="6.5" fill={skin} /></g>
          <rect x="44" y="60" width="12" height="14" rx="4" fill={skinD} />
          <g className={pose === "think" ? "kv-k-tilt" : ""} style={{ transformOrigin: "50px 62px" }}>
            <circle cx="50" cy="38" r="25" fill="url(#kd-face)" />
            <ellipse cx="25" cy="40" rx="4" ry="6" fill={skinD} /><ellipse cx="75" cy="40" rx="4" ry="6" fill={skinD} />
            <path d="M25 36 q2 -26 27 -26 q22 0 24 22 q-8 -10 -22 -10 q-8 6 -18 4 q-6 4 -11 10z" fill={hair} />
            <g className="kv-eye"><ellipse cx="41" cy="40" rx="3.2" ry="4" fill="#1d1d1d" /><ellipse cx="59" cy="40" rx="3.2" ry="4" fill="#1d1d1d" /></g>
            <circle cx="42" cy="38.6" r="1.1" fill="#fff" /><circle cx="60" cy="38.6" r="1.1" fill="#fff" />
            <path d="M36 32 q5 -3 9 0 M55 32 q5 -3 9 0" stroke={hair} strokeWidth="2" fill="none" strokeLinecap="round" />
            <ellipse cx="34" cy="48" rx="4.5" ry="2.6" fill="#ff8a8a" opacity=".45" /><ellipse cx="66" cy="48" rx="4.5" ry="2.6" fill="#ff8a8a" opacity=".45" />
            <path d={pose === "think" ? "M45 53 q5 -2 10 0" : pose === "cheer" ? "M42 50 q8 10 16 0z" : "M43 51 q7 6 14 0"} fill={pose === "cheer" ? "#9b3b2b" : "none"} stroke="#9b3b2b" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}
