"use client";
/* Division and the order of operations filmed as big inserts of a lesson film, animated by the film clock:
 *   divz: dividing multiples of 10, 100, 1000 (2400 ÷ 6: the basic fact 24 ÷ 6 = 4, then the zeros that are left fly
 *         down after it; 4000 ÷ 5 takes 40 ÷ 5 because 4 is smaller than 5);
 *   ldiv: long division worked step by step: the four steps (divide, multiply, subtract, bring down) light up in turn
 *         beside the working, the quotient digit is found from the times table (6 × 2 = 12 fits, 6 × 3 = 18 does not),
 *         a zero is written when the number is smaller than the divisor, and the end gives the remainder and the check;
 *   cdiv: estimating a quotient with compatible numbers: the two nearest numbers that the divisor's table divides, the
 *         dividend placed between them on a number line, the nearer one chosen and divided in the head;
 *   ops:  the order of operations: each row underlines the operation that comes first and names the rule, the next row
 *         carries its result, down to the value.
 * Drawn in SVG on the 1600 × 900 set, everything above y ≈ 650. */
import { BLUE, Chars, ease, ORANGE, Panel, PINK, T, TEAL, clamp } from "./MulInsert";

export type DivProp = { kind: "divz"; a: number; b: number } | { kind: "ldiv"; a: number; b: number } | { kind: "cdiv"; a: number; b: number } | { kind: "ops"; a: string };

const INK = "#14213d", GREY = "#94a3b8", GREEN = "#16a34a";
const Pill = ({ x, y, w, h = 52, fill, children, fs = 26, c = "#fff", ltr = false }: { x: number; y: number; w: number; h?: number; fill: string; children: string; fs?: number; c?: string; ltr?: boolean }) => (
  <><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={h / 2} fill={fill} /><T x={x} y={y} s={fs} c={c} ltr={ltr}>{children}</T></>
);

/* ---------------------------------------------------------------- divz */
function DivZ({ a, b, u }: { a: number; b: number; u: number }) {
  const za = String(a).match(/0+$/)?.[0].length ?? 0, head = a / 10 ** za;
  const used = head < b && za > 0 ? 1 : 0, h = head * 10 ** used, f = h / b, z = za - used;
  const top = `${a}÷${b}`, CW = 62, lenA = String(a).length, factLen = String(head).length + used;
  const role = (i: number) => (i < factLen ? ORANGE : i < lenA ? TEAL : top[i] === "÷" ? "#64748b" : ORANGE);
  const fact = ease((u - 0.16) * 5), fly = ease((u - 0.45) * 4), done = ease((u - 0.74) * 4);
  const q = a / b, res = String(q), x0 = 800 - (res.length * CW) / 2 + CW / 2, tx0 = 800 - (top.length * CW) / 2 + CW / 2;
  return (
    <g>
      <Chars s={top} cx={800} y={196} cw={CW} fs={100} color={(_, i) => role(i)} />
      <g opacity={fact}>
        {used > 0 && <Pill x={340} y={322} w={330} fill="#fde68a" c={INK} fs={25}>{`${head} أصغرُ من ${b}، فآخذُ ${h}`}</Pill>}
        <rect x={540} y={276} width={520} height={92} rx="22" fill="#fff1e6" stroke={ORANGE} strokeWidth="4" />
        <T x={800} y={322} s={62}>{`${h} ÷ ${b} = ${f}`}</T>
        <Pill x={1235} y={322} w={250} fill={ORANGE}>الحقيقةُ الأساسيّة</Pill>
      </g>
      <g opacity={fact}><Chars s={String(f).padEnd(res.length, " ")} cx={800} y={470} cw={CW} fs={100} color={() => INK} /></g>
      {[...Array(z)].map((_, j) => {
        const fx = tx0 + (factLen + j) * CW, toX = x0 + (String(f).length + j) * CW;
        return <g key={j} opacity={fly}><T x={fx + (toX - fx) * fly} y={196 + (470 - 196) * fly} s={100} c={TEAL}>0</T></g>;
      })}
      {z > 0 && <g opacity={fly}><Pill x={1240} y={470} w={300} fill={TEAL}>{z === 1 ? "يبقى صفرٌ واحد" : z === 2 ? "يبقى صفران" : `تبقى ${z} أصفار`}</Pill></g>}
      <g opacity={done}>
        <rect x={430} y={540} width={740} height={84} rx="24" fill="#fff8e1" stroke="#f0c75e" strokeWidth="4" />
        <T x={800} y={582} s={56}>{`${a} ÷ ${b} = ${q}`}</T>
        <Pill x={1300} y={582} w={250} h={48} fill="#e8f5ec" c={GREEN} fs={24} ltr>{`✓ ${q} × ${b} = ${a}`}</Pill>
      </g>
    </g>
  );
}

