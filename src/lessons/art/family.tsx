import { Person, Grapes, Basket } from "./parts";

export function Orchard() {
  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs><linearGradient id="sk1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd0f2" /><stop offset="1" stopColor="#d9f0fa" /></linearGradient></defs>
      <rect width="400" height="250" fill="url(#sk1)" />
      <g className="art-spin" style={{ transformOrigin: "352px 36px" }}><circle cx="352" cy="36" r="18" fill="#ffd45c" />{[...Array(8)].map((_, i) => <rect key={i} x="350" y="6" width="4" height="9" rx="2" fill="#ffd45c" transform={`rotate(${i * 45} 352 36)`} />)}</g>
      <g className="art-drift"><ellipse cx="80" cy="40" rx="30" ry="10" fill="#fff" opacity=".85" /><ellipse cx="230" cy="28" rx="24" ry="8" fill="#fff" opacity=".8" /></g>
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

export function Dinner() {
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

export function Kitchen() {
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
      <Person x={250} y={220} enter="pop" kind="man" top="#c0504d" bottom="#33415a" skin={1} />
      <path d="M266 176 L300 212" stroke="#555" strokeWidth="3" strokeLinecap="round" /><rect x="292" y="208" width="26" height="9" rx="3" fill="#e5534b" />
      <rect x="230" y="196" width="18" height="22" rx="5" fill="#e5534b" /><path d="M248 204 Q262 200 266 176" stroke="#555" strokeWidth="2" fill="none" />
      <Person x={345} y={222} s={0.72} kind="girl" top="#f2a6c6" hair="#4a2f22" skin={0} armUp="left" hold={<ellipse cx="-18" cy="-108" rx="8" ry="3" fill="#fff" stroke="#ccc" />} />
    </svg>
  );
}


/** Bayan at her window with her painting; the family picks grapes outside. */
export function BayanWindow() {
  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="400" height="250" fill="#bfe3f5" />
      <rect y="186" width="400" height="64" fill="#8cc152" />
      {/* trellis + grapes on the right */}
      {[190, 290, 390].map((px) => <rect key={px} x={px - 3} y="60" width="6" height="130" fill="#8a5a33" />)}
      <rect x="170" y="56" width="230" height="6" rx="3" fill="#8a5a33" />
      {[...Array(10)].map((_, i) => <ellipse key={i} cx={176 + i * 24} cy={56 + (i % 2) * 6} rx="18" ry="12" fill={i % 3 ? "#5fa83a" : "#4e9530"} />)}
      {[200, 240, 280, 330, 370].map((gx, i) => <Grapes key={gx} x={gx} y={76 + (i % 2) * 6} c={i % 2 ? "#7fae3a" : "#6b3f8f"} />)}
      <Person x={210} y={214} s={0.7} kind="boy" top="#f0a830" bottom="#2f6e9e" skin={1} armUp="left" />
      <Person x={270} y={214} kind="man" top="#4b8bd6" skin={1} armUp="right" hold={<Grapes x={19} y={-112} s={0.7} />} />
      <Person x={340} y={214} kind="woman" top="#8e5aa8" hair="#d47ab0" hold={<Basket x={20} y={-40} s={0.9} />} />
      {[...Array(14)].map((_, i) => <rect key={i} x={160 + i * 18} y="196" width="4" height="22" fill="#fff" />)}
      <rect x="160" y="200" width="240" height="3" fill="#fff" />
      {/* house wall + window */}
      <rect x="0" y="0" width="150" height="250" fill="#f0a35a" />
      <rect x="22" y="60" width="106" height="96" fill="#fdf6e8" stroke="#fff" strokeWidth="6" />
      <Person x={75} y={196} s={1.05} enter="pop" kind="girl" top="#e5534b" hair="#6b3a22"
        hold={<g><rect x="-22" y="-74" width="44" height="32" fill="#fff" stroke="#c9a227" strokeWidth="2" />
          <circle cx="-11" cy="-60" r="4" fill="#E0AC7E" /><circle cx="0" cy="-58" r="3" fill="#F2C9A0" /><circle cx="11" cy="-60" r="4" fill="#d47ab0" />
          <rect x="-14" y="-56" width="6" height="10" fill="#4b8bd6" /><rect x="-3" y="-55" width="6" height="8" fill="#f0a830" /><rect x="8" y="-56" width="6" height="10" fill="#8e5aa8" /></g>} />
      <rect x="0" y="156" width="150" height="94" fill="#f0a35a" />
      <rect x="16" y="148" width="118" height="12" fill="#c97a3a" />
    </svg>
  );
}

