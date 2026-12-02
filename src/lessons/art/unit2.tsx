/* Unit 2 «أنا أحبّ وطني» scenes: the lion who misses his forest, the bulbul who goes home, Jordan's nature. */
import { Person } from "./parts";

const V = { viewBox: "0 0 400 250", preserveAspectRatio: "xMidYMid slice", className: "h-full w-full" } as const;

export function Tree({ x, y, s = 1, c = "#4e9530" }: { x: number; y: number; s?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}><g className="art-sway" style={{ animationDelay: `${-(x % 9) / 3}s` }}>
      <rect x="-5" y="-40" width="10" height="40" rx="3" fill="#7a4e2d" />
      <circle cx="0" cy="-58" r="24" fill={c} /><circle cx="-16" cy="-44" r="16" fill={c} /><circle cx="16" cy="-44" r="16" fill={c} />
      <circle cx="-6" cy="-64" r="10" fill="#ffffff" opacity=".08" />
    </g></g>
  );
}

/** A friendly lion facing the viewer, feet at (x, y). */
export function Lion({ x, y, s = 1, mane = true, sad = false, lying = false }: { x: number; y: number; s?: number; mane?: boolean; sad?: boolean; lying?: boolean }) {
  const fur = "#e8a94a", dark = "#b8662a";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}><g className="art-breathe">
      {/* body */}
      {lying ? <ellipse cx="26" cy="-14" rx="44" ry="15" fill={fur} />
        : <><ellipse cx="0" cy="-30" rx="26" ry="22" fill={fur} />
          {[-16, -6, 6, 16].map((lx) => <rect key={lx} x={lx - 4} y="-16" width="8" height="16" rx="4" fill={fur} />)}</>}
      <g className="art-tail"><path d={lying ? "M68 -16 Q86 -30 82 -44" : "M24 -32 Q44 -40 40 -58"} stroke={fur} strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx={lying ? 82 : 40} cy={lying ? -46 : -60} r="5" fill={dark} /></g>
      {/* head */}
      <g transform={`translate(0 ${lying ? -22 : -56})`}><g className="pp-head">
        {mane && [...Array(12)].map((_, i) => <circle key={i} cx={Math.cos((i / 12) * Math.PI * 2) * 22} cy={Math.sin((i / 12) * Math.PI * 2) * 22} r="10" fill={dark} />)}
        {mane && <circle r="24" fill={dark} />}
        <circle cx="-13" cy="-14" r="6" fill={fur} /><circle cx="13" cy="-14" r="6" fill={fur} />
        <circle r="17" fill="#f2bd62" />
        <circle cx="-6" cy="-3" r="2.2" fill="#2b2b2b" /><circle cx="6" cy="-3" r="2.2" fill="#2b2b2b" />
        {sad && <><path d="M-10 -8 L-3 -6" stroke="#2b2b2b" strokeWidth="1.4" /><path d="M10 -8 L3 -6" stroke="#2b2b2b" strokeWidth="1.4" /></>}
        <ellipse cx="0" cy="4" rx="7" ry="5" fill="#f7d49a" />
        <path d="M-3 2 L3 2 L0 5 Z" fill="#6b3a2a" />
        <path d={sad ? "M-4 10 Q0 7 4 10" : "M-4 8 Q0 11 4 8"} stroke="#6b3a2a" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </g></g>
    </g></g>
  );
}

