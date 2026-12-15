"use client";
/* Sets for «من حياتنا العملية» films, drawn in code at 1600 × 900 with soft light and depth.
 * Every set says where its floor is, so the cast stands on it. Moving sets (the desert road, the dashboard) take the
 * film clock t. Props are teaching objects filmed in the story, like the car's odometer whose drums really roll. */
import type { ReactNode } from "react";
import { Person, type Crew, type Who } from "./People";

import { Studio } from "./DocInsert";
export type SetName = "street" | "road" | "dash" | "home" | "class" | "park" | "shop" | "studio";
export const FLOOR: Record<SetName, number> = { street: 790, road: 700, dash: 900, home: 830, class: 830, park: 800, shop: 830, studio: 830 };

/* ---------------------------------------------------------------- an Amman street in the morning */
function Building({ x, w, h, tone, floors, t }: { x: number; w: number; h: number; tone: string; floors: number; t: number }) {
  const top = 760 - h, fh = (h - 40) / floors, cols = Math.max(2, Math.round(w / 110));
  const out: ReactNode[] = [];
  for (let f = 0; f < floors; f++) for (let c = 0; c < cols; c++) {
    const wx = x + 22 + (c * (w - 44)) / cols, wy = top + 30 + f * fh, ww = (w - 44) / cols - 26;
    out.push(<g key={`${f}-${c}`}>
      <rect x={wx} y={wy} width={ww} height={fh * 0.55} rx="3" fill="#355a7a" />
      <rect x={wx} y={wy} width={ww} height={fh * 0.55} rx="3" fill="url(#lf-glass)" />
      <rect x={wx - 4} y={wy + fh * 0.55} width={ww + 8} height="7" rx="2" fill="#cbbd9e" />
      {(f + c) % 3 === 0 && <rect x={wx + ww - 30} y={wy + fh * 0.55 + 10} width="34" height="20" rx="3" fill="#eef0f2" stroke="#b8bcc2" />}
    </g>);
  }
  return (
    <g>
      <rect x={x} y={top} width={w} height={h} fill={tone} />
      <rect x={x} y={top} width={w} height={h} fill="url(#lf-stone)" opacity=".55" />
      <rect x={x} y={top} width={w} height={h} fill="url(#lf-side)" />
      {out}
      {/* roof: water tanks and a satellite dish, as on every Amman roof */}
      <rect x={x + 20} y={top - 34} width="46" height="34" rx="6" fill="#e9eef2" stroke="#b6bfc8" />
      <rect x={x + 76} y={top - 30} width="40" height="30" rx="6" fill="#dfe6ec" stroke="#b6bfc8" />
      <ellipse cx={x + w - 50} cy={top - 22} rx="20" ry="13" fill="#f4f6f8" stroke="#aab3bc" transform={`rotate(-25 ${x + w - 50} ${top - 22})`} />
      <rect x={x - 6} y={top - 6} width={w + 12} height="10" fill="#d8ccb0" />
      <g opacity=".5"><rect x={x + w * 0.4} y={top - 80 + Math.sin(t) * 2} width="2" height="46" fill="#777" /></g>
    </g>
  );
}

