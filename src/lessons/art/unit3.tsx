/* Unit 3 «أحبّ النظافة» scenes: cleaning the street, the house, the schoolyard, the bedroom; the neat boy of the nasheed. */
import { Person } from "./parts";
import { Tree } from "./unit2";

const V = { viewBox: "0 0 400 250", preserveAspectRatio: "xMidYMid slice", className: "h-full w-full" } as const;

const Sky = ({ id }: { id: string }) => (
  <>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9ed6f2" /><stop offset="1" stopColor="#e4f4fb" /></linearGradient></defs>
    <rect width="400" height="250" fill={`url(#${id})`} />
  </>
);

/* small props, drawn in the holder's local coordinates (hand down ≈ (17,-42)) */
const Broom = ({ x = 17, y = -42 }: { x?: number; y?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x="-1.5" y="-26" width="3" height="62" fill="#a0703c" transform="rotate(-18)" />
    <path d="M8 34 L20 34 L24 46 L4 46Z" fill="#e2b13c" />
  </g>
);
const Leaf = ({ x, y, r = 0, c = "#d9902f" }: { x: number; y: number; r?: number; c?: string }) => (
  <path d="M0 0 Q6 -6 12 0 Q6 6 0 0Z" fill={c} transform={`translate(${x} ${y}) rotate(${r})`} />
);
const BlackBag = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-16 0 Q-20 -30 -8 -38 L8 -38 Q20 -30 16 0Z" fill="#2b2f33" />
    <path d="M-8 -38 L-12 -46 M8 -38 L12 -46" stroke="#2b2f33" strokeWidth="3" strokeLinecap="round" />
    <path d="M-6 -30 Q-10 -18 -6 -6" stroke="#ffffff" strokeOpacity=".15" strokeWidth="3" fill="none" />
  </g>
);
const Sun = ({ x, y }: { x: number; y: number }) => (
  <g className="art-spin" style={{ transformOrigin: `${x}px ${y}px` }}>
    <circle cx={x} cy={y} r="16" fill="#ffd45c" />
    {[...Array(8)].map((_, i) => <rect key={i} x={x - 2} y={y - 28} width="4" height="8" rx="2" fill="#ffd45c" transform={`rotate(${i * 45} ${x} ${y})`} />)}
  </g>
);
const Sparkle = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path className="art-bubble" d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2Z" fill="#fff6b0" /></g>
);

export function StreetClean() {
  return (
    <svg {...V}>
      <Sky id="sc" />
      <Sun x={350} y={36} />
      {/* houses */}
      {[[10, 70, "#f3d9b1"], [95, 90, "#e9c49a"], [205, 75, "#f0e0c4"], [300, 95, "#e7cfa8"]].map(([hx, h, c]) => (
        <g key={hx as number}>
          <rect x={hx as number} y={150 - (h as number)} width="85" height={h as number} fill={c as string} />
          <rect x={(hx as number) + 14} y={160 - (h as number)} width="18" height="16" fill="#bfe3f5" stroke="#fff" strokeWidth="2" />
          <rect x={(hx as number) + 52} y={160 - (h as number)} width="18" height="16" fill="#bfe3f5" stroke="#fff" strokeWidth="2" />
        </g>
      ))}
      <Tree x={92} y={156} s={0.8} />
      {/* pavement + road */}
      <rect y="150" width="400" height="34" fill="#d6d2c8" />
      <rect y="184" width="400" height="66" fill="#8a8f96" />
      {[30, 120, 210, 300].map((rx) => <rect key={rx} x={rx} y="214" width="40" height="4" fill="#f2f2f2" />)}
      {/* fallen leaves + broken sticks */}
      <Leaf x={150} y={176} r={20} /><Leaf x={168} y={180} r={-30} c="#c4702a" /><Leaf x={330} y={174} r={10} c="#e0a83a" /><Leaf x={60} y={178} r={-12} />
      <path d="M262 176 L288 170 M270 180 L292 178" stroke="#7a4e2d" strokeWidth="3" strokeLinecap="round" />
      {/* Hanin: leaves into the black bag */}
      <BlackBag x={108} y={182} s={0.9} />
      <Person x={130} y={182} s={0.7} kind="girl" top="#e5534b" hair="#4a2f22" flip hold={<Leaf x={12} y={-44} c="#d9902f" />} />
      {/* father sweeping */}
      <Person x={210} y={184} kind="man" top="#4b8bd6" bottom="#3a4556" skin={1} hold={<Broom />} />
      {/* Sharif: removing broken sticks */}
      <Person x={300} y={182} s={0.72} kind="boy" top="#f0a830" bottom="#2f6e9e" skin={1} armUp="right"
        hold={<path d="M10 -112 L30 -100" stroke="#7a4e2d" strokeWidth="4" strokeLinecap="round" />} />
      {/* mother watering plants */}
      <Person x={46} y={182} kind="woman" top="#8e5aa8" hair="#d47ab0"
        hold={<g><rect x="14" y="-46" width="16" height="13" rx="3" fill="#3d9a5b" /><path d="M30 -42 L40 -50" stroke="#3d9a5b" strokeWidth="3" /><path className="art-bubble" d="M42 -48 l4 6 M44 -50 l6 4" stroke="#5ab4e0" strokeWidth="1.6" /></g>} />
    </svg>
  );
}