export function Bird({ x, y, s = 1, flying = false, c = "#8a6a4a" }: { x: number; y: number; s?: number; flying?: boolean; c?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}><g className={flying ? "art-bob" : "art-hop"}>
      <path d="M-14 2 L-24 -2 L-22 6Z" fill={c} />
      <ellipse cx="0" cy="0" rx="14" ry="9" fill={c} />
      <ellipse cx="2" cy="3" rx="8" ry="5" fill="#f2e2c4" />
      <circle cx="12" cy="-7" r="7" fill="#3d3027" />
      <circle cx="14" cy="-8" r="1.6" fill="#fff" />
      <path d="M18 -7 L25 -5 L18 -4Z" fill="#f0a830" />
      <path d="M8 10 Q4 14 0 12" stroke="#f0a830" strokeWidth="1" fill="none" />
      {flying
        ? <path className="art-flap" d="M-4 -4 Q-2 -26 10 -22 Q6 -10 4 -4Z" fill="#6d5238" />
        : <path d="M-8 -2 Q2 -8 8 0 Q0 4 -8 -2Z" fill="#6d5238" />}
    </g></g>
  );
}

export function Cage({ x, y, s = 1, open = false }: { x: number; y: number; s?: number; open?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#c9a227" strokeWidth="2" fill="none">
      <path d="M-26 0 L-26 -40 Q0 -70 26 -40 L26 0" />
      {[-17, -8, 8, 17].map((bx) => <path key={bx} d={`M${bx} 0 L${bx} ${-40 - (26 - Math.abs(bx)) * 0.9}`} />)}
      {!open && <path d="M0 0 L0 -63" />}
      <ellipse cx="0" cy="0" rx="28" ry="5" fill="#7b5ea7" stroke="#5d4585" />
      <circle cx="0" cy="-66" r="3" />
      {open && <path d="M0 -20 L14 -26 L14 -6 L0 0" stroke="#c9a227" fill="#c9a22722" />}
    </g>
  );
}

const Sky = ({ id, a = "#8fd0f2", b = "#d9f0fa" }: { id: string; a?: string; b?: string }) => (
  <>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
    <rect width="400" height="250" fill={`url(#${id})`} />
  </>
);

export function LionForest() {
  return (
    <svg {...V}>
      <Sky id="lf" />
      <path d="M0 150 Q100 110 200 140 T400 130 L400 250 L0 250Z" fill="#9bcf63" />
      {[20, 70, 330, 380].map((tx, i) => <Tree key={tx} x={tx} y={170 - (i % 2) * 8} s={1.1} c={i % 2 ? "#4e9530" : "#5fa83a"} />)}
      <rect y="170" width="400" height="80" fill="#8cc152" />
      <ellipse cx="200" cy="200" rx="90" ry="18" fill="#5ab4e0" /><ellipse cx="185" cy="196" rx="40" ry="5" fill="#ffffff" opacity=".35" />
      <Lion x={95} y={208} s={0.95} />
      <Lion x={300} y={206} s={0.8} mane={false} />
      <Lion x={250} y={214} s={0.55} mane={false} />
    </svg>
  );
}

export function LionTruck() {
  return (
    <svg {...V}>
      <Sky id="lt" a="#bcd6e6" b="#eef4f7" />
      {[[10, 60, 40], [60, 90, 36], [110, 50, 44], [300, 70, 40], [350, 100, 46]].map(([bx, h, w]) => <rect key={bx} x={bx} y={180 - h} width={w} height={h} fill="#a9b6c2" />)}
      <rect y="180" width="400" height="70" fill="#6b6f75" />
      {[20, 90, 160, 230, 300, 370].map((rx) => <rect key={rx} x={rx} y="214" width="36" height="5" fill="#f2f2f2" />)}
      <g className="art-drive">
        {/* truck */}
        <rect x="90" y="150" width="170" height="40" rx="6" fill="#d94b3d" />
        <path d="M260 150 L300 150 L322 172 L322 190 L260 190Z" fill="#e05a4b" />
        <path d="M268 156 L296 156 L312 172 L268 172Z" fill="#bfe3f5" />
        {[130, 220, 295].map((wx) => <g key={wx}><circle cx={wx} cy="194" r="15" fill="#2d2d2d" /><circle cx={wx} cy="194" r="6" fill="#9aa5ad" /></g>)}
        {/* cage on the truck */}
        <rect x="100" y="80" width="150" height="72" fill="#00000010" stroke="#555" strokeWidth="3" />
        <Lion x={172} y={150} s={0.85} sad />
        {[112, 128, 144, 160, 176, 192, 208, 224, 240].map((bx) => <rect key={bx} x={bx} y="80" width="3" height="72" fill="#555" />)}
      </g>
    </svg>
  );
}

