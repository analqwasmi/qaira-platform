"use client";
/* Grades 5–8 data shots of a lesson film (the pictures themselves are teen/Plot.tsx):
 *   cplane: the coordinate plane with points (walk = the point reached along x, then up along y);
 *   lgraph: a line graph drawn segment by segment;
 *   dbars:  a double bar graph growing category by category, with its key. */
import { Plot, type PlotSpec } from "../teen/Plot";
import { Panel } from "./G5Insert";

type P<K extends PlotSpec["kind"], N extends string> = Omit<Extract<PlotSpec, { kind: K }>, "kind"> & { kind: N };
export type G5Prop3 = P<"plane", "cplane"> | P<"line", "lgraph"> | P<"dbar", "dbars"> | P<"xy", "xy"> | P<"nl", "nl">;
export const G5_KINDS3 = ["cplane", "lgraph", "dbars", "xy", "nl"];

export function G5Insert3({ p, t }: { p: G5Prop3; t: number; dur: number }) {
  const kind = p.kind === "cplane" ? "plane" : p.kind === "lgraph" ? "line" : p.kind === "xy" ? "xy" : p.kind === "nl" ? "nl" : "dbar";
  const spec = { ...p, kind } as PlotSpec;
  const wide = kind !== "plane" && kind !== "xy";
  const w = wide ? 1240 : 900, x = 800 - w / 2;
  return (
    <g>
      <Panel x={x} y={kind === "nl" ? 220 : 120} w={w} h={kind === "nl" ? 330 : 530} />
      <Plot p={spec} x={x + 20} y={kind === "nl" ? 230 : 130} w={w - 40} h={kind === "nl" ? 310 : 510} t={t} dark />
    </g>
  );
}