/** Bayan's painting of her family (without herself, unless `me`). Centered at (x, y). */
const Painting = ({ x, y, s = 1, me = false, draw = false }: { x: number; y: number; s?: number; me?: boolean; draw?: boolean }) => {
  const fig = (cx: number, head: string, body: string, i: number) => (
    <g key={cx} className={draw ? "pp-popin" : ""} style={{ animationDelay: `${0.8 + i * 0.9}s` }}>
      <circle cx={cx} cy="-6" r="4.5" fill={head} /><rect x={cx - 4} y="-1" width="8" height="12" rx="2" fill={body} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-30" y="-22" width="60" height="40" fill="#fff" stroke="#c9a227" strokeWidth="3" />
      <path d="M-27 14 L27 14" stroke="#8cc152" strokeWidth="5" />
      <circle cx="20" cy="-14" r="4" fill="#ffd45c" />
      {fig(-17, "#E0AC7E", "#4b8bd6", 0)}{fig(-5, "#F2C9A0", "#8e5aa8", 1)}{fig(7, "#E0AC7E", "#f0a830", 2)}
      {me && fig(18, "#F2C9A0", "#e5534b", 3)}
    </g>
  );
};
const Trellis = () => (
  <>
    {[40, 150, 260, 370].map((px) => <rect key={px} x={px - 3} y="70" width="6" height="112" fill="#8a5a33" />)}
    <rect x="20" y="66" width="370" height="6" rx="3" fill="#8a5a33" />
    {[...Array(15)].map((_, i) => <ellipse key={i} className="art-sway" style={{ animationDelay: `${-i * 0.4}s` }} cx={22 + i * 26} cy={66 + (i % 2) * 6} rx="20" ry="13" fill={i % 3 ? "#5fa83a" : "#4e9530"} />)}
    {[55, 105, 135, 190, 225, 300, 335].map((gx, i) => <Grapes key={gx} x={gx} y={88 + (i % 2) * 6} s={1.05} c={i % 3 === 2 ? "#7fae3a" : "#6b3f8f"} />)}
  </>
);

/** Bayan at her desk painting her family: the brush moves and the figures appear one by one. */
export function BayanPaints() {
  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="400" height="250" fill="#fdf1e4" />
      <rect y="196" width="400" height="54" fill="#e2c49c" />
      <rect x="280" y="30" width="90" height="70" rx="4" fill="#bfe3f5" stroke="#fff" strokeWidth="6" />
      <g className="art-drift" style={{ animationDuration: "9s" }}><ellipse cx="320" cy="56" rx="16" ry="6" fill="#fff" /></g>
      {[["#e5534b", 40], ["#3e9ad6", 60], ["#f2c14e", 80], ["#5fa83a", 100]].map(([c, cx], i) =>
        <circle key={i} className="art-bob" style={{ animationDelay: `${i * 0.3}s` }} cx={cx as number} cy="40" r="7" fill={c as string} />)}
      <Person x={190} y={214} s={1.1} enter="pop" kind="girl" top="#e5534b" hair="#6b3a22" armUp="right"
        hold={<g className="art-paint"><path d="M18 -108 L42 -84" stroke="#a0703c" strokeWidth="3.2" strokeLinecap="round" /><path d="M41 -85 L46 -80" stroke="#e5534b" strokeWidth="5" strokeLinecap="round" /></g>} />
      {/* desk */}
      <rect x="90" y="150" width="220" height="12" rx="4" fill="#b07a45" /><rect x="100" y="162" width="10" height="60" fill="#8a5a33" /><rect x="290" y="162" width="10" height="60" fill="#8a5a33" />
      <g transform="translate(262 128) rotate(6)"><Painting x={0} y={0} s={0.95} draw /></g>
      {/* paint box */}
      <rect x="106" y="140" width="50" height="12" rx="3" fill="#fff" stroke="#ccc" />
      {["#e5534b", "#f2c14e", "#3e9ad6", "#5fa83a", "#8e5aa8"].map((c, i) => <circle key={c} cx={113 + i * 9} cy="146" r="3.4" fill={c} />)}
    </svg>
  );
}

/** Bayan walks into the garden holding her painting; the family waits under the grapevine. */
export function BayanGarden() {
  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs><linearGradient id="sk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd0f2" /><stop offset="1" stopColor="#d9f0fa" /></linearGradient></defs>
      <rect width="400" height="250" fill="url(#sk2)" />
      <g className="art-drift"><ellipse cx="120" cy="34" rx="30" ry="10" fill="#fff" opacity=".85" /></g>
      <rect y="178" width="400" height="72" fill="#8cc152" /><rect y="178" width="400" height="6" fill="#7aae45" />
      <Trellis />
      <Basket x={330} y={200} s={1.3} />
      <Person x={230} y={212} enter="pop" kind="man" top="#4b8bd6" bottom="#3a4556" skin={1} />
      <Person x={290} y={212} enter="pop" kind="woman" top="#8e5aa8" hair="#d47ab0" />
      <Person x={355} y={212} s={0.74} enter="pop" kind="boy" top="#f0a830" bottom="#2f6e9e" skin={1} flip />
      <Person x={120} y={214} s={0.8} kind="girl" top="#e5534b" hair="#6b3a22" hold={<Painting x={0} y={-58} s={0.75} />} />
    </svg>
  );
}

/** Mazen looks at the painting and asks: where are you, Bayan? */
export function MazenAsks() {
  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs><linearGradient id="sk3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fd0f2" /><stop offset="1" stopColor="#d9f0fa" /></linearGradient></defs>
      <rect width="400" height="250" fill="url(#sk3)" />
      <rect y="178" width="400" height="72" fill="#8cc152" />
      <Trellis />
      <Person x={150} y={222} s={0.95} enter="pop" kind="girl" top="#e5534b" hair="#6b3a22" hold={<Painting x={0} y={-58} s={1.15} />} />
      <Person x={262} y={222} s={0.9} enter="pop" kind="boy" top="#f0a830" bottom="#2f6e9e" skin={1} armUp="left" flip />
      {/* question bubble over Mazen */}
      <g className="art-bob"><g transform="translate(320 104)">
        <circle r="24" fill="#fff" stroke="#7a3cff" strokeWidth="3" /><path d="M-10 18 L-24 34 L2 22Z" fill="#fff" />
        <text y="11" fontSize="34" fontWeight="800" textAnchor="middle" fill="#7a3cff">؟</text>
      </g></g>
      <circle className="art-bubble" cx="198" cy="96" r="3" fill="#fff" />
    </svg>
  );
}