/* ---------------------------------------------------------------- ldiv */
type Cyc = { cur: number; at: number; q: number; prod: number; diff: number; down?: number };
export function cycles(a: number, b: number) {
  const D = String(a).split("").map(Number), out: Cyc[] = [];
  let cur = 0, lead = 0, started = false;
  D.forEach((d, i) => {
    cur = cur * 10 + d;
    if (!started && cur < b && i < D.length - 1) { lead = i + 1; return; }
    started = true;
    const q = Math.floor(cur / b), prod = q * b, diff = cur - prod;
    out.push({ cur, at: i, q, prod, diff, down: i + 1 < D.length ? i + 1 : undefined });
    cur = diff;
  });
  return { D, cyc: out, lead };
}
const STEP = [["أقسم", ORANGE], ["أضرب", BLUE], ["أطرح", PINK], ["أنزّل", TEAL]] as const;

function LDiv({ a, b, u }: { a: number; b: number; u: number }) {
  const { D, cyc, lead } = cycles(a, b), n = D.length, bw = String(b).length;
  /* the micro steps: [cycle, step] with step 0..3 = divide, multiply, subtract, bring down; -1 = the leading digits; 9 = the end */
  const plan: [number, number][] = [];
  if (lead) plan.push([0, -1]);
  cyc.forEach((c, k) => { for (let s = 0; s < 4; s++) if (s < 3 || c.down !== undefined) plan.push([k, s]); });
  plan.push([cyc.length - 1, 9]);
  const M = plan.length, pos = clamp(u) * M * 0.999, cur = Math.floor(pos);
  const idx = (k: number, s: number) => plan.findIndex(([pk, ps]) => pk === k && ps === s);
  const on = (k: number, s: number) => { const i = idx(k, s); return i < 0 ? 0 : ease((pos - i) * 3); };
  const [ck, cs] = plan[Math.min(cur, M - 1)];
  /* the working, on the left */
  const rows = 2 + 2 * cyc.length, RH = Math.min(72, 488 / (rows - 0.3)), CW = RH * 1.02, fs = RH * 0.86;
  const blockW = (n + bw) * CW + 24, xD0 = 470 - blockW / 2 + bw * CW + 24 + CW / 2;
  const col = (j: number) => xD0 + j * CW, Yq = 128 + RH / 2, Yd = Yq + RH;
  const prodY = (k: number) => Yd + RH * (1 + 2 * k), diffY = (k: number) => Yd + RH * (2 + 2 * k);
  const digitsAt = (s: string, at: number, y: number, c: string, key: string, fade?: (i: number) => number) =>
    s.split("").map((ch, i) => <T key={key + i} x={col(at - s.length + 1 + i)} y={y} s={fs} c={c} o={fade ? fade(i) : 1}>{ch}</T>);
  const xB = xD0 - CW / 2 - 6;
  const last = cyc[cyc.length - 1], Q = Math.floor(a / b), R = a % b;
  const box = (k: number) => { const c = cyc[k], w = String(c.cur).length, y = k === 0 ? Yd : diffY(k - 1); return { x: col(c.at - w + 1) - CW / 2 - 4, y: y - RH / 2, w: w * CW + 8 }; };
  return (
    <g>
      {/* divisor, bracket, dividend */}
      {String(b).split("").map((ch, i) => <T key={"b" + i} x={xB - 18 - (bw - i - 0.5) * CW} y={Yd} s={fs} c={INK}>{ch}</T>)}
      <path d={`M ${xB} ${Yd + RH * 0.5} C ${xB + 16} ${Yd + RH * 0.15}, ${xB + 16} ${Yd - RH * 0.25}, ${xB} ${Yd - RH * 0.5} H ${col(n - 1) + CW / 2 + 8}`} fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      {D.map((d, j) => <T key={"d" + j} x={col(j)} y={Yd} s={fs} c={INK}>{d}</T>)}
      {/* the leading digits too small to divide */}
      {lead > 0 && <g opacity={on(0, -1) * (cur < idx(0, 0) + 1 ? 1 : 0.0)}>
        <rect x={col(0) - CW / 2} y={Yd - RH / 2} width={lead * CW} height={RH} rx="12" fill="#fde68a" opacity=".7" />
      </g>}
      {/* the number being divided, highlighted while dividing */}
      {cs === 0 && (() => { const r = box(ck); return <rect x={r.x} y={r.y} width={r.w} height={RH} rx="14" fill={ORANGE} opacity={0.16 * on(ck, 0)} stroke={ORANGE} strokeWidth="3" />; })()}
      {cyc.map((c, k) => {
        const w = Math.max(String(c.cur).length, String(c.prod).length), xl = col(c.at - w + 1) - CW / 2, xr = col(c.at) + CW / 2;
        const diffStr = String(c.diff), dn = c.down;
        return (
          <g key={k}>
            <g opacity={on(k, 0)}><T x={col(c.at)} y={Yq} s={fs} c={ORANGE}>{c.q}</T></g>
            <g opacity={on(k, 1)}>
              <T x={col(c.at - String(c.prod).length + 1) - CW * 0.75} y={prodY(k)} s={fs} c={PINK}>−</T>
              {digitsAt(String(c.prod), c.at, prodY(k), BLUE, `p${k}`)}
            </g>
            <g opacity={on(k, 2)}>
              <rect x={xl} y={prodY(k) + RH / 2 - 3} width={xr - xl} height="6" rx="3" fill={INK} />
              {digitsAt(diffStr, c.at, diffY(k), k === cyc.length - 1 ? (c.diff ? PINK : INK) : INK, `f${k}`, (i) => (dn !== undefined && c.diff === 0 && i === 0 ? 1 - 0.7 * on(k, 3) : 1))}
            </g>
            {dn !== undefined && (() => {
              const m = on(k, 3), y = Yd + (diffY(k) - Yd) * m;
              return <g opacity={m > 0 ? 1 : 0}>
                <line x1={col(dn)} y1={Yd + RH * 0.45} x2={col(dn)} y2={y - RH * 0.4} stroke={TEAL} strokeWidth="4" strokeDasharray="9 8" opacity={m < 1 ? 0.9 : 0.5} />
                <T x={col(dn)} y={y} s={fs} c={TEAL}>{D[dn]}</T>
              </g>;
            })()}
          </g>
        );
      })}
      {/* the four steps, on the right */}
      {STEP.map(([t, c], s) => {
        const x = 1345 - s * 142, act = cs === s, past = cs === 9 || cs > s;
        return <g key={s}>
          <rect x={x - 66} y={136} width={132} height={58} rx={29} fill={act ? c : "#fff"} stroke={c} strokeWidth={act ? 0 : 3} opacity={act || past ? 1 : 0.45} />
          <T x={x} y={165} s={30} c={act ? "#fff" : c} ltr={false}>{t}</T>
          {s < 3 && <T x={x - 71} y={165} s={22} c={GREY}>‹</T>}
        </g>;
      })}
      <rect x={830} y={222} width={590} height={248} rx="26" fill="#fff" stroke="#e3dccb" strokeWidth="4" />
      {(() => {
        const c = cyc[ck];
        if (cs === -1) return <>
          <T x={1125} y={300} s={40} ltr={false}>{`${D.slice(0, lead).join("")} أصغرُ من ${b}`}</T>
          <T x={1125} y={380} s={40} ltr={false} c={ORANGE}>{`فأبدأُ بـ ${cyc[0].cur}`}</T>
        </>;
        if (cs === 0) return <>
          <T x={1125} y={262} s={32} ltr={false} c="#64748b">{c.cur < b ? `${c.cur} أصغرُ من ${b}: أكتبُ 0` : `كم ${b} في ${c.cur}؟`}</T>
          <T x={1125} y={335} s={52} c={GREEN}>{`${b} × ${c.q} = ${c.q * b} ✓`}</T>
          <T x={1125} y={415} s={52} c={PINK} o={0.75}>{`${b} × ${c.q + 1} = ${(c.q + 1) * b} ❌`}</T>
        </>;
        if (cs === 1) return <T x={1125} y={346} s={66} c={BLUE}>{`${c.q} × ${b} = ${c.prod}`}</T>;
        if (cs === 2) return <T x={1125} y={346} s={66} c={PINK}>{`${c.cur} − ${c.prod} = ${c.diff}`}</T>;
        if (cs === 3 && c.down !== undefined) return <>
          <T x={1125} y={300} s={40} ltr={false} c={TEAL}>{`أنزّلُ ${D[c.down]}`}</T>
          <T x={1125} y={384} s={44} ltr={false}>{`العددُ الآن ${c.diff * 10 + D[c.down]}`}</T>
        </>;
        return <>
          <T x={1125} y={300} s={60} c={ORANGE}>{`${a} ÷ ${b} = ${Q}`}</T>
          <T x={1125} y={392} s={R ? 44 : 38} ltr={false} c={R ? PINK : GREEN}>{R ? `والباقي ${R}` : "والباقي صفر"}</T>
        </>;
      })()}
      {/* the step's own caption, then the check */}
      <g opacity={cs === 9 ? on(last ? cyc.length - 1 : 0, 9) : 1}>
        {cs === 9
          ? <Pill x={1125} y={540} w={560} h={64} fill="#e8f5ec" c={GREEN} fs={34} ltr>{R ? `✓ ${Q} × ${b} + ${R} = ${a}` : `✓ ${Q} × ${b} = ${a}`}</Pill>
          : cs >= 0 && <T x={1125} y={540} s={28} ltr={false} c="#64748b">{["أكتبُ الرقمَ في الناتجِ فوق", "أكتبُ ناتجَ الضربِ تحت", "الفرقُ أصغرُ من المقسومِ عليه", "ثمّ أكرّرُ الخطوات"][cs]}</T>}
      </g>
      {cs === 9 && R > 0 && <Pill x={1125} y={612} w={470} h={46} fill="#fde8ec" c={PINK} fs={24}>{`الباقي ${R} أصغرُ من المقسومِ عليه ${b}`}</Pill>}
    </g>
  );
}