export function HouseClean() {
  return (
    <svg {...V}>
      <rect width="400" height="250" fill="#f6ead8" />
      <rect y="0" width="400" height="168" fill="#eadcc4" />
      <rect x="40" y="30" width="80" height="62" rx="4" fill="#bfe3f5" stroke="#fff" strokeWidth="5" /><rect x="78" y="30" width="4" height="62" fill="#fff" />
      {/* shelf being dusted */}
      <rect x="250" y="70" width="110" height="8" fill="#a77b4f" />
      <rect x="262" y="46" width="14" height="24" fill="#5b9bd5" /><rect x="280" y="40" width="12" height="30" fill="#e5534b" /><circle cx="330" cy="60" r="10" fill="#7fae3a" />
      <rect y="168" width="400" height="82" fill="#d6b88f" />
      {/* sofa */}
      <rect x="120" y="120" width="120" height="50" rx="10" fill="#7b9e87" /><rect x="112" y="132" width="20" height="40" rx="8" fill="#6a8b76" /><rect x="228" y="132" width="20" height="40" rx="8" fill="#6a8b76" />
      <Person x={70} y={210} s={0.72} kind="girl" top="#f0a830" hair="#4a2f22" hold={<Broom />} />
      <Person x={180} y={208} s={0.72} kind="boy" top="#3e9ad6" bottom="#2f4b6e" skin={1} armUp="left"
        hold={<rect x="-26" y="-112" width="14" height="10" rx="2" fill="#ffe08a" />} />
      <Person x={300} y={210} s={0.74} kind="boy" top="#5fa83a" bottom="#36485f" skin={2} armUp="right"
        hold={<path d="M14 -110 L26 -116 L28 -104Z" fill="#f2f2f2" />} />
      <Sparkle x={290} y={50} /><Sparkle x={348} y={40} s={0.8} /><Sparkle x={150} y={110} s={0.7} />
    </svg>
  );
}

export function YardClean() {
  return (
    <svg {...V}>
      <Sky id="yc" />
      {/* school building */}
      <rect x="40" y="40" width="320" height="110" fill="#f0d9a8" />
      <rect x="40" y="34" width="320" height="10" fill="#c9774a" />
      {[70, 130, 250, 310].map((wx) => <rect key={wx} x={wx} y="62" width="30" height="26" fill="#bfe3f5" stroke="#fff" strokeWidth="3" />)}
      <rect x="185" y="100" width="30" height="50" fill="#8a5a33" />
      <rect x="196" y="12" width="2" height="30" fill="#555" /><rect x="198" y="12" width="22" height="13" fill="#ce1126" />
      <rect y="150" width="400" height="100" fill="#d9cdb4" />
      {/* bins */}
      <g><rect x="340" y="150" width="34" height="42" rx="4" fill="#3d9a5b" /><rect x="336" y="146" width="42" height="7" rx="3" fill="#2f7a47" /><path d="M350 166 l6 -8 l6 8 M352 176 l8 0" stroke="#fff" strokeWidth="2" fill="none" /></g>
      {/* litter */}
      <rect x="110" y="200" width="10" height="7" fill="#fff" transform="rotate(20 115 203)" /><circle cx="240" cy="214" r="4" fill="#e5534b" />
      <Person x={60} y={212} s={0.72} kind="girl" top="#e5534b" hair="#4a2f22" hold={<Broom />} />
      <Person x={150} y={214} s={0.72} kind="boy" top="#3e9ad6" bottom="#2f4b6e" skin={1} hold={<BlackBag x={22} y={-26} s={0.5} />} />
      <Person x={260} y={212} s={0.72} kind="girl" top="#8e5aa8" hair="#2b1d16" skin={1} armUp="right"
        hold={<rect x="14" y="-114" width="9" height="12" fill="#fff" stroke="#bbb" />} />
      <Person x={318} y={214} s={0.72} kind="boy" top="#f0a830" bottom="#36485f" skin={2} flip />
    </svg>
  );
}

