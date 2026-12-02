/* Unit 4 «رسومي المتحرّكة» scenes: watching with 3D glasses, the imaginary sea adventure, the bear and the bees, the cartoon on TV. */
import type { ReactNode } from "react";
import { Person } from "./parts";
import { Tree } from "./unit2";

const V = { viewBox: "0 0 400 250", preserveAspectRatio: "xMidYMid slice", className: "h-full w-full" } as const;

const Goggles = () => (
  <g><rect x="-13" y="-99" width="26" height="11" rx="5" fill="#2b2f33" /><rect x="-11" y="-97" width="22" height="7" rx="3" fill="#5ab4e0" opacity=".8" /></g>
);
const Waves = ({ y, c = "#2f86c8" }: { y: number; c?: string }) => (
  <path className="art-wave" d={`M-20 ${y} ${[...Array(12)].map((_, i) => `q 10 -8 20 0 q 10 8 20 0`).join(" ")} L460 260 L-20 260Z`} fill={c} />
);
const Shark = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><g className="art-drift" style={{ animationDuration: "6s" }}>
    <path d="M-40 0 Q0 -22 40 0 Q0 12 -40 0Z" fill="#7b8a99" />
    <path d="M-4 -12 L6 -34 L14 -10Z" fill="#6b7a89" />
    <path d="M-40 0 L-56 -14 L-52 0 L-56 14Z" fill="#6b7a89" />
    <circle cx="28" cy="-4" r="2" fill="#222" />
    <path d="M24 4 L36 2" stroke="#fff" strokeWidth="1.5" />
  </g></g>
);
const Island = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="0" cy="0" rx="40" ry="10" fill="#f2d08a" />
    <path d="M4 0 Q8 -26 2 -46" stroke="#8a5a33" strokeWidth="4" fill="none" />
    {[-60, -20, 20, 60, 100].map((a) => <ellipse key={a} cx="2" cy="-46" rx="18" ry="5" fill="#4e9530" transform={`rotate(${a} 2 -46)`} />)}
  </g>
);
const Boat = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-24 0 L24 0 L16 10 L-16 10Z" fill="#9c6b33" />
    <path d="M10 -2 L22 -18" stroke="#7a4e2d" strokeWidth="2" />
  </g>
);
const Carpet = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}><g className="art-bob">
    <path d="M-60 0 Q-30 -8 0 0 T60 0 L56 12 Q28 4 0 12 T-64 12Z" fill="#c0392b" />
    <path d="M-56 4 Q-28 -3 0 4 T56 4" stroke="#f2c14e" strokeWidth="2" fill="none" />
    {[-60, -40, -20, 0, 20, 40, 58].map((t) => <path key={t} d={`M${t} 12 l-2 6`} stroke="#f2c14e" strokeWidth="1.5" />)}
  </g></g>
);
/** a cartoon sailor-adventurer with turban (our own design) */
const Sailor = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Person x={0} y={0} enter="pop" kind="boy" top="#f0a830" bottom="#3a7d44" skin={1} armUp="right" />
    <path d="M-13 -100 Q0 -118 13 -100 Q0 -96 -13 -100Z" fill="#fff" stroke="#ddd" />
    <circle cx="0" cy="-104" r="3" fill="#c0392b" />
  </g>
);

const Tv = ({ children }: { children: ReactNode }) => (
  <g>
    <rect x="90" y="28" width="220" height="140" rx="8" fill="#1f2328" />
    <svg x="98" y="36" width="204" height="124" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice">{children}</svg>
    <rect x="186" y="168" width="28" height="10" fill="#1f2328" /><rect x="160" y="176" width="80" height="6" rx="3" fill="#1f2328" />
  </g>
);

function SeaScene() {
  return (
    <>
      <rect width="400" height="250" fill="#ffd9a0" />
      <circle cx="320" cy="60" r="26" fill="#ffb347" />
      <Waves y={170} c="#3a9ad9" />
      <Island x={320} y={176} />
      <Boat x={250} y={186} />
      <Shark x={110} y={206} s={0.9} />
      <Carpet x={150} y={110} />
      <Sailor x={150} y={106} s={0.7} />
    </>
  );
}

