"use client";
/* The cast of «من حياتنا العملية» films: a Jordanian family drawn in code, in the same soft light as the sets.
 * أبو سامي (the father), أم سامي (the mother, in hijab), سامي and his sister ليان, and a shopkeeper.
 * Everyone breathes, blinks and moves their mouth while they speak; arms take the pose of the line (point, wave,
 * think, cheer). Each person is drawn in a 100 × 200 box with the feet at the bottom centre, then placed on the set. */

export type Who = "dad" | "mom" | "boy" | "girl" | "seller" | "teacher";
export type Pose = "idle" | "point" | "wave" | "think" | "cheer" | "hold";
export const NAMES: Record<Who, string> = { dad: "أبو سامي", mom: "أم سامي", boy: "سامي", girl: "ليان", seller: "البائع", teacher: "المعلّمة" };
/** the second cast (crew "b"), used by «من حياتنا العملية» so its people differ from the lesson film's: the family of
 *  يزن and his sister جنى, their teacher الأستاذ and another shopkeeper */
export type Crew = "a" | "b" | "c";
export const NAMES_B: Record<Who, string> = { dad: "أبو يزن", mom: "أم يزن", boy: "يزن", girl: "جنى", seller: "أبو خليل", teacher: "الأستاذ" };
export const EN_NAMES_B: Record<Who, string> = { dad: "Dad", mom: "Mum", boy: "Yazan", girl: "Jana", seller: "Abu Khalil", teacher: "Teacher" };
/** the third cast (crew "c", grades 5–8): teenagers their students' age, عمر and his sister سلمى, their parents,
 *  their teacher الأستاذة رنا and the shopkeeper أبو فادي; drawn with grown-up proportions, a little shorter */
export const NAMES_C: Record<Who, string> = { dad: "أبو عمر", mom: "أم عمر", boy: "عمر", girl: "سلمى", seller: "أبو فادي", teacher: "الأستاذة رنا" };
export const EN_NAMES_C: Record<Who, string> = { dad: "Dad", mom: "Mum", boy: "Omar", girl: "Salma", seller: "Abu Fadi", teacher: "Ms Rana" };
export const nameOf = (who: Who, crew?: Crew) => (crew === "b" ? NAMES_B : crew === "c" ? NAMES_C : NAMES)[who];
/** height on the set (set units, the sets are 1600 × 900) */
export const HEIGHT: Record<Who, number> = { dad: 360, mom: 335, boy: 245, girl: 232, seller: 350, teacher: 338 };
const HEIGHT_C: Record<Who, number> = { dad: 362, mom: 336, boy: 318, girl: 304, seller: 350, teacher: 336 };
export const heightOf = (who: Who, crew?: Crew) => (crew === "c" ? HEIGHT_C : HEIGHT)[who];

type Look = { adult: boolean; skin: string; skinD: string; hair: string; top: string; top2: string; legs: string; shoe: string; hijab?: string; beard?: boolean; dress?: boolean; pony?: boolean; apron?: string;
  glasses?: boolean; mustache?: boolean; cap?: string; curly?: boolean; braids?: string; tie?: string; band?: string;
  teen?: boolean; hood?: string };
const LOOK: Record<Who, Look> = {
  dad: { adult: true, skin: "#e9b48c", skinD: "#c98d66", hair: "#1e1611", top: "#8fb8de", top2: "#6f9cc7", legs: "#3b4252", shoe: "#2a211c", beard: true },
  mom: { adult: true, skin: "#f0c4a0", skinD: "#d4a07c", hair: "#2b1d12", top: "#2f7f7a", top2: "#256864", legs: "#2f7f7a", shoe: "#3a2a24", hijab: "#7a3550", dress: true },
  boy: { adult: false, skin: "#f2c6a0", skinD: "#d9a27a", hair: "#2b1d12", top: "#2f8f6a", top2: "#24735a", legs: "#2f4a7a", shoe: "#1f2937" },
  girl: { adult: false, skin: "#f5cba8", skinD: "#dba680", hair: "#5a3420", top: "#e86a92", top2: "#c9527a", legs: "#f3e7ef", shoe: "#7a2f4f", dress: true, pony: true },
  teacher: { adult: true, skin: "#efc29c", skinD: "#cf9b76", hair: "#2b1d12", top: "#3b5b8c", top2: "#2f4a74", legs: "#3b5b8c", shoe: "#2a211c", hijab: "#e6ddd0", dress: true },
  seller: { adult: true, skin: "#d9a57e", skinD: "#b9845e", hair: "#3a3a3a", top: "#f4f1ea", top2: "#d9d3c6", legs: "#4a4f5a", shoe: "#2a211c", beard: true, apron: "#b5532f" },
};