/* ---------------------------------------------------------------- cdiv */
export function compatible(a: number, b: number) {
  let scale = 10 ** Math.max(0, String(a).length - 2), lead = Math.floor(a / scale);
  if (lead < b && scale > 1) { scale /= 10; lead = Math.floor(a / scale); }
  const m1 = Math.floor(lead / b) * b, m2 = m1 + b, lo = m1 * scale, hi = m2 * scale;
  return { lo, hi, scale, c: a - lo <= hi - a ? lo : hi };
}
function CDiv({ a, b, u }: { a: number; b: number; u: number }) {
  const { lo, hi, scale, c } = compatible(a, b);
  const s1 = ease((u - 0.1) * 5), s2 = ease((u - 0.32) * 5), s3 = ease((u - 0.52) * 5), s4 = ease((u - 0.74) * 5);
  const X0 = 330, X1 = 1270, Y = 380, x = (v: number) => X0 + ((v - lo) / (hi - lo)) * (X1 - X0);
  const ticks = Math.round((hi - lo) / scale);
  return (
    <g>
      <T x={800} y={160} s={84} c={INK}>{`${a} ÷ ${b} ≈ ?`}</T>
      <g opacity={s1}>
        <Pill x={800} y={238} w={620} h={50} fill="#fde68a" c={INK} fs={27}>{`أعدادٌ يقسمُها ${b} بسهولة: ${lo} و ${hi}`}</Pill>
        <line x1={X0 - 60} y1={Y} x2={X1 + 60} y2={Y} stroke={INK} strokeWidth="6" strokeLinecap="round" />
        {[...Array(ticks + 1)].map((_, i) => <line key={i} x1={x(lo + i * scale)} y1={Y - 14} x2={x(lo + i * scale)} y2={Y + 14} stroke={INK} strokeWidth="3" opacity=".5" />)}
        {[lo, hi].map((v) => <g key={v}>
          <line x1={x(v)} y1={Y - 26} x2={x(v)} y2={Y + 26} stroke={ORANGE} strokeWidth="7" strokeLinecap="round" />
          <rect x={x(v) - 92} y={Y + 36} width="184" height="60" rx="20" fill={v === c && s3 > 0 ? ORANGE : "#fff1e6"} stroke={ORANGE} strokeWidth="4" />
          <T x={x(v)} y={Y + 66} s={42} c={v === c && s3 > 0 ? "#fff" : ORANGE}>{v}</T>
        </g>)}
      </g>
      <g opacity={s2}>
        <path d={`M ${x(a)} ${Y - 8} l -20 -34 h 40 z`} fill={BLUE} />
        <rect x={x(a) - 78} y={Y - 100} width="156" height="56" rx="18" fill={BLUE} />
        <T x={x(a)} y={Y - 72} s={40} c="#fff">{a}</T>
      </g>
      <g opacity={s3}>
        {[lo, hi].map((v) => (v === c
          ? <Pill key={v} x={x(v)} y={Y + 128} w={230} h={44} fill={GREEN} fs={24}>{`الأقرب: يبعدُ ${Math.abs(a - v)}`}</Pill>
          : <T key={v} x={x(v)} y={Y + 128} s={24} c={GREY} ltr={false}>{`يبعدُ ${Math.abs(a - v)}`}</T>))}
      </g>
      <g opacity={s4}>
        <rect x={360} y={552} width={880} height={74} rx="24" fill="#fff8e1" stroke="#f0c75e" strokeWidth="4" />
        <T x={800} y={589} s={48}>{`${a} ÷ ${b} ≈ ${c} ÷ ${b} = ${c / b}`}</T>
      </g>
    </g>
  );
}

