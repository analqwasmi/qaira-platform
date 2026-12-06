"use client";
/* Story shots of the lesson video, filmed instead of shown as a big emoji: the explanation happens inside a real place
 * (a classroom with a smart board, the family's living room, an Amman street, a park, the desert road), told by a
 * grown-up (the teacher in class, Mum at home, Dad outside) to سامي and ليان. The picture and the key words of the
 * shot appear on the board / screen of that place, and the camera cuts between a wide shot, the board, the speaker
 * and the children's reaction, drifting the whole time. The narration (and its subtitle) stays exactly as before. */
import type { CSSProperties, ReactNode } from "react";
import type { Scene } from "../schema";
import { Hl } from "../Hl";
import { useClock } from "../social/space";
import { Person, HEIGHT, type Who, type Pose } from "./People";
import { SetDefs, SetView } from "./sets";
import "./life.css";

export type StageSet = "class" | "home" | "street" | "park" | "road";

/** which place films this video, from its words (the world it was given helps) */
export function pickStage(text: string, world: string, seed: number): StageSet {
  const head = text.slice(0, 260);   // the title and the first lines decide; a passing word later does not
  if (/البيت|بيتي|بيتنا|أسرت|الأسرة|عائلت|العائلة|يومي|غرفة|المطبخ|my home|my house|family|kitchen|bedroom|my day/i.test(head)) return "home";
  if (/الشارع|السوق|الحيّ|حيّنا|المرور|street|market|shop|traffic/i.test(head)) return "street";
  if (world === "farm" || world === "forest" || /الحديقة|حديقة|المزرعة|الأشجار|park|garden|farm/i.test(head)) return "park";
  if (/رحلة|السيّارة|السيارة|الطريق|سفر|trip|car|road|travel/i.test(head)) return seed % 2 ? "road" : "street";
  return "class";
}

const WALLS = [["#f4ead6", "#e9dcc0"], ["#e3eef6", "#cfdeea"], ["#f3e6ee", "#e6d3de"], ["#e8f1e1", "#d6e5cb"], ["#f6ecd9", "#eadbbd"]];

/* ---------------------------------------------------------------- a classroom with a smart board */
function Classroom({ v, t }: { v: number; t: number }) {
  const [w1, w2] = WALLS[v % WALLS.length];
  return (
    <g>
      <rect width="1600" height="800" fill={w1} />
      <rect y="520" width="1600" height="280" fill={w2} />
      <rect y="516" width="1600" height="8" fill="#c8b48e" />
      {/* daylight windows on the left */}
      {[60, 300].map((x) => (
        <g key={x} transform={`translate(${x} 150)`}>
          <rect width="200" height="300" rx="8" fill="#9fd3f5" />
          <path d="M0 220 Q60 170 120 200 T200 190 V300 H0z" fill="#9cc77a" />
          <circle cx="150" cy="60" r="26" fill="#fff6d0" opacity=".9" />
          <rect width="200" height="300" rx="8" fill="url(#lf-glass)" />
          <rect width="200" height="300" rx="8" fill="none" stroke="#f7f3ea" strokeWidth="14" /><rect x="94" width="12" height="300" fill="#f7f3ea" />
          <path d="M10 300 L190 300 L240 800 L-40 800z" fill="#fff" opacity=".06" />
        </g>
      ))}
      {/* flag and clock */}
      <g transform="translate(1380 120)">
        <rect x="0" y="0" width="150" height="76" fill="#fff" stroke="#ddd" />
        <rect x="0" y="0" width="150" height="25" fill="#111" /><rect x="0" y="25" width="150" height="26" fill="#fff" /><rect x="0" y="51" width="150" height="25" fill="#007a3d" />
        <path d="M0 0 L75 38 L0 76z" fill="#ce1126" /><circle cx="24" cy="38" r="5" fill="#fff" />
      </g>
      <g transform="translate(1455 280)"><circle r="44" fill="#fff" stroke="#3a4048" strokeWidth="6" /><path d={`M0 0 L${Math.sin(t / 3) * 28} ${-Math.cos(t / 3) * 28}`} stroke="#3a4048" strokeWidth="5" strokeLinecap="round" /><path d="M0 0 L0 -20" stroke="#e8475f" strokeWidth="4" /></g>
      {/* the smart board */}
      <rect x="590" y="110" width="740" height="450" rx="18" fill="#2d3238" />
      <rect x="606" y="126" width="708" height="418" rx="10" fill="#fdfcf8" />
      <rect x="560" y="560" width="800" height="18" rx="6" fill="#b9c0c8" />
      {/* shelf with books, plant */}
      <g transform="translate(1390 520)"><rect width="180" height="16" fill="#8a6a48" />
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={10 + i * 26} y={-70 + (i % 2) * 10} width="22" height={70 - (i % 2) * 10} fill={["#e76f51", "#2a9d8f", "#e9c46a", "#457b9d", "#f4a261", "#8e7dbe"][i]} />)}
      </g>
      <g transform="translate(540 800)"><rect x="-30" y="-60" width="60" height="60" rx="8" fill="#c07a4a" /><path d="M0 -60 q-60 -60 -20 -120 q10 60 20 120 q10 -80 50 -110 q20 60 -50 110" fill="#4f8f4a" /></g>
      <rect y="800" width="1600" height="100" fill="#cdbfa6" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 200} y="800" width="2" height="100" fill="#b5a58a" />)}
    </g>
  );
}

