// Karakter v4: 7 style options, same rig/poses. One SVG board per style (1080x1350) for the canvas page "Karakter v4".
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure, Rig, STYLES, setStyle } from "./FigureV4";
import { look, POSES } from "./cast";

const W = 1080, H = 1350;
const svg = (inner: React.ReactNode) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${renderToStaticMarkup(<g>{inner}</g>)}</svg>`;
// dynamic poses: weight on one leg, lean, tilted heads, 3/4 turns
export const LINE: { id: string; x: number; s: number; flip?: boolean; rig: (a: boolean) => Rig }[] = [
  { id: "tentor-laila", x: 165, s: 0.58, rig: (a) => ({ ...POSES.point(a), lean: 4, turn: 0.35, head: { tilt: 7, dx: 8 }, footA: [-78, 0], footB: [34, -6], kneeB: 1 }) },
  { id: "sd-aisyah", x: 405, s: 0.62, rig: () => ({ expr: "senyum", lean: -4, head: { tilt: -8, dx: -6 }, turn: -0.2, handA: [-150, -356], handB: [190, -900], footA: [-70, -46], footB: [52, -10] }) },
  { id: "sd-bayu", x: 668, s: 0.62, rig: (a) => ({ ...POSES.wave(a), lean: 5, turn: 0.3, head: { tilt: 8, dx: 10 }, footA: [-40, 0], footB: [86, -34], expr: "senyum" }) },
  { id: "smp-salma", x: 925, s: 0.6, rig: (a) => ({ ...POSES.book(a), lean: -2, turn: -0.25, head: { tilt: -9, dy: 8 }, footA: [-30, 0], footB: [70, -8] }) },
];
const HEADS: { id: string; expr: "senyum" | "kaget" | "sedih" | "netral"; turn: number }[] = [
  { id: "sd-nisa", expr: "senyum", turn: 0.3 }, { id: "sd-dimas", expr: "kaget", turn: -0.2 }, { id: "tentor-arya", expr: "senyum", turn: 0.25 }, { id: "tentor-sekar", expr: "netral", turn: -0.3 },
];
mkdirSync("out-v4", { recursive: true });
const only = process.argv[2];
for (const st of STYLES) {
  if (only && st.key !== only) continue;
  setStyle(st.key);
  const inner = (
    <>
      <rect width={W} height={H} fill="#FBF8F3" />
      {HEADS.map((h, i) => {
        const adult = h.id.startsWith("tentor");
        return (
          <g key={h.id} transform={`translate(${150 + i * 260} 290)`}>
            <circle r="118" fill="#EFE8DC" />
            <clipPath id={`hc${i}`}><circle r="118" /></clipPath>
            <g clipPath={`url(#hc${i})`}>
              <g transform={`scale(${adult ? 0.66 : 0.58}) translate(0 ${adult ? 850 : 830})`}>
                <Figure look={look(h.id)} rig={{ ...POSES.stand(adult), expr: h.expr, turn: h.turn, head: { tilt: h.turn * 14 } }} />
              </g>
            </g>
          </g>
        );
      })}
      {LINE.map((c) => {
        const adult = c.id.startsWith("tentor") || c.id.startsWith("ortu");
        return (
          <g key={c.id} transform={`translate(${c.x} 1290) scale(${c.flip ? -c.s : c.s} ${c.s})`}>
            <ellipse cx="0" cy="6" rx="150" ry="20" fill="#000" opacity="0.08" />
            <Figure look={look(c.id)} rig={c.rig(adult)} />
          </g>
        );
      })}
    </>
  );
  writeFileSync(`out-v4/style-${st.key}.svg`, svg(inner));
}