export function FamilyCar({ x, y, t, moving, riders = [], s = 1 }: { x: number; y: number; t: number; moving?: boolean; riders?: { who: Who; seat: 0 | 1 | 2; talking?: boolean; crew?: Crew }[]; s?: number }) {
  const spin = moving ? (t * 720) % 360 : 0, bob = moving ? Math.sin(t * 9) * 2 : 0;
  const seatX = [-150, 40, 140];
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <ellipse cx="0" cy="6" rx="340" ry="20" fill="#000" opacity=".25" />
      <defs>
        <clipPath id="lf-win"><path d="M-205 -175 L-140 -262 H95 L190 -175 Z" /></clipPath>
        <linearGradient id="lf-paint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2f4f7" /><stop offset=".45" stopColor="#d7dde5" /><stop offset="1" stopColor="#9aa6b5" /></linearGradient>
      </defs>
      {/* riders behind the glass */}
      <rect x="-205" y="-262" width="395" height="90" fill="#3d5a73" />
      <g clipPath="url(#lf-win)">
        <rect x="-205" y="-262" width="395" height="90" fill="#5d7f9b" />
        {riders.map((r, i) => <Person key={i} who={r.who} x={seatX[r.seat]} y={r.who === "dad" || r.who === "mom" ? 30 : -48} t={t} talking={r.talking} scale={0.78} crew={r.crew} />)}
        <path d="M-205 -175 L-140 -262 H95 L190 -175 Z" fill="url(#lf-glass)" opacity=".55" />
        <path d="M-150 -250 L-60 -250 L-130 -180 Z" fill="#fff" opacity=".18" />
      </g>
      {/* body */}
      <path d="M-330 -70 q0 -60 40 -95 L-215 -182 L-150 -270 H105 L205 -180 L300 -160 q38 8 40 60 V-40 q0 20 -20 20 H-310 q-20 0 -20 -20z M-205 -175 L-140 -262 H95 L190 -175 Z" fillRule="evenodd" fill="url(#lf-paint)" stroke="#7d8896" strokeWidth="3" />
      <path d="M-215 -182 L-150 -270 H105 L205 -180 Z" fill="none" stroke="#2c3640" strokeWidth="9" strokeLinejoin="round" />
      <path d="M-40 -270 V-180" stroke="#2c3640" strokeWidth="10" />
      <path d="M-320 -110 H330" stroke="#fff" strokeOpacity=".6" strokeWidth="3" />
      <path d="M-40 -175 V-40 M70 -175 V-40" stroke="#8a95a3" strokeWidth="2.5" />
      <rect x="-20" y="-140" width="34" height="8" rx="4" fill="#8a95a3" /><rect x="88" y="-140" width="34" height="8" rx="4" fill="#8a95a3" />
      <path d="M-330 -90 h26 v26 h-30z" fill="#ffe8a3" /><path d="M322 -130 h16 v34 h-14z" fill="#e0453a" />
      {/* Jordanian plate */}
      <rect x="-338" y="-62" width="12" height="40" rx="2" fill="#fff" stroke="#333" />
      {[-210, 200].map((wx, i) => (
        <g key={i} transform={`translate(${wx} -30)`}>
          <circle r="62" fill="#1d2228" /><circle r="38" fill="#b9c2cc" />
          <g transform={`rotate(${spin})`}>{[0, 72, 144, 216, 288].map((a) => <rect key={a} x="-4" y="-36" width="8" height="30" rx="3" fill="#8a949f" transform={`rotate(${a})`} />)}</g>
          <circle r="9" fill="#5d6670" />
        </g>
      ))}
    </g>
  );
}