export function LionZoo() {
  return (
    <svg {...V}>
      <Sky id="lz" />
      <rect y="160" width="400" height="90" fill="#c9b37e" />
      <Tree x={360} y={170} s={1.1} />
      <Lion x={140} y={186} s={1} lying sad />
      {/* fence */}
      {[...Array(21)].map((_, i) => <rect key={i} x={i * 20} y="90" width="3" height="160" fill="#4d4d4d" opacity=".85" />)}
      <rect y="90" width="400" height="4" fill="#4d4d4d" />
      {/* dream bubble */}
      <circle cx="205" cy="150" r="5" fill="#fff" /><circle cx="222" cy="128" r="8" fill="#fff" />
      <g>
        <ellipse cx="300" cy="70" rx="90" ry="52" fill="#fff" />
        <clipPath id="dream"><ellipse cx="300" cy="70" rx="84" ry="46" /></clipPath>
        <g clipPath="url(#dream)">
          <rect x="210" y="20" width="180" height="100" fill="#cfeaf7" />
          <rect x="210" y="80" width="180" height="40" fill="#9bcf63" />
          <ellipse cx="300" cy="96" rx="40" ry="8" fill="#5ab4e0" />
          <Tree x={240} y={92} s={0.7} /><Tree x={362} y={92} s={0.7} />
          <Lion x={300} y={92} s={0.42} />
        </g>
      </g>
    </svg>
  );
}

export function BirdCage() {
  return (
    <svg {...V}>
      <rect width="400" height="250" fill="#f3e6f6" />
      <rect x="150" y="20" width="110" height="80" rx="4" fill="#bfe3f5" stroke="#fff" strokeWidth="6" />
      <Tree x={190} y={100} s={0.7} /><rect x="203" y="20" width="4" height="80" fill="#fff" />
      <path d="M140 16 Q150 60 140 110 L156 110 Q164 60 156 16Z" fill="#8a7fd6" /><path d="M270 16 Q260 60 270 110 L254 110 Q246 60 254 16Z" fill="#8a7fd6" />
      <rect y="190" width="400" height="60" fill="#d8c3a5" />
      <ellipse cx="205" cy="214" rx="150" ry="20" fill="#9ab36d" opacity=".8" />
      <rect x="170" y="168" width="70" height="40" rx="4" fill="#c4914f" />
      <Cage x={205} y={168} s={1.1} />
      <Bird x={203} y={140} s={0.8} c="#a07a52" />
      <Person x={110} y={222} s={0.78} kind="girl" top="#e77fb1" hair="#3b2a20" armUp="right" hold={<ellipse cx="18" cy="-110" rx="8" ry="4" fill="#e8c36a" />} />
      <Person x={300} y={222} s={0.82} kind="boy" top="#3e9ad6" bottom="#2f4b6e" skin={1} armUp="left" />
    </svg>
  );
}

export function BirdFree() {
  return (
    <svg {...V}>
      <Sky id="bf" />
      <circle cx="60" cy="40" r="18" fill="#ffd45c" />
      <rect y="170" width="400" height="80" fill="#8cc152" />
      {[250, 300, 350, 395].map((tx, i) => <Tree key={tx} x={tx} y={175 - (i % 2) * 10} s={1.2} c={i % 2 ? "#4e9530" : "#5fa83a"} />)}
      <Cage x={90} y={200} s={1} open />
      <g className="art-fly"><Bird x={210} y={90} s={1.2} flying /></g>
      {[[240, 70], [262, 58], [252, 86]].map(([nx, ny], i) => <text key={i} x={nx} y={ny} fontSize="16" fill="#6b3f8f">♪</text>)}
      <Person x={50} y={228} s={0.74} kind="girl" top="#e77fb1" armUp="right" />
      <Person x={140} y={230} s={0.78} kind="boy" top="#3e9ad6" bottom="#2f4b6e" skin={1} armUp="right" />
    </svg>
  );
}

