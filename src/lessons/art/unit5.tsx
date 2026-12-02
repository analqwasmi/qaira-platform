/* Unit 5 «لعبتي المفضّلة» scenes: the twins' birthday, the toy shop, playing a puzzle together, the duck toy in the pond. */
import { Person } from "./parts";

const V = { viewBox: "0 0 400 250", preserveAspectRatio: "xMidYMid slice", className: "h-full w-full" } as const;

const Doll = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-10 0 L10 0 L7 -18 L-7 -18Z" fill="#e88bb6" />
    <circle cx="0" cy="-24" r="7" fill="#F2C9A0" /><path d="M-8 -26 Q0 -36 8 -26 L9 -16 L5 -24 L-5 -24 L-9 -16Z" fill="#f2c14e" />
  </g>
);
const ToyTrain = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-24" y="-16" width="18" height="12" fill="#3e9ad6" /><rect x="-4" y="-16" width="16" height="12" fill="#5fa83a" />
    <rect x="14" y="-22" width="14" height="18" fill="#e5534b" /><rect x="16" y="-28" width="5" height="6" fill="#333" />
    {[-19, -10, 1, 8, 18, 25].map((w) => <circle key={w} cx={w} cy="-3" r="3" fill="#333" />)}
  </g>
);
const Puzzle = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[["#e5534b", 0, 0], ["#3e9ad6", 1, 0], ["#f2c14e", 0, 1], ["#5fa83a", 1, 1]].map(([c, a, b], i) => (
      <g key={i} transform={`translate(${(a as number) * 16} ${(b as number) * 16})`}>
        <rect width="16" height="16" fill={c as string} stroke="#fff" strokeWidth="1" />
        <circle cx={a ? 0 : 16} cy="8" r="3" fill={c as string} />
      </g>
    ))}
  </g>
);
const Gift = ({ x, y, c = "#7b5ea7" }: { x: number; y: number; c?: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-12" y="-20" width="24" height="20" fill={c} /><rect x="-2" y="-20" width="4" height="20" fill="#f2c14e" />
    <path d="M0 -20 Q-10 -30 -8 -20 M0 -20 Q10 -30 8 -20" stroke="#f2c14e" strokeWidth="2.5" fill="none" />
  </g>
);
const Balloon = ({ x, y, c }: { x: number; y: number; c: string }) => (
  <g className="art-bob"><ellipse cx={x} cy={y} rx="12" ry="15" fill={c} /><path d={`M${x} ${y + 15} q -4 14 2 30`} stroke="#999" fill="none" /></g>
);

export function Birthday() {
  return (
    <svg {...V}>
      <rect width="400" height="250" fill="#fdf0f4" />
      {[...Array(9)].map((_, i) => <path key={i} d={`M${i * 46} 10 L${i * 46 + 23} 10 L${i * 46 + 11} 30Z`} fill={["#e5534b", "#3e9ad6", "#f2c14e", "#5fa83a"][i % 4]} />)}
      <path d="M0 10 L400 10" stroke="#c9a227" strokeWidth="2" />
      <Balloon x={40} y={60} c="#e5534b" /><Balloon x={70} y={50} c="#3e9ad6" /><Balloon x={340} y={56} c="#f2c14e" /><Balloon x={366} y={70} c="#5fa83a" />
      <Person x={80} y={190} kind="man" top="#4b8bd6" skin={1} />
      <Person x={322} y={190} kind="woman" top="#c0504d" hair="#e7a7a0" />
      <Person x={142} y={186} s={0.78} kind="girl" top="#e88bb6" hair="#a0522d" armUp="left" hold={<Doll x={-20} y={-104} s={0.9} />} />
      <Person x={258} y={186} s={0.78} kind="boy" top="#5fa83a" bottom="#2f4b6e" hair="#a0522d" armUp="right" hold={<ToyTrain x={14} y={-104} s={0.7} />} />
      {/* table + cake */}
      <rect x="60" y="182" width="280" height="14" rx="4" fill="#ffffff" /><rect y="196" width="400" height="54" fill="#e9c7d4" />
      <rect x="170" y="150" width="60" height="32" rx="6" fill="#7a4e2d" /><rect x="170" y="150" width="60" height="9" rx="4" fill="#fff" />
      {[180, 192, 204, 216].map((cx, i) => <g key={cx}><rect x={cx} y="136" width="4" height="14" fill={["#e5534b", "#3e9ad6", "#f2c14e", "#5fa83a"][i]} /><ellipse className="art-glow" cx={cx + 2} cy="132" rx="2.5" ry="4" fill="#ffb347" /></g>)}
      {[178, 198, 218].map((cx) => <circle key={cx} cx={cx} cy="166" r="4" fill="#e5534b" />)}
      <Gift x={100} y={182} /><Gift x={310} y={182} c="#3e9ad6" />
    </svg>
  );
}

export function ToyShop() {
  return (
    <svg {...V}>
      <rect width="400" height="250" fill="#f7e9d7" />
      <rect x="40" y="20" width="320" height="170" fill="#fff6e8" stroke="#c9a227" strokeWidth="4" />
      <rect x="120" y="4" width="160" height="26" rx="6" fill="#7b5ea7" /><text x="200" y="23" fontSize="15" textAnchor="middle" fill="#fff">مَحَلُّ الْأَلْعَابِ</text>
      {[70, 120].map((sy) => <rect key={sy} x="50" y={sy} width="300" height="5" fill="#a77b4f" />)}
      <ToyTrain x={90} y={70} /><Doll x={150} y={70} /><Puzzle x={190} y={44} s={0.8} />
      <circle cx="250" cy="58" r="11" fill="#fff" stroke="#333" /><path d="M250 47 L250 69 M239 58 L261 58" stroke="#333" />
      <path d="M290 70 L300 40 L312 70Z" fill="#3e9ad6" /><circle cx="330" cy="60" r="9" fill="#e5534b" />
      <Gift x={80} y={120} c="#e88bb6" /><Puzzle x={110} y={86} s={1} /><Doll x={180} y={120} s={1.1} /><ToyTrain x={240} y={120} /><Gift x={310} y={120} c="#5fa83a" />
      <rect y="190" width="400" height="60" fill="#d6b88f" />
      <Person x={110} y={232} kind="woman" top="#5b7f45" hair="#2b2b2b" hold={<Puzzle x={10} y={-56} s={0.8} />} />
      <Person x={180} y={232} s={0.7} kind="girl" top="#e5534b" hair="#a0522d" armUp="right" />
      <Person x={240} y={232} s={0.7} kind="boy" top="#f0a830" bottom="#2f4b6e" hair="#a0522d" armUp="left" />
      <Person x={310} y={232} kind="man" top="#4b8bd6" skin={1} />
    </svg>
  );
}

export function PuzzleFamily() {
  return (
    <svg {...V}>
      <rect width="400" height="250" fill="#eef3f8" />
      <rect y="196" width="400" height="54" fill="#cdb79e" />
      <rect x="40" y="30" width="70" height="56" rx="4" fill="#bfe3f5" stroke="#fff" strokeWidth="5" />
      <Person x={90} y={196} kind="woman" top="#c0504d" hair="#e7a7a0" armUp="right" />
      <Person x={160} y={190} s={0.72} kind="girl" top="#e5534b" hair="#a0522d" />
      <Person x={240} y={190} s={0.72} kind="boy" top="#f0a830" bottom="#2f4b6e" hair="#a0522d" armUp="left" />
      <Person x={310} y={196} kind="man" top="#4b8bd6" skin={1} />
      <ellipse cx="200" cy="168" rx="150" ry="24" fill="#3e6fb0" /><rect x="190" y="180" width="20" height="40" fill="#2f5690" />
      <g transform="translate(170 150) skewX(-20)"><Puzzle x={0} y={0} s={1.2} /><Puzzle x={40} y={2} s={1} /></g>
      <text className="art-bubble" x="200" y="60" fontSize="26" textAnchor="middle">😊</text>
    </svg>
  );
}

export function DuckPond() {
  return (
    <svg {...V}>
      <rect width="400" height="250" fill="#d8f0e0" />
      <ellipse cx="200" cy="170" rx="180" ry="62" fill="#8a6a4a" /><ellipse cx="200" cy="168" rx="168" ry="54" fill="#5ab4e0" />
      <ellipse cx="190" cy="160" rx="120" ry="20" fill="#ffffff" opacity=".15" />
      {[[90, 170], [300, 180], [250, 150]].map(([px, py], i) => <ellipse key={i} cx={px} cy={py} rx="24" ry="9" fill="#4e9530" />)}
      <g className="art-bob">
        <ellipse cx="200" cy="168" rx="40" ry="20" fill="#f6c431" />
        <circle cx="228" cy="140" r="16" fill="#f6c431" />
        <path d="M242 140 L262 146 L242 150Z" fill="#f0832a" />
        <circle cx="232" cy="136" r="3" fill="#2b2b2b" />
        <path d="M180 160 Q196 146 212 162" stroke="#e0a92c" strokeWidth="4" fill="none" />
      </g>
      <path className="art-wave" d="M150 196 q 10 -6 20 0 q 10 6 20 0 M220 198 q 10 -6 20 0" stroke="#fff" strokeWidth="2" fill="none" />
    </svg>
  );
}
