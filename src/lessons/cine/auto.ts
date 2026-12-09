/* The automatic cinematographer: films a lesson video on one of the big sets without hand-written camera work.
 * The video's words pick a set (the human body, the lab bench, the land from the sea to the desert, the solar system).
 * Then each story shot whose narration names places on that set becomes a filmed shot: the camera travels from where
 * the last shot left it to each named place in the order they are said, settles close on it, and a label pops in.
 * Shots that name nothing on the set (and every letter, word or maths shot) stay as they are. */
import type { Scene } from "../schema";
import type { Cine, CineCam, CineTag } from "./Cine";
import { ALL_POIS, type Poi } from "./sets2";
import { SOLAR } from "./sets";

/* Arabic and English names of the planets */
const PLANET_RE: Record<string, RegExp> = {
  mercury: /عطارد|mercury/i, venus: /الزهرة|venus/i, earth: /الأرض|أرضنا|earth/i, mars: /المرّيخ|المريخ|mars/i,
  jupiter: /المشتري|jupiter/i, saturn: /زحل|saturn/i, uranus: /أورانوس|uranus/i, neptune: /نبتون|neptune/i,
};

const SOLAR_POIS: Poi[] = [
  { k: "sun", re: /الشمس|شمس|sun/i, x: 300, y: 500, w: 900 },
  ...Object.entries(SOLAR).map(([k, [x, y, r]]) => ({ k, re: PLANET_RE[k], x, y, w: Math.max(260, r * 9) })),
  { k: "moon", re: /القمر|قمر|moon/i, x: 980, y: 530, w: 240 },
];

const POIS: Record<string, Poi[]> = { ...ALL_POIS, solar: SOLAR_POIS };
const SIZES: Record<string, [number, number]> = { land: [4000, 1000], lab: [3200, 1000], body: [1800, 1000], solar: [2500, 1000] };

/** Which set fits this video, from all its words; null when none fits well enough. */
export function pickSet(text: string): string | null {
  if (/الجسم|أعضاء|عضو|الدماغ|القلب|الرئت|المعدة|الحواسّ|الحواس|حاسّة|حاسة|body|organ/i.test(text)) return "body";
  if (/كوكب|كواكب|الشمسيّة|الشمسية|المجموعة الشمسية|دوران الأرض|الليل والنهار|الفصول الأربعة|مدار|planet|solar|orbit/i.test(text)) return "solar";
  let best: string | null = null, top = 0;
  for (const name of ["lab", "land"]) {
    const n = POIS[name].reduce((a, p) => a + (p.k === "body" || p.k === "sun" ? 0 : (text.match(new RegExp(p.re.source, "gi"))?.length ?? 0)), 0);
    if (n > top) { top = n; best = name; }
  }
  return top >= 3 ? best : null;
}

const PRAISE = /برافو|أحسنت|ممتاز|رائع|👏|🎉|⭐/;
/** Place hits in the order the narrator says them. */
function hits(set: string, text: string): Poi[] {
  const out: [number, Poi][] = [];
  for (const p of POIS[set]) { const m = text.search(p.re); if (m >= 0) out.push([m, p]); }
  out.sort((a, b) => a[0] - b[0]);
  const seen = new Set<string>(); const r: Poi[] = [];
  for (const [, p] of out) if (!seen.has(p.k)) { seen.add(p.k); r.push(p); }
  // drop a broad place when a narrower one is also named (e.g. "body" with "heart")
  return (r.length > 1 ? r.filter((p) => p.k !== "body") : r).slice(0, 3);
}

/** One filmed shot per eligible scene (null keeps the scene as it is). */
export function autoCine(scenes: Scene[], set: string): (Cine | null)[] {
  const [W, H] = SIZES[set];
  const wide: CineCam = [W / 2, H / 2, Math.min(W, (H * 16) / 9)];
  let cam: CineCam = wide;
  const clamp = (c: CineCam): CineCam => { const w = Math.min(c[2], (H * 16) / 9, W), h = (w * 9) / 16;
    return [Math.min(W - w / 2, Math.max(w / 2, c[0])), Math.min(H - h / 2, Math.max(h / 2, c[1])), w]; };
  return scenes.map((s, i) => {
    if (s.kind !== "title" && s.kind !== "row") return null;
    if (s.art || (s.emoji && PRAISE.test(s.emoji)) || PRAISE.test(s.text ?? "")) return null;
    const items = s.kind === "row" ? (s.items ?? []) : [];
    const text = `${s.say ?? ""} ${s.text ?? ""} ${items.map((x) => x.text ?? "").join(" ")}`;
    const ps = hits(set, text);
    if (!ps.length) {
      if (i !== 0) return null;
      // the opening: a wide establishing shot that drifts across the whole set
      const a = clamp([W * 0.3, H / 2, wide[2]]), b = clamp([W * 0.7, H / 2, wide[2] * 0.85]);
      cam = b; return { set, cam: [a, b] };
    }
    const keys: CineCam[] = [i === 0 ? clamp([ps[0].x, ps[0].y, wide[2]]) : cam];
    const tags: CineTag[] = [];
    ps.forEach((p, j) => {
      keys.push(clamp([p.x, p.y, p.w]));
      // label: a row item whose words match this place, else the shot's own text when it names one place
      const it = items.find((x) => x.text && p.re.test(x.text)), label = it?.text ?? (ps.length === 1 && s.text && s.text.length < 24 ? s.text : null);
      if (label) tags.push({ at: Math.min(0.95, (j + 0.85) / ps.length), x: p.x, y: p.y - p.w * 0.12, t: label.replace(/[؟?!.]/g, "") });
    });
    if (keys.length === 2 && Math.hypot(keys[0][0] - keys[1][0], keys[0][1] - keys[1][1]) < 40) keys[0] = clamp([keys[1][0], keys[1][1], keys[1][2] * 1.6]); // already there: push in
    cam = keys[keys.length - 1];
    return { set, cam: keys, tags };
  });
}