export function KidsVr() {
  return (
    <svg {...V}>
      <rect width="400" height="250" fill="#f3ead9" />
      <rect y="190" width="400" height="60" fill="#c9a77d" />
      <rect x="120" y="170" width="160" height="26" fill="#8a5a33" />
      <Tv><SeaScene /></Tv>
      <g className="art-bob"><path d="M340 120 Q350 80 330 60 M340 120 Q360 90 372 76" stroke="#4e9530" strokeWidth="4" fill="none" /></g>
      <rect x="326" y="120" width="28" height="28" fill="#d47ab0" />
      <Person x={70} y={232} s={0.8} kind="boy" top="#f0a830" bottom="#2f6e9e" skin={2} hold={<Goggles />} />
      <Person x={340} y={232} s={0.8} kind="girl" top="#e5534b" hair="#2b1d16" skin={2} armUp="right" hold={<Goggles />} />
    </svg>
  );
}

export function SindbadSea() {
  return <svg {...V}><SeaScene /></svg>;
}

const Bee = ({ x, y, s = 1, crown = false }: { x: number; y: number; s?: number; crown?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><g className="art-bob" style={{ animationDelay: `${-(x % 7) / 3}s`, animationDuration: "1.3s" }}>
    <ellipse className="art-flap" cx="-3" cy="-10" rx="6" ry="9" fill="#e3f4fb" opacity=".9" />
    <ellipse cx="0" cy="0" rx="12" ry="9" fill="#f6c431" />
    <path d="M-4 -8 L-4 8 M4 -8 L4 8" stroke="#2b2b2b" strokeWidth="3" />
    <circle cx="12" cy="-2" r="6" fill="#2b2b2b" /><circle cx="14" cy="-3" r="1.5" fill="#fff" />
    {crown && <path d="M6 -10 L8 -18 L11 -12 L14 -19 L16 -12 L19 -18 L19 -9Z" fill="#f2c14e" stroke="#c9a227" />}
  </g></g>
);
const Bear = ({ x, y, s = 1, lying = false, sad = false }: { x: number; y: number; s?: number; lying?: boolean; sad?: boolean }) => {
  const f = "#9b6a3c", l = "#c9965f";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}><g className="art-breathe">
      {lying ? <ellipse cx="20" cy="-16" rx="46" ry="18" fill={f} /> : <>
        <ellipse cx="0" cy="-40" rx="28" ry="34" fill={f} /><ellipse cx="0" cy="-34" rx="16" ry="20" fill={l} />
        <rect x="-22" y="-14" width="14" height="14" rx="6" fill={f} /><rect x="8" y="-14" width="14" height="14" rx="6" fill={f} />
      </>}
      <g transform={`translate(${lying ? -20 : 0} ${lying ? -26 : -84})`}><g className="pp-head">
        <circle cx="-15" cy="-14" r="8" fill={f} /><circle cx="15" cy="-14" r="8" fill={f} />
        <circle r="20" fill={f} /><ellipse cx="0" cy="6" rx="9" ry="7" fill={l} /><ellipse cx="0" cy="2" rx="4" ry="3" fill="#2b2b2b" />
        {lying ? <><path d="M-10 -4 Q-6 -1 -2 -4 M2 -4 Q6 -1 10 -4" stroke="#2b2b2b" strokeWidth="1.6" fill="none" /></>
          : <><circle cx="-7" cy="-5" r="2.3" fill="#2b2b2b" /><circle cx="7" cy="-5" r="2.3" fill="#2b2b2b" /></>}
        <path d={sad ? "M-4 12 Q0 9 4 12" : "M-4 10 Q0 13 4 10"} stroke="#2b2b2b" strokeWidth="1.4" fill="none" />
      </g></g>
    </g></g>
  );
};
const Hive = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx="0" cy={i * 9} rx={14 + Math.min(i, 3 - i) * 5} ry="6" fill={i % 2 ? "#e0a92c" : "#f2c14e"} />)}
    <circle cx="0" cy="22" r="3" fill="#5a3b1a" />
  </g>
);
const Forest = ({ id }: { id: string }) => (
  <>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe7c0" /><stop offset="1" stopColor="#e9f7e1" /></linearGradient></defs>
    <rect width="400" height="250" fill={`url(#${id})`} />
    <rect y="190" width="400" height="60" fill="#7fbf4d" />
  </>
);