const LOOK_B: Record<Who, Look> = {
  dad: { adult: true, skin: "#d9a27a", skinD: "#b98260", hair: "#3b3b3b", top: "#c8693a", top2: "#a4542c", legs: "#2e3b2f", shoe: "#2a211c", mustache: true, glasses: true },
  mom: { adult: true, skin: "#e9b995", skinD: "#cc9a76", hair: "#2b1d12", top: "#d9a33f", top2: "#b9862c", legs: "#d9a33f", shoe: "#5a3a24", hijab: "#2f5d8a", dress: true },
  boy: { adult: false, skin: "#e2ae86", skinD: "#c48e68", hair: "#17110c", top: "#1f9bd1", top2: "#1880ab", legs: "#4b5563", shoe: "#b91c1c", curly: true, glasses: true },
  girl: { adult: false, skin: "#f0c3a0", skinD: "#d6a07c", hair: "#2a1a10", top: "#7b5cd6", top2: "#6247b8", legs: "#efe7ff", shoe: "#3b2a6e", dress: true, braids: "#ff6fa5", band: "#ff6fa5" },
  teacher: { adult: true, skin: "#e3ae86", skinD: "#c48f69", hair: "#241a14", top: "#f3f5f7", top2: "#d6dbe1", legs: "#3a3f4b", shoe: "#1f1a17", glasses: true, mustache: true, tie: "#2c5aa0" },
  seller: { adult: true, skin: "#cf9a72", skinD: "#ad7b55", hair: "#5a5a5a", top: "#e9e4d8", top2: "#cfc8b8", legs: "#3f4652", shoe: "#2a211c", mustache: true, cap: "#2f7f4f", apron: "#2a6f97" },
};

const LOOK_C: Record<Who, Look> = {
  dad: { adult: true, skin: "#dcaa84", skinD: "#bb8962", hair: "#2a2522", top: "#4b6584", top2: "#3c526b", legs: "#2d3436", shoe: "#1f1a17", beard: true, glasses: true },
  mom: { adult: true, skin: "#eebf9a", skinD: "#d09c78", hair: "#2b1d12", top: "#6c5b7b", top2: "#58496a", legs: "#6c5b7b", shoe: "#2a211c", hijab: "#c06c84", dress: true },
  boy: { adult: true, skin: "#e6b38c", skinD: "#c6916b", hair: "#15100c", top: "#2d3a4a", top2: "#222c39", legs: "#5b6b7f", shoe: "#f1f5f9", teen: true, hood: "#3f5168" },
  girl: { adult: true, skin: "#f1c6a2", skinD: "#d6a27e", hair: "#2a1a10", top: "#1f4e5f", top2: "#173d4b", legs: "#1f4e5f", shoe: "#1f2937", hijab: "#e9e2d0", dress: true, teen: true },
  teacher: { adult: true, skin: "#e9b896", skinD: "#cb9674", hair: "#241a14", top: "#f4f1ea", top2: "#d9d3c6", legs: "#33415c", shoe: "#1f1a17", hijab: "#33415c", dress: true, glasses: true },
  seller: { adult: true, skin: "#d4a07a", skinD: "#b27f59", hair: "#6b6b6b", top: "#e9e4d8", top2: "#cfc8b8", legs: "#3f4652", shoe: "#2a211c", beard: true, apron: "#8c5a3c" },
};