export function Vacuum() {
  return (
    <svg {...V}>
      <rect width="400" height="250" fill="#e3eef8" />
      <rect y="0" width="400" height="160" fill="#d7e6f3" />
      {/* bed */}
      <rect x="230" y="110" width="150" height="50" rx="6" fill="#ffffff" /><rect x="230" y="90" width="12" height="80" fill="#8a5a33" /><rect x="368" y="104" width="12" height="66" fill="#8a5a33" />
      <rect x="250" y="102" width="40" height="18" rx="8" fill="#f7d3a5" /><rect x="296" y="108" width="72" height="44" rx="4" fill="#5b9bd5" />
      <rect x="40" y="30" width="70" height="56" rx="4" fill="#bfe3f5" stroke="#fff" strokeWidth="5" />
      <rect y="160" width="400" height="90" fill="#c4a27a" />
      <ellipse cx="160" cy="206" rx="110" ry="22" fill="#e07a5f" opacity=".75" />
      {/* vacuum cleaner */}
      <g>
        <rect x="70" y="196" width="40" height="22" rx="8" fill="#e5534b" /><circle cx="76" cy="220" r="5" fill="#333" /><circle cx="104" cy="220" r="5" fill="#333" />
        <path d="M110 204 Q130 190 140 172" stroke="#444" strokeWidth="3.5" fill="none" />
        <rect x="160" y="216" width="34" height="6" rx="3" fill="#555" />
      </g>
      <Person x={150} y={218} s={0.76} enter="pop" kind="boy" top="#5fa83a" bottom="#2f4b6e" skin={1}
        hold={<path d="M17 -42 L50 2" stroke="#666" strokeWidth="4" strokeLinecap="round" />} />
      <Sparkle x={210} y={196} s={0.8} /><Sparkle x={240} y={210} s={0.6} />
    </svg>
  );
}

export function NeatBoy() {
  return (
    <svg {...V}>
      <rect width="400" height="250" fill="#fbefd9" />
      <rect y="170" width="400" height="80" fill="#e2c9a0" />
      {/* mirror */}
      <rect x="40" y="40" width="80" height="110" rx="40" fill="#cfe8f5" stroke="#c9a227" strokeWidth="6" />
      {/* cat Rabab */}
      <g transform="translate(270 200)">
        <ellipse cx="0" cy="-14" rx="24" ry="16" fill="#f2a65a" />
        <circle cx="22" cy="-30" r="13" fill="#f2a65a" />
        <path d="M13 -40 L16 -52 L22 -42Z M26 -42 L32 -52 L33 -38Z" fill="#f2a65a" />
        <circle cx="19" cy="-31" r="1.6" fill="#2b2b2b" /><circle cx="27" cy="-31" r="1.6" fill="#2b2b2b" />
        <path d="M-22 -14 Q-40 -20 -34 -38" stroke="#f2a65a" strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>
      <Person x={220} y={214} s={0.95} kind="boy" top="#3e9ad6" bottom="#2f4b6e" skin={1} armUp="left"
        hold={<rect x="12" y="-48" width="14" height="11" rx="2" fill="#ffd45c" transform="rotate(-15 19 -42)" />} />
      <Sparkle x={160} y={80} /><Sparkle x={250} y={60} s={0.8} /><Sparkle x={300} y={150} s={0.7} />
    </svg>
  );
}
