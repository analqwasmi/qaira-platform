"use client";
/* Shared looks for the social-studies maps and landscapes: a hillshade (relief) filter, a soft drop shadow and smooth outlines. */

/** Hillshade: noise lit from the north-west, multiplied over whatever it is applied to. */
export function Relief({ id, scale = 5, freq = 0.03 }: { id: string; scale?: number; freq?: number }) {
  return (<filter id={id} x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves="5" seed="7" result="n" />
    <feDiffuseLighting in="n" surfaceScale={scale} lightingColor="#fff" result="l"><feDistantLight azimuth="315" elevation="42" /></feDiffuseLighting>
    <feComposite in="l" in2="SourceGraphic" operator="in" result="lc" />
    <feBlend in="SourceGraphic" in2="lc" mode="multiply" />
  </filter>);
}
/** A soft shadow under land or cards. */
export const Shadow = ({ id, o = 0.3, d = 3 }: { id: string; o?: number; d?: number }) => (
  <filter id={id}><feDropShadow dx={d * 0.6} dy={d} stdDeviation={d} floodColor="#000" floodOpacity={o} /></filter>);
/** A closed outline through the points, gently rounded (k: 0 = sharp corners, 1/6 = fully smooth). */
export function smoothPath(q: readonly (readonly [number, number])[], k = 1 / 14) {
  let d = `M${q[0][0]} ${q[0][1]}`;
  for (let i = 0; i < q.length; i++) {
    const p0 = q[(i - 1 + q.length) % q.length], p1 = q[i], p2 = q[(i + 1) % q.length], p3 = q[(i + 2) % q.length];
    d += ` C${p1[0] + (p2[0] - p0[0]) * k} ${p1[1] + (p2[1] - p0[1]) * k} ${p2[0] - (p3[0] - p1[0]) * k} ${p2[1] - (p3[1] - p1[1]) * k} ${p2[0]} ${p2[1]}`;
  }
  return d + "Z";
}
