/* QAIRA's own lesson illustrations, drawn in code (no textbook artwork is reused).
 * Lessons reference them by name: say steps and video shots take `art: "<name>"`. */
import type { ReactElement } from "react";

const SKIN = ["#F2C9A0", "#E0AC7E", "#C98E62"];

type PersonProps = {
  x: number; y: number; s?: number;
  kind: "man" | "woman" | "boy" | "girl";
  top: string; bottom?: string; skin?: number; hair?: string;
  armUp?: "left" | "right" | "both"; hold?: ReactElement; flip?: boolean;
};

/** A standing figure, feet at (x, y). Height is 100 units at s=1 (children are drawn smaller by the caller). */
export function Person({ x, y, s = 1, kind, top, bottom = "#36485f", skin = 0, hair = "#3b2a20", armUp, hold, flip }: PersonProps) {
  const sk = SKIN[skin];
  const woman = kind === "woman", girl = kind === "girl", kid = kind === "boy" || kind === "girl";
  const arm = (side: 1 | -1, up: boolean) => (
    <path d={up ? `M${side * 13} -70 Q${side * 22} -88 ${side * 18} -104` : `M${side * 13} -70 Q${side * 19} -56 ${side * 17} -44`}
      stroke={top} strokeWidth="8" strokeLinecap="round" fill="none" />
  );
  const hand = (side: 1 | -1, up: boolean) => <circle cx={side * (up ? 18 : 17)} cy={up ? -106 : -42} r="4.2" fill={sk} />;
  const lu = armUp === "left" || armUp === "both", ru = armUp === "right" || armUp === "both";
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      {/* legs */}
      {woman ? null : <>
        <rect x="-10" y="-40" width="8" height="38" rx="3" fill={girl ? sk : bottom} />
        <rect x="2" y="-40" width="8" height="38" rx="3" fill={girl ? sk : bottom} />
        <ellipse cx="-6" cy="-1" rx="7" ry="3.5" fill="#2a2a2a" /><ellipse cx="6" cy="-1" rx="7" ry="3.5" fill="#2a2a2a" />
      </>}
      {/* body */}
      {woman ? <path d="M-14 -76 Q0 -80 14 -76 L22 -2 Q0 2 -22 -2 Z" fill={top} />
        : girl ? <path d="M-13 -76 Q0 -79 13 -76 L19 -34 Q0 -30 -19 -34 Z" fill={top} />
        : <>
          <rect x="-14" y="-77" width="28" height={kid ? 38 : 40} rx="8" fill={top} />
          {kind === "boy" && <rect x="-13" y="-44" width="26" height="12" rx="3" fill={bottom} />}
        </>}
      {woman && <><ellipse cx="-8" cy="-1" rx="7" ry="3.5" fill="#2a2a2a" /><ellipse cx="8" cy="-1" rx="7" ry="3.5" fill="#2a2a2a" /></>}
      {arm(-1, lu)}{arm(1, ru)}{hand(-1, lu)}{hand(1, ru)}
      {/* neck + head */}
      <rect x="-4" y="-82" width="8" height="8" fill={sk} />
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
      <circle cx="-3.8" cy="-93" r="1.3" fill="#2b2b2b" /><circle cx="3.8" cy="-93" r="1.3" fill="#2b2b2b" />
      <path d="M-3.5 -88.5 Q0 -86 3.5 -88.5" stroke="#9a4a3a" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      <circle cx="-6.5" cy="-89.5" r="1.8" fill="#f19b8b" opacity=".45" /><circle cx="6.5" cy="-89.5" r="1.8" fill="#f19b8b" opacity=".45" />
      {hold}
    </g>
  );
}

