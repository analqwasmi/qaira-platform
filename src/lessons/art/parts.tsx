/* Shared pieces for QAIRA's illustrations. */
import type { CSSProperties, ReactElement } from "react";

const SKIN = ["#F2C9A0", "#E0AC7E", "#C98E62"];

type PersonProps = {
  x: number; y: number; s?: number;
  kind: "man" | "woman" | "boy" | "girl";
  top: string; bottom?: string; skin?: number; hair?: string;
  armUp?: "left" | "right" | "both"; hold?: ReactElement; flip?: boolean;
  /** how the figure arrives: walks in from the nearer edge (default), or pops up in place */
  enter?: "walk" | "pop";
};

/** A standing figure, feet at (x, y). Height is 100 units at s=1 (children are drawn smaller by the caller). */
export function Person({ x, y, s = 1, kind, top, bottom = "#36485f", skin = 0, hair = "#3b2a20", armUp, hold, flip, enter = "walk" }: PersonProps) {
  const sk = SKIN[skin];
  const woman = kind === "woman", girl = kind === "girl", kid = kind === "boy" || kind === "girl";
  const lu = armUp === "left" || armUp === "both", ru = armUp === "right" || armUp === "both";
  // a raised arm waves (unless it holds something); a lowered arm swings a little
  const arm = (side: 1 | -1, up: boolean) => (
    <g className={up ? (hold ? "" : "pp-wave") : "pp-swing"} style={{ animationDelay: `${d + (side > 0 ? 0.3 : 0)}s`, transformOrigin: up ? "50% 100%" : "50% 0%" }}>
      <path d={up ? `M${side * 13} -70 Q${side * 22} -88 ${side * 18} -104` : `M${side * 13} -70 Q${side * 19} -56 ${side * 17} -44`}
        stroke={top} strokeWidth="8" strokeLinecap="round" fill="none" />
      <circle cx={side * (up ? 18 : 17)} cy={up ? -106 : -42} r="4.2" fill={sk} />
    </g>
  );
  // stagger figures so they don't move in lockstep
  const d = -((x * 7 + y * 3) % 23) / 10;
  const fromLeft = x < 200, dist = fromLeft ? -(x + 60) : 460 - x;
  const walkDelay = (fromLeft ? x : 400 - x) / 400 * 0.5;
  const walking = enter === "walk";
  return (
    <g transform={`translate(${x} ${y})`}>
    <g className={walking ? "pp-walkin" : "pp-popin"} style={{ "--pp-dx": `${dist}px`, animationDelay: `${walkDelay}s` } as CSSProperties}>
    <g className={walking ? "pp-steps" : ""} style={{ animationDelay: `${walkDelay}s` }}>
    <g className="pp-breathe" style={{ animationDelay: `${d}s` }}>
    <g transform={`scale(${(flip ? -1 : 1) * s} ${s})`}>
      {/* legs */}
      {woman ? null : <>
        <g className={walking ? "pp-leg-a" : ""} style={{ animationDelay: `${walkDelay}s` }}>
          <rect x="-10" y="-40" width="8" height="38" rx="3" fill={girl ? sk : bottom} /><ellipse cx="-6" cy="-1" rx="7" ry="3.5" fill="#2a2a2a" />
        </g>
        <g className={walking ? "pp-leg-b" : ""} style={{ animationDelay: `${walkDelay}s` }}>
          <rect x="2" y="-40" width="8" height="38" rx="3" fill={girl ? sk : bottom} /><ellipse cx="6" cy="-1" rx="7" ry="3.5" fill="#2a2a2a" />
        </g>
      </>}
      {/* body */}
      {woman ? <path d="M-14 -76 Q0 -80 14 -76 L22 -2 Q0 2 -22 -2 Z" fill={top} />
        : girl ? <path d="M-13 -76 Q0 -79 13 -76 L19 -34 Q0 -30 -19 -34 Z" fill={top} />
        : <>
          <rect x="-14" y="-77" width="28" height={kid ? 38 : 40} rx="8" fill={top} />
          {kind === "boy" && <rect x="-13" y="-44" width="26" height="12" rx="3" fill={bottom} />}
        </>}
      {woman && <><ellipse cx="-8" cy="-1" rx="7" ry="3.5" fill="#2a2a2a" /><ellipse cx="8" cy="-1" rx="7" ry="3.5" fill="#2a2a2a" /></>}
      {arm(-1, lu)}{arm(1, ru)}
      {/* neck + head */}
      <rect x="-4" y="-82" width="8" height="8" fill={sk} />
      <g className="pp-head" style={{ animationDelay: `${d * 1.3}s` }}>
      {woman ? <>
        <path d="M-15 -86 Q-17 -112 0 -113 Q17 -112 15 -86 Q14 -74 0 -72 Q-14 -74 -15 -86Z" fill={hair === "#3b2a20" ? "#7b4f8a" : hair} />
        <ellipse cx="0" cy="-92" rx="9.5" ry="11" fill={sk} />
      </> : <>
        <circle cx="0" cy="-93" r="11.5" fill={sk} />
        <path d={girl ? "M-12 -94 Q-12 -107 0 -107 Q12 -107 12 -94 Q8 -101 0 -100 Q-8 -101 -12 -94Z" : "M-11.5 -95 Q-11 -107 0 -106 Q11 -107 11.5 -95 Q6 -100 -2 -99 Q-8 -99 -11.5 -95Z"} fill={hair} />
        {girl && <><circle cx="-13" cy="-96" r="4.5" fill={hair} /><circle cx="13" cy="-96" r="4.5" fill={hair} /></>}
        {kind === "man" && <path d="M-5 -87 Q0 -85 5 -87" stroke={hair} strokeWidth="2.2" strokeLinecap="round" fill="none" />}
      </>}
      {/* face */}
      <g className="pp-blink" style={{ animationDelay: `${d * 2}s` }}><circle cx="-3.8" cy="-93" r="1.3" fill="#2b2b2b" /><circle cx="3.8" cy="-93" r="1.3" fill="#2b2b2b" /></g>
      <path d="M-3.5 -88.5 Q0 -86 3.5 -88.5" stroke="#9a4a3a" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      <circle cx="-6.5" cy="-89.5" r="1.8" fill="#f19b8b" opacity=".45" /><circle cx="6.5" cy="-89.5" r="1.8" fill="#f19b8b" opacity=".45" />
      </g>
      {hold}
    </g>
    </g>
    </g>
    </g>
    </g>
  );
}

export const Grapes = ({ x, y, s = 1, c = "#6b3f8f" }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -6 Q2 -12 6 -14" stroke="#5d7a2e" strokeWidth="1.6" fill="none" />
    {[[0, 0], [-5, 2], [5, 2], [-3, 7], [3, 7], [0, 12], [-6, 8], [6, 8], [0, 5]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r="3.6" fill={c} stroke="#ffffff22" />)}
  </g>
);

export const Basket = ({ x, y, s = 1, fill = true }: { x: number; y: number; s?: number; fill?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {fill && <><Grapes x={-6} y={-12} s={0.8} /><Grapes x={6} y={-11} s={0.8} c="#7fae3a" /></>}
    <path d="M-16 -10 L16 -10 L12 4 L-12 4Z" fill="#c4914f" />
    <path d="M-16 -10 L16 -10" stroke="#9c6b33" strokeWidth="2.4" />
    <path d="M-10 -6 L-9 3 M-3 -6 L-3 3 M4 -6 L3 3 M10 -6 L9 3" stroke="#a8763c" strokeWidth="1" />
  </g>
);

