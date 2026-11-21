// Sosmed kit (21 Nov 2026): potret karakter v7 untuk foto profil, kanvas persegi. Gradasi + grain lewat gradasi.py.
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync, mkdirSync } from "node:fs";
import { Figure, Rig, Look } from "./FigureV7";
import { look, POSES } from "./cast";

const stand = (adult: boolean, extra: Partial<Rig> = {}) => ({ ...POSES.stand(adult), expr: "senyum", ...extra }) as Rig;
const wave = (adult: boolean, extra: Partial<Rig> = {}) => ({ ...POSES.wave(adult), expr: "senyum", ...extra }) as Rig;
const at = (x: number, y: number, s: number, l: Look, r: Rig) => <g transform={`translate(${x} ${y}) scale(${s})`}><Figure look={l} rig={r} /></g>;
const svg = (vb: string, n: React.ReactNode) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${renderToStaticMarkup(<g>{n}</g>)}</svg>`;
mkdirSync("out-v7pfp", { recursive: true });
const OUT: [string, string, React.ReactNode][] = [
  ["tentor", "-250 -1140 500 500", at(0, 0, 1, look("tentor-dinda"), stand(true, { gaze: [0.15, 0] }))],
  ["tentor-biru", "-250 -1140 500 500", at(0, 0, 1, look("tentor-laila"), stand(true, { gaze: [0.15, 0] }))],
  ["tentor-lambai", "-300 -1190 600 600", at(0, 0, 1, look("tentor-laila"), wave(true, { gaze: [0.2, 0] }))],
  ["murid", "-250 -1100 500 500", at(0, 0, 1, look("sd-tari"), stand(false, { gaze: [0.15, 0] }))],
  ["duo", "-420 -1170 840 600", <>{at(-170, 0, 1, look("tentor-laila"), stand(true, { turn: 0.3, gaze: [0.6, 0.1] }))}{at(190, 0, 1, look("sd-dimas"), stand(false, { turn: -0.3, gaze: [-0.6, -0.1] }))}</>],
];
for (const [n, vb, node] of OUT) writeFileSync(`out-v7pfp/${n}.svg`, svg(vb, node));
console.log("pfp", OUT.length);