const Grapes = ({ x, y, s = 1, c = "#6b3f8f" }: { x: number; y: number; s?: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -6 Q2 -12 6 -14" stroke="#5d7a2e" strokeWidth="1.6" fill="none" />
    {[[0, 0], [-5, 2], [5, 2], [-3, 7], [3, 7], [0, 12], [-6, 8], [6, 8], [0, 5]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r="3.6" fill={c} stroke="#ffffff22" />)}
  </g>
);

const Basket = ({ x, y, s = 1, fill = true }: { x: number; y: number; s?: number; fill?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {fill && <><Grapes x={-6} y={-12} s={0.8} /><Grapes x={6} y={-11} s={0.8} c="#7fae3a" /></>}
    <path d="M-16 -10 L16 -10 L12 4 L-12 4Z" fill="#c4914f" />
    <path d="M-16 -10 L16 -10" stroke="#9c6b33" strokeWidth="2.4" />
    <path d="M-10 -6 L-9 3 M-3 -6 L-3 3 M4 -6 L3 3 M10 -6 L9 3" stroke="#a8763c" strokeWidth="1" />
  </g>
);

function Orchard() {
  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs><linearGradient id="sk1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd0f2" /><stop offset="1" stopColor="#d9f0fa" /></linearGradient></defs>
      <rect width="400" height="250" fill="url(#sk1)" />
      <g className="art-spin" style={{ transformOrigin: "352px 36px" }}><circle cx="352" cy="36" r="18" fill="#ffd45c" />{[...Array(8)].map((_, i) => <rect key={i} x="350" y="6" width="4" height="9" rx="2" fill="#ffd45c" transform={`rotate(${i * 45} 352 36)`} />)}</g>
      <ellipse cx="80" cy="40" rx="30" ry="10" fill="#fff" opacity=".85" /><ellipse cx="230" cy="28" rx="24" ry="8" fill="#fff" opacity=".8" />
      <rect y="178" width="400" height="72" fill="#8cc152" /><rect y="178" width="400" height="6" fill="#7aae45" />
      {/* trellis */}
      {[40, 150, 260, 370].map((px) => <rect key={px} x={px - 3} y="70" width="6" height="112" fill="#8a5a33" />)}
      <rect x="20" y="66" width="370" height="6" rx="3" fill="#8a5a33" />
      {[...Array(15)].map((_, i) => <ellipse key={i} cx={22 + i * 26} cy={66 + (i % 2) * 6} rx="20" ry="13" fill={i % 3 ? "#5fa83a" : "#4e9530"} />)}
      {[55, 105, 135, 190, 225, 300, 335].map((gx, i) => <Grapes key={gx} x={gx} y={88 + (i % 2) * 6} s={1.05} c={i % 3 === 2 ? "#7fae3a" : "#6b3f8f"} />)}
      <Basket x={95} y={196} s={1.3} />
      <Person x={70} y={210} s={0.72} kind="girl" top="#e5534b" hair="#4a2f22" skin={0} />
      <Person x={155} y={210} kind="man" top="#4b8bd6" bottom="#3a4556" skin={1} armUp="right" hold={<Grapes x={19} y={-112} s={0.7} />} />
      <Person x={228} y={212} s={0.74} kind="boy" top="#f0a830" bottom="#2f6e9e" skin={1} armUp="left" />
      <Person x={300} y={210} kind="woman" top="#8e5aa8" hair="#d47ab0" skin={0} armUp="left" />
    </svg>
  );
}

function Dinner() {
  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="400" height="250" fill="#f4e7d3" />
      <rect y="0" width="400" height="140" fill="#e9dcc6" />
      {[...Array(14)].map((_, i) => <rect key={i} x={i * 30} y="0" width="2" height="140" fill="#dccdb3" />)}
      <rect x="40" y="22" width="80" height="60" rx="4" fill="#bfe3f5" stroke="#fff" strokeWidth="5" /><rect x="78" y="22" width="4" height="60" fill="#fff" />
      <circle cx="330" cy="48" r="20" fill="#fff" stroke="#7a6a55" strokeWidth="3" /><path d="M330 48 L330 34 M330 48 L340 52" stroke="#3b3b3b" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M190 10 L190 26" stroke="#7a6a55" strokeWidth="2" /><path d="M176 40 Q190 22 204 40Z" fill="#f2b84b" />
      <rect y="200" width="400" height="50" fill="#c9a77d" />
      <Person x={95} y={190} s={0.72} kind="boy" top="#3e9ad6" bottom="#2f4b6e" skin={1} />
      <Person x={160} y={202} kind="man" top="#5b7f45" skin={1} />
      <Person x={240} y={202} kind="woman" top="#c0504d" hair="#e7a7a0" skin={0} />
      <Person x={310} y={190} s={0.72} kind="girl" top="#f0a830" hair="#4a2f22" />
      {/* table */}
      <rect x="40" y="150" width="320" height="16" rx="4" fill="#fafafa" />
      <path d="M40 166 L360 166 L352 196 L48 196Z" fill="#ffffff" /><path d="M40 166 L360 166 L352 196 L48 196Z" fill="#7fb3d5" opacity=".25" />
      <rect x="60" y="196" width="10" height="40" fill="#8a5a33" /><rect x="330" y="196" width="10" height="40" fill="#8a5a33" />
      {[90, 160, 240, 310].map((px) => <g key={px}><ellipse cx={px} cy="154" rx="20" ry="6" fill="#fff" stroke="#d9d9d9" /><ellipse cx={px} cy="152" rx="11" ry="3.2" fill="#e0a23a" /></g>)}
      <ellipse cx="200" cy="150" rx="26" ry="9" fill="#e9e9e9" stroke="#cfcfcf" />
      {[[-12, 0, "#5fa83a"], [-4, -3, "#e5534b"], [6, -2, "#5fa83a"], [13, 1, "#f0a830"], [2, 2, "#e5534b"]].map(([a, b, c], i) => <circle key={i} cx={200 + (a as number)} cy={147 + (b as number)} r="4.5" fill={c as string} />)}
      <rect x="120" y="138" width="8" height="16" rx="2" fill="#bfe3f5" opacity=".9" /><rect x="272" y="138" width="8" height="16" rx="2" fill="#f7c873" opacity=".9" />
    </svg>
  );
}

