export type Brand = { name: string; logo: string | null; primary: string | null; accent: string | null };

export const HEX = /^#[0-9a-fA-F]{6}$/;

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (c: number[]) => "#" + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
const lum = (c: number[]) => {
  const [r, g, b] = c.map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** Darken a colour until it is dark enough to carry light text (sidebar, buttons). */
export function deep(h: string, max = 0.06) {
  let c = rgb(h);
  for (let i = 0; i < 40 && lum(c) > max; i++) c = c.map((v) => v * 0.9);
  return hex(c);
}
/** Lighten a colour so it reads on a dark background. */
export function soft(h: string, min = 0.35) {
  let c = rgb(h);
  for (let i = 0; i < 40 && lum(c) < min; i++) c = c.map((v) => v + (255 - v) * 0.12);
  return hex(c);
}
/** Darken a colour so it reads as text on white. */
export function onLight(h: string, max = 0.22) { return deep(h, max); }

export function brandVars(b?: Brand | null): React.CSSProperties | undefined {
  if (!b) return undefined;
  const v: Record<string, string> = {};
  if (b.primary && HEX.test(b.primary)) { v["--color-forest"] = deep(b.primary); v["--color-ink"] = deep(b.primary, 0.04); }
  if (b.accent && HEX.test(b.accent)) { v["--color-orange"] = onLight(b.accent); v["--color-green"] = onLight(b.accent); v["--color-peach"] = soft(b.accent); }
  return v as React.CSSProperties;
}