const deg = (d: number) => d;
/** arm angles (degrees, 0 = hanging down, negative = raised forward) for the near and far arm */
function arms(pose: Pose, t: number, talking: boolean): [number, number] {
  const s = Math.sin(t * 1.6) * 4, g = talking ? Math.sin(t * 3.1) * 8 : 0;
  switch (pose) {
    case "point": return [deg(-78 + Math.sin(t * 2) * 3), 6 + s];
    case "wave": return [deg(-150 + Math.sin(t * 7) * 18), 5 + s];
    case "think": return [deg(-128), 8 + s];
    case "cheer": return [deg(-160 + Math.sin(t * 6) * 10), deg(-160 + Math.sin(t * 6) * 10)];
    case "hold": return [-40, -40];
    default: return [6 + s + g, -6 - s];
  }
}

export function Person({ who, x, y, pose = "idle", flip = false, talking = false, t, scale = 1, crew }: { who: Who; x: number; y: number; pose?: Pose; flip?: boolean; talking?: boolean; t: number; scale?: number; crew?: Crew }) {
  const L = (crew === "b" ? LOOK_B : crew === "c" ? LOOK_C : LOOK)[who];
  const k = (heightOf(who, crew) / 200) * scale;
  const ph = (x * 0.013) % 6.28;                       // each person breathes on their own beat
  const breathe = 1 + Math.sin(t * 2.2 + ph) * 0.012;
  const blink = (t + ph) % 3.7 < 0.13 ? 0.12 : 1;
  const mouth = talking ? 1.5 + Math.abs(Math.sin(t * 13 + ph)) * 4.5 : 0;
  const [aN, aF] = arms(pose, t + ph, talking);
  const hop = pose === "cheer" ? Math.abs(Math.sin(t * 5)) * -10 : 0;
  const tilt = pose === "think" ? -6 : talking ? Math.sin(t * 2.4) * 2.5 : 0;
  // proportions: grown-ups have a smaller head and longer body
  const A = L.adult;
  const T = !!L.teen;                                 // a teenager: grown-up body, a slightly bigger head
  const hy = A ? (T ? 29 : 27) : 38, hr = A ? (T ? 21 : 19) : 25;          // head centre y, radius
  const sy = A ? 54 : 70, wy = A ? 118 : 124;         // shoulder line, waist line
  const shW = A ? 26 : 21;                             // half shoulder width
  const armL = A ? 62 : 46;
  const id = `p-${crew ?? "a"}-${who}`;
  return (
    <g transform={`translate(${x} ${y + hop}) scale(${flip ? -k : k} ${k})`}>
      <g transform="translate(-50 -200)">
        <defs>
          <linearGradient id={`${id}-sh`} x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".2" /><stop offset=".55" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".22" /></linearGradient>
          <radialGradient id={`${id}-face`} cx=".4" cy=".35" r=".75"><stop offset="0" stopColor="#fff2e4" stopOpacity=".55" /><stop offset=".6" stopColor={L.skin} stopOpacity="0" /><stop offset="1" stopColor={L.skinD} stopOpacity=".55" /></radialGradient>
        </defs>
        <ellipse cx="50" cy="197" rx={A ? 34 : 30} ry="5.5" fill="#000" opacity=".22" />
        {/* far arm (behind the body) */}
        <g transform={`rotate(${aF} ${50 + shW - 4} ${sy + 6})`}>
          <rect x={50 + shW - 10} y={sy} width="12" height={armL} rx="6" fill={L.top2} />
          <circle cx={50 + shW - 4} cy={sy + armL + 2} r="6.5" fill={L.skinD} />
        </g>
        {/* legs */}
        {L.dress && L.adult ? (
          <g>
            <path d={`M${50 - shW + 2} ${sy + 4} Q50 ${sy - 4} ${50 + shW - 2} ${sy + 4} L${50 + shW + 12} 188 Q50 194 ${50 - shW - 12} 188 Z`} fill={L.top} />
            <path d={`M${50 - shW + 2} ${sy + 4} Q50 ${sy - 4} ${50 + shW - 2} ${sy + 4} L${50 + shW + 12} 188 Q50 194 ${50 - shW - 12} 188 Z`} fill={`url(#${id}-sh)`} />
            <path d={`M50 ${sy + 2} V186`} stroke={L.top2} strokeWidth="2" opacity=".6" />
            <ellipse cx="40" cy="192" rx="9" ry="4.5" fill={L.shoe} /><ellipse cx="60" cy="192" rx="9" ry="4.5" fill={L.shoe} />
          </g>
        ) : (
          <g>
            <rect x="37" y={wy - 4} width="12.5" height={190 - wy} rx="6" fill={L.legs} />
            <rect x="50.5" y={wy - 4} width="12.5" height={190 - wy} rx="6" fill={L.legs} />
            <path d="M35 187 h17 q4 0 4 5 v3 h-23 v-4 q0 -4 2 -4z" fill={L.shoe} /><path d="M49 187 h17 q4 0 4 5 v3 h-23 v-4 q0 -4 2 -4z" fill={L.shoe} />
          </g>
        )}
        {/* body */}
        <g transform={`translate(50 ${wy}) scale(1 ${breathe}) translate(-50 ${-wy})`}>
          {!(L.dress && L.adult) && (
            <>
              <path d={`M${50 - shW} ${sy + 6} q${shW} -12 ${shW * 2} 0 l${L.dress ? 12 : 5} ${wy - sy + (L.dress ? 26 : 2)} h${-(shW * 2 + (L.dress ? 24 : 10))}z`} fill={L.top} />
              <path d={`M${50 - shW} ${sy + 6} q${shW} -12 ${shW * 2} 0 l${L.dress ? 12 : 5} ${wy - sy + (L.dress ? 26 : 2)} h${-(shW * 2 + (L.dress ? 24 : 10))}z`} fill={`url(#${id}-sh)`} />
            </>
          )}
          {L.apron && <path d={`M${50 - shW + 8} ${sy + 18} h${shW * 2 - 16} l4 ${wy - sy + 30} h${-(shW * 2 - 8)}z`} fill={L.apron} opacity=".95" />}
          {who === "dad" && crew !== "b" && <path d={`M50 ${sy - 2} V${wy}`} stroke="#5d86ad" strokeWidth="1.6" strokeDasharray="1 7" />}
          {!L.hijab && <path d={`M${50 - 8} ${sy - 4} l8 9 l8 -9`} fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="3" />}
          {L.hood && <path d={`M${50 - 15} ${sy - 2} q15 14 30 0 q-2 10 -15 12 q-13 -2 -15 -12z`} fill={L.hood} />}
          {L.hood && <><path d={`M46 ${sy + 8} v18 M54 ${sy + 8} v18`} stroke="#e2e8f0" strokeWidth="1.8" strokeLinecap="round" /><rect x={50 - shW + 8} y={wy - 22} width={shW * 2 - 16} height="14" rx="5" fill={L.top2} /></>}
          {L.tie && <path d={`M47 ${sy + 4} h6 l3 ${(wy - sy) * 0.62} l-6 7 l-6 -7z`} fill={L.tie} />}
        </g>
        {/* neck + head */}
        {!L.hijab && <rect x="44" y={hy + hr - 6} width="12" height={sy - hy - hr + 10} rx="4" fill={L.skinD} />}
        <g transform={`rotate(${tilt} 50 ${hy + hr})`}>
          {L.hijab && (
            <>
              <path d={`M${50 - hr - 9} ${hy + 2} q0 ${-hr - 12} ${hr + 9} ${-hr - 12} q${hr + 9} 0 ${hr + 9} ${hr + 12} q2 ${hr + 4} 14 ${hr + 22} q-23 14 -46 0 q12 -18 14 ${-hr - 22}z`} fill={L.hijab} />
              <path d={`M${50 - hr - 9} ${hy + 2} q-4 ${hr + 14} -12 ${hr + 24} q35 18 66 0 q-8 -10 -12 ${-hr - 24}`} fill={L.hijab} opacity=".92" />
            </>
          )}
          {L.braids && [-1, 1].map((sd) => (
            <g key={sd}>
              {[0, 1, 2, 3].map((j) => <ellipse key={j} cx={50 + sd * (hr - 1) + sd * j * 0.6} cy={hy + 4 + j * 9} rx="5.2" ry="6" fill={L.hair} />)}
              <circle cx={50 + sd * (hr + 1)} cy={hy + 40} r="3.6" fill={L.braids} />
            </g>
          ))}
          <circle cx="50" cy={hy} r={hr} fill={L.skin} />
          <circle cx="50" cy={hy} r={hr} fill={`url(#${id}-face)`} />
          {!L.hijab && <><ellipse cx={50 - hr} cy={hy + 2} rx="3.6" ry="5.4" fill={L.skinD} /><ellipse cx={50 + hr} cy={hy + 2} rx="3.6" ry="5.4" fill={L.skinD} /></>}
          {/* hair */}
          {L.hijab ? (
            <path d={`M${50 - hr + 1} ${hy - 2} q${hr - 1} ${-hr + 2} ${hr * 2 - 2} 0 q-2 ${-hr + 6} ${-hr + 1} ${-hr + 4} q${-hr + 3} 0 ${-hr + 1} ${hr - 4}z`} fill={L.hijab} />
          ) : L.curly ? (
            <g fill={L.hair}>{[-0.95, -0.6, -0.2, 0.2, 0.6, 0.95].map((a, j) => <circle key={j} cx={50 + Math.sin(a) * hr * 0.92} cy={hy - Math.cos(a) * hr * 0.88 + 2} r={hr * 0.36} />)}</g>
          ) : (
            <path d={`M${50 - hr} ${hy - 2} q2 ${-hr - 2} ${hr + 2} ${-hr - 1} q${hr - 2} 0 ${hr - 1} ${hr - 4} q-6 -8 ${-hr + 4} -8 q-8 5 -16 3 q-5 3 ${-hr / 2 + 2} 9z`} fill={L.hair} />
          )}
          {L.band && <path d={`M${50 - hr + 2} ${hy - hr * 0.45} q${hr - 2} ${-hr * 0.75} ${hr * 2 - 4} 0`} fill="none" stroke={L.band} strokeWidth="4.5" strokeLinecap="round" />}
          {L.cap && (
            <g>
              <path d={`M${50 - hr - 1} ${hy - 4} q0 ${-hr - 6} ${hr + 1} ${-hr - 6} q${hr + 1} 0 ${hr + 1} ${hr + 6}z`} fill={L.cap} />
              <path d={`M${50 - hr - 14} ${hy - 4} h${hr + 14} v4 h${-hr - 12} q-4 0 -2 -4z`} fill={L.cap} opacity=".85" />
            </g>
          )}
          {L.pony && (
            <>
              <path d={`M${50 + hr - 4} ${hy - 10} q18 2 16 24 q-2 18 -10 22 q4 -16 -8 -30z`} fill={L.hair} />
              <circle cx={50 + hr - 2} cy={hy - 12} r="5" fill="#ffd23f" stroke="#e0a800" strokeWidth="1.2" />
            </>
          )}
          {/* eyes, brows */}
          <g transform={`translate(0 ${hy}) scale(1 ${blink}) translate(0 ${-hy})`}>
            <ellipse cx={50 - hr * 0.36} cy={hy + 1} rx={A ? 2.4 : 3.2} ry={A ? 3 : 4} fill="#1d1d1d" />
            <ellipse cx={50 + hr * 0.36} cy={hy + 1} rx={A ? 2.4 : 3.2} ry={A ? 3 : 4} fill="#1d1d1d" />
            <circle cx={50 - hr * 0.36 + 0.9} cy={hy - 0.4} r="1" fill="#fff" /><circle cx={50 + hr * 0.36 + 0.9} cy={hy - 0.4} r="1" fill="#fff" />
          </g>
          <path d={`M${50 - hr * 0.55} ${hy - hr * 0.3} q${hr * 0.2} -3 ${hr * 0.38} 0 M${50 + hr * 0.17} ${hy - hr * 0.3} q${hr * 0.2} -3 ${hr * 0.38} 0`} stroke={L.hair} strokeWidth={A ? 2.2 : 2} fill="none" strokeLinecap="round"
            transform={pose === "think" ? `translate(0 -2)` : undefined} />
          {!A && <><ellipse cx={50 - hr * 0.62} cy={hy + hr * 0.42} rx="4.5" ry="2.6" fill="#ff8a8a" opacity=".45" /><ellipse cx={50 + hr * 0.62} cy={hy + hr * 0.42} rx="4.5" ry="2.6" fill="#ff8a8a" opacity=".45" /></>}
          {/* nose */}
          <path d={`M50 ${hy + 2} q-2 ${hr * 0.25} 1 ${hr * 0.3}`} stroke={L.skinD} strokeWidth="1.6" fill="none" strokeLinecap="round" />
          {L.glasses && (
            <g fill="none" stroke="#2b2b2b" strokeWidth="1.8">
              <circle cx={50 - hr * 0.36} cy={hy + 1} r={A ? 5.6 : 6.6} /><circle cx={50 + hr * 0.36} cy={hy + 1} r={A ? 5.6 : 6.6} />
              <path d={`M${50 - hr * 0.36 + (A ? 5.6 : 6.6)} ${hy} h${hr * 0.72 - (A ? 11.2 : 13.2)}`} />
            </g>
          )}
          {L.mustache && !L.beard && <path d={`M${50 - 8} ${hy + hr * 0.47} q8 -5 16 0 q-8 3 -16 0z`} fill={L.hair} />}
          {/* beard and mustache */}
          {L.beard && <path d={`M${50 - hr + 2} ${hy + 2} q2 ${hr + 2} ${hr - 2} ${hr + 2} q${hr - 4} 0 ${hr - 2} ${-hr - 2} q-3 ${hr * 0.6} -6 ${hr * 0.6} q${-hr + 8} 6 ${-hr * 2 + 16} 0 q-3 0 -6 ${-hr * 0.6}z`} fill={L.hair} opacity=".88" />}
          {L.beard && <path d={`M${50 - 7} ${hy + hr * 0.48} q7 -4 14 0`} stroke={L.hair} strokeWidth="3.2" fill="none" strokeLinecap="round" />}
          {/* mouth */}
          {mouth > 0 ? (
            <ellipse cx="50" cy={hy + hr * 0.62} rx={A ? 4.5 : 5.5} ry={mouth / 2 + 0.6} fill="#7a2a22" />
          ) : pose === "cheer" ? (
            <path d={`M${50 - 7} ${hy + hr * 0.52} q7 9 14 0z`} fill="#9b3b2b" />
          ) : (
            <path d={pose === "think" ? `M${50 - 4} ${hy + hr * 0.62} q4 -1.5 8 0` : `M${50 - 6} ${hy + hr * 0.56} q6 5 12 0`} fill="none" stroke="#9b3b2b" strokeWidth="2.2" strokeLinecap="round" />
          )}
        </g>
        {/* near arm (in front) */}
        <g transform={`rotate(${-aN} ${50 - shW + 4} ${sy + 6})`}>
          <rect x={50 - shW - 2} y={sy} width="12" height={armL} rx="6" fill={L.hijab ? L.top : L.top} />
          <rect x={50 - shW - 2} y={sy} width="12" height={armL} rx="6" fill={`url(#${id}-sh)`} />
          <circle cx={50 - shW + 4} cy={sy + armL + 2} r="6.5" fill={L.skin} />
          {pose === "point" && <rect x={50 - shW + 2} y={sy + armL + 4} width="4" height="9" rx="2" fill={L.skin} />}
        </g>
      </g>
    </g>
  );
}