function Street({ t }: { t: number }) {
  return (
    <g>
      <rect width="1600" height="900" fill="url(#lf-morning)" />
      <circle cx="1320" cy="150" r="70" fill="#fff5cf" opacity=".9" /><circle cx="1320" cy="150" r="140" fill="#fff5cf" opacity=".18" />
      <path d="M0 520 Q200 430 420 500 T860 470 T1300 490 T1600 470 V700 H0z" fill="#c9b89a" opacity=".55" />
      <Building x={-20} w={360} h={470} tone="#e6d8bb" floors={4} t={t} />
      <Building x={360} w={300} h={380} tone="#dccaa6" floors={3} t={t} />
      <Building x={1080} w={330} h={440} tone="#e9dcc2" floors={4} t={t} />
      <Building x={1420} w={260} h={360} tone="#dfcfae" floors={3} t={t} />
      {/* the family's own house with its door */}
      <g>
        <rect x="680" y="380" width="380" height="380" fill="#efe3c8" /><rect x="680" y="380" width="380" height="380" fill="url(#lf-stone)" opacity=".55" />
        <rect x="815" y="560" width="110" height="200" rx="6" fill="#6b4a32" /><circle cx="905" cy="665" r="6" fill="#e6c36a" />
        <path d="M800 560 h140 l-14 -26 h-112z" fill="#7b8a5a" />
        <rect x="710" y="420" width="90" height="90" rx="4" fill="#355a7a" /><rect x="940" y="420" width="90" height="90" rx="4" fill="#355a7a" />
        <rect x="710" y="420" width="90" height="90" fill="url(#lf-glass)" /><rect x="940" y="420" width="90" height="90" fill="url(#lf-glass)" />
        <path d="M700 470 q-20 -40 10 -70 q30 40 -10 70" fill="#6aa84f" /><path d="M1045 520 q30 -50 0 -90 q-30 40 0 90" fill="#cf3d6e" opacity=".85" />
      </g>
      {/* olive tree */}
      <g transform={`translate(240 760) rotate(${Math.sin(t * 0.9) * 1.2})`}>
        <path d="M-10 0 q-6 -90 6 -170 q12 80 14 170z" fill="#6b4a32" />
        {[[-60, -200, 80], [30, -230, 90], [-10, -280, 70], [70, -180, 60], [-80, -150, 55]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? "#7c9a62" : "#6a8a52"} opacity=".95" />)}
      </g>
      <rect y="760" width="1600" height="40" fill="#cfc6b6" /><rect y="796" width="1600" height="8" fill="#9b9385" />
      <rect y="804" width="1600" height="96" fill="#55595f" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 200 + 30} y="878" width="110" height="9" rx="4" fill="#e8e2d2" />)}
      <FamilyCar x={1330} y={862} t={t} s={0.62} />
    </g>
  );
}

/* ---------------------------------------------------------------- the Desert Highway to Aqaba */
function Road({ t, riders, sign }: { t: number; riders?: { who: Who; seat: 0 | 1 | 2; talking?: boolean; crew?: Crew }[]; sign?: string }) {
  const far = (t * 18) % 1600, mid = (t * 90) % 1600, near = (t * 900) % 400;
  const signX = sign ? 1900 - ((t * 260) % 2600) : -999;
  // a sign may have two lines ("أم الدامي\n1854 m"); its board grows to fit the longest line
  const signL = (sign ?? "").split("\n"), signW = Math.max(160, Math.max(...signL.map((l) => l.length)) * 21 + 44);
  return (
    <g>
      <rect width="1600" height="900" fill="url(#lf-desert-sky)" />
      <circle cx="320" cy="170" r="80" fill="#fff6d6" /><circle cx="320" cy="170" r="170" fill="#fff6d6" opacity=".2" />
      {[0, 1600].map((o) => (
        <g key={o} transform={`translate(${far - o} 0)`}>
          <path d="M0 470 L120 360 L220 420 L360 300 L520 430 L640 350 L820 440 L980 330 L1120 420 L1260 340 L1440 450 L1600 380 V560 H0z" fill="#c7967a" />
          <path d="M0 470 L120 360 L220 420 L360 300 L520 430 L640 350 L820 440 L980 330 L1120 420 L1260 340 L1440 450 L1600 380 V560 H0z" fill="url(#lf-haze)" />
        </g>
      ))}
      {[0, 1600].map((o) => (
        <g key={o} transform={`translate(${mid - o} 0)`}>
          <path d="M0 560 Q200 500 420 545 T860 530 T1280 550 T1600 540 V700 H0z" fill="#e2bb86" />
          {[150, 610, 1180].map((bx) => <g key={bx} transform={`translate(${bx} 548)`}><circle r="16" fill="#8c9a5b" /><circle cx="18" cy="4" r="12" fill="#7d8b4f" /></g>)}
        </g>
      ))}
      {sign && (
        <g transform={`translate(${signX} 600)`}>
          <rect x="-6" y="0" width="12" height="110" fill="#8a8f96" /><rect x="64" y="0" width="12" height="110" fill="#8a8f96" />
          <rect x={40 - signW / 2} y={-30 - signL.length * 48} width={signW} height={signL.length * 48 + 36} rx="10" fill="#1f6b3a" stroke="#fff" strokeWidth="5" />
          {signL.map((l, i) => (
            <text key={i} x="40" y={-36 - (signL.length - 1 - i) * 48} fill="#fff" fontSize="38" fontWeight="800" textAnchor="middle"
              style={{ fontFamily: "inherit", direction: /[\u0600-\u06FF]/.test(l) ? "rtl" : "ltr", unicodeBidi: "isolate" }}>{l}</text>
          ))}
        </g>
      )}
      <rect y="690" width="1600" height="210" fill="#4e5257" />
      <rect y="690" width="1600" height="10" fill="#d8c9a8" />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={i * 400 - near + 400 - 400} y="790" width="200" height="12" rx="5" fill="#f1e7cf" />)}
      <FamilyCar x={800} y={770} t={t} moving riders={riders} />
      {/* speed lines */}
      {[0, 1, 2].map((i) => <rect key={i} x={1180 + ((t * 1400 + i * 180) % 420)} y={640 + i * 34} width="90" height="3" rx="2" fill="#fff" opacity=".35" />)}
    </g>
  );
}