/* ---------------------------------------------------------------- ops */
type Tok = string;
const isNum = (t: Tok) => /^\d+$/.test(t);
export function tokens(e: string): Tok[] { return e.replace(/[-−]/g, "−").match(/\d+|[+−×÷()]/g) ?? []; }
const calc = (x: number, op: Tok, y: number) => (op === "×" ? x * y : op === "÷" ? x / y : op === "+" ? x + y : x - y);
/** one step of the evaluation: the tokens [from, to] that are worked out, the rule, the next tokens and where the result is */
export function opSteps(e: string) {
  let t = tokens(e);
  const out: { t: Tok[]; span?: [number, number]; rule?: number; same?: boolean; hit?: number }[] = [{ t }];
  for (let guard = 0; guard < 12 && t.length > 1; guard++) {
    const close = t.indexOf(")"), open = close >= 0 ? t.lastIndexOf("(", close) : -1;
    const l = open >= 0 ? open + 1 : 0, r = open >= 0 ? close - 1 : t.length - 1;
    const region = t.slice(l, r + 1);
    let k = region.findIndex((x) => x === "×" || x === "÷"), rule = open >= 0 ? 0 : 1;
    if (k < 0) { k = region.findIndex((x) => x === "+" || x === "−"); if (open < 0) rule = 2; }
    const level = (x: Tok) => (x === "×" || x === "÷" ? 1 : x === "+" || x === "−" ? 2 : 0);
    const same = region.filter((x) => level(x) === level(region[k])).length > 1;
    const at = l + k, v = calc(Number(t[at - 1]), t[at], Number(t[at + 1]));
    out[out.length - 1].span = [at - 1, at + 1]; out[out.length - 1].rule = rule; out[out.length - 1].same = same;
    let next = [...t.slice(0, at - 1), String(v), ...t.slice(at + 2)], hit = at - 1;
    if (open >= 0 && next[open] === "(" && next[open + 2] === ")" && isNum(next[open + 1])) { next = [...next.slice(0, open), next[open + 1], ...next.slice(open + 3)]; hit = open; }
    out.push({ t: next, hit }); t = next;
  }
  return out;
}
const RULES = ["① ما بينَ القوسين", "② الضربُ والقسمة", "③ الجمعُ والطرح"];
function Ops({ e, u }: { e: string; u: number }) {
  const st = opSteps(e), S = st.length - 1;
  const RH = Math.min(132, 450 / Math.max(1, S)), fs = Math.min(92, RH * 0.62), y0 = 375 - (S * RH) / 2;
  const wOf = (x: Tok) => (isNum(x) ? x.length * fs * 0.6 : x === "(" || x === ")" ? fs * 0.42 : fs * 0.95);
  const pos = clamp(u) * (S + 0.6);
  const layout = (t: Tok[]) => { const ws = t.map(wOf), W = ws.reduce((p, w) => p + w, 0), xs: number[] = []; let x = 700 - W / 2; ws.forEach((w) => { xs.push(x + w / 2); x += w; }); return { xs, ws }; };
  return (
    <g>
      {st.map((row, r) => {
        const y = y0 + r * RH, { xs, ws } = layout(row.t), show = r === 0 ? 1 : ease((pos - (r - 1) - 0.5) * 3);
        const mark = row.span ? ease((pos - r) * 3) : 0, final = r === S;
        const [i, j] = row.span ?? [0, 0];
        return <g key={r} opacity={show}>
          {r > 0 && <T x={xs[0] - ws[0] / 2 - fs * 0.7} y={y} s={fs} c={GREY}>=</T>}
          {row.span && <rect x={xs[i] - ws[i] / 2 - 10} y={y - fs * 0.62} width={xs[j] + ws[j] / 2 - xs[i] + ws[i] / 2 + 20} height={fs * 1.24} rx="16" fill={[ORANGE, BLUE, PINK][row.rule ?? 1]} opacity={0.15 * mark} stroke={[ORANGE, BLUE, PINK][row.rule ?? 1]} strokeWidth={3 * mark} />}
          {final && <rect x={xs[0] - ws[0] / 2 - 16} y={y - fs * 0.66} width={ws[0] + 32} height={fs * 1.32} rx="18" fill="#fff8e1" stroke="#f0c75e" strokeWidth="5" />}
          {row.t.map((x, k) => <T key={k} x={xs[k]} y={y} s={fs} c={k === row.hit || final ? ORANGE : isNum(x) ? INK : "#64748b"}>{x}</T>)}
          {row.span && <g opacity={mark}><Pill x={1225} y={y} w={row.same && row.rule ? 410 : 330} h={Math.min(58, RH * 0.6)} fill={[ORANGE, BLUE, PINK][row.rule ?? 1]} fs={Math.min(28, RH * 0.3)}>{RULES[row.rule ?? 1] + (row.same && row.rule ? "، من اليسار" : "")}</Pill></g>}
        </g>;
      })}
    </g>
  );
}

export function DivInsert({ p, t, dur }: { p: DivProp; t: number; dur: number }) {
  const u = clamp(t / Math.max(1.5, dur * (p.kind === "ldiv" ? 0.9 : 0.8)));
  return <g><Panel />{p.kind === "divz" ? <DivZ a={p.a} b={p.b} u={u} /> : p.kind === "ldiv" ? <LDiv a={p.a} b={p.b} u={u} /> : p.kind === "cdiv" ? <CDiv a={p.a} b={p.b} u={u} /> : <Ops e={p.a} u={u} />}</g>;
}