export function JordanNature() {
  return (
    <svg {...V}>
      <Sky id="jn" />
      <path d="M0 140 L70 70 L130 130 L200 60 L280 135 L340 85 L400 130 L400 250 L0 250Z" fill="#8b9a7a" />
      <path d="M0 140 L70 70 L84 84 L60 96Z M200 60 L214 74 L190 86Z" fill="#fff" opacity=".7" />
      <path d="M0 170 Q120 140 220 165 T400 160 L400 250 L0 250Z" fill="#7fbf4d" />
      <path d="M150 250 Q190 205 260 190 T400 175 L400 195 Q300 205 260 220 T190 250Z" fill="#5ab4e0" />
      {[[40, 205, "#e5534b"], [70, 225, "#f0a830"], [110, 210, "#e77fb1"], [30, 235, "#fff"], [130, 236, "#e5534b"]].map(([fx, fy, c], i) => (
        <g key={i}><rect x={(fx as number) - 1} y={fy as number} width="2" height="10" fill="#3f7d2a" /><circle cx={fx as number} cy={fy as number} r="5" fill={c as string} /><circle cx={fx as number} cy={fy as number} r="2" fill="#ffd45c" /></g>
      ))}
      <Tree x={350} y={185} s={0.9} />
      {/* flag of Jordan */}
      <g transform="translate(300 40)">
        <rect x="-2" y="0" width="3" height="110" fill="#7a6a55" />
        <g className="art-wave">
          <rect x="1" y="2" width="60" height="12" fill="#111" /><rect x="1" y="14" width="60" height="12" fill="#fff" /><rect x="1" y="26" width="60" height="12" fill="#007a3d" />
          <path d="M1 2 L30 20 L1 38Z" fill="#ce1126" /><circle cx="10" cy="20" r="2.6" fill="#fff" />
        </g>
      </g>
    </svg>
  );
}

/** The bulbul sits sadly in its cage, dreaming of the forest. */
export function BirdDream() {
  return (
    <svg {...V}>
      <rect width="400" height="250" fill="#efe4f6" />
      <rect y="190" width="400" height="60" fill="#d8c3a5" />
      <rect x="150" y="168" width="100" height="40" rx="4" fill="#c4914f" />
      <Cage x={200} y={168} s={1.1} />
      <Bird x={198} y={142} s={0.8} c="#a07a52" />
      {/* thought bubble */}
      {[[232, 112, 4], [248, 96, 6], [266, 78, 8]].map(([cx, cy, r], i) => <circle key={i} className="art-bob" style={{ animationDelay: `${i * 0.3}s` }} cx={cx} cy={cy} r={r} fill="#fff" />)}
      <g className="art-bob" style={{ animationDuration: "3.2s" }}>
        <ellipse cx="320" cy="56" rx="76" ry="48" fill="#fff" />
        <clipPath id="bd-clip"><ellipse cx="320" cy="56" rx="68" ry="40" /></clipPath>
        <g clipPath="url(#bd-clip)">
          <rect x="250" y="14" width="140" height="90" fill="#bfe7f7" />
          <circle cx="280" cy="34" r="9" fill="#ffd45c" />
          <rect x="250" y="80" width="140" height="30" fill="#8cc152" />
          <Tree x={300} y={88} s={0.6} /><Tree x={340} y={92} s={0.75} c="#5fa83a" /><Tree x={372} y={88} s={0.55} />
          <g className="art-fly"><Bird x={318} y={46} s={0.45} flying /></g>
        </g>
      </g>
    </svg>
  );
}