/* ---------------------------------------------------------------- a park with an easel board */
function Park({ t }: { t: number }) {
  return (
    <g>
      <rect width="1600" height="900" fill="url(#lf-morning)" />
      <circle cx="1350" cy="140" r="70" fill="#fff5cf" />
      <path d="M0 540 Q260 470 520 520 T1040 500 T1600 520 V800 H0z" fill="#9cc77a" />
      {[[140, 520, 1.1], [420, 500, 0.8], [1240, 510, 1.2], [1500, 530, 0.9]].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t + i) * 1.5})`}>
          <rect x="-10" y="-10" width="20" height="120" fill="#6b4a32" />
          <circle cx="0" cy="-70" r="80" fill={i % 2 ? "#5f9a4e" : "#6aa84f"} /><circle cx="-50" cy="-30" r="50" fill="#5f9a4e" /><circle cx="50" cy="-30" r="50" fill="#74b35a" />
        </g>
      ))}
      <rect y="700" width="1600" height="200" fill="#86b864" />
      <path d="M0 790 Q800 740 1600 800 V900 H0z" fill="#d9c7a0" />
    </g>
  );
}

/** where each set shows the board (x, y, w, h), who explains there, and where everyone stands */
const LAYOUT: Record<StageSet, { board: [number, number, number, number]; host: Who; hostX: number; kids: [number, number]; floor: number; frame?: boolean }> = {
  class: { board: [606, 126, 708, 418], host: "teacher", hostX: 1440, kids: [250, 400], floor: 830 },
  home: { board: [560, 160, 520, 320], host: "mom", hostX: 1240, kids: [300, 450], floor: 830, frame: true },
  street: { board: [600, 170, 520, 330], host: "dad", hostX: 1250, kids: [300, 450], floor: 790, frame: true },
  park: { board: [580, 220, 560, 340], host: "dad", hostX: 1260, kids: [290, 440], floor: 800, frame: true },
  road: { board: [560, 110, 520, 300], host: "dad", hostX: 1260, kids: [300, 450], floor: 700, frame: true },
};

function Board({ s, x, y, w, h, frame, i }: { s: Scene; x: number; y: number; w: number; h: number; frame?: boolean; i: number }) {
  const items = s.kind === "row" ? s.items ?? [] : [];
  return (
    <g>
      {frame && (
        <g>
          <rect x={x - 22} y={y - 22} width={w + 44} height={h + 44} rx="18" fill="#2d3238" />
          <rect x={x + w / 2 - 10} y={y + h + 22} width="20" height="70" fill="#3a4048" />
          <rect x={x + w / 2 - 90} y={y + h + 86} width="180" height="14" rx="7" fill="#3a4048" />
        </g>
      )}
      <rect x={x} y={y} width={w} height={h} rx="10" fill="#fdfcf8" />
      <foreignObject x={x} y={y} width={w} height={h}>
        <div className="lf-board flex h-full w-full flex-col items-center justify-center gap-[3%] px-[5%] text-center" style={{ color: "#1d2b5c" }}>
          {items.length > 0 ? (
            <div className="flex flex-nowrap items-end justify-center gap-[5%]">
              {items.map((it, j) => (
                <div key={j} className="lf-pop flex flex-col items-center" style={{ animationDelay: `${0.4 + j * 0.6}s` }}>
                  {it.emoji && <span style={{ fontSize: Math.min(h * 0.32, w / (items.length * 1.6)), lineHeight: 1, filter: "drop-shadow(0 8px 6px rgba(0,0,0,.22))" }}>{it.emoji}</span>}
                  {it.text && <span className="kv-font font-extrabold" style={{ fontSize: Math.min(h * 0.1, w / (items.length * 4.2)) }}><Hl text={it.text} hl={s.hl} /></span>}
                </div>
              ))}
            </div>
          ) : (
            <>
              {s.emoji && <span className="lf-pop" style={{ fontSize: h * (s.text ? 0.38 : 0.55), lineHeight: 1, filter: "drop-shadow(0 10px 8px rgba(0,0,0,.22))" }}>{s.emoji}</span>}
              {s.text && <span className="lf-write kv-font font-extrabold leading-tight" style={{ fontSize: h * (s.text.length < 22 ? 0.13 : s.text.length < 48 ? 0.095 : 0.072), animationDelay: ".5s" }}><Hl text={s.text} hl={s.hl ?? ""} /></span>}
            </>
          )}
        </div>
      </foreignObject>
      <rect x={x} y={y} width={w} height={h} rx="10" fill="url(#lf-glass)" opacity=".35" pointerEvents="none" />
      {i === 0 && <rect x={x} y={y} width={w} height={h} rx="10" fill="none" stroke="#ffb02e" strokeWidth="6" className="lf-glow" />}
    </g>
  );
}

const PRAISE = /برافو|أحسنت|ممتاز|رائع|👏|🎉|⭐|🌟|🏆|Well done|Great|Excellent/i;

/** camera transform for scale sc centred on (x, y) of the 1600 × 900 set, never past an edge */
export function camAt(sc: number, x: number, y: number) {
  const lim = (sc - 1) * 50;
  const dx = Math.max(-lim, Math.min(lim, (50 - (x / 1600) * 100) * sc)), dy = Math.max(-lim, Math.min(lim, (50 - (y / 900) * 100) * sc));
  return `translate(${dx}%, ${dy}%) scale(${sc})`;
}

export function StageShot({ s, i, set, v, talking, dur }: { s: Scene; i: number; set: StageSet; v: number; talking: boolean; dur: number }) {
  const t = useClock(true);
  const L = LAYOUT[set];
  const [bx, by, bw, bh] = L.board;
  const cheer = (i > 0 && PRAISE.test(`${s.emoji ?? ""} ${s.say ?? ""}`)) || i === 0;
  const kidPose: Pose = cheer ? "cheer" : (["think", "idle", "point", "idle"] as Pose[])[i % 4];
  const hostPose: Pose = i % 3 === 1 ? "idle" : "point";
  /* a camera plan per shot: the first pushes in to the board; then board close-up, the speaker beside the board,
   * the children's reaction, a wide shot, a slow pan from the children to the board */
  const bcx = bx + bw / 2, bcy = by + bh / 2;
  const hostHead = L.floor - HEIGHT[L.host] * 0.75;
  const plans: [string, string][] = [
    [camAt(1.0, 800, 450), camAt(1.32, bcx, bcy + 40)],
    [camAt(1.55, bcx, bcy), camAt(1.68, bcx, bcy)],
    [camAt(1.45, (bcx + L.hostX) / 2 + 80, (bcy + hostHead) / 2 + 30), camAt(1.55, (bcx + L.hostX) / 2 + 60, (bcy + hostHead) / 2 + 30)],
    [camAt(1.5, (L.kids[0] + L.kids[1]) / 2 + 220, L.floor - 230), camAt(1.35, (L.kids[0] + bcx) / 2, (L.floor - 200 + bcy) / 2)],
    [camAt(1.06, 790, 450), camAt(1.14, 820, 440)],
  ];
  const [a, b] = plans[i === 0 ? 0 : 1 + ((i - 1) % 4)];
  const style = { "--lf-a": a, "--lf-b": b, "--lf-d": `${dur + 0.8}s` } as CSSProperties;
  let place: ReactNode;
  if (set === "class") place = <Classroom v={v} t={t} />;
  else if (set === "park") place = <Park t={t} />;
  else place = <SetView name={set} t={t * (set === "road" ? 0.25 : 1)} />;
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="lf-cam absolute inset-0" style={style}>
        <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <SetDefs />
          {place}
          <Board s={s} x={bx} y={by} w={bw} h={bh} frame={L.frame} i={i} />
          <Person who="girl" x={L.kids[0]} y={L.floor} t={t} pose={kidPose === "think" ? "idle" : kidPose} flip />
          <Person who="boy" x={L.kids[1]} y={L.floor} t={t} pose={kidPose} flip />
          <Person who={L.host} x={L.hostX} y={L.floor} t={t} pose={cheer && i > 0 ? "cheer" : hostPose} talking={talking} />
        </svg>
      </div>
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 58%, rgba(0,0,0,.3))" }} />
    </div>
  );
}