function Kitchen() {
  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="400" height="250" fill="#eaf3f6" />
      {[...Array(11)].map((_, i) => [...Array(6)].map((__, j) => <rect key={`${i}-${j}`} x={i * 40 + (j % 2) * 20} y={j * 26} width="38" height="24" fill="#fff" opacity=".7" />))}
      <rect y="200" width="400" height="50" fill="#cfc4b4" />
      {/* counter + sink */}
      <rect x="10" y="130" width="170" height="80" fill="#e7d3b5" /><rect x="6" y="124" width="178" height="10" rx="3" fill="#9aa5ad" />
      <rect x="40" y="118" width="60" height="10" rx="3" fill="#cfd8dd" /><path d="M64 118 L64 100 Q64 94 72 94 L80 94" stroke="#9aa5ad" strokeWidth="4" fill="none" />
      {[[48, 112], [58, 106], [90, 110], [70, 103]].map(([a, b], i) => <circle key={i} className="art-bubble" style={{ animationDelay: `${i * 0.5}s` }} cx={a} cy={b} r="4" fill="#fff" stroke="#bfe3f5" />)}
      <rect x="120" y="108" width="40" height="18" rx="3" fill="#fff" stroke="#ccc" />{[124, 132, 140, 148].map((px) => <rect key={px} x={px} y="100" width="3" height="22" rx="1.5" fill="#d9e6ee" />)}
      <Person x={78} y={214} kind="woman" top="#3f8f8a" hair="#a6c8e0" skin={0} />
      <ellipse cx="95" cy="171" rx="10" ry="3.5" fill="#fff" stroke="#ccc" />
      {/* father with vacuum */}
      <Person x={250} y={220} kind="man" top="#c0504d" bottom="#33415a" skin={1} />
      <path d="M266 176 L300 212" stroke="#555" strokeWidth="3" strokeLinecap="round" /><rect x="292" y="208" width="26" height="9" rx="3" fill="#e5534b" />
      <rect x="230" y="196" width="18" height="22" rx="5" fill="#e5534b" /><path d="M248 204 Q262 200 266 176" stroke="#555" strokeWidth="2" fill="none" />
      <Person x={345} y={222} s={0.72} kind="girl" top="#f2a6c6" hair="#4a2f22" skin={0} armUp="left" hold={<ellipse cx="-18" cy="-108" rx="8" ry="3" fill="#fff" stroke="#ccc" />} />
    </svg>
  );
}

export const ART: Record<string, () => ReactElement> = { "family-orchard": Orchard, "family-dinner": Dinner, "family-kitchen": Kitchen };

export function Art({ name, className = "" }: { name: string; className?: string }) {
  const A = ART[name];
  return A ? <div className={className}><A /></div> : null;
}