/* ---------------------------------------------------------------- inside the car: the dashboard */
function Dash({ t, children }: { t: number; children?: ReactNode }) {
  const lane = (t * 2.4) % 1;
  return (
    <g>
      <rect width="1600" height="900" fill="#1b1f24" />
      {/* through the windscreen: the road runs to the horizon */}
      <path d="M0 0 H1600 V330 Q800 380 0 330z" fill="url(#lf-desert-sky)" />
      <path d="M0 260 L250 200 L420 236 L640 180 L900 240 L1180 190 L1400 238 L1600 210 V330 Q800 380 0 330z" fill="#c7967a" />
      <path d="M600 330 L780 228 H820 L1000 330z" fill="#56595e" />
      {[0, 1, 2, 3].map((i) => { const u = (i + lane) / 4, y = 228 + u * u * 110, w = 2 + u * 10, h = 3 + u * 22; return <rect key={i} x={800 - w / 2} y={y} width={w} height={h} fill="#f1e7cf" opacity={0.4 + u * 0.6} />; })}
      <path d="M0 330 Q800 380 1600 330 V900 H0z" fill="url(#lf-dash)" />
      <path d="M0 330 Q800 380 1600 330" stroke="#40464e" strokeWidth="14" fill="none" />
      {/* gauge cluster */}
      <rect x="300" y="420" width="1000" height="420" rx="70" fill="#0f1215" stroke="#3a4048" strokeWidth="6" />
      <g transform="translate(470 610)">
        <circle r="150" fill="#14181c" stroke="#59616b" strokeWidth="6" />
        {Array.from({ length: 13 }, (_, i) => { const a = (-210 + i * 20) * Math.PI / 180; return <line key={i} x1={Math.cos(a) * 128} y1={Math.sin(a) * 128} x2={Math.cos(a) * 146} y2={Math.sin(a) * 146} stroke="#cfd6de" strokeWidth="4" />; })}
        <g transform={`rotate(${-30 + Math.sin(t * 1.3) * 3})`}><rect x="-4" y="-128" width="8" height="130" rx="4" fill="#ff5a3c" /></g>
        <circle r="14" fill="#59616b" />
        <text y="80" fill="#9fb0c0" fontSize="30" textAnchor="middle" style={{ fontFamily: "inherit" }}>km/h</text>
      </g>
      <g transform="translate(1130 610)">
        <circle r="120" fill="#14181c" stroke="#59616b" strokeWidth="6" />
        <g transform="rotate(40)"><rect x="-4" y="-100" width="8" height="102" rx="4" fill="#4fb3ff" /></g>
        <circle r="12" fill="#59616b" />
      </g>
      {children}
      {/* steering wheel (left-hand drive, as in Jordan) */}
      <g transform={`translate(270 960) rotate(${Math.sin(t * 0.8) * 4})`} opacity=".96">
        <circle r="330" fill="none" stroke="#24282d" strokeWidth="60" />
        <circle r="330" fill="none" stroke="#3a4048" strokeWidth="8" />
        <rect x="-300" y="-30" width="600" height="60" rx="30" fill="#24282d" />
      </g>
    </g>
  );
}

