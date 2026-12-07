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
import { SetDefs, SetView, Classroom, Park } from "./sets";
import { Over, u } from "./Over";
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

/** where each set shows the board (x, y, w, h), who explains there, and where everyone stands */
const LAYOUT: Record<StageSet, { board: [number, number, number, number]; host: Who; hostX: number; kids: [number, number]; floor: number; frame?: boolean }> = {
  class: { board: [606, 126, 708, 418], host: "teacher", hostX: 1440, kids: [250, 400], floor: 830 },
  home: { board: [560, 160, 520, 320], host: "mom", hostX: 1240, kids: [300, 450], floor: 830, frame: true },
  street: { board: [600, 170, 520, 330], host: "dad", hostX: 1250, kids: [300, 450], floor: 790, frame: true },
  park: { board: [580, 220, 560, 340], host: "dad", hostX: 1260, kids: [290, 440], floor: 800, frame: true },
  road: { board: [560, 110, 520, 300], host: "dad", hostX: 1260, kids: [300, 450], floor: 700, frame: true },
};

function Board({ x, y, w, h, frame, i }: { x: number; y: number; w: number; h: number; frame?: boolean; i: number }) {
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
      <rect x={x} y={y} width={w} height={h} rx="10" fill="url(#lf-glass)" opacity=".35" pointerEvents="none" />
      {i === 0 && <rect x={x} y={y} width={w} height={h} rx="10" fill="none" stroke="#ffb02e" strokeWidth="6" className="lf-glow" />}
    </g>
  );
}


function BoardText({ s, x, y, w, h }: { s: Scene; x: number; y: number; w: number; h: number }) {
  const items = s.kind === "row" ? s.items ?? [] : [];
  return (
    <Over x={x} y={y} w={w} h={h}>
        <div className="lf-board flex h-full w-full flex-col items-center justify-center gap-[3%] px-[5%] text-center" style={{ color: "#1d2b5c" }}>
          {items.length > 0 ? (
            <div className="flex flex-nowrap items-end justify-center gap-[5%]">
              {items.map((it, j) => (
                <div key={j} className="lf-pop" style={{ display: "flex", flexDirection: "column", alignItems: "center", animationDelay: `${0.4 + j * 0.6}s` }}>
                  {it.emoji && <span style={{ fontSize: u(Math.min(h * 0.32, w / (items.length * 1.6))), lineHeight: 1, filter: "drop-shadow(0 8px 6px rgba(0,0,0,.22))" }}>{it.emoji}</span>}
                  {it.text && <span className="kv-font font-extrabold" style={{ fontSize: u(Math.min(h * 0.1, w / (items.length * 4.2))) }}><Hl text={it.text} hl={s.hl} /></span>}
                </div>
              ))}
            </div>
          ) : (
            <>
              {s.emoji && <span className="lf-pop" style={{ fontSize: u(h * (s.text ? 0.38 : 0.55)), lineHeight: 1, filter: "drop-shadow(0 10px 8px rgba(0,0,0,.22))" }}>{s.emoji}</span>}
              {s.text && <BoardWords text={s.text} hl={s.hl ?? ""} h={h} />}
            </>
          )}
        </div>
    </Over>
  );
}

/** the words of a shot, written on the board: "heading · line" puts a small heading over the line, new lines stay lines,
 * and "a | b | c" (with ‖ between groups) becomes a row of labelled cells, like a place-value chart */
function BoardWords({ text, hl, h }: { text: string; hl: string; h: number }) {
  const parts = text.split(" · ");
  const head = parts.length > 1 && parts[0].length < 30 ? parts.shift()! : null;
  const body = parts.join(" · ");
  const lines = body.split("\n");
  const longest = Math.max(...lines.map((l) => l.length));
  const fs = h * (longest < 22 && lines.length < 3 ? 0.13 : longest < 32 && lines.length < 4 ? 0.095 : 0.07) * (lines.length > 3 ? 0.85 : 1);
  return (
    <>
      {head && <span className="lf-pop kv-font rounded-full px-[3%] font-extrabold" style={{ fontSize: u(h * 0.075), background: "#ffe8b8", color: "#7a4a00" }}>{head}</span>}
      {body.includes(" | ") ? (
        <div className="lf-write flex w-full items-stretch justify-center gap-[1.2%]" style={{ animationDelay: ".5s" }}>
          {body.split(/\s*‖\s*/).map((grp, gi) => (
            <div key={gi} className="flex flex-1 gap-[2%] rounded-[1.2cqh] p-[1.5%]" style={{ background: gi % 2 ? "#e3f1ff" : "#e6f6ec" }}>
              {grp.split(/\s*\|\s*/).map((c, ci) => (
                <span key={ci} className="kv-font flex flex-1 items-center justify-center rounded-[1cqh] bg-white px-[2%] py-[4%] font-extrabold leading-tight" style={{ fontSize: u(h * 0.058) }}>{c}</span>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <span className="lf-write kv-font font-extrabold leading-tight" style={{ fontSize: u(fs), animationDelay: ".5s" }}>
          {/* a line of only numbers and signs reads left to right, as written in the book */}
          {lines.map((l, li) => <span key={li} className="block" dir={/[\u0600-\u06FF]/.test(l) ? undefined : "ltr"}><Hl text={l} hl={hl} /></span>)}
        </span>
      )}
    </>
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
          <Board x={bx} y={by} w={bw} h={bh} frame={L.frame} i={i} />
          <Person who="girl" x={L.kids[0]} y={L.floor} t={t} pose={kidPose === "think" ? "idle" : kidPose} flip />
          <Person who="boy" x={L.kids[1]} y={L.floor} t={t} pose={kidPose} flip />
          <Person who={L.host} x={L.hostX} y={L.floor} t={t} pose={cheer && i > 0 ? "cheer" : hostPose} talking={talking} />
        </svg>
        <BoardText s={s} x={bx} y={by} w={bw} h={bh} />
      </div>
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 58%, rgba(0,0,0,.3))" }} />
    </div>
  );
}