export function BearHive() {
  return (
    <svg {...V}>
      <Forest id="bh" />
      <Tree x={110} y={196} s={2.2} />
      <Hive x={150} y={78} />
      <Bee x={180} y={70} s={0.7} /><Bee x={196} y={92} s={0.6} />
      <Bear x={270} y={214} s={1} />
      <circle cx="306" cy="98" r="4" fill="#fff" /><circle cx="318" cy="84" r="6" fill="#fff" />
      <ellipse cx="350" cy="58" rx="34" ry="24" fill="#fff" /><path d="M338 50 L362 50 L358 70 L342 70Z" fill="#e0a92c" /><text x="350" y="66" fontSize="9" textAnchor="middle" fill="#5a3b1a">🍯</text>
    </svg>
  );
}

export function BeesQueen() {
  return (
    <svg {...V}>
      <rect width="400" height="250" fill="#e9c779" />
      {[...Array(12)].map((_, r) => [...Array(17)].map((__, c) => (
        <path key={`${r}-${c}`} d="M0 -14 L12 -7 L12 7 L0 14 L-12 7 L-12 -7Z" fill={(r + c) % 3 ? "#f2c14e" : "#e0a92c"} stroke="#c9962c"
          transform={`translate(${c * 26 + (r % 2) * 13} ${r * 23})`} />
      )))}
      <Bee x={200} y={120} s={3} crown />
      <Bee x={90} y={170} s={1.6} /><Bee x={130} y={200} s={1.4} /><Bee x={310} y={180} s={1.6} />
    </svg>
  );
}

export function BearBees() {
  return (
    <svg {...V}>
      <Forest id="bb" />
      <Tree x={60} y={196} s={1.4} /><Tree x={360} y={196} s={1.4} />
      <g className="art-drive"><Bear x={170} y={214} s={0.9} sad /></g>
      {[[230, 90], [260, 120], [250, 70], [290, 100], [220, 130], [300, 140], [275, 60]].map(([bx, by], i) => <Bee key={i} x={bx} y={by} s={0.7} />)}
    </svg>
  );
}

export function BearFriends() {
  return (
    <svg {...V}>
      <Forest id="bf" />
      <Tree x={330} y={196} s={1.8} />
      <Hive x={352} y={96} />
      <Bear x={160} y={222} s={0.9} lying />
      {[[100, 150], [140, 128], [210, 140], [250, 160]].map(([bx, by], i) => <Bee key={i} x={bx} y={by} s={0.8} />)}
      <path d="M240 200 L264 200 L260 218 L244 218Z" fill="#e0a92c" />
    </svg>
  );
}

export function CartoonTv() {
  return (
    <svg {...V}>
      <rect width="400" height="250" fill="#eae3f5" />
      <rect y="196" width="400" height="54" fill="#cdb79e" />
      <Tv>
        <rect width="400" height="250" fill="#dff1d0" />
        <rect y="190" width="400" height="60" fill="#9bcf63" />
        <Tree x={300} y={196} s={2} />
        <Bear x={170} y={230} s={1.3} />
        <g transform="translate(150 150) rotate(-25)"><ellipse cx="0" cy="0" rx="22" ry="16" fill="#c4914f" /><rect x="18" y="-3" width="50" height="6" fill="#8a5a33" /><circle cx="0" cy="0" r="5" fill="#5a3b1a" /></g>
        <text className="art-bubble" x="240" y="80" fontSize="40">🎵</text><text className="art-bubble" x="80" y="70" fontSize="30">🎶</text>
      </Tv>
    </svg>
  );
}