/** The car's odometer: six drums that really roll, each carry turning the next drum, labelled by place. */
export function Odometer({ v, x, y, w, labels, hl }: { v: number; x: number; y: number; w: number; labels?: boolean; hl?: number }) {
  const n = 6, cw = w / n, ch = cw * 1.45;
  const PL = ["مئات الألوف", "عشرات الألوف", "آحاد الألوف", "مئات", "عشرات", "آحاد"];
  return (
    <g transform={`translate(${x - w / 2} ${y - ch / 2})`}>
      <defs><clipPath id="lf-odo"><rect x="0" y="0" width={w} height={ch} rx="10" /></clipPath>
        <linearGradient id="lf-drum" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity=".75" /><stop offset=".28" stopColor="#000" stopOpacity="0" /><stop offset=".72" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".75" /></linearGradient></defs>
      <rect x="-18" y="-18" width={w + 36} height={ch + 36} rx="20" fill="#2a2f35" stroke="#7d8793" strokeWidth="5" />
      <g clipPath="url(#lf-odo)">
        {Array.from({ length: n }, (_, i) => {
          const p = n - 1 - i, base = Math.pow(10, p);
          const d = Math.floor(v / base) % 10, lower = v - Math.floor(v / base) * base;
          const pos = p === 0 ? v % 10 : d + Math.max(0, lower - (base - 1));
          const on = hl === undefined || hl === i;
          return (
            <g key={i} transform={`translate(${i * cw} 0)`}>
              <rect width={cw - 4} height={ch} fill={i >= 3 ? "#f6f3ea" : "#f6f3ea"} />
              <g transform={`translate(0 ${-pos * ch})`}>
                {Array.from({ length: 11 }, (_, j) => <text key={j} x={(cw - 4) / 2} y={j * ch + ch * 0.72} fontSize={ch * 0.66} fontWeight="800" textAnchor="middle" fill="#14181c" style={{ fontFamily: "Rubik, sans-serif" }}>{j % 10}</text>)}
              </g>
              <rect width={cw - 4} height={ch} fill="url(#lf-drum)" />
              {!on && <rect width={cw - 4} height={ch} fill="#14181c" opacity=".55" />}
              {i === 2 && <rect x={cw - 4} width="4" height={ch} fill="#ff5a3c" />}
            </g>
          );
        })}
      </g>
      {labels && PL.map((t, i) => {
        const on = hl === undefined || hl === i;
        return (
          <g key={i} transform={`translate(${i * cw + (cw - 4) / 2} ${ch + 46})`} opacity={on ? 1 : 0.4}>
            <rect x={-cw / 2 + 6} y="-24" width={cw - 12} height="58" rx="14" fill={i < 3 ? "#ffb02e" : "#3ec7a6"} />
            <text y="14" fill="#14181c" fontSize={Math.min(26, cw * 0.17)} fontWeight="800" textAnchor="middle" style={{ fontFamily: "inherit" }}>{t}</text>
          </g>
        );
      })}
      {labels && (
        <g>
          <text x={(cw * 3) / 2} y={-40} fill="#ffb02e" fontSize="30" fontWeight="800" textAnchor="middle" style={{ fontFamily: "inherit" }}>دورة الألوف</text>
          <text x={(cw * 9) / 2} y={-40} fill="#3ec7a6" fontSize="30" fontWeight="800" textAnchor="middle" style={{ fontFamily: "inherit" }}>دورة الآحاد</text>
        </g>
      )}
    </g>
  );
}

const WALLS = [["#f4ead6", "#e9dcc0"], ["#e3eef6", "#cfdeea"], ["#f3e6ee", "#e6d3de"], ["#e8f1e1", "#d6e5cb"], ["#f6ecd9", "#eadbbd"]];

/* ---------------------------------------------------------------- a classroom with a smart board */
export function Classroom({ v, t }: { v: number; t: number }) {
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
export function Park({ t }: { t: number }) {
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


/* ---------------------------------------------------------------- a neighbourhood shop (دكّانة) */
export function Shop({ t }: { t: number }) {
  const goods = ["#e76f51", "#2a9d8f", "#e9c46a", "#457b9d", "#f4a261", "#8e7dbe", "#d62828", "#90be6d"];
  return (
    <g>
      <rect width="1600" height="830" fill="#efe2c6" />
      {[0, 1, 2].map((r) => (
        <g key={r} transform={`translate(80 ${150 + r * 170})`}>
          <rect width="760" height="14" y="120" fill="#8a6a48" />
          {Array.from({ length: 14 }, (_, i) => <g key={i}><rect x={12 + i * 53} y={r === 1 ? 40 : 30} width="42" height={r === 1 ? 80 : 90} rx={r === 2 ? 20 : 4} fill={goods[(i + r * 3) % 8]} />
            <rect x={18 + i * 53} y={r === 1 ? 60 : 55} width="30" height="22" rx="3" fill="#fff" opacity=".75" /></g>)}
        </g>
      ))}
      <g transform="translate(980 150)"><rect width="460" height="300" rx="10" fill="#a9d6f0" /><rect width="460" height="300" rx="10" fill="url(#lf-glass)" />
        <rect width="460" height="300" rx="10" fill="none" stroke="#f7f3ea" strokeWidth="14" /><path d="M0 220 Q120 170 240 205 T460 190 V300 H0z" fill="#d8c8a4" /></g>
      {/* fruit crates */}
      {[[960, "#e63946"], [1110, "#f4a261"], [1260, "#90be6d"]].map(([x, c], i) => (
        <g key={i} transform={`translate(${x} 700)`}><rect width="130" height="70" fill="#b08050" />{Array.from({ length: 6 }, (_, j) => <circle key={j} cx={20 + (j % 3) * 45} cy={j < 3 ? 8 : -12} r="20" fill={c as string} />)}</g>
      ))}
      {/* the counter with a scale */}
      <rect x="1180" y="560" width="400" height="270" fill="#9a6b42" /><rect x="1170" y="548" width="420" height="20" rx="6" fill="#7a5232" />
      <g transform="translate(1330 548)"><rect x="-50" y="-26" width="100" height="26" rx="6" fill="#dfe3e7" /><rect x="-60" y="-34" width="120" height="10" rx="5" fill="#b8c0c8" />
        <rect x="-30" y="-20" width="60" height="16" rx="3" fill="#1d2b2a" /><text x="0" y="-8" fill="#6cf08a" fontSize="14" textAnchor="middle">{(Math.floor(t) % 10) / 10 + 1}</text></g>
      <rect y="830" width="1600" height="70" fill="#cbbfa8" />
    </g>
  );
}

/* ---------------------------------------------------------------- the living room in the evening */
function Home({ t }: { t: number }) {
  return (
    <g>
      <rect width="1600" height="800" fill="url(#lf-wall)" />
      <rect y="560" width="1600" height="240" fill="#e8d6b8" opacity=".55" />
      <rect y="556" width="1600" height="8" fill="#c9b08a" />
      {/* window onto Amman at dusk: hills full of lights */}
      <g transform="translate(1040 150)">
        <rect width="440" height="330" rx="10" fill="url(#lf-dusk)" />
        <path d="M0 230 Q110 170 220 210 T440 190 V330 H0z" fill="#2e3350" />
        {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 97) % 440} cy={240 + ((i * 53) % 80)} r="2.6" fill="#ffd98a" opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 1.5 + i))} />)}
        <rect width="440" height="330" rx="10" fill="none" stroke="#f4efe6" strokeWidth="18" /><rect x="214" width="12" height="330" fill="#f4efe6" />
        <path d="M-50 -20 q40 180 0 380 h70 q-30 -190 0 -380z" fill="#b2485a" /><path d="M490 -20 q-40 180 0 380 h-70 q30 -190 0 -380z" fill="#b2485a" />
      </g>
      {/* framed calligraphy-like ornament (no text) and a lamp */}
      <g transform="translate(330 170)"><rect width="230" height="150" rx="6" fill="#7a5a3a" /><rect x="14" y="14" width="202" height="122" fill="#f6efe0" />
        <circle cx="115" cy="75" r="44" fill="none" stroke="#1f7a4d" strokeWidth="6" /><path d="M71 75 h88 M115 31 v88" stroke="#ffb02e" strokeWidth="5" /></g>
      <g transform="translate(150 800)"><rect x="-6" y="-330" width="12" height="330" fill="#6a5640" /><path d="M-70 -330 h140 l-30 -90 h-80z" fill="#f6e4b8" /><ellipse cx="0" cy="-330" rx="140" ry="60" fill="#ffe6a8" opacity=".25" /></g>
      {/* floor, rug, sofa, coffee table */}
      <rect y="800" width="1600" height="100" fill="url(#lf-floor)" />
      <ellipse cx="800" cy="840" rx="620" ry="52" fill="#a8423a" /><ellipse cx="800" cy="840" rx="560" ry="40" fill="none" stroke="#e9c46a" strokeWidth="6" />
      <g transform="translate(340 800)">
        <rect x="0" y="-210" width="620" height="140" rx="40" fill="#356b7a" />
        <rect x="-30" y="-120" width="680" height="110" rx="34" fill="#3f7d8e" />
        <rect x="-50" y="-170" width="70" height="170" rx="30" fill="#2f5f6c" /><rect x="600" y="-170" width="70" height="170" rx="30" fill="#2f5f6c" />
        <rect x="60" y="-185" width="110" height="80" rx="20" fill="#e9c46a" /><rect x="450" y="-185" width="110" height="80" rx="20" fill="#e76f51" />
      </g>
    </g>
  );
}

export function SetDefs() {
  return (
    <defs>
      <linearGradient id="lf-morning" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fc9f2" /><stop offset=".7" stopColor="#d9eefa" /><stop offset="1" stopColor="#f4ead8" /></linearGradient>
      <linearGradient id="lf-desert-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fb2e8" /><stop offset=".75" stopColor="#cfe6f5" /><stop offset="1" stopColor="#f6dfc0" /></linearGradient>
      <linearGradient id="lf-haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfe8f2" stopOpacity=".55" /><stop offset="1" stopColor="#dfe8f2" stopOpacity="0" /></linearGradient>
      <linearGradient id="lf-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".45" /><stop offset=".4" stopColor="#fff" stopOpacity=".05" /><stop offset="1" stopColor="#fff" stopOpacity=".2" /></linearGradient>
      <linearGradient id="lf-side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset=".85" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".18" /></linearGradient>
      <pattern id="lf-stone" width="60" height="30" patternUnits="userSpaceOnUse"><path d="M0 29.5 H60 M30 0 V15 M0 15 H60 M0 0 V15" stroke="#b9a684" strokeWidth="1.4" fill="none" /></pattern>
      <linearGradient id="lf-dash" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b3037" /><stop offset="1" stopColor="#121417" /></linearGradient>
      <linearGradient id="lf-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3e3c7" /><stop offset="1" stopColor="#e7cfa8" /></linearGradient>
      <linearGradient id="lf-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b3f78" /><stop offset=".6" stopColor="#c0647a" /><stop offset="1" stopColor="#f2a65a" /></linearGradient>
      <linearGradient id="lf-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a87a52" /><stop offset="1" stopColor="#7d5636" /></linearGradient>
    </defs>
  );
}

export function SetView({ name, t, riders, sign, children }: { name: SetName; t: number; riders?: { who: Who; seat: 0 | 1 | 2; talking?: boolean; crew?: Crew }[]; sign?: string; children?: ReactNode }) {
  if (name === "studio") return <Studio t={t} />;
  if (name === "street") return <Street t={t} />;
  if (name === "road") return <Road t={t} riders={riders} sign={sign} />;
  if (name === "dash") return <Dash t={t}>{children}</Dash>;
  if (name === "class") return <Classroom v={1} t={t} />;
  if (name === "park") return <Park t={t} />;
  if (name === "shop") return <Shop t={t} />;
  return <Home t={t} />;
}
